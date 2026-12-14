import { env } from "cloudflare:workers";
import { ownerFromHeaders } from "../../../access-policy";
import { settleCommission } from "../../../../db/referrals";

export const dynamic = "force-dynamic";
const noStore = { "cache-control": "private, no-store" };

/** Owner only: marks a «Trae a un colega» commission as paid (after sending it by PayPal) or void. This route sends no money. */
export async function POST(request: Request) {
  if (!ownerFromHeaders(request.headers)) return Response.json({ error: "Acceso exclusivo del propietario." }, { status: 403, headers: noStore });
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) return Response.json({ error: "Origen no válido." }, { status: 403, headers: noStore });
  try {
    const body = JSON.parse(await request.text()) as { id?: unknown; status?: unknown; reference?: unknown };
    const id = Number(body.id);
    if (!Number.isInteger(id) || id < 1 || (body.status !== "paid" && body.status !== "void")) throw new Error("invalid");
    const reference = typeof body.reference === "string" ? body.reference.trim() : "";
    if (body.status === "paid" && !reference) return Response.json({ error: "Anota la referencia del pago de PayPal." }, { status: 400, headers: noStore });
    const changed = await settleCommission(env.DB, id, body.status, reference);
    return changed ? Response.json({ ok: true }, { headers: noStore }) : Response.json({ error: "Esa comisión ya no está pendiente." }, { status: 409, headers: noStore });
  } catch {
    return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore });
  }
}
