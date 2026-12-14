export const PRO_PRODUCT_CODE = "spanishcue-pro";
export const FOUNDER_PLAN_CODE = "spanishcue-founder-monthly";
import { FOUNDER_LIMIT, MONTHLY_CENTS, REGULAR_MONTHLY_CENTS, usd } from "./site-facts";
import { LAUNCH_MONTHLY_CENTS } from "./promo-config";

export const APPROVED_PRICE_CENTS = 1500;
/** PayPal Live monthly plan at the current monthly price (app/site-facts.ts). Since 2026-12-03 (Ale: the base
 * price is the regular monthly again) it is again the regular-price plan, the one Evelyn's subscription already uses. Empty keeps the
 * legacy US$15 Founder plan from the environment. */
export const PAYPAL_LIVE_MONTHLY_PLAN_ID = "P-6KF00654VL845614NNLVQQNY";
export const PAYPAL_LIVE_PRICE_CENTS = MONTHLY_CENTS;
/** Earlier PayPal Live monthly plans whose subscribers KEEP their price (owner, 2026-12-01: never change
 * an existing subscriber's price). Never offered again; their subscriptions and renewals stay valid at that amount. */
export const PAYPAL_LIVE_PREVIOUS_PLANS = [
  { id: "P-3BD325196L6259056NMHLFBI", cents: LAUNCH_MONTHLY_CENTS },
] as const;
/** Amounts a PayPal payment may carry: the legacy US$15 Founder plan, the current plan and the earlier plans. */
export const PAYPAL_ALLOWED_CENTS = [APPROVED_PRICE_CENTS, PAYPAL_LIVE_PRICE_CENTS, ...PAYPAL_LIVE_PREVIOUS_PLANS.map((plan) => plan.cents)] as const;

export function paypalPreviousPlanCents(planId: unknown) {
  return PAYPAL_LIVE_PREVIOUS_PLANS.find((plan) => plan.id === planId)?.cents ?? null;
}
/** PayPal Live plan of the promo (US$0.99 for 10 days, then the regular monthly price, owner order 2026-11-26),
 * created once by the server on 2026-11-26 and pinned here. Sandbox finds or creates its own by name. */
export const PAYPAL_LIVE_PROMO_PLAN_ID = "P-87F77087HH263243MNMEGHGQ";
export const PAYPAL_PROMO_PLAN_NAME = `SpanishCue PRO · 10 días US$0.99, luego ${usd(REGULAR_MONTHLY_CENTS, "en")}/mes`;
/** The original 7-day promo plan (2026-11-17), created by the server and kept only so subscriptions
 * already on it stay valid. It is never offered again. */
export const PAYPAL_LIVE_PROMO_LEGACY_PLAN_ID = "P-3BW31966S0028752HNL6KR5Y";
export const APPROVED_CURRENCY = "USD";
export const APPROVED_FOUNDER_LIMIT = FOUNDER_LIMIT;
export const APPROVED_INTERVAL = { unit: "MONTH", count: 1 } as const;

export type BillingRuntimeConfig = {
  paypalEnv: "sandbox" | "live";
  clientId: string;
  clientSecret: string;
  webhookId: string;
  productId: string;
  founderPlanId: string;
  /** The environment's previous Founder plan; only subscriptions already on it stay valid. */
  legacyFounderPlanId?: string;
  /** Set per request only after the promo plan was fetched from PayPal and its terms verified. */
  promoPlanId?: string;
  /** Length in days of that verified promo plan's paid trial (10, or 7 on the original plan). */
  promoPlanDays?: number;
  publicCheckoutEnabled: boolean;
  supervisedUserId: string;
  founderOffer: {
    enabled: boolean;
    code: string;
    limit: number;
    priceUsd: number;
  };
};

type RuntimeValues = Partial<Record<
  | "PAYPAL_ENV"
  | "PAYPAL_CLIENT_ID"
  | "PAYPAL_CLIENT_SECRET"
  | "PAYPAL_WEBHOOK_ID"
  | "PAYPAL_PRODUCT_ID"
  | "PAYPAL_FOUNDER_PLAN_ID"
  | "PAYPAL_SANDBOX_CLIENT_ID"
  | "PAYPAL_SANDBOX_CLIENT_SECRET"
  | "PAYPAL_SANDBOX_WEBHOOK_ID"
  | "PAYPAL_SANDBOX_PRODUCT_ID"
  | "PAYPAL_SANDBOX_FOUNDER_PLAN_ID"
  | "PAYPAL_LIVE_CLIENT_ID"
  | "PAYPAL_LIVE_CLIENT_SECRET"
  | "PAYPAL_LIVE_WEBHOOK_ID"
  | "PAYPAL_LIVE_PRODUCT_ID"
  | "PAYPAL_LIVE_FOUNDER_PLAN_ID"
  | "PAYPAL_PUBLIC_CHECKOUT_ENABLED"
  | "PAYPAL_LIVE_SUPERVISED_USER_ID"
  | "FOUNDER_OFFER_ENABLED"
  | "FOUNDER_OFFER_CODE"
  | "FOUNDER_LIMIT"
  | "FOUNDER_PRICE_USD",
  string | undefined
>>;

function bool(value: string | undefined, fallback: boolean) {
  if (value === undefined || value === "") return fallback;
  return value.trim().toLowerCase() === "true";
}

function whole(value: string | undefined, fallback: number, min: number, max: number) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= min && parsed <= max ? parsed : fallback;
}

export function billingConfig(values: unknown): BillingRuntimeConfig {
  const runtime = values && typeof values === "object" ? values as RuntimeValues : {};
  const paypalEnv = runtime.PAYPAL_ENV === "live" ? "live" : "sandbox";
  const prefix = paypalEnv === "live" ? "PAYPAL_LIVE" : "PAYPAL_SANDBOX";
  const scoped = (suffix: "CLIENT_ID" | "CLIENT_SECRET" | "WEBHOOK_ID" | "PRODUCT_ID" | "FOUNDER_PLAN_ID") => {
    const key = `${prefix}_${suffix}` as keyof RuntimeValues;
    const scopedValue = runtime[key]?.trim();
    // The old names remain a Sandbox-only bridge. Live can never inherit them.
    if (scopedValue || paypalEnv === "live") return scopedValue || "";
    return runtime[`PAYPAL_${suffix}` as keyof RuntimeValues]?.trim() || "";
  };
  return {
    paypalEnv,
    clientId: scoped("CLIENT_ID"),
    clientSecret: scoped("CLIENT_SECRET"),
    webhookId: scoped("WEBHOOK_ID"),
    productId: scoped("PRODUCT_ID"),
    founderPlanId: paypalEnv === "live" && PAYPAL_LIVE_MONTHLY_PLAN_ID ? PAYPAL_LIVE_MONTHLY_PLAN_ID : scoped("FOUNDER_PLAN_ID"),
    legacyFounderPlanId: scoped("FOUNDER_PLAN_ID"),
    publicCheckoutEnabled: bool(runtime.PAYPAL_PUBLIC_CHECKOUT_ENABLED, paypalEnv === "sandbox"),
    supervisedUserId: paypalEnv === "live" ? runtime.PAYPAL_LIVE_SUPERVISED_USER_ID?.trim() || "" : "",
    founderOffer: {
      enabled: bool(runtime.FOUNDER_OFFER_ENABLED, true),
      code: runtime.FOUNDER_OFFER_CODE?.trim() || "founder-1000-usd15-monthly",
      limit: whole(runtime.FOUNDER_LIMIT, APPROVED_FOUNDER_LIMIT, 1, APPROVED_FOUNDER_LIMIT),
      priceUsd: paypalEnv === "live" && PAYPAL_LIVE_MONTHLY_PLAN_ID ? PAYPAL_LIVE_PRICE_CENTS / 100 : whole(runtime.FOUNDER_PRICE_USD, 15, 1, 100000),
    },
  };
}

export function paypalReady(config: BillingRuntimeConfig) {
  return Boolean(config.clientId && config.clientSecret && config.webhookId && config.productId && config.founderPlanId);
}

export function billingReadiness(config: BillingRuntimeConfig, liveLegalReady: boolean) {
  if (!paypalReady(config)) return "unconfigured" as const;
  if (config.paypalEnv === "live") return liveLegalReady ? "live_ready" as const : "unconfigured" as const;
  return "sandbox_ready" as const;
}

export function checkoutAllowed(config: BillingRuntimeConfig, userId: string | null) {
  if (!paypalReady(config)) return false;
  if (config.publicCheckoutEnabled) return true;
  return config.paypalEnv === "live" && Boolean(userId && userId === config.supervisedUserId);
}

export function safeReturnTo(value: unknown) {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//") && value.length <= 300
    ? value
    : "/";
}
