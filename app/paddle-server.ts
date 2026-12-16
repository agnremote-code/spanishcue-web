import { ANNUAL_CENTS, FOUNDER_ANNUAL_CENTS, POST_FOUNDER_ANNUAL_CENTS, QUARTERLY_CENTS, QUARTERLY_MONTHS, annualCentsAt, usd } from "./site-facts";
import { CURRENT_MONTHLY_CENTS, NONCATALOG_MONTHLY_CENTS } from "./promo-config";
import { REFERRAL_HALF_CENTS, REFERRAL_HALF_CODE, REFERRAL_HALF_THEN_CENTS } from "./promo-config";
import { ANNUAL_PASS_CENTS, ANNUAL_PASS_CODE, ANNUAL_PASS_THEN_CENTS, DISCOUNT_10_CENTS, DISCOUNT_10_CODE, DISCOUNT_10_THEN_CENTS, PROMO_ALLOWED_DAYS, PROMO_WEEK_CENTS, PROMO_WEEK_CODE, PROMO_WEEK_DAYS, PROMO_WEEK_THEN_CENTS } from "./promo-config";
import { paddleDayPassPrice } from "./day-pass";
import { PADDLE_MONTHLY_PRICE_ID, PADDLE_LEGACY_MONTHLY_PRICE_ID, PADDLE_TRIAL_PRICE_ID, PADDLE_ANNUAL_PRICE_ID, PADDLE_LEGACY_ANNUAL_PRICE_ID, PADDLE_LEGACY_ANNUAL_CENTS, PADDLE_MONTHLY_CENTS, PADDLE_TRIAL_CENTS, PADDLE_ANNUAL_CENTS, PADDLE_PRODUCT_ID, PADDLE_REFERRAL_DISCOUNT_ID, type PaddleRuntimeConfig, type PaddleOffer } from "./paddle-config";

type PaddlePrice = {
  id?: unknown; product_id?: unknown; tax_mode?: unknown;
  unit_price?: { amount?: unknown; currency_code?: unknown };
  billing_cycle?: { interval?: unknown; frequency?: unknown } | null;
  trial_period?: { interval?: unknown; frequency?: unknown; requires_payment_method?: unknown; unit_price?: { amount?: unknown; currency_code?: unknown } | null } | null;
};

type PaddleTransaction = {
  id?: unknown;
  status?: unknown;
  subscription_id?: unknown;
  customer_id?: unknown;
  customer?: { id?: unknown; email?: unknown } | null;
  custom_data?: unknown;
  currency_code?: unknown;
  discount_id?: unknown;
  billing_period?: { starts_at?: unknown; ends_at?: unknown } | null;
  billed_at?: unknown;
  items?: Array<{
    quantity?: unknown;
    price?: PaddlePrice;
  }>;
  details?: { totals?: { total?: unknown } };
};

type PaddleSubscription = {
  id?: unknown;
  status?: unknown;
  customer_id?: unknown;
  custom_data?: unknown;
  next_billed_at?: unknown;
  discount?: { id?: unknown } | null;
  current_billing_period?: { starts_at?: unknown; ends_at?: unknown } | null;
  items?: Array<{
    quantity?: unknown;
    price?: PaddlePrice;
  }>;
};

type PaddleResponse<T> = {
  data?: T;
  error?: { type?: unknown; code?: unknown; detail?: unknown };
  meta?: { request_id?: unknown };
};

function safePaddleDiagnostic(value: unknown, config: PaddleRuntimeConfig, maxLength: number) {
  if (typeof value !== "string") return null;
  let safe = value.slice(0, 1000);
  for (const secret of [config.apiKey, config.clientToken, config.webhookSecret]) {
    if (secret) safe = safe.replaceAll(secret, "[redacted]");
  }
  return safe
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, "[redacted]")
    .replace(/(?:Bearer\s+|__Host-spanishcue-claim-[\w-]+=)[^\s;]+/gi, "[redacted]")
    .replace(/\b[a-f0-9]{64}\b/gi, "[redacted]")
    .replace(/\bpdl_(?:live|sdbx)_[\w-]+\b/gi, "[redacted]")
    .replace(/\b[A-Za-z0-9_-]{40,}\b/g, "[redacted]")
    .slice(0, maxLength);
}

function paddleHeaders(config: PaddleRuntimeConfig) {
  return {
    authorization: `Bearer ${config.apiKey}`,
    "content-type": "application/json",
    "paddle-version": "1",
  };
}

async function paddleJson<T>(config: PaddleRuntimeConfig, path: string, init: RequestInit = {}) {
  const response = await fetch(`https://api.paddle.com${path}`, {
    ...init,
    headers: { ...paddleHeaders(config), ...(init.headers || {}) },
  });
  const parsed = await response.json().catch(() => null);
  const body = parsed && typeof parsed === "object" ? parsed as PaddleResponse<T> : {};
  if (!response.ok) {
    console.error("paddle_api_error", {
      status: response.status,
      method: init.method || "GET",
      path: path.split("?")[0].replace(/^(\/(?:transactions|subscriptions))\/[^/]+/, "$1/:id"),
      type: safePaddleDiagnostic(body.error?.type, config, 80),
      code: safePaddleDiagnostic(body.error?.code, config, 80),
      detail: safePaddleDiagnostic(body.error?.detail, config, 400),
      requestId: safePaddleDiagnostic(body.meta?.request_id, config, 80),
    });
    // Paddle's error code travels with the failure (webhook ledger error_code) so a 403 says which permission is missing.
    const code = safePaddleDiagnostic(body.error?.code, config, 40)?.replace(/[^a-z0-9_]/gi, "");
    throw new Error(`paddle_api_${response.status}${code ? `_${code}` : ""}`);
  }
  if (!body.data) throw new Error(`paddle_api_${response.status}`);
  return body.data;
}

export async function createPaddleCheckoutTransaction(
  config: PaddleRuntimeConfig,
  input: ({ userId: string; claimId?: never } | { claimId: string; userId?: never }) & {
    offerCode: string; offer?: PaddleOffer; attribution?: PaddleAttribution; referralCode?: string | null; fromPass?: string | null;
  },
) {
  const data = await paddleJson<PaddleTransaction>(config, "/transactions", {
    method: "POST",
    body: JSON.stringify({
      items: [input.offer === "daypass" ? { price: paddleDayPassPrice(), quantity: 1 }
        : input.offer === "annual88" ? { price: paddleAnnualPassPrice(), quantity: 1 }
        : input.offer === "promo" ? { price: paddlePromoPrice(), quantity: 1 }
        : input.offer === "discount10" ? { price: paddleDiscount10Price(), quantity: 1 }
        : input.offer === "referral50" ? { price: paddleReferralHalfPrice(), quantity: 1 }
        : input.offer === "annual" ? { price: paddleAnnualPrice(), quantity: 1 }
        : input.offer === "quarterly" ? { price: paddleQuarterlyPrice(), quantity: 1 }
        : input.offer === "trial" ? { price_id: config.trialPriceId, quantity: 1 }
        : CURRENT_MONTHLY_CENTS === PADDLE_MONTHLY_CENTS ? { price_id: config.priceId, quantity: 1 }
        : { price: paddleMonthlyPrice(), quantity: 1 }],
      currency_code: "USD",
      collection_mode: "automatic",
      custom_data: {
        ...(input.claimId ? { spanishcue_claim_id: input.claimId } : { spanishcue_user_id: input.userId }),
        spanishcue_offer_code: input.offerCode,
        spanishcue_checkout_offer: input.offer || "monthly",
        ...paddleAttributionData(input.attribution),
        ...(input.referralCode && REFERRAL_CODE.test(input.referralCode) ? { spanishcue_ref: input.referralCode } : {}),
        ...(input.fromPass && /^txn_[a-z0-9]{26}$/.test(input.fromPass) ? { spanishcue_from_pass: input.fromPass } : {}),
      },
    }),
  });
  if (typeof data.id !== "string" || !data.id.startsWith("txn_")) throw new Error("paddle_transaction_invalid");
  return data.id;
}

/** The monthly price of a new checkout while it differs from the catalog one (launch test, 2026-12-01):
 * a non-catalog monthly price of the PRO product, no trial. Nothing in the Paddle catalog changes. */
export function paddleMonthlyPrice() {
  return {
    product_id: PADDLE_PRODUCT_ID,
    name: `SpanishCue PRO mensual ${usd(CURRENT_MONTHLY_CENTS, "en")}`,
    description: `SpanishCue PRO: ${usd(CURRENT_MONTHLY_CENTS, "en")} every month until cancelled`,
    unit_price: { amount: String(CURRENT_MONTHLY_CENTS), currency_code: "USD" },
    billing_cycle: { interval: "month", frequency: 1 },
    tax_mode: "internal",
    quantity: { minimum: 1, maximum: 1 },
    custom_data: { spanishcue_promo: `mensual-${CURRENT_MONTHLY_CENTS}` },
  };
}

/** The annual price of a new checkout (app/site-facts.ts): a non-catalog yearly price, no trial. It follows the
 * server clock: FOUNDER_ANNUAL_CENTS until the founder price closes, POST_FOUNDER_ANNUAL_CENTS after (Ale, 2026-12-03). */
export function paddleAnnualPrice(nowMs: number = Date.now()) {
  const ANNUAL_CENTS = annualCentsAt(nowMs);
  return {
    product_id: PADDLE_PRODUCT_ID,
    name: `SpanishCue PRO anual ${usd(ANNUAL_CENTS, "en")}`,
    description: `SpanishCue PRO: ${usd(ANNUAL_CENTS, "en")} every year until cancelled`,
    unit_price: { amount: String(ANNUAL_CENTS), currency_code: "USD" },
    billing_cycle: { interval: "year", frequency: 1 },
    tax_mode: "internal",
    quantity: { minimum: 1, maximum: 1 },
    custom_data: { spanishcue_promo: `anual-${ANNUAL_CENTS}` },
  };
}

/** The 3-month plan (Ale, 2026-12-03): a non-catalog price billed every 3 months, no trial. */
export function paddleQuarterlyPrice() {
  return {
    product_id: PADDLE_PRODUCT_ID,
    name: `SpanishCue PRO 3 meses ${usd(QUARTERLY_CENTS, "en")}`,
    description: `SpanishCue PRO: ${usd(QUARTERLY_CENTS, "en")} every ${QUARTERLY_MONTHS} months until cancelled`,
    unit_price: { amount: String(QUARTERLY_CENTS), currency_code: "USD" },
    billing_cycle: { interval: "month", frequency: QUARTERLY_MONTHS },
    tax_mode: "internal",
    quantity: { minimum: 1, maximum: 1 },
    custom_data: { spanishcue_promo: `trimestral-${QUARTERLY_CENTS}` },
  };
}

/** The promo price is created with each transaction (non-catalog), on the PRO product: the first
 * PROMO_WEEK_DAYS days US$0.99, then the regular monthly price. Nothing in the Paddle catalog changes. */
export function paddlePromoPrice() {
  return {
    product_id: PADDLE_PRODUCT_ID,
    name: `First ${PROMO_WEEK_DAYS} days US$0.99, then ${usd(PROMO_WEEK_THEN_CENTS, "en")}/month`,
    description: `SpanishCue PRO promo ${PROMO_WEEK_CODE}: ${PROMO_WEEK_DAYS} days at US$0.99, then ${usd(PROMO_WEEK_THEN_CENTS, "en")} monthly`,
    unit_price: { amount: String(PROMO_WEEK_THEN_CENTS), currency_code: "USD" },
    billing_cycle: { interval: "month", frequency: 1 },
    trial_period: {
      interval: "day", frequency: PROMO_WEEK_DAYS, requires_payment_method: true,
      unit_price: { amount: String(PROMO_WEEK_CENTS), currency_code: "USD" },
    },
    tax_mode: "internal",
    quantity: { minimum: 1, maximum: 1 },
    custom_data: { spanishcue_promo: PROMO_WEEK_CODE },
  };
}

/** The 10% offer: a non-catalog price of the PRO product whose first month (a paid one-month trial
 * period) costs US$17.91, then the regular monthly price. Nothing in the Paddle catalog changes. */
export function paddleDiscount10Price() {
  return {
    product_id: PADDLE_PRODUCT_ID,
    name: `First month 10% off (US$17.91), then ${usd(DISCOUNT_10_THEN_CENTS, "en")}/month`,
    description: `SpanishCue PRO offer ${DISCOUNT_10_CODE}: first month US$17.91, then ${usd(DISCOUNT_10_THEN_CENTS, "en")} monthly`,
    unit_price: { amount: String(DISCOUNT_10_THEN_CENTS), currency_code: "USD" },
    billing_cycle: { interval: "month", frequency: 1 },
    trial_period: {
      interval: "month", frequency: 1, requires_payment_method: true,
      unit_price: { amount: String(DISCOUNT_10_CENTS), currency_code: "USD" },
    },
    tax_mode: "internal",
    quantity: { minimum: 1, maximum: 1 },
    custom_data: { spanishcue_promo: DISCOUNT_10_CODE },
  };
}

/** «Trae a un colega»: a non-catalog price of the PRO product whose first month (a paid one-month trial
 * period) costs half the regular monthly, then the regular monthly. Nothing in the Paddle catalog changes. */
export function paddleReferralHalfPrice() {
  return {
    product_id: PADDLE_PRODUCT_ID,
    name: `First month half price (${usd(REFERRAL_HALF_CENTS, "en")}), then ${usd(REFERRAL_HALF_THEN_CENTS, "en")}/month`,
    description: `SpanishCue PRO offer ${REFERRAL_HALF_CODE}: first month ${usd(REFERRAL_HALF_CENTS, "en")}, then ${usd(REFERRAL_HALF_THEN_CENTS, "en")} monthly`,
    unit_price: { amount: String(REFERRAL_HALF_THEN_CENTS), currency_code: "USD" },
    billing_cycle: { interval: "month", frequency: 1 },
    trial_period: {
      interval: "month", frequency: 1, requires_payment_method: true,
      unit_price: { amount: String(REFERRAL_HALF_CENTS), currency_code: "USD" },
    },
    tax_mode: "internal",
    quantity: { minimum: 1, maximum: 1 },
    custom_data: { spanishcue_promo: REFERRAL_HALF_CODE },
  };
}

/** The year after a day pass: a non-catalog yearly price of the PRO product whose first year (a paid
 * one-year trial period) costs US$88, then US$89 every year. Nothing in the Paddle catalog changes. */
export function paddleAnnualPassPrice() {
  return {
    product_id: PADDLE_PRODUCT_ID,
    name: "SpanishCue PRO anual: US$88 el primer año (pase descontado), luego US$89/año",
    description: `SpanishCue PRO ${ANNUAL_PASS_CODE}: first year US$88, then US$89 yearly`,
    unit_price: { amount: String(ANNUAL_PASS_THEN_CENTS), currency_code: "USD" },
    billing_cycle: { interval: "year", frequency: 1 },
    trial_period: {
      interval: "year", frequency: 1, requires_payment_method: true,
      unit_price: { amount: String(ANNUAL_PASS_CENTS), currency_code: "USD" },
    },
    tax_mode: "internal",
    quantity: { minimum: 1, maximum: 1 },
    custom_data: { spanishcue_promo: ANNUAL_PASS_CODE },
  };
}

/** Checks, without creating anything, that Paddle accepts the promo price (diagnostics only). */
export async function previewPaddlePromo(config: PaddleRuntimeConfig) {
  await paddleJson<unknown>(config, "/transactions/preview", {
    method: "POST",
    body: JSON.stringify({ items: [{ price: paddlePromoPrice(), quantity: 1, include_in_totals: true }], currency_code: "USD" }),
  });
  return true;
}

/** Referral codes are 8 characters from an unambiguous alphabet (see db/referrals.ts). */
export const REFERRAL_CODE = /^[A-HJ-NP-Z2-9]{8}$/;

/** Referral code stored on the subscription at checkout, if any. */
export function paddleReferralCode(entity: { custom_data?: unknown }) {
  const custom = entity.custom_data && typeof entity.custom_data === "object" ? entity.custom_data as Record<string, unknown> : {};
  return typeof custom.spanishcue_ref === "string" && REFERRAL_CODE.test(custom.spanishcue_ref) ? custom.spanishcue_ref : null;
}

export type PaddleAttribution = Partial<Record<(typeof attributionKeys)[number], string>>;
const attributionKeys = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "ga_client_id"] as const;

/** Only allow-listed ad identifiers with safe characters reach Paddle custom_data. */
export function sanitizePaddleAttribution(value: unknown): PaddleAttribution {
  if (!value || typeof value !== "object") return {};
  const input = value as Record<string, unknown>;
  const result: PaddleAttribution = {};
  for (const key of attributionKeys) {
    const item = input[key];
    if (typeof item === "string" && /^[A-Za-z0-9._~+-]{1,200}$/.test(item)) result[key] = item;
  }
  return result;
}

function paddleAttributionData(attribution?: PaddleAttribution) {
  return Object.fromEntries(Object.entries(sanitizePaddleAttribution(attribution)).map(([key, item]) => [`spanishcue_${key}`, item]));
}

/** Attribution stored on the Paddle subscription at checkout (renewals inherit it). */
export function paddleAttributionFrom(entity: { custom_data?: unknown }): PaddleAttribution {
  const custom = entity.custom_data && typeof entity.custom_data === "object" ? entity.custom_data as Record<string, unknown> : {};
  return sanitizePaddleAttribution(Object.fromEntries(attributionKeys.map((key) => [key, custom[`spanishcue_${key}`]])));
}

export async function getPaddleTransaction(config: PaddleRuntimeConfig, transactionId: string) {
  return paddleJson<PaddleTransaction>(config, `/transactions/${encodeURIComponent(transactionId)}?include=customer`);
}

/** Latest completed charges of one subscription (trial, first month, renewals). */
export async function listPaddleSubscriptionTransactions(config: PaddleRuntimeConfig, subscriptionId: string) {
  const query = new URLSearchParams({ subscription_id: subscriptionId, status: "completed", per_page: "12", order_by: "billed_at[DESC]", include: "customer" });
  const data = await paddleJson<PaddleTransaction[]>(config, `/transactions?${query}`);
  return Array.isArray(data) ? data : [];
}

export async function getPaddleSubscription(config: PaddleRuntimeConfig, subscriptionId: string) {
  return paddleJson<PaddleSubscription>(config, `/subscriptions/${encodeURIComponent(subscriptionId)}`);
}

function claimFromCustomData(value: unknown, offerCode: string) {
  if (!value || typeof value !== "object") return "";
  const custom = value as Record<string, unknown>;
  return custom.spanishcue_offer_code === offerCode && typeof custom.spanishcue_claim_id === "string"
    ? custom.spanishcue_claim_id : "";
}

export function validatePaddleClaimSubscription(subscription: PaddleSubscription, config: PaddleRuntimeConfig, claimId: string, offerCode: string) {
  return claimFromCustomData(subscription.custom_data, offerCode) === claimId
    && validatePaddleSubscription(subscription, config, claimId, "spanishcue_claim_id");
}

export function validatePaddleClaimTransaction(transaction: PaddleTransaction, config: PaddleRuntimeConfig, claimId: string, offerCode: string) {
  return claimFromCustomData(transaction.custom_data, offerCode) === claimId
    && validatePaddleTransaction(transaction, config, claimId, "spanishcue_claim_id")
    && transaction.status === "completed"
    && paddleTransactionAmountValid(transaction, config)
    && transaction.currency_code === "USD";
}

export function validatePaddleSubscription(subscription: PaddleSubscription, config: PaddleRuntimeConfig, userId: string, customKey: "spanishcue_user_id" | "spanishcue_claim_id" = "spanishcue_user_id") {
  if (typeof subscription.id !== "string" || !subscription.id.startsWith("sub_")) return false;
  const custom = subscription.custom_data && typeof subscription.custom_data === "object"
    ? subscription.custom_data as Record<string, unknown>
    : {};
  if (custom[customKey] !== userId) return false;
  return paddleOffer(subscription, config) !== null
    && (subscription.status !== "trialing" || ["trial", "promo", "discount10", "annual88", "referral50"].includes(String(paddleOffer(subscription, config))));
}

export function validatePaddleTransaction(transaction: PaddleTransaction, config: PaddleRuntimeConfig, userId: string, customKey: "spanishcue_user_id" | "spanishcue_claim_id" = "spanishcue_user_id") {
  const custom = transaction.custom_data && typeof transaction.custom_data === "object"
    ? transaction.custom_data as Record<string, unknown> : {};
  return custom[customKey] === userId && paddleOffer(transaction, config) !== null;
}

/** Only the configured catalog prices (monthly, trial, annual) are valid. The trial remains on its
 * original price ID after conversion; its base billing cycle is still monthly. */
export function paddleOffer(entity: Pick<PaddleTransaction, "items">, config: PaddleRuntimeConfig): PaddleOffer | null {
  if (config.priceId !== PADDLE_MONTHLY_PRICE_ID || (config.trialPriceId && config.trialPriceId !== PADDLE_TRIAL_PRICE_ID)) return null;
  const item = entity.items?.length === 1 ? entity.items[0] : null;
  const price = item?.price;
  if (price && item?.quantity === 1 && PADDLE_ANNUAL_PRICE_ID && config.annualPriceId === PADDLE_ANNUAL_PRICE_ID
      && (price.id === PADDLE_ANNUAL_PRICE_ID || price.id === PADDLE_LEGACY_ANNUAL_PRICE_ID)) {
    // The catalog annual (previous price); subscriptions created on the legacy US$129/year price stay valid.
    const annualCents = price.id === PADDLE_ANNUAL_PRICE_ID ? PADDLE_ANNUAL_CENTS : PADDLE_LEGACY_ANNUAL_CENTS;
    return price.product_id === PADDLE_PRODUCT_ID && price.tax_mode === "internal"
      && price.unit_price?.amount === String(annualCents) && price.unit_price.currency_code === "USD"
      && price.billing_cycle?.interval === "year" && price.billing_cycle.frequency === 1 && price.trial_period == null
      ? "annual" : null;
  }
  const nonCatalog = Boolean(price) && typeof price!.id === "string" && (price!.id as string).startsWith("pri_")
    && ![config.priceId, config.trialPriceId, config.annualPriceId, PADDLE_ANNUAL_PRICE_ID, PADDLE_LEGACY_MONTHLY_PRICE_ID, PADDLE_LEGACY_ANNUAL_PRICE_ID].includes(price!.id as string);
  // The annual of a new checkout since 2026-12-01: non-catalog, the founder annual or the one after the close, no trial.
  if (price && item?.quantity === 1 && nonCatalog && price.product_id === PADDLE_PRODUCT_ID && price.tax_mode === "internal"
      && [String(FOUNDER_ANNUAL_CENTS), String(ANNUAL_CENTS), String(POST_FOUNDER_ANNUAL_CENTS)].includes(String(price.unit_price?.amount)) && price.unit_price?.currency_code === "USD"
      && price.billing_cycle?.interval === "year" && price.billing_cycle.frequency === 1 && price.trial_period == null) return "annual";
  // The 3-month plan: non-catalog, QUARTERLY_CENTS every QUARTERLY_MONTHS months, no trial.
  if (price && item?.quantity === 1 && nonCatalog && price.product_id === PADDLE_PRODUCT_ID && price.tax_mode === "internal"
      && price.unit_price?.amount === String(QUARTERLY_CENTS) && price.unit_price.currency_code === "USD"
      && price.billing_cycle?.interval === "month" && price.billing_cycle.frequency === QUARTERLY_MONTHS && price.trial_period == null) return "quarterly";
  // The monthly of a new checkout while the launch price is on sale (and every subscription created on it):
  // non-catalog, one of NONCATALOG_MONTHLY_CENTS, no trial.
  if (price && item?.quantity === 1 && nonCatalog && price.product_id === PADDLE_PRODUCT_ID && price.tax_mode === "internal"
      && NONCATALOG_MONTHLY_CENTS.map(String).includes(String(price.unit_price?.amount)) && price.unit_price?.currency_code === "USD"
      && price.billing_cycle?.interval === "month" && price.billing_cycle.frequency === 1 && price.trial_period == null) return "monthly";
  // The year after a day pass: non-catalog, US$88 the first year (paid trial), then the annual price.
  if (price && item?.quantity === 1 && price.product_id === PADDLE_PRODUCT_ID && price.tax_mode === "internal"
      && typeof price.id === "string" && price.id.startsWith("pri_")
      && ![config.priceId, config.trialPriceId, config.annualPriceId, PADDLE_LEGACY_MONTHLY_PRICE_ID, PADDLE_LEGACY_ANNUAL_PRICE_ID].includes(price.id)
      && price.unit_price?.amount === String(ANNUAL_PASS_THEN_CENTS) && price.unit_price.currency_code === "USD"
      && price.billing_cycle?.interval === "year" && price.billing_cycle.frequency === 1
      && price.trial_period?.interval === "year" && price.trial_period.frequency === 1 && price.trial_period.requires_payment_method !== false
      && price.trial_period.unit_price?.amount === String(ANNUAL_PASS_CENTS) && price.trial_period.unit_price.currency_code === "USD") return "annual88";
  if (!price || item?.quantity !== 1 || price.product_id !== PADDLE_PRODUCT_ID
      || price.tax_mode !== "internal" || price.unit_price?.currency_code !== "USD" || price.billing_cycle?.interval !== "month"
      || price.billing_cycle.frequency !== 1) return null;
  const amount = price.unit_price?.amount;
  // The catalog monthly (regular price); the legacy monthly price stays valid for subscriptions created on it
  // (US$15.50, or US$15.00 for the server-only legacy path).
  if (price.id === config.priceId && amount === String(PADDLE_MONTHLY_CENTS) && price.trial_period == null) return "monthly";
  if (price.id === PADDLE_LEGACY_MONTHLY_PRICE_ID && price.trial_period == null
      && (amount === "1550" || (config.legacyMonthly && amount === "1500"))) return "monthly";
  const trial = price.trial_period;
  // The promo trial (10 days, or 7 for subscriptions started before 2026-11-26): a non-catalog price of the PRO product (so it has no pinned ID), accepted only
  // with exactly the promo terms on a price that is none of the catalog ones. Only the server can
  // create prices on the account.
  if (amount === String(PROMO_WEEK_THEN_CENTS) && typeof price.id === "string" && price.id.startsWith("pri_")
      && ![config.priceId, config.trialPriceId, config.annualPriceId, PADDLE_LEGACY_MONTHLY_PRICE_ID, PADDLE_LEGACY_ANNUAL_PRICE_ID].includes(price.id)
      && trial?.interval === "day" && (PROMO_ALLOWED_DAYS as readonly unknown[]).includes(trial.frequency) && trial.requires_payment_method !== false
      && trial.unit_price?.amount === String(PROMO_WEEK_CENTS) && trial.unit_price.currency_code === "USD") return "promo";
  // The 10% offer: the same safeguards, exactly one paid month at US$17.91, then the regular monthly.
  if (amount === String(DISCOUNT_10_THEN_CENTS) && typeof price.id === "string" && price.id.startsWith("pri_")
      && ![config.priceId, config.trialPriceId, config.annualPriceId, PADDLE_LEGACY_MONTHLY_PRICE_ID, PADDLE_LEGACY_ANNUAL_PRICE_ID].includes(price.id)
      && trial?.interval === "month" && trial.frequency === 1 && trial.requires_payment_method !== false
      && trial.unit_price?.amount === String(DISCOUNT_10_CENTS) && trial.unit_price.currency_code === "USD") return "discount10";
  // «Trae a un colega»: the same safeguards, exactly one paid month at half price, then the regular monthly.
  if (amount === String(REFERRAL_HALF_THEN_CENTS) && typeof price.id === "string" && price.id.startsWith("pri_")
      && ![config.priceId, config.trialPriceId, config.annualPriceId, PADDLE_LEGACY_MONTHLY_PRICE_ID, PADDLE_LEGACY_ANNUAL_PRICE_ID].includes(price.id)
      && trial?.interval === "month" && trial.frequency === 1 && trial.requires_payment_method !== false
      && trial.unit_price?.amount === String(REFERRAL_HALF_CENTS) && trial.unit_price.currency_code === "USD") return "referral50";
  // The paid trial (not offered on the site) keeps its original US$15.50 base price.
  if (amount === "1550" && config.trialPriceId && config.trialPriceId !== config.priceId && price.id === config.trialPriceId
      && trial?.interval === "day" && trial.frequency === 1 && trial.requires_payment_method !== false
      && trial.unit_price?.amount === String(PADDLE_TRIAL_CENTS) && trial.unit_price.currency_code === "USD") return "trial";
  return null;
}

/** A US$0 charge is valid only as a monthly renewal carrying the owner's referral discount. */
function referralFreeMonth(transaction: PaddleTransaction, offer: PaddleOffer | null) {
  return offer === "monthly" && transaction.details?.totals?.total === "0" && transaction.discount_id === PADDLE_REFERRAL_DISCOUNT_ID;
}

function paddleTransactionAmountValid(transaction: PaddleTransaction, config: PaddleRuntimeConfig) {
  const offer = paddleOffer(transaction, config);
  const amount = Number(transaction.details?.totals?.total);
  return offer !== null && (amount === Number(transaction.items?.[0].price?.unit_price?.amount) || (offer === "trial" && amount === PADDLE_TRIAL_CENTS)
    || (offer === "promo" && amount === PROMO_WEEK_CENTS)
    || (offer === "discount10" && amount === DISCOUNT_10_CENTS)
    || (offer === "referral50" && amount === REFERRAL_HALF_CENTS)
    || (offer === "annual88" && amount === ANNUAL_PASS_CENTS)
    || referralFreeMonth(transaction, offer));
}

/** Derive grants from the paid transaction's period, never from a newer
 * subscription period: replaying yesterday's trial cannot buy another month. */
export function paddleCompletedPayment(transaction: PaddleTransaction, subscription: PaddleSubscription, config: PaddleRuntimeConfig) {
  const offer = paddleOffer(transaction, config);
  if (!offer || paddleOffer(subscription, config) !== offer
      || transaction.items?.[0].price?.id !== subscription.items?.[0].price?.id
      || transaction.status !== "completed" || transaction.currency_code !== "USD"
      || !paddleTransactionAmountValid(transaction, config)
      || transaction.subscription_id !== subscription.id || !transaction.customer_id
      || transaction.customer_id !== subscription.customer_id) return null;
  const amountCents = Number(transaction.details?.totals?.total);
  const isTrial = offer === "promo" ? amountCents === PROMO_WEEK_CENTS : offer === "discount10" ? amountCents === DISCOUNT_10_CENTS
    : offer === "referral50" ? amountCents === REFERRAL_HALF_CENTS
    : offer === "annual88" ? amountCents === ANNUAL_PASS_CENTS : amountCents === PADDLE_TRIAL_CENTS;
  // The promo lasts as many days as its own price says (10, or 7 on the original terms).
  const promoDays = Number(transaction.items?.[0].price?.trial_period?.frequency);
  const trialSeconds = (offer === "promo" ? promoDays : 1) * 86400;
  // The discounted first month is a calendar month (28 to 31 days), like a regular monthly period.
  const trialLengthValid = (seconds: number) => offer === "discount10" || offer === "referral50" ? seconds >= 28 * 86400 && seconds <= 31 * 86400
    : offer === "annual88" ? seconds >= 365 * 86400 && seconds <= 366 * 86400 : seconds === trialSeconds;
  const period = transaction.billing_period ?? (isTrial && subscription.status === "trialing" ? subscription.current_billing_period : null);
  const start = typeof period?.starts_at === "string" ? Math.floor(Date.parse(period.starts_at) / 1000) : NaN;
  const end = typeof period?.ends_at === "string" ? Math.floor(Date.parse(period.ends_at) / 1000) : NaN;
  if (!Number.isInteger(start) || !Number.isInteger(end) || end <= start
      || (isTrial && !trialLengthValid(end - start))
      || (!isTrial && offer !== "annual" && offer !== "annual88" && offer !== "quarterly" && (end - start < 28 * 86400 || end - start > 31 * 86400))
      || (offer === "quarterly" && (end - start < 89 * 86400 || end - start > 92 * 86400))
      || ((offer === "annual" || offer === "annual88") && (end - start < 365 * 86400 || end - start > 366 * 86400))
      || (subscription.status === "trialing" && !isTrial)
      || !["active", "trialing", "canceled", "paused", "past_due"].includes(String(subscription.status))) return null;
  return { amountCents, currency: "USD", isTrial, offer, referralFree: referralFreeMonth(transaction, offer), paidThrough: end, paidAt: start,
    priceId: String(transaction.items![0].price!.id) };
}

/** One-time link to Paddle's customer portal (card, invoices, declined payments). */
export async function createPaddlePortalSession(config: PaddleRuntimeConfig, customerId: string, subscriptionId: string) {
  if (!/^ctm_[a-z0-9]{26}$/.test(customerId)) throw new Error("paddle_customer_invalid");
  const data = await paddleJson<{ urls?: { general?: { overview?: unknown }; subscriptions?: Array<{ id?: unknown; update_subscription_payment_method?: unknown }> } }>(
    config, `/customers/${encodeURIComponent(customerId)}/portal-sessions`,
    { method: "POST", body: JSON.stringify({ subscription_ids: [subscriptionId] }) },
  );
  const url = data.urls?.general?.overview;
  if (typeof url !== "string" || !url.startsWith("https://")) throw new Error("paddle_portal_invalid");
  return url;
}

/** Schedules the referral free month on the subscription's next renewal. */
export async function applyPaddleReferralDiscount(config: PaddleRuntimeConfig, subscriptionId: string) {
  return paddleJson<PaddleSubscription>(config, `/subscriptions/${encodeURIComponent(subscriptionId)}`, {
    method: "PATCH",
    body: JSON.stringify({ discount: { id: PADDLE_REFERRAL_DISCOUNT_ID, effective_from: "next_billing_period" } }),
  });
}

export async function pausePaddleSubscription(config: PaddleRuntimeConfig, subscriptionId: string) {
  return paddleJson<PaddleSubscription>(config, `/subscriptions/${encodeURIComponent(subscriptionId)}/pause`, {
    method: "POST",
    body: JSON.stringify({ effective_from: "immediately", on_resume: "continue_existing_billing_period" }),
  });
}

export async function resumePaddleSubscription(config: PaddleRuntimeConfig, subscriptionId: string) {
  return paddleJson<PaddleSubscription>(config, `/subscriptions/${encodeURIComponent(subscriptionId)}/resume`, {
    method: "POST",
    body: JSON.stringify({ effective_from: "immediately", on_resume: "continue_existing_billing_period" }),
  });
}

export async function cancelPaddleSubscription(config: PaddleRuntimeConfig, subscriptionId: string) {
  return paddleJson<PaddleSubscription>(config, `/subscriptions/${encodeURIComponent(subscriptionId)}/cancel`, {
    method: "POST",
    body: JSON.stringify({ effective_from: "immediately" }),
  });
}

function parsePaddleSignature(header: string | null) {
  if (!header) return null;
  let ts = "";
  const signatures: string[] = [];
  for (const part of header.split(";")) {
    const [key, value] = part.split("=", 2);
    if (key === "ts") ts = value || "";
    if (key === "h1" && value) signatures.push(value);
  }
  return ts && signatures.length ? { ts, signatures } : null;
}

function constantTimeEqual(left: string, right: string) {
  if (left.length !== right.length) return false;
  let diff = 0;
  for (let index = 0; index < left.length; index += 1) diff |= left.charCodeAt(index) ^ right.charCodeAt(index);
  return diff === 0;
}

export type PaddleNotificationSetting = {
  id?: string; type?: string; destination?: string; active?: boolean; api_version?: number;
  subscribed_events?: { name?: string }[];
};

/** Notification destinations (read-only). The response also carries each endpoint secret: never pass it on. */
export async function listPaddleNotificationSettings(config: PaddleRuntimeConfig) {
  return paddleJson<PaddleNotificationSetting[]>(config, "/notification-settings");
}

export async function verifyPaddleWebhook(
  config: PaddleRuntimeConfig,
  rawBody: string,
  signatureHeader: string | null,
) {
  const parsed = parsePaddleSignature(signatureHeader);
  if (!parsed || !/^\d+$/.test(parsed.ts)) return false;
  const timestamp = Number(parsed.ts);
  if (!Number.isFinite(timestamp) || Math.abs(Math.floor(Date.now() / 1000) - timestamp) > 300) return false;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(config.webhookSecret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signed = await crypto.subtle.sign("HMAC", key, encoder.encode(`${parsed.ts}:${rawBody}`));
  const expected = Array.from(new Uint8Array(signed)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return parsed.signatures.some((signature) => constantTimeEqual(expected, signature));
}

export type { PaddleTransaction, PaddleSubscription };

/** One-time checkout with a server-built non-catalog item (single-class sale, app/lesson-sale-server.ts).
 * The caller builds the item and the custom_data; attribution keys are sanitized here. */
export async function createPaddleOneTimeTransaction(
  config: PaddleRuntimeConfig, item: Record<string, unknown>, customData: Record<string, string>, attribution?: PaddleAttribution,
) {
  const data = await paddleJson<PaddleTransaction>(config, "/transactions", {
    method: "POST",
    body: JSON.stringify({
      items: [{ price: item, quantity: 1 }],
      currency_code: "USD",
      collection_mode: "automatic",
      custom_data: { ...customData, ...paddleAttributionData(attribution) },
    }),
  });
  if (typeof data.id !== "string" || !data.id.startsWith("txn_")) throw new Error("paddle_transaction_invalid");
  return data.id;
}
