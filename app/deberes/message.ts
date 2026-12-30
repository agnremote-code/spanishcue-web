export const HOMEWORK_LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2"] as const;

/** What the teacher pastes to the student: always in Spanish (the lesson language), short and ready to send. */
export function homeworkMessage(alias: string | null | undefined, link: string): string {
  return `${alias ? `Hola, ${alias}. ` : "Hola. "}Te dejo tus deberes de español para esta semana. Empieza por la semana 1: puedes hacerla en partes, en el teléfono o en la computadora, sin crear una cuenta. Yo veo tu progreso y repasamos juntos lo que te cueste. ${link}`;
}
export const whatsappHref = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;
