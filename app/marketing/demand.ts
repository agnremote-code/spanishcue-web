import { lessons, type Lesson } from "../lesson-catalog";

/**
 * Ale 2026-12-15 («vender lo que más se busca»): the people who land on SpanishCue come for listening, conversation
 * and the season's class (GSC 28 d to 14/12: Navidad/Reyes/año nuevo pages 144 clicks, conversation pages 153,
 * listening pages 126), but every offer on those pages sold «teoría, ejercicios…», i.e. grammar. This maps the page a
 * teacher landed on to what they were looking for, so the offer under the hero sells that, with the real covers and
 * the real number of classes of that kind. Grammar pages keep the general offer.
 */
export type Demand = "escucha" | "conversacion" | "fiestas";

export function demandForPath(path: string): Demand | undefined {
  const p = path.toLowerCase();
  if (/navidad|reyes-magos|nochevieja|ano-nuevo|christmas/.test(p)) return "fiestas";
  if (/comprension-auditiva|escucha|listening/.test(p)) return "escucha";
  if (/conversacion|conversation|juegos-de-|preguntas-para-|debate|speaking|roleplay/.test(p)) return "conversacion";
  return undefined;
}

const hasListening = (lesson: Lesson) => lesson.category === "Escucha" || (lesson.searchAliases ?? []).some((alias) => alias === "comprensión auditiva");
const newestFirst = (a: Lesson, b: Lesson) => (b.news?.addedAt ?? "").localeCompare(a.news?.addedAt ?? "");

/** Seasonal classes, in the order a teacher needs them in December–January. */
const FIESTAS_IDS = [288, 289, 249];

export function demandLessons(demand: Demand): Lesson[] {
  if (demand === "fiestas") return FIESTAS_IDS.map((id) => lessons.find((lesson) => lesson.id === id)).filter((lesson): lesson is Lesson => Boolean(lesson));
  const pool = demand === "escucha" ? lessons.filter(hasListening) : lessons.filter((lesson) => lesson.category === "Conversación");
  // Covers first: the 3D worlds and classics with art (newest), so the three thumbnails look like the product.
  return [...pool].sort((a, b) => Number(Boolean(b.special)) - Number(Boolean(a.special)) || newestFirst(a, b));
}

export const demandCount = (demand: Demand): number => demandLessons(demand).length;

/**
 * 2026-12-22: the exercise pages get the most Google clicks, from teachers who want something to print, and the
 * card under their hero sold «clases para proyectar». Every grammar class has its full-topic PDF (theory, vocabulary,
 * exercises and answers; tests/grammar-pdf), which is PRO and opens with the US$1 pass: that is what the card names
 * there. Spanish pages only.
 */
export const wantsTopicPdf = (path: string): boolean => /^\/material-ele\/ejercicio\/|^\/descargas\/cuaderno-de-ejercicios/.test(path.toLowerCase());
export const grammarClassCount = lessons.filter((lesson) => lesson.category === "Gramática").length;
