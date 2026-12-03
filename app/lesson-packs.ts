/**
 * «Pack de gramática por nivel» (Ale, 2026-12-03: «hacé packs, precios elegilo vos»). One payment buys
 * every PRO grammar class of one CEFR level, permanently. Server and Worker only (imports the catalog).
 *
 * A pack purchase is stored in lesson_purchases like a single class, with lesson_id = the pack id
 * (900001…900006, far above any lesson id), so no schema change is needed. ownsLesson checks the class
 * id and the pack id of its level.
 */
import { isFreeLesson } from "./access-policy";
import { lessons, type Lesson } from "./lesson-catalog";
import { lessonOnSale } from "./lesson-sale";
import { LEVEL_PACK_CENTS, usd } from "./site-facts";

export const PACK_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type PackLevel = (typeof PACK_LEVELS)[number];
export const PACK_ID_BASE = 900000;
export const PACK_OFFER = "pack";
export const PACK_PRODUCT_PREFIX = "Pack de gramática ";
export const PACKS_PATH = "/packs";
export { LEVEL_PACK_CENTS };

export function packId(level: PackLevel) {
  return PACK_ID_BASE + 1 + PACK_LEVELS.indexOf(level);
}

export function packLevelFromId(id: number | null | undefined): PackLevel | null {
  if (typeof id !== "number" || !Number.isInteger(id)) return null;
  return PACK_LEVELS[id - PACK_ID_BASE - 1] ?? null;
}

export function packLevelFromSlug(slug: string): PackLevel | null {
  const match = /^gramatica-(a1|a2|b1|b2|c1|c2)$/.exec(slug);
  return match ? match[1].toUpperCase() as PackLevel : null;
}

export function packPath(level: PackLevel) {
  return `${PACKS_PATH}/gramatica-${level.toLowerCase()}`;
}

export function packName(level: PackLevel) {
  return `${PACK_PRODUCT_PREFIX}${level}`;
}

function inPack(lesson: Lesson): lesson is Lesson & { level: PackLevel } {
  return lesson.category === "Gramática" && !isFreeLesson(lesson.id) && (PACK_LEVELS as readonly string[]).includes(lesson.level);
}

const byLevel = new Map<PackLevel, Lesson[]>(PACK_LEVELS.map(level => [level, []]));
const packOfLesson = new Map<number, number>();
for (const lesson of lessons) {
  if (!inPack(lesson)) continue;
  byLevel.get(lesson.level)!.push(lesson);
  packOfLesson.set(lesson.id, packId(lesson.level));
}

/** The PRO grammar classes in a level pack, in catalog route order. */
export function packLessons(level: PackLevel): readonly Lesson[] {
  return [...(byLevel.get(level) ?? [])].sort((a, b) => a.routeOrder - b.routeOrder);
}

/** The pack id that includes this class, or null (free, not grammar, or unknown). */
export function packIdForLesson(lessonId: number | null | undefined): number | null {
  return typeof lessonId === "number" ? packOfLesson.get(lessonId) ?? null : null;
}

/** A class a visitor can own without PRO: sold alone or included in a level pack. */
export function lessonPurchasable(id: number | null | undefined): id is number {
  return lessonOnSale(id) || packIdForLesson(id) !== null;
}

export function packPriceLabel() {
  return usd(LEVEL_PACK_CENTS);
}

/** Purchase-intent questions for the pack pages (FAQPage). Facts only: PDF per class for the buyer,
 * one payment, no account needed to pay, bound later to the account with the payment email. */
export function packFaq(level?: PackLevel) {
  const what = level ? `el pack ${level}` : "un pack";
  const count = level ? `${packLessons(level).length} clases` : "todas las clases PRO de gramática de un nivel";
  return [
    { question: `¿${level ? `El pack de gramática ${level}` : "Los packs"} incluye${level ? "" : "n"} PDF?`, answer: `Sí. Cada clase de ${what} se abre en el navegador para proyectar o compartir pantalla y tiene su botón «Descargar PDF» para imprimir o enviar a tu alumno.` },
    { question: `¿Qué trae ${what}?`, answer: `${count[0].toUpperCase()}${count.slice(1)}, con teoría, práctica guiada y preguntas de conversación para cerrar. Los mundos 3D y las clases de escucha no están incluidos: son de PRO.` },
    { question: "¿Es una suscripción?", answer: `No. Pagas ${usd(LEVEL_PACK_CENTS)} una sola vez y las clases quedan en tu cuenta para siempre. No hay renovaciones.` },
    { question: "¿Necesito una cuenta para comprar?", answer: "No para pagar. Después entras o creas tu cuenta gratis con el mismo email del pago y las clases aparecen abiertas." },
    { question: "¿Sirve para clases online y presenciales?", answer: "Sí. Las clases están pensadas para compartir pantalla en una clase online o proyectar en el aula, y el PDF sirve para imprimir." },
  ];
}
