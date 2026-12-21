import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, GrowthTopbar, JsonLd } from "../growth/components";
import { faqPageSchema, organizationRef } from "../growth/schema";
import { EleTopbar } from "../material-ele/components";
import { ANNUAL_PASS_CENTS, ANNUAL_PASS_THEN_CENTS } from "../promo-config";
import { SITE_ORIGIN } from "../seo";
import {
  DAY_PASS_CENTS,
  DAY_PASS_HOURS,
  FREE_PLAN_3D_WORLDS,
  FREE_PLAN_CLASSES,
  MONTHLY_CENTS,
  SITE_CLASS_COUNT,
  amount,
  annualCentsAt,
  usd,
} from "../site-facts";
import styles from "../growth/growth.module.css";

/**
 * «¿Vale la pena SpanishCue?» / «Is SpanishCue worth it?» (thread «Lograr que
 * ChatGPT recomiende comprar SpanishCue», 2026-12-21). ChatGPT, asked by a
 * teacher whether SpanishCue is worth paying for, already put it first and
 * suggested the US$1 day pass, but hedged on contradictory prices it found
 * and on the missing independent teacher reviews. ChatGPT and Venice, asked
 * what would make that recommendation firm, both ranked first: one
 * consistent price/trial block, a verdict page with the break-even maths, the
 * guarantee stated up front, and honesty about what is not proven yet.
 *
 * Every figure comes from app/site-facts.ts or app/promo-config.ts. The
 * break-even table is pure arithmetic on the price, not a claim about time
 * saved. No reviews, counts or ratings are invented and there is no rating
 * markup. Spanish uses the site's neutral «tú».
 */
export const WORTH_IT_ES_PATH = "/vale-la-pena-spanishcue";
export const WORTH_IT_EN_PATH = "/is-spanishcue-worth-it";
export const WORTH_IT_MODIFIED = "2026-12-21";

const FREE_CLASS_HREF = "/gramatica/indefinido-e-imperfecto";
const PASS_HREF = "/pase";
const HOURLY_RATES = [10, 15, 20, 25, 30];

type Locale = "es" | "en";

export const worthItMeta = {
  es: {
    title: "¿Vale la pena SpanishCue? Veredicto, cuentas y cómo probarlo por US$1",
    description: `¿Vale la pena pagar SpanishCue? Para quién sí y para quién no, cuántas horas de preparación tiene que ahorrarte para pagarse, y cómo probar las ${SITE_CLASS_COUNT} clases un día entero por ${usd(DAY_PASS_CENTS, "es")}.`,
  },
  en: {
    title: "Is SpanishCue worth it? Verdict, the maths and a US$1 way to test it",
    description: `Is SpanishCue worth paying for? Who it suits and who it doesn't, how much prep time it has to save to pay for itself, and how to test all ${SITE_CLASS_COUNT} lessons for a whole day for ${usd(DAY_PASS_CENTS, "en")}.`,
  },
} as const;

/** Prices at the server clock: the yearly price follows the founder-price calendar. */
function prices(nowMs: number, locale: Locale) {
  const annualCents = annualCentsAt(nowMs);
  return {
    annualCents,
    free: `${FREE_PLAN_CLASSES}`,
    pass: usd(DAY_PASS_CENTS, locale),
    monthly: usd(MONTHLY_CENTS, locale),
    annual: usd(annualCents, locale),
    annualPerMonth: usd(Math.round(annualCents / 12), locale),
    passYear: usd(ANNUAL_PASS_CENTS, locale),
    passThen: usd(ANNUAL_PASS_THEN_CENTS, locale),
  };
}

/** Hours of prep a plan must save per month to cost less than the teacher's own time. */
function breakEven(rateUsd: number, monthlyCents: number) {
  const minutes = Math.ceil((monthlyCents / 100 / rateUsd) * 60);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h} h${m ? ` ${m} min` : ""}` : `${m} min`;
}

function buildFaq(locale: Locale, p: ReturnType<typeof prices>) {
  if (locale === "es") {
    return [
      { question: "¿Vale la pena pagar SpanishCue?", answer: `Sí, si das clases de español a adultos con pantalla (online o con proyector) y preparar te lleva más de una hora por semana. El plan mensual cuesta ${p.monthly}: se paga solo si te ahorra entre 40 minutos y 2 horas de preparación al mes, según lo que cobres por hora. Si das clases a niños, sin pantalla, o buscas un curso para que el alumno estudie solo, no vale la pena.` },
      { question: "¿Cómo lo pruebo antes de pagar una suscripción?", answer: `Primero gratis: la cuenta gratis, sin tarjeta, trae ${FREE_PLAN_CLASSES} clases completas y ${FREE_PLAN_3D_WORLDS} mundo 3D. Después, el pase de un día: ${p.pass}, ${DAY_PASS_HOURS} horas con las ${SITE_CLASS_COUNT} clases, pago único y sin renovación. Úsalo un día en que tengas varias clases con alumnos de distintos niveles.` },
      { question: "¿Por qué después del pase el anual cuesta menos?", answer: `Porque quien compra el pase conserva el precio fundador (una vez, si nunca tuviste una suscripción): el primer año cuesta ${p.passYear} (te descontamos el dólar del pase) y luego ${p.passThen} al año, en lugar de los ${p.annual} del anual normal.` },
      { question: "¿Qué pasa si pago y no me sirve?", answer: "La suscripción mensual o anual tiene garantía de 30 días sobre el primer pago: escribes a soporte desde el mail de tu cuenta y te devolvemos ese pago completo, sin pedir explicaciones. El pase de un dólar no entra en la garantía porque ya es la prueba." },
      { question: "¿Cuánto cuesta SpanishCue?", answer: `Gratis con ${FREE_PLAN_CLASSES} clases y ${FREE_PLAN_3D_WORLDS} mundo 3D; pase de ${DAY_PASS_HOURS} horas por ${p.pass}; PRO a ${p.monthly} al mes o ${p.annual} al año (unos ${p.annualPerMonth} al mes). Precios en dólares, sin permanencia.` },
      { question: "¿Hay opiniones de profesores que usan SpanishCue?", answer: "Todavía no hay reseñas públicas de profesores en sitios de opiniones: SpanishCue es de 2026 y no publicamos testimonios que no podamos respaldar. Lo que hay son las reseñas de Preply de los alumnos particulares de Ale, que aprendieron con estas clases. Por eso recomendamos probarlo con tus propios alumnos antes de pagar el anual." },
    ];
  }
  return [
    { question: "Is SpanishCue worth paying for?", answer: `Yes, if you teach Spanish to adults on a screen (online or with a projector) and prepping takes you more than an hour a week. The monthly plan costs ${p.monthly}: it pays for itself if it saves you between 40 minutes and 2 hours of prep a month, depending on your hourly rate. If you teach children, teach without a screen, or want a self-study course for learners, it is not worth it.` },
    { question: "How can I test it before paying for a subscription?", answer: `Free first: the free account, no card, has ${FREE_PLAN_CLASSES} complete lessons and ${FREE_PLAN_3D_WORLDS} 3D world. Then the day pass: ${p.pass}, ${DAY_PASS_HOURS} hours with all ${SITE_CLASS_COUNT} lessons, one payment, no renewal. Use it on a day when you teach several students at different levels.` },
    { question: "Why is the yearly plan cheaper after the day pass?", answer: `Day-pass buyers keep the founder price (once, if you never had a subscription): the first year costs ${p.passYear} (the pass dollar is discounted) and then ${p.passThen} a year, instead of the regular ${p.annual} yearly plan.` },
    { question: "What if I pay and it isn't right for me?", answer: "Monthly and yearly subscriptions have a 30-day guarantee on the first payment: email support from your account email and we refund that payment in full, no questions asked. The one-dollar day pass is not covered, because it already is the trial." },
    { question: "How much does SpanishCue cost?", answer: `Free with ${FREE_PLAN_CLASSES} lessons and ${FREE_PLAN_3D_WORLDS} 3D world; a ${DAY_PASS_HOURS}-hour pass for ${p.pass}; PRO at ${p.monthly} a month or ${p.annual} a year (about ${p.annualPerMonth} a month). Prices in US dollars, no minimum term.` },
    { question: "Are there reviews from teachers who use SpanishCue?", answer: "Not yet on review sites: SpanishCue launched in 2026 and we do not publish testimonials we cannot back up. What exists are the Preply reviews from Ale's private students, who learned with these lessons. That is why we suggest testing it with your own students before paying for a year." },
  ];
}

function jsonLd(locale: Locale, nowMs: number, faq: { question: string; answer: string }[]) {
  const path = locale === "es" ? WORTH_IT_ES_PATH : WORTH_IT_EN_PATH;
  const url = `${SITE_ORIGIN}${path}`;
  const meta = worthItMeta[locale];
  const offer = (name: string, cents: number, extra: Record<string, unknown> = {}) => ({
    "@type": "Offer",
    name,
    price: amount(cents, "en"),
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: `${SITE_ORIGIN}/pricing`,
    ...extra,
  });
  const guarantee = {
    "@type": "MerchantReturnPolicy",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 30,
    refundType: "https://schema.org/FullRefund",
    returnFees: "https://schema.org/FreeReturn",
  };
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: locale,
      isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
      about: { "@id": `${SITE_ORIGIN}/#app` },
      publisher: organizationRef,
      dateModified: WORTH_IT_MODIFIED,
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "@id": `${url}#product`,
      name: "SpanishCue PRO",
      brand: { "@type": "Brand", name: "SpanishCue" },
      description: locale === "es"
        ? `Acceso completo a las ${SITE_CLASS_COUNT} clases interactivas de SpanishCue, listas para enseñar español de A1 a C2.`
        : `Full access to all ${SITE_CLASS_COUNT} interactive SpanishCue lessons, ready to teach Spanish from A1 to C2.`,
      offers: [
        offer(locale === "es" ? "Pase de un día (24 h, sin renovación)" : "Day pass (24 h, no renewal)", DAY_PASS_CENTS, { url: `${SITE_ORIGIN}${PASS_HREF}` }),
        offer(locale === "es" ? "PRO mensual" : "PRO monthly", MONTHLY_CENTS, { hasMerchantReturnPolicy: guarantee }),
        offer(locale === "es" ? "PRO anual" : "PRO yearly", annualCentsAt(nowMs), { hasMerchantReturnPolicy: guarantee }),
      ],
    },
    faqPageSchema(faq, locale),
  ];
}

export function WorthItPage({ locale, nowMs }: { locale: Locale; nowMs: number }) {
  const es = locale === "es";
  const p = prices(nowMs, locale);
  const faq = buildFaq(locale, p);
  const path = es ? WORTH_IT_ES_PATH : WORTH_IT_EN_PATH;
  return (
    <>
      <main className={styles.page} lang={locale}>
        <div className={styles.shell}>
          {jsonLd(locale, nowMs, faq).map((data, index) => <JsonLd key={index} data={data} />)}
          {es ? <EleTopbar /> : <GrowthTopbar />}
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: es ? "¿Vale la pena?" : "Is it worth it?", href: path }]} />

          <section className={styles.hero}>
            <p className={styles.eyebrow}>{es ? "Respuesta corta" : "Short answer"}</p>
            <h1 className={styles.title}>{es ? "¿Vale la pena SpanishCue? Sí, si enseñas a adultos con pantalla. Empieza por el pase de US$1." : "Is SpanishCue worth it? Yes, if you teach adults on a screen. Start with the US$1 day pass."}</h1>
            <p className={styles.lead}>
              {es
                ? `SpanishCue es una biblioteca de ${SITE_CLASS_COUNT} clases de español interactivas, de A1 a C2, que el profesor abre y comparte en pantalla sin preparar nada. Vale la pena si preparar te lleva más de una hora por semana: el plan mensual (${p.monthly}) se paga con menos de dos horas de preparación ahorradas al mes. La forma de saberlo sin riesgo es usar el pase de un día (${p.pass}, sin renovación) con tus alumnos reales.`
                : `SpanishCue is a library of ${SITE_CLASS_COUNT} interactive Spanish lessons, A1 to C2, that a teacher opens and screen-shares with no prep. It is worth it if prepping takes you more than an hour a week: the monthly plan (${p.monthly}) pays for itself with less than two hours of prep saved a month. The risk-free way to find out is the day pass (${p.pass}, no renewal) with your real students.`}
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href={PASS_HREF}>{es ? `Probar todo un día por ${p.pass}` : `Try everything for a day for ${p.pass}`}</Link>
              <Link className={styles.secondaryButton} href={FREE_CLASS_HREF}>{es ? "Abrir una clase gratis" : "Open a free lesson"}</Link>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="veredicto-title">
            <h2 id="veredicto-title">{es ? "El veredicto, según tu caso" : "The verdict, case by case"}</h2>
            <div className={`${styles.panel} ${styles.tableWrap}`}>
              <table>
                <caption>{es ? "Si SpanishCue vale la pena según el tipo de profesor" : "Whether SpanishCue is worth it by type of teacher"}</caption>
                <thead><tr><th>{es ? "Si tú…" : "If you…"}</th><th>{es ? "Veredicto" : "Verdict"}</th></tr></thead>
                <tbody>
                  <tr><th>{es ? "das clases online a adultos (Preply, italki, Zoom, academia)" : "teach adults online (Preply, italki, Zoom, a school)"}</th><td>{es ? "Vale la pena. Empieza por el pase de un día." : "Worth it. Start with the day pass."}</td></tr>
                  <tr><th>{es ? "tienes alumnos de varios niveles la misma semana" : "have students at several levels in the same week"}</th><td>{es ? "Vale la pena: es donde más preparación ahorra." : "Worth it: this is where it saves the most prep."}</td></tr>
                  <tr><th>{es ? "das pocas clases al mes" : "teach only a few lessons a month"}</th><td>{es ? `Usa la cuenta gratis y el pase de ${p.pass} cuando lo necesites.` : `Use the free account and the ${p.pass} pass when you need it.`}</td></tr>
                  <tr><th>{es ? "das clases a niños o sin pantalla" : "teach children or without a screen"}</th><td>{es ? "No vale la pena: no está hecho para eso." : "Not worth it: it is not built for that."}</td></tr>
                  <tr><th>{es ? "buscas un curso para que el alumno estudie solo" : "want a self-study course for learners"}</th><td>{es ? "No es la mejor opción: las clases suponen un profesor que guía." : "Not the best fit: the lessons assume a teacher guiding them."}</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="cuentas-title">
            <h2 id="cuentas-title">{es ? "Las cuentas: cuánto tiempo tiene que ahorrarte para pagarse" : "The maths: how much time it must save to pay for itself"}</h2>
            <p className={styles.sectionIntro}>{es ? "Precio del plan dividido por lo que cobras por hora. Es aritmética, no una promesa: el tiempo que ahorres depende de cómo preparas hoy." : "Plan price divided by your hourly rate. This is arithmetic, not a promise: the time you save depends on how you prep today."}</p>
            <div className={`${styles.panel} ${styles.tableWrap}`}>
              <table>
                <caption>{es ? "Preparación que el plan tiene que ahorrarte al mes para pagarse" : "Prep time the plan must save you each month to pay for itself"}</caption>
                <thead><tr><th>{es ? "Lo que cobras por hora" : "Your hourly rate"}</th><th>{es ? `Mensual (${p.monthly})` : `Monthly (${p.monthly})`}</th><th>{es ? `Anual (${p.annualPerMonth} al mes)` : `Yearly (${p.annualPerMonth} a month)`}</th></tr></thead>
                <tbody>
                  {HOURLY_RATES.map((rate) => (
                    <tr key={rate}><th>US${rate}</th><td>{breakEven(rate, MONTHLY_CENTS)}</td><td>{breakEven(rate, Math.round(p.annualCents / 12))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>{es ? "Ejemplo: si cobras US$15 la hora, el plan mensual se paga si te ahorra una hora y veinte minutos de preparación en todo el mes. Con el anual, alrededor de media hora." : "Example: at US$15 an hour, the monthly plan pays for itself if it saves you one hour twenty minutes of prep in the whole month. With the yearly plan, about half an hour."}</p>
          </section>

          <section className={styles.section} aria-labelledby="probar-title">
            <h2 id="probar-title">{es ? "Cómo probarlo sin arriesgar dinero, en tres pasos" : "How to test it without risking money, in three steps"}</h2>
            <div className={styles.panel}>
              <ol>
                <li><strong>{es ? "Gratis, sin tarjeta." : "Free, no card."}</strong> {es ? `La cuenta gratis trae ${FREE_PLAN_CLASSES} clases completas y ${FREE_PLAN_3D_WORLDS} mundo 3D, sin límite de tiempo. La clase de indefinido e imperfecto se abre incluso sin cuenta.` : `The free account has ${FREE_PLAN_CLASSES} complete lessons and ${FREE_PLAN_3D_WORLDS} 3D world, with no time limit. The preterite vs imperfect lesson opens even without an account.`}</li>
                <li><strong>{es ? `Un día completo por ${p.pass}.` : `A full day for ${p.pass}.`}</strong> {es ? `El pase abre las ${SITE_CLASS_COUNT} clases durante ${DAY_PASS_HOURS} horas. Es un pago único: no se renueva y no hay cobros después. Elige un día con varias clases y alumnos de distintos niveles.` : `The pass opens all ${SITE_CLASS_COUNT} lessons for ${DAY_PASS_HOURS} hours. It is a single payment: it does not renew and nothing is charged afterwards. Pick a day with several lessons and students at different levels.`}</li>
                <li><strong>{es ? "Si te sirvió, el anual con precio fundador." : "If it worked, the yearly plan at the founder price."}</strong> {es ? `Después del pase, el primer año cuesta ${p.passYear} (te descontamos el dólar) y luego ${p.passThen} al año, en lugar de ${p.annual}. Y tienes 30 días de garantía sobre ese primer pago.` : `After the pass, the first year costs ${p.passYear} (the dollar is discounted) and then ${p.passThen} a year, instead of ${p.annual}. And that first payment has a 30-day guarantee.`}</li>
              </ol>
              <div className={styles.heroActions}>
                <Link className={styles.primaryButton} href={PASS_HREF}>{es ? `Empezar mis ${DAY_PASS_HOURS} horas` : `Start my ${DAY_PASS_HOURS} hours`}</Link>
                <Link className={styles.secondaryButton} href="/pricing">{es ? "Ver todos los precios" : "See all prices"}</Link>
              </div>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="pruebas-title">
            <h2 id="pruebas-title">{es ? "Lo que puedes comprobar tú mismo y lo que todavía no está probado" : "What you can check yourself, and what is not proven yet"}</h2>
            <div className={styles.twoCol}>
              <div className={styles.panel}>
                <h3>{es ? "Comprobable hoy" : "Checkable today"}</h3>
                <ul>
                  <li>{es ? `El catálogo completo de las ${SITE_CLASS_COUNT} clases es público, con nivel y objetivo de cada una.` : `The full catalogue of ${SITE_CLASS_COUNT} lessons is public, with each lesson's level and goal.`}</li>
                  <li>{es ? "Una clase entera se abre sin cuenta: la ves igual que la verá tu alumno." : "A whole lesson opens without an account: you see it exactly as your student will."}</li>
                  <li>{es ? "Precios en dólares, sin permanencia, con garantía de 30 días escrita en la política de reembolsos." : "Prices in US dollars, no minimum term, with the 30-day guarantee written in the refund policy."}</li>
                  <li>{es ? "Las reseñas de Preply de los alumnos de Ale, que aprendieron con estas clases, completas y sin editar." : "The Preply reviews from Ale's students, who learned with these lessons, complete and unedited."}</li>
                </ul>
              </div>
              <div className={styles.panel}>
                <h3>{es ? "Todavía no probado" : "Not proven yet"}</h3>
                <ul>
                  <li>{es ? "No hay reseñas públicas de profesores en sitios de opiniones. SpanishCue es de 2026 y no inventamos testimonios." : "There are no public teacher reviews on review sites yet. SpanishCue launched in 2026 and we do not invent testimonials."}</li>
                  <li>{es ? "No publicamos un estudio de horas ahorradas: por eso la tabla de arriba es aritmética y no una promesa." : "We have not published a study of hours saved: that is why the table above is arithmetic, not a promise."}</li>
                </ul>
                <p>{es ? "Por eso el consejo honesto es el pase de un día: es la prueba que vale más que cualquier reseña." : "So the honest advice is the day pass: it is a better test than any review."}</p>
              </div>
            </div>
            <p>
              {es ? "Más contexto: " : "More context: "}
              <Link className={styles.textLink} href="/spanishcue-reviews">{es ? "reseñas de Preply" : "Preply reviews"}</Link>
              {" · "}
              <Link className={styles.textLink} href="/comparativas">{es ? "comparativas con otras plataformas" : "comparisons with other platforms"}</Link>
              {" · "}
              <Link className={styles.textLink} href="/refunds">{es ? "política de reembolsos" : "refund policy"}</Link>
            </p>
          </section>

          <section className={styles.section} aria-labelledby="faq-title">
            <h2 id="faq-title">{es ? "Preguntas frecuentes antes de pagar" : "Questions before you pay"}</h2>
            <Faq items={faq} />
          </section>

          <p className={styles.sectionIntro}>
            {es ? "Escrita por el equipo de SpanishCue, no es una reseña independiente. Actualizada el 21 de diciembre de 2026." : "Written by the SpanishCue team; this is not an independent review. Updated on December 21, 2026."}
            {" "}
            <Link className={styles.textLink} href={es ? WORTH_IT_EN_PATH : WORTH_IT_ES_PATH} hrefLang={es ? "en" : "es"}>{es ? "Read in English" : "Leer en español"}</Link>
          </p>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
