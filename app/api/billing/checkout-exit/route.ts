import { env } from "cloudflare:workers";
import { authorizePurchaseClaim } from "../../../purchase-claim-cookie";
import { CHECKOUT_EXIT_REASONS, recordCheckoutExitReason, type CheckoutExitReason } from "../../../../db/purchase-claims";

export const dynamic = "force-dynamic";

const noStore = { "cache-control": "private, no-store" };

/** «¿Qué te frenó?» after an unpaid Paddle checkout closes: one reason on the visitor's own purchase claim. */
export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return Response.json({ error: "Origen no válido." }, { status: 403 });
  let reason: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 200) throw new Error("too_long");
    reason = (JSON.parse(raw) as { reason?: unknown }).reason;
  } catch {
    return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore });
  }
  if (typeof reason !== "string" || !(CHECKOUT_EXIT_REASONS as readonly string[]).includes(reason)) {
    return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore });
  }
  const claim = await authorizePurchaseClaim(env.DB, request.headers.get("cookie"), "paddle");
  if (claim) await recordCheckoutExitReason(env.DB, claim.claimId, reason as CheckoutExitReason);
  return new Response(null, { status: 204, headers: noStore });
}
