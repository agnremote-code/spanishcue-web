import Link from "next/link";
import ChoiceQuiz from "../mini-apps/ChoiceQuiz";
import { Section } from "../growth/components";
import { lecturaLevelPages, lecturaRange, lecturaWords, type Lectura, type LecturaLevelPage } from "./lecturas";
import styles from "../growth/growth.module.css";
import ele from "./material-ele.module.css";
import css from "./lectura.module.css";

/**
 * One reading text with its five tasks. Server-rendered whole: the text, every question and every answer are in the
 * HTML (the answers inside <details>), so the page reads the same without JavaScript and for search engines. The
 * multiple-choice block is the shared ChoiceQuiz, which checks each answer as the student taps it.
 */
export function LecturaBlock({ text, number }: { text: Lectura; number: number }) {
  return (
    <Section id={text.slug} title={`Texto ${number}. ${text.title}`}>
      <ul className={css.meta} aria-label="Ficha del texto">
        <li>{text.level}</li>
        <li>{text.kind}</li>
        <li>{lecturaWords(text)} palabras</li>
      </ul>
      <article className={css.text} lang="es">
        {text.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </article>
      <div className={css.task}>
        <h3>Preguntas de comprensión</h3>
        <p>Pulsa la opción que completa cada frase según el texto: la página te dice si es correcta y por qué.</p>
        <ChoiceQuiz items={text.questions} />
      </div>
      <div className={css.task}>
        <h3>¿Verdadero o falso?</h3>
        <p>Busca en el texto la frase que lo demuestra antes de abrir la respuesta.</p>
        <ol className={css.trueFalse}>
          {text.trueFalse.map((item) => (
            <li key={item.text}>
              {item.text}
              <details><summary>Ver la respuesta</summary><p><strong>{item.answer ? "Verdadero" : "Falso"}.</strong> {item.why}</p></details>
            </li>
          ))}
        </ol>
      </div>
      <div className={css.task}>
        <h3>Vocabulario del texto</h3>
        <dl className={css.glossary}>
          {text.glossary.map(([term, meaning]) => <div key={term}><dt>{term}: </dt><dd>{meaning}</dd></div>)}
        </dl>
      </div>
      <div className={css.task}>
        <h3>Para conversar</h3>
        <ul className={css.talk}>{text.talk.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <div className={css.task}>
        <h3>Para escribir</h3>
        <p>{text.write}</p>
        <p>Este texto practica: {text.practises}.</p>
      </div>
    </Section>
  );
}

/** The texts of one level in a table: what kind of text each one is and how long. Each title jumps to its text. */
export function LecturaTable({ page }: { page: LecturaLevelPage }) {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">Texto</th><th scope="col">Tipo de texto</th><th scope="col">Palabras</th><th scope="col">Qué practica</th></tr></thead>
        <tbody>
          {page.texts.map((text) => (
            <tr key={text.slug}><th scope="row"><a href={`#${text.slug}`}>{text.title}</a></th><td>{text.kind}</td><td>{lecturaWords(text)}</td><td>{text.practises}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** One card per level with the titles of its texts. `current` leaves that level out (the page already shows it). */
export function LecturaLevelCards({ current }: { current?: string }) {
  return (
    <div className={styles.cardGrid}>
      {lecturaLevelPages.filter((page) => page.level !== current).map((page) => {
        const [min, max] = lecturaRange(page.level);
        return (
          <Link className={styles.levelCard} key={page.path} href={page.path}>
            <em>{page.level} · {min}–{max} palabras</em>
            <b>Comprensión lectora {page.level}</b>
            <span>{page.texts.map((text) => text.title).join(" · ")}</span>
          </Link>
        );
      })}
    </div>
  );
}
