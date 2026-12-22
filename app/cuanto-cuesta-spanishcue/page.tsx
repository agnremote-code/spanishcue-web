import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd } from "../growth/components";
import { faqPageSchema, organizationRef } from "../growth/schema";
import { EleTopbar, eleMetadata } from "../material-ele/components";
import { immersiveWorldGameByLessonId } from "../resource-seo";
import { SITE_ORIGIN } from "../seo";
import {
  ANNUAL_CENTS,
  FOUNDER_LIMIT,
  FREE_PLAN_3D_WORLDS,
  FREE_PLAN_CLASSES,
  FREE_TRIAL_DAYS,
  MONTHLY_CENTS,
  FOUNDER_ANNUAL_CENTS,
  POST_FOUNDER_ANNUAL_CENTS,
  SITE_CLASS_COUNT,
  amount,
  annualCentsAt,
  founderClosesLabel,
  founderPriceOpen,
  usd,
  DAY_PASS_CENTS,
  DAY_PASS_HOURS,
} from "../site-facts";
import { ANNUAL_PASS_CENTS, ANNUAL_PASS_THEN_CENTS } from "../promo-config";
import styles from "../growth/growth.module.css";
import ele from "../material-ele/material-ele.module.css";

/**
 * Page for the query «cuánto cuesta SpanishCue» (Ale, 2026-12-08: keyword 4
 * of his SEO queue). Angle: the price with the arithmetic done (per month,
 * per class, versus an hour of preparation), what is free, what PRO adds,
 * the founder deadline, refunds and cancelling. Only free, monthly and
 * annual are shown (Ale, 2026-12-08: «dejá solo mensual y anual»).
 * Every figure comes from app/site-facts.ts and follows the server clock,
 * because the annual price changes when the founder price closes.
 *
 * Ale's rules: rioplatense «vos» (exemptions in
 * docs/audits/neutral-spanish-20261003/exemptions.json), at most three body
 * links to spanishcue.com, no third-party links, three verbatim reviews of
 * his private classes with his disclaimer, never reused from another page of
 * the queue, and no rating markup of any kind.
 */
export const PRECIO_PATH = "/cuanto-cuesta-spanishcue";
export const PRECIO_MODIFIED = "2026-12-10";

const FREE_CLASS_HREF = "/gramatica/indefinido-e-imperfecto";
const WORLDS_3D = immersiveWorldGameByLessonId.size;
const title = "Cuánto cuesta SpanishCue: precios y cuentas claras";
const description = "Cuánto cuesta SpanishCue: gratis sin tarjeta, PRO mensual o anual en dólares, cuánto sale por clase, garantía de 30 días y cómo cancelar.";

const baseMetadata = eleMetadata(PRECIO_PATH, title, description);
export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, title, description, siteName: "SpanishCue" },
  twitter: { card: "summary_large_image", title, description },
} satisfies Metadata;

type Review = { quote: string; translation: string; name: string; role: string; date: string; tag: string };

/** Verbatim, from Ale's export of his private-student reviews (2024–2026). */
export const precioReviews: Review[] = [
  {
    tag: "Sobre el material",
    quote: "The lessons with SpanishCue are great. He is always prepared and provides much value during the lesson",
    translation: "Las clases con SpanishCue son geniales. Siempre viene preparado y aporta mucho valor durante la clase.",
    name: "Dimitrios",
    role: "alumno particular",
    date: "junio de 2025",
  },
  {
    tag: "Sobre el método",
    quote: "SpanishCue is a great teacher! He will challenge you to do your best very nicely, and you can see he wants you to improve. I enjoy our classes, he is always well prepared and has a great attitude.",
    translation: "¡SpanishCue es un gran profesor! Te exige que des lo mejor de una manera muy amable, y se nota que quiere que mejores. Disfruto nuestras clases; siempre viene bien preparado y tiene muy buena actitud.",
    name: "Chris",
    role: "alumno particular",
    date: "diciembre de 2024",
  },
  {
    tag: "Sobre la progresión",
    quote: "I have been learning Spanish with SpanishCue now for awhile and each lesson just gets better. I am learning so much each week and every lesson I have a great time. Highly recommend",
    translation: "Hace un tiempo que aprendo español con SpanishCue y cada clase es mejor que la anterior. Aprendo muchísimo cada semana y la paso muy bien en todas las clases. Lo recomiendo mucho.",
    name: "Oscar",
    role: "alumno particular",
    date: "octubre de 2025",
  },
];

function prices(nowMs: number) {
  const annualCents = annualCentsAt(nowMs);
  const open = founderPriceOpen(nowMs);
  return {
    open,
    annualCents,
    annual: usd(annualCents, "es"),
    monthly: usd(MONTHLY_CENTS, "es"),
    yearOfMonthly: usd(MONTHLY_CENTS * 12, "es"),
    annualPerMonth: usd(Math.round(annualCents / 12), "es"),
    annualPerClass: usd(Math.round(annualCents / SITE_CLASS_COUNT), "es"),
    saving: Math.round((1 - annualCents / (12 * MONTHLY_CENTS)) * 100),
  };
}

function buildFaq(p: ReturnType<typeof prices>) {
  return [
    {
      question: "¿Cuánto cuesta SpanishCue por mes?",
      answer: `El plan PRO mensual cuesta ${p.monthly} por mes. Si pagás el anual (${p.annual}), sale ${p.annualPerMonth} por mes.`,
    },
    {
      question: "¿Hay una versión gratis?",
      answer: `Sí. La cuenta gratis no pide tarjeta, no vence e incluye ${FREE_PLAN_CLASSES} clases completas y ${FREE_PLAN_3D_WORLDS} mundo 3D de conversación.`,
    },
    {
      question: "¿Puedo probar todo antes de suscribirme?",
      answer: `Sí, y gratis: la prueba de ${FREE_TRIAL_DAYS} días abre toda la biblioteca, sin tarjeta y sin renovación; solo pide tu email. También está el pase de un día: ${usd(DAY_PASS_CENTS, "es")}, ${DAY_PASS_HOURS} horas con toda la biblioteca, pago único y sin renovación. Con el pase, el anual te queda en ${usd(ANNUAL_PASS_CENTS, "es")} el primer año (te descontamos el dólar) y ${usd(ANNUAL_PASS_THEN_CENTS, "es")} después.`,
    },
    {
      question: "¿Tiene permanencia o letra chica?",
      answer: "No hay permanencia. El mensual se renueva cada mes y el anual cada año, hasta que cancelás desde Mi cuenta. No hay costos de alta ni cargos extra.",
    },
    {
      question: "¿Qué pasa si pago y no me sirve?",
      answer: "Tenés 30 días desde tu primer pago para pedir la devolución completa de ese pago. Escribís a soporte desde el mail de tu cuenta y se reintegra por el mismo medio, tarjeta o PayPal. La garantía cubre el primer pago de cada cuenta.",
    },
    {
      question: "¿Puedo pagar con PayPal?",
      answer: "Sí, el plan mensual. El anual se paga con tarjeta de crédito o débito. En los dos casos el cobro es en dólares estadounidenses.",
    },
    {
      question: "¿Si el precio sube, me cobran más en la renovación?",
      answer: `No. El precio con el que te suscribís se mantiene en cada renovación mientras la suscripción siga activa. Por eso quien entra al anual a ${usd(FOUNDER_ANNUAL_CENTS, "es")} antes del ${founderClosesLabel()} lo conserva aunque después el anual nuevo cueste ${usd(POST_FOUNDER_ANNUAL_CENTS, "es")}.`,
    },
  ];
}

function jsonLd(nowMs: number) {
  const url = `${SITE_ORIGIN}${PRECIO_PATH}`;
  const returnPolicy = {
    "@type": "MerchantReturnPolicy",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 30,
    refundType: "https://schema.org/FullRefund",
    returnFees: "https://schema.org/FreeReturn",
    description: "Garantía de 30 días sobre el primer pago de cada cuenta.",
  };
  const offer = (name: string, cents: number, unit: string, duration: string) => ({
    "@type": "Offer",
    name,
    price: amount(cents, "en"),
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: `${SITE_ORIGIN}/pricing`,
    hasMerchantReturnPolicy: returnPolicy,
    priceSpecification: { "@type": "UnitPriceSpecification", price: amount(cents, "en"), priceCurrency: "USD", unitText: unit, billingDuration: duration },
  });
  const paid = [offer("SpanishCue PRO mensual", MONTHLY_CENTS, "mes", "P1M"), offer("SpanishCue PRO anual", annualCentsAt(nowMs), "año", "P1Y")];
  const free = { "@type": "Offer", name: "Cuenta gratis", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock", url: `${SITE_ORIGIN}${FREE_CLASS_HREF}` };
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "es",
    isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
    about: { "@id": `${url}#app` },
    dateModified: PRECIO_MODIFIED,
  };
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: "SpanishCue",
        url: SITE_ORIGIN,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        inLanguage: ["es", "en"],
        description: `Biblioteca de ${SITE_CLASS_COUNT} clases de español interactivas y listas para enseñar, de A1 a C2, para profesores de español como lengua extranjera.`,
        audience: { "@type": "EducationalAudience", educationalRole: "teacher" },
        publisher: organizationRef,
        offers: [free, ...paid],
      },
      {
        "@type": "Product",
        "@id": `${url}#product`,
        name: "SpanishCue PRO",
        brand: { "@type": "Brand", name: "SpanishCue" },
        description: `Acceso completo a las ${SITE_CLASS_COUNT} clases de SpanishCue, con ${WORLDS_3D} mundos 3D de conversación y comprensión auditiva.`,
        offers: paid,
      },
    ],
  };
  return [webPage, graph];
}

/** Server clock at request time: the founder price closes by date, so the copy follows the clock. */
function requestTime() {
  return Date.now();
}

export default function CuantoCuestaSpanishCuePage() {
  const nowMs = requestTime();
  const p = prices(nowMs);
  const faq = buildFaq(p);
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          {jsonLd(nowMs).map((data, index) => <JsonLd key={index} data={data} />)}
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Cuánto cuesta", href: PRECIO_PATH }]} />

          <section className={styles.hero}>
            <p className={styles.eyebrow}>Precios con la cuenta hecha</p>
            <h1 className={styles.title}>Cuánto cuesta SpanishCue: {p.monthly} al mes o {p.annual} al año</h1>
            <p className={styles.lead}>
              SpanishCue, la biblioteca de {SITE_CLASS_COUNT} clases interactivas para enseñar español, cuesta {p.annual} al año con el plan PRO anual ({p.annualPerMonth} por mes, unos {p.annualPerClass} por clase) o {p.monthly} al mes sin permanencia. La cuenta gratis no pide tarjeta e incluye {FREE_PLAN_CLASSES} clases completas. Todo pago tiene 30 días de garantía.
            </p>
            <p className={styles.lead}>
              Abajo están las cuentas por clase y por hora de preparación, qué cambia entre gratis y PRO{p.open ? `, la fecha en que el anual sube a ${usd(POST_FOUNDER_ANNUAL_CENTS, "es")}` : ""} y qué pasa si te arrepentís.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/pricing#anual">Quiero el anual a {p.annual}</Link>
              <Link className={styles.secondaryButton} href={FREE_CLASS_HREF}>Probar una clase gratis</Link>
            </div>
          </section>

          <section className={styles.section} id="en-pocas-palabras" aria-labelledby="resumen-title">
            <h2 id="resumen-title">Cuánto cuesta SpanishCue, en una tabla</h2>
            <div className={styles.panel}>
              <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead>
                  <tr><th scope="col">Plan</th><th scope="col">Precio</th><th scope="col">Qué incluye</th></tr>
                </thead>
                <tbody>
                  <tr><td>Gratis</td><td>US$0, sin tarjeta</td><td>{FREE_PLAN_CLASSES} clases completas y {FREE_PLAN_3D_WORLDS} mundo 3D</td></tr>
                  <tr><td>PRO mensual</td><td>{p.monthly} por mes</td><td>Las {SITE_CLASS_COUNT} clases y los {WORLDS_3D} mundos 3D</td></tr>
                  <tr><td>PRO anual</td><td>{p.annual} por año</td><td>Lo mismo que el mensual, {p.saving}% más barato</td></tr>
                </tbody>
              </table>
              </div>
              <p style={{ marginTop: 14 }}>Los dos planes PRO abren exactamente lo mismo. La única diferencia es cada cuánto pagás y cuánto ahorrás.</p>
              <p>El anual cuesta {p.saving}% menos que doce meses del mensual.</p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryButton} href="/pricing#anual">Elegir el anual</Link>
              </div>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="cuentas-title">
            <h2 id="cuentas-title">Las cuentas: cuánto sale por mes, por clase y por hora</h2>
            <div className={styles.panel}>
              <p><strong>Por mes.</strong> Doce meses del plan mensual suman {p.yearOfMonthly}. El anual cuesta {p.annual}, que repartido en doce meses da {p.annualPerMonth} por mes.</p>
              <p><strong>Por clase.</strong> Con el anual, cada una de las {SITE_CLASS_COUNT} clases de la biblioteca te sale unos {p.annualPerClass}. Y no se gastan: una clase la podés dar con todos los alumnos que quieras, todas las veces que quieras.</p>
              <p><strong>Por hora de preparación.</strong> Esta es la cuenta que más importa. Pensá cuánto tardás en armar una clase nueva desde cero: buscar el tema, juntar ejemplos, hacer las diapositivas, pensar las preguntas del final. Si son dos horas y cobrás tus clases a quince dólares, cada clase que no preparás te ahorra treinta. Con que SpanishCue te ahorre una sola preparación por mes, el plan mensual ya se pagó.</p>
              <p>No hace falta usarlo todos los días para que convenga. Alcanza con usarlo para las clases que más tiempo te llevan: un tema nuevo, un nivel que das poco, un alumno que pide conversación sobre algo puntual.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="gratis-title">
            <h2 id="gratis-title">Qué tenés gratis y qué abre PRO</h2>
            <div className={styles.panel}>
              <h3>Gratis, para siempre</h3>
              <ul>
                <li>{FREE_PLAN_CLASSES} clases completas y {FREE_PLAN_3D_WORLDS} mundo 3D de conversación, con tu cuenta y sin tarjeta.</li>
                <li>La clase de <Link className={styles.textLink} href={FREE_CLASS_HREF}>indefinido e imperfecto (A2)</Link>, que se abre entera con la cuenta gratis.</li>
                <li>El conjugador, las fichas gratis con soluciones y el material ELE abierto.</li>
              </ul>
              <h3 style={{ marginTop: 18 }}>Con PRO</h3>
              <ul>
                <li>Las {SITE_CLASS_COUNT} clases: gramática, conversación, escucha, fonética y vocabulario, desde principiantes absolutos hasta C2.</li>
                <li>Los {WORLDS_3D} mundos 3D, cada uno con modo de conversación y modo de comprensión auditiva.</li>
                <li>Las clases nuevas que se suman cada semana, sin pagar más.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="fundador-title">
            <h2 id="fundador-title">El precio fundador y la fecha que conviene saber</h2>
            <div className={styles.panel}>
              {p.open ? (
                <>
                  <p>Hoy el anual está a {usd(FOUNDER_ANNUAL_CENTS, "es")}, precio fundador. Vale para las primeras {FOUNDER_LIMIT.toLocaleString("es-AR")} suscripciones y hasta el {founderClosesLabel()}, lo que llegue primero. Desde esa fecha, el anual nuevo pasa a {usd(POST_FOUNDER_ANNUAL_CENTS, "es")}.</p>
                  <p>Quien se suscribe a {usd(FOUNDER_ANNUAL_CENTS, "es")} conserva ese precio en cada renovación, aunque el anual nuevo cueste más. Si ya sabés que vas a usar SpanishCue todo el año, esa es la diferencia concreta entre entrar ahora o después.</p>
                </>
              ) : (
                <p>El precio fundador de {usd(FOUNDER_ANNUAL_CENTS, "es")} cerró el {founderClosesLabel()}. Hoy el anual cuesta {p.annual}. Quienes se suscribieron antes conservan su precio en cada renovación.</p>
              )}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="garantia-title">
            <h2 id="garantia-title">Pagos, garantía y cancelación</h2>
            <div className={styles.panel}>
              <p><strong>Cómo pagás.</strong> El mensual, con tarjeta o con PayPal. El anual, con tarjeta. El cobro es en dólares; según tu país, tu banco puede sumar el cambio y algún impuesto.</p>
              <p><strong>Garantía.</strong> Tenés 30 días desde tu primer pago para pedir la devolución completa de ese pago, sin explicar por qué. La garantía cubre el primer pago de cada cuenta.</p>
              <p><strong>Cancelación.</strong> Cancelás desde Mi cuenta. Se frenan las renovaciones y el acceso sigue hasta que termina el período que pagaste. Ojo con un detalle: el precio fundador se conserva mientras la suscripción siga activa; si cancelás y volvés más adelante, pagás el precio de ese momento.</p>
              <p>Los detalles de cada plan y el botón para contratar están en <Link className={styles.textLink} href="/pricing">la página de precios</Link>.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resenas-title">
            <h2 id="resenas-title">Qué estás pagando, según los alumnos de Ale</h2>
            <p className={styles.sectionIntro}>Reseñas de alumnos de clases particulares, de 2024 a 2026. Texto sin editar salvo el nombre de la marca.</p>
            <div className={styles.panel}>
              <p>La biblioteca sale de las clases particulares de Ale, el profesor que hace SpanishCue. Estas opiniones son de sus alumnos y hablan de esas clases, no de la plataforma, pero describen lo que pagás con PRO: clases preparadas de antemano, que exigen sin aburrir.</p>
              {precioReviews.map((review) => (
                <figure key={review.name} style={{ margin: "18px 0 0" }}>
                  <p className={styles.eyebrow} style={{ margin: "0 0 6px" }}>{review.tag}</p>
                  <blockquote lang="en" style={{ margin: 0, fontStyle: "italic" }}>«{review.quote}»</blockquote>
                  <p style={{ margin: "6px 0 0" }}>({review.translation})</p>
                  <figcaption style={{ margin: "6px 0 0", fontWeight: 700 }}>{review.name}, {review.role}, {review.date}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="para-quien-title">
            <h2 id="para-quien-title">Para quién vale lo que cuesta y para quién no</h2>
            <div className={styles.panel}>
              <h3>Vale la pena si…</h3>
              <ul>
                <li>Das varias clases por semana a adultos, online o con proyector.</li>
                <li>Preparar te come horas que no cobrás.</li>
                <li>Tenés alumnos de distintos niveles y temas a la vez.</li>
              </ul>
              <h3 style={{ marginTop: 18 }}>No vale la pena si…</h3>
              <ul>
                <li>Das una clase por mes: con la cuenta gratis probablemente te alcanza.</li>
                <li>Das clase a niños o sin pantalla.</li>
                <li>Buscás un curso para que el alumno aprenda solo.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="faq-title">
            <h2 id="faq-title">Preguntas frecuentes sobre cuánto cuesta SpanishCue</h2>
            <Faq items={faq} />
          </section>

          <section className={styles.section} aria-labelledby="cierre-title">
            <h2 id="cierre-title">Probalo antes de pagar un dólar</h2>
            <div className={styles.panel}>
              <p>La forma más honesta de saber si vale lo que cuesta es usarlo una semana entera: la prueba gratis abre todas las clases {FREE_TRIAL_DAYS} días, sin tarjeta y sin renovación. Después sigue la cuenta gratis, que no pide tarjeta y trae {FREE_PLAN_CLASSES} clases y un mundo 3D. Si después de eso decidís pagar, tenés 30 días de garantía.</p>
              <div className={styles.heroActions}>
                <Link className={`${styles.primaryButton} trial-cta`} href="/prueba" data-placement="cuanto_cuesta_cierre_trial">Probar {FREE_TRIAL_DAYS} días gratis, sin tarjeta</Link>
                <Link className={styles.secondaryButton} href="/pricing#anual">Quiero el anual a {p.annual}</Link>
                <Link className={styles.secondaryButton} href={FREE_CLASS_HREF}>Abrir la clase gratis</Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
