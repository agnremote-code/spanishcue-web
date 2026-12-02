import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { build } from "esbuild";

const source = (path) => readFile(path, "utf8");

test("the home conversion sequence and Founder Price pill use real state", async () => {
  const [library, sections] = await Promise.all([
    source("app/Library.tsx"),
    source("app/marketing/MarketingSections.tsx"),
  ]);
  for (const item of ["HowItWorks", "BenefitSection", "SocialProof", "Pricing", "FAQ", "CTASection"])
    assert.match(library, new RegExp(`<${item}`));
  assert.ok(library.indexOf("<BenefitSection") < library.indexOf("<SocialProof"));
  assert.ok(library.indexOf("<SocialProof") < library.indexOf("<Pricing"));
  assert.ok(library.indexOf("<Pricing") < library.indexOf("<FAQ"));
  assert.match(sections, /entry\.isIntersecting/);
  assert.match(sections, /sessionStorage\.setItem\("spanishcue\.founder-pill\.hidden"/);
  assert.match(sections, /checkoutLive/);
  assert.doesNotMatch(sections, /Math\.random|setInterval/);
});

test("optional tracking is consent-gated and withdrawal clears stored data", async () => {
  const [analytics, consent, banner] = await Promise.all([
    source("app/marketing/analytics.ts"),
    source("app/privacy/consent.ts"),
    source("app/privacy/CookieConsent.tsx"),
  ]);
  assert.match(analytics, /consentFor\("analytics"\)/);
  assert.match(analytics, /consentFor\("marketing"\)/);
  assert.match(consent, /removeItem\("spanishcue\.marketing\.events\.v1"\)/);
  assert.match(consent, /removeItem\("spanishcue\.marketing\.attribution\.v1"\)/);
  assert.match(banner, /Aceptar|Accept/);
  assert.match(banner, /Rechazar|Reject/);
  assert.match(banner, /Configurar|Configure/);
  assert.match(banner, /checked disabled/);
  assert.doesNotMatch(banner, /checked=\{true\}/);
});

test("GA4 is optional, direct and uses Consent Mode v2 before any measurement", async () => {
  const [analytics, consent, tag, layout, env] = await Promise.all([
    source("app/marketing/analytics.ts"),
    source("app/privacy/consent.ts"),
    source("app/marketing/GoogleAnalytics.tsx"),
    source("app/layout.tsx"),
    source(".env.example"),
  ]);
  assert.match(tag,/NEXT_PUBLIC_GA4_MEASUREMENT_ID/);
  assert.match(consent,/gtag\("consent", "default"/);
  assert.match(consent,/ad_user_data.*denied/);
  assert.match(consent,/ad_personalization.*denied/);
  assert.match(consent,/analytics_storage.*denied/);
  assert.match(consent,/gtag\("consent", "update"/);
  assert.match(tag,/gtag\/js\?id=/);
  assert.doesNotMatch(tag,/googletagmanager\.com\/gtm\.js|GTM-/);
  assert.doesNotMatch(tag,/ga-disable-/);
  assert.match(tag,/"page_view"/);
  const scriptInjection = tag.search(/document\.head\.append(?:Child)?\(script\)/);
  assert.ok(scriptInjection >= 0);
  assert.ok(tag.indexOf('window.gtag?.("config", measurementId') < scriptInjection);
  assert.match(layout,/GoogleAnalytics/);
  assert.match(analytics,/window\.location\.pathname/);
  assert.doesNotMatch(analytics,/page_path: `\$\{window\.location\.pathname\}\$\{window\.location\.search\}`/);
  assert.match(analytics,/allowedPropertyKeys/);
  assert.match(consent,/updateGoogleConsent/);
  assert.match(env,/NEXT_PUBLIC_GA4_MEASUREMENT_ID=/);
  assert.match(env,/NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID=/);
  assert.match(env,/NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL=/);
  assert.match(env,/ANALYTICS_CONVERSIONS_ENABLED=false/);
});

test("legal pages stay unpublished until real operator and refund data exist", async () => {
  const result = await build({
    stdin: { contents: 'export * from "./app/legal/operator";', resolveDir: process.cwd() },
    bundle: true, write: false, format: "esm", platform: "node",
  });
  const legal = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);
  assert.equal(legal.legalOperator({}), null);
  const complete = Object.fromEntries([
    "LEGAL_NAME", "LEGAL_ENTITY_TYPE", "LEGAL_ADDRESS", "LEGAL_COUNTRY", "LEGAL_TAX_ID",
    "LEGAL_REGISTRATION", "LEGAL_SUPPORT_EMAIL", "LEGAL_PRIVACY_EMAIL", "LEGAL_GOVERNING_LAW",
    "LEGAL_COURTS", "LEGAL_EFFECTIVE_DATE", "LEGAL_REFUND_POLICY_ES", "LEGAL_REFUND_POLICY_EN",
    "LEGAL_WITHDRAWAL_POLICY_ES", "LEGAL_WITHDRAWAL_POLICY_EN",
  ].map((key) => [key, `real-${key}`]));
  assert.ok(legal.legalOperator(complete));
  const compact = legal.legalOperator({
    CHESPANISH_OWNER_EMAIL: "owner@example.test",
    LEGAL_OPERATOR_JSON: JSON.stringify({ legalName: "Real Name", address: "Real address" }),
  });
  assert.equal(compact?.legalName, "Real Name");
  assert.equal(compact?.address, "Real address");
  assert.equal(compact?.entityType, "Particular");
  assert.equal(compact?.country, "Argentina");
  assert.equal(compact?.supportEmail, "owner@example.test");
  assert.equal(compact?.privacyEmail, "owner@example.test");
  assert.equal(compact?.taxId, "");
  assert.equal(compact?.registration, "");
  // The production record (street only, no tax ID) is completed with the owner's published data.
  const production = legal.legalOperator({ CHESPANISH_OWNER_EMAIL: "owner@example.test", LEGAL_OPERATOR_JSON: JSON.stringify({ legalName: "Real Name", address: "Avenida Belgrano 1646" }) });
  assert.match(production?.address || "", /C1093 Ciudad Autónoma de Buenos Aires/);
  assert.match(production?.taxId || "", /^CUIT \d{2}-\d{8}-\d$/);
  assert.match(compact?.refundPolicyEs || "", /cancelar/i);
  assert.equal(legal.legalOperator({ LEGAL_OPERATOR_JSON: "{bad-json" }), null);
  assert.equal(legal.legalOperator({
    CHESPANISH_OWNER_EMAIL: "owner@example.test",
    LEGAL_OPERATOR_JSON: JSON.stringify({ legalName: "Real Name", address: "Real address", entityType: "Corporation" }),
  }), null);
  const document = await source("app/legal/LegalDocument.tsx");
  assert.doesNotMatch(document, /\[YOUR|YOUR COMPANY|PLACEHOLDER/i);
  assert.match(document, /Nothing limits mandatory consumer rights/);
});

test("subscription management supports pause, resume and cancellation while preserving paid-through access", async () => {
  const [route, billing, account, paypal, paddle] = await Promise.all([
    source("app/api/billing/subscription/route.ts"),
    source("db/billing.ts"),
    source("app/cuenta/SubscriptionManager.tsx"),
    source("app/paypal-server.ts"),
    source("app/paddle-server.ts"),
  ]);
  assert.match(route, /suspendPaypalSubscription/);
  assert.match(route, /activatePaypalSubscription/);
  assert.match(route, /cancelPaypalSubscription/);
  assert.match(route, /action === "pause"/);
  assert.match(route, /action === "resume"/);
  assert.match(route, /cancellationReference/);
  assert.match(route, /pausePaddleSubscription/);
  assert.match(route, /resumePaddleSubscription/);
  assert.match(route, /cancelPaddleSubscription/);
  assert.match(paypal, /\/suspend/);
  assert.match(paypal, /\/activate/);
  assert.match(paddle, /\/pause/);
  assert.match(paddle, /\/resume/);
  assert.match(paddle, /\/cancel/);
  assert.match(billing, /paidThrough && paidThrough > stamp/);
  assert.match(billing, /expires_at = \?/);
  assert.match(account, /Pausar suscripción|Pause subscription/);
  assert.match(account, /Reanudar suscripción|Resume subscription/);
  assert.match(account, /Sí, cancelar|Yes, cancel/);
  assert.match(account, /No habrá nuevas renovaciones|There will be no further renewals/);
});

test("paywall puts dual-provider purchase actions directly below the price", async () => {
  const [page, button, founder, paddleCheckout, paddleWebhook, env] = await Promise.all([
    source("app/acceso/page.tsx"),
    source("app/acceso/CheckoutButton.tsx"),
    source("app/api/billing/founder-status/route.ts"),
    source("app/api/billing/paddle/checkout/route.ts"),
    source("app/api/billing/paddle/webhook/route.ts"),
    source(".env.example"),
  ]);
  const price = page.indexOf('className="founder-price-copy"');
  const checkout = page.indexOf("<CheckoutButton", price);
  const facts = page.indexOf('className="paywall-billing-facts"', price);
  assert.ok(price >= 0 && checkout > price && facts > checkout);
  assert.match(button, /Pagar con tarjeta · \$\{PRICE_LABELS\.es\.monthly\}/);
  assert.match(button, /Pagar con PayPal/);
  assert.match(button, /cdn\.paddle\.com\/paddle\/v2\/paddle\.js/);
  assert.match(button, /checkout\.completed/);
  assert.match(button, /\/api\/billing\/paddle\/confirm/);
  assert.match(founder, /paddleCheckoutAvailable/);
  assert.match(paddleCheckout, /createPaddleCheckoutTransaction/);
  assert.match(paddleWebhook, /verifyPaddleWebhook/);
  for (const key of ["PADDLE_API_KEY","PADDLE_CLIENT_TOKEN","PADDLE_PRICE_ID","PADDLE_WEBHOOK_SECRET"]) {
    assert.match(env, new RegExp(`${key}=`));
  }
});
