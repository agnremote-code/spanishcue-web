import { ejercicioPages, startLevel, type EjercicioPage } from "./actividades";
import { livePath } from "../seo-prune";

const LINKS = 8;

/** «Ejercicios de verbos reflexivos (A1–A2)»: the words teachers search, taken from the title of the exercise page. */
export const exerciseLinkLabel = (page: EjercicioPage) => `${page.h1.split(/:| \(/)[0]} (${page.level})`;

/**
 * The exercises each exercise page links to (2026-12-28): the exercise pages bring the steadiest Google clicks and had
 * no links between them. First the topics its guide names as related, then the next ones of the same level, taken in a
 * circle so that every page receives links and none is left for the index alone.
 */
export function relatedExercises(page: EjercicioPage, count = LINKS): { page: EjercicioPage; path: string }[] {
  const bySlug = new Map(ejercicioPages.map((other) => [other.slug, other]));
  const named = page.parent.related.map((slug) => bySlug.get(slug)).filter((other) => other !== undefined);
  const start = ejercicioPages.indexOf(page);
  const circle = [...ejercicioPages.slice(start + 1), ...ejercicioPages.slice(0, start)];
  const sameLevel = circle.filter((other) => startLevel(other.level) === startLevel(page.level));
  const picked = new Map<string, EjercicioPage>();
  // Half of the places at most for the named ones, so the circle always runs.
  for (const other of [...named.slice(0, LINKS / 2), ...sameLevel, ...circle]) {
    const path = livePath(other.path);
    if (other !== page && !picked.has(path)) picked.set(path, other);
    if (picked.size === count) break;
  }
  return [...picked].map(([path, other]) => ({ page: other, path }));
}
