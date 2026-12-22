"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useI18n } from "../i18n/LocaleProvider";
import { cantonShapes } from "../suiza-en-relieve/map-data";
import { subscriptionCtaFor, type MarketingAudience, type MarketingCta } from "./cta-state";
import { markFreeLessonCompleted, trackMarketingEvent, type MarketingEvent } from "./analytics";
import { selectHomeFeatured, type FreeSampleLesson } from "./free-sample-selector";
import ArsPrice from "./ArsPrice";
import { ANNUAL_CENTS, DAY_PASS_CENTS, FREE_PLAN_3D_WORLDS, FREE_PLAN_CLASSES, FREE_TRIAL_DAYS, MONTHLY_CENTS, PRICE_LABELS, usd } from "../site-facts";
import { ANNUAL_PASS_THEN_CENTS } from "../promo-config";

type MarketingLesson = FreeSampleLesson & {
  title: string;
  subtitle: string;
  level: string;
  displayLevel?: string;
  path?: string;
};

const copy = {
  es: {
    stepsKicker: "TU PRÓXIMA CLASE EN TRES PASOS",
    stepsTitle: "Menos preparación. Más tiempo para enseñar.",
    steps: [
      ["01", "Elige", "Filtra por nivel, tema u objetivo."],
      ["02", "Abre", "Todo lo que necesitas vive en una pantalla."],
      ["03", "Enseña", "Comparte, practica y activa conversación real."],
    ],
    problemKicker: "EL PROBLEMA QUE YA CONOCES",
    problemTitle: "Tu tiempo vale más que otra noche armando diapositivas.",
    problemCopy: "Buscar ideas, ordenar explicaciones y diseñar actividades vuelve a empezar con cada alumno. SPANISHCUE reúne ese trabajo en experiencias visuales listas para usar.",
    oldWay: "Preparar desde cero",
    oldItems: ["Elegir un tema", "Buscar material", "Diseñar la secuencia", "Crear la práctica"],
    cueWay: "Con SPANISHCUE",
    cueItems: ["Elegir por nivel", "Abrir la clase", "Enseñar y conversar"],
    previewKicker: "CLASES DESTACADAS",
    previewTitle: "Prueba una clase antes de elegir.",
    previewCopy: "Una clase de gramática entera, una escucha con voces reales y, si quieres, dos mundos 3D.",
    previewOpen: "Ver clase gratis",
    previewFree: "CLASE GRATUITA",
    previewFreeArea: { centre: "GRATIS: EL CENTRO", reception: "GRATIS: LA RECEPCIÓN" },
    previewLabels: {
      grammar: "Gramática",
      conversation: "Conversación",
      listening: "Escucha",
      vocabulary: "Vocabulario",
      pronunciation: "Fonética",
      switzerland: "Suiza 3D",
      countryAtlas: "Países 3D",
    },
    benefitsKicker: "DISEÑADO PARA PROFESORES",
    benefitsTitle: "Una biblioteca que trabaja antes de que llegue tu alumno.",
    benefits: [
      ["Lista para pantalla", "Comparte la clase desde el navegador sin preparar un PowerPoint paralelo."],
      ["Progresión clara", "Niveles A1–C2, rutas pedagógicas y objetivos visibles para elegir con criterio."],
      ["Conversación integrada", "La explicación, la práctica y la producción viven en una misma experiencia."],
      ["Un español global", "Voces, lugares y culturas del mundo hispanohablante, no una sola variedad."],
    ],
    proofAria: "Prueba de producto SPANISHCUE",
    proof: ["clases reales", "rutas de contenido", "progresión completa", "culturas representadas"],
    founderKicker: "FOUNDER PRICE",
    founderTitle: "Toda la biblioteca con SPANISHCUE PRO.",
    founderCopy: "Accede a toda la biblioteca con una suscripción mensual. El precio de cada método se confirma antes del pago.",
    founderLaunchTitle: "Conoce SPANISHCUE PRO.",
    founderLaunchCopy: "Consulta la disponibilidad de pagos en Precios. Cuando los pagos no estén habilitados, reservar no produce cargos.",
    founderBenefits: ["Biblioteca completa", "A1–C2", "5 rutas", "Gramática, escucha y conversación"],
    guarantee: "Garantía de 30 días en tu primer pago",
    founderFull: "La oferta fundadora ya completó sus lugares",
    checkoutNotLive: "El checkout todavía no está habilitado para cobros reales",
    proActive: "Tu acceso PRO ya está activo",
    proCopy: "Toda la biblioteca está lista para que elijas y abras una clase.",
    subscribe: "Suscribirme",
    payment: "Pago mensual automático con el método elegido hasta que canceles.",
    launchPayment: "Reservar no inicia una suscripción ni produce un cobro.",
    reserve: "Reservar sin pago",
    billingFacts: [
      ["Facturación", "Importe indicado por el método de pago"],
      ["Renovación", "Automática hasta la cancelación"],
      ["Cancelación", "Online desde Mi cuenta"],
      ["Precio fundador", "Vinculado a la misma suscripción activa"],
    ],
    launchBillingFacts: [
      ["Estado", "Lanzamiento próximo"],
      ["Precio previsto", `${PRICE_LABELS.es.monthly} con tarjeta`],
      ["Pago hoy", "Ninguno"],
      ["Aviso", "Antes de activar cobros"],
    ],
    founderPill: "SPANISHCUE PRO · Ver precios",
    founderPillAria: "Ir al precio fundador",
    founderPillClose: "Ocultar precio fundador durante esta sesión",
    finalKicker: "CHOOSE. OPEN. TEACH.",
    finalTitle: "La próxima clase no tiene que empezar desde cero.",
    finalCopy: "Crea tu cuenta gratuita, abre una clase real y decide con el producto delante.",
    finalOffer: "SPANISHCUE PRO · Consulta precios y disponibilidad",
    faqKicker: "PREGUNTAS CLARAS",
    faqTitle: "Antes de abrir tu primera clase.",
    faq: [
      ["¿Qué es SPANISHCUE?", "Una biblioteca visual de clases de español listas para abrir, compartir y enseñar desde el navegador."],
      ["¿Es para profesores o para estudiantes?", "Está diseñada principalmente para profesores. El alumno participa en las explicaciones, prácticas y conversaciones que guía su profesor."],
      ["¿Funciona para clases online y presenciales?", "Sí. En Zoom o Meet puedes compartir la pantalla; en una clase presencial puedes proyectarla o usarla como guía visual en tu dispositivo."],
      ["¿Qué niveles hay?", "La biblioteca cubre la progresión A1–C2; cada tarjeta indica su nivel y objetivo."],
      ["¿Qué tipos de clases incluye?", "Gramática, conversación, escucha, fonética y vocabulario, además de recorridos visuales y formatos interactivos."],
      ["¿Necesito descargar algo?", "No. Las clases se abren en el navegador y están diseñadas para compartir en pantalla."],
      ["¿Qué incluye la cuenta gratuita?", `${FREE_PLAN_CLASSES} clases completas y ${FREE_PLAN_3D_WORLDS} mundo 3D, sin límite de tiempo. No necesitas tarjeta para crear la cuenta.`],
      ["¿Qué incluye PRO?", "Acceso a toda la biblioteca de gramática, conversación, escucha, fonética y vocabulario mientras tu suscripción esté vigente."],
      ["¿Cómo pruebo PRO antes de pagar una suscripción?", `Gratis, con la prueba de ${FREE_TRIAL_DAYS} días: toda la biblioteca abierta, sin tarjeta y sin renovación; solo pide tu email. También existe el pase de un día: ${usd(DAY_PASS_CENTS, "es")}, 24 horas con toda la biblioteca, pago único y sin renovación. Con el pase, te quedas con el anual a ${usd(ANNUAL_PASS_THEN_CENTS, "es")} (en lugar de ${usd(ANNUAL_CENTS, "es")}) y te descontamos el dólar del pase.`],
      ["¿La suscripción se renueva automáticamente?", `Sí. La suscripción mensual o anual se renueva hasta que canceles. El pase de un día no se renueva: termina solo a las 24 horas. La prueba gratis tampoco: termina sola a los ${FREE_TRIAL_DAYS} días, sin ningún cobro.`],
      ["¿Cómo funciona la cancelación?", "Puedes cancelar desde Mi cuenta. Consulta las condiciones del método de pago antes de suscribirte."],
      ["¿Y si PRO no me sirve?", "Tienes una garantía de 30 días: si no te sirve, escribe a soporte y te devolvemos tu primer pago."],
      ["¿Qué pasa con mi precio si cancelo y vuelvo?", "Al cancelar termina la garantía asociada a esa suscripción. Si vuelves, se aplicará la oferta disponible en ese momento."],
      ["¿Puedo pagar ahora?", "Consulta las opciones actuales en Precios."],
      ["¿Puedo compartir mi cuenta?", "No. El acceso es individual para el profesor titular; puedes compartir la pantalla y el contenido durante tus clases."],
    ],
    libraryCta: "¿Encontraste una clase que quieres usar?",
    libraryCopy: "Prueba las muestras gratuitas o desbloquea la biblioteca completa.",
    freeDone: "¿Terminaste de usar esta clase?",
    markDone: "Marcar como terminada",
    markedDone: "Clase terminada",
    freeTitle: "Ya viste cómo enseña SPANISHCUE.",
    freeCopy: "Guarda tu acceso gratuito o abre toda la biblioteca para tu próxima clase.",
  },
  en: {
    stepsKicker: "YOUR NEXT LESSON IN THREE STEPS",
    stepsTitle: "Less prep. More time to teach.",
    steps: [
      ["01", "Choose", "Filter by level, topic or goal."],
      ["02", "Open", "Everything you need lives on one screen."],
      ["03", "Teach", "Share, practise and spark real conversation."],
    ],
    problemKicker: "THE PROBLEM YOU ALREADY KNOW",
    problemTitle: "Your time is worth more than another night building slides.",
    problemCopy: "Finding ideas, structuring explanations and creating activities starts over with every learner. SPANISHCUE brings that work together in visual experiences ready to use.",
    oldWay: "Build from scratch",
    oldItems: ["Choose a topic", "Find material", "Design the sequence", "Create the practice"],
    cueWay: "With SPANISHCUE",
    cueItems: ["Choose by level", "Open the lesson", "Teach and talk"],
    previewKicker: "FEATURED LESSONS",
    previewTitle: "Try a lesson before you choose.",
    previewCopy: "One whole grammar lesson, one listening lesson with real voices and, if you like, two 3D worlds.",
    previewOpen: "View free lesson",
    previewFree: "FREE LESSON",
    previewFreeArea: { centre: "FREE: THE CENTRE", reception: "FREE: THE RECEPTION" },
    previewLabels: {
      grammar: "Grammar",
      conversation: "Conversation",
      listening: "Listening",
      vocabulary: "Vocabulary",
      pronunciation: "Pronunciation",
      switzerland: "Switzerland 3D",
      countryAtlas: "Countries 3D",
    },
    benefitsKicker: "BUILT FOR TEACHERS",
    benefitsTitle: "A library that works before your learner arrives.",
    benefits: [
      ["Screen-share ready", "Share the lesson from your browser without building a separate slide deck."],
      ["Clear progression", "A1–C2 levels, pedagogical paths and visible goals help you choose with confidence."],
      ["Conversation built in", "Explanation, practice and production live in the same experience."],
      ["Global Spanish", "Voices, places and cultures from across the Spanish-speaking world."],
    ],
    proofAria: "SPANISHCUE product proof",
    proof: ["real lessons", "content paths", "full progression", "cultures represented"],
    founderKicker: "FOUNDER PRICE",
    founderTitle: "The complete library with SPANISHCUE PRO.",
    founderCopy: "Access the full library with a monthly subscription. Each method confirms its price before payment.",
    founderLaunchTitle: "Explore SPANISHCUE PRO.",
    founderLaunchCopy: "See current payment availability on Pricing. When payments are disabled, reserving does not create a charge.",
    founderBenefits: ["Full library", "A1–C2", "5 content paths", "Grammar, listening and conversation"],
    guarantee: "30-day guarantee on your first payment",
    founderFull: "All Founder Price places have been claimed",
    checkoutNotLive: "Checkout is not yet enabled for real charges",
    proActive: "Your PRO access is active",
    proCopy: "The full library is ready for you to choose and open a lesson.",
    subscribe: "Subscribe",
    payment: "Automatic monthly billing through your chosen payment method until cancellation.",
    launchPayment: "Reserving starts neither a subscription nor a charge.",
    reserve: "Reserve with no payment",
    billingFacts: [
      ["Billing", "Amount shown by the payment method"],
      ["Renewal", "Automatic until cancellation"],
      ["Cancellation", "Online from My account"],
      ["Founder price", "Tied to the same active subscription"],
    ],
    launchBillingFacts: [
      ["Status", "Launching soon"],
      ["Planned price", `${PRICE_LABELS.en.monthly} by card`],
      ["Payment today", "None"],
      ["Notice", "Before charges start"],
    ],
    founderPill: "SPANISHCUE PRO · View pricing",
    founderPillAria: "Go to Founder Price",
    founderPillClose: "Hide Founder Price for this session",
    finalKicker: "CHOOSE. OPEN. TEACH.",
    finalTitle: "Your next lesson does not have to start from scratch.",
    finalCopy: "Create your free account, open a real lesson and decide with the product in front of you.",
    finalOffer: "SPANISHCUE PRO · See pricing and availability",
    faqKicker: "CLEAR ANSWERS",
    faqTitle: "Before you open your first lesson.",
    faq: [
      ["What is SPANISHCUE?", "A visual library of Spanish lessons ready to open, share and teach from your browser."],
      ["Is it for teachers or learners?", "It is designed primarily for teachers. Learners take part in the explanations, practice and conversations guided by their teacher."],
      ["Does it work for online and in-person lessons?", "Yes. In Zoom or Meet you can share your screen; in person, project it or use it as a visual guide on your device."],
      ["Which levels are included?", "The library covers the full A1–C2 progression; every card shows its level and goal."],
      ["Which lesson types are included?", "Grammar, conversation, listening, pronunciation and vocabulary, plus visual paths and interactive formats."],
      ["Do I need to download anything?", "No. Lessons open in the browser and are designed for screen sharing."],
      ["What does the free account include?", `${FREE_PLAN_CLASSES} complete lessons and ${FREE_PLAN_3D_WORLDS} 3D world, with no time limit. No card is required to create an account.`],
      ["What does PRO include?", "Access to the complete grammar, conversation, listening, pronunciation and vocabulary library while your subscription is active."],
      ["How can I try PRO before paying for a subscription?", `For free, with the ${FREE_TRIAL_DAYS}-day trial: the whole library open, no card and no renewal; it only asks for your email. There is also the day pass: ${usd(DAY_PASS_CENTS, "en")}, 24 hours with the whole library, one payment, no renewal. With the pass, you keep the yearly plan at ${usd(ANNUAL_PASS_THEN_CENTS, "en")} (instead of ${usd(ANNUAL_CENTS, "en")}) and we discount the pass dollar.`],
      ["Does the subscription renew automatically?", `Yes. Monthly and yearly subscriptions renew until cancelled. The day pass does not renew: it simply ends after 24 hours. Neither does the free trial: it ends by itself after ${FREE_TRIAL_DAYS} days, with no charge.`],
      ["How does cancellation work?", "You can cancel in My account. Review your chosen payment method terms before subscribing."],
      ["What if PRO isn’t right for me?", "You have a 30-day guarantee: if it isn’t right for you, email support and we refund your first payment."],
      ["What happens to my price if I cancel and return?", "Cancellation ends the guarantee tied to that subscription. If you return, the offer available at that time applies."],
      ["Can I pay now?", "Check current payment options on Pricing."],
      ["Can I share my account?", "No. Access is personal to the account-holding teacher; you may share your screen and lesson content while teaching."],
    ],
    libraryCta: "Found a lesson you want to use?",
    libraryCopy: "Try the free samples or unlock the full library.",
    freeDone: "Finished using this lesson?",
    markDone: "Mark as completed",
    markedDone: "Lesson completed",
    freeTitle: "You have seen how SPANISHCUE teaches.",
    freeCopy: "Save your free access or open the full library for your next lesson.",
  },
} as const;

function useCopy() {
  const { locale } = useI18n();
  return copy[locale];
}

export function MarketingLink({
  cta,
  className,
  children,
  placement,
}: {
  cta: MarketingCta;
  className?: string;
  children: ReactNode;
  placement: string;
}) {
  return <a className={className} href={cta.href} onClick={() => trackMarketingEvent(cta.event, { placement, cta_type: cta.intent, destination: cta.href })}>{children}</a>;
}

function useViewEvent(event: MarketingEvent, placement: string, companion?: MarketingEvent) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      trackMarketingEvent(event, { placement });
      if (companion) trackMarketingEvent(companion, { placement });
      observer.disconnect();
    }, { threshold: .35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [companion, event, placement]);
  return ref;
}

export function HowItWorks() {
  const c = useCopy();
  return <section className="mk-section mk-steps" id="how-it-works" aria-labelledby="mk-steps-title">
    <div className="mk-section-heading">
      <span>{c.stepsKicker}</span>
      <h2 id="mk-steps-title">{c.stepsTitle}</h2>
    </div>
    <div className="mk-step-grid">
      {c.steps.map(([number, title, description]) => <article key={number}><b>{number}</b><div><h3>{title}</h3><p>{description}</p></div></article>)}
    </div>
  </section>;
}

export function ProblemSolution({ primary, primaryLabel }: { primary: MarketingCta; primaryLabel: string }) {
  const c = useCopy();
  return <section className="mk-section mk-problem" aria-labelledby="mk-problem-title">
    <div className="mk-problem-copy">
      <span>{c.problemKicker}</span>
      <h2 id="mk-problem-title">{c.problemTitle}</h2>
      <p>{c.problemCopy}</p>
      <MarketingLink cta={primary} className="mk-inline-cta" placement="problem_solution">{primaryLabel}<span>→</span></MarketingLink>
    </div>
    <div className="mk-compare" aria-label={`${c.oldWay} / ${c.cueWay}`}>
      <article className="old"><small>{c.oldWay}</small>{c.oldItems.map((item, index) => <p key={item}><i>{index + 1}</i>{item}</p>)}</article>
      <span className="mk-compare-arrow" aria-hidden="true">→</span>
      <article className="cue"><small>{c.cueWay}</small>{c.cueItems.map((item, index) => <p key={item}><i>0{index + 1}</i>{item}</p>)}</article>
    </div>
  </section>;
}

export function ProductPreview({ lessons }: { lessons: MarketingLesson[] }) {
  const c = useCopy();
  const previews = useMemo(() => selectHomeFeatured(lessons), [lessons]);
  return <section className="mk-section mk-product" id="free-lessons" aria-labelledby="mk-product-title">
    <div className="mk-product-head"><div><span>{c.previewKicker}</span><h2 id="mk-product-title">{c.previewTitle}</h2></div><p>{c.previewCopy}</p></div>
    <div className="mk-preview-rail">
      {previews.map(({ lesson, key, area }) => <a key={`${key}-${lesson.id}`} href={lesson.href} data-free-sample-id={lesson.id} onClick={() => { trackMarketingEvent("lesson_preview_open", { lesson_id: lesson.id, lesson_title: lesson.title, category: key, access: "free", placement: "product_preview" }); }}>
        <img src={lesson.image} alt="" width="640" height="400" loading="lazy" />
        {lesson.id === 29 && <div className="mk-swiss-preview" aria-hidden="true">
          <i>MAPA 3D · 26 CANTONES</i>
          <svg viewBox="0 0 900 555">
            {cantonShapes.map((shape, index) => <g key={shape.code}>
              <path d={shape.d} transform="translate(0 12)" className="mk-swiss-side" fillRule="evenodd" />
              <path d={shape.d} className={`mk-swiss-top tone-${index % 4}`} fillRule="evenodd" />
            </g>)}
          </svg>
        </div>}
        <span><small>{area ? c.previewFreeArea[area] : c.previewFree} · {lesson.displayLevel || lesson.level} · {c.previewLabels[key]}</small><b>{lesson.title}</b><em>{c.previewOpen} →</em></span>
      </a>)}
    </div>
  </section>;
}

export function BenefitSection({ primary, primaryLabel }: { primary: MarketingCta; primaryLabel: string }) {
  const c = useCopy();
  return <section className="mk-section mk-benefits" aria-labelledby="mk-benefits-title">
    <div className="mk-section-heading"><span>{c.benefitsKicker}</span><h2 id="mk-benefits-title">{c.benefitsTitle}</h2></div>
    <div className="mk-benefit-grid">{c.benefits.map(([title, description], index) => <article key={title}><i>0{index + 1}</i><h3>{title}</h3><p>{description}</p></article>)}</div>
    <MarketingLink cta={primary} className="mk-inline-cta" placement="benefits">{primaryLabel}<span>→</span></MarketingLink>
  </section>;
}

export function SocialProof({ lessonCount, routeCount, levelRange, cultureCount }: { lessonCount: number; routeCount: number; levelRange: string; cultureCount: number }) {
  const c = useCopy();
  const values = [String(lessonCount), String(routeCount), levelRange, String(cultureCount)];
  return <section className="mk-proof" aria-label={c.proofAria}>{values.map((value, index) => <div key={value}><b>{value}</b><span>{c.proof[index]}</span></div>)}</section>;
}

type FounderStatus = { enabled: boolean; limit: number; claimed: number; remaining: number; available: boolean; priceUsd: number; checkoutLive: boolean; publicCheckoutAvailable?: boolean; paddleCheckoutAvailable?: boolean; paypalPriceUsd?: number; mode?: "sandbox" | "live"; annualCheckoutAvailable?: boolean; promoWeek?: { available?: boolean; eligible?: boolean | null } };

export function FounderOffer({ audience, primary, primaryLabel }: { audience: MarketingAudience; primary: MarketingCta; primaryLabel: string }) {
  const c = useCopy();
  const { locale } = useI18n();
  const ref = useViewEvent("pricing_view", "home_founder_offer");
  const [status, setStatus] = useState<FounderStatus | null>(null);
  useEffect(() => {
    if (audience === "pro") return;
    const controller = new AbortController();
    fetch("/api/billing/founder-status", { credentials: "same-origin", signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((body: unknown) => {
        if (body && typeof body === "object" && "remaining" in body && typeof body.remaining === "number") {
          setStatus(body as FounderStatus);
        }
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, [audience]);
  // The server render and the first paint (what search engines and AI assistants read) show the live offer.
  // Checkout has been open since launch; until 2026-12-21 this section rendered the prelaunch copy («Lanzamiento
  // próximo», «Reservar sin pago») while the status loaded, and ChatGPT read the product as not launched yet.
  // The prelaunch copy now shows only when the API answers that public checkout is closed.
  const checkoutLive = status ? Boolean(status.available && status.mode === "live" && status.publicCheckoutAvailable) : true;
  const annualLive = status ? Boolean(status.annualCheckoutAvailable) : true;
  const priceLabel = status && checkoutLive && !status.paddleCheckoutAvailable
    ? `US$${(status.paypalPriceUsd ?? 15).toFixed(2)}`
    : usd(MONTHLY_CENTS, "en");
  const subscriptionCta = subscriptionCtaFor(audience);
  const launchCta: MarketingCta = { href: "/pricing", labelKey: "nav.subscribe", event: "cta_click", intent: "subscribe" };
  // No places counter (owner decision 2026-12-11: «998 de 1.000» read as «nobody buys»): the line carries the guarantee.
  const availability = status && !status.publicCheckoutAvailable
    ? c.checkoutNotLive
    : status && !status.available
      ? c.founderFull
      : c.guarantee;
  return <section className="mk-section mk-founder" id="pricing" aria-labelledby="mk-founder-title" ref={ref}>
    <div className="mk-founder-glow" aria-hidden="true" />
    <div className="mk-founder-copy"><span>{c.founderKicker}</span><h2 id="mk-founder-title">{audience === "pro" ? c.proActive : checkoutLive ? c.founderTitle : c.founderLaunchTitle}</h2><p>{audience === "pro" ? c.proCopy : checkoutLive ? c.founderCopy : c.founderLaunchCopy}</p>{audience !== "pro" && <><ul>{c.founderBenefits.map((benefit) => <li key={benefit}>✓ {benefit}</li>)}</ul><dl className="mk-billing-facts">{(checkoutLive ? c.billingFacts : c.launchBillingFacts).map(([term, description]) => <div key={term}><dt>{term}</dt><dd>{description}</dd></div>)}</dl></>}</div>
    <div className="mk-founder-offer">
      <small className={status && !status.available ? "closed" : ""}><i />{availability}</small>
      {audience !== "pro" && <div className="mk-founder-price"><b>{priceLabel}</b><span>/ {locale === "es" ? "mes" : "month"}</span></div>}
      {audience !== "pro" && priceLabel === usd(MONTHLY_CENTS, "en") && <ArsPrice usd={MONTHLY_CENTS / 100} />}
      {audience !== "pro" && checkoutLive && annualLive && <p className="mk-founder-annual">{locale === "es" ? <>o <b>{PRICE_LABELS.es.annual}</b> <span className="sc-hero-save">{PRICE_LABELS.es.save}</span></> : <>or <b>{PRICE_LABELS.en.annual}</b> <span className="sc-hero-save">{PRICE_LABELS.en.save}</span></>}<ArsPrice usd={ANNUAL_CENTS / 100} /></p>}
      {audience !== "pro" && checkoutLive && status?.promoWeek?.available && status.promoWeek.eligible !== false && <p className="mk-founder-promo">{locale === "es"
        ? <>10 días por <b>US$0,99</b>. Luego {PRICE_LABELS.es.monthly}. Cancelas cuando quieras.</>
        : <>10 days for <b>US$0.99</b>. Then {PRICE_LABELS.en.monthly}. Cancel anytime.</>}</p>}
      {audience === "pro" ? <MarketingLink cta={primary} className="mk-founder-cta" placement="home_founder_offer">{primaryLabel}<span>→</span></MarketingLink> : checkoutLive ? <MarketingLink cta={subscriptionCta} className="mk-founder-cta" placement="home_founder_offer">{status?.promoWeek?.available && status.promoWeek.eligible !== false ? (locale === "es" ? "Probar PRO US$0,99" : "Try PRO US$0.99") : c.subscribe}<span>→</span></MarketingLink> : <MarketingLink cta={launchCta} className="mk-founder-cta" placement="home_founder_reservation">{c.reserve}<span>→</span></MarketingLink>}
      {audience !== "pro" && <em>{checkoutLive ? c.payment : c.launchPayment}</em>}
    </div>
  </section>;
}

export function Pricing(props: Parameters<typeof FounderOffer>[0]) {
  return <FounderOffer {...props} />;
}

export function FounderPricePill({ audience }: { audience: MarketingAudience }) {
  const c = useCopy();
  const [eligible, setEligible] = useState(false);
  const [pastIntro, setPastIntro] = useState(false);
  const [pricingVisible, setPricingVisible] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if (audience === "pro") return;
    const timer = window.setTimeout(() => setDismissed(window.sessionStorage.getItem("spanishcue.founder-pill.hidden") === "1"), 0);
    const onScroll = () => setPastIntro(window.scrollY > Math.max(520, window.innerHeight * .78));
    requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    const pricing = document.getElementById("pricing");
    const observer = pricing ? new IntersectionObserver(([entry]) => setPricingVisible(entry.isIntersecting), { threshold: .08 }) : null;
    if (pricing && observer) observer.observe(pricing);
    const controller = new AbortController();
    fetch("/api/billing/founder-status", { credentials: "same-origin", signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((body: unknown) => setEligible(Boolean(body && typeof body === "object" && "available" in body && body.available === true && "publicCheckoutAvailable" in body && body.publicCheckoutAvailable === true)))
      .catch(() => setEligible(false));
    return () => { window.clearTimeout(timer); window.removeEventListener("scroll", onScroll); observer?.disconnect(); controller.abort(); };
  }, [audience]);

  if (audience === "pro" || !eligible || !pastIntro || pricingVisible || dismissed) return null;
  const hide = () => { window.sessionStorage.setItem("spanishcue.founder-pill.hidden", "1"); setDismissed(true); };
  return <aside className="mk-founder-pill" aria-label={c.founderPillAria}>
    <button type="button" className="mk-founder-pill-link" onClick={() => {
      trackMarketingEvent("cta_click", { placement: "floating_founder_price", destination: "#pricing" });
      hide();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("pricing")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }}><span>{c.founderPill}</span><b aria-hidden="true">↓</b></button>
    <button type="button" className="mk-founder-pill-close" aria-label={c.founderPillClose} title={c.founderPillClose} onClick={hide}>×</button>
  </aside>;
}

export function FAQ() {
  const c = useCopy();
  const { locale } = useI18n();
  const [billing, setBilling] = useState<"checking" | "card" | "paypal" | "both" | "offline" | "unknown">("checking");
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/billing/founder-status", { credentials: "same-origin", signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((body: unknown) => {
        const state = body as Partial<FounderStatus> | null;
        if (!state || typeof state.publicCheckoutAvailable !== "boolean" || typeof state.available !== "boolean") {
          setBilling("unknown");
        } else if (state.publicCheckoutAvailable && state.mode === "live" && state.available) {
          setBilling(state.paddleCheckoutAvailable ? (state.checkoutLive ? "both" : "card") : "paypal");
        } else {
          setBilling("offline");
        }
      })
      .catch(() => { if (!controller.signal.aborted) setBilling("unknown"); });
    return () => controller.abort();
  }, []);
  const paymentAnswer = billing === "both"
    ? (locale === "es" ? `Sí. Con tarjeta pagas ${PRICE_LABELS.es.annual} (${PRICE_LABELS.es.save.toLowerCase()}) o ${PRICE_LABELS.es.monthly}, o eliges PayPal. Tienes garantía de 30 días en tu primer pago y cancelas cuando quieras.` : `Yes. By card you pay ${PRICE_LABELS.en.annual} (${PRICE_LABELS.en.save.toLowerCase()}) or ${PRICE_LABELS.en.monthly}, or choose PayPal. Your first payment has a 30-day guarantee and you can cancel anytime.`)
    : billing === "card" || billing === "checking"
      ? (locale === "es" ? `Sí. Con tarjeta pagas ${PRICE_LABELS.es.annual} (${PRICE_LABELS.es.save.toLowerCase()}) o ${PRICE_LABELS.es.monthly}. Tienes garantía de 30 días en tu primer pago y cancelas cuando quieras.` : `Yes. By card you pay ${PRICE_LABELS.en.annual} (${PRICE_LABELS.en.save.toLowerCase()}) or ${PRICE_LABELS.en.monthly}. Your first payment has a 30-day guarantee and you can cancel anytime.`)
      : billing === "paypal"
        ? (locale === "es" ? "Sí. Puedes suscribirte con PayPal. Su precio se muestra antes del pago." : "Yes. You can subscribe with PayPal; its price is shown before payment.")
        : billing === "offline"
          ? (locale === "es" ? "El checkout público no está disponible en este momento. Las clases gratuitas siguen disponibles." : "Public checkout is not available right now. Free lessons remain available.")
          : (locale === "es" ? "Consulta la disponibilidad actual en Precios." : "Check current availability on Pricing.");
  const paymentQuestion = locale === "es" ? "¿Puedo pagar ahora?" : "Can I pay now?";
  return <section className="mk-section mk-faq" aria-labelledby="mk-faq-title"><div className="mk-faq-head"><span>{c.faqKicker}</span><h2 id="mk-faq-title">{c.faqTitle}</h2></div><div>{c.faq.map(([question, answer]) => <details key={question}><summary>{question}<i>+</i></summary><p>{question === paymentQuestion ? paymentAnswer : answer}</p></details>)}</div></section>;
}

export function CTASection({ audience, primary, primaryLabel, secondary, secondaryLabel }: { audience: MarketingAudience; primary: MarketingCta; primaryLabel: string; secondary: MarketingCta; secondaryLabel: string }) {
  const c = useCopy();
  const { locale } = useI18n();
  return <section className="mk-section mk-final-cta"><img src="/brand/mascot/pointing.webp" alt="" width="900" height="1350" loading="lazy"/><div><span>{c.finalKicker}</span><h2>{c.finalTitle}</h2><p>{c.finalCopy}</p>{audience !== "pro" && <small className="mk-final-offer">{c.finalOffer}</small>}<nav aria-label={locale === "es" ? "Próximos pasos" : "Next steps"}><MarketingLink cta={primary} placement="final_cta">{primaryLabel}<b>→</b></MarketingLink><MarketingLink cta={secondary} placement="final_cta_secondary">{secondaryLabel}</MarketingLink></nav></div></section>;
}

export function LibraryConversionBanner({ primary, primaryLabel, secondary, secondaryLabel }: { primary: MarketingCta; primaryLabel: string; secondary: MarketingCta; secondaryLabel: string }) {
  const c = useCopy();
  const { locale } = useI18n();
  return <aside className="mk-library-cta"><div><span>SPANISHCUE</span><b>{c.libraryCta}</b><p>{c.libraryCopy}</p></div><nav aria-label={locale === "es" ? "Acciones de la biblioteca" : "Library actions"}><MarketingLink cta={primary} placement="library_banner">{primaryLabel} →</MarketingLink><MarketingLink cta={secondary} placement="library_banner_secondary">{secondaryLabel}</MarketingLink></nav></aside>;
}

export function FreeLessonConversionBar({ lessonId, lessonTitle, primary, primaryLabel }: { lessonId: number; lessonTitle: string; primary: MarketingCta; primaryLabel: string }) {
  const c = useCopy();
  const [done, setDone] = useState(false);
  const [registeredInLesson, setRegisteredInLesson] = useState(false);

  useEffect(() => {
    const handleSessionReady = () => setRegisteredInLesson(true);
    window.addEventListener("spanishcue:session-ready", handleSessionReady);
    return () => window.removeEventListener("spanishcue:session-ready", handleSessionReady);
  }, []);

  if (registeredInLesson) return null;

  return <aside className="mk-free-finish" aria-label={c.freeDone}>
    <div className="mk-free-mascot"><img src="/brand/mascot/standing-crossed.webp" alt="" width="900" height="1350" loading="lazy" /></div>
    <div><button type="button" className={done ? "done" : ""} onClick={() => { if (!done) markFreeLessonCompleted(lessonId, lessonTitle); setDone(true); }}>{done ? `✓ ${c.markedDone}` : c.markDone}</button><h2>{c.freeTitle}</h2><p>{c.freeCopy}</p></div>
    <MarketingLink cta={primary} placement="free_lesson_end">{primaryLabel}<span>→</span></MarketingLink>
  </aside>;
}
