import { env } from "cloudflare:workers";
import { accountIdFromHeaders, emailFromHeaders, ownerFromHeaders } from "../../access-policy";
import { paidAccessFromHeaders, trialHintCookie } from "../../prueba/trial";
import { startAccountTrial } from "../../../db/trial";

export const dynamic = "force-dynamic";
const noStore = { "cache-control": "private, no-store" };

/**
 * «Activar mis 7 días gratis»: the free trial of a signed-in account (app/prueba/trial.ts). New accounts get it by
 * themselves at their first sign-in (app/api/auth/session); this is the same step, once, for an account that has
 * none yet. The identity comes from the headers the Worker recreates after verifying the session, never from the body.
 */
export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return Response.json({ error: "Origen no válido." }, { status: 403, headers: noStore });
  }
  const userId = accountIdFromHeaders(request.headers);
  const email = emailFromHeaders(request.headers);
  if (!userId || !email) {
    return Response.json({ error: "Inicia sesión para activar tu prueba.", code: "account_required" }, { status: 401, headers: noStore });
  }
  if (ownerFromHeaders(request.headers) || paidAccessFromHeaders(request.headers)) {
    return Response.json({ error: "Tu cuenta ya tiene acceso PRO.", code: "already_pro" }, { status: 409, headers: noStore });
  }
  try {
    const trial = await startAccountTrial(env.DB, { userId, email });
    const active = trial.expiresAt > Math.floor(Date.now() / 1000);
    const headers = new Headers(noStore);
    headers.append("set-cookie", trialHintCookie(trial.expiresAt));
    return Response.json({ trial: { endsAt: trial.expiresAt, state: active ? "active" : "ended" }, started: trial.started }, { status: active && trial.started ? 201 : 200, headers });
  } catch {
    return Response.json({ error: "No pudimos activar tu prueba. Inténtalo de nuevo." }, { status: 503, headers: noStore });
  }
}
