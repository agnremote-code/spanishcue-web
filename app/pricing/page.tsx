import { annualCentsAt, annualLabels, CENTRO_ANNUAL_CENTS, CENTRO_STUDENTS, CENTRO_TEACHERS, FOUNDER_LIMIT, FOUNDER_PRICE_CLOSES_AT_MS, FREE_PLAN_3D_WORLDS, FREE_PLAN_CLASSES, MONTHLY_CENTS, PRICE_LABELS, SITE_CLASS_COUNT, usd } from "../site-facts";
import type { Metadata } from "next";
import Link from "next/link";
import { PACKS_PATH, packPriceLabel } from "../lesson-packs";
import { headers } from "next/headers";
import CheckoutButton from "../acceso/CheckoutButton";
import { emailFromHeaders, fullAccessFromHeaders, signedInFromHeaders } from "../access-policy";
import LanguageSwitcher from "../i18n/LanguageSwitcher";
import { localeFromHeaders } from "../i18n/messages";
import { MarketingLink } from "../marketing/MarketingSections";
import { SpanishCueBrand } from "../SpanishCueBrand";
import "./style.css";
import { env } from "cloudflare:workers";
import { legalOperator } from "../legal/operator";
import { billingConfig, paypalReady } from "../billing-config";
import { paddleConfig, paddleReady } from "../paddle-config";
import FounderAccessForm from "../acceso/FounderAccessForm";
import { socialPreviewImage, socialPreviewUrl } from "../social-preview";
import ArsPrice from "../marketing/ArsPrice";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const locale = localeFromHeaders(await headers());
  const es = locale === "es";
  const canonical = "https://spanishcue.com/pricing";
  const title = es ? "Precios: Gratis y PRO | SPANISHCUE" : "Pricing: Free and PRO | SPANISHCUE";
  const config = billingConfig(env);
  const checkoutLive = config.paypalEnv === "live" && config.publicCheckoutEnabled && paypalReady(config) && Boolean(legalOperator(env));
  const description = checkoutLive
    ? es
      ? `Compara SPANISHCUE Gratis y PRO. Prueba gratis ${PRICE_LABELS.es.free} o accede a las ${SITE_CLASS_COUNT} clases por ${PRICE_LABELS.es.annualLong} o ${PRICE_LABELS.es.monthlyLong}.`
      : `Compare SPANISHCUE Free and PRO. Try ${PRICE_LABELS.en.free} free, or unlock all ${SITE_CLASS_COUNT} lessons for ${PRICE_LABELS.en.annualLong} or ${PRICE_LABELS.en.monthlyLong}.`
    : es
      ? `Compara SPANISHCUE Gratis y el próximo plan PRO. Prueba gratis ${PRICE_LABELS.es.free} y reserva el precio fundador previsto de ${PRICE_LABELS.es.monthlyLong}.`
      : `Compare SPANISHCUE Free with the upcoming PRO plan. Try ${PRICE_LABELS.en.free} free and reserve the planned Founder Price of ${PRICE_LABELS.en.monthlyLong}.`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, images: [socialPreviewImage] },
    twitter: { card: "summary_large_image", title, description, images: [socialPreviewUrl] },
    robots: { index: true, follow: true },
  };
}

export default async function PricingPage() {
  const requestHeaders = await headers();
  const locale = localeFromHeaders(requestHeaders);
  const signedIn = signedInFromHeaders(requestHeaders);
  const fullAccess = fullAccessFromHeaders(requestHeaders);
  const es = locale === "es";
  const config = billingConfig(env);
  const checkoutLive = config.paypalEnv === "live" && config.publicCheckoutEnabled && paypalReady(config) && Boolean(legalOperator(env));
  const cardCheckoutLive = checkoutLive && paddleReady(paddleConfig(env));
  const priceLabel = checkoutLive && !cardCheckoutLive ? usd(Math.round(config.founderOffer.priceUsd * 100), es ? "es" : "en") : usd(MONTHLY_CENTS, es ? "es" : "en");
  const accountEmail = emailFromHeaders(requestHeaders) || "";
  // The annual the checkout charges now: US$99 for new buyers once the founder price closes (Ale, 2026-12-03).
  const annualCents = annualCentsAt();
  const annual = annualLabels(annualCents, es ? "es" : "en");
  // Two free doors, one per kind of class: the full Clase inicial (grammar) and the free centre of Noche abierta (3D conversation).
  const grammarCta = { href: "/gramatica/clase-inicial", labelKey: "nav.viewLesson" as const, event: "cta_click" as const, intent: "view_lesson" as const };
  const conversationCta = { href: "/demo/noche-abierta", labelKey: "nav.viewLesson" as const, event: "cta_click" as const, intent: "view_lesson" as const };

  return <main className="pricing-page" id="main-content">
    <a className="skip-link" href="#pricing-title">{es ? "Saltar al contenido" : "Skip to content"}</a>
    <header className="pricing-nav"><Link href="/" aria-label="SPANISHCUE"><SpanishCueBrand variant="compact" tone="light" /></Link><nav aria-label={es ? "Navegación principal" : "Main navigation"}><Link href="/">← {es ? "Biblioteca" : "Library"}</Link><LanguageSwitcher className="page-language" /></nav></header>
    <section className="pricing-intro" aria-labelledby="pricing-title">
      <span>{es ? "PRECIOS SIMPLES" : "SIMPLE PRICING"}</span>
      <h1 id="pricing-title">{checkoutLive ? (es ? "Empieza gratis. Desbloquea todo cuando lo necesites." : "Start free. Unlock everything when you need it.") : (es ? "Empieza gratis. PRO abre próximamente." : "Start free. PRO is launching soon.")}</h1>
      <p>{checkoutLive ? (es ? "Prueba clases completas sin tarjeta. PRO abre la biblioteca entera sin límites de acceso." : "Try complete lessons with no card. PRO opens the entire library with unlimited access.") : (es ? `Prueba gratis ${PRICE_LABELS.es.free}. Puedes reservar el precio previsto de PRO, pero hoy no se realizan cobros.` : `Try ${PRICE_LABELS.en.free} free. You can reserve the planned PRO price, but no charges are taken today.`)}</p>
      <div><b>{SITE_CLASS_COUNT}</b> {es ? "clases reales" : "real lessons"}<i /> <b>A1–C2</b><i /> <b>5</b> {es ? "rutas" : "paths"}</div>
    </section>

    {es && !fullAccess && <p className="pricing-pass-link"><Link href="/pase">¿Solo quieres probar? $1 por 24 horas.</Link></p>}
    <section className="pricing-grid" aria-label={es ? "Comparación de planes" : "Plan comparison"}>
      <article className="pricing-free">
        <div className="pricing-card-label">FREE</div>
        <h2>{es ? "Cuenta gratuita" : "Free account"}</h2>
        <div className="pricing-amount"><b>US$0</b></div>
        <p>{es ? "Para conocer el producto con clases verdaderas, no una demo vacía." : "Experience the product through real lessons, not an empty demo."}</p>
        <ul><li>✓ {es ? `${FREE_PLAN_CLASSES} clases completas gratis` : `${FREE_PLAN_CLASSES} complete free lessons`}</li><li>✓ {es ? `${FREE_PLAN_3D_WORLDS} mundo 3D de conversación` : `${FREE_PLAN_3D_WORLDS} 3D conversation world`}</li><li>✓ {es ? "Sin tarjeta" : "No card required"}</li><li>✓ {es ? "Cuenta docente personal" : "Personal teacher account"}</li></ul>
        <div className="pricing-free-doors">
          <MarketingLink cta={grammarCta} placement="pricing_free_grammar">{es ? "Probar una clase de gramática" : "Try a grammar lesson"} →</MarketingLink>
          <MarketingLink cta={conversationCta} placement="pricing_free_conversation">{es ? "Probar una clase de conversación 3D" : "Try a 3D conversation lesson"} →</MarketingLink>
        </div>
        <Link className="pricing-student-demo" href="/demo/mis-alumnos">{es ? "Probar demo de Mis alumnos" : "Try the My students demo"} →</Link>
      </article>

      <article className="pricing-pro">
        <div className="pricing-card-label">{Date.now() >= FOUNDER_PRICE_CLOSES_AT_MS && checkoutLive ? "PRO" : <>FOUNDING TEACHERS · {checkoutLive ? (es ? `PRIMEROS ${FOUNDER_LIMIT.toLocaleString("es-AR")}` : `FIRST ${FOUNDER_LIMIT.toLocaleString("en-US")}`) : (es ? "LANZAMIENTO PRÓXIMO" : "LAUNCHING SOON")}</>}</div>
        <h2>SPANISHCUE PRO</h2>
        {/* The annual first and by default, anchored per lesson; the 3-month and monthly plans follow (Ale, 2026-12-03). */}
        {cardCheckoutLive ? <>
          <div className="pricing-amount"><b>{usd(annualCents, es ? "es" : "en")}</b><span>{es ? "/ año" : "/ year"}</span></div>
          <p className="pricing-annual"><b>{annual.perClass}</b> <span className="sc-hero-save">{annual.save}</span></p>
          <ArsPrice usd={annualCents / 100} />
          <p className="pricing-other-plans">{es ? `O ${PRICE_LABELS.es.quarterlyLong}, o ${PRICE_LABELS.es.monthlyLong}.` : `Or ${PRICE_LABELS.en.quarterlyLong}, or ${PRICE_LABELS.en.monthlyLong}.`}</p>
        </> : <>
          <div className="pricing-amount"><b>{priceLabel}</b><span>{es ? "/ mes" : "/ month"}</span></div>
          <ArsPrice usd={MONTHLY_CENTS / 100} />
        </>}
        <p>{cardCheckoutLive ? (es ? "Cada plan se renueva automáticamente al final de su período hasta que canceles. Mantienes el precio mientras la misma suscripción continúe activa." : "Each plan renews automatically at the end of its period until you cancel. Keep the price while the same subscription remains active.") : checkoutLive ? (es ? `${priceLabel} por mes, con renovación automática hasta que canceles. Mantienes el precio mientras la misma suscripción continúe activa.` : `${priceLabel} per month, renewing automatically until cancelled. Keep the price while the same subscription remains active.`) : (es ? `Precio fundador previsto: ${priceLabel} por mes. El checkout todavía no está activo; reservar no inicia una suscripción ni un cobro.` : `Planned Founder Price: ${priceLabel} per month. Checkout is not active yet; reserving starts neither a subscription nor a charge.`)}</p>
        <ul><li>✓ {es ? "Toda la biblioteca" : "The complete library"}</li><li>✓ {es ? "Acceso ilimitado" : "Unlimited access"}</li><li>✓ {es ? "Gramática, conversación y escucha" : "Grammar, conversation and listening"}</li><li>✓ {es ? "Fonética y vocabulario" : "Pronunciation and vocabulary"}</li><li>✓ {es ? "Nuevas clases dentro de la plataforma" : "New lessons added to the platform"}</li></ul>
        {fullAccess ? <Link className="pricing-open-library" href="/">{es ? "Abrir mi biblioteca" : "Open my library"} →</Link> : checkoutLive ? <CheckoutButton signedIn={signedIn} returnTo="/" /> : <FounderAccessForm defaultEmail={accountEmail} priceLabel={`${priceLabel}/${es ? "mes" : "month"}`} returnTo="/" />}
        {checkoutLive && !fullAccess && <p id="invitacion" className="pricing-invite">{es ? "Te invitó un colega: pagas tu primer mes y el segundo es gratis (suscripción mensual con tarjeta)." : "A colleague invited you: pay your first month and the second one is free (monthly card subscription)."}</p>}
        {checkoutLive && !fullAccess && <p className="pricing-guarantee"><b>{es ? "Garantía de 30 días." : "30-day guarantee."}</b> {es ? "Si SPANISHCUE PRO no te sirve, te devolvemos tu primer pago." : "If SPANISHCUE PRO isn’t right for you, we refund your first payment."} <Link href="/refunds">{es ? "Cómo funciona" : "How it works"}</Link></p>}
        <nav className="pricing-legal-links" aria-label={es ? "Información legal y de privacidad" : "Legal and privacy information"}><Link href="/terms">{es ? "Términos" : "Terms"}</Link><Link href="/privacy">{es ? "Privacidad" : "Privacy"}</Link><Link href="/contact">{es ? "Contacto" : "Contact"}</Link><Link href="/subscription-terms">{es ? "Estado de suscripción" : "Subscription status"}</Link></nav>
      </article>

      {/* Plan Centro on the right, larger and dearer: the decoy (owner, 2026-12-01). Spanish only until Ale approves its English. */}
      {es && <article className="pricing-centro">
        <div className="pricing-card-label">CENTRO · EQUIPOS</div>
        <h2>Plan Centro</h2>
        <div className="pricing-amount"><b>{usd(CENTRO_ANNUAL_CENTS, "es")}</b><span>/ año</span></div>
        <p>{`PRO para todo un centro: hasta ${CENTRO_TEACHERS} docentes y ${CENTRO_STUDENTS} alumnos.`}</p>
        <ul><li>✓ {`Hasta ${CENTRO_TEACHERS} docentes, cada uno con su cuenta`}</li><li>✓ {`Licencia para ${CENTRO_STUDENTS} alumnos`}</li><li>✓ Toda la biblioteca PRO para cada docente</li></ul>
        <Link className="pricing-centro-cta" href="/contact">Escribirnos por el plan Centro →</Link>
      </article>}
    </section>
    {/* «El pack de su nivel» (Ale, 2026-12-03): one payment for every PRO grammar class of one level. Spanish only until Ale approves its English. */}
    {es && <p className="pricing-packs"><Link href={PACKS_PATH} data-pack-offer="pricing">{`¿Solo necesitas la gramática de un nivel? El pack de gramática por nivel trae todas sus clases PRO por ${packPriceLabel()}, en un solo pago. Ver packs →`}</Link></p>}

    <section className="pricing-explainer" aria-labelledby="pricing-explainer-title"><span>{es ? "SIN COMPLICACIONES" : "NO COMPLEXITY"}</span><h2 id="pricing-explainer-title">{es ? "Una cuenta gratis. Un plan PRO." : "One free account. One PRO plan."}</h2><div><article><b>01</b><h3>{es ? "Prueba" : "Try"}</h3><p>{es ? "Abre clases completas de cada categoría." : "Open complete lessons from every category."}</p></article><article><b>02</b><h3>{es ? "Decide" : "Decide"}</h3><p>{es ? "Comprueba si encaja con tu manera de enseñar." : "See whether it fits the way you teach."}</p></article><article><b>03</b><h3>{checkoutLive ? (es ? "Desbloquea" : "Unlock") : (es ? "Reserva" : "Reserve")}</h3><p>{checkoutLive ? (es ? "Pasa a PRO solo cuando quieras toda la biblioteca." : "Move to PRO only when you want the full library.") : (es ? "Guarda tu lugar sin pago y recibe aviso antes del lanzamiento." : "Save your place with no payment and get notice before launch.")}</p></article></div></section>

    <section className="pricing-faq" aria-labelledby="pricing-faq-title"><span>FAQ</span><h2 id="pricing-faq-title">{es ? "Antes de elegir." : "Before you choose."}</h2><div><details><summary>{es ? "¿Necesito tarjeta para probar?" : "Do I need a card to try it?"}</summary><p>{es ? "No. La cuenta gratuita y las tres clases incluidas no piden tarjeta." : "No. The free account and its ten included lessons do not require a card."}</p></details><details><summary>{es ? "¿Qué significa acceso ilimitado?" : "What does unlimited access mean?"}</summary><p>{es ? "Cuando PRO esté disponible, permitirá abrir cualquier clase mientras la suscripción siga activa." : "When PRO becomes available, it will let you open any lesson while the subscription stays active."}</p></details><details><summary>{es ? "¿Puedo pagar ahora?" : "Can I pay now?"}</summary><p>{checkoutLive
  ? cardCheckoutLive
    ? (es ? `Sí. Con tarjeta pagas ${annual.annual} (${annual.save.toLowerCase()}), ${PRICE_LABELS.es.quarterly} o ${PRICE_LABELS.es.monthly}. PayPal muestra su precio antes de confirmar. Tu primer pago tiene garantía de 30 días.` : `Yes. By card you pay ${annual.annual} (${annual.save.toLowerCase()}), ${PRICE_LABELS.en.quarterly} or ${PRICE_LABELS.en.monthly}. PayPal shows its price before confirmation. Your first payment has a 30-day guarantee.`)
    : (es ? `Sí. Puedes suscribirte mediante PayPal por ${priceLabel}/mes; el importe final se muestra antes de confirmar.` : `Yes. You can subscribe via PayPal for ${priceLabel}/month; the final amount is shown before confirmation.`)
  : (es ? "No todavía. El checkout público está desactivado; reservar no produce ningún cobro." : "Not yet. Public checkout is disabled; reserving does not create a charge.")}</p></details>{checkoutLive && <details><summary>{es ? "¿Y si no me sirve?" : "What if it isn’t right for me?"}</summary><p>{es ? "Tienes 30 días desde tu primer pago: escribe a soporte desde el email de tu cuenta y te devolvemos ese pago completo." : "You have 30 days from your first payment: email support from your account email and we refund that payment in full."}</p></details>}<details><summary>{es ? "¿Cómo funcionará la cancelación?" : "How will cancellation work?"}</summary><p>{checkoutLive ? (es ? "Puedes cancelar online desde Mi cuenta; los términos de renovación se muestran antes del pago." : "You can cancel online in My account; renewal terms are shown before payment.") : (es ? "La integración permite cancelar online desde Mi cuenta cuando las suscripciones estén disponibles." : "Once subscriptions are available, you can cancel online in My account.")}</p></details></div></section>
    <footer className="pricing-footer"><SpanishCueBrand variant="compact" tone="light" /><nav aria-label={es ? "Legal" : "Legal"}><Link href="/privacy">{es ? "Privacidad" : "Privacy"}</Link><Link href="/terms">{es ? "Términos" : "Terms"}</Link><Link href="/contact">{es ? "Contacto" : "Contact"}</Link></nav><p>{es ? "Clases visuales listas para enseñar." : "Visual lessons ready to teach."}</p></footer>
  </main>;
}
