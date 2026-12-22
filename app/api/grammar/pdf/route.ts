import { env } from "cloudflare:workers";
import { accountIdFromHeaders, emailFromHeaders, fullAccessFromHeaders } from "../../../access-policy";
import { coursePosition } from "../../../grammar-classroom/curriculum";
import { loadLiveLesson } from "../../../grammar-classroom/live/registry";
import { lessonPurchasable } from "../../../lesson-packs";
import { ownsLesson } from "../../../../db/lesson-purchases";
import { guestTrialFromHeaders } from "../../../prueba/trial";

export const dynamic = "force-dynamic";

/**
 * Data of a grammar class's downloadable topic sheet (Ale, 2026-12-03). The whole topic, answers
 * included, is a PRO perk, like the rest of the full class: a PRO teacher, or the buyer of that class
 * on its own or inside its level pack (ownsLesson matches the pack id; board Thursday review 2026-12-10). The browser draws the PDF (live/pdf/download.ts), so no PDF library enters the Worker.
 * Each sheet carries the teacher's email and the date in its footer, like the single-class PDF.
 *
 * Free trial (app/prueba/trial.ts): an account in its trial downloads like PRO. A trial opened with an email only has
 * no verified email to stamp, and that email was never checked: the classes open on screen, the sheet asks for the
 * free account (401 account_required; the trial goes on in the account).
 */
export async function GET(request: Request) {
  const id = Number(new URL(request.url).searchParams.get("id"));
  const headers = { "cache-control": "private, no-store", "x-robots-tag": "noindex, nofollow" };
  if (!Number.isInteger(id) || id <= 0) return Response.json({ error: "not_found" }, { status: 404, headers });
  const email = emailFromHeaders(request.headers);
  let allowed = fullAccessFromHeaders(request.headers);
  if (!allowed && lessonPurchasable(id)) {
    const userId = accountIdFromHeaders(request.headers);
    allowed = Boolean(userId && email && (await ownsLesson(env.DB, { userId, email }, id)));
  }
  if (!allowed) return Response.json({ error: "pro_required" }, { status: 403, headers });
  if (guestTrialFromHeaders(request.headers)) return Response.json({ error: "account_required" }, { status: 401, headers });
  const lesson = await loadLiveLesson(id);
  if (!lesson) return Response.json({ error: "not_found" }, { status: 404, headers });
  const date = new Date().toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });
  return Response.json({ lesson, code: coursePosition(id)?.code ?? null, stamp: `${email ? `Descargado por ${email} · ` : ""}${date}` }, { headers });
}
