import Link from "next/link";
import { Section } from "../growth/components";
import { ESCRITURA_LEVELS, codigoEscritura, conectoresEscritura, escrituraLevelPages, formulasCarta, isModelHeading, modelLine, pasosEscritura, rubricaEscritura, tareaWords, type EscrituraLevel, type EscrituraLevelPage, type TareaEscrita } from "./escritura";
import styles from "../growth/growth.module.css";
import ele from "./material-ele.module.css";
import css from "./escritura.module.css";
import print from "./print.module.css";

/**
 * One writing task as a student receives it: the situation, what the text must include, phrases to lean on and
 * what to look at when revising; the model text comes last. Server-rendered whole. The model sits in an open
 * <details>: a teacher who shares the screen, or who prints the sheet for a student, folds it first, and a folded
 * model is not printed. On paper the student's part fills one sheet and an open model follows whole, never split.
 */
export function TareaBlock({ item, number, band }: { item: TareaEscrita; number: number; band: [number, number] }) {
  return (
    <Section id={item.slug} title={`Tarea ${number}. ${item.title}`}>
      <ul className={css.meta} aria-label="Ficha de la tarea">
        <li>{item.level}</li>
        <li>{item.kind}</li>
        <li>{band[0]} a {band[1]} palabras</li>
      </ul>
      <p>Practica: {item.practises}.</p>
      <div className={css.sheet}>
        <h3>La tarea</h3>
        <p>{item.situation}</p>
        <p className={css.label}>En tu texto:</p>
        <ul className={css.points}>
          {item.points.map((point) => <li key={point}>{point}.</li>)}
        </ul>
        {item.data ? (
          <>
            <p className={css.label}>Datos que debes usar:</p>
            <ul className={css.points}>
              {item.data.map((line) => <li key={line}>{line}.</li>)}
            </ul>
          </>
        ) : null}
        <p className={css.length}>Extensión: entre {band[0]} y {band[1]} palabras.</p>
      </div>
      <div className={css.task}>
        <h3>Frases útiles</h3>
        <dl className={css.useful}>
          {item.useful.map(([label, phrases]) => <div key={label}><dt>{label}</dt><dd>{phrases}</dd></div>)}
        </dl>
      </div>
      <div className={css.task}>
        <h3>Para revisar el texto</h3>
        <ul className={css.check}>
          {item.check.map((point) => <li key={point}>{point}.</li>)}
        </ul>
      </div>
      <details className={css.modelBox} open>
        <summary>Texto modelo · {tareaWords(item)} palabras <span className={print.noPrint}>(pulsa para ocultarlo antes de compartir la pantalla o de imprimir)</span></summary>
        <article className={css.model} lang="es">
          {item.model.map((paragraph, index) => <p className={isModelHeading(paragraph) ? css.heading : undefined} key={index}>{modelLine(paragraph)}</p>)}
        </article>
      </details>
    </Section>
  );
}

/** The tasks of one level in a table: kind of text, length of the model and what each one practises. Titles jump to the task. */
export function TareaTable({ page, link }: { page: EscrituraLevelPage; link?: boolean }) {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">Tarea</th><th scope="col">Tipo de texto</th><th scope="col">Palabras del modelo</th><th scope="col">Qué practica</th></tr></thead>
        <tbody>
          {page.items.map((item) => (
            <tr key={item.slug}>
              <th scope="row">{link ? <Link href={`${page.path}#${item.slug}`}>{item.title}</Link> : <a href={`#${item.slug}`}>{item.title}</a>}</th>
              <td>{item.kind}</td><td>{tareaWords(item)}</td><td>{item.practises}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** One card per level with the titles of its tasks. `current` leaves that level out (the page already shows it). */
export function EscrituraLevelCards({ current }: { current?: string }) {
  return (
    <div className={styles.cardGrid}>
      {escrituraLevelPages.filter((page) => page.level !== current).map((page) => (
        <Link className={styles.levelCard} key={page.path} href={page.path}>
          <em>{page.level} · {page.band[0]}–{page.band[1]} palabras</em>
          <b>Expresión escrita {page.level}</b>
          <span>{page.items.map((item) => item.title).join(" · ")}</span>
        </Link>
      ))}
    </div>
  );
}

/** The five steps of a writing task in class. */
export function PasosEscritura() {
  return (
    <div className={styles.panel}>
      <ol className={css.steps}>
        {pasosEscritura.map((step) => <li key={step.name}><strong>{step.name} ({step.time}).</strong> {step.how}</li>)}
      </ol>
    </div>
  );
}

/** The working rubric: four criteria, three points each. */
export function RubricaTable() {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">Criterio</th><th scope="col">3 puntos</th><th scope="col">2 puntos</th><th scope="col">1 punto</th></tr></thead>
        <tbody>
          {rubricaEscritura.map((row) => <tr key={row.criterion}><th scope="row">{row.criterion}<br /><span style={{ fontWeight: 400 }}>{row.asks}</span></th><td>{row.three}</td><td>{row.two}</td><td>{row.one}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

/** The letters a teacher writes in the margin when correcting a text. */
export function CodigoEscrituraTable() {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">Marca</th><th scope="col">Qué indica</th><th scope="col">Ejemplo</th></tr></thead>
        <tbody>
          {codigoEscritura.map((item) => <tr key={item.mark}><th scope="row"><span className={css.mark}>{item.mark}</span></th><td>{item.means}</td><td>{item.example}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

/** Connectors by level. With `upTo`, only the levels up to that one: what a student of that level already has. */
export function ConectoresTable({ upTo }: { upTo?: EscrituraLevel }) {
  const levels = upTo ? ESCRITURA_LEVELS.slice(0, ESCRITURA_LEVELS.indexOf(upTo) + 1) : ESCRITURA_LEVELS;
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">Nivel</th><th scope="col">Para añadir</th><th scope="col">Para contrastar</th><th scope="col">Causa y consecuencia</th><th scope="col">Para ordenar y cerrar</th></tr></thead>
        <tbody>
          {levels.map((level) => {
            const row = conectoresEscritura[level];
            return <tr key={level}><th scope="row">{level}</th><td>{row.add}</td><td>{row.contrast}</td><td>{row.cause}</td><td>{row.order}</td></tr>;
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Greetings and sign-offs by register. */
export function FormulasTable() {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">Registro</th><th scope="col">Cuándo se usa</th><th scope="col">Saludo</th><th scope="col">Despedida</th></tr></thead>
        <tbody>
          {formulasCarta.map((row) => <tr key={row.register}><th scope="row">{row.register}</th><td>{row.when}</td><td>{row.greeting}</td><td>{row.closing}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}
