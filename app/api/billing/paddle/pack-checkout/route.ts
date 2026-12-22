import { env } from "cloudflare:workers";
import { accountIdFromHeaders, emailFromHeaders } from "../../../../access-policy";
import { paidAccessFromHeaders } from "../../../../prueba/trial";
import { billingConfig, billingReadiness } from "../../../../billing-config";
import { legalOperator } from "../../../../legal/operator";
import { PACK_LEVELS, PACK_OFFER, packId, type PackLevel } from "../../../../lesson-packs";
import { paddlePackItem } from "../../../../lesson-sale-server";
import { paddleConfig, paddleReady } from "../../../../paddle-config";
import { createPaddleOneTimeTransaction, sanitizePaddleAttribution } from "../../../../paddle-server";
import { ownsLesson } from "../../../../../db/lesson-purchases";

export const dynamic = "force-dynamic";
const noStore = { "cache-control": "private, no-store" };

/** «Comprar el pack»: one Paddle transaction for every PRO grammar class of one level at US$24.90.
 * Works without an account; the pack is bound later to the account whose verified email matches. */
export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return Response.json({ error: "Origen no válido." }, { status: 403, headers: noStore });
  }
  // Paid or owner access only: during the free trial (app/prueba/trial.ts) buying stays open.
  if (paidAccessFromHeaders(request.headers)) {
    return Response.json({ error: "Tu cuenta ya tiene acceso PRO a todas las clases." }, { status: 409, headers: noStore });
  }
  const billing = billingConfig(env);
  const paddle = paddleConfig(env);
  if (billingReadiness(billing, Boolean(legalOperator(env))) !== "live_ready" || !paddleReady(paddle) || !billing.publicCheckoutEnabled) {
    return Response.json({ error: "El pago con tarjeta todavía no está disponible." }, { status: 503, headers: noStore });
  }
  let level: PackLevel | null = null;
  let attribution = {};
  try {
    const raw = await request.text();
    if (raw.length > 3000) throw new Error("invalid_request");
    const requested = JSON.parse(raw) as { level?: unknown; attribution?: unknown };
    level = (PACK_LEVELS as readonly unknown[]).includes(requested.level) ? requested.level as PackLevel : null;
    attribution = sanitizePaddleAttribution(requested.attribution);
  } catch { return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore }); }
  if (!level) return Response.json({ error: "Este pack no existe." }, { status: 404, headers: noStore });

  const id = packId(level);
  const userId = accountIdFromHeaders(request.headers);
  if (userId && await ownsLesson(env.DB, { userId, email: emailFromHeaders(request.headers) }, id)) {
    return Response.json({ owned: true }, { headers: noStore });
  }
  try {
    const transactionId = await createPaddleOneTimeTransaction(paddle, paddlePackItem(level, new URL(request.url).origin), {
      ...(userId ? { spanishcue_user_id: userId } : {}),
      spanishcue_checkout_offer: PACK_OFFER,
      spanishcue_lesson_id: String(id),
    }, attribution);
    return Response.json({ transactionId, clientToken: paddle.clientToken }, { headers: noStore });
  } catch {
    return Response.json({ error: "No pudimos iniciar el pago con tarjeta." }, { status: 502, headers: noStore });
  }
}
