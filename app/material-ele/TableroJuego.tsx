"use client";

import { useEffect, useState, type CSSProperties } from "react";
import css from "./tablero.module.css";
import print from "./print.module.css";

export type CasillaJuego = { n: number; text: string; answer?: string; effect?: "again" | "back" | "forward" | "skip" };

const COLUMNS = 5;
const MAX_PLAYERS = 4;
const start = () => Array.from({ length: MAX_PLAYERS }, () => 0);
const noSkips = () => Array.from({ length: MAX_PLAYERS }, () => false);

/** Row and column of a square on the board: the path goes left to right, then right to left, like a snake. */
function place(n: number) {
  const row = Math.floor((n - 1) / COLUMNS);
  const index = (n - 1) % COLUMNS;
  return { row: row + 1, column: row % 2 === 0 ? index + 1 : COLUMNS - index };
}
/** Where the path goes after a square: the arrow a printed board needs. */
function next(n: number, last: number) {
  if (n === last) return undefined;
  if (n % COLUMNS === 0) return "down";
  return Math.floor((n - 1) / COLUMNS) % 2 === 0 ? "right" : "left";
}

function Tokens({ at, positions, players }: { at: number; positions: number[]; players: number }) {
  const here = positions.slice(0, players).map((position, player) => (position === at ? player : -1)).filter((player) => player >= 0);
  if (!here.length) return null;
  return (
    <span className={`${css.tokens} ${print.noPrint}`}>
      {here.map((player) => <span className={css.token} data-player={player} key={player} aria-label={`Ficha del jugador ${player + 1}`}>{player + 1}</span>)}
    </span>
  );
}

/** The clock of a conversation board: it starts on a click, counts the seconds a square asks for and stops at zero. */
function Cronometro({ seconds }: { seconds: number }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (left === null || left <= 0) return;
    const timer = window.setTimeout(() => setLeft((value) => (value === null ? null : value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [left]);
  return (
    <p className={css.clock}>
      <button type="button" onClick={() => setLeft(seconds)}>{left === null ? `Empezar los ${seconds} segundos` : "Volver a empezar"}</button>
      <span role="timer" data-done={left === 0 ? "" : undefined}>{left === null ? `${seconds} s` : left > 0 ? `${left} s` : "Tiempo"}</span>
    </p>
  );
}

/**
 * The board itself, with a die and up to four tokens for a class that shares the screen. The server renders the
 * thirty squares whole, so the page reads and prints the same without JavaScript; the die, the tokens and the
 * panel of the current square are extras that never print.
 */
export default function TableroJuego({ casillas, task, seconds }: { casillas: CasillaJuego[]; task: string; /** Speaking time of a conversation board: the panel of the square shows a clock. */ seconds?: number }) {
  const last = casillas.length;
  const [players, setPlayers] = useState(2);
  const [positions, setPositions] = useState<number[]>(start);
  const [skips, setSkips] = useState<boolean[]>(noSkips);
  const [turn, setTurn] = useState(0);
  const [roll, setRoll] = useState<number | null>(null);
  const [pending, setPending] = useState<{ from: number; at: number } | null>(null);
  const [note, setNote] = useState("");
  const [winner, setWinner] = useState<number | null>(null);

  const reset = (count = players) => {
    setPlayers(count); setPositions(start()); setSkips(noSkips()); setTurn(0); setRoll(null); setPending(null); setNote(""); setWinner(null);
  };
  /** The turn passes to the next player; one who landed on «Un turno sin tirar» is skipped once. */
  const pass = (from: number, skipped: boolean[]) => {
    let player = (from + 1) % players;
    const cleared = [...skipped];
    let message = "";
    if (cleared[player]) {
      cleared[player] = false;
      message = `El jugador ${player + 1} se queda un turno sin tirar. `;
      player = (player + 1) % players;
    }
    setSkips(cleared); setTurn(player);
    return message;
  };
  const move = (player: number, to: number) => setPositions((current) => current.map((position, index) => (index === player ? to : position)));

  const throwDie = () => {
    if (pending || winner !== null) return;
    const value = 1 + Math.floor(Math.random() * 6);
    const from = positions[turn];
    const landed = from + value;
    setRoll(value);
    if (landed > last) { move(turn, last + 1); setWinner(turn); setNote(`El jugador ${turn + 1} llega a la meta.`); return; }
    const square = casillas[landed - 1];
    if (square.effect === "again") { move(turn, landed); setNote(`Casilla ${landed}: el jugador ${turn + 1} vuelve a tirar.`); return; }
    if (square.effect === "skip") {
      move(turn, landed);
      const skipped = skips.map((skip, index) => (index === turn ? true : skip));
      const message = pass(turn, skipped);
      setNote(`Casilla ${landed}: el jugador ${turn + 1} pasará un turno sin tirar. ${message}`);
      return;
    }
    const at = square.effect === "back" ? landed - 2 : square.effect === "forward" ? landed + 2 : landed;
    move(turn, at);
    setPending({ from, at });
    setNote(square.effect === "back" ? `Casilla ${landed}: retrocede dos casillas, hasta la ${at}.` : square.effect === "forward" ? `Casilla ${landed}: avanza dos casillas, hasta la ${at}.` : "");
  };
  const settle = (right: boolean) => {
    if (!pending) return;
    if (!right) move(turn, pending.from);
    const message = pass(turn, skips);
    setNote(`${right ? `Bien: el jugador ${turn + 1} se queda en la casilla ${pending.at}.` : `El jugador ${turn + 1} vuelve ${pending.from ? `a la casilla ${pending.from}` : "a la salida"}.`} ${message}`);
    setPending(null);
  };
  const current = pending ? casillas[pending.at - 1] : null;

  return (
    <div className={css.game}>
      <div className={`${css.controls} ${print.noPrint}`}>
        <div className={css.players} role="group" aria-label="Número de jugadores">
          <span>Jugadores</span>
          {[2, 3, 4].map((count) => <button type="button" key={count} aria-pressed={players === count} onClick={() => reset(count)}>{count}</button>)}
        </div>
        <button type="button" className={css.roll} onClick={throwDie} disabled={Boolean(pending) || winner !== null}>Tirar el dado</button>
        <p className={css.status} role="status" aria-live="polite">
          {winner !== null ? `Gana el jugador ${winner + 1}.` : pending ? `Ha salido un ${roll}. ${seconds ? "Habla" : "Responde"} el jugador ${turn + 1}.` : `${note ? `${note.trim()} ` : ""}Turno del jugador ${turn + 1}.`}
        </p>
        <button type="button" className={css.reset} onClick={() => reset()}>Empezar de nuevo</button>
      </div>

      {current ? (
        <div className={`${css.now} ${print.noPrint}`}>
          <p className={css.nowLabel}>Casilla {current.n} · jugador {turn + 1}{note ? ` · ${note}` : ""}</p>
          <p className={css.nowText}>{current.text}</p>
          {current.answer ? <details key={current.n}><summary>Ver la solución</summary><p>{current.answer}</p></details> : null}
          {seconds ? <Cronometro key={`${current.n}-${turn}`} seconds={seconds} /> : null}
          <div className={css.verdict}>
            <button type="button" onClick={() => settle(true)}>{seconds ? "Lo consigue: se queda" : "Bien: se queda"}</button>
            <button type="button" onClick={() => settle(false)}>{seconds ? "No llega: vuelve atrás" : "Mal: vuelve atrás"}</button>
          </div>
        </div>
      ) : null}

      <p className={css.task}>{task}</p>
      <p className={css.end} data-end="start">Salida <Tokens at={0} positions={positions} players={players} /></p>
      <ol className={css.board}>
        {casillas.map((square) => {
          const { row, column } = place(square.n);
          return (
            <li
              className={css.cell} key={square.n} data-effect={square.effect} data-next={next(square.n, last)}
              data-active={pending?.at === square.n ? "" : undefined}
              style={{ "--row": row, "--column": column } as CSSProperties}
            >
              <span className={css.number}>{square.n}</span>
              <span className={css.text}>{square.text}</span>
              <Tokens at={square.n} positions={positions} players={players} />
            </li>
          );
        })}
      </ol>
      <p className={css.end} data-end="goal">Meta <Tokens at={last + 1} positions={positions} players={players} /></p>
    </div>
  );
}
