import { fullAccessFromHeaders, isFreeLesson } from "../../../access-policy";
import { loadLiveLesson } from "../../../grammar-classroom/live/registry";
import { withoutPdf } from "../../../grammar-classroom/live/without-pdf";

/**
 * The whole of a FREE grammar class for a PRO teacher (owner plan 2026-12-01, phase 3). The free page
 * carries only the first 60 % (live/free-wall.ts); access is checked here, from the server headers
 * the Worker sets, never from the browser.
 */
export async function GET(request: Request) {
  const id = Number(new URL(request.url).searchParams.get("id"));
  const noStore = { "cache-control": "private, no-store" };
  if (!Number.isInteger(id) || !isFreeLesson(id)) return Response.json({ error: "not_found" }, { status: 404, headers: noStore });
  if (!fullAccessFromHeaders(request.headers)) return Response.json({ error: "pro_required" }, { status: 403, headers: noStore });
  const lesson = withoutPdf(await loadLiveLesson(id));
  if (!lesson) return Response.json({ error: "not_found" }, { status: 404, headers: noStore });
  return Response.json(lesson, { headers: noStore });
}
