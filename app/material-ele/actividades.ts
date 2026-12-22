/**
 * Activity bank of the ELE cluster: every classroom activity, exercise and conversation-question set
 * of the hand-written guides (data.ts) also gets its own indexable, printable URL:
 *   /material-ele/actividad/<slug>   one activity (steps, prompts, model answer, correction, online variant)
 *   /material-ele/ejercicio/<slug>   one exercise with its answer key
 *   /material-ele/preguntas/<nivel>  the conversation questions of one level
 * Teachers search for and link single activities («actividad ser y estar A1») far more than hubs, so each
 * one is a page of its own, with the guide it comes from and the classes that teach the same point.
 */
import { MATERIAL_ELE_PATH, elePages, type EleActivity, type EleExercise, type ElePage, type EleQuestionSet } from "./data";
export { MATERIAL_ELE_PATH };

export const ACTIVIDADES_PATH = `${MATERIAL_ELE_PATH}/actividades`;

export const slugify = (text: string) =>
  text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** The level a guide page speaks to: its own code for level pages, the CEFR range named in its copy otherwise. */
export function pageLevel(page: ElePage): string {
  if (page.code) return page.code;
  const found = `${page.kicker} ${page.h1} ${page.intro}`.match(/\b([ABC][12])(?:\s?[–-]\s?([ABC][12]))?\b/);
  return found ? (found[2] ? `${found[1]}–${found[2]}` : found[1]) : "A1–C2";
}

/** An activity's own level when its goal names one («Oír y marcar la sílaba tónica (A1).»), otherwise its guide's range. */
export function activityLevel(page: ElePage, activity: EleActivity): string {
  const found = activity.goal.match(/\b([ABC][12])(?:\s?[–-]\s?([ABC][12]))?\b/);
  return found ? (found[2] ? `${found[1]}–${found[2]}` : found[1]) : pageLevel(page);
}

export type ActividadPage = {
  kind: "actividad"; slug: string; path: string; title: string; description: string; h1: string; level: string;
  activity: EleActivity; parent: ElePage; siblings: { name: string; path: string; minutes: number }[]; faq: { question: string; answer: string }[];
};
export type EjercicioPage = {
  kind: "ejercicio"; slug: string; path: string; title: string; description: string; h1: string; level: string;
  exercise: EleExercise; parent: ElePage; faq: { question: string; answer: string }[];
};
export type PreguntasPage = {
  kind: "preguntas"; slug: string; path: string; title: string; description: string; h1: string; level: string;
  set: EleQuestionSet; parent: ElePage; faq: { question: string; answer: string }[];
};

const fit = (...candidates: string[]) => candidates.find((candidate) => candidate.length <= 78) ?? candidates[candidates.length - 1];
const describe = (base: string, extra: string) => {
  let text = `${base} ${extra}`.trim();
  if (text.length > 165) text = base.length <= 165 ? base : `${base.slice(0, 162).replace(/\s+\S*$/, "")}…`;
  if (text.length < 110) text = `${text} Material ELE gratuito de SpanishCue para profesores de español.`;
  if (text.length > 165) text = `${base} Ficha ELE gratis de SpanishCue.`;
  return text;
};

function activityPage(page: ElePage, activity: EleActivity): ActividadPage {
  const slug = slugify(activity.name);
  const level = activityLevel(page, activity);
  const ownLevel = /\b[ABC][12]\b/.test(activity.goal);
  // A level guide («Material ELE A1») has no topic to name; only topic guides («Ser y estar») add «de …».
  const topic = page.kind === "topic" ? page.label.toLowerCase() : "";
  const title = fit(...(topic ? [`${activity.name}: actividad ELE ${level} de ${topic} | SpanishCue`] : []), `${activity.name}: actividad ELE ${level} | SpanishCue`);
  const description = describe(`Actividad de ${activity.minutes} minutos para ${activity.goal.charAt(0).toLowerCase()}${activity.goal.slice(1).replace(/\.$/, "")}.`, `Con pasos, frases modelo, corrección y versión online. Nivel ${level}, ficha en PDF.`);
  const siblings = page.activities.filter((other) => other.name !== activity.name).map((other) => ({ name: other.name, path: `${MATERIAL_ELE_PATH}/actividad/${slugify(other.name)}`, minutes: other.minutes }));
  return {
    kind: "actividad", slug, path: `${MATERIAL_ELE_PATH}/actividad/${slug}`, title, description, level, activity, parent: page, siblings,
    h1: topic ? `${activity.name}: actividad de ${topic} para la clase de ELE` : `${activity.name}: actividad de ELE de nivel ${level}`,
    faq: [
      { question: `¿Para qué nivel es «${activity.name}»?`, answer: `${ownLevel || !level.includes("–") ? `Para alumnos de nivel ${level}.` : `No tiene un nivel propio: la guía «${page.h1}» la propone para ${level}, así que adapta las frases modelo al nivel del grupo.`} Está pensada para una clase particular online o un grupo pequeño de adultos, y dura unos ${activity.minutes} minutos.` },
      { question: "¿Qué necesito para hacerla?", answer: `Solo la ficha: ${activity.steps.length} pasos, ${activity.prompts.length === 1 ? "una frase modelo" : `${activity.prompts.length} frases modelo`} y la corrección más frecuente. ${activity.online}` },
      { question: "¿Dónde está el resto del material?", answer: `En la guía «${page.h1}», con ${page.activities.length} actividades${page.exercise ? ", un ejercicio con soluciones" : ""} y las clases interactivas que enseñan el mismo punto.` },
    ],
  };
}

/** The words teachers use in Search Console queries when they differ from the guide's label. */
const exerciseTopicNames: Record<string, string> = {
  "pronombres-de-objeto": "objeto directo e indirecto",
  "gustar": "gustar y verbos como gustar",
  "preterito-indefinido": "indefinido regular e irregular",
  "la-hora": "la hora en español",
  "numeros": "los números en español",
};

function exercisePage(page: ElePage, exercise: EleExercise): EjercicioPage {
  const slug = page.slug;
  const level = pageLevel(page);
  // Topic exercises are named the way teachers search for them («ejercicios de gustar con soluciones»),
  // with the topic page's own level range only once; level exercises keep their specific title.
  const topic = page.kind === "topic" ? (exerciseTopicNames[page.slug] ?? page.label.charAt(0).toLowerCase() + page.label.slice(1)) : "";
  const title = topic
    ? fit(`Ejercicios de ${topic} con soluciones y PDF (${level}) | SpanishCue`, `Ejercicios de ${topic} con soluciones (${level}) | SpanishCue`, `Ejercicios de ${topic} con soluciones | SpanishCue`, `Ejercicios de ${topic} | SpanishCue`)
    : fit(`${exercise.title} online con soluciones | SpanishCue`, `${exercise.title} con soluciones | SpanishCue`, `${exercise.title} | SpanishCue`);
  const description = describe(`${exercise.title}: ${exercise.items.length} frases para completar en línea, con corrección al instante y soluciones explicadas, nivel ${level}.`, `Para clase o de tarea, con ficha en PDF.`);
  return {
    kind: "ejercicio", slug, path: `${MATERIAL_ELE_PATH}/ejercicio/${slug}`, title, description, level, exercise, parent: page,
    h1: topic ? `Ejercicios de ${topic}: ${exercise.items.length} frases con soluciones` : `${exercise.title} (${exercise.items.length} frases con soluciones)`,
    faq: [
      { question: "¿Cómo se usa este ejercicio en clase?", answer: `${exercise.instructions} El alumno escribe su respuesta en cada hueco y pulsa «Comprobar respuestas»: la página marca las correctas y muestra la solución explicada de las demás. En pantalla compartida, lo resuelven juntos; de tarea, descarga la ficha en PDF.` },
      { question: `¿Para qué nivel es?`, answer: `Para nivel ${level}. Si el alumno falla más de la mitad, vuelve a la guía «${page.h1}» y a su clase interactiva antes de repetirlo.` },
    ],
  };
}

function questionsPage(page: ElePage, set: EleQuestionSet): PreguntasPage {
  const slug = set.level.toLowerCase();
  const title = `${set.items.length} preguntas de conversación en español ${set.level} para clase | SpanishCue`;
  const description = describe(`${set.items.length} preguntas de conversación de nivel ${set.level} para la clase de ELE, ordenadas de más fácil a más difícil.`, `Para romper el hielo, practicar un tema o cerrar la clase hablando. Ficha en PDF.`);
  return {
    kind: "preguntas", slug, path: `${MATERIAL_ELE_PATH}/preguntas/${slug}`, title, description, level: set.level, set, parent: page,
    h1: `Preguntas de conversación ${set.level}: ${set.items.length} preguntas para la clase de español`,
    faq: [
      { question: `¿Cómo uso estas preguntas en una clase ${set.level}?`, answer: "Elige tres o cuatro, no la lista entera. Deja que el alumno responda largo, repregunta («¿por qué?», «¿y después?») y anota un error o dos para corregir al final, no en medio de la respuesta." },
      { question: "¿Hay preguntas de otros niveles?", answer: `Sí: hay una lista por nivel de A1 a C2, y una guía con las 60 preguntas juntas («${page.h1}»).` },
    ],
  };
}

export const actividadPages: ActividadPage[] = elePages.flatMap((page) => page.activities.map((activity) => activityPage(page, activity)));
export const ejercicioPages: EjercicioPage[] = elePages.flatMap((page) => (page.exercise ? [exercisePage(page, page.exercise)] : []));
export const preguntasPages: PreguntasPage[] = elePages.flatMap((page) => (page.questions ?? []).map((set) => questionsPage(page, set)));
export const actividadBySlug = new Map(actividadPages.map((page) => [page.slug, page]));
export const ejercicioBySlug = new Map(ejercicioPages.map((page) => [page.slug, page]));
export const preguntasBySlug = new Map(preguntasPages.map((page) => [page.slug, page]));
export const actividadPathByName = new Map(actividadPages.map((page) => [page.activity.name, page.path]));
export const bancoPaths = [...actividadPages, ...ejercicioPages, ...preguntasPages].map((page) => page.path);

export const bancoTitle = "Banco de actividades ELE: fichas, ejercicios y preguntas | SpanishCue";
export const bancoDescription = `${actividadPages.length} actividades, ${ejercicioPages.length} ejercicios con soluciones y preguntas de conversación por nivel, listos para imprimir o compartir en pantalla.`;

/**
 * «Cubrir un hueco» hub (2026-12-03): every activity of the bank that fits in ten minutes or less,
 * grouped by the first level it serves. Search Console showed 0 impressions for last-minute and filler
 * searches while 200+ short activities with their own printable page already existed.
 */
export const CORTAS_PATH = `${MATERIAL_ELE_PATH}/actividades-de-10-minutos`;
export const CORTAS_MAX_MINUTES = 10;
export const cortasPublished = "2026-12-03";
export const cortasPages: ActividadPage[] = actividadPages.filter((page) => page.activity.minutes <= CORTAS_MAX_MINUTES);
/** «A1», «A2»…: the first level an activity serves («A2–B1» → «A2»). */
export const startLevel = (level: string) => level.slice(0, 2);
export const cortasLevels: { level: string; pages: ActividadPage[] }[] = ["A1", "A2", "B1", "B2", "C1", "C2"]
  .map((level) => ({ level, pages: cortasPages.filter((page) => startLevel(page.level) === level).sort((a, b) => a.activity.minutes - b.activity.minutes || a.activity.name.localeCompare(b.activity.name, "es")) }))
  .filter((group) => group.pages.length > 0);
export const cortasTitle = `Actividades de 10 minutos para clase de ELE (A1–B2)`;
export const cortasDescription = `${cortasPages.length} actividades de español de 5 a 10 minutos, por nivel, para empezar, cerrar o cubrir un hueco: con pasos, frases modelo y ficha en PDF.`;
