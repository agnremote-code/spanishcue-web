import { PREVIOUS_ANNUAL_CENTS, REGULAR_MONTHLY_CENTS } from "./site-facts";

/** Catalog monthly PRO at the regular price (REGULAR_MONTHLY_CENTS), created by the owner in Paddle Live on 2026-11-03.
 * Since 2026-12-01 new monthly checkouts use a non-catalog launch price (app/site-facts.ts); this one stays valid. */
export const PADDLE_MONTHLY_PRICE_ID = "pri_01m6k17xns79tsteephk45n7qq";
/** The previous monthly price (US$15.00, then US$15.50). Kept only to validate subscriptions already on it. */
export const PADDLE_LEGACY_MONTHLY_PRICE_ID = "pri_01m38sk06dtyhga2d4h36rt5dc";
export const PADDLE_TRIAL_PRICE_ID = "pri_01m3xv2ybze2yve1phknvm3r4b";
export const PADDLE_PRODUCT_ID = "pro_01m38sbhv4c8756pat80kfhda0";
export const PADDLE_MONTHLY_CENTS = REGULAR_MONTHLY_CENTS;
export const PADDLE_TRIAL_CENTS = 200;
/** The 1-day US$2 trial (then the legacy US$15.50/month) is closed to new buyers since 2026-12-02: only the
 * current prices in app/site-facts.ts can be bought. Its price ID stays only to validate subscriptions already on it. */
export const PADDLE_TRIAL_OFFERED = false;
/** Catalog annual plan at the previous annual price (PREVIOUS_ANNUAL_CENTS), created by the owner in Paddle Live on 2026-11-03.
 * Since 2026-12-01 new annual checkouts use a non-catalog price at ANNUAL_CENTS; this one stays valid. */
export const PADDLE_ANNUAL_PRICE_ID = "pri_01m6k19ak3sep13j06ysgrxzp7";
/** The previous annual price (US$129/year, 2026-10-31). Kept only to validate subscriptions already on it. */
export const PADDLE_LEGACY_ANNUAL_PRICE_ID = "pri_01m684zshhms5kzznb7s3kjfss";
export const PADDLE_LEGACY_ANNUAL_CENTS = 12900;
export const PADDLE_ANNUAL_CENTS = PREVIOUS_ANNUAL_CENTS;
/** «Invitá a un colega»: one-period 100% discount (monthly price only, no checkout code), created by the owner in Paddle Live on 2026-10-31. */
export const PADDLE_REFERRAL_DISCOUNT_ID = "dsc_01m686383k32zpnm3t5geedqss";
/** `promo`: first days US$0.99, then the regular monthly; `discount10`: US$17.91 first month (10% off); both on
 * non-catalog prices of the same product (app/promo-config.ts). */
/** `quarterly`: every 3 months at QUARTERLY_CENTS (app/site-facts.ts), non-catalog, card only (2026-12-03). */
/** `referral50`: half of the first month for a teacher invited by a colleague (2026-12-08), then the regular monthly. */
export type PaddleOffer = "monthly" | "trial" | "annual" | "promo" | "discount10" | "daypass" | "annual88" | "quarterly" | "referral50";

export type PaddleRuntimeConfig = {
  apiKey: string;
  clientToken: string;
  priceId: string;
  trialPriceId?: string;
  annualPriceId?: string;
  /** Server-only compatibility for a subscription already paid before repricing. */
  legacyMonthly?: boolean;
  webhookSecret: string;
};

type PaddleEnv = Partial<Record<
  | "PADDLE_API_KEY"
  | "PADDLE_CLIENT_TOKEN"
  | "PADDLE_PRICE_ID"
  | "PADDLE_TRIAL_PRICE_ID"
  | "PADDLE_ANNUAL_PRICE_ID"
  | "PADDLE_WEBHOOK_SECRET",
  string | undefined
>>;

export function paddleConfig(input: unknown): PaddleRuntimeConfig {
  const env = input && typeof input === "object" ? input as PaddleEnv : {};
  return {
    apiKey: env.PADDLE_API_KEY?.trim() || "",
    clientToken: env.PADDLE_CLIENT_TOKEN?.trim() || "",
    // Pinned in code: the production variable still names the legacy price.
    priceId: PADDLE_MONTHLY_PRICE_ID,
    trialPriceId: env.PADDLE_TRIAL_PRICE_ID?.trim() || PADDLE_TRIAL_PRICE_ID,
    annualPriceId: PADDLE_ANNUAL_PRICE_ID,
    webhookSecret: env.PADDLE_WEBHOOK_SECRET?.trim() || "",
  };
}

export function paddleReady(config: PaddleRuntimeConfig) {
  return Boolean(config.apiKey && config.clientToken && config.priceId === PADDLE_MONTHLY_PRICE_ID && config.trialPriceId === PADDLE_TRIAL_PRICE_ID && config.webhookSecret);
}

export function paddleAnnualReady(config: PaddleRuntimeConfig) {
  return paddleReady(config) && Boolean(PADDLE_ANNUAL_PRICE_ID) && config.annualPriceId === PADDLE_ANNUAL_PRICE_ID;
}
