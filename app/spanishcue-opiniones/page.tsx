import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd } from "../growth/components";
import { faqPageSchema, organizationRef } from "../growth/schema";
import { EleTopbar, eleMetadata } from "../material-ele/components";
import { immersiveWorldGameByLessonId } from "../resource-seo";
import { SITE_ORIGIN } from "../seo";
import {
  FREE_PLAN_3D_WORLDS,
  FREE_PLAN_CLASSES,
  FREE_TRIAL_DAYS,
  MONTHLY_CENTS,
  SITE_CLASS_COUNT,
  amount,
  annualCentsAt,
  usd,
} from "../site-facts";
import preplyReviews from "../preply-reviews.json";
import styles from "../growth/growth.module.css";

const PREPLY_REVIEW_COUNT = preplyReviews.reviews.length;

/**
 * Page for the query «SpanishCue opiniones» (Ale, 2026-12-08: keyword 3 of
 * his SEO queue). Angle: an honest self-assessment. SpanishCue is young and
 * there are no public reviews by teachers yet, so the page says so, quotes
 * three reviews of Ale's private classes (the classes the library comes from)
 * with his fixed disclaimer, and lists strengths and weaknesses plainly.
 * Never invent teacher testimonials, counts or ratings, and no rating markup
 * of any kind.
 *
 * Ale's rules: rioplatense «vos» (exemptions in
 * docs/audits/neutral-spanish-20261003/exemptions.json), at most three body
 * links to spanishcue.com, no third-party links, figures from
 * app/site-facts.ts, reviews never reused from another page of the queue
 * (Hugo, Gustavo, Richard on /spanishcue; Cintia, Kristin, Tammy on
 * /que-es-spanishcue).
 */
export const OPINIONES_PATH = "/spanishcue-opiniones";
export const OPINIONES_MODIFIED = "2026-12-08";

const FREE_CLASS_HREF = "/gramatica/indefinido-e-imperfecto";
const WORLDS_3D = immersiveWorldGameByLessonId.size;
const title = "SpanishCue opiniones: lo bueno, lo flojo y lo que falta";
const description = "Opiniones sobre SpanishCue sin maquillaje: qué dicen los alumnos de Ale, qué hace bien la biblioteca, qué le falta y para quién no conviene.";

const baseMetadata = eleMetadata(OPINIONES_PATH, title, description);
export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, title, description, siteName: "SpanishCue" },
  twitter: { card: "summary_large_image", title, description },
} satisfies Metadata;

type Review = { quote: string; translation: string; name: string; role: string; date: string; tag: string };

/** Verbatim, from Ale's export of his private-student reviews (2024–2026). */
export const opinionesReviews: Review[] = [
  {
    tag: "Sobre el material",
    quote: "SpanishCue is super enthusiastic and very encouraging, but also challenges me. He obviously puts a lot of time and effort into his lessons. Highly recommend!!",
    translation: "SpanishCue es muy entusiasta y te alienta mucho, pero también me exige. Se nota que le dedica mucho tiempo y esfuerzo a sus clases. ¡Lo recomiendo muchísimo!",
    name: "Ava",
    role: "alumna particular",
    date: "febrero de 2024",
  },
  {
    tag: "Sobre el método",
    quote: "I wanted a tutor who has a good structure but at the same time not too old fashioned/dull. SpanishCue is very professional and fun at the same time.",
    translation: "Quería un profesor con una buena estructura, pero que al mismo tiempo no fuera anticuado ni aburrido. SpanishCue es muy profesional y divertido a la vez.",
    name: "Anson",
    role: "alumno particular",
    date: "febrero de 2024",
  },
  {
    tag: "Sobre la progresión",
    quote: "He knows very well how to teach and how to tailor classes according to your level and goals. His classes are never boring and he always makes sure that you are enjoying the learning journey. I started my classes one month ago and I already see lot of progress.",
    translation: "Sabe muy bien cómo enseñar y cómo adaptar las clases a tu nivel y a tus objetivos. Sus clases nunca son aburridas y siempre se asegura de que disfrutes el aprendizaje. Empecé hace un mes y ya veo mucho progreso.",
    name: "Roberta",
    role: "alumna particular",
    date: "enero de 2024",
  },
];

function buildFaq(annual: string) {
  return [
    {
      question: "¿Hay opiniones de profesores que usan SpanishCue?",
      answer: "Todavía no hay reseñas públicas de profesores: SpanishCue es un proyecto de 2026 y preferimos no mostrar opiniones que no podamos respaldar. Lo que sí podés leer son las reseñas de los alumnos particulares de Ale, que hablan de las clases de las que sale la biblioteca.",
    },
    {
      question: "¿SpanishCue es confiable para pagar?",
      answer: "Los pagos se procesan con tarjeta o PayPal a través de proveedores de pago conocidos; SpanishCue no guarda los datos de tu tarjeta. Tenés 30 días desde tu primer pago para pedir la devolución completa de ese pago.",
    },
    {
      question: "¿Cómo me formo mi propia opinión antes de pagar?",
      answer: `Dando clases con ella una semana. La prueba gratis abre todas las clases durante ${FREE_TRIAL_DAYS} días, sin tarjeta y sin renovación; solo pide tu email. Después sigue la cuenta gratis, sin tarjeta, con ${FREE_PLAN_CLASSES} clases completas, entre ellas la de indefinido e imperfecto, y ${FREE_PLAN_3D_WORLDS} mundo 3D.`,
    },
    {
      question: "¿Cuánto cuesta si decido quedarme?",
      answer: `El plan PRO cuesta ${usd(MONTHLY_CENTS, "es")} por mes o ${annual} por año, sin permanencia. Cancelás desde Mi cuenta cuando quieras.`,
    },
    {
      question: "¿En qué casos no te conviene?",
      answer: "Si trabajás sin pantalla, si das clase a niños o si buscás algo para que el alumno estudie solo. En esos tres casos SpanishCue no es la mejor opción, aunque las demás opiniones te convenzan.",
    },
    {
      question: "¿Puedo dejar mi opinión?",
      answer: "Sí. Si usás SpanishCue con tus alumnos, escribinos desde el mail de tu cuenta con lo que te sirvió y lo que no. Las críticas concretas son las que más ayudan a mejorar la biblioteca.",
    },
  ];
}

function jsonLd(nowMs: number) {
  const url = `${SITE_ORIGIN}${OPINIONES_PATH}`;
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
    dateModified: OPINIONES_MODIFIED,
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

export default function SpanishCueOpinionesPage() {
  const nowMs = requestTime();
  const annual = usd(annualCentsAt(nowMs), "es");
  const faq = buildFaq(annual);
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          {jsonLd(nowMs).map((data, index) => <JsonLd key={index} data={data} />)}
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Opiniones", href: OPINIONES_PATH }]} />

          <section className={styles.hero}>
            <p className={styles.eyebrow}>Sin maquillaje</p>
            <h1 className={styles.title}>SpanishCue opiniones: lo que sí está bien, lo que falta y para quién no es</h1>
            <p className={styles.lead}>
              Si buscaste opiniones sobre SpanishCue antes de pagar, hiciste bien. Esta página la escribe el propio equipo de SpanishCue, así que no es una reseña independiente. Por eso la armamos al revés de lo habitual: primero lo que todavía no podemos mostrarte, después lo que sí, y al final los puntos flojos.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="falta-title">
            <h2 id="falta-title">Lo primero: todavía no hay opiniones de profesores en sitios de reseñas</h2>
            <div className={styles.panel}>
              <p>SpanishCue es un proyecto de 2026. La biblioteca tiene {SITE_CLASS_COUNT} clases y se usa con alumnos reales todos los días, pero todavía no junta reseñas públicas de profesores en plataformas de opiniones. Podríamos rellenar este espacio con frases genéricas de «profesores satisfechos». No lo hacemos, porque si las inventáramos no tendrías forma de distinguirlas de las verdaderas.</p>
              <p>Así que si en algún lado ves un número de profesores, estrellas o porcentajes de satisfacción atribuidos a SpanishCue, desconfiá: no salieron de nosotros.</p>
              <p>Lo que sí existe son las opiniones de los alumnos particulares de Ale, el profesor que hace SpanishCue. Son relevantes por una razón concreta: la biblioteca salió de esas clases. Cada secuencia de teoría, práctica, escucha y conversación se probó primero con esos alumnos.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resenas-title">
            <h2 id="resenas-title">Opiniones sobre SpanishCue de los alumnos de Ale</h2>
            <p className={styles.sectionIntro}>Reseñas de alumnos de clases particulares, de 2024 a 2026. Texto sin editar salvo el nombre de la marca.</p>
            <div className={styles.panel}>
              <p>Ale da clases con el nombre SpanishCue, por eso aparece así en las reseñas. Hablan de sus clases particulares, no de la plataforma. Elegimos tres que describen algo que la biblioteca intenta reproducir.</p>
              {opinionesReviews.map((review) => (
                <figure key={review.name} style={{ margin: "18px 0 0" }}>
                  <p className={styles.eyebrow} style={{ margin: "0 0 6px" }}>{review.tag}</p>
                  <blockquote lang="en" style={{ margin: 0, fontStyle: "italic" }}>«{review.quote}»</blockquote>
                  <p style={{ margin: "6px 0 0" }}>({review.translation})</p>
                  <figcaption style={{ margin: "6px 0 0", fontWeight: 700 }}>{review.name}, {review.role}, {review.date}</figcaption>
                </figure>
              ))}
              <p style={{ marginTop: 18 }}>Fijate en lo que se repite: estructura sin aburrimiento, mucho trabajo previo y una exigencia que acompaña el nivel del alumno. Eso es lo que la biblioteca te ahorra preparar. Lo que no te puede dar es la otra mitad de esas reseñas, el trato con el alumno, que sigue dependiendo de vos.</p>
              <p>Ale usó las clases de SpanishCue con esos alumnos. Las {PREPLY_REVIEW_COUNT} reseñas públicas de Preply están completas y sin editar en <Link className={styles.textLink} href="/spanishcue-reviews">SpanishCue reviews</Link>.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="bueno-title">
            <h2 id="bueno-title">Lo que SpanishCue hace bien</h2>
            <div className={styles.panel}>
              <ul>
                <li><strong>La clase está entera.</strong> No es un ejercicio suelto que tenés que rodear con otra cosa. Cada clase va de la teoría al cierre oral, en orden, y dura alrededor de una hora.</li>
                <li><strong>Está hecha para la pantalla.</strong> Letra grande, un paso por vez y ejercicios que se corrigen solos. En una videollamada se lee bien; un PDF impreso escaneado, no.</li>
                <li><strong>Hace hablar al alumno.</strong> Las preguntas de conversación salen del tema gramatical y van a la vida del alumno: opiniones, recuerdos, planes. Es la parte que más cuesta preparar a último momento.</li>
                <li><strong>Cubre todos los niveles.</strong> Desde principiantes absolutos hasta C2, con apoyo en inglés que se activa solo en el nivel inicial.</li>
                <li><strong>Tiene algo distinto.</strong> Los {WORLDS_3D} mundos 3D son clases de conversación en una escena que el alumno recorre. No son imprescindibles, pero cambian el ritmo de una clase cuando el alumno está cansado de ejercicios.</li>
                <li><strong>Se prueba sin dar la tarjeta.</strong> Podés usar una clase con un alumno real antes de decidir. Si no te convence, no perdiste nada.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="flojo-title">
            <h2 id="flojo-title">Lo flojo, dicho por nosotros</h2>
            <div className={styles.panel}>
              <p>Toda herramienta tiene límites. Estos son los de SpanishCue, sin rodeos.</p>
              <ul>
                <li><strong>Depende de una pantalla.</strong> Si das clase en un aula sin proyector o solo con papel, vas a aprovechar una parte chica de la biblioteca.</li>
                <li><strong>No es para niños.</strong> Los temas, las preguntas y el ritmo están pensados para adultos. Con un grupo de primaria no funciona.</li>
                <li><strong>No reemplaza al profesor.</strong> Un alumno solo puede practicar, pero la clase supone a alguien que guíe, corrija y converse. Si buscás un curso autónomo, hay opciones más adecuadas.</li>
                <li><strong>No prepara exámenes oficiales.</strong> Las clases toman el MCER y el Plan Curricular del Instituto Cervantes como referencia, pero no siguen el formato de ningún examen.</li>
                <li><strong>Es joven.</strong> La biblioteca crece cada semana y todavía hay temas que esperan su clase. Si tu programa pide algo muy específico, conviene que revises el catálogo antes de pagar el anual.</li>
                <li><strong>El precio está en dólares.</strong> Según tu país, el cambio y los impuestos de tu tarjeta pueden subir un poco el monto final.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="precio-title">
            <h2 id="precio-title">El precio, para que lo compares</h2>
            <div className={styles.panel}>
              <p>La cuenta gratis no pide tarjeta e incluye {FREE_PLAN_CLASSES} clases y {FREE_PLAN_3D_WORLDS} mundo 3D. El plan PRO abre toda la biblioteca por {usd(MONTHLY_CENTS, "es")} al mes o {annual} al año, sin permanencia, con tarjeta o PayPal. Tenés 30 días desde tu primer pago para pedir la devolución completa de ese pago. Los planes completos están en <Link className={styles.textLink} href="/pricing">la página de precios</Link>.</p>
              <p>Una forma de evaluarlo: pensá cuántas horas de preparación te lleva una clase nueva y cuánto vale tu hora. Si el plan mensual te ahorra una sola hora de preparación al mes, ya se pagó.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="para-quien-title">
            <h2 id="para-quien-title">Para quién sí y para quién no</h2>
            <div className={styles.panel}>
              <h3>Sí, si…</h3>
              <ul>
                <li>Das clases de español a adultos, online o con proyector.</li>
                <li>Preparar te lleva más tiempo que dar la clase.</li>
                <li>Tenés alumnos de varios niveles en la misma semana.</li>
                <li>Querés que tus alumnos hablen más y que vos expliques menos.</li>
              </ul>
              <h3 style={{ marginTop: 18 }}>No, si…</h3>
              <ul>
                <li>Das clase a niños.</li>
                <li>Trabajás sin pantalla.</li>
                <li>Buscás un curso para que el alumno aprenda solo.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="faq-title">
            <h2 id="faq-title">Preguntas frecuentes sobre las opiniones de SpanishCue</h2>
            <Faq items={faq} />
          </section>

          <section className={styles.section} aria-labelledby="cierre-title">
            <h2 id="cierre-title">La opinión que más vale es la tuya</h2>
            <div className={styles.panel}>
              <p>Ninguna reseña, tampoco esta página, reemplaza dar una clase con tu próximo alumno. Abrí la de <Link className={styles.textLink} href={FREE_CLASS_HREF}>indefinido e imperfecto</Link>, que no pide cuenta, y usala tal cual. Si después de esa hora pensás que te ahorra trabajo, la <Link className={styles.textLink} href="/">biblioteca completa</Link> sigue la misma lógica en cada nivel.</p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryButton} href={FREE_CLASS_HREF}>Abrir la clase gratis</Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
