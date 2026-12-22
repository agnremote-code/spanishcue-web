import { env } from "cloudflare:workers";
import { accountIdFromHeaders } from "../../../access-policy";
import { paidAccessFromHeaders } from "../../../prueba/trial";
import { billingConfig, billingReadiness, checkoutAllowed } from "../../../billing-config";
import { getFounderOfferStatus, promoWeekEligible } from "../../../../db/billing";
import { ensurePaypalPromoPlan } from "../../../paypal-server";
import { annualCentsAt, FEATURED_PLAN, FOUNDER_PRICE_CLOSES_AT, FOUNDER_PRICE_CLOSES_AT_MS, MONTHLY_CENTS, REGULAR_MONTHLY_CENTS } from "../../../site-facts";
import { DISCOUNT_10_OFFERED, DISCOUNT_10_CENTS, DISCOUNT_10_PERCENT, DISCOUNT_10_THEN_CENTS, PROMO_WEEK_CENTS, PROMO_WEEK_DAYS, PROMO_WEEK_ENDS_AT, PROMO_WEEK_THEN_CENTS, promoWeekActive } from "../../../promo-config";
import { legalOperator } from "../../../legal/operator";
import { ANNUAL_PASS_CENTS, ANNUAL_PASS_THEN_CENTS, DAY_PASS_CENTS } from "../../../promo-config";
import { annualPassOfferSource } from "../../../../db/day-pass";
import { PADDLE_TRIAL_OFFERED, paddleAnnualReady, paddleConfig, paddleReady } from "../../../paddle-config";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const config = billingConfig(env);
    const status = await getFounderOfferStatus(env.DB, config);
    // `checkoutLive` is the pre-existing client contract. In Sandbox it means
    // checkout is test-ready; in Live it additionally requires legal details.
    const readiness = billingReadiness(config, Boolean(legalOperator(env)));
    const userId = accountIdFromHeaders(request.headers);
    const checkoutLive = readiness !== "unconfigured" && checkoutAllowed(config, userId);
    const paddleCheckoutAvailable = readiness === "live_ready"
      && config.publicCheckoutEnabled
      && paddleReady(paddleConfig(env));
    // «Primera semana por US$0,99»: by card through Paddle, and by PayPal once its promo plan is verified.
    const promoActive = promoWeekActive() && status.available;
    const promoCard = promoActive && paddleCheckoutAvailable;
    let promoPaypal = false;
    if (promoActive && checkoutLive && config.paypalEnv === "live") {
      try { promoPaypal = Boolean(await ensurePaypalPromoPlan(config)); } catch { promoPaypal = false; }
    }
    return Response.json({
      ...status,
      promoWeek: {
        available: promoCard || promoPaypal,
        cardAvailable: promoCard,
        paypalAvailable: promoPaypal,
        priceUsd: PROMO_WEEK_CENTS / 100,
        days: PROMO_WEEK_DAYS,
        thenPriceUsd: PROMO_WEEK_THEN_CENTS / 100,
        endsAt: PROMO_WEEK_ENDS_AT,
        // null: not signed in yet. The promo is for teachers who never paid before.
        eligible: userId ? await promoWeekEligible(env.DB, userId) : null,
      },
      // «10% de descuento en tu próxima suscripción»: card only, for signed-in teachers without PRO.
      discount10: {
        cardAvailable: DISCOUNT_10_OFFERED && status.available && paddleCheckoutAvailable,
        percent: DISCOUNT_10_PERCENT,
        priceUsd: DISCOUNT_10_CENTS / 100,
        thenPriceUsd: DISCOUNT_10_THEN_CENTS / 100,
        // null: not signed in yet.
        eligible: userId ? !paidAccessFromHeaders(request.headers) : null,
      },
      // «Pase de un día · US$1»: card only, no account needed before paying.
      dayPass: { cardAvailable: paddleCheckoutAvailable, priceUsd: DAY_PASS_CENTS / 100 },
      // The founder price closes on a date the server decides (owner, 2026-12-01).
      founderClose: { closesAt: FOUNDER_PRICE_CLOSES_AT, open: Date.now() < FOUNDER_PRICE_CLOSES_AT_MS },
      // The year at US$88 after a pass: once, signed in, never subscribed before.
      annualPass: {
        cardAvailable: paddleCheckoutAvailable,
        priceUsd: ANNUAL_PASS_CENTS / 100,
        thenPriceUsd: ANNUAL_PASS_THEN_CENTS / 100,
        eligible: userId ? Boolean(await annualPassOfferSource(env.DB, userId)) : null,
      },
      priceUsd: MONTHLY_CENTS / 100,
      regularPriceUsd: REGULAR_MONTHLY_CENTS / 100,
      paypalPriceUsd: config.founderOffer.priceUsd,
      trialPriceUsd: 2,
      trialDays: 1,
      trialCheckoutAvailable: PADDLE_TRIAL_OFFERED && paddleCheckoutAvailable,
      // The annual the checkout charges right now (US$99 for new buyers after the founder close).
      annualPriceUsd: annualCentsAt() / 100,
      featuredPlan: FEATURED_PLAN,
      annualCheckoutAvailable: paddleCheckoutAvailable && paddleAnnualReady(paddleConfig(env)),
      checkoutLive,
      checkoutAvailable: checkoutLive || paddleCheckoutAvailable,
      // This flag excludes Sandbox and supervised-only accounts for public marketing pages.
      publicCheckoutAvailable: readiness === "live_ready" && config.publicCheckoutEnabled,
      paddleCheckoutAvailable,
      mode: config.paypalEnv,
      readiness,
    }, { headers: { "cache-control": "no-store" } });
  } catch {
    return Response.json({ enabled: false, available: false }, { status: 503 });
  }
}
