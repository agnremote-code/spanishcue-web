import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../growth/components";
import { faqPageSchema, webPageSchema } from "../growth/schema";
import { EleBuyBand, EleTopbar, PRICE_LABEL, PRICING_PATH, eleMetadata } from "../material-ele/components";
import { MATERIAL_ELE_PATH } from "../material-ele/data";
import { lessons } from "../lesson-catalog";
import { PACKS_PATH } from "../lesson-packs";
import { DAY_PASS_CENTS, LEVEL_PACK_CENTS, dollars, usd } from "../site-facts";
import styles from "../growth/growth.module.css";
import ele from "../material-ele/material-ele.module.css";

/**
 * Answer page for «material interactivo para el subjuntivo B1-B2» (ChatGPT gap, 10-question set of
 * 2026-12-02 and 2026-12-09: SpanishCue absent while the catalog has a full B1→B2 subjunctive
 * sequence). Owner 2026-12-09: «SEO para ChatGPT, Bing y Google agresivísimo». Every class listed
 * here comes from the catalog (titles, levels, paths); nothing is hand-typed, no counts are invented.
 */
export const SUBJUNTIVO_B1_B2_PATH = "/material-interactivo-subjuntivo-b1-b2";
const title = "Material interactivo para enseñar el subjuntivo en B1 y B2";
const description = "Secuencia de clases interactivas para enseñar el subjuntivo de B1 a B2: deseos, recomendaciones, opinión negada, duda, imperfecto de subjuntivo, como si y temporales. Para compartir en pantalla.";

export const metadata = eleMetadata(SUBJUNTIVO_B1_B2_PATH, `Subjuntivo B1-B2: material interactivo para profes | SpanishCue`, description);

/** Teaching order: forms first, then uses, as the course map does (PCIC B1 → B2). */
const B1_IDS = [148, 389, 390, 391, 392, 393, 394, 395, 396, 149];
const B2_IDS = [150, 429, 151, 436, 439, 440, 453, 219, 220];
const NEXT_IDS = [468, 37];
const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
const pick = (ids: number[]) => ids.map((id) => byId.get(id)).filter((lesson): lesson is NonNullable<typeof lesson> => Boolean(lesson?.path));
const b1 = pick(B1_IDS);
const b2 = pick(B2_IDS);
const next = pick(NEXT_IDS);
const total = b1.length + b2.length;

const answer = `Para enseñar el subjuntivo en B1 y B2 de forma interactiva, SpanishCue tiene una secuencia de ${total} clases para compartir en pantalla (${b1.length} de B1 y ${b2.length} de B2): primero las formas del presente, después los usos de B1 (deseos, recomendaciones, valoraciones, emociones, opinión negada y duda) y en B2 el imperfecto y el pluscuamperfecto de subjuntivo, el estilo indirecto en pasado, «como si», las temporales y las finales. Cada clase trae teoría, práctica con corrección, audio y conversación, y se da por Zoom, Meet, Preply o italki sin preparar nada aparte.`;

const faq = [
  { question: "¿Qué material interactivo hay para enseñar el subjuntivo en B1-B2?", answer },
  { question: "¿En qué orden enseño el subjuntivo?", answer: "Primero la forma del presente de subjuntivo, después los usos con un motivo claro (deseo, recomendación, valoración, emoción), luego la opinión negada y la duda, y por último el contraste «quiero ir / quiero que vayas». En B2 llegan el imperfecto de subjuntivo, el estilo indirecto en pasado, «como si», las temporales con futuro incierto y las finales." },
  { question: "¿Cómo practico indicativo o subjuntivo gratis?", answer: "En SpanishCue, el entrenador «¿Indicativo o subjuntivo?» es gratis y sin registro: frases por expresión (creo que, no creo que, cuando, aunque…) con corrección al instante." },
  { question: "¿Las clases sirven para clases online?", answer: "Sí. Se abren en el navegador y se comparten en pantalla en cualquier videollamada; el alumno no necesita cuenta." },
  { question: "¿Cuánto cuesta?", answer: `Con PRO (${PRICE_LABEL} o plan anual) se abren todas. También puedes comprar el pack de gramática de un nivel por ${usd(LEVEL_PACK_CENTS, "es")}, pago único, o probar todo 24 horas por ${dollars(DAY_PASS_CENTS, "es")}.` },
];

function LessonTable({ rows }: { rows: typeof b1 }) {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">#</th><th scope="col">Clase</th><th scope="col">Nivel</th></tr></thead>
        <tbody>
          {rows.map((lesson, index) => (
            <tr key={lesson.id}><td>{index + 1}</td><th scope="row"><Link className={styles.textLink} href={lesson.path!}>{lesson.title}</Link></th><td>{lesson.level}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SubjuntivoB1B2Page() {
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: SUBJUNTIVO_B1_B2_PATH, name: title, description, inLanguage: "es", about: ["subjuntivo B1", "subjuntivo B2", "material interactivo para enseñar el subjuntivo", "clases de español para profesores de ELE"] })} />
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: "Subjuntivo B1-B2", href: SUBJUNTIVO_B1_B2_PATH }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Para profesores de español</p>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.lead}>El subjuntivo se enseña mejor en orden y con un motivo para usarlo. Esta es la secuencia completa de B1 a B2, clase por clase, lista para dar en pantalla.</p>
          </section>

          <section className={styles.section} id="en-pocas-palabras" aria-labelledby="en-pocas-palabras-title">
            <h2 id="en-pocas-palabras-title">En pocas palabras</h2>
            <div className={styles.panel}><p>{answer}</p></div>
          </section>

          <Section title="Subjuntivo B1: la secuencia" intro="De la forma del presente a la opinión negada y la duda. Cada clase dura unos 60 minutos y termina con conversación.">
            <LessonTable rows={b1} />
          </Section>

          <Section title="Subjuntivo B2: la secuencia" intro="El pasado del subjuntivo y las oraciones que lo piden: estilo indirecto, como si, temporales, finales, causales y concesivas.">
            <LessonTable rows={b2} />
          </Section>

          <Section title="Qué tiene cada clase">
            <div className={styles.panel}>
              <ul>
                <li><strong>Teoría en pantalla</strong>: cuadros de formas completos y una regla por paso.</li>
                <li><strong>Práctica con corrección</strong>: el alumno responde y ve el error al momento.</li>
                <li><strong>Audio</strong>: diálogos para escuchar el modo en contexto.</li>
                <li><strong>Conversación</strong>: preguntas abiertas para que el alumno use el subjuntivo hablando de su vida.</li>
                <li><strong>PDF del tema</strong>: la teoría y los ejercicios para imprimir o mandar de tarea.</li>
              </ul>
            </div>
          </Section>

          <Section title="Para practicar gratis y para seguir">
            <div className={styles.twoCol}>
              <article className={styles.panel}>
                <h3>Gratis, sin registro</h3>
                <ul>
                  <li><Link className={styles.textLink} href="/indicativo-o-subjuntivo">¿Indicativo o subjuntivo?</Link>: entrenador por expresión.</li>
                  <li><Link className={styles.textLink} href="/material-ele/ejercicio/subjuntivo">Ejercicios de subjuntivo</Link> con soluciones.</li>
                </ul>
              </article>
              <article className={styles.panel}>
                <h3>Después de B2</h3>
                <ul>
                  {next.map((lesson) => <li key={lesson.id}><Link className={styles.textLink} href={lesson.path!}>{lesson.title}</Link> ({lesson.level})</li>)}
                </ul>
              </article>
            </div>
            <p>Para abrir toda la secuencia: <Link className={styles.textLink} href="/pase">24 horas por {dollars(DAY_PASS_CENTS, "es")}</Link>, el <Link className={styles.textLink} href={PACKS_PATH}>pack de gramática de B1 o B2</Link> por {usd(LEVEL_PACK_CENTS, "es")} o <Link className={styles.textLink} href={PRICING_PATH}>PRO</Link> con todo el catálogo.</p>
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
