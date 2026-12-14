// «Trae a un colega» (Ale, 2026-12-08): a referred teacher pays half of the first month and the
// colleague who invited them earns 30 % of that first payment in cash, paid by PayPal after 30 days
// (referral_commissions, drizzle/0023). Free-month rewards queued under the previous terms
// («segundo mes gratis», 2026-10-31 to 2026-12-08) are still applied; no new ones are created.
import { REFERRAL_COMMISSION_HOLD_DAYS, REFERRAL_COMMISSION_PERCENT } from "../app/promo-config";

const now = () => Math.floor(Date.now() / 1000);
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function newCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (byte) => ALPHABET[byte % ALPHABET.length]).join("");
}

export async function referralCodeForUser(db: D1Database, userId: string) {
  const existing = await db.prepare("SELECT code FROM referral_codes WHERE user_id = ?").bind(userId).first<{ code: string }>();
  if (existing) return existing.code;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    await db.prepare("INSERT INTO referral_codes (user_id, code, created_at) VALUES (?, ?, ?) ON CONFLICT DO NOTHING")
      .bind(userId, newCode(), now()).run();
    const row = await db.prepare("SELECT code FROM referral_codes WHERE user_id = ?").bind(userId).first<{ code: string }>();
    if (row) return row.code;
  }
  throw new Error("referral_code_unavailable");
}

/** The account that owns a referral code, or null (never throws: a referral problem must not block a checkout). */
export async function referralCodeOwner(db: D1Database, code: string) {
  try {
    const row = await db.prepare("SELECT user_id AS userId FROM referral_codes WHERE code = ?").bind(code).first<{ userId: string }>();
    return row?.userId ?? null;
  } catch { return null; }
}

/** Links a paying account to the code it checked out with. Self-referrals and
 * second referrals of the same account are ignored. Returns the referrer. */
export async function registerReferral(db: D1Database, code: string, referredUserId: string, subscriptionId: string) {
  const owner = await db.prepare("SELECT user_id AS userId FROM referral_codes WHERE code = ?").bind(code).first<{ userId: string }>();
  if (!owner || owner.userId === referredUserId) return null;
  await db.prepare(
    `INSERT INTO referrals (code, referrer_user_id, referred_user_id, referred_subscription_id, created_at)
     VALUES (?, ?, ?, ?, ?) ON CONFLICT(referred_user_id) DO NOTHING`,
  ).bind(code, owner.userId, referredUserId, subscriptionId, now()).run();
  return owner.userId;
}

/** The commission of a first payment: 30 % of what the referred teacher really paid, in cents. */
export function referralCommissionCents(paymentCents: number) {
  return Math.round(paymentCents * REFERRAL_COMMISSION_PERCENT / 100);
}

/** On the referred account's first settled Paddle payment (not a US$1 day pass), records the colleague's
 * cash commission once: 30 % of that payment, payable after the 30-day guarantee window. */
export async function qualifyReferral(db: D1Database, referredUserId: string) {
  const referral = await db.prepare(
    "SELECT id, referrer_user_id AS referrerUserId, qualified_at AS qualifiedAt FROM referrals WHERE referred_user_id = ?",
  ).bind(referredUserId).first<{ id: number; referrerUserId: string; qualifiedAt: number | null }>();
  if (!referral) return null;
  if (!referral.qualifiedAt) {
    const paid = await db.prepare(
      `SELECT amount_cents AS amountCents FROM billing_payments
       WHERE user_id = ? AND provider = 'paddle' AND status = 'COMPLETED' AND amount_cents > 100 ORDER BY id LIMIT 1`,
    ).bind(referredUserId).first<{ amountCents: number }>();
    if (!paid) return null;
    const stamp = now();
    await db.prepare("UPDATE referrals SET qualified_at = COALESCE(qualified_at, ?) WHERE id = ?").bind(stamp, referral.id).run();
    await db.prepare(
      `INSERT INTO referral_commissions (referral_id, referrer_user_id, referred_user_id, payment_cents, commission_cents, status, payable_at, created_at)
       VALUES (?, ?, ?, ?, ?, 'pending', ?, ?) ON CONFLICT(referral_id) DO NOTHING`,
    ).bind(referral.id, referral.referrerUserId, referredUserId, paid.amountCents, referralCommissionCents(paid.amountCents),
      stamp + REFERRAL_COMMISSION_HOLD_DAYS * 86400, stamp).run();
  }
  return referral.referrerUserId;
}

export async function referrerOf(db: D1Database, referredUserId: string) {
  const row = await db.prepare("SELECT referrer_user_id AS userId FROM referrals WHERE referred_user_id = ?")
    .bind(referredUserId).first<{ userId: string }>();
  return row?.userId ?? null;
}

/** The next queued reward, unless one is already scheduled on a subscription. */
export async function nextQueuedReward(db: D1Database, userId: string) {
  const applied = await db.prepare("SELECT id FROM referral_rewards WHERE user_id = ? AND status = 'applied' LIMIT 1")
    .bind(userId).first<{ id: number }>();
  if (applied) return null;
  return db.prepare("SELECT id FROM referral_rewards WHERE user_id = ? AND status = 'queued' ORDER BY id LIMIT 1")
    .bind(userId).first<{ id: number }>();
}

/** Paddle subscription (monthly price only) that can carry the free month. */
export async function rewardableSubscription(db: D1Database, userId: string, monthlyPriceId: string) {
  const row = await db.prepare(
    `SELECT provider_subscription_id AS subscriptionId FROM billing_subscriptions
     WHERE user_id = ? AND provider = 'paddle' AND environment = 'live' AND status = 'ACTIVE' AND provider_plan_id = ?
     ORDER BY id DESC LIMIT 1`,
  ).bind(userId, monthlyPriceId).first<{ subscriptionId: string }>();
  return row?.subscriptionId ?? null;
}

export async function markRewardApplied(db: D1Database, rewardId: number, subscriptionId: string) {
  await db.prepare("UPDATE referral_rewards SET status = 'applied', subscription_id = ?, applied_at = ? WHERE id = ? AND status = 'queued'")
    .bind(subscriptionId, now(), rewardId).run();
}

/** A US$0 renewal consumed the scheduled free month on this subscription. */
export async function markRewardUsed(db: D1Database, subscriptionId: string) {
  await db.prepare(
    `UPDATE referral_rewards SET status = 'used', used_at = ?
     WHERE id = (SELECT id FROM referral_rewards WHERE subscription_id = ? AND status = 'applied' ORDER BY id LIMIT 1)`,
  ).bind(now(), subscriptionId).run();
}

export async function referralSummary(db: D1Database, userId: string) {
  const code = await referralCodeForUser(db, userId);
  const counts = await db.prepare(
    `SELECT
       (SELECT count(*) FROM referrals WHERE referrer_user_id = ? AND qualified_at IS NOT NULL) AS qualified,
       (SELECT COALESCE(sum(commission_cents), 0) FROM referral_commissions WHERE referrer_user_id = ? AND status = 'pending') AS pendingCents,
       (SELECT COALESCE(sum(commission_cents), 0) FROM referral_commissions WHERE referrer_user_id = ? AND status = 'paid') AS paidCents,
       (SELECT paypal_email FROM referral_payout_accounts WHERE user_id = ?) AS paypalEmail`,
  ).bind(userId, userId, userId, userId).first<{ qualified: number; pendingCents: number; paidCents: number; paypalEmail: string | null }>();
  return { code, qualified: counts?.qualified ?? 0, pendingCents: counts?.pendingCents ?? 0, paidCents: counts?.paidCents ?? 0, paypalEmail: counts?.paypalEmail ?? null };
}

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
/** Where the colleague wants the commission (PayPal email). Returns false for an invalid address. */
export async function setPayoutEmail(db: D1Database, userId: string, email: string) {
  const clean = email.trim().toLowerCase();
  if (clean.length > 254 || !EMAIL.test(clean)) return false;
  await db.prepare(
    `INSERT INTO referral_payout_accounts (user_id, paypal_email, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET paypal_email = excluded.paypal_email, updated_at = excluded.updated_at`,
  ).bind(userId, clean, now()).run();
  return true;
}

export type CommissionRow = {
  id: number; referrerUserId: string; referrerEmail: string | null; paypalEmail: string | null; referredEmail: string | null;
  paymentCents: number; commissionCents: number; status: "pending" | "paid" | "void"; payableAt: number; paidAt: number | null;
  paypalReference: string | null; createdAt: number;
};

/** Owner view: every commission, newest first, with the emails needed to pay it. */
export async function commissionsForOwner(db: D1Database) {
  const { results } = await db.prepare(
    `SELECT c.id, c.referrer_user_id AS referrerUserId, r.email AS referrerEmail, p.paypal_email AS paypalEmail, d.email AS referredEmail,
            c.payment_cents AS paymentCents, c.commission_cents AS commissionCents, c.status, c.payable_at AS payableAt, c.paid_at AS paidAt,
            c.paypal_reference AS paypalReference, c.created_at AS createdAt
     FROM referral_commissions c
     LEFT JOIN users r ON r.id = c.referrer_user_id
     LEFT JOIN users d ON d.id = c.referred_user_id
     LEFT JOIN referral_payout_accounts p ON p.user_id = c.referrer_user_id
     ORDER BY c.id DESC LIMIT 500`,
  ).all<CommissionRow>();
  return results ?? [];
}

/** Owner marks a commission paid (after sending it by PayPal) or void (refund or chargeback). */
export async function settleCommission(db: D1Database, id: number, status: "paid" | "void", reference: string) {
  const result = await db.prepare(
    `UPDATE referral_commissions SET status = ?, paid_at = CASE WHEN ? = 'paid' THEN ? ELSE NULL END, paypal_reference = ?
     WHERE id = ? AND status = 'pending'`,
  ).bind(status, status, now(), reference.slice(0, 120) || null, id).run();
  return (result.meta?.changes ?? 0) > 0;
}
