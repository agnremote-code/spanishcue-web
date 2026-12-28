import Link from "next/link";
import { reglasTablero, sinDado, tableroCasillas, tableros, variantesTablero, type Tablero } from "./tableros";
import styles from "../growth/growth.module.css";
import ele from "./material-ele.module.css";
import css from "./tablero.module.css";

/** Boards in a table: level and what each one practises. The name opens the board. */
export function TableroTable({ items }: { items: Tablero[] }) {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">Tablero</th><th scope="col">Nivel</th><th scope="col">Qué practica</th></tr></thead>
        <tbody>
          {items.map((board) => <tr key={board.slug}><th scope="row"><Link href={board.path}>{board.name}</Link></th><td>{board.level}</td><td>{board.practises}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

/** One card per board. `current` leaves that board out (its page already shows it). */
export function TableroCards({ items = tableros, current }: { items?: Tablero[]; current?: string }) {
  return (
    <div className={styles.cardGrid}>
      {items.filter((board) => board.slug !== current).map((board) => (
        <Link className={styles.levelCard} key={board.slug} href={board.path}>
          <em>{board.level} · {board.kind === "gramatica" ? "gramática" : "conversación"}</em>
          <b>{board.name}</b>
          <span>{board.practises}</span>
        </Link>
      ))}
    </div>
  );
}

/** The answer key of a grammar board, square by square. The four shared squares have no sentence and are left out. */
export function SolucionesTable({ board }: { board: Tablero }) {
  return (
    <div className={ele.tableWrap}>
      <table className={`${ele.compare} ${css.key} ${css.paper}`}>
        <thead><tr><th scope="col">Casilla</th><th scope="col">Frase</th><th scope="col">Solución</th></tr></thead>
        <tbody>
          {tableroCasillas(board).filter((square) => square.answer).map((square) => <tr key={square.n}><th scope="row">{square.n}</th><td>{square.text}</td><td>{square.answer}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

/** The slips a teacher will hear on this board, with the right form and the reason in one line. */
export function ErroresTable({ board }: { board: Tablero }) {
  return (
    <div className={ele.tableWrap}>
      <table className={`${ele.compare} ${css.paper}`}>
        <thead><tr><th scope="col">Lo que dice el alumno</th><th scope="col">Forma correcta</th><th scope="col">Por qué</th></tr></thead>
        <tbody>
          {(board.errors ?? []).map(([wrong, right, why]) => <tr key={wrong}><th scope="row"><span className={css.wrong}>{wrong}</span></th><td><strong>{right}</strong></td><td>{why}.</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

/**
 * The six rules of every board, numbered. With a `board`, the third rule is what that board asks for and the fourth
 * says what counts as a good turn on it: the right form on a grammar board, the whole speaking time on a conversation one.
 */
export function ReglasList({ board }: { board?: Tablero }) {
  const own = (index: number, how: string) => {
    if (!board) return how;
    if (index === 2) return `${board.task} Los demás escuchan: son el jurado.`;
    if (index === 3) {
      return board.kind === "gramatica"
        ? "Si la respuesta es correcta, la ficha se queda. Si no lo es, vuelve a la casilla de la que salió y se dice la forma correcta."
        : `Si habla los ${board.seconds} segundos con frases completas, la ficha se queda. Si se calla antes, vuelve a la casilla de la que salió.`;
    }
    return how;
  };
  return (
    <ol className={css.steps}>
      {reglasTablero.map(([name, how], index) => <li key={name}><strong>{name}.</strong> {own(index, how)}</li>)}
    </ol>
  );
}

/** Other ways of playing the same board. */
export function VariantesTable() {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">Variante</th><th scope="col">Para qué clase</th><th scope="col">Cómo se juega</th></tr></thead>
        <tbody>
          {variantesTablero.map((item) => <tr key={item.name}><th scope="row">{item.name}</th><td>{item.forWhom}</td><td>{item.how}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

/** What to use when there is no die in the classroom. */
export function SinDadoTable() {
  return (
    <div className={ele.tableWrap}>
      <table className={ele.compare}>
        <thead><tr><th scope="col">En lugar del dado</th><th scope="col">Cómo se usa</th></tr></thead>
        <tbody>
          {sinDado.map(([name, how]) => <tr key={name}><th scope="row">{name}</th><td>{how}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}
