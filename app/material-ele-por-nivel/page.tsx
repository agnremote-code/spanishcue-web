import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd } from "../growth/components";
import { faqPageSchema, organizationRef } from "../growth/schema";
import { EleTopbar, eleMetadata } from "../material-ele/components";
import { lessonsAtLevel } from "../growth/lessons";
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
import ele from "../material-ele/material-ele.module.css";

/**
 * Page for the query «material ELE por nivel A1–C2» (Ale, 2026-12-08:
 * keyword 10, last of his SEO queue). Angle: a teacher's map of the six
 * levels: what the student can do, what grammar and topics fit, which kind
 * of class works and the teacher's typical mistake at that level. Class
 * counts per level come from the catalog. The per-level pages under
 * /material-ele stay as they are; this page is the overview.
 *
 * Ale's rules: rioplatense «vos» (exemptions in
 * docs/audits/neutral-spanish-20261003/exemptions.json), at most three body
 * links to spanishcue.com, no third-party links or competitors, figures from
 * app/site-facts.ts and the catalog, three verbatim reviews of his private
 * classes with his disclaimer, never reused, and no rating markup of any kind.
 */
export const POR_NIVEL_PATH = "/material-ele-por-nivel";
export const POR_NIVEL_MODIFIED = "2026-12-08";

const FREE_CLASS_HREF = "/gramatica/indefinido-e-imperfecto";
const WORLDS_3D = immersiveWorldGameByLessonId.size;
const title = "Material ELE por nivel, de A1 a C2: qué usar en cada uno";
const description = "Material ELE por nivel de A1 a C2: qué puede hacer el alumno, qué gramática y temas trabajar, qué tipo de clase funciona y los errores típicos del profe.";

const baseMetadata = eleMetadata(POR_NIVEL_PATH, title, description);
export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, title, description, siteName: "SpanishCue" },
  twitter: { card: "summary_large_image", title, description },
} satisfies Metadata;

type Review = { quote: string; translation: string; name: string; role: string; date: string; tag: string };

/** Verbatim (excerpts where shortened), from Ale's export of his private-student reviews (2024–2026). */
const reviews: Review[] = [
  {
    tag: "Sobre el material",
    quote: "Engaging and fun. I look forward to my lessons with SpanishCue",
    translation: "Dinámicas y divertidas. Espero con ganas mis clases con SpanishCue.",
    name: "Charlie",
    role: "alumno particular",
    date: "agosto de 2026",
  },
  {
    tag: "Sobre el método",
    quote: "SpanishCue is the best Spanish teacher one could ask for. Not only are his classes effective but he is incredibly caring towards all his students!",
    translation: "SpanishCue es el mejor profesor de español que se puede pedir. ¡Sus clases no solo son efectivas, sino que además se preocupa muchísimo por todos sus alumnos!",
    name: "Alice",
    role: "alumna particular",
    date: "junio de 2026",
  },
  {
    tag: "Sobre la progresión",
    quote: "I am enjoying my Spanish classes with SpanishCue so much. I am looking forward to speaking fluently in no time.",
    translation: "Disfruto muchísimo mis clases de español con SpanishCue. Tengo ganas de hablar con fluidez en poco tiempo.",
    name: "Ahmad",
    role: "alumno particular",
    date: "marzo de 2025",
  },
];

type Level = { code: string; can: string; grammar: string; topics: string; works: string; mistake: string };

const levels: Level[] = [
  { code: "A1", can: "Presentarse, hablar de su rutina, pedir algo en un bar, preguntar por un lugar. Frases cortas, mucho apoyo.", grammar: "Presente regular e irregular, ser y estar en sus usos básicos, hay, gustar, artículos y género.", topics: "La familia, el barrio, la comida, los horarios, el trabajo.", works: "Clases muy guiadas, con modelos para repetir y adaptar, y apoyo en la lengua del alumno cuando hace falta.", mistake: "Explicar demasiado. En A1 el alumno aprende usando frases enteras, no escuchando la regla." },
  { code: "A2", can: "Contar qué hizo, describir cómo era algo, hacer planes simples, resolver situaciones de viaje.", grammar: "Pretérito indefinido e imperfecto, pretérito perfecto, ir a + infinitivo, pronombres de objeto.", topics: "Viajes, recuerdos, compras, salud, la casa.", works: "Historias cortas que el alumno cuenta, con práctica corregida y mucha narración oral.", mistake: "Tratar los pasados como listas de verbos. El alumno los entiende cuando cuenta algo que le pasó." },
  { code: "B1", can: "Opinar, dar consejos, expresar deseos y hablar de hipótesis simples. Se defiende en casi cualquier situación cotidiana.", grammar: "Presente de subjuntivo en deseos y consejos, condicional, imperativo, conectores de causa y consecuencia.", topics: "Trabajo, estudios, relaciones, medio ambiente, noticias del día.", works: "Debates guiados, roleplays con un problema para resolver y preguntas abiertas que pidan justificar.", mistake: "Quedarse en el «meseta B1»: más ejercicios del mismo tipo en vez de pedirle textos y opiniones más largas." },
  { code: "B2", can: "Argumentar, matizar, entender textos y audios largos y hablar con fluidez de temas abstractos.", grammar: "Subjuntivo en oraciones temporales, concesivas y de relativo, estilo indirecto, perífrasis.", topics: "Tecnología, sociedad, cultura, decisiones de vida, temas polémicos.", works: "Textos auténticos, discusiones con postura y tareas de producción con un destinatario real.", mistake: "Corregir todo. En B2 conviene elegir dos errores por clase y dejar que el resto fluya." },
  { code: "C1", can: "Usar el idioma con flexibilidad en el trabajo y en lo académico, con precisión y variedad de registro.", grammar: "Alternancia de indicativo y subjuntivo según la intención, oraciones complejas, marcadores del discurso.", topics: "Ética, economía, ciencia, arte, debates profesionales.", works: "Clases con un propósito comunicativo exigente: presentar, persuadir, negociar, resumir.", mistake: "Dar clases de gramática de B2 otra vez. El alumno de C1 necesita matiz y registro, no reglas nuevas." },
  { code: "C2", can: "Entender casi todo y expresarse con soltura, precisión y naturalidad, incluso en situaciones muy finas.", grammar: "Usos estilísticos, cambios de registro, variedades del español (tú, vos, usted, ustedes, vosotros).", topics: "Humor, ironía, literatura, variedades regionales, lenguaje especializado.", works: "Análisis de textos y conversaciones reales, juego con el registro y tareas creativas.", mistake: "Creer que ya no hay nada que enseñar. En C2 se trabaja lo que separa al alumno de un hablante nativo culto." },
];

function buildFaq(annual: string) {
  return [
    { question: "¿Qué material ELE uso con un principiante absoluto?", answer: "Clases muy guiadas, con frases modelo que el alumno adapta a su vida y apoyo en su lengua cuando hace falta. En SpanishCue, la clase inicial está pensada para la primera hora y las clases del nivel inicial tienen un botón de apoyo en inglés." },
    { question: "¿Cómo sé en qué nivel está mi alumno?", answer: "Tres preguntas de conversación de dificultad creciente te dicen más que un test de huecos. Si responde con soltura, subís. Si duda en la segunda, ahí está su nivel de trabajo." },
    { question: "¿El material sigue el MCER?", answer: "Sí. Está ordenado de principiantes absolutos a C2 con el MCER y el Plan Curricular del Instituto Cervantes como referencia. No sigue el formato de ningún examen oficial." },
    { question: "¿Hay material ELE gratis por nivel?", answer: `Sí. Las fichas gratis con soluciones cubren de A1 a C2, y la cuenta gratis de SpanishCue, sin tarjeta, incluye ${FREE_PLAN_CLASSES} clases completas y ${FREE_PLAN_3D_WORLDS} mundo 3D.` },
    { question: "¿Cuánto cuesta el material completo de todos los niveles?", answer: `El plan PRO abre las ${SITE_CLASS_COUNT} clases de todos los niveles por ${usd(MONTHLY_CENTS, "es")} al mes o ${annual} al año, sin permanencia y con 30 días de garantía sobre el primer pago.` },
    { question: "¿Puedo usar material de un nivel con alumnos de otro?", answer: "Sí, con cuidado. Una clase de un nivel por debajo sirve para repasar o para un día de cansancio; una de un nivel por arriba sirve si la usás solo para la conversación. Lo que no conviene es saltar dos niveles." },
  ];
}

function jsonLd(nowMs: number) {
  const url = `${SITE_ORIGIN}${POR_NIVEL_PATH}`;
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
    dateModified: POR_NIVEL_MODIFIED,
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

export default function Page() {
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
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE por nivel", href: POR_NIVEL_PATH }]} />

          <section className={styles.hero}>
            <p className={styles.eyebrow}>Mapa para profes</p>
            <h1 className={styles.title}>Material ELE por nivel, de A1 a C2: qué funciona en cada etapa</h1>
            <p className={styles.lead}>
              El mismo material no sirve igual en A1 que en C1. Cambia lo que el alumno puede hacer, la gramática que necesita, los temas que le interesan y hasta el error que suele cometer el profe. Esta página es un mapa de los seis niveles para elegir material con criterio.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="resumen-title">
            <h2 id="resumen-title">El material ELE por nivel, en una tabla</h2>
            <div className={styles.panel}>
              <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead>
                  <tr><th scope="col">Nivel</th><th scope="col">El alumno puede…</th><th scope="col">Clases en SpanishCue</th></tr>
                </thead>
                <tbody>
                  {levels.map((level) => (
                    <tr key={level.code}><td><strong>{level.code}</strong></td><td>{level.can}</td><td>{lessonsAtLevel(level.code).length}</td></tr>
                  ))}
                </tbody>
              </table>
              </div>
              <p style={{ marginTop: 14 }}>Algunas clases sirven para dos niveles, por eso la suma de la columna puede superar el total de la biblioteca.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="niveles-title">
            <h2 id="niveles-title">Nivel por nivel: gramática, temas y qué tipo de clase usar</h2>
            <div className={styles.panel}>
              {levels.map((level) => (
                <div key={level.code} style={{ marginTop: 16 }}>
                  <h3>{level.code}</h3>
                  <p><strong>Gramática.</strong> {level.grammar}</p>
                  <p><strong>Temas.</strong> {level.topics}</p>
                  <p><strong>Qué funciona.</strong> {level.works}</p>
                  <p><strong>El error típico del profe.</strong> {level.mistake}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="elegir-title">
            <h2 id="elegir-title">Tres reglas para elegir material de cualquier nivel</h2>
            <div className={styles.panel}>
              <ol>
                <li><strong>Primero el objetivo, después el nivel.</strong> «Contar un viaje» define mejor la clase que «A2». Buscá material que lleve a ese objetivo dentro del nivel.</li>
                <li><strong>Que termine hablando.</strong> En todos los niveles, la clase tiene que cerrar con el alumno usando lo nuevo. Si el material termina en un ejercicio de huecos, falta la mitad.</li>
                <li><strong>Las preguntas suben aunque la gramática no.</strong> Un alumno A2 puede hablar de temas profundos con frases simples. No lo subestimes por su nivel: preguntale por su vida, sus decisiones y sus opiniones.</li>
              </ol>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="spanishcue-title">
            <h2 id="spanishcue-title">El material por nivel de SpanishCue</h2>
            <div className={styles.panel}>
              <p>SpanishCue ordena sus {SITE_CLASS_COUNT} clases por nivel, de principiantes absolutos a C2: gramática, conversación, escucha, fonética y vocabulario, más {WORLDS_3D} mundos 3D de conversación. Las tablas de conjugación incluyen el voseo y las clases del nivel inicial traen apoyo en inglés que se activa solo si hace falta. En <Link className={styles.textLink} href="/material-ele">el material ELE gratis</Link> tenés además fichas, ejercicios y preguntas de conversación para cada nivel.</p>
              <p>Para ver cómo es una clase de nivel A2, abrí la de <Link className={styles.textLink} href={FREE_CLASS_HREF}>indefinido e imperfecto</Link>, que no pide cuenta. La cuenta gratis suma {FREE_PLAN_CLASSES} clases y {FREE_PLAN_3D_WORLDS} mundo 3D; el plan PRO abre todos los niveles por {usd(MONTHLY_CENTS, "es")} al mes o {annual} al año, como detalla <Link className={styles.textLink} href="/pricing">la página de precios</Link>.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resenas-title">
            <h2 id="resenas-title">Lo que comparten los alumnos de todos los niveles</h2>
            <p className={styles.sectionIntro}>Reseñas de alumnos de clases particulares, de 2024 a 2026. Texto sin editar salvo el nombre de la marca.</p>
            <div className={styles.panel}>
              <p>Estas opiniones son de alumnos particulares de Ale, el profesor que hace SpanishCue, de distintos niveles. Hablan de sus clases, no de la plataforma. Las elegimos porque muestran lo que no cambia con el nivel: clases que se disfrutan, que funcionan y que dan ganas de seguir.</p>
              {reviews.map((review) => (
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
            <h2 id="para-quien-title">Para quién es este mapa y para quién no</h2>
            <div className={styles.panel}>
              <h3>Es para vos si…</h3>
              <ul>
                <li>Das clases de español a adultos de distintos niveles.</li>
                <li>Querés elegir material con un criterio claro y no por intuición.</li>
                <li>Empezás a dar clases y necesitás una referencia rápida de cada nivel.</li>
              </ul>
              <h3 style={{ marginTop: 18 }}>No es para vos si…</h3>
              <ul>
                <li>Das clase a niños, donde los niveles se trabajan de otra forma.</li>
                <li>Necesitás el temario exacto de un examen oficial.</li>
                <li>Buscás un curso para aprender solo, sin profesor.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="faq-title">
            <h2 id="faq-title">Preguntas frecuentes sobre material ELE por nivel</h2>
            <Faq items={faq} />
          </section>

          <section className={styles.section} aria-labelledby="cierre-title">
            <h2 id="cierre-title">Empezá por el nivel de tu próximo alumno</h2>
            <div className={styles.panel}>
              <p>Buscá en la tabla el nivel de la persona con la que tenés clase mañana, leé su fila y elegí el material con esa lista en la cabeza. Si es A2, la clase de indefinido e imperfecto ya está lista y no pide cuenta.</p>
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
