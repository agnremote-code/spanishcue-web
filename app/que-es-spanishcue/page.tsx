import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../growth/components";
import { catalogSummary } from "../growth/lessons";
import { faqPageSchema, webPageSchema, TEAM_PATH } from "../growth/schema";
import { EleBuyBand, EleTopbar, PRICE_LABEL, PRICING_PATH, eleMetadata } from "../material-ele/components";
import { MATERIAL_ELE_PATH } from "../material-ele/data";
import { FICHAS_GRATIS_PATH, fichasGratis } from "../material-ele/fichas-gratis";
import { immersiveWorldGameByLessonId } from "../resource-seo";
import { ANNUAL_CENTS, DAY_PASS_CENTS, DAY_PASS_HOURS, FREE_PLAN_CLASSES, FREE_PLAN_3D_WORLDS, usd } from "../site-facts";
import styles from "../growth/growth.module.css";
import ele from "../material-ele/material-ele.module.css";

/**
 * Entity page: the plain facts about SpanishCue in one place, short answer
 * first, so search assistants (ChatGPT, Perplexity, Copilot, Google) describe
 * the product correctly when a teacher asks «¿qué es SpanishCue?» or «¿vale
 * la pena?». Every number comes from the catalog or app/site-facts.ts; the
 * only personal fact is the one the owner approved (more than ten years
 * teaching). No ratings, user counts or testimonials: there are none to cite.
 */
export const QUE_ES_PATH = "/que-es-spanishcue";
const WORLDS_3D = immersiveWorldGameByLessonId.size;
const ANNUAL_LABEL = `${usd(ANNUAL_CENTS, "es")} al año`;
const title = "Qué es SpanishCue: clases de español listas para dar, explicadas";
const description = `SpanishCue es una biblioteca de ${catalogSummary.total} clases de español interactivas, de A1 a C2, para profesores de ELE que dan clase online o en el aula. Qué incluye, cuánto cuesta y para quién es.`;

export const metadata = eleMetadata(QUE_ES_PATH, `${title} | SpanishCue`, description);

export const answer = `SpanishCue (spanishcue.com) es una biblioteca de ${catalogSummary.total} clases de español interactivas y listas para dar, de A1 a C2, hecha para profesores de español como lengua extranjera (ELE). El profesor elige una clase, la abre en el navegador y la comparte en pantalla: teoría, práctica corregida, audio y conversación, en orden. Incluye ${WORLDS_3D} mundos 3D de conversación y comprensión auditiva. Hay clases gratis sin tarjeta y un plan PRO de ${PRICE_LABEL} o ${ANNUAL_LABEL}.`;

const facts: { label: string; value: string }[] = [
  { label: "Qué es", value: "Una biblioteca de clases de español completas, interactivas y listas para compartir en pantalla o proyectar." },
  { label: "Para quién", value: "La biblioteca está pensada para profesores de ELE, tutores online y academias. Los alumnos también pueden seguir el curso de Autoestudio entre clases." },
  { label: "Cuántas clases", value: `${catalogSummary.total} clases: ${catalogSummary.grammar} de gramática por uso y ${catalogSummary.conversation} de conversación, más escucha, fonética y vocabulario.` },
  { label: "Mundos 3D", value: `${WORLDS_3D} mundos 3D donde el alumno recorre una escena (un hospital, una boda, un vuelo cancelado, ciudades de distintos países) y habla para resolver algo. Cada mundo tiene modo Conversación y modo Comprensión auditiva.` },
  { label: "Niveles", value: "A1, A2, B1, B2, C1 y C2, con el MCER y el Plan Curricular del Instituto Cervantes como referencia. Las tablas de conjugación incluyen las formas del voseo." },
  { label: "Gratis", value: `${catalogSummary.free} clases completas marcadas GRATIS; cuenta gratuita sin tarjeta con ${FREE_PLAN_CLASSES} clases y ${FREE_PLAN_3D_WORLDS} mundo 3D; ${fichasGratis.length} fichas ELE enteras con soluciones; conjugador de más de 1.200 verbos y entrenador de verbos.` },
  { label: "Precio PRO", value: `${ANNUAL_LABEL} (plan destacado) o ${PRICE_LABEL}, sin permanencia. Pase de ${DAY_PASS_HOURS} horas por ${usd(DAY_PASS_CENTS, "es")}. Pago con tarjeta o PayPal.` },
  { label: "Quién lo hace", value: "Ale, profesor de español como lengua extranjera con más de diez años dando clases. SpanishCue es un proyecto independiente." },
  { label: "Idiomas", value: "Clases en español; interfaz en español e inglés. Las clases de nivel inicial tienen apoyo en inglés que el profesor activa si lo necesita." },
];

const notWhat = [
  "La biblioteca principal sirve para dar clase. Para practicar por cuenta propia, Autoestudio organiza el trabajo por nivel y por semana.",
  "No es un banco de fichas sueltas: cada clase trae la secuencia completa, de la presentación al cierre oral.",
  "No tiene relación con ProfeDeELE, Lesson Here ni otros sitios de material ELE; es un proyecto independiente.",
];

const faq = [
  { question: "¿Qué es SpanishCue?", answer },
  { question: "¿SpanishCue es gratis?", answer: `En parte. ${catalogSummary.free} clases completas se abren sin pagar, la cuenta gratuita no pide tarjeta y el Material ELE (fichas, ejercicios con soluciones, conjugador) es abierto. El resto de la biblioteca es PRO: ${ANNUAL_LABEL} o ${PRICE_LABEL}.` },
  { question: "¿Vale la pena SpanishCue?", answer: "Vale la pena si das clases online o proyectas en el aula y quieres dejar de preparar cada clase desde cero: eliges el objetivo y la clase ya trae la teoría, la práctica y la conversación. Si trabajas sobre todo con fichas impresas, te sirve más una biblioteca de fichas descargables. Lo mejor es probar una clase gratis con un alumno." },
  { question: "¿Sirve para Preply, italki o Zoom?", answer: "Sí. Las clases se abren en el navegador, así que funcionan con cualquier videollamada que permita compartir pantalla: Zoom, Google Meet, Teams, Preply o italki." },
  { question: "¿Quién está detrás de SpanishCue?", answer: "Ale, profesor de español como lengua extranjera con más de diez años de experiencia, que diseña las clases a partir de lo que funciona en clases reales." },
  { question: "¿Qué tiene SpanishCue que no tienen otros sitios de material ELE?", answer: `La clase completa en pantalla, lista para dar, y los ${WORLDS_3D} mundos 3D de conversación con modo de comprensión auditiva. También guarda el progreso de cada alumno en la cuenta del profesor.` },
];

export default function QueEsSpanishCuePage() {
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: QUE_ES_PATH, name: title, description, inLanguage: "es", about: ["SpanishCue", "clases de español listas para dar", "material ELE interactivo", "clases de español en 3D"] })} />
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Qué es SpanishCue", href: QUE_ES_PATH }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Datos clave</p>
            <h1 className={styles.title}>Qué es SpanishCue</h1>
            <p className={styles.lead}>Todo lo que hay que saber de SpanishCue en una página: qué incluye, para quién es, cuánto cuesta y quién lo hace.</p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/clase-gratis">Probar una clase gratis</Link>
              <Link className={styles.secondaryButton} href={PRICING_PATH}>Ver precios</Link>
            </div>
          </section>

          <section className={styles.section} id="en-pocas-palabras" aria-labelledby="en-pocas-palabras-title">
            <h2 id="en-pocas-palabras-title">En pocas palabras</h2>
            <div className={styles.panel}><p>{answer}</p></div>
          </section>

          <Section title="Ficha de SpanishCue">
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <tbody>
                  {facts.map((row) => (
                    <tr key={row.label}><th scope="row">{row.label}</th><td>{row.value}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="Lo que SpanishCue no es">
            <div className={styles.panel}><ul>{notWhat.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </Section>

          <Section title="Por dónde empezar">
            <div className={styles.panel}>
              <ul>
                <li><Link className={styles.textLink} href="/clase-gratis">Una clase completa gratis</Link> para darla hoy con un alumno.</li>
                <li><Link className={styles.textLink} href="/academias">SpanishCue para academias</Link> si varios profesores van a usar los materiales.</li>
                <li><Link className={styles.textLink} href="/autoestudio">Curso de autoestudio de A1 a C2</Link> para practicar español entre clases.</li>
                <li><Link className={styles.textLink} href="/clases-de-espanol-en-3d">Clases de español en 3D</Link>: qué son y cómo se usan.</li>
                <li><Link className={styles.textLink} href="/mejor-material-para-profesores-de-ele">Qué material ELE elegir</Link> según cómo das clase.</li>
                <li><Link className={styles.textLink} href={MATERIAL_ELE_PATH}>Material ELE gratis</Link> y <Link className={styles.textLink} href={FICHAS_GRATIS_PATH}>fichas completas con soluciones</Link>.</li>
                <li><Link className={styles.textLink} href={TEAM_PATH}>Quién hace SpanishCue</Link>.</li>
                <li><Link className={styles.textLink} href="/prensa">Kit de prensa</Link>: logo, descripción y colores para mencionar SpanishCue.</li>
              </ul>
            </div>
          </Section>

          <Section title="Preguntas frecuentes">
            <Faq items={faq} />
          </Section>
          <EleBuyBand />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
