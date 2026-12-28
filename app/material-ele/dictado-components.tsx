import Link from "next/link";
import { Section } from "../growth/components";
import { codigoCorreccion, dictadoGroups, dictadoLevelPages, dictadoPauses, dictadoRange, dictadoWords, signosDictado, tiposDictado, type Dictado, type DictadoLevelPage } from "./dictados";
import styles from "../growth/growth.module.css";
import ele from "./material-ele.module.css";
import css from "./dictado.module.css";
import print from "./print.module.css";

/**
 * One dictation as the teacher needs it: what it practises, the words worth a warning, the text with the pauses of
 * the reading and one task for afterwards. Server-rendered whole. The text sits in an open <details>, so a teacher
 * who shares the screen can fold it away before dictating, and the bars between the groups are drawn by CSS: the
 * words in the HTML are the clean text.
 */
export function DictadoBlock({ item, number }: { item: Dictado; number: number }) {
  return (
    <Section id={item.slug} title={`Dictado ${number}. ${item.title}`}>
      <ul className={css.meta} aria-label="Ficha del dictado">
        <li>{item.level}</li>
        <li>{item.kind}</li>
        <li>{dictadoWords(item)} palabras</li>
        <li>{dictadoPauses(item)} pausas</li>
      </ul>
      <p>Practica: {item.practises}.</p>
      <div className={css.task}>
        <h3>Antes de dictar</h3>
        <dl className={css.watch}>
          {item.watch.map(([term, why]) => <div key={term}><dt>{term}</dt><dd>{why}.</dd></div>)}
        </dl>
      </div>
      <details className={css.textBox} open>
        <summary>Texto del dictado <span className={print.noPrint}>(pulsa para ocultarlo si compartes la pantalla)</span></summary>
        <article className={css.text} lang="es">
          {dictadoGroups(item).map((groups, index) => (
            <p key={index}>
              {groups.map((group, position) => <span className={css.group} key={position}>{group}{position < groups.length - 1 ? " " : ""}</span>)}
            </p>
          ))}
        </article>
        <p className={css.legend}>Cada barra marca una pausa: lee el grupo de palabras, espera a que el alumno lo escriba y sigue.</p>
      </details>
      <div className={css.task}>
        <h3>Después del dictado</h3>
        <p>{item.after}</p>
      </div>
    </Section>
  );
}

/** The dictations of one level in a table: kind of text, length and what each one practises. Titles jump to the text. */
export function DictadoTable({ page, link }: { page: DictadoLevelPage; link?: boolean }) {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">Dictado</th><th scope="col">Tipo de texto</th><th scope="col">Palabras</th><th scope="col">Qué practica</th></tr></thead>
        <tbody>
          {page.items.map((item) => (
            <tr key={item.slug}>
              <th scope="row">{link ? <Link href={`${page.path}#${item.slug}`}>{item.title}</Link> : <a href={`#${item.slug}`}>{item.title}</a>}</th>
              <td>{item.kind}</td><td>{dictadoWords(item)}</td><td>{item.practises}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** One card per level with the titles of its dictations. `current` leaves that level out (the page already shows it). */
export function DictadoLevelCards({ current }: { current?: string }) {
  return (
    <div className={styles.cardGrid}>
      {dictadoLevelPages.filter((page) => page.level !== current).map((page) => {
        const [min, max] = dictadoRange(page.level);
        return (
          <Link className={styles.levelCard} key={page.path} href={page.path}>
            <em>{page.level} · {min}–{max} palabras</em>
            <b>Dictados {page.level}</b>
            <span>{page.items.map((item) => item.title).join(" · ")}</span>
          </Link>
        );
      })}
    </div>
  );
}

/** How each punctuation sign is said aloud while dictating. */
export function SignosTable() {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">Signo</th><th scope="col">Cómo se dice al dictar</th><th scope="col">Uso o ejemplo</th></tr></thead>
        <tbody>
          {signosDictado.map((item) => <tr key={item.name}><th scope="row"><span className={css.sign}>{item.sign}</span></th><td>{item.name}</td><td>{item.example}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

/** The letters a teacher writes in the margin when correcting. */
export function CodigoTable() {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">Marca</th><th scope="col">Qué indica</th><th scope="col">Ejemplo</th></tr></thead>
        <tbody>
          {codigoCorreccion.map((item) => <tr key={item.mark}><th scope="row"><span className={css.mark}>{item.mark}</span></th><td>{item.means}</td><td>{item.example}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

/** The six ways of dictating, each with the level where it works best. */
export function TiposTable() {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">Tipo de dictado</th><th scope="col">Desde</th><th scope="col">Cómo se hace</th></tr></thead>
        <tbody>
          {tiposDictado.map((item) => <tr key={item.name}><th scope="row">{item.name}</th><td>{item.level}</td><td>{item.how}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}
