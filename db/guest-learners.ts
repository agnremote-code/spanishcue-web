import { guestSubscriber } from "../app/deberes/guest-panel";

const TABLES = ["autoestudio_learners", "autoestudio_passes", "homework_errors", "homework_teacher_notes", "homework_events"];

/**
 * A teacher who gave homework with only an email (app/deberes/guest-panel.ts) signs in: the learners, their links,
 * progress and mistakes become the account's. The one proof accepted is server-side: this browser carries the signed
 * cookie of the panel (`cookieOwner`), set where the panel was created or by the link mailed to that address.
 * The verified email alone is NOT a proof (board 2026-12-31, S1): anyone can type another person's email and open a
 * panel under it (the email trial is unverified), so adopting by email would push strangers' passes into that
 * account, where they would inherit its PRO access with no end date. `email` is kept for the caller's logs only.
 * Links already sent keep working: a pass is signed by its id, not by its owner. Returns how many learners moved.
 */
export async function adoptGuestLearners(db: D1Database, input: { uid: string; email: string; cookieOwner: string | null }): Promise<number> {
  if (!input.uid || guestSubscriber(input.uid)) return 0;
  const cookieOwner = guestSubscriber(input.cookieOwner) ? input.cookieOwner! : "";
  if (!cookieOwner) return 0;
  const where = "owner_id = ?";
  const found = await db.prepare(`SELECT COUNT(*) AS n FROM autoestudio_learners WHERE ${where}`).bind(cookieOwner).first<{ n: number }>();
  if (!found?.n) return 0;
  // One transaction. Passes reference (learner, owner) together, so that check waits for the end of it.
  await db.batch([
    db.prepare("PRAGMA defer_foreign_keys = ON"),
    ...TABLES.map((table) => db.prepare(`UPDATE ${table} SET owner_id = ? WHERE ${where}`).bind(input.uid, cookieOwner)),
  ]);
  return found.n;
}
