import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd } from "../growth/components";
import { faqPageSchema, organizationRef } from "../growth/schema";
import { EleTopbar, eleMetadata } from "../material-ele/components";
import { MATERIAL_ELE_PATH } from "../material-ele/data";
import { FICHAS_GRATIS_PATH, fichasGratis } from "../material-ele/fichas-gratis";
import { indiceCount } from "../material-ele/indice";
import { temaPages } from "../material-ele/temas";
import { immersiveWorldGameByLessonId } from "../resource-seo";
import { SITE_ORIGIN } from "../seo";
import {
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
 * Page for the query «materiales ELE para profesores» (Ale, 2026-12-08:
 * keyword 5 of his SEO queue). Angle: the kit a Spanish teacher actually
 * needs, by job (explain, practise, listen, talk, assign homework, review),
 * what makes each piece good, and which parts are free. Different from
 * /mejor-material-para-profesores-de-ele, which sorts options by teaching
 * situation. /ele-recursos-profesores is an ads landing and stays untouched.
 *
 * Ale's rules: rioplatense «vos» (exemptions in
 * docs/audits/neutral-spanish-20261003/exemptions.json), at most three body
 * links to spanishcue.com, no third-party links or competitors, figures from
 * app/site-facts.ts and the catalog, three verbatim reviews of his private
 * classes with his disclaimer, never reused, no rating markup of any kind.
 */
export const MATERIALES_PATH = "/materiales-ele-para-profesores";
export const MATERIALES_MODIFIED = "2026-12-08";

const FREE_CLASS_HREF = "/gramatica/indefinido-e-imperfecto";
const WORLDS_3D = immersiveWorldGameByLessonId.size;
const title = "Materiales ELE para profesores: el kit completo";
const description = "Materiales ELE para profesores: qué necesitás para explicar, practicar, escuchar y hacer hablar, qué hace bueno a cada uno y qué tenés gratis.";

const baseMetadata = eleMetadata(MATERIALES_PATH, title, description);
export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, title, description, siteName: "SpanishCue" },
  twitter: { card: "summary_large_image", title, description },
} satisfies Metadata;

type Review = { quote: string; translation: string; name: string; role: string; date: string; tag: string };

/** Verbatim, from Ale's export of his private-student reviews (2024–2026). */
export const materialesReviews: Review[] = [
  {
    tag: "Sobre el material",
    quote: "SpanishCue is great, very upbeat, always super positive and he uses a lot of interactive exercises!! :)",
    translation: "SpanishCue es genial, muy enérgico, siempre súper positivo, ¡y usa muchísimos ejercicios interactivos! :)",
    name: "Nazli",
    role: "alumna particular",
    date: "julio de 2024",
  },
  {
    tag: "Sobre el método",
    quote: "The tutor is excellent. As a beginner, I like that he explains things in different ways and repeats new material, which helps me learn faster. He corrects my pronunciation and always answers my questions quickly.",
    translation: "El profesor es excelente. Como principiante, me gusta que explique las cosas de distintas maneras y que repita lo nuevo, porque me ayuda a aprender más rápido. Corrige mi pronunciación y siempre responde mis preguntas enseguida.",
    name: "Al",
    role: "alumno particular",
    date: "septiembre de 2025",
  },
  {
    tag: "Sobre la progresión",
    quote: "SpanishCue is the best! I already feel less shy speaking. He's calm and patient too.",
    translation: "¡SpanishCue es el mejor! Ya me da menos vergüenza hablar. Además es tranquilo y paciente.",
    name: "Jess",
    role: "alumna particular",
    date: "enero de 2025",
  },
];

/** The six jobs a teacher's material has to cover. */
const kit: { job: string; good: string; trap: string }[] = [
  {
    job: "Para explicar",
    good: "Una regla corta, con ejemplos en contexto y los errores típicos a la vista. En pantalla, una idea por vez.",
    trap: "La tabla gigante que el alumno mira sin leer, o la explicación que solo funciona si vos la decís en voz alta.",
  },
  {
    job: "Para practicar",
    good: "Ejercicios que van de controlados a abiertos y que se corrigen en el momento, para que el error no quede flotando.",
    trap: "Veinte huecos iguales seguidos. El alumno acierta por patrón, no porque entendió.",
  },
  {
    job: "Para escuchar",
    good: "Audios cortos con voces naturales, una tarea clara antes de darle play y preguntas que no se responden copiando una palabra.",
    trap: "El audio largo sin propósito, que el alumno escucha esperando que termine.",
  },
  {
    job: "Para hacer hablar",
    good: "Preguntas abiertas que salen del tema y llegan a la vida del alumno, juegos de rol con una situación real y algo para negociar.",
    trap: "«¿Te gusta viajar?». Se responde con sí o no y la conversación muere ahí.",
  },
  {
    job: "Para la tarea",
    good: "Algo breve y con sentido: escribir un mensaje, repasar los verbos que falló, preparar dos preguntas para la próxima clase.",
    trap: "Una ficha extra igual a la de la clase, que nadie corrige.",
  },
  {
    job: "Para repasar",
    good: "Volver a lo que el alumno falló, espaciado en el tiempo, hasta que sale solo.",
    trap: "Repasar todo de nuevo, también lo que ya sabe.",
  },
];

function buildFaq(annual: string) {
  return [
    {
      question: "¿Qué materiales ELE necesita un profesor para empezar?",
      answer: "Con material para explicar, practicar, escuchar y hacer hablar ya podés dar una clase completa. Si das clase online, que todo se vea bien en pantalla compartida es tan importante como el contenido.",
    },
    {
      question: "¿Hay materiales ELE gratis que sirvan de verdad?",
      answer: `Sí. En SpanishCue tenés ${fichasGratis.length} fichas completas con soluciones, un conjugador de más de 1.200 verbos y ${FREE_PLAN_CLASSES} clases enteras en la cuenta gratis, sin tarjeta.`,
    },
    {
      question: "¿Sirven para clases online?",
      answer: "Sí. Las clases se abren en el navegador y se comparten en Zoom, Meet o Teams como cualquier pestaña. Las fichas también tienen versión en PDF para imprimir.",
    },
    {
      question: "¿Cuánto cuesta el material completo?",
      answer: `El plan PRO abre las ${SITE_CLASS_COUNT} clases por ${usd(MONTHLY_CENTS, "es")} al mes o ${annual} al año, sin permanencia.`,
    },
    {
      question: "¿Puedo pedir la devolución si no me sirve?",
      answer: "Sí. Tenés 30 días desde tu primer pago para pedir la devolución completa de ese pago. La garantía cubre el primer pago de cada cuenta.",
    },
    {
      question: "¿Los materiales siguen el MCER?",
      answer: "Sí. Están ordenados de principiantes absolutos a C2 con el MCER y el Plan Curricular del Instituto Cervantes como referencia. No preparan el formato de ningún examen oficial.",
    },
  ];
}

function jsonLd(nowMs: number) {
  const url = `${SITE_ORIGIN}${MATERIALES_PATH}`;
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
    dateModified: MATERIALES_MODIFIED,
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

export default function MaterialesElePage() {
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
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Materiales ELE para profesores", href: MATERIALES_PATH }]} />

          <section className={styles.hero}>
            <p className={styles.eyebrow}>El kit del profe de español</p>
            <h1 className={styles.title}>Materiales ELE para profesores: qué necesitás de verdad para una clase completa</h1>
            <p className={styles.lead}>
              Hay miles de materiales ELE dando vueltas y la mayoría resuelve una sola parte de la clase. Esta guía ordena el kit por tareas: qué material necesitás para explicar, practicar, escuchar, hacer hablar, dejar tarea y repasar, qué hace bueno a cada uno y qué parte podés tener gratis.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="kit-title">
            <h2 id="kit-title">Los materiales ELE que todo profesor necesita, por tarea</h2>
            <div className={styles.panel}>
              <p>Una clase de idiomas que funciona tiene seis momentos, aunque no siempre en el mismo orden. Para cada uno hay un tipo de material que ayuda y uno que estorba. Revisá tu carpeta con esta lista: lo que falte es lo que te hace preparar a último momento.</p>
              {kit.map((item) => (
                <div key={item.job} style={{ marginTop: 16 }}>
                  <h3>{item.job}</h3>
                  <p><strong>Qué lo hace bueno.</strong> {item.good}</p>
                  <p><strong>La trampa.</strong> {item.trap}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="sueltos-title">
            <h2 id="sueltos-title">El problema de los materiales sueltos</h2>
            <div className={styles.panel}>
              <p>Casi todo profesor de ELE tiene una carpeta llena: fichas de un sitio, audios de otro, presentaciones propias, preguntas anotadas en un cuaderno. Cada pieza puede ser buena. El problema es armarlas cada vez.</p>
              <p>Juntar una explicación de un lado, ejercicios de otro y un audio de un tercero lleva tiempo, y el resultado casi nunca encaja del todo: el vocabulario de la ficha no es el del audio, el nivel de las preguntas no coincide con el de la teoría, el formato cambia en cada pantalla. El alumno lo nota, aunque no lo diga.</p>
              <p>Por eso conviene pensar en dos capas. Una capa de materiales completos, donde las seis tareas ya vienen conectadas alrededor del mismo tema y el mismo nivel. Y otra capa de materiales sueltos para cubrir lo puntual: una ficha extra para un alumno que necesita más práctica, un audio sobre un tema que pidió.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="gratis-title">
            <h2 id="gratis-title">Qué materiales ELE tenés gratis en SpanishCue</h2>
            <div className={styles.panel}>
              <p>La capa suelta la podés armar sin pagar nada. En SpanishCue está abierta para cualquier profesor:</p>
              <ul>
                <li><strong>{fichasGratis.length} fichas completas con soluciones</strong>, de A1 a C2, para imprimir o compartir. Están en <Link className={styles.textLink} href={FICHAS_GRATIS_PATH}>fichas ELE gratis</Link>.</li>
                <li><strong>Un índice de {temaPages.length} temas</strong> con explicación, ejemplos y ejercicios, y {indiceCount.toLocaleString("es-AR")} páginas de material ELE ordenadas por tema y nivel en <Link className={styles.textLink} href={MATERIAL_ELE_PATH}>el material ELE abierto</Link>.</li>
                <li><strong>Un conjugador de más de 1.200 verbos</strong>, con las formas del voseo, y un entrenador de verbos para la tarea.</li>
                <li><strong>{FREE_PLAN_CLASSES} clases completas y {FREE_PLAN_3D_WORLDS} mundo 3D</strong> en la cuenta gratis, sin tarjeta, para probar la capa completa con un alumno real.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="pro-title">
            <h2 id="pro-title">Y la capa completa: clases listas para dar</h2>
            <div className={styles.panel}>
              <p>La capa completa es la biblioteca de SpanishCue: {SITE_CLASS_COUNT} clases donde las seis tareas ya están conectadas. Cada clase de gramática pasa por las mismas etapas (entender, explorar, practicar, escuchar, conversar, escribir y cerrar) y está hecha para verse en una pantalla compartida. Las de conversación traen vocabulario, preguntas que van de lo concreto a lo personal y juegos de rol.</p>
              <p>A eso se suman {WORLDS_3D} mundos 3D: clases de conversación en una escena que el alumno recorre, con un modo de comprensión auditiva en el mismo mundo. No reemplazan a las otras clases; sirven para cambiar el ritmo cuando el alumno ya está cansado de ejercicios.</p>
              <p>El plan PRO cuesta {usd(MONTHLY_CENTS, "es")} al mes o {annual} al año, sin permanencia, con 30 días de garantía sobre el primer pago. El detalle está en <Link className={styles.textLink} href="/pricing">la página de precios</Link>.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resenas-title">
            <h2 id="resenas-title">Lo que buscan los alumnos en un buen material</h2>
            <p className={styles.sectionIntro}>Reseñas de alumnos de clases particulares, de 2024 a 2026. Texto sin editar salvo el nombre de la marca.</p>
            <div className={styles.panel}>
              <p>Estas opiniones son de alumnos particulares de Ale, el profesor que hace SpanishCue, y hablan de sus clases, no de la plataforma. Las elegimos porque cada una nombra algo que un buen material tiene que tener: interactividad, más de una forma de explicar y espacio para que el alumno se anime a hablar.</p>
              {materialesReviews.map((review) => (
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
            <h2 id="para-quien-title">Para quién son estos materiales y para quién no</h2>
            <div className={styles.panel}>
              <h3>Son para vos si…</h3>
              <ul>
                <li>Das clases de español a adultos, online o presenciales con proyector.</li>
                <li>Tu carpeta está llena de piezas sueltas y armar cada clase te lleva más que darla.</li>
                <li>Tenés alumnos de varios niveles y necesitás material de A1 a C2 en el mismo lugar.</li>
              </ul>
              <h3 style={{ marginTop: 18 }}>No son para vos si…</h3>
              <ul>
                <li>Das clase a niños: el material está pensado para adultos.</li>
                <li>Preparás exámenes oficiales y necesitás su formato exacto.</li>
                <li>Buscás un curso para que el alumno estudie sin profesor.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="faq-title">
            <h2 id="faq-title">Preguntas frecuentes sobre materiales ELE para profesores</h2>
            <Faq items={faq} />
          </section>

          <section className={styles.section} aria-labelledby="cierre-title">
            <h2 id="cierre-title">Empezá por lo gratis</h2>
            <div className={styles.panel}>
              <p>Bajá una ficha para tu próximo alumno y, si querés ver la capa completa, abrí una clase entera desde la cuenta gratis, que no pide tarjeta. Con esas dos cosas vas a saber qué te falta en tu carpeta.</p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryButton} href={FICHAS_GRATIS_PATH}>Ver las fichas gratis</Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
