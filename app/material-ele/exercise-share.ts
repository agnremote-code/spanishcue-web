import { STUDENT_LINK_PARAM } from "../marketing/student-view";

/** The texts that travel between a teacher and a student when an exercise is sent (./ExerciseShare.tsx, ./ExerciseCheck.tsx). */
type Place = { origin: string; pathname: string };
export type Mistake = { number: number; question: string; written: string; solution: string };

/** WhatsApp cuts very long links: the result names the first mistakes and says how many are left. */
export const MAX_MISTAKES = 8;

export const studentLink = (place: Place, section: string) => `${place.origin}${place.pathname}?${STUDENT_LINK_PARAM}=1${section ? `#${section}` : ""}`;

export const studentMessage = (topic: string, count: number, link: string) =>
  `Hola, te dejo un ejercicio de español para practicar: ${topic} (${count} frases).\n${link}\nSe hace en el teléfono, sin registrarse. Cuando termines, pulsa «Mandar mi resultado» y así veo qué tenemos que repasar.`;

export function resultMessage(topic: string, right: number, total: number, mistakes: Mistake[], empty: number, place: Place): string {
  const lines = [`Terminé el ejercicio de español: ${topic}. ${right} de ${total} correctas.`];
  if (mistakes.length) {
    lines.push("", "Para repasar:");
    for (const item of mistakes.slice(0, MAX_MISTAKES)) lines.push(`${item.number}. ${item.question.replace(/_{3,}/g, "…")}`, `   Mi respuesta: ${item.written} · Solución: ${item.solution}`);
    if (mistakes.length > MAX_MISTAKES) lines.push(`Y ${mistakes.length - MAX_MISTAKES} más.`);
  }
  if (empty) lines.push("", `Sin responder: ${empty}.`);
  lines.push("", `Ejercicio: ${place.origin}${place.pathname}`);
  return lines.join("\n");
}
