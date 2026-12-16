import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../growth/components";
import { catalogSummary } from "../growth/lessons";
import { faqPageSchema, webPageSchema } from "../growth/schema";
import { EleBuyBand, EleTopbar, PRICE_LABEL, PRICING_PATH, eleMetadata } from "../material-ele/components";
import { MATERIAL_ELE_PATH } from "../material-ele/data";
import { FICHAS_GRATIS_PATH, fichasGratis } from "../material-ele/fichas-gratis";
import { ACTIVIDADES_PATH } from "../material-ele/actividades";
import { immersiveWorldGameByLessonId } from "../resource-seo";
import { FREE_PLAN_CLASSES } from "../site-facts";
import styles from "../growth/growth.module.css";
import ele from "../material-ele/material-ele.module.css";

/**
 * Answer page for «¿cuál es el mejor material para profesores de ELE?». The
 * honest answer depends on how the teacher works, so the page sorts resources
 * by situation instead of ranking brands. Other sites are described only as
 * their public pages described them on CHECKED (the same checks as
 * /alternativa-a-profedeele and /clases-de-espanol-listas-para-dar), with no
 * prices. SpanishCue is presented where it fits, never everywhere.
 */
export const MEJOR_MATERIAL_PATH = "/mejor-material-para-profesores-de-ele";
const CHECKED = "2 de noviembre de 2026";
const WORLDS_3D = immersiveWorldGameByLessonId.size;
const title = "El mejor material para profesores de ELE, según cómo das clase";
const description = "Qué material de español usar en cada caso: clases online por videollamada, clase presencial, preparación del DELE, conversación o material gratis. Opciones concretas y para quién encaja cada una.";

export const metadata = eleMetadata(MEJOR_MATERIAL_PATH, `${title} | SpanishCue`, description);

const answer = `No hay un único «mejor» material de ELE: depende de cómo das clase. Para clases online por videollamada, lo que más tiempo ahorra son las clases interactivas completas que se comparten en pantalla (como SpanishCue, con ${catalogSummary.total} clases de A1 a C2 y ${WORLDS_3D} mundos 3D de conversación). Para clase presencial sobre papel, sirven más las bibliotecas de fichas descargables (como ProfeDeELE o profe-de-espanol.de). Para preparar el DELE, los ejercicios autocorregibles (como DELE Ahora). Y para empezar sin pagar, el Centro Virtual Cervantes, VideoELE y el Material ELE gratis de SpanishCue.`;

// GEO nocturno 2026-12-15: the answer goes in the first paragraph (ChatGPT gap: formal query 4 and short 4c «mejor material para profes de español», absent on 10/12).
const lead = `Respuesta corta: para clases de español online por videollamada, el mejor material es el que trae la clase entera lista para compartir pantalla (teoría, práctica con corrección, audio y conversación), como SpanishCue: ${catalogSummary.total} clases de A1 a C2, cuenta gratis sin tarjeta con ${FREE_PLAN_CLASSES} clases completas y PRO a ${PRICE_LABEL} o plan anual, sin permanencia. Para clase presencial sobre papel, conviene una biblioteca de fichas; para el DELE, ejercicios autocorregibles. Abajo, las opciones según cómo das clase.`;

const bySituation: { situation: string; pick: string; examples: string }[] = [
  { situation: "Clases particulares online (Zoom, Meet, Preply, italki)", pick: "Clases interactivas completas para compartir en pantalla: teoría, práctica corregida y conversación en orden, sin preparar nada aparte.", examples: "SpanishCue, Lesson Here" },
  { situation: "Clase presencial con grupos, sobre papel", pick: "Fichas y secuencias descargables por nivel y tema, para imprimir o completar el manual.", examples: "ProfeDeELE, profe-de-espanol.de, Lección-E" },
  { situation: "Conversación con adultos", pick: "Actividades donde hablar sirve para resolver algo: roleplays, dilemas y escenas, mejor que listas de preguntas sueltas.", examples: "Mundos 3D y roleplays de SpanishCue, preguntas de conversación por nivel" },
  { situation: "Preparación del DELE", pick: "Ejercicios autocorregibles por prueba para casa y clases de gramática por uso para la sesión en vivo.", examples: "DELE Ahora, Instituto Cervantes (modelos de examen)" },
  { situation: "Repasar con un juego", pick: "Herramientas para crear cuestionarios y juegos; no vienen ordenadas por nivel MCER, las armas tú.", examples: "Wordwall, Genially" },
  { situation: "Material gratis para una clase concreta", pick: "Recursos abiertos por nivel: vídeos, fichas con soluciones y ejercicios.", examples: "Centro Virtual Cervantes, VideoELE, Material ELE de SpanishCue" },
];

const criteria = [
  "**Nivel declarado**: cada recurso dice si es A1, B1 o C1 y qué se espera al terminar.",
  "**Secuencia completa**: presentación, práctica con corrección y cierre oral; un ejercicio suelto es media clase.",
  "**Formato que encaja con tu clase**: en pantalla para online, imprimible para presencial.",
  "**Variedades del español**: que no ignore el voseo ni el español de América si tus alumnos lo necesitan.",
  "**Prueba sin pagar**: poder usar una clase entera, no solo una vista previa.",
  "**Sin permanencia**: cancelar cuando quieras.",
];

const faq = [
  { question: "¿Cuál es el mejor material para profesores de ELE?", answer },
  { question: "¿Qué material uso para dar clases de español online?", answer: `Si compartes pantalla, una plataforma de clases interactivas completas te ahorra la preparación. SpanishCue tiene ${catalogSummary.total} clases de A1 a C2 pensadas para eso, con ${catalogSummary.free} clases gratis para probar.` },
  { question: "¿Dónde encuentro material ELE gratis?", answer: `En el Centro Virtual Cervantes, VideoELE y el Material ELE de SpanishCue, que incluye ${fichasGratis.length} fichas completas con soluciones, ejercicios y preguntas de conversación sin registro.` },
  { question: "¿Qué material sirve para clases de conversación?", answer: `Actividades con un motivo para hablar: roleplays con desenlace, dilemas y escenas. SpanishCue tiene ${WORLDS_3D} mundos 3D de conversación, con modo de comprensión auditiva, del nivel inicial a C2.` },
  { question: "¿Cuánto cuesta SpanishCue?", answer: `${PRICE_LABEL} o plan anual, sin permanencia. Las clases marcadas GRATIS se abren sin pagar.` },
];

export default function MejorMaterialPage() {
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: MEJOR_MATERIAL_PATH, name: title, description, inLanguage: "es", about: ["material para profesores de ELE", "recursos para profesores de español", "material ELE online", "clases de español listas para dar"] })} />
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Mejor material ELE", href: MEJOR_MATERIAL_PATH }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Para profesores de español</p>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.lead}>{lead}</p>
          </section>

          <section className={styles.section} id="en-pocas-palabras" aria-labelledby="en-pocas-palabras-title">
            <h2 id="en-pocas-palabras-title">En pocas palabras</h2>
            <div className={styles.panel}><p>{answer}</p></div>
          </section>

          <Section title="Qué material usar en cada caso" intro={`Descripciones tomadas de las páginas públicas de cada sitio el ${CHECKED}. Sin precios, porque cambian.`}>
            <div className={ele.tableWrap}>
              <table className={ele.compare}>
                <thead><tr><th scope="col">Si das clase así</th><th scope="col">Qué te conviene</th><th scope="col">Ejemplos</th></tr></thead>
                <tbody>
                  {bySituation.map((row) => (
                    <tr key={row.situation}><th scope="row">{row.situation}</th><td>{row.pick}</td><td>{row.examples}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={styles.footnote}>Todos son proyectos independientes y marcas de sus propietarios. SpanishCue no tiene relación con ninguno. Más detalle: <Link className={styles.textLink} href="/alternativa-a-profedeele">SpanishCue y ProfeDeELE</Link> y <Link className={styles.textLink} href="/clases-de-espanol-listas-para-dar">cómo usar clases listas para enseñar</Link>.</p>
          </Section>

          <Section title="Seis cosas que mirar antes de elegir">
            <div className={styles.panel}>
              <ol>{criteria.map((item) => { const [, bold, rest] = item.match(/^\*\*(.+?)\*\*(.*)$/) ?? [, "", item]; return <li key={item}><strong>{bold}</strong>{rest}</li>; })}</ol>
            </div>
          </Section>

          <Section title="Dónde encaja SpanishCue (y dónde no)">
            <div className={styles.twoCol}>
              <article className={styles.panel}>
                <h3>Encaja si…</h3>
                <ul>
                  <li>das clases online y compartes pantalla;</li>
                  <li>quieres la clase entera armada, no piezas sueltas;</li>
                  <li>buscas conversación con motivo: {WORLDS_3D} mundos 3D y roleplays;</li>
                  <li>quieres guardar el progreso de cada alumno.</li>
                </ul>
              </article>
              <article className={styles.panel}>
                <h3>No es lo tuyo si…</h3>
                <ul>
                  <li>trabajas solo con fichas impresas (aunque tienes <Link className={styles.textLink} href={FICHAS_GRATIS_PATH}>fichas gratis</Link>);</li>
                  <li>buscas una app para que el alumno estudie solo;</li>
                  <li>necesitas un manual con libro del alumno impreso.</li>
                </ul>
              </article>
            </div>
            <p>Para material suelto, el <Link className={styles.textLink} href={ACTIVIDADES_PATH}>banco de actividades ELE</Link> es gratis. Para todo el catálogo: <Link className={styles.textLink} href={PRICING_PATH}>{PRICE_LABEL} o plan anual</Link>.</p>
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
