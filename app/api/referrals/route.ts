import { env } from "cloudflare:workers";
import { accountIdFromHeaders } from "../../access-policy";
import { setPayoutEmail } from "../../../db/referrals";

export const dynamic = "force-dynamic";
const noStore = { "cache-control": "private, no-store" };

/** «Trae a un colega»: saves the PayPal email where the colleague receives the 30 % commission. */
export async function POST(request: Request) {
  const userId = accountIdFromHeaders(request.headers);
  if (!userId) return Response.json({ error: "Inicia sesión." }, { status: 401, headers: noStore });
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) return Response.json({ error: "Origen no válido." }, { status: 403, headers: noStore });
  let email = "";
  try {
    const raw = await request.text();
    if (raw.length > 600) throw new Error("too_long");
    const body = JSON.parse(raw) as { paypalEmail?: unknown };
    email = typeof body.paypalEmail === "string" ? body.paypalEmail : "";
  } catch { return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore }); }
  try {
    if (!(await setPayoutEmail(env.DB, userId, email))) return Response.json({ error: "Escribe un email de PayPal válido." }, { status: 400, headers: noStore });
    return Response.json({ ok: true }, { headers: noStore });
  } catch {
    return Response.json({ error: "No pudimos guardar el email. Vuelve a intentarlo." }, { status: 503, headers: noStore });
  }
}
