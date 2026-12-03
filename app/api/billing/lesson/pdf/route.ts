import { env } from "cloudflare:workers";
import { accountIdFromHeaders, emailFromHeaders } from "../../../../access-policy";
import { loadLiveLesson } from "../../../../grammar-classroom/live/registry";
import { lessonPurchasable } from "../../../../lesson-packs";
import { lessonPrintHtml } from "../../../../lesson-print";
import { ownsLesson } from "../../../../../db/lesson-purchases";

export const dynamic = "force-dynamic";

/** PDF of a class bought alone: only the buyer's account, with their email and the date in a corner. */
export async function GET(request: Request) {
  const id = Number(new URL(request.url).searchParams.get("id"));
  const userId = accountIdFromHeaders(request.headers);
  const email = emailFromHeaders(request.headers);
  const headers = { "cache-control": "private, no-store", "x-robots-tag": "noindex, nofollow" };
  if (!lessonPurchasable(id)) return new Response("Clase no encontrada.", { status: 404, headers });
  if (!userId || !email || !(await ownsLesson(env.DB, { userId, email }, id))) {
    return new Response("Esta descarga es solo para quien compró la clase.", { status: 403, headers });
  }
  const lesson = await loadLiveLesson(id);
  if (!lesson) return new Response("Clase no encontrada.", { status: 404, headers });
  const date = new Date().toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });
  return new Response(lessonPrintHtml(lesson, { email, date }), { headers: { ...headers, "content-type": "text/html; charset=utf-8" } });
}
