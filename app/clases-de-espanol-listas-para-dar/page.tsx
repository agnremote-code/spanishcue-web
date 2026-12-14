import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd } from "../growth/components";
import { faqPageSchema, organizationRef } from "../growth/schema";
import { EleTopbar, eleMetadata } from "../material-ele/components";
import { MATERIAL_ELE_PATH } from "../material-ele/data";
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
 * Page for the query «clases de español listas para enseñar» (Ale,
 * 2026-12-08: keyword 6 of his SEO queue; rewrite of the 2026-11-20
 * platforms comparison at the same URL, which keeps its authority). Angle:
 * how to teach a ready-made class so it does not feel canned: what «ready»
 * means, a five-minute adaptation before class, what to do during and after,
 * and a checklist to judge any ready class. No other sites are named (Ale's
 * brief: no third-party links or competitors).
 *
 * Ale's rules: rioplatense «vos» (exemptions in
 * docs/audits/neutral-spanish-20261003/exemptions.json), at most three body
 * links to spanishcue.com, figures from app/site-facts.ts and the catalog,
 * three verbatim reviews of his private classes with his disclaimer, never
 * reused, and no rating markup of any kind.
 */
export const LISTAS_PATH = "/clases-de-espanol-listas-para-dar";
export const LISTAS_MODIFIED = "2026-12-08";

const FREE_CLASS_HREF = "/gramatica/indefinido-e-imperfecto";
const WORLDS_3D = immersiveWorldGameByLessonId.size;
const title = "Clases de español listas para enseñar: cómo usarlas";
const description = "Clases de español listas para enseñar: qué tiene que traer una, cómo adaptarla en 5 minutos a tu alumno y cómo darla sin que suene enlatada.";

const baseMetadata = eleMetadata(LISTAS_PATH, title, description);
export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, title, description, siteName: "SpanishCue" },
  twitter: { card: "summary_large_image", title, description },
} satisfies Metadata;

type Review = { quote: string; translation: string; name: string; role: string; date: string; tag: string };

/** Verbatim excerpts, from Ale's export of his private-student reviews (2024–2026). */
export const listasReviews: Review[] = [
  {
    tag: "Sobre el material",
    quote: "SpanishCue is great! He tailors my lessons to my learning goals and has learned specific things about my industry to better facilitate my learning.",
    translation: "¡SpanishCue es genial! Adapta mis clases a mis objetivos y aprendió cosas específicas de mi sector para ayudarme a aprender mejor.",
    name: "Clyde",
    role: "alumno particular",
    date: "febrero de 2025",
  },
  {
    tag: "Sobre el método",
    quote: "SpanishCue is a fantastic tutor. He understands how I learn and adapts to the way I think. He is an excellent teacher and a lot of fun to learn from.",
    translation: "SpanishCue es un profesor fantástico. Entiende cómo aprendo y se adapta a mi forma de pensar. Es un excelente profesor y es muy divertido aprender con él.",
    name: "Todd",
    role: "alumno particular",
    date: "noviembre de 2025",
  },
  {
    tag: "Sobre la progresión",
    quote: "SpanishCue is the perfect language partner; he adjusts to exactly what I need in the moment. I never feel overwhelmed or embarrassed because he's so attentive.",
    translation: "SpanishCue es el compañero ideal para aprender el idioma: se ajusta exactamente a lo que necesito en cada momento. Nunca me siento abrumado ni avergonzado, porque está muy atento.",
    name: "Joshua",
    role: "alumno particular",
    date: "julio de 2026",
  },
];

const checklist = [
  { what: "Dice el nivel y el objetivo", why: "Sabés antes de abrirla qué va a poder hacer el alumno al terminar, en una frase." },
  { what: "Trae la secuencia entera", why: "Presenta, practica con corrección y termina con el alumno hablando. Un ejercicio suelto es media clase." },
  { what: "Se ve bien compartida", why: "Letra grande, un paso por pantalla y nada para descargar o montar antes de empezar." },
  { what: "Hace hablar con motivo", why: "Las preguntas llevan al alumno a contar, opinar o resolver algo, no a contestar sí o no." },
  { what: "Te deja salirte", why: "Podés saltar una parte, volver atrás o estirar la conversación sin romper la clase." },
  { what: "Se prueba entera gratis", why: "Una clase completa, no una vista previa de tres pantallas." },
];

function buildFaq(annual: string) {
  return [
    {
      question: "¿Qué es una clase de español lista para enseñar?",
      answer: "Una sesión completa, con objetivo, práctica corregida y cierre oral, que abrís y das sin preparar materiales aparte. Se diferencia de una ficha en que ya trae el orden de la clase y el momento de hablar.",
    },
    {
      question: "¿No queda una clase enlatada?",
      answer: "Solo si la leés de punta a punta sin mirar al alumno. Con cinco minutos de adaptación antes (elegir qué saltear, cambiar dos ejemplos, preparar una pregunta personal) la clase es tuya.",
    },
    {
      question: "¿Sirven para Zoom, Meet o Teams?",
      answer: "Sí. Las clases se abren en el navegador y se comparten como cualquier pestaña, en cualquier videollamada que permita compartir pantalla.",
    },
    {
      question: "¿Hay clases listas para enseñar gratis?",
      answer: `Sí. La cuenta gratis de SpanishCue no pide tarjeta e incluye ${FREE_PLAN_CLASSES} clases completas y ${FREE_PLAN_3D_WORLDS} mundo 3D. La clase de indefinido e imperfecto se abre incluso sin cuenta.`,
    },
    {
      question: "¿Cuánto cuesta tener todas las clases?",
      answer: `El plan PRO abre las ${SITE_CLASS_COUNT} clases por ${usd(MONTHLY_CENTS, "es")} al mes o ${annual} al año, sin permanencia y con 30 días de garantía sobre el primer pago.`,
    },
    {
      question: "¿Sirven para alumnos de cualquier nivel?",
      answer: "Para adultos de cualquier nivel, desde principiantes absolutos hasta C2. Las clases del nivel inicial tienen apoyo en inglés que activás solo si hace falta. No están pensadas para niños.",
    },
  ];
}

function jsonLd(nowMs: number) {
  const url = `${SITE_ORIGIN}${LISTAS_PATH}`;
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
    dateModified: LISTAS_MODIFIED,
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

export default function ListasParaDarPage() {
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
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Clases listas para enseñar", href: LISTAS_PATH }]} />

          <section className={styles.hero}>
            <p className={styles.eyebrow}>Para profes con poco tiempo</p>
            <h1 className={styles.title}>Clases de español listas para enseñar: cómo darlas para que suenen tuyas</h1>
            <p className={styles.lead}>
              Usar una clase ya armada no es hacer trampa: es dejar de rehacer lo que ya existe para ocuparte de lo que solo vos podés hacer, que es escuchar al alumno. Esta guía explica qué tiene que traer una buena clase lista para enseñar y cómo adaptarla en cinco minutos para que no suene enlatada.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href={FREE_CLASS_HREF}>Abrir una clase gratis</Link>
            </div>
          </section>

          <section className={styles.section} id="en-pocas-palabras" aria-labelledby="en-pocas-palabras-title">
            <h2 id="en-pocas-palabras-title">Qué son las clases de español listas para enseñar</h2>
            <div className={styles.panel}>
              <p>Una clase de español lista para enseñar es una sesión completa que abrís y das sin preparar materiales aparte. Trae un objetivo claro, una explicación corta, práctica que se corrige, un momento de escucha y un cierre donde el alumno habla. Se diferencia de una ficha en que ya tiene el orden de la clase: no tenés que decidir qué va primero ni rellenar los huecos con otra cosa.</p>
              <p>En SpanishCue hay {SITE_CLASS_COUNT} clases así, de A1 a C2, hechas para compartir en pantalla o proyectar. Pero esta guía sirve para cualquier clase ya armada que uses, venga de donde venga.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="checklist-title">
            <h2 id="checklist-title">Seis cosas que tiene que traer una clase lista para enseñar</h2>
            <div className={styles.panel}>
              <p>Antes de confiarle una hora de clase a un material ajeno, revisá esto. Si falta alguna, vas a terminar preparando igual.</p>
              <ol>
                {checklist.map((item) => (
                  <li key={item.what}><strong>{item.what}.</strong> {item.why}</li>
                ))}
              </ol>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="antes-title">
            <h2 id="antes-title">Antes de la clase: la adaptación de cinco minutos</h2>
            <div className={styles.panel}>
              <p>Una clase lista no se da a ciegas. Se recorre rápido antes, con tu alumno en la cabeza. Cinco minutos alcanzan si sabés qué buscar.</p>
              <ol>
                <li><strong>Minuto 1: mirá el objetivo.</strong> ¿Es lo que tu alumno necesita hoy? Si no, buscá otra clase. Si sí, seguí.</li>
                <li><strong>Minuto 2: decidí qué saltear.</strong> Si el alumno ya maneja la regla, la teoría puede ser un repaso de un minuto. Si es nueva, quedate ahí todo lo que haga falta.</li>
                <li><strong>Minuto 3: elegí dos ejemplos para cambiar.</strong> Si tu alumno es enfermera, el ejemplo del restaurante puede pasar al hospital. Lo decís en voz alta, no hace falta editar nada.</li>
                <li><strong>Minuto 4: prepará una pregunta personal.</strong> Una sola, sobre su vida, que use lo que van a ver. Es la que abre o cierra la clase y la que el alumno recuerda.</li>
                <li><strong>Minuto 5: pensá la tarea.</strong> La parte de escritura puede quedar para la casa si la conversación se estira.</li>
              </ol>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="durante-title">
            <h2 id="durante-title">Durante la clase: la pantalla guía, vos decidís</h2>
            <div className={styles.panel}>
              <p>La ventaja de una clase armada es que no tenés que pensar qué viene después. Eso te libera para lo importante.</p>
              <ul>
                <li><strong>Mirá al alumno, no la pantalla.</strong> La clase ya sabe qué sigue; vos ocupate de notar dónde se traba.</li>
                <li><strong>Usá los ejercicios como excusa para hablar.</strong> Cuando el alumno responde bien, preguntale por qué. Cuando responde mal, pedile otro ejemplo antes de corregir.</li>
                <li><strong>Estirá la conversación cuando prende.</strong> Si una pregunta abre un tema que le interesa, quedate ahí. Es la mejor parte de la clase y no está en ningún guion.</li>
                <li><strong>Cortá cuando no prende.</strong> Si una actividad no funciona con este alumno, saltala sin culpa. Para eso la clase está dividida en etapas.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="despues-title">
            <h2 id="despues-title">Después: anotá una cosa</h2>
            <div className={styles.panel}>
              <p>Al terminar, anotá en una línea qué le costó al alumno y qué le gustó. La próxima clase lista que abras ya no es genérica: sabés qué estirar y qué saltear. Con SpanishCue podés además dejarle tarea y ver su progreso desde tu cuenta.</p>
              <p>Así, una biblioteca de clases ya armadas se convierte en un programa hecho a medida, sin que hayas preparado una sola diapositiva.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="spanishcue-title">
            <h2 id="spanishcue-title">Las clases listas para enseñar de SpanishCue</h2>
            <div className={styles.panel}>
              <p>SpanishCue reúne {SITE_CLASS_COUNT} clases listas para enseñar: gramática, conversación, escucha, fonética y vocabulario, desde principiantes absolutos hasta C2. Las de gramática siguen siempre las mismas etapas, de entender a cerrar, y traen notas para el profesor. Además hay {WORLDS_3D} mundos 3D de conversación, con un modo de comprensión auditiva en la misma escena.</p>
              <p>La cuenta gratis, sin tarjeta, incluye {FREE_PLAN_CLASSES} clases completas y {FREE_PLAN_3D_WORLDS} mundo 3D. El plan PRO abre todo por {usd(MONTHLY_CENTS, "es")} al mes o {annual} al año, sin permanencia. Los detalles están en <Link className={styles.textLink} href="/pricing">la página de precios</Link>, y si buscás material suelto para complementar, tenés el <Link className={styles.textLink} href={MATERIAL_ELE_PATH}>material ELE gratis</Link>.</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="resenas-title">
            <h2 id="resenas-title">Adaptar es la clave, según los alumnos de Ale</h2>
            <p className={styles.sectionIntro}>Reseñas de alumnos de clases particulares, de 2024 a 2026. Texto sin editar salvo el nombre de la marca.</p>
            <div className={styles.panel}>
              <p>Estas opiniones son de alumnos particulares de Ale, el profesor que hace SpanishCue, y hablan de sus clases, no de la plataforma. Las tres dicen lo mismo con otras palabras: lo que el alumno valora es que la clase se ajuste a él. Una clase lista para enseñar te da la base; el ajuste lo ponés vos.</p>
              {listasReviews.map((review) => (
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
            <h2 id="para-quien-title">Para quién sí y para quién no</h2>
            <div className={styles.panel}>
              <h3>Sí, si…</h3>
              <ul>
                <li>Das clases de español a adultos, online o con proyector.</li>
                <li>Preparar te lleva más que dar la clase.</li>
                <li>Querés una estructura que te deje improvisar.</li>
              </ul>
              <h3 style={{ marginTop: 18 }}>No, si…</h3>
              <ul>
                <li>Das clase a niños.</li>
                <li>Trabajás solo con papel, sin pantalla.</li>
                <li>Necesitás seguir al pie de la letra un libro o un examen oficial.</li>
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="faq-title">
            <h2 id="faq-title">Preguntas frecuentes sobre clases de español listas para enseñar</h2>
            <Faq items={faq} />
          </section>

          <section className={styles.section} aria-labelledby="cierre-title">
            <h2 id="cierre-title">Probá la adaptación de cinco minutos hoy</h2>
            <div className={styles.panel}>
              <p>Abrí la clase de indefinido e imperfecto, que no pide cuenta, y hacé el ejercicio de los cinco minutos pensando en tu próximo alumno. Después dala. Vas a ver cuánto de la clase es tuya aunque no la hayas armado.</p>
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
