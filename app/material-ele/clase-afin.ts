import type { LessonCardData } from "../growth/lessons";
import { lessons, type Lesson } from "../lesson-catalog";
import { eleLessonCards, heroClassFor } from "./components";
import { elePageBySlug } from "./data";

/** 3D worlds are an extra, never the first class a landing page sells (owner, 2026-12-21). */
const world = (lesson: Lesson) => lesson.conversationMode === "play" || /(^|[^A-Za-z0-9])3D([^A-Za-z0-9]|$)/.test(lesson.tag ?? "");

/**
 * The class a page about one skill at one level shows beside its title (app/marketing/ClassOffer.tsx). A dictation
 * page is listening practice and a conversation board is speaking practice, and the level guides they hang from
 * mostly list grammar classes, so the class comes from the whole catalog: a PRO class of that skill made for that
 * level alone, never a 3D world, with the classes of `collection` first. A level without one shows what its level
 * guide would show.
 */
export function skillClassFor(level: string, category: "Conversación" | "Escucha", path: string, collection?: string): LessonCardData | undefined {
  const pool = lessons.filter((lesson) => lesson.category === category && lesson.level === level && !world(lesson));
  const ordered = collection ? [...pool.filter((lesson) => lesson.collection === collection), ...pool.filter((lesson) => lesson.collection !== collection)] : pool;
  // `level` on a lesson is where it starts; the card carries the whole range («A1–A2»), and only one level is wanted.
  const own = eleLessonCards(ordered.map((lesson) => lesson.id)).find((card) => !card.free && card.level === level);
  const guide = elePageBySlug.get(level.toLowerCase());
  return own ?? (guide ? heroClassFor(guide.lessonIds, path) : undefined);
}
