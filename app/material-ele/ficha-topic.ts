import { temaPages } from "./temas";
import { isPrunedNoindexPath, isPrunedPath } from "../seo-prune";

/**
 * The Material ELE grammar topic page that teaches this worksheet's class. Fichas used to receive links from
 * the topic hubs without linking back (SEO audit, 2026-12-02), so each sheet now points to its topic with the
 * topic's own name as anchor. Only grammar topics whose classes include the sheet's class qualify (vocabulary
 * and function hubs list many unrelated classes); a topic that shares a word with the sheet wins, then the
 * most specific one (fewest classes). No good match, no link.
 */
const words = (text: string) => new Set(text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z]+/).filter((word) => word.length > 3));
export function topicFor(lessonId: number, name: string) {
  const own = words(name);
  const shared = (topicName: string) => [...words(topicName)].filter((word) => own.has(word)).length;
  return temaPages
    .filter((tema) => tema.group === "gramatica" && tema.lessonIds.includes(lessonId) && !isPrunedPath(tema.path) && !isPrunedNoindexPath(tema.path))
    .sort((a, b) => shared(b.name) - shared(a.name) || a.lessonIds.length - b.lessonIds.length)[0];
}

