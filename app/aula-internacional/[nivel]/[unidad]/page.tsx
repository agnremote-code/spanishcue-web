import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, GrowthFooter, JsonLd, Section } from "../../../growth/components";
import { learningResourceSchema, webPageSchema } from "../../../growth/schema";
import { EleLessonGrid, EleTopbar, ElePageDates, eleLessonCards, eleMetadata } from "../../../material-ele/components";
import { MANUALES_PATH, AULA_SOURCE, manualUnitBySlug, manualUnits, manualesPublished } from "../../../manuales/data";
import { unitDescription, unitFichas, unitTitle } from "../../../manuales/units";
import styles from "../../../growth/growth.module.css";
import sheet from "../../../material-ele/ficha.module.css";
import man from "../../../manuales/manuales.module.css";

type Props = { params: Promise<{ nivel: string; unidad: string }> };
export function generateStaticParams() {
  return manualUnits.map((item) => ({ nivel: item.level, unidad: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { nivel, unidad } = await params;
  const item = manualUnitBySlug(nivel, unidad);
  return item ? eleMetadata(item.path, unitTitle(item), unitDescription(item)) : {};
}

export default async function ManualUnitPage({ params }: Props) {
  const { nivel, unidad } = await params;
  const item = manualUnitBySlug(nivel, unidad);
  if (!item) notFound();
  const fichas = unitFichas(item);
  const index = manualUnits.indexOf(item);
  const prev = manualUnits[index - 1];
  const next = manualUnits[index + 1];
  const levelAnchor = `${MANUALES_PATH}#${item.level}`;
  const dates = { datePublished: manualesPublished, dateModified: manualesPublished };
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: item.path, name: unitTitle(item), description: unitDescription(item), inLanguage: "es", educationalLevel: item.cefr, dates, about: [item.levelLabel, `unidad ${item.number}`, ...item.grammar.slice(0, 3)] })} />
          <JsonLd data={learningResourceSchema({ pathname: item.path, name: unitTitle(item), description: unitDescription(item), learningResourceType: "Lesson plan", interactivityType: "mixed", educationalLevel: item.cefr, inLanguage: "es", roles: ["teacher"], teaches: item.grammar })} />
          <EleTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Manuales", href: MANUALES_PATH }, { name: item.levelLabel, href: levelAnchor }, { name: `Unidad ${item.number}`, href: item.path }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Compatible con {item.levelLabel} · Nivel {item.cefr}</p>
            <h1 className={styles.title}>{item.levelLabel}, unidad {item.number} («{item.manualTitle}»): fichas, juego y error típico</h1>
            <ElePageDates dates={dates} />
            <p className={styles.lead}>
              Material propio de SpanishCue para acompañar la unidad {item.number} de {item.levelLabel}, cuya tarea final es {item.task}. Aquí tienes
              qué gramática y qué funciones trabaja la unidad, tres fichas gratis para practicarla, un juego de conversación listo para la clase y el
              error típico que vas a corregir más veces.
            </p>
          </section>

          <Section title="Qué trabaja la unidad">
            <div className={man.facts}>
              <div><h3>Comunicación</h3><ul>{item.functions.map((line) => <li key={line}>{line}</li>)}</ul></div>
              <div><h3>Gramática</h3><ul>{item.grammar.map((line) => <li key={line}>{line}</li>)}</ul></div>
              <div><h3>Léxico</h3><ul>{item.vocabulary.map((line) => <li key={line}>{line}</li>)}</ul></div>
            </div>
            <div className={styles.prose}>{item.overview.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}</div>
            {item.table ? (
              <div className={sheet.tableWrap}><table className={sheet.table}>
                <caption>{item.table.title}</caption>
                <thead><tr>{item.table.head.map((cell, c) => <th key={c}>{cell}</th>)}</tr></thead>
                <tbody>{item.table.rows.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c}>{cell}</td>)}</tr>)}</tbody>
              </table></div>
            ) : null}
          </Section>

          <Section title="Tres fichas para practicarla" intro="Fichas propias de SpanishCue, con teoría, errores típicos, ejercicios y soluciones. Se imprimen en PDF.">
            <div className={styles.cardGrid}>
              {fichas.map((ficha) => (
                <div className={`${styles.levelCard} ${man.ficha}`} key={ficha.id} data-unidad-ficha>
                  <em>{ficha.level} · {ficha.complete ? "Ficha completa y gratis" : "Muestra gratis"}</em>
                  <b>{ficha.name}</b>
                  <span><Link href={ficha.href}>Abrir la ficha</Link>{ficha.solucionario ? <> · <Link href={ficha.solucionario}>Solucionario</Link></> : null}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title={`Juego de conversación: ${item.game.name}`}>
            <div className={styles.panel}>
              <p><b>Preparación.</b> {item.game.prep}</p>
              <ol>{item.game.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              <p><b>Variante.</b> {item.game.variant}</p>
            </div>
          </Section>

          <Section title="Error típico de la unidad">
            <div className={man.error}>
              <p><s>{item.error.wrong}</s> → <strong>{item.error.right}</strong></p>
              <p>{item.error.why}</p>
            </div>
          </Section>

          <Section title="Consejo para la clase">
            <div className={styles.prose}><p>{item.tip}</p></div>
          </Section>

          <Section title="Las clases interactivas de estas fichas" intro="Cada ficha sale de una clase de SpanishCue lista para proyectar, con teoría animada, ejercicios y conversación.">
            <EleLessonGrid lessons={eleLessonCards(item.fichaIds)} compact />
          </Section>

          <nav className={man.pager} aria-label={`Unidades de ${item.levelLabel}`}>
            {prev ? <Link href={prev.path}>← Unidad {prev.number}: {prev.manualTitle}</Link> : <span />}
            <Link href={levelAnchor}>Todas las unidades</Link>
            {next ? <Link href={next.path}>Unidad {next.number}: {next.manualTitle} →</Link> : <span />}
          </nav>

          <aside className={man.source} data-fuente>
            <p><b>Fuente del índice.</b> Los contenidos de la unidad están resumidos con nuestras palabras a partir del índice público del libro: <a href={AULA_SOURCE.url} rel="nofollow noopener" target="_blank">{AULA_SOURCE.label}</a>. Para el orden de las actividades consultamos también la <a href={AULA_SOURCE.secondary.url} rel="nofollow noopener" target="_blank">{AULA_SOURCE.secondary.label}</a>.</p>
            <p><b>Sin afiliación.</b> Aula Internacional Plus es una obra de la editorial Difusión. SpanishCue no está afiliado a Difusión ni a los autores del libro, y esta página no reproduce textos, imágenes ni ejercicios del manual: el material, el juego y las explicaciones son propios.</p>
          </aside>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
