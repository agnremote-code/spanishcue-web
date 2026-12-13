import type { FichaContent } from "./ficha-content";
import type { ActividadPage, EjercicioPage, PreguntasPage } from "./actividades";
import type { ElePage } from "./data";
import type { GuiaPage } from "./guias";
import type { Plantilla } from "./plantillas";
import type { TemaLevelPage, TemaPage } from "./temas";
import { SITE_ORIGIN } from "../seo";
import freeAudioClips from "./audios-gratis.json";

/**
 * Extractability (owner plan «máxima citabilidad», phase 2, 2026-12-02). Two pieces per resource and topic page:
 *
 * 1. `answer`: the first paragraph under the H1 answers the literal query of the title in fewer than 40 words,
 *    with no preamble. Built only from the page's own data (counts, level, minutes), never from invented claims.
 * 2. `listo`: a five-line mini-sequence for a class, shown in a <pre> block that ends with
 *    «Fuente: SpanishCue — <canonical URL>», so a copy of the block keeps its attribution.
 *
 * Plain text only (no Markdown), because both are shown as text and copied as text.
 */
export const ANSWER_MAX_WORDS = 39;
export const sourceLine = (path: string) => `Fuente: SpanishCue — ${SITE_ORIGIN}${path}`;

const plain = (text: string) => text.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\s+/g, " ").trim();
const words = (text: string) => text.split(/\s+/).filter(Boolean).length;
const lower = (text: string) => (/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(text) ? `${text.charAt(0).toLowerCase()}${text.slice(1)}` : text);
const noDot = (text: string) => plain(text).replace(/[.。]+$/, "");
const clip = (text: string, max = 90) => {
  const clean = noDot(text);
  return clean.length <= max ? clean : `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
};
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Keeps whole sentences while they fit; otherwise cuts at a word boundary. Always under 40 words. */
export function shortAnswer(text: string): string {
  const clean = plain(text);
  if (words(clean) <= ANSWER_MAX_WORDS) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+/g) ?? [clean];
  let out = "";
  for (const sentence of sentences) {
    const next = `${out} ${sentence.trim()}`.trim();
    if (words(next) > ANSWER_MAX_WORDS) break;
    out = next;
  }
  if (out) return out;
  return `${clean.split(/\s+/).slice(0, ANSWER_MAX_WORDS - 1).join(" ").replace(/[,;:]$/, "")}…`;
}

export type Extractable = { answer: string; listo: string[] };

/** Complete or sample worksheet. `free` marks the complete free sheet (no payment words there, owner rule). */
export function fichaExtractable(input: { name: string; level: string; path: string; free: boolean }, content: FichaContent): Extractable {
  const parts = [
    content.theory.length ? plural(content.theory.length, "punto de teoría", "puntos de teoría") : "",
    content.mistakes.length ? plural(content.mistakes.length, "error típico", "errores típicos") : "",
    plural(content.exercises.length, "ejercicio con solución", "ejercicios con soluciones"),
  ].filter(Boolean);
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(", ")} y ${parts[parts.length - 1]}` : parts[0];
  const tail = input.free ? "Completa, gratis y en PDF, sin registro." : "Muestra gratis en PDF de una clase interactiva.";
  const answer = shortAnswer(`Ficha ELE ${input.level} de ${lower(noDot(input.name))}: ${list}. ${tail}`);
  const labels = content.theory.map((concept) => clip(concept.label, 40)).slice(0, 3).join(" / ");
  const mistake = content.mistakes[0];
  // Beginner (A1) bilingual talk cards carry an English gloss after « · »; the sequence keeps the Spanish prompt.
  const spanish = (text: string) => text.split(" · ")[0];
  const produce = content.writing ? `escribir «${clip(content.writing.title, 60)}»` : content.talk[0] ? `conversar: ${clip(spanish(content.talk[0]))}` : "cada alumno escribe tres frases propias con la estructura";
  const warm = content.talk[1] ?? content.talk[0];
  return {
    answer,
    listo: [
      `1. Calentamiento (5 min): ${warm ? clip(spanish(warm)) : "¿qué sabes ya de este tema? Tres ejemplos en voz alta"}`,
      `2. Presentación (10 min): ${labels || clip(content.subtitle)}`,
      `3. Práctica (15 min): ejercicios 1–${content.exercises.length} de la ficha, sin mirar las soluciones`,
      `4. Corrección (10 min): ${mistake ? `${clip(mistake.wrong, 50)} → ${clip(mistake.right, 50)}` : "soluciones de la ficha, una por una, con el porqué"}`,
      `5. Producción (10 min): ${produce}`,
    ],
  };
}

export function guiaExtractable(page: GuiaPage, short?: { answer: string; steps: string[] }): Extractable {
  const answer = shortAnswer(short?.answer ?? page.intro);
  const steps = (short?.steps ?? []).slice(0, 3).map((step) => clip(step, 110));
  const sections = page.sections.map((section) => `Para profundizar: ${clip(section.title, 80)}`);
  const lines = [...steps, ...sections].slice(0, 4);
  return { answer, listo: [...lines.map((line, index) => `${index + 1}. ${line}`), `5. Cierre: ${clip(page.faq[0]?.question ?? "repasa lo aprendido con una pregunta abierta", 100)}`] };
}

/** Material ELE level or topic guide (/material-ele/<slug>): activities with minutes, one exercise, classes. */
export function eleExtractable(page: ElePage): Extractable {
  const who = page.kind === "level" ? `para ${page.kicker.split("·").pop()?.trim().toLowerCase() || "tu nivel"}` : `de ${lower(page.label)}`;
  const answer = shortAnswer(`${page.kind === "level" ? page.label : `Material ELE de ${lower(page.label)}`} gratis: ${plural(page.activities.length, "actividad", "actividades")} con pasos y frases modelo${page.exercise ? ", un ejercicio con soluciones" : ""} y ${plural(page.lessonIds.length, "clase interactiva", "clases interactivas")} ${who}.`);
  const acts = page.activities.slice(0, 3).map((activity, index) => `${index + 2}. ${activity.name} (${activity.minutes} min): ${clip(activity.goal, 80)}`);
  return {
    answer,
    listo: [
      `1. Calentamiento (5 min): ${clip(page.keyPoints.items[0] ?? page.intro, 90)}`,
      ...acts,
      ...Array.from({ length: Math.max(0, 3 - acts.length) }, (_, index) => `${acts.length + index + 2}. ${clip(page.keyPoints.items[index + 1] ?? "práctica guiada con corrección", 90)}`),
      `5. Cierre (5 min): ${page.exercise ? `ejercicio «${clip(page.exercise.title, 60)}» con soluciones` : clip(page.errors[0] ?? "corrige los errores típicos del tema", 90)}`,
    ],
  };
}

function topicListo(warmups: string[], goals: string[], speaking: string[], name: string): string[] {
  return [
    `1. Calentamiento (5 min): ${clip(warmups[0] ?? `¿qué sabes ya de ${lower(name)}?`)}`,
    `2. Presentación (10 min): ${clip(goals[0] ?? name)}`,
    `3. Práctica guiada (15 min): ${clip(goals[1] ?? "ejercicios de la clase con corrección")}`,
    `4. Práctica libre (10 min): ${clip(speaking[0] ?? goals[2] ?? "role-play en parejas")}`,
    `5. Cierre (5 min): ${clip(speaking[1] ?? "cada alumno dice dos frases nuevas con lo aprendido")}`,
  ];
}

const span = (levels: string[]) => (levels.length > 1 ? `${levels[0]}–${levels[levels.length - 1]}` : levels[0] ?? "A1");

export function temaExtractable(page: TemaPage): Extractable {
  const free = page.freeCount ? ` ${page.freeCount === 1 ? "Una es gratis" : `${page.freeCount} son gratis`}.` : "";
  return {
    answer: shortAnswer(`${page.name} en clase de ELE: ${plural(page.lessonIds.length, "clase interactiva", "clases interactivas")} de nivel ${span(page.levels)} con teoría visual, práctica con corrección y conversación.${free}`),
    listo: topicListo(page.warmups, page.goals, page.speaking, page.name),
  };
}

export function temaLevelExtractable(page: TemaLevelPage): Extractable {
  const free = page.freeCount ? ` ${page.freeCount === 1 ? "Una es gratis" : `${page.freeCount} son gratis`}.` : "";
  // GEO nocturno 2026-12-13 (consulta 14/14c «actividades de comprensión auditiva A2»): on listening
  // pages that have free clips, the answer names them first, because they open with no account.
  const audios = page.tema.slug === "comprension-auditiva" ? freeAudioClips.filter((clip) => clip.level === page.level).length : 0;
  if (audios) return {
    answer: shortAnswer(`Comprensión auditiva ${page.level}: ${plural(audios, "audio gratis", "audios gratis")} sin registro, con preguntas, respuestas y transcripción, y ${plural(page.lessonIds.length, "clase interactiva", "clases interactivas")} con voces de distintos países para compartir en pantalla.`),
    listo: topicListo(page.warmups, page.goals, page.speaking, page.name),
  };
  return {
    answer: shortAnswer(`${page.name} en ${page.level}: ${plural(page.lessonIds.length, "clase interactiva", "clases interactivas")} escritas para ${page.level}, con teoría, práctica con corrección y conversación.${free}`),
    listo: topicListo(page.warmups, page.goals, page.speaking, page.name),
  };
}

export function actividadExtractable(page: ActividadPage): Extractable {
  const { activity } = page;
  const steps = activity.steps.slice(0, 3);
  return {
    answer: shortAnswer(`${activity.name} es una actividad ELE de ${activity.minutes} minutos, nivel ${page.level}, para ${lower(noDot(activity.goal))}. Incluye pasos, frases modelo y corrección.`),
    listo: [
      `1. Objetivo: ${clip(activity.goal)}`,
      ...steps.map((step, index) => `${index + 2}. ${clip(step, 110)}`),
      ...Array.from({ length: 3 - steps.length }, (_, index) => `${steps.length + index + 2}. ${clip(activity.prompts[index] ?? activity.model, 110)}`),
      `5. Corrección: ${clip(activity.correction, 110)}`,
    ],
  };
}

export function ejercicioExtractable(page: EjercicioPage): Extractable {
  const { exercise } = page;
  const items = exercise.items.slice(0, 3);
  return {
    answer: shortAnswer(`${exercise.title}: ejercicio ELE de nivel ${page.level} con ${plural(exercise.items.length, "frase", "frases")} y sus soluciones, listo para imprimir o proyectar.`),
    listo: [
      `1. Consigna: ${clip(exercise.instructions, 110)}`,
      ...items.map((item, index) => `${index + 2}. ${clip(item.q, 110)}`),
      ...Array.from({ length: 3 - items.length }, (_, index) => `${items.length + index + 2}. Una frase propia con la misma estructura`),
      `5. Soluciones: ${items.map((item) => clip(item.a, 40)).join(" · ")}`,
    ],
  };
}

export function preguntasExtractable(page: PreguntasPage): Extractable {
  const items = page.set.items;
  return {
    answer: shortAnswer(`${plural(items.length, "pregunta", "preguntas")} de conversación de nivel ${page.level}${/pregunta/i.test(page.parent.label) ? "" : ` sobre ${lower(page.parent.label.replace(/^Material ELE /, ""))}`}, para abrir la clase o practicar la expresión oral en parejas.`),
    listo: items.slice(0, 5).map((item, index) => `${index + 1}. ${clip(item, 110)}`),
  };
}

export function plantillaExtractable(page: Plantilla): Extractable {
  const steps = page.steps.slice(0, 4);
  return {
    answer: shortAnswer(`${page.name}: plantilla gratis en PDF (${plural(page.sheets, "hoja", "hojas")}${page.landscape ? ", horizontal" : ""}) para profesores de español. Se imprime o se rellena en pantalla.`),
    listo: [...steps.map((step, index) => `${index + 1}. ${clip(step, 110)}`), `${steps.length + 1}. ${clip(page.tip, 110)}`].slice(0, 5),
  };
}
