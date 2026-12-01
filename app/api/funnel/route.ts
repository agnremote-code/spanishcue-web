import { env } from "cloudflare:workers";
import { clientFunnelInput, recordFunnelEvent } from "../../../db/funnel-events";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };

/** Anonymous funnel counts from the browser (conjugation_to_lesson, widget_copy). Same origin only;
 * the answer is always 204 so a blocked or malformed beacon never shows an error to a visitor. */
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return new Response(null, { status: 403, headers: noStore });
  const raw = await request.text().catch(() => "");
  if (raw.length > 1024) return new Response(null, { status: 413, headers: noStore });
  let body: unknown = null;
  try { body = JSON.parse(raw); } catch { body = null; }
  const input = clientFunnelInput(body);
  if (input) await recordFunnelEvent(env.DB, input);
  return new Response(null, { status: 204, headers: noStore });
}
