import { env } from "cloudflare:workers";
import { accountIdFromHeaders, emailFromHeaders } from "../../../../access-policy";
import { lessons, } from "../../../../lesson-catalog";
import { localLessonPath } from "../../../../access-policy";
import { verifiedPaddleLessonPurchase, verifiedPaddlePackPurchase } from "../../../../lesson-sale-server";
import { packLevelFromId, packName, packPath } from "../../../../lesson-packs";
import { paddleConfig, paddleReady } from "../../../../paddle-config";
import { getPaddleTransaction } from "../../../../paddle-server";
import { lessonPurchaseById, ownsLesson, recordLessonPurchase } from "../../../../../db/lesson-purchases";

export const dynamic = "force-dynamic";
const noStore = { "cache-control": "private, no-store" };

/** Thank-you page poll: reads the transaction from Paddle's API (the webhook may still be on its way),
 * records it, and says whether the signed-in account can open the class. Never trusts the browser. */
export async function GET(request: Request) {
  const transactionId = new URL(request.url).searchParams.get("txn") || "";
  if (!/^txn_[a-z0-9]{26}$/.test(transactionId)) return Response.json({ error: "Pago no válido." }, { status: 400, headers: noStore });
  let purchase = await lessonPurchaseById(env.DB, transactionId);
  if (!purchase) {
    const paddle = paddleConfig(env);
    if (!paddleReady(paddle)) return Response.json({ status: "pending" }, { headers: noStore });
    const verified = await getPaddleTransaction(paddle, transactionId).then(tx => verifiedPaddleLessonPurchase(tx, paddle) ?? verifiedPaddlePackPurchase(tx, paddle)).catch(() => null);
    if (!verified) return Response.json({ status: "pending" }, { headers: noStore });
    await recordLessonPurchase(env.DB, verified);
    purchase = { lessonId: verified.lessonId, email: verified.email, userId: verified.userId };
  }
  const pack = packLevelFromId(purchase.lessonId);
  // A pack's thank-you button opens the pack page, which lists its classes.
  const lesson = pack ? undefined : lessons.find(item => item.id === purchase.lessonId);
  const userId = accountIdFromHeaders(request.headers);
  const owned = Boolean(userId && await ownsLesson(env.DB, { userId, email: emailFromHeaders(request.headers) }, purchase.lessonId));
  const [user, domain] = purchase.email.split("@");
  return Response.json({
    status: "paid", owned, pack: Boolean(pack), lessonId: purchase.lessonId, title: pack ? packName(pack) : lesson?.title ?? "",
    path: pack ? packPath(pack) : lesson ? localLessonPath(lesson) : null,
    // Only a hint of the address, enough for the buyer to recognise it.
    emailHint: `${user.slice(0, 2)}***@${domain}`,
  }, { headers: noStore });
}
