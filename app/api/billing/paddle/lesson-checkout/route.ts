import { env } from "cloudflare:workers";
import { accountIdFromHeaders, emailFromHeaders } from "../../../../access-policy";
import { paidAccessFromHeaders } from "../../../../prueba/trial";
import { billingConfig, billingReadiness } from "../../../../billing-config";
import { legalOperator } from "../../../../legal/operator";
import { lessons } from "../../../../lesson-catalog";
import { LESSON_SALE_OFFER, lessonOnSale } from "../../../../lesson-sale";
import { paddleLessonItem } from "../../../../lesson-sale-server";
import { paddleConfig, paddleReady } from "../../../../paddle-config";
import { createPaddleOneTimeTransaction, sanitizePaddleAttribution } from "../../../../paddle-server";
import { ownsLesson } from "../../../../../db/lesson-purchases";

export const dynamic = "force-dynamic";
const noStore = { "cache-control": "private, no-store" };

/** «Comprar esta clase»: one Paddle transaction for one class at US$4.90. Works without an account;
 * the class is bound later to the account whose verified email matches the payment email. */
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
  let lessonId = 0;
  let attribution = {};
  try {
    const raw = await request.text();
    if (raw.length > 3000) throw new Error("invalid_request");
    const requested = JSON.parse(raw) as { lessonId?: unknown; attribution?: unknown };
    lessonId = Number(requested.lessonId);
    attribution = sanitizePaddleAttribution(requested.attribution);
  } catch { return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore }); }
  const lesson = lessonOnSale(lessonId) ? lessons.find(item => item.id === lessonId) : undefined;
  if (!lesson) return Response.json({ error: "Esta clase no se vende suelta." }, { status: 404, headers: noStore });

  const userId = accountIdFromHeaders(request.headers);
  if (userId && await ownsLesson(env.DB, { userId, email: emailFromHeaders(request.headers) }, lesson.id)) {
    return Response.json({ owned: true }, { headers: noStore });
  }
  try {
    const transactionId = await createPaddleOneTimeTransaction(paddle, paddleLessonItem(lesson, new URL(request.url).origin), {
      ...(userId ? { spanishcue_user_id: userId } : {}),
      spanishcue_checkout_offer: LESSON_SALE_OFFER,
      spanishcue_lesson_id: String(lesson.id),
    }, attribution);
    return Response.json({ transactionId, clientToken: paddle.clientToken }, { headers: noStore });
  } catch {
    return Response.json({ error: "No pudimos iniciar el pago con tarjeta." }, { status: 502, headers: noStore });
  }
}
