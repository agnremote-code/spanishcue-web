import { PRO_PRODUCT_CODE } from "../app/billing-config";
import { DAY_PASS_CODE } from "../app/promo-config";

/**
 * Writes the 24-hour day pass grant (source `day_pass`, reference = the Paddle transaction).
 * Replaying the same transaction changes nothing; a second pass extends access to the later end.
 */
export async function grantDayPass(db: D1Database, input: { userId: string; transactionId: string; paidAt: number; paidThrough: number }) {
  if (!input.userId || !/^txn_[a-z0-9]{26}$/.test(input.transactionId) || !(input.paidThrough > input.paidAt)) {
    throw new Error("day_pass_invalid");
  }
  const stamp = Math.floor(Date.now() / 1000);
  await db.prepare(
    `INSERT INTO access_grants (
      user_id, product_code, access_level, source, source_reference, plan_code,
      status, starts_at, expires_at, created_at, updated_at
    ) VALUES (?, ?, 'full', 'day_pass', ?, ?, 'active', ?, ?, ?, ?)
    ON CONFLICT(user_id, product_code, source) DO UPDATE SET
      access_level = 'full',
      source_reference = CASE WHEN excluded.expires_at > COALESCE(access_grants.expires_at, 0) THEN excluded.source_reference ELSE access_grants.source_reference END,
      status = 'active',
      starts_at = MIN(access_grants.starts_at, excluded.starts_at),
      expires_at = MAX(COALESCE(access_grants.expires_at, 0), excluded.expires_at),
      updated_at = excluded.updated_at`,
  ).bind(input.userId, PRO_PRODUCT_CODE, input.transactionId, DAY_PASS_CODE, input.paidAt, input.paidThrough, stamp, stamp).run();
}
