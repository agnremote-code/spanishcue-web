import { env } from "cloudflare:workers";
import { accountIdFromHeaders, safeRelativeReturnPath } from "../../../../access-policy";
import { paidAccessFromHeaders } from "../../../../prueba/trial";
import { billingConfig, billingReadiness } from "../../../../billing-config";
import { legalOperator } from "../../../../legal/operator";
import { PADDLE_TRIAL_OFFERED, paddleAnnualReady, paddleConfig, paddleReady, type PaddleOffer } from "../../../../paddle-config";
import { createPaddleCheckoutTransaction, getPaddleTransaction, paddleOffer, sanitizePaddleAttribution, type PaddleAttribution } from "../../../../paddle-server";
import { getFounderOfferStatus, promoWeekEligible } from "../../../../../db/billing";
import { DISCOUNT_10_OFFERED, promoWeekActive } from "../../../../promo-config";
import { authorizePurchaseClaim, getOrCreatePurchaseClaim } from "../../../../purchase-claim-cookie";
import { referralCodeFromCookie } from "../../../../referrals-server";
import { referralCodeOwner } from "../../../../../db/referrals";
import { lockPurchaseCheckout, markPurchaseCheckout, releasePurchaseCheckout } from "../../../../../db/purchase-claims";
import { isPaddleDayPassCheckout } from "../../../../day-pass";
import { annualPassOfferSource } from "../../../../../db/day-pass";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return Response.json({ error: "Origen no válido." }, { status: 403 });
  }
  const userId = accountIdFromHeaders(request.headers);
  // Paid or owner access only: an account in its free trial (app/prueba/trial.ts) can subscribe at any moment.
  if (userId && paidAccessFromHeaders(request.headers)) {
    return Response.json({ error: "Tu cuenta ya tiene acceso PRO." }, { status: 409 });
  }

  const billing = billingConfig(env);
  const paddle = paddleConfig(env);
  if (billingReadiness(billing, Boolean(legalOperator(env))) !== "live_ready" || !paddleReady(paddle)) {
    return Response.json({ error: "El pago con tarjeta todavía no está disponible." }, { status: 503 });
  }
  if (!billing.publicCheckoutEnabled) {
    return Response.json({ error: "El checkout público todavía no está habilitado." }, { status: 503 });
  }

  if (!userId) {
    const existing = await authorizePurchaseClaim(env.DB, request.headers.get("cookie"), "paddle");
    if (existing?.environment === "live" && existing.offerCode === billing.founderOffer.code &&
        existing.provider === "paddle" && ["paid", "claiming"].includes(existing.status)) {
      return Response.json({ claimUrl: "/pro/claim?provider=paddle" }, { headers: { "cache-control": "private, no-store" } });
    }
  }

  const founder = await getFounderOfferStatus(env.DB, billing);
  if (!founder.available) return Response.json({ error: "El precio fundador ya no está disponible." }, { status: 409 });

  let returnTo = "/";
  let offer: PaddleOffer = "monthly";
  let attribution: PaddleAttribution = {};
  const referralCode = referralCodeFromCookie(request.headers.get("cookie"));
  try {
    const raw = await request.text();
    if (raw.length > 3000) throw new Error("invalid_request");
    const requested = JSON.parse(raw) as { returnTo?: unknown; offer?: unknown; priceId?: unknown; attribution?: unknown };
    attribution = sanitizePaddleAttribution(requested.attribution);
    if (requested.priceId !== undefined || (requested.offer !== undefined && requested.offer !== "monthly" && requested.offer !== "trial" && requested.offer !== "annual" && requested.offer !== "promo" && requested.offer !== "discount10" && requested.offer !== "daypass" && requested.offer !== "annual88" && requested.offer !== "quarterly")
      || ((requested.offer === "annual" || requested.offer === "quarterly") && !paddleAnnualReady(paddle))) throw new Error("invalid_offer");
    offer = requested.offer === "trial" ? "trial" : requested.offer === "annual" ? "annual" : requested.offer === "promo" ? "promo" : requested.offer === "discount10" ? "discount10" : requested.offer === "daypass" ? "daypass" : requested.offer === "annual88" ? "annual88" : requested.offer === "quarterly" ? "quarterly" : "monthly";
    // The 10% offer is retired while the launch monthly (cheaper) is on sale: it checks out at that price.
    if (offer === "discount10" && !DISCOUNT_10_OFFERED) offer = "monthly";
    returnTo = safeRelativeReturnPath(typeof requested.returnTo === "string" && requested.returnTo.length <= 300 ? requested.returnTo : null);
  } catch { return Response.json({ error: "Solicitud no válida." }, { status: 400 }); }

  // «Trae a un colega» (Ale, 2026-12-08): with a valid colleague link, the monthly checks out at half price for
  // the first month. A signed-in account gets it only if it never paid before and the link is not its own.
  let referralOk = Boolean(referralCode);
  if (referralCode) {
    const owner = await referralCodeOwner(env.DB, referralCode);
    referralOk = Boolean(owner) && owner !== userId && (!userId || await promoWeekEligible(env.DB, userId));
  }
  if (offer === "monthly" && referralOk) offer = "referral50";
  // The colleague's code travels with subscriptions only (monthly at half, annual, 3 months): never with one-offs or other promos.
  const checkoutReferral = referralOk && (offer === "referral50" || offer === "annual" || offer === "quarterly") ? referralCode : null;

  // Legacy 1-day trial (then US$15.50/month): closed, never sold again (app/paddle-config.ts).
  if (offer === "trial" && !PADDLE_TRIAL_OFFERED) return Response.json({ error: "Esta oferta ya no está disponible.", code: "offer_closed" }, { status: 410 });

  if (offer === "promo") {
    // The promo week needs an account: it is only for teachers who never paid before.
    if (!userId) return Response.json({ error: "Crea tu cuenta gratis o inicia sesión para usar la promo.", code: "promo_account_required" }, { status: 401 });
    if (!promoWeekActive()) return Response.json({ error: "La promo ya terminó.", code: "promo_ended" }, { status: 410 });
    if (!(await promoWeekEligible(env.DB, userId))) {
      return Response.json({ error: "La promo es solo para la primera suscripción.", code: "promo_not_eligible" }, { status: 409 });
    }
  }

  // «10% de descuento»: the entry offer since 2026-12-01, open to buyers without an account (Ale,
  // 2026-12-01: no registration before paying). Signed-in PRO accounts were turned away above; a buyer
  // without an account pays first and the purchase claim creates the account from the payment email.

  // The year at US$88: once, for an account that bought a day pass and never subscribed.
  let fromPass: string | null = null;
  if (offer === "annual88") {
    if (!userId) return Response.json({ error: "Inicia sesión con el email del pase.", code: "pass_account_required" }, { status: 401 });
    fromPass = await annualPassOfferSource(env.DB, userId);
    if (!fromPass) return Response.json({ error: "Esta oferta es solo para quien compró un pase de un día.", code: "pass_offer_not_eligible" }, { status: 409 });
  }

  try {
    if (!userId) {
      let cookie = request.headers.get("cookie");
      const previous = await authorizePurchaseClaim(env.DB, cookie, "paddle");
      if (previous?.status === "checkout" && previous.providerPaymentId) {
        const transaction = await getPaddleTransaction(paddle, previous.providerPaymentId);
        if (transaction.status === "completed") return Response.json({ claimUrl: "/pro/claim?provider=paddle" });
        if ((offer === "daypass") !== isPaddleDayPassCheckout(transaction) || (offer !== "daypass" && paddleOffer(transaction, paddle) !== offer)) cookie = null;
      }
      const { claim, setCookie } = await getOrCreatePurchaseClaim(env.DB, cookie, "paddle", {
        environment: "live", offerCode: billing.founderOffer.code, returnTo,
      });
      const headers = { "cache-control": "private, no-store", ...(setCookie ? { "set-cookie": setCookie } : {}) };
      if (claim.status === "checkout" && claim.providerPaymentId) {
        return Response.json({ transactionId: claim.providerPaymentId, clientToken: paddle.clientToken }, { headers });
      }
      const locked = await lockPurchaseCheckout(env.DB, claim.claimId, "paddle");
      if (!locked) return Response.json({ error: "Estamos preparando tu pago. Vuelve a intentarlo en unos segundos." }, { status: 409, headers });
      try {
        const transactionId = await createPaddleCheckoutTransaction(paddle, {
          claimId: claim.claimId, offerCode: billing.founderOffer.code, offer, attribution,
          referralCode: checkoutReferral,
        });
        await markPurchaseCheckout(env.DB, claim.claimId, "paddle", { paymentId: transactionId });
        return Response.json({ transactionId, clientToken: paddle.clientToken }, { headers });
      } catch (error) {
        await releasePurchaseCheckout(env.DB, claim.claimId, "paddle");
        throw error;
      }
    }
    const transactionId = await createPaddleCheckoutTransaction(paddle, {
      userId,
      offer,
      offerCode: billing.founderOffer.code,
      attribution,
      // The promo week, the 10% offer and one-off purchases do not stack with «Trae a un colega».
      referralCode: checkoutReferral,
      fromPass,
    });
    return Response.json(
      { transactionId, clientToken: paddle.clientToken },
      { headers: { "cache-control": "private, no-store" } },
    );
  } catch {
    return Response.json({ error: "No pudimos iniciar el pago con tarjeta." }, { status: 502 });
  }
}
