import { env } from "cloudflare:workers";
import { billingConfig } from "../../../../billing-config";
import { paddleConfig, paddleReady } from "../../../../paddle-config";
import {
  paddleCompletedPayment,
  validatePaddleTransaction,
  getPaddleSubscription,
  getPaddleTransaction,
  paddleAttributionFrom,
  validatePaddleClaimSubscription,
  validatePaddleClaimTransaction,
  validatePaddleSubscription,
  verifyPaddleWebhook,
  type PaddleSubscription,
  type PaddleTransaction,
} from "../../../../paddle-server";
import {
  paddleSubscriptionById,
  applyPaddleLifecycle,
  finishPaddleWebhook,
  markPaddleWebhookReceived,
  recordPaddleCompletedPayment,
  upsertPaddleSubscription,
} from "../../../../../db/paddle-billing";
import type { SubscriptionStatus } from "../../../../../db/billing";
import { getPurchaseClaim, markPurchaseCheckout, updatePurchaseLifecycle } from "../../../../../db/purchase-claims";
import { verifyGuestPaddlePayment } from "../../../../guest-purchase-verification";
import { dayPassPeriod, isPaddleDayPassCheckout, validPaddleDayPassTransaction } from "../../../../day-pass";
import { grantDayPass } from "../../../../../db/day-pass";
import { deliverPaddleServerConversion } from "../../../../server-conversions";
import { processReferrals } from "../../../../referrals-server";
import { schedulePromoReminder } from "../../../../../server/promo-reminder";
import { schedulePassEndedMail } from "../../../../../server/pass-ended-mail";
import { isPaddleLessonCheckout, isPaddlePackCheckout, verifiedPaddleLessonPurchase, verifiedPaddlePackPurchase } from "../../../../lesson-sale-server";
import { recordLessonPurchase } from "../../../../../db/lesson-purchases";
import { paidFunnelContext, recordFunnelEvent } from "../../../../../db/funnel-events";

export const dynamic = "force-dynamic";

type PaddleEvent = {
  event_id?: unknown;
  event_type?: unknown;
  occurred_at?: unknown;
  data?: Record<string, unknown>;
};

function seconds(value: unknown) {
  if (typeof value !== "string") return null;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? Math.floor(parsed / 1000) : null;
}

function subscriptionStatus(value: unknown): SubscriptionStatus {
  if (value === "active" || value === "trialing") return "ACTIVE";
  if (value === "paused" || value === "past_due") return "SUSPENDED";
  if (value === "canceled") return "CANCELLED";
  return "APPROVAL_PENDING";
}

function customUserId(subscription: PaddleSubscription) {
  const custom = subscription.custom_data && typeof subscription.custom_data === "object"
    ? subscription.custom_data as Record<string, unknown>
    : {};
  return typeof custom.spanishcue_user_id === "string" ? custom.spanishcue_user_id : "";
}

function customClaimId(value: { custom_data?: unknown }) {
  const custom = value.custom_data && typeof value.custom_data === "object" ? value.custom_data as Record<string, unknown> : {};
  return typeof custom.spanishcue_claim_id === "string" ? custom.spanishcue_claim_id : "";
}

export async function POST(request: Request) {
  let paddle = paddleConfig(env);
  const billing = billingConfig(env);
  if (!paddleReady(paddle) || billing.paypalEnv !== "live") {
    return new Response("billing unavailable", { status: 503 });
  }

  const raw = await request.text();
  if (!(await verifyPaddleWebhook(paddle, raw, request.headers.get("paddle-signature")))) {
    return new Response("invalid signature", { status: 401 });
  }

  let event: PaddleEvent;
  try {
    event = JSON.parse(raw) as PaddleEvent;
  } catch {
    return new Response("invalid payload", { status: 400 });
  }
  const eventId = typeof event.event_id === "string" ? event.event_id : "";
  const eventType = typeof event.event_type === "string" ? event.event_type : "";
  const data = event.data || {};
  if (!eventId || !eventType) return new Response("invalid payload", { status: 400 });

  const resourceId = typeof data.id === "string"
    ? data.id
    : typeof data.subscription_id === "string"
      ? data.subscription_id
      : null;

  if (!(await markPaddleWebhookReceived(env.DB, eventId, eventType, resourceId))) {
    return Response.json({ ok: true, duplicate: true });
  }

  try {
    const existingId = eventType.startsWith("subscription.") ? data.id : data.subscription_id;
    if (typeof existingId === "string") {
      const existing = await paddleSubscriptionById(env.DB, existingId);
      if (existing?.firstPaymentAt) paddle = { ...paddle, legacyMonthly: true };
    }
    const occurredAt = seconds(event.occurred_at) ?? Math.floor(Date.now() / 1000);

    if (eventType === "transaction.completed") {
      const transaction = data as unknown as PaddleTransaction;
      const transactionId = typeof transaction.id === "string" ? transaction.id : "";
      if (!transactionId) throw new Error("paddle_transaction_missing");
      const remoteTransaction = await getPaddleTransaction(paddle, transactionId);
      if (isPaddleLessonCheckout(remoteTransaction)) {
        // «Clase suelta · US$4,90»: one payment, one class, no subscription and no purchase claim.
        const purchase = verifiedPaddleLessonPurchase(remoteTransaction, paddle);
        if (!purchase) throw new Error("paddle_lesson_transaction_mismatch");
        await recordLessonPurchase(env.DB, purchase);
        await finishPaddleWebhook(env.DB, eventId, "processed");
        return Response.json({ ok: true });
      }
      if (isPaddlePackCheckout(remoteTransaction)) {
        // «Pack de gramática por nivel»: one payment, every PRO grammar class of one level, permanent.
        const purchase = verifiedPaddlePackPurchase(remoteTransaction, paddle);
        if (!purchase) throw new Error("paddle_pack_transaction_mismatch");
        await recordLessonPurchase(env.DB, purchase);
        await finishPaddleWebhook(env.DB, eventId, "processed");
        return Response.json({ ok: true });
      }
      if (isPaddleDayPassCheckout(remoteTransaction)) {
        // Day pass: one payment, no subscription; access is a 24-hour grant.
        const passClaimId = customClaimId(remoteTransaction);
        if (passClaimId) {
          const claim = await getPurchaseClaim(env.DB, passClaimId);
          if (!claim || claim.provider !== "paddle" || claim.environment !== "live") throw new Error("paddle_claim_unknown");
          if (claim.status === "claimed" && claim.claimedUserId) {
            if (!validPaddleDayPassTransaction(remoteTransaction, paddle, passClaimId, "spanishcue_claim_id")) throw new Error("paddle_claim_transaction_mismatch");
            await grantDayPass(env.DB, { userId: claim.claimedUserId, transactionId, ...dayPassPeriod(remoteTransaction, occurredAt) });
          } else if (!(await verifyGuestPaddlePayment(env.DB, paddle, claim, transactionId, eventId))) {
            throw new Error("paddle_claim_payment_pending");
          }
        } else {
          const passUserId = customUserId(remoteTransaction as PaddleSubscription);
          if (!validPaddleDayPassTransaction(remoteTransaction, paddle, passUserId, "spanishcue_user_id")) throw new Error("paddle_day_pass_mismatch");
          await grantDayPass(env.DB, { userId: passUserId, transactionId, ...dayPassPeriod(remoteTransaction, occurredAt) });
        }
        // Funnel count: a verified US$1 day pass (unique per transaction, so retries never double count).
        await recordFunnelEvent(env.DB, { event: "day_pass_purchase", transactionId, ...paidFunnelContext(paddleAttributionFrom(remoteTransaction)) });
        // The year at US$88 reaches the buyer's inbox when the 24 hours are over (best effort, never throws).
        await schedulePassEndedMail(env, { transactionId, email: remoteTransaction.customer?.email, paidThrough: dayPassPeriod(remoteTransaction, occurredAt).paidThrough });
        await finishPaddleWebhook(env.DB, eventId, "processed");
        return Response.json({ ok: true });
      }
      const claimId = customClaimId(remoteTransaction);
      if (claimId) {
        const claim = await getPurchaseClaim(env.DB, claimId);
        if (!claim || claim.provider !== "paddle" || claim.environment !== "live") throw new Error("paddle_claim_unknown");
        if (claim.amountCents === 1500 && claim.paidAt && claim.providerSubscriptionId) paddle = { ...paddle, legacyMonthly: true };
        if (claim.status === "claimed" && claim.claimedUserId) {
          if (!validatePaddleClaimTransaction(remoteTransaction, paddle, claimId, claim.offerCode)) {
            throw new Error("paddle_claim_transaction_mismatch");
          }
          const subscriptionId = String(remoteTransaction.subscription_id || "");
          const subscription = await getPaddleSubscription(paddle, subscriptionId);
          if (!validatePaddleClaimSubscription(subscription, paddle, claimId, claim.offerCode)) {
            throw new Error("paddle_claim_subscription_mismatch");
          }
          const customerId = String(subscription.customer_id || "");
          const customer = remoteTransaction.customer;
          if (!customer || customer.id !== customerId || customerId !== claim.providerCustomerId) {
            throw new Error("paddle_claim_customer_mismatch");
          }
          const payment = paddleCompletedPayment(remoteTransaction, subscription, paddle);
          if (!payment || subscriptionId !== claim.providerSubscriptionId) throw new Error("paddle_claim_period_missing");
          await upsertPaddleSubscription(env.DB, {
            userId: claim.claimedUserId, subscriptionId, customerId, priceId: payment.priceId,
            offerCode: claim.offerCode, status: subscriptionStatus(subscription.status), nextBillingTime: subscription.next_billed_at, occurredAt,
          });
          const recorded = await recordPaddleCompletedPayment(env.DB, {
            userId: claim.claimedUserId, subscriptionId, transactionId, eventId,
            ...payment, occurredAt,
          }, billing);
          if (!payment.referralFree) await deliverPaddleServerConversion(env, env.DB, recorded, {
            transactionId, amountCents: payment.amountCents, currency: payment.currency, attribution: paddleAttributionFrom(subscription),
          });
          await processReferrals(env.DB, paddle, { userId: claim.claimedUserId, subscriptionId, subscription, referralFree: payment.referralFree });
          if (recorded.kind === "first" || recorded.kind === "trial") {
            await recordFunnelEvent(env.DB, { event: "pro_subscription", transactionId, ...paidFunnelContext(paddleAttributionFrom(subscription)) });
          }
        } else if (!(await verifyGuestPaddlePayment(env.DB, paddle, claim, transactionId, eventId))) {
          throw new Error("paddle_claim_payment_pending");
        } else {
          // Paid before creating an account: the first verified charge starts the subscription.
          await recordFunnelEvent(env.DB, { event: "pro_subscription", transactionId, ...paidFunnelContext(paddleAttributionFrom(remoteTransaction)) });
        }
        await finishPaddleWebhook(env.DB, eventId, "processed");
        return Response.json({ ok: true });
      }
      const subscriptionId = typeof remoteTransaction.subscription_id === "string" ? remoteTransaction.subscription_id : "";
      if (!subscriptionId) throw new Error("paddle_transaction_mismatch");
      const subscription = await getPaddleSubscription(paddle, subscriptionId);
      const userId = customUserId(subscription);
      if (!userId || !validatePaddleSubscription(subscription, paddle, userId)
          || !validatePaddleTransaction(remoteTransaction, paddle, userId)) throw new Error("paddle_subscription_mismatch");
      const payment = paddleCompletedPayment(remoteTransaction, subscription, paddle);
      if (!payment) throw new Error("paddle_payment_mismatch");

      await upsertPaddleSubscription(env.DB, {
        userId,
        subscriptionId,
        customerId: typeof subscription.customer_id === "string" ? subscription.customer_id : null,
        priceId: String(subscription.items?.[0].price?.id || ""),
        offerCode: billing.founderOffer.code,
        status: subscriptionStatus(subscription.status),
        nextBillingTime: subscription.next_billed_at,
        occurredAt,
      });
      const recorded = await recordPaddleCompletedPayment(env.DB, {
        userId,
        subscriptionId,
        transactionId,
        eventId,
        ...payment,
        occurredAt,
      }, billing);
      if (!payment.referralFree) await deliverPaddleServerConversion(env, env.DB, recorded, {
        transactionId, amountCents: payment.amountCents, currency: payment.currency, attribution: paddleAttributionFrom(subscription),
      });
      await processReferrals(env.DB, paddle, { userId, subscriptionId, subscription, referralFree: payment.referralFree });
      if (recorded.kind === "first" || recorded.kind === "trial") {
        await recordFunnelEvent(env.DB, { event: "pro_subscription", transactionId, ...paidFunnelContext(paddleAttributionFrom(subscription)) });
      }
      if (recorded.kind === "trial" && payment.offer === "promo") {
        await schedulePromoReminder(env, env.DB, { userId, provider: "paddle", subscriptionId, chargeAt: payment.paidThrough, startedAt: payment.paidAt });
      }
      await finishPaddleWebhook(env.DB, eventId, "processed");
      return Response.json({ ok: true });
    }

    if (eventType === "subscription.created" || eventType === "subscription.updated" || eventType === "subscription.canceled" || eventType === "subscription.activated" || eventType === "subscription.trialing" || eventType === "subscription.paused" || eventType === "subscription.past_due") {
      const subscription = data as unknown as PaddleSubscription;
      const subscriptionId = typeof subscription.id === "string" ? subscription.id : "";
      const claimId = customClaimId(subscription);
      if (claimId) {
        const claim = await getPurchaseClaim(env.DB, claimId);
        if (!claim || claim.provider !== "paddle" || claim.environment !== "live" ||
            (claim.providerSubscriptionId && claim.providerSubscriptionId !== subscriptionId) ||
            !validatePaddleClaimSubscription(subscription, paddle, claimId, claim.offerCode)) {
          throw new Error("paddle_claim_subscription_mismatch");
        }
        if (!claim.providerSubscriptionId && claim.status === "checkout") {
          await markPurchaseCheckout(env.DB, claimId, "paddle", { subscriptionId });
        }
        const status = eventType === "subscription.canceled" ? "CANCELLED" : subscriptionStatus(subscription.status);
        if (claim.claimedUserId && claim.status === "claimed") {
          await upsertPaddleSubscription(env.DB, {
            userId: claim.claimedUserId, subscriptionId,
            customerId: typeof subscription.customer_id === "string" ? subscription.customer_id : null,
            priceId: String(subscription.items?.[0].price?.id || ""), offerCode: claim.offerCode, status,
            nextBillingTime: subscription.next_billed_at, occurredAt,
          });
          if (status === "CANCELLED" || status === "SUSPENDED") {
            await applyPaddleLifecycle(env.DB, subscriptionId, { status, occurredAt, nextBillingTime: subscription.next_billed_at });
          }
        } else {
          await updatePurchaseLifecycle(env.DB, claimId, String(subscription.status || ""));
        }
        await finishPaddleWebhook(env.DB, eventId, "processed");
        return Response.json({ ok: true });
      }
      const userId = customUserId(subscription);
      if (!subscriptionId || !userId || !validatePaddleSubscription(subscription, paddle, userId)) {
        throw new Error("paddle_subscription_mismatch");
      }
      const status = eventType === "subscription.canceled" ? "CANCELLED" : subscriptionStatus(subscription.status);
      const existing = await upsertPaddleSubscription(env.DB, {
        userId,
        subscriptionId,
        customerId: typeof subscription.customer_id === "string" ? subscription.customer_id : null,
        priceId: String(subscription.items?.[0].price?.id || ""),
        offerCode: billing.founderOffer.code,
        status,
        nextBillingTime: subscription.next_billed_at,
        occurredAt,
      });
      if (existing && (status === "SUSPENDED" || status === "CANCELLED")) {
        await applyPaddleLifecycle(env.DB, subscriptionId, {
          status,
          customerId: typeof subscription.customer_id === "string" ? subscription.customer_id : null,
          nextBillingTime: subscription.next_billed_at,
          occurredAt,
        });
      }
      await finishPaddleWebhook(env.DB, eventId, "processed");
      return Response.json({ ok: true });
    }

    if (eventType === "transaction.payment_failed") {
      const transaction = data as unknown as PaddleTransaction;
      const subscriptionId = typeof transaction.subscription_id === "string" ? transaction.subscription_id : "";
      if (subscriptionId) {
        const subscription = await getPaddleSubscription(paddle, subscriptionId);
        const claimId = customClaimId(subscription);
        if (claimId) {
          const claim = await getPurchaseClaim(env.DB, claimId);
          if (!claim || claim.provider !== "paddle" || !validatePaddleClaimSubscription(subscription, paddle, claimId, claim.offerCode)) {
            throw new Error("paddle_claim_subscription_mismatch");
          }
          if (claim.status === "claimed" && claim.claimedUserId) {
            await applyPaddleLifecycle(env.DB, subscriptionId, { status: "SUSPENDED", occurredAt, paymentFailed: true });
          } else {
            await updatePurchaseLifecycle(env.DB, claimId, "past_due");
          }
          await finishPaddleWebhook(env.DB, eventId, "processed");
          return Response.json({ ok: true });
        }
        const userId = customUserId(subscription);
        if (userId && validatePaddleSubscription(subscription, paddle, userId)) {
          await upsertPaddleSubscription(env.DB, {
            userId,
            subscriptionId,
            customerId: typeof subscription.customer_id === "string" ? subscription.customer_id : null,
            priceId: String(subscription.items?.[0].price?.id || ""),
            offerCode: billing.founderOffer.code,
            status: "SUSPENDED",
            nextBillingTime: subscription.next_billed_at,
            occurredAt,
          });
          await applyPaddleLifecycle(env.DB, subscriptionId, {
            status: "SUSPENDED",
            customerId: typeof subscription.customer_id === "string" ? subscription.customer_id : null,
            nextBillingTime: subscription.next_billed_at,
            occurredAt,
            paymentFailed: true,
          });
        }
      }
      await finishPaddleWebhook(env.DB, eventId, "processed");
      return Response.json({ ok: true });
    }

    await finishPaddleWebhook(env.DB, eventId, "ignored");
    return Response.json({ ok: true });
  } catch (error) {
    const code = error instanceof Error ? error.message : "processing_failed";
    await finishPaddleWebhook(env.DB, eventId, "failed", code.slice(0, 80)).catch(() => undefined);
    console.error("paddle_webhook_processing_failed", { eventId, eventType, code: code.slice(0, 80) });
    return new Response("processing failed", { status: 500 });
  }
}
