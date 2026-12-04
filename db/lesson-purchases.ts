import type { VerifiedLessonPurchase } from "../app/lesson-sale-server";
import { packIdForLesson } from "../app/lesson-packs";

/** Records a verified single-class purchase. Replaying the same transaction changes nothing except
 * filling user_id when the payment came from a signed-in account. */
export async function recordLessonPurchase(db: D1Database, purchase: VerifiedLessonPurchase) {
  const stamp = Math.floor(Date.now() / 1000);
  await db.prepare(
    `INSERT INTO lesson_purchases (
      provider_transaction_id, provider, lesson_id, email, user_id, provider_customer_id,
      amount_cents, currency, status, paid_at, created_at, updated_at
    ) VALUES (?, 'paddle', ?, ?, ?, ?, ?, 'USD', 'paid', ?, ?, ?)
    ON CONFLICT(provider_transaction_id) DO UPDATE SET
      user_id = COALESCE(lesson_purchases.user_id, excluded.user_id),
      updated_at = excluded.updated_at`,
  ).bind(purchase.transactionId, purchase.lessonId, purchase.email, purchase.userId, purchase.customerId,
    purchase.amountCents, purchase.paidAt, stamp, stamp).run();
}

/** True when this account bought this class (or the level pack that includes it): by account, or by the payment email of a purchase not
 * yet bound to any account (every SpanishCue account has a Firebase-verified email). An unbound
 * match is bound to the account on the spot, so the class stays with that account from then on. */
export async function ownsLesson(db: D1Database, account: { userId: string; email: string | null }, lessonId: number) {
  const email = account.email?.trim().toLowerCase() || "";
  const row = await db.prepare(
    `SELECT provider_transaction_id AS id, user_id AS userId FROM lesson_purchases
     WHERE lesson_id IN (?, ?) AND status = 'paid' AND (user_id = ? OR (user_id IS NULL AND email = ?))
     ORDER BY CASE WHEN user_id = ? THEN 0 ELSE 1 END LIMIT 1`,
  ).bind(lessonId, packIdForLesson(lessonId) ?? lessonId, account.userId, email, account.userId).first<{ id: string; userId: string | null }>();
  if (!row) return false;
  if (!row.userId) {
    await db.prepare("UPDATE lesson_purchases SET user_id = ?, updated_at = ? WHERE provider_transaction_id = ? AND user_id IS NULL")
      .bind(account.userId, Math.floor(Date.now() / 1000), row.id).run();
  }
  return true;
}

/** Status for the thank-you page: the purchase exists and whether an account already holds it. */
export async function lessonPurchaseById(db: D1Database, transactionId: string) {
  return db.prepare(
    "SELECT lesson_id AS lessonId, email, user_id AS userId FROM lesson_purchases WHERE provider_transaction_id = ? AND status = 'paid'",
  ).bind(transactionId).first<{ lessonId: number; email: string; userId: string | null }>();
}
