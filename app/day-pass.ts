import { SITE_CLASS_COUNT } from "./site-facts";
import { PADDLE_ANNUAL_PRICE_ID, PADDLE_LEGACY_ANNUAL_PRICE_ID, PADDLE_LEGACY_MONTHLY_PRICE_ID, PADDLE_PRODUCT_ID, type PaddleRuntimeConfig } from "./paddle-config";
import { DAY_PASS_CENTS, DAY_PASS_CODE, DAY_PASS_SECONDS } from "./promo-config";
import type { PaddleTransaction } from "./paddle-server";

/**
 * «Pase de un día · US$1» (owner order, 2026-12-01): one card payment that opens the whole library
 * for 24 hours. No subscription and no renewal: Paddle bills a ONE-TIME non-catalog price of the PRO
 * product (no billing cycle), and access is an `access_grants` row (source `day_pass`) that expires
 * by itself 24 hours after the payment. Nothing in the Paddle catalog changes.
 */
export function paddleDayPassPrice() {
  return {
    product_id: PADDLE_PRODUCT_ID,
    name: "Pase de un día · SpanishCue",
    description: `24 horas de acceso a las ${SITE_CLASS_COUNT} clases. Pago único, sin renovación.`,
    unit_price: { amount: String(DAY_PASS_CENTS), currency_code: "USD" },
    tax_mode: "internal",
    quantity: { minimum: 1, maximum: 1 },
    custom_data: { spanishcue_promo: DAY_PASS_CODE },
  };
}

function custom(transaction: Pick<PaddleTransaction, "custom_data">) {
  return transaction.custom_data && typeof transaction.custom_data === "object" ? transaction.custom_data as Record<string, unknown> : {};
}

/** A completed, server-created day pass transaction: exactly one one-time US$1 price of the PRO
 * product (never a catalog price), no subscription, owned by `owner` under `ownerKey`. */
export function validPaddleDayPassTransaction(
  transaction: PaddleTransaction, config: PaddleRuntimeConfig, owner: string,
  ownerKey: "spanishcue_user_id" | "spanishcue_claim_id",
) {
  const data = custom(transaction);
  const item = transaction.items?.length === 1 ? transaction.items[0] : null;
  const price = item?.price;
  return Boolean(owner) && data[ownerKey] === owner && data.spanishcue_checkout_offer === "daypass"
    && typeof transaction.id === "string" && transaction.id.startsWith("txn_")
    && transaction.status === "completed" && transaction.currency_code === "USD"
    && (transaction.subscription_id === null || transaction.subscription_id === undefined)
    && item?.quantity === 1 && !!price && price.product_id === PADDLE_PRODUCT_ID && price.tax_mode === "internal"
    && typeof price.id === "string" && price.id.startsWith("pri_")
    && ![config.priceId, config.trialPriceId, config.annualPriceId, PADDLE_ANNUAL_PRICE_ID, PADDLE_LEGACY_MONTHLY_PRICE_ID, PADDLE_LEGACY_ANNUAL_PRICE_ID].includes(price.id)
    && (price.billing_cycle === null || price.billing_cycle === undefined)
    && (price.trial_period === null || price.trial_period === undefined)
    && price.unit_price?.amount === String(DAY_PASS_CENTS) && price.unit_price.currency_code === "USD"
    && String(transaction.details?.totals?.total) === String(DAY_PASS_CENTS);
}

export function isPaddleDayPassCheckout(transaction: Pick<PaddleTransaction, "custom_data">) {
  return custom(transaction).spanishcue_checkout_offer === "daypass";
}

/** The pass runs 24 hours from the moment Paddle billed it (never from a later replay). */
export function dayPassPeriod(transaction: PaddleTransaction, fallbackSeconds = Math.floor(Date.now() / 1000)) {
  const billed = typeof transaction.billed_at === "string" ? Math.floor(Date.parse(transaction.billed_at) / 1000) : NaN;
  const paidAt = Number.isInteger(billed) && billed > 0 ? billed : fallbackSeconds;
  return { paidAt, paidThrough: paidAt + DAY_PASS_SECONDS };
}
