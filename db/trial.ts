import { PRO_PRODUCT_CODE } from "../app/billing-config";
import { TRIAL_GRANT_SOURCE, TRIAL_PLAN_CODE, TRIAL_SECONDS, secondsFromIso, trialEndFor } from "../app/prueba/trial";

/** The free trial of an account (app/prueba/trial.ts): its one access_grants row with source «free_trial». */
export type AccountTrial = { startsAt: number; expiresAt: number };

const nowSeconds = () => Math.floor(Date.now() / 1000);

/** The trial this account has or had, or null when it never started one. */
export async function accountTrial(db: D1Database, userId: string): Promise<AccountTrial | null> {
  const row = await db.prepare(
    `SELECT starts_at AS startsAt, expires_at AS expiresAt FROM access_grants
     WHERE user_id = ? AND product_code = ? AND source = ? LIMIT 1`,
  ).bind(userId, PRO_PRODUCT_CODE, TRIAL_GRANT_SOURCE).first<{ startsAt: number; expiresAt: number | null }>();
  return row && row.expiresAt ? { startsAt: row.startsAt, expiresAt: row.expiresAt } : null;
}

/**
 * Starts the 7 days of an account, once. The table's unique index (user, product, source) keeps one row per account
 * and the insert never updates it, so calling this again returns the same window: a trial cannot be restarted.
 *
 * One trial per email: when the account's email already has a window of its own (it left the email after the launch,
 * app/prueba/trial.ts), the account gets that same window, even when it has already ended. Otherwise the 7 days
 * start now.
 */
export async function startAccountTrial(db: D1Database, input: { userId: string; email: string }, now = nowSeconds()): Promise<AccountTrial & { started: boolean }> {
  if (!input.userId) throw new Error("trial_account_required");
  const existing = await accountTrial(db, input.userId);
  if (existing) return { ...existing, started: false };
  const subscriber = await db.prepare("SELECT created_at AS createdAt FROM newsletter_subscribers WHERE normalized_email = ? LIMIT 1")
    .bind(input.email.trim().toLowerCase()).first<{ createdAt: string }>();
  const firstSeen = secondsFromIso(subscriber?.createdAt);
  const emailEnd = trialEndFor(firstSeen);
  const startsAt = emailEnd === null ? now : Math.floor(firstSeen);
  const expiresAt = emailEnd === null ? now + TRIAL_SECONDS : emailEnd;
  const written = await db.prepare(
    `INSERT INTO access_grants (
      user_id, product_code, access_level, source, source_reference, plan_code,
      status, starts_at, expires_at, created_at, updated_at
    ) VALUES (?, ?, 'full', ?, NULL, ?, 'active', ?, ?, ?, ?)
    ON CONFLICT(user_id, product_code, source) DO NOTHING`,
  ).bind(input.userId, PRO_PRODUCT_CODE, TRIAL_GRANT_SOURCE, TRIAL_PLAN_CODE, startsAt, expiresAt, now, now).run();
  // Two sign-ins at once: the row that won is the trial, whoever wrote it.
  const stored = await accountTrial(db, input.userId);
  if (!stored) throw new Error("trial_not_stored");
  return { ...stored, started: (written.meta.changes ?? 0) === 1 };
}
