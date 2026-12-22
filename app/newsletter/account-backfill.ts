import { deliverWelcome, enrollAccount, validEmail, type Fetcher, type NewsletterEnvironment } from './server';
import { TRIAL_GRANT_SOURCE } from '../prueba/trial';

/** Mesa ejecutiva 2026-11-18: accounts created since 5-nov get the first mail of the profes sequence. */
export const ACCOUNT_BACKFILL_SINCE = Date.UTC(2026, 10, 5) / 1000;
export const ACCOUNT_BACKFILL_BATCH = 6;

/**
 * Free teacher accounts that never entered the list. Excluded: the owner, any account with an access grant
 * other than its free trial (app/prueba/trial.ts) or a purchase claim (paying clients), emails already in newsletter_subscribers (subscribed or unsubscribed)
 * and the owner's own addresses. Emails that `enrollAccount` would reject (they fail `validEmail`) are left out too:
 * they can never enter the list, so counting them kept `remaining` above 0 forever, and six of them, oldest first,
 * filled every batch and stalled the backfill (board Thursday review L3, 2026-11-26).
 */
export const ACCOUNT_BACKFILL_SCAN = 5000;
export async function pendingBackfillAccounts(db: D1Database, ownerEmail: string | undefined, limit = ACCOUNT_BACKFILL_SCAN) {
  const owner = (ownerEmail ?? '').trim().toLowerCase();
  const { results } = await db.prepare(`SELECT u.email AS email, u.created_at AS createdAt FROM users u
    WHERE u.created_at >= ? AND u.role <> 'owner' AND u.status = 'active'
      AND NOT EXISTS (SELECT 1 FROM access_grants g WHERE g.user_id = u.id AND g.source <> '${TRIAL_GRANT_SOURCE}')
      AND NOT EXISTS (SELECT 1 FROM billing_purchase_claims c WHERE c.normalized_email = u.normalized_email)
      AND NOT EXISTS (SELECT 1 FROM newsletter_subscribers s WHERE s.normalized_email = u.normalized_email)
      AND u.normalized_email <> ?
      AND u.normalized_email NOT LIKE '%agnremote%'
      AND u.normalized_email NOT LIKE '%@spanishcue.com'
      AND u.normalized_email NOT LIKE '%@englishcue.app'
    ORDER BY u.created_at, u.id LIMIT ?`).bind(ACCOUNT_BACKFILL_SINCE, owner, ACCOUNT_BACKFILL_SCAN).all<{ email: string; createdAt: number }>();
  return results.filter(row => validEmail(String(row.email ?? '').trim().toLowerCase())).slice(0, limit);
}

const pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/** One small batch per call: Resend allows a few requests per second, so calls are spaced out. */
export async function runAccountBackfill(env: NewsletterEnvironment, fetcher: Fetcher, origin: string, ownerEmail: string | undefined, spacingMs = 600) {
  if (!env.RESEND_API_KEY?.trim()) return { processed: 0, sent: 0, remaining: (await pendingBackfillAccounts(env.DB, ownerEmail)).length, error: 'no_resend_key' };
  const batch = await pendingBackfillAccounts(env.DB, ownerEmail, ACCOUNT_BACKFILL_BATCH);
  const spaced: Fetcher = async (input, init) => { await pause(spacingMs); return fetcher(input, init); };
  let processed = 0, sent = 0;
  for (const account of batch) {
    const subscriber = await enrollAccount(env.DB, { email: account.email, role: 'teacher', accessLevel: 'free' });
    processed += 1;
    if (!subscriber) continue;
    const result = await deliverWelcome(env, spaced, origin, subscriber, 'account');
    if (result.sent) sent += 1;
  }
  const remaining = (await pendingBackfillAccounts(env.DB, ownerEmail)).length;
  return { processed, sent, remaining };
}
