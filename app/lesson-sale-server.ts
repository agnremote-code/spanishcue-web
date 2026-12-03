import { PADDLE_ANNUAL_PRICE_ID, PADDLE_LEGACY_ANNUAL_PRICE_ID, PADDLE_LEGACY_MONTHLY_PRICE_ID, PADDLE_PRODUCT_ID, type PaddleRuntimeConfig } from "./paddle-config";
import type { PaddleTransaction } from "./paddle-server";
import { LESSON_PRODUCT_PREFIX, LESSON_SALE_CENTS, LESSON_SALE_OFFER, lessonOnSale, lessonProductName } from "./lesson-sale";
import { LEVEL_PACK_CENTS, PACK_OFFER, PACK_PRODUCT_PREFIX, packId, packLessons, packLevelFromId, packName, type PackLevel } from "./lesson-packs";

/**
 * Paddle side of «Clase suelta · US$4,90». Each checkout creates a NON-CATALOG one-time price on a
 * non-catalog product named «Clase suelta · <class>», so the Paddle catalog never changes and every
 * class gets its own product line on the receipt. Access comes only from a completed transaction
 * re-read from Paddle's API (webhook or the thank-you page), never from a browser callback.
 */
export function paddleLessonItem(lesson: { id: number; title: string }, origin = "https://spanishcue.com") {
  return {
    name: `Clase suelta ${lesson.id} · US$4,90`,
    description: `${lessonProductName(lesson.title)}: acceso permanente a esta clase, pago único`,
    product: {
      name: lessonProductName(lesson.title),
      description: "Pago único. Acceso permanente. No es una suscripción.",
      tax_category: "standard",
      image_url: `${origin}/grammar-thumbnails/${lesson.id}.webp`,
      custom_data: { spanishcue_lesson_id: String(lesson.id) },
    },
    unit_price: { amount: String(LESSON_SALE_CENTS), currency_code: "USD" },
    tax_mode: "internal",
    quantity: { minimum: 1, maximum: 1 },
    custom_data: { spanishcue_lesson_id: String(lesson.id) },
  };
}

function custom(value: { custom_data?: unknown } | undefined | null) {
  return value?.custom_data && typeof value.custom_data === "object" ? value.custom_data as Record<string, unknown> : {};
}

export function isPaddleLessonCheckout(transaction: Pick<PaddleTransaction, "custom_data">) {
  return custom(transaction).spanishcue_checkout_offer === LESSON_SALE_OFFER;
}

type LessonPrice = NonNullable<NonNullable<PaddleTransaction["items"]>[number]["price"]> & {
  custom_data?: unknown; product?: { name?: unknown } | null;
};

export type VerifiedLessonPurchase = {
  transactionId: string; lessonId: number; email: string; userId: string | null;
  customerId: string | null; amountCents: number; paidAt: number;
};

/** A completed single-class transaction created by our server: one non-catalog, one-time US$4.90
 * item for exactly the class named in custom_data, no subscription, a customer email. */
export function verifiedPaddleLessonPurchase(transaction: PaddleTransaction, config: PaddleRuntimeConfig): VerifiedLessonPurchase | null {
  const data = custom(transaction);
  const lessonId = Number(data.spanishcue_lesson_id);
  const item = transaction.items?.length === 1 ? transaction.items[0] : null;
  const price = item?.price as LessonPrice | undefined;
  const email = typeof transaction.customer?.email === "string" ? transaction.customer.email.trim().toLowerCase() : "";
  const userId = typeof data.spanishcue_user_id === "string" && /^[A-Za-z0-9_-]{1,80}$/.test(data.spanishcue_user_id) ? data.spanishcue_user_id : null;
  const catalog = [config.priceId, config.trialPriceId, config.annualPriceId, PADDLE_ANNUAL_PRICE_ID, PADDLE_LEGACY_MONTHLY_PRICE_ID, PADDLE_LEGACY_ANNUAL_PRICE_ID];
  const productName = price?.product && typeof price.product.name === "string" ? price.product.name : null;
  const ok = isPaddleLessonCheckout(transaction) && lessonOnSale(lessonId)
    && typeof transaction.id === "string" && /^txn_[a-z0-9]{26}$/.test(transaction.id)
    && transaction.status === "completed" && transaction.currency_code === "USD"
    && (transaction.subscription_id === null || transaction.subscription_id === undefined)
    && item?.quantity === 1 && !!price && typeof price.id === "string" && price.id.startsWith("pri_") && !catalog.includes(price.id)
    && price.product_id !== PADDLE_PRODUCT_ID && price.tax_mode === "internal"
    && (price.billing_cycle === null || price.billing_cycle === undefined)
    && (price.trial_period === null || price.trial_period === undefined)
    && custom(price).spanishcue_lesson_id === String(lessonId)
    && (productName === null || productName.startsWith(LESSON_PRODUCT_PREFIX))
    && price.unit_price?.amount === String(LESSON_SALE_CENTS) && price.unit_price.currency_code === "USD"
    && String(transaction.details?.totals?.total) === String(LESSON_SALE_CENTS)
    && email.includes("@") && email.length <= 254;
  if (!ok) return null;
  const billed = typeof transaction.billed_at === "string" ? Math.floor(Date.parse(transaction.billed_at) / 1000) : NaN;
  return {
    transactionId: transaction.id as string, lessonId, email, userId,
    customerId: typeof transaction.customer_id === "string" ? transaction.customer_id : null,
    amountCents: LESSON_SALE_CENTS, paidAt: Number.isInteger(billed) && billed > 0 ? billed : Math.floor(Date.now() / 1000),
  };
}

/** «Pack de gramática por nivel»: same non-catalog one-time mechanism as the single class, one item
 * whose custom_data names the pack id (900001…900006). */
export function paddlePackItem(level: PackLevel, origin = "https://spanishcue.com") {
  const id = packId(level);
  const count = packLessons(level).length;
  return {
    name: `${packName(level)} · US$24,90`,
    description: `${packName(level)}: ${count} clases PRO de gramática ${level}, acceso permanente, pago único`,
    product: {
      name: packName(level),
      description: "Pago único. Acceso permanente a las clases de gramática de este nivel. No es una suscripción.",
      tax_category: "standard",
      image_url: `${origin}/og.png`,
      custom_data: { spanishcue_lesson_id: String(id) },
    },
    unit_price: { amount: String(LEVEL_PACK_CENTS), currency_code: "USD" },
    tax_mode: "internal",
    quantity: { minimum: 1, maximum: 1 },
    custom_data: { spanishcue_lesson_id: String(id) },
  };
}

export function isPaddlePackCheckout(transaction: Pick<PaddleTransaction, "custom_data">) {
  return custom(transaction).spanishcue_checkout_offer === PACK_OFFER;
}

/** A completed level-pack transaction created by our server: one non-catalog, one-time US$24.90 item
 * for exactly the pack named in custom_data. Recorded with lessonId = pack id. */
export function verifiedPaddlePackPurchase(transaction: PaddleTransaction, config: PaddleRuntimeConfig): VerifiedLessonPurchase | null {
  const data = custom(transaction);
  const id = Number(data.spanishcue_lesson_id);
  const item = transaction.items?.length === 1 ? transaction.items[0] : null;
  const price = item?.price as LessonPrice | undefined;
  const email = typeof transaction.customer?.email === "string" ? transaction.customer.email.trim().toLowerCase() : "";
  const userId = typeof data.spanishcue_user_id === "string" && /^[A-Za-z0-9_-]{1,80}$/.test(data.spanishcue_user_id) ? data.spanishcue_user_id : null;
  const catalog = [config.priceId, config.trialPriceId, config.annualPriceId, PADDLE_ANNUAL_PRICE_ID, PADDLE_LEGACY_MONTHLY_PRICE_ID, PADDLE_LEGACY_ANNUAL_PRICE_ID];
  const productName = price?.product && typeof price.product.name === "string" ? price.product.name : null;
  const ok = isPaddlePackCheckout(transaction) && packLevelFromId(id) !== null
    && typeof transaction.id === "string" && /^txn_[a-z0-9]{26}$/.test(transaction.id)
    && transaction.status === "completed" && transaction.currency_code === "USD"
    && (transaction.subscription_id === null || transaction.subscription_id === undefined)
    && item?.quantity === 1 && !!price && typeof price.id === "string" && price.id.startsWith("pri_") && !catalog.includes(price.id)
    && price.product_id !== PADDLE_PRODUCT_ID && price.tax_mode === "internal"
    && (price.billing_cycle === null || price.billing_cycle === undefined)
    && (price.trial_period === null || price.trial_period === undefined)
    && custom(price).spanishcue_lesson_id === String(id)
    && (productName === null || productName.startsWith(PACK_PRODUCT_PREFIX))
    && price.unit_price?.amount === String(LEVEL_PACK_CENTS) && price.unit_price.currency_code === "USD"
    && String(transaction.details?.totals?.total) === String(LEVEL_PACK_CENTS)
    && email.includes("@") && email.length <= 254;
  if (!ok) return null;
  const billed = typeof transaction.billed_at === "string" ? Math.floor(Date.parse(transaction.billed_at) / 1000) : NaN;
  return {
    transactionId: transaction.id as string, lessonId: id, email, userId,
    customerId: typeof transaction.customer_id === "string" ? transaction.customer_id : null,
    amountCents: LEVEL_PACK_CENTS, paidAt: Number.isInteger(billed) && billed > 0 ? billed : Math.floor(Date.now() / 1000),
  };
}
