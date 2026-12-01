import { env } from "cloudflare:workers";
import { accountIdFromHeaders, emailFromHeaders } from "../../../../access-policy";
import { PAYPAL_ALLOWED_CENTS, billingConfig } from "../../../../billing-config";
import { getPaddleTransaction, validatePaddleClaimTransaction } from "../../../../paddle-server";
import { paddleConfig } from "../../../../paddle-config";
import { DAY_PASS_CENTS, guestPaddleFirstCharge } from "../../../../promo-config";
import { isPaddleDayPassCheckout, validPaddleDayPassTransaction } from "../../../../day-pass";
import { authorizePurchaseClaim } from "../../../../purchase-claim-cookie";
import { processReferrals } from "../../../../referrals-server";
import { bindPurchaseToUser } from "../../../../../db/purchase-binding";
import { purchaseClaimByVerifiedEmail, type PurchaseProvider } from "../../../../../db/purchase-claims";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return Response.json({ error: "Origen no válido." }, { status: 403 });
  const userId = accountIdFromHeaders(request.headers);
  const email = emailFromHeaders(request.headers);
  if (!userId || !email) return Response.json({ error: "Ingresa a tu cuenta para activar PRO." }, { status: 401 });
  let provider: PurchaseProvider;
  try {
    const raw = await request.text();
    if (raw.length > 200) throw new Error("invalid");
    const parsed = JSON.parse(raw) as { provider?: unknown };
    if (parsed.provider !== "paypal" && parsed.provider !== "paddle") throw new Error("invalid");
    provider = parsed.provider;
  } catch { return Response.json({ error: "Solicitud no válida." }, { status: 400 }); }
  const config = billingConfig(env);
  // Same browser: the claim cookie. Another device (the emailed sign-in link): the paid claim whose
  // provider-confirmed buyer email is this account's verified email.
  const cookieClaim = await authorizePurchaseClaim(env.DB, request.headers.get("cookie"), provider)
    ?? await purchaseClaimByVerifiedEmail(env.DB, provider, config.paypalEnv, email, userId);
  if (!cookieClaim || cookieClaim.provider !== provider) return Response.json({ error: "No encontramos esta compra en el navegador." }, { status: 404 });
  if (cookieClaim.environment !== config.paypalEnv || cookieClaim.offerCode !== config.founderOffer.code ||
      !(provider === "paddle" ? guestPaddleFirstCharge(cookieClaim.amountCents) : (PAYPAL_ALLOWED_CENTS as readonly number[]).includes(cookieClaim.amountCents ?? 0)) || cookieClaim.currency !== "USD") {
    return Response.json({ error: "La compra no coincide con la oferta." }, { status: 409 });
  }
  if (cookieClaim.normalizedEmail !== email.trim().toLowerCase()) {
    return Response.json({ error: "Ingresa con el mismo email confirmado por el proveedor de pago." }, { status: 409 });
  }
  try {
    const paddle = { ...paddleConfig(env), legacyMonthly: cookieClaim.amountCents === 1500 && !!cookieClaim.paidAt };
    let priceId = paddle.priceId;
    if (provider === "paddle") {
      const transaction = await getPaddleTransaction(paddle, cookieClaim.providerPaymentId || "");
      const valid = isPaddleDayPassCheckout(transaction)
        ? validPaddleDayPassTransaction(transaction, paddle, cookieClaim.claimId, "spanishcue_claim_id")
        : validatePaddleClaimTransaction(transaction, paddle, cookieClaim.claimId, cookieClaim.offerCode);
      if (!valid) throw new Error("paddle_claim_mismatch");
      priceId = String(transaction.items![0].price!.id);
    }
    const result = await bindPurchaseToUser(env.DB, cookieClaim.claimId, userId, email, config, priceId);
    if (!result) return Response.json({ error: "Estamos esperando la confirmación del pago." }, { status: 409 });
    if (provider === "paddle" && cookieClaim.amountCents !== DAY_PASS_CENTS) await processReferrals(env.DB, paddle, { userId, subscriptionId: result.subscriptionId });
    return Response.json({ accessConfirmed: true, ...result },
      { headers: { "cache-control": "private, no-store" } });
  } catch {
    // The claim stays bound to this user in 'claiming', so the same account can safely retry.
    return Response.json({ error: "No pudimos activar PRO todavía. Vuelve a intentarlo en unos segundos." }, { status: 503 });
  }
}
