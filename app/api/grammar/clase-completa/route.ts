import { fullAccessFromHeaders, isFreeLesson, signedInFromHeaders } from "../../../access-policy";
import { loadLiveLesson } from "../../../grammar-classroom/live/registry";
import { withoutPdf } from "../../../grammar-classroom/live/without-pdf";

/**
 * The whole of a FREE grammar class for anyone with an account (owner, 2026-12-21: «enteras con cuenta
 * gratis»; the free plan is three whole classes). Without an account the free page carries only the
 * first 60 % (live/free-wall.ts). The account is checked here, from the server headers the Worker
 * sets after it verifies the session, never from the browser.
 */
export async function GET(request: Request) {
  const id = Number(new URL(request.url).searchParams.get("id"));
  const noStore = { "cache-control": "private, no-store" };
  if (!Number.isInteger(id) || !isFreeLesson(id)) return Response.json({ error: "not_found" }, { status: 404, headers: noStore });
  if (!signedInFromHeaders(request.headers) && !fullAccessFromHeaders(request.headers)) return Response.json({ error: "account_required" }, { status: 401, headers: noStore });
  const lesson = withoutPdf(await loadLiveLesson(id));
  if (!lesson) return Response.json({ error: "not_found" }, { status: 404, headers: noStore });
  return Response.json(lesson, { headers: noStore });
}
