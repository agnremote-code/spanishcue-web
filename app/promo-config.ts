import { ANNUAL_CENTS, FOUNDER_ANNUAL_CENTS, DAY_PASS_CENTS as DAY_PASS_CENTS_FACT, MONTHLY_CENTS, POST_FOUNDER_ANNUAL_CENTS, PREVIOUS_ANNUAL_CENTS, QUARTERLY_CENTS, REGULAR_MONTHLY_CENTS } from "./site-facts";

/** Every non-catalog monthly price ever offered by card (launch monthly, 2026-12-01 to 2026-12-03). Kept so
 * those subscriptions stay valid: since 2026-12-03 new monthly checkouts use the catalog regular price again. */
export const LAUNCH_MONTHLY_CENTS: number = 1290;
export const NONCATALOG_MONTHLY_CENTS = [LAUNCH_MONTHLY_CENTS] as const;
/** The monthly checkout today: a catalog price when it equals the regular one, else non-catalog. */
export const CURRENT_MONTHLY_CENTS = MONTHLY_CENTS;

/**
 * «Primera semana por US$0,99» (owner order, 2026-11-17): new teachers pay US$0.99 for a short
 * paid trial and the subscription then renews at the regular monthly price until cancelled.
 * Since 2026-11-26 (owner: «cambialo dale») the trial lasts 10 days instead of 7, so a teacher
 * reaches the second weekly class with the same student before the first full charge. The names
 * keep «WEEK» for continuity. Subscriptions started on the 7-day terms stay valid until they end.
 * It needs an account, so the server can keep it to teachers who never paid before.
 * Existing plans, prices and subscriptions are not touched: the promo lives on its own
 * Paddle non-catalog price and its own PayPal plan.
 */
export const PROMO_WEEK_CODE = "prueba10-099-20261126";
/** The original 7-day terms (2026-11-17 to 2026-11-26): still recognized for subscriptions created on them. */
export const PROMO_LEGACY_CODE = "semana-099-20261117";
export const PROMO_WEEK_CENTS = 99;
export const PROMO_WEEK_DAYS = 10;
export const PROMO_LEGACY_DAYS = 7;
/** Trial lengths a promo subscription may carry: the current one first. */
export const PROMO_ALLOWED_DAYS = [PROMO_WEEK_DAYS, PROMO_LEGACY_DAYS] as const;
/** Days before the first full charge when the reminder goes out (Visa: at least 7; Mastercard: 3 to 7). */
export const PROMO_REMINDER_DAYS_BEFORE = 7;
/** The promo (ended 2026-11-30) renews at the regular monthly price of its time. */
export const PROMO_WEEK_THEN_CENTS = REGULAR_MONTHLY_CENTS;
/** Last moment to start the promo: end of 30 November 2026 in Argentina (UTC−3). */
export const PROMO_WEEK_ENDS_AT = Date.UTC(2026, 11, 1, 3, 0, 0) / 1000;
/** The same last day as text, for the site copy. */
export const PROMO_WEEK_UNTIL = { es: "30 de noviembre", en: "30 November" } as const;
/**
 * «Trae a un colega» (Ale, 2026-12-08): a teacher who arrives with a colleague's link pays HALF of the
 * first month by card (a paid one-month trial on a non-catalog price), then the regular monthly. The
 * colleague earns 30 % of that first payment in cash (db/referrals.ts). Nothing in the Paddle catalog changes.
 */
export const REFERRAL_HALF_CODE = "colega-mitad-20261208";
export const REFERRAL_HALF_CENTS: number = Math.round(REGULAR_MONTHLY_CENTS / 2);
export const REFERRAL_HALF_THEN_CENTS = REGULAR_MONTHLY_CENTS;
/** Share of the referred teacher's first payment paid in cash to the colleague who invited them. */
export const REFERRAL_COMMISSION_PERCENT = 30;
/** Days after the first payment before the commission can be paid (the 30-day guarantee window). */
export const REFERRAL_COMMISSION_HOLD_DAYS = 30;
/** Charges that open a paid trial period instead of a full billing period. */
export const TRIAL_CHARGE_CENTS = [200, PROMO_WEEK_CENTS, 1791, 8800, REFERRAL_HALF_CENTS] as const;

export function promoWeekActive(nowSeconds = Math.floor(Date.now() / 1000)) {
  return nowSeconds < PROMO_WEEK_ENDS_AT;
}

/** Paddle first charges a buyer WITHOUT an account may pay and later bind (purchase claims). */
export const GUEST_PADDLE_FIRST_CHARGE_CENTS = [200, 1500, 1550, REGULAR_MONTHLY_CENTS, 12900, PREVIOUS_ANNUAL_CENTS, 1791, DAY_PASS_CENTS_FACT, LAUNCH_MONTHLY_CENTS, FOUNDER_ANNUAL_CENTS, ANNUAL_CENTS, QUARTERLY_CENTS, POST_FOUNDER_ANNUAL_CENTS, REFERRAL_HALF_CENTS] as const;

/** Every full (non-trial) Paddle charge a subscription may carry: legacy prices, the regular and the
 * launch monthly, the previous and the current annual. Never remove an amount: subscribers keep their price. */
export const PADDLE_FULL_CHARGE_CENTS = [1500, 1550, REGULAR_MONTHLY_CENTS, 12900, PREVIOUS_ANNUAL_CENTS, LAUNCH_MONTHLY_CENTS, FOUNDER_ANNUAL_CENTS, ANNUAL_CENTS, QUARTERLY_CENTS, POST_FOUNDER_ANNUAL_CENTS] as const;

/** «Pase de un día · US$1» (owner, 2026-12-01): one payment, 24 hours of PRO, no renewal (app/day-pass.ts). */
export const DAY_PASS_CODE = "pase-dia-1usd-20261201";
export const DAY_PASS_CENTS = DAY_PASS_CENTS_FACT;
export const DAY_PASS_SECONDS = 24 * 3600;
/** After a day pass, the year once at US$88 (the dollar of the pass discounted), then US$89/year. Since the founder
 * price closed (15/12) this stays as is on purpose: the pass holder keeps the founder year (88, then 89), and the
 * renewal amount must not change or existing «annual88» subscriptions stop being recognised (paddleOffer). */
export const ANNUAL_PASS_CODE = "anual-88-desde-pase-20261201";
export const ANNUAL_PASS_CENTS = 8800;
export const ANNUAL_PASS_THEN_CENTS = FOUNDER_ANNUAL_CENTS;

export function guestPaddleFirstCharge(amountCents: number | null | undefined) {
  return (GUEST_PADDLE_FIRST_CHARGE_CENTS as readonly number[]).includes(amountCents ?? -1);
}

export function isTrialCharge(amountCents: number | null | undefined) {
  return (TRIAL_CHARGE_CENTS as readonly number[]).includes(amountCents ?? -1);
}

/**
 * «Obtén un 10% de descuento en tu próxima suscripción» (owner order, 2026-11-24): signed-in FREE
 * teachers pay US$17.91 (10% off) for their FIRST month by card, then the regular monthly price
 * (owner, same day: «el primer mes»). Like the promo week, it lives on its own Paddle non-catalog price of the PRO
 * product: no catalog price, PayPal plan or existing subscription changes.
 */
export const DISCOUNT_10_CODE = "descuento10-20261124";
export const DISCOUNT_10_PERCENT = 10;
export const DISCOUNT_10_CENTS = 1791;
export const DISCOUNT_10_THEN_CENTS = REGULAR_MONTHLY_CENTS;
/** The 10% offer is retired while the launch monthly (cheaper than it) is on sale: requests for it
 * check out at the launch monthly instead (owner, 2026-12-01). Existing 10% subscriptions stay valid. */
export const DISCOUNT_10_OFFERED = false;
