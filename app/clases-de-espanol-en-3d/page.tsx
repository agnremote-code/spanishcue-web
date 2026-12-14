import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../growth/components";
import { faqPageSchema, webPageSchema } from "../growth/schema";
import { EleBuyBand, EleLessonGrid, EleTopbar, PRICE_LABEL, PRICING_PATH, eleLessonCards, eleMetadata } from "../material-ele/components";
import { MATERIAL_ELE_PATH } from "../material-ele/data";
import { immersiveWorldGameByLessonId } from "../resource-seo";
import { FREE_PLAN_3D_WORLDS } from "../site-facts";
import styles from "../growth/growth.module.css";

/**
 * Answer page for «clases de español en 3D» / «mundos virtuales para la clase
 * de español»: what a 3D class is, how a teacher runs one over a video call,
 * and every world SpanishCue has (taken from the listening registry, so the
 * list and the count never drift). Short answer first for search assistants.
 */
export const CLASES_3D_PATH = "/clases-de-espanol-en-3d";
const WORLD_IDS = [...immersiveWorldGameByLessonId.keys()];
const title = "Clases de español en 3D: mundos para hablar en clase";
const description = `Qué es una clase de español en 3D, cómo se da por videollamada y los ${WORLD_IDS.length} mundos 3D de SpanishCue, del nivel inicial a C2, con modo conversación y modo comprensión auditiva.`;

export const metadata = eleMetadata(CLASES_3D_PATH, `${title} | SpanishCue`, description);

const answer = `Una clase de español en 3D es una escena que el profesor abre en el navegador y comparte en pantalla: el alumno recorre un lugar (un hospital, una boda, un tren de noche, una ciudad de otro país), se encuentra con personajes y tiene que hablar en español para resolver lo que pasa. SpanishCue tiene ${WORLD_IDS.length} mundos 3D para profesores de ELE, del nivel inicial a C2, y cada uno tiene dos modos en el mismo mundo: Conversación y Comprensión auditiva. No hace falta instalar nada ni usar gafas de realidad virtual.`;

const steps = [
  "Eliges el mundo y el nivel del alumno (los mundos ajustan las tareas y el lenguaje a cada nivel).",
  "Lo abres en el navegador y compartes pantalla en Zoom, Meet, Teams, Preply o italki, o lo proyectas en el aula.",
  "Guías al alumno por la escena: cada parada trae una tarea de habla y las indicaciones para el profesor.",
  "Cambias al modo Comprensión auditiva sin salir del mundo cuando quieres trabajar la escucha: voces de los personajes y preguntas.",
  "Cierras con la producción final que propone la clase.",
];

const why = [
  { title: "Un motivo para hablar", text: "El alumno no contesta una lista de preguntas: habla para pedir algo, explicar un problema o tomar una decisión dentro de la escena." },
  { title: "Funciona por videollamada", text: "Todo pasa en el navegador del profesor; el alumno no instala nada ni necesita una computadora potente." },
  { title: "Escucha en el mismo lugar", text: "El modo Comprensión auditiva usa el mismo mundo, así que el vocabulario de la conversación vuelve en la escucha." },
  { title: "Para todos los niveles", text: "Hay mundos desde el nivel inicial, con apoyo en inglés que el profesor puede activar, hasta C1-C2, con tareas más exigentes." },
];

const faq = [
  { question: "¿Qué es una clase de español en 3D?", answer },
  { question: "¿Dónde encuentro clases de español en 3D para mis alumnos?", answer: `En SpanishCue hay ${WORLD_IDS.length} mundos 3D listos para dar en clase, del nivel inicial a C2. La cuenta gratuita, sin tarjeta, incluye ${FREE_PLAN_3D_WORLDS} mundo 3D para probar; el resto está en el plan PRO.` },
  { question: "¿Necesito gafas de realidad virtual o instalar algo?", answer: "No. Los mundos se abren en el navegador y se comparten en pantalla. El alumno solo necesita la videollamada." },
  { question: "¿Sirven para clases online por Preply o italki?", answer: "Sí. Cualquier plataforma que permita compartir pantalla sirve: Preply, italki, Zoom, Google Meet o Teams." },
  { question: "¿Cuánto cuesta?", answer: `${PRICE_LABEL} o el plan anual, con tarjeta o PayPal, sin permanencia. Las clases marcadas GRATIS se abren sin pagar.` },
];

export default function Clases3dPage() {
  const worlds = eleLessonCards(WORLD_IDS);
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: CLASES_3D_PATH, name: title, description, inLanguage: "es", about: ["clases de español en 3D", "mundos 3D para aprender español", "clases de conversación en español", "comprensión auditiva ELE"] })} />
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Clases de español en 3D", href: CLASES_3D_PATH }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Para profesores de español</p>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.lead}>Mundos 3D que abres en el navegador y compartes en pantalla para que tu alumno hable en español con un motivo real.</p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/demo/noche-abierta">Probar un mundo 3D</Link>
              <Link className={styles.secondaryButton} href="#mundos">Ver los {WORLD_IDS.length} mundos</Link>
            </div>
          </section>

          <section className={styles.section} id="en-pocas-palabras" aria-labelledby="en-pocas-palabras-title">
            <h2 id="en-pocas-palabras-title">En pocas palabras</h2>
            <div className={styles.panel}><p>{answer}</p></div>
          </section>

          <Section title="Cómo se da una clase en 3D">
            <div className={styles.panel}><ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol></div>
          </Section>

          <Section title="Por qué funciona para la conversación">
            <div className={styles.twoCol}>
              {why.map((item) => (
                <article className={styles.panel} key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>
              ))}
            </div>
          </Section>

          <Section id="mundos" title={`Los ${WORLD_IDS.length} mundos 3D`} intro="Cada tarjeta abre la clase. Las marcadas GRATIS se abren sin pagar.">
            <EleLessonGrid lessons={worlds} />
            <p><Link className={styles.textLink} href={PRICING_PATH}>Ver el plan con todos los mundos ({PRICE_LABEL}) →</Link></p>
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
