import { annualCentsAt, annualLabels, CENTRO_ANNUAL_CENTS, DAY_PASS_CENTS, DAY_PASS_HOURS, dollars, CENTRO_STUDENTS, CENTRO_TEACHERS, LEVEL_PACK_CENTS, FREE_PLAN_3D_WORLDS, FREE_PLAN_CLASSES, FREE_PLAN_HOMEWORK_STUDENTS, FREE_TRIAL_DAYS, MONTHLY_CENTS, PRICE_LABELS, SITE_CLASS_COUNT, usd } from "../site-facts";
import { homeworkPaths } from "../deberes/copy";
import type { Metadata } from "next";
import Link from "next/link";
import { PACKS_PATH, packPriceLabel } from "../lesson-packs";
import { headers } from "next/headers";
import { referralCodeFromCookie } from "../referrals-server";
import { REFERRAL_HALF_CENTS } from "../promo-config";
import CheckoutButton from "../acceso/CheckoutButton";
import { emailFromHeaders, signedInFromHeaders } from "../access-policy";
import TrialOfferBlock from "../prueba/TrialOfferBlock";
import { trialOffer } from "../prueba/state";
import LanguageSwitcher from "../i18n/LanguageSwitcher";
import { localeFromHeaders } from "../i18n/messages";
import { MarketingLink } from "../marketing/MarketingSections";
import { SpanishCueBrand } from "../SpanishCueBrand";
import "./style.css";
import { BAUTI_WHATSAPP } from "../bauti/copy";
import { env } from "cloudflare:workers";
import { legalOperator } from "../legal/operator";
import { billingConfig, paypalReady } from "../billing-config";
import { paddleConfig, paddleReady } from "../paddle-config";
import FounderAccessForm from "../acceso/FounderAccessForm";
import { socialPreviewImage, socialPreviewUrl } from "../social-preview";
import ArsPrice from "../marketing/ArsPrice";
import { serializeJsonLd } from "../growth/schema";

export const dynamic = "force-dynamic";

/** Product + Offer structured data for the prices the checkout charges right now (server clock), so search
 * engines and AI assistants quote SpanishCue PRO with the live monthly and annual amounts. Only emitted while
 * card checkout is live; amounts come from site-facts, never typed by hand. No ratings are declared. */
function pricingJsonLd(annualCents: number) {
  const url = "https://spanishcue.com/pricing";
  const returnPolicy = {
    "@type": "MerchantReturnPolicy",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 30,
    refundType: "https://schema.org/FullRefund",
    returnFees: "https://schema.org/FreeReturn",
  };
  const price = (cents: number) => (cents / 100).toFixed(2);
  const offer = (name: string, cents: number, unit: string, duration: string) => ({
    "@type": "Offer",
    name,
    price: price(cents),
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url,
    hasMerchantReturnPolicy: returnPolicy,
    priceSpecification: { "@type": "UnitPriceSpecification", price: price(cents), priceCurrency: "USD", unitText: unit, billingDuration: duration },
  });
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: "SpanishCue PRO",
    brand: { "@type": "Brand", name: "SpanishCue" },
    url,
    image: socialPreviewUrl,
    description: `Acceso completo a las ${SITE_CLASS_COUNT} clases de español interactivas de SpanishCue, de A1 a C2, para profesores de español: gramática, conversación, escucha, mundos 3D y clases nuevas cada semana.`,
    offers: [offer("SpanishCue PRO anual", annualCents, "año", "P1Y"), offer("SpanishCue PRO mensual", MONTHLY_CENTS, "mes", "P1M")],
  };
}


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
  // «7 días gratis sin tarjeta» (owner, 2026-12-22; app/prueba/trial.ts): the trial is offered above the plans to
  // whoever can still take it. Only paid or owner access hides the checkouts: a teacher in the trial can buy today.
  const trial = await trialOffer(requestHeaders);
  const fullAccess = trial.state === "paid";
  const trialRunning = trial.state === "active";
  const es = locale === "es";
  const config = billingConfig(env);
  const checkoutLive = config.paypalEnv === "live" && config.publicCheckoutEnabled && paypalReady(config) && Boolean(legalOperator(env));
  const cardCheckoutLive = checkoutLive && paddleReady(paddleConfig(env));
  const priceLabel = checkoutLive && !cardCheckoutLive ? usd(Math.round(config.founderOffer.priceUsd * 100), es ? "es" : "en") : usd(MONTHLY_CENTS, es ? "es" : "en");
  const accountEmail = emailFromHeaders(requestHeaders) || "";
  // «Trae a un colega»: a visitor who came through a colleague's link sees the half-price first month (the checkout applies it).
  const invited = Boolean(referralCodeFromCookie(requestHeaders.get("cookie")));
  // The annual the checkout charges now: US$99 for new buyers once the founder price closes (Ale, 2026-12-03).
  const annualCents = annualCentsAt();
  const annual = annualLabels(annualCents, es ? "es" : "en");
  // Two free doors, one per kind of class: the full Clase inicial (grammar) and the free centre of Noche abierta (3D conversation).
  const grammarCta = { href: "/gramatica/clase-inicial", labelKey: "nav.viewLesson" as const, event: "cta_click" as const, intent: "view_lesson" as const };
  const proFeatures = es
    ? ["Toda la biblioteca, sin límites", "Deberes para alumnos sin límite, con su progreso", "Gramática, conversación y escucha", "Mundos 3D y clases clásicas", "Nuevas clases cada semana"]
    : ["The complete library, unlimited", "Homework for unlimited students, with progress", "Grammar, conversation and listening", "3D worlds and classic lessons", "New lessons every week"];
  const conversationCta = { href: "/demo/noche-abierta", labelKey: "nav.viewLesson" as const, event: "cta_click" as const, intent: "view_lesson" as const };

  return <main className="pricing-page" id="main-content">
    {cardCheckoutLive && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(pricingJsonLd(annualCents)) }} />}
    <a className="skip-link" href="#pricing-title">{es ? "Saltar al contenido" : "Skip to content"}</a>
    <header className="pricing-nav"><Link href="/" aria-label="SPANISHCUE"><SpanishCueBrand variant="compact" tone="light" /></Link><nav aria-label={es ? "Navegación principal" : "Main navigation"}><Link href="/">← {es ? "Biblioteca" : "Library"}</Link><LanguageSwitcher className="page-language" /></nav></header>
    <section className="pricing-intro" aria-labelledby="pricing-title">
      <span>{es ? "PRECIOS SIMPLES" : "SIMPLE PRICING"}</span>
      <h1 id="pricing-title">{checkoutLive ? (es ? "Empieza gratis. Desbloquea todo cuando lo necesites." : "Start free. Unlock everything when you need it.") : (es ? "Empieza gratis. PRO abre próximamente." : "Start free. PRO is launching soon.")}</h1>
      {/* Fórmula 60 días, día 1 (2026-12-10): the answer first. With card checkout live the lead states the real prices
          (annual first, from site-facts and the server clock) and what SpanishCue is: a tool to TEACH Spanish. */}
      <p>{cardCheckoutLive ? (es ? `SpanishCue es una biblioteca de ${SITE_CLASS_COUNT} clases interactivas listas para enseñar español. PRO cuesta ${usd(annualCents, "es")} al año (${usd(Math.round(annualCents / 12), "es")} al mes, ${annual.perClass}) o ${usd(MONTHLY_CENTS, "es")} al mes sin permanencia. La cuenta gratis trae ${FREE_PLAN_CLASSES} clases completas y ${FREE_PLAN_3D_WORLDS} mundo 3D, sin tarjeta.` : `SpanishCue is a library of ${SITE_CLASS_COUNT} interactive, ready-to-teach Spanish lessons. PRO costs ${usd(annualCents, "en")} a year (${usd(Math.round(annualCents / 12), "en")} a month, ${annual.perClass}) or ${usd(MONTHLY_CENTS, "en")} a month with no commitment. The free account includes ${FREE_PLAN_CLASSES} complete lessons and ${FREE_PLAN_3D_WORLDS} 3D world, no card.`) : checkoutLive ? (es ? "Prueba clases completas sin tarjeta. PRO abre la biblioteca entera sin límites de acceso." : "Try complete lessons with no card. PRO opens the entire library with unlimited access.") : (es ? `Prueba gratis ${PRICE_LABELS.es.free}. Puedes reservar el precio previsto de PRO, pero hoy no se realizan cobros.` : `Try ${PRICE_LABELS.en.free} free. You can reserve the planned PRO price, but no charges are taken today.`)}</p>
      {/* 2026-12-11 (fuga de precios): verifiable reassurance above the cards, before the decision, never invented counts. */}
      {cardCheckoutLive && <ul className="pricing-trust" aria-label={es ? "Garantías" : "Guarantees"}><li>✓ {es ? `${SITE_CLASS_COUNT} clases listas para enseñar` : `${SITE_CLASS_COUNT} ready-to-teach lessons`}</li><li>✓ {es ? "Garantía de 30 días" : "30-day guarantee"}</li><li>✓ {es ? "Sin permanencia: cancelas online" : "No lock-in: cancel online"}</li><li>✓ {es ? "Pago seguro con Paddle" : "Secure payment with Paddle"}</li></ul>}
    </section>

    {trial.state !== "paid" && <section className="pricing-trial" aria-label={es ? "Prueba gratis" : "Free trial"}>
      <TrialOfferBlock offer={trial} returnTo="/" locale={es ? "es" : "en"} placement="pricing_trial" plansHref="#planes" />
    </section>}

    {/* Three plans side by side, nothing else in the way: Free, Monthly, Annual (featured). One «Contratar» per paid plan
        opens the checkout in one click; PayPal is the quiet alternative (Ale, 2026-12-04). */}
    <section id="planes" className={`pricing-grid${cardCheckoutLive ? " pricing-grid-three" : ""}`} aria-label={es ? "Comparación de planes" : "Plan comparison"}>
      <article className="pricing-free">
        <div className="pricing-card-label">{es ? "GRATIS" : "FREE"}</div>
        <h2>{es ? "Cuenta gratuita" : "Free account"}</h2>
        <div className="pricing-amount"><b>US$0</b></div>
        <p className="pricing-sub">{es ? "Sin tarjeta. Para conocer el producto con clases verdaderas." : "No card. Get to know the product through real lessons."}</p>
        <ul><li>✓ {es ? `${FREE_PLAN_CLASSES} clases completas gratis` : `${FREE_PLAN_CLASSES} complete free lessons`}</li><li>✓ {es ? `${FREE_PLAN_3D_WORLDS} mundo 3D de conversación` : `${FREE_PLAN_3D_WORLDS} 3D conversation world`}</li><li>✓ {es ? "Cuenta docente personal" : "Personal teacher account"}</li><li>✓ {es ? `Deberes con progreso para ${FREE_PLAN_HOMEWORK_STUDENTS} alumnos` : `Homework with progress for ${FREE_PLAN_HOMEWORK_STUDENTS} students`}</li></ul>
        <MarketingLink cta={grammarCta} placement="pricing_free_grammar" className="pricing-free-cta">{es ? "Empezar gratis" : "Start free"}</MarketingLink>
        <p className="pricing-free-more"><MarketingLink cta={conversationCta} placement="pricing_free_conversation">{es ? "Clase 3D gratis" : "Free 3D lesson"}</MarketingLink> · <Link href="/demo/mis-alumnos">{es ? "Demo de Mis alumnos" : "My students demo"}</Link></p>
      </article>

      {cardCheckoutLive ? <>
        <article className="pricing-monthly">
          <div className="pricing-card-label">{es ? "MENSUAL" : "MONTHLY"}</div>
          <h2>{es ? "PRO mensual" : "PRO monthly"}</h2>
          <div className="pricing-amount"><b>{usd(MONTHLY_CENTS, es ? "es" : "en")}</b><span>{es ? "/ mes" : "/ month"}</span></div>
          <ArsPrice usd={MONTHLY_CENTS / 100} />
          <p className="pricing-sub">{es ? "Sin permanencia. Cancelas cuando quieras." : "No commitment. Cancel anytime."}</p>
          <ul>{proFeatures.map((item) => <li key={item}>✓ {item}</li>)}</ul>
          {fullAccess ? <Link className="pricing-open-library" href="/">{es ? "Abrir mi biblioteca" : "Open my library"} →</Link> : <CheckoutButton signedIn={signedIn} returnTo="/" variant="plan" plan="monthly" />}
          <p className="pricing-fine">{es ? "Se renueva cada mes. Precio final, impuestos incluidos." : "Renews every month. Final price, taxes included."}</p>
          {!fullAccess && <p id="invitacion" className={`pricing-invite${invited ? " is-invited" : ""}`}>{es ? `Te invitó un colega: tu primer mes cuesta ${usd(REFERRAL_HALF_CENTS, "es")}, la mitad. Después ${usd(MONTHLY_CENTS, "es")}/mes con tarjeta.` : `A colleague invited you: your first month costs ${usd(REFERRAL_HALF_CENTS, "en")}, half price. Then ${usd(MONTHLY_CENTS, "en")}/month by card.`}</p>}
        </article>

        <article className="pricing-pro" id="anual">
          <div className="pricing-card-label pricing-best">{es ? `MEJOR PRECIO · ${annual.saveUpper}` : `BEST VALUE · ${annual.saveUpper}`}</div>
          <h2>{es ? "PRO anual" : "PRO annual"}</h2>
          <div className="pricing-amount"><b>{usd(annualCents, es ? "es" : "en")}</b><span>{es ? "/ año" : "/ year"}</span></div>
          <ArsPrice usd={annualCents / 100} />
          <p className="pricing-sub"><b>{annual.perClass}</b> · {es ? `${usd(Math.round(annualCents / 12), "es")} al mes` : `${usd(Math.round(annualCents / 12), "en")} a month`}</p>
          <ul>{proFeatures.map((item) => <li key={item}>✓ {item}</li>)}</ul>
          {fullAccess ? <Link className="pricing-open-library" href="/">{es ? "Abrir mi biblioteca" : "Open my library"} →</Link> : <CheckoutButton signedIn={signedIn} returnTo="/" variant="plan" plan="annual" />}
          <p className="pricing-fine">{es ? "Un pago al año con tarjeta. Se renueva cada año. Precio final, impuestos incluidos." : "One card payment a year. Renews every year. Final price, taxes included."}</p>
        </article>
      </> : <article className="pricing-pro">
        <div className="pricing-card-label">{checkoutLive ? "PRO" : (es ? "FOUNDING TEACHERS · LANZAMIENTO PRÓXIMO" : "FOUNDING TEACHERS · LAUNCHING SOON")}</div>
        <h2>SPANISHCUE PRO</h2>
        <div className="pricing-amount"><b>{priceLabel}</b><span>{es ? "/ mes" : "/ month"}</span></div>
        <p className="pricing-sub">{checkoutLive ? (es ? `${priceLabel} por mes, con renovación automática hasta que canceles. Mantienes el precio mientras la misma suscripción continúe activa.` : `${priceLabel} per month, renewing automatically until cancelled. Keep the price while the same subscription remains active.`) : (es ? `Precio fundador previsto: ${priceLabel} por mes. El checkout todavía no está activo; reservar no inicia una suscripción ni un cobro.` : `Planned Founder Price: ${priceLabel} per month. Checkout is not active yet; reserving starts neither a subscription nor a charge.`)}</p>
        <ul>{proFeatures.map((item) => <li key={item}>✓ {item}</li>)}</ul>
        {fullAccess ? <Link className="pricing-open-library" href="/">{es ? "Abrir mi biblioteca" : "Open my library"} →</Link> : checkoutLive ? <CheckoutButton signedIn={signedIn} returnTo="/" variant="plan" plan="monthly" /> : <FounderAccessForm defaultEmail={accountEmail} priceLabel={`${priceLabel}/${es ? "mes" : "month"}`} returnTo="/" />}
      </article>}
    </section>

    {/* Fórmula 60 días, paso 3 (2026-12-10): the funnel loses most between seeing prices and opening the payment
        (GA4 28 d: 59 users saw prices, 1 opened a checkout). One measurable change: the US$1 day pass, until now a small
        link at the bottom, sits right under the plans with its own one-click checkout, for the teacher who is not ready
        to pay a year yet. Measured by checkout_start plan=daypass on /pricing and day_pass_purchase in /admin/embudo. */}
    {es && cardCheckoutLive && !fullAccess && !trialRunning && <section className="pricing-pass" id="pase" aria-labelledby="pricing-pass-title" data-placement="pricing_pass_card">
      <div>
        <h2 id="pricing-pass-title">¿Todavía no sabes si te sirve? Prueba todo PRO {DAY_PASS_HOURS} horas por {dollars(DAY_PASS_CENTS)}.</h2>
        <p>Las {SITE_CLASS_COUNT} clases completas y los mundos 3D durante {DAY_PASS_HOURS} horas. Pago único, no se renueva y no hace falta cuenta hasta después. Si te quedas con el anual, te descontamos el dólar.</p>
      </div>
      <CheckoutButton signedIn={signedIn} returnTo="/pase/gracias" only="daypass" inlineConsent label={`Activar mis ${DAY_PASS_HOURS} horas · ${dollars(DAY_PASS_CENTS)}`} />
    </section>}

    {checkoutLive && !fullAccess && <div className="pricing-terms">
      <p><b>{es ? "Garantía de 30 días." : "30-day guarantee."}</b> {es ? "Si SPANISHCUE PRO no te sirve, te devolvemos tu primer pago." : "If SPANISHCUE PRO isn’t right for you, we refund your first payment."} <Link href="/refunds">{es ? "Cómo funciona" : "How it works"}</Link></p>
      <p className="pricing-waiver">{es ? "Al pagar cualquiera de estas opciones pides acceso inmediato a PRO y aceptas que, al empezar a usarlo, pierdes el derecho de desistimiento de 14 días. La garantía de 30 días de tu primer pago sigue vigente." : "By paying for any of these options you ask for immediate access to PRO and accept that, once it starts, you lose the 14-day right of withdrawal. The 30-day guarantee on your first payment still applies."}</p>
      <nav className="pricing-legal-links" aria-label={es ? "Información legal y de privacidad" : "Legal and privacy information"}><Link href="/terms">{es ? "Términos" : "Terms"}</Link><Link href="/privacy">{es ? "Privacidad" : "Privacy"}</Link><Link href="/contact">{es ? "Contacto" : "Contact"}</Link><Link href="/subscription-terms">{es ? "Estado de suscripción" : "Subscription status"}</Link></nav>
    </div>}

    {/* Smaller doors, below and quiet: the US$1 pass, the level pack and Plan Centro. Spanish only until their English is approved. */}
    {/* Ale, 2026-12-08: his real Preply reviews, from students taught with these lessons (not teachers reviewing the platform). */}
    <p className="pricing-whatsapp"><Link href="/spanishcue-reviews" data-placement="pricing_reviews">{es ? "Reseñas reales en Preply de alumnos que aprendieron con estas clases" : "Real Preply reviews from students taught with these lessons"} →</Link></p>
    {/* Phase 6 (Ale, 2026-12-08): a direct line to Ale before buying, his WhatsApp. */}
    {!fullAccess && <p className="pricing-whatsapp"><a href={`https://wa.me/${BAUTI_WHATSAPP}?text=${encodeURIComponent(es ? "Hola Ale, tengo una duda sobre SpanishCue PRO." : "Hi Ale, I have a question about SpanishCue PRO.")}`} target="_blank" rel="noopener noreferrer" data-placement="pricing_whatsapp">{es ? "¿Dudas antes de contratar? Escríbele a Ale por WhatsApp" : "Questions before you subscribe? Message Ale on WhatsApp"} →</a></p>}

    <section className="pricing-more" aria-label={es ? "Otras opciones" : "Other options"}>
      {es && !fullAccess && !cardCheckoutLive && <Link href="/pase">Pase de 24 horas por US$1 →</Link>}
      <Link href={PACKS_PATH} data-pack-offer="pricing">{es ? `Pack de gramática por nivel: todas sus clases PRO por ${packPriceLabel()}, un solo pago →` : `Grammar pack per level: all its PRO lessons for ${usd(LEVEL_PACK_CENTS, "en")}, one payment →`}</Link>
      <Link className="pricing-centro" href="/contact">{es ? `Plan Centro: ${usd(CENTRO_ANNUAL_CENTS, "es")}/año, hasta ${CENTRO_TEACHERS} docentes y ${CENTRO_STUDENTS} alumnos →` : `School plan: ${usd(CENTRO_ANNUAL_CENTS, "en")}/year, up to ${CENTRO_TEACHERS} teachers and ${CENTRO_STUDENTS} students →`}</Link>
    </section>


    <section className="pricing-faq" aria-labelledby="pricing-faq-title"><span>FAQ</span><h2 id="pricing-faq-title">{es ? "Antes de elegir." : "Before you choose."}</h2><div><details><summary>{es ? "¿Necesito tarjeta para probar?" : "Do I need a card to try it?"}</summary><p>{es ? `No. La prueba gratis de ${FREE_TRIAL_DAYS} días abre todas las clases sin tarjeta: solo pide tu email y termina sola, sin ningún cobro. La cuenta gratuita y las tres clases incluidas tampoco piden tarjeta.` : `No. The free ${FREE_TRIAL_DAYS}-day trial opens every lesson with no card: it only asks for your email and ends by itself, with no charge. The free account and its three included lessons need no card either.`}</p></details><details><summary>{es ? "¿Qué significa acceso ilimitado?" : "What does unlimited access mean?"}</summary><p>{es ? "Con PRO abres cualquier clase de la biblioteca, sin límite de usos, mientras tu suscripción esté activa." : "With PRO you can open any lesson in the library, with no usage limit, while your subscription is active."}</p></details><details><summary>{es ? "¿Puedo dar deberes a mis alumnos?" : "Can I give my students homework?"}</summary><p>{es ? `Sí. Mandas un enlace a cada alumno, estudia sin registrarse y ves su progreso y sus errores. Gratis con ${FREE_PLAN_HOMEWORK_STUDENTS} alumnos y las semanas de muestra; con PRO, alumnos sin límite y todas las semanas. ` : `Yes. You send each student a link, they study with no sign-up and you see their progress and mistakes. Free for ${FREE_PLAN_HOMEWORK_STUDENTS} students with the sample weeks; PRO has unlimited students and every week. `}<Link href={es ? homeworkPaths.es : homeworkPaths.en}>{es ? "Ver cómo funciona" : "See how it works"}</Link></p></details><details><summary>{es ? "¿Puedo pagar ahora?" : "Can I pay now?"}</summary><p>{checkoutLive
  ? cardCheckoutLive
    ? (es ? `Sí. Con tarjeta pagas ${annual.annual} (${annual.save.toLowerCase()}) o ${PRICE_LABELS.es.monthly}. PayPal muestra su precio antes de confirmar. Tu primer pago tiene garantía de 30 días.` : `Yes. By card you pay ${annual.annual} (${annual.save.toLowerCase()}), ${PRICE_LABELS.en.quarterly} or ${PRICE_LABELS.en.monthly}. PayPal shows its price before confirmation. Your first payment has a 30-day guarantee.`)
    : (es ? `Sí. Puedes suscribirte mediante PayPal por ${priceLabel}/mes; el importe final se muestra antes de confirmar.` : `Yes. You can subscribe via PayPal for ${priceLabel}/month; the final amount is shown before confirmation.`)
  : (es ? "No todavía. El checkout público está desactivado; reservar no produce ningún cobro." : "Not yet. Public checkout is disabled; reserving does not create a charge.")}</p></details>{checkoutLive && <details><summary>{es ? "¿Y si no me sirve?" : "What if it isn’t right for me?"}</summary><p>{es ? "Tienes 30 días desde tu primer pago: escribe a soporte desde el email de tu cuenta y te devolvemos ese pago completo." : "You have 30 days from your first payment: email support from your account email and we refund that payment in full."}</p></details>}<details><summary>{es ? "¿Cómo se cancela?" : "How do I cancel?"}</summary><p>{checkoutLive ? (es ? "Puedes cancelar online desde Mi cuenta; los términos de renovación se muestran antes del pago." : "You can cancel online in My account; renewal terms are shown before payment.") : (es ? "La integración permite cancelar online desde Mi cuenta cuando las suscripciones estén disponibles." : "Once subscriptions are available, you can cancel online in My account.")}</p></details></div></section>
    <footer className="pricing-footer"><SpanishCueBrand variant="compact" tone="light" /><nav aria-label={es ? "Legal" : "Legal"}><Link href="/privacy">{es ? "Privacidad" : "Privacy"}</Link><Link href="/terms">{es ? "Términos" : "Terms"}</Link><Link href="/contact">{es ? "Contacto" : "Contact"}</Link></nav><p>{es ? "Clases visuales listas para enseñar." : "Visual lessons ready to teach."}</p></footer>
  </main>;
}
