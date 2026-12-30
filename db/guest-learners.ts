import { guestOwnerRange, guestSubscriber } from "../app/deberes/guest-panel";

const TABLES = ["autoestudio_learners", "autoestudio_passes", "homework_errors", "homework_teacher_notes", "homework_events"];

/**
 * A teacher who gave homework with only an email (app/deberes/guest-panel.ts) signs in: the learners, their links,
 * progress and mistakes become the account's. Two proofs are accepted, both server-side: the email Firebase verified
 * is the one of the list entry, or this browser carries the signed cookie of the panel (`cookieOwner`).
 * Links already sent keep working: a pass is signed by its id, not by its owner. Returns how many learners moved.
 */
export async function adoptGuestLearners(db: D1Database, input: { uid: string; email: string; cookieOwner: string | null }): Promise<number> {
  if (!input.uid || guestSubscriber(input.uid)) return 0;
  const subscriber = await db.prepare("SELECT id FROM newsletter_subscribers WHERE normalized_email = ? LIMIT 1")
    .bind(input.email.trim().toLowerCase()).first<{ id: string }>();
  const [from, to] = subscriber ? guestOwnerRange(subscriber.id) : ["", ""];
  const cookieOwner = guestSubscriber(input.cookieOwner) ? input.cookieOwner! : "";
  if (!subscriber && !cookieOwner) return 0;
  const where = "(owner_id >= ? AND owner_id < ?) OR owner_id = ?";
  const found = await db.prepare(`SELECT COUNT(*) AS n FROM autoestudio_learners WHERE ${where}`).bind(from, to, cookieOwner).first<{ n: number }>();
  if (!found?.n) return 0;
  // One transaction. Passes reference (learner, owner) together, so that check waits for the end of it.
  await db.batch([
    db.prepare("PRAGMA defer_foreign_keys = ON"),
    ...TABLES.map((table) => db.prepare(`UPDATE ${table} SET owner_id = ? WHERE ${where}`).bind(input.uid, from, to, cookieOwner)),
  ]);
  return found.n;
}
