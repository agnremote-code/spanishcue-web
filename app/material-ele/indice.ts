import { isPrunedPath } from "../seo-prune";
import { pageRewrites } from "./seo-rewrites";
import { MATERIAL_ELE_PATH, eleLevels, eleTopics } from "./data";
import { ACTIVIDADES_PATH, CORTAS_PATH, actividadPages, cortasDescription, cortasPublished, cortasTitle, ejercicioPages, preguntasPages } from "./actividades";
import { temaGroups, temaLevelPages, temaPages } from "./temas";
import { lessons } from "../lesson-catalog";
import { guiaPages } from "./guias";
import { FRESCURA_DAY, guiaFrescura } from "./guia-frescura";
import { FICHAS_PATH, fichaPages, fichasDescription, fichasPublished, fichasTitle } from "./fichas";
import { FICHAS_GRATIS_LEVELS, FICHAS_GRATIS_PATH, fichasGratis, fichasGratisDescription, fichasGratisPublished, fichasGratisTitle, packPath } from "./fichas-gratis";
import { PLANTILLAS_PATH, plantillas, plantillasDescription, plantillasPublished, plantillasTitle } from "./plantillas";
import { LECTURA_PATH, lecturaHub, lecturaLevelPages, lecturasPublished } from "./lecturas";
import { DICTADOS_PATH, dictadoHub, dictadoLevelPages, dictadosPublished } from "./dictados";
import { ESCRITURA_PATH, escrituraHub, escrituraLevelPages, escrituraPublished } from "./escritura";
import { TABLEROS_PATH, tableroHub, tableros, tablerosPublished } from "./tableros";
import { NIVEL_PATH, nivelPage, nivelPublished } from "./prueba-nivel";

export const INDICE_PATH = `${MATERIAL_ELE_PATH}/indice`;
export const FEED_PATH = `${MATERIAL_ELE_PATH}/feed.xml`;

/** One row of the full Material ELE index and of the Atom feed. `published` is the day the page family went live. */
export type IndiceEntry = { path: string; title: string; description: string; section: string; published: string; modified: string };

/* Publication days of each page family (production deploys, UTC). A new family gets its own day here, and the
 * sitemap and the feed use it as lastmod, so crawlers see a real date instead of the build time. A topic added
 * later carries its own day (`published` in data.ts), and so do the exercise and activity pages made from it. */
const published = { hub: "2026-10-30", levels: "2026-10-30", topics: "2026-10-31", groups: "2026-11-01", temas: "2026-11-01", banco: "2026-11-01", niveles: "2026-11-01", indice: "2026-11-01", formatos: "2026-11-02", otherLevels: "2026-11-02" } as const;

const addedAtById = new Map(lessons.flatMap((lesson) => (lesson.news?.addedAt ? [[lesson.id, lesson.news.addedAt] as const] : [])));
/** A page changes when a class it lists goes live after the page did, so its modified day is the newest of both. */
export function modifiedDate(publishedDay: string, lessonIds: readonly number[] = []): string {
  return lessonIds.reduce<string>((latest, id) => { const added = addedAtById.get(id); return added && added > latest ? added : latest; }, publishedDay);
}
/** Day every resource page got its short answer under the H1 and its «Listo para clase» block (citabilidad phase 2): a real content change. */
export const EXTRACTABLE_DAY = "2026-12-02";
const latest = (a: string, b: string) => (a > b ? a : b);
/** A hand-written rewrite that sets its own day (seo-rewrites `modified`) is a real content change too. */
const rewriteDay = (path: string) => pageRewrites.get(path)?.modified ?? "";
/** Day the worksheet families started to show their content to readers and crawlers without an account. Until then
 * the pass bar's script was private, so the page went blank once it loaded (tests/public-client-roots): Google
 * rendered every worksheet empty. A real change of what the page shows, so its date moves. */
export const FICHAS_VISIBLE_DAY = "2026-12-22";
const visibleSince = (entry: IndiceEntry): IndiceEntry => ({ ...entry, modified: latest(entry.modified, FICHAS_VISIBLE_DAY) });
const row = (path: string, title: string, description: string, section: string, publishedDay: string, lessonIds: readonly number[] = [], extractable = true): IndiceEntry => ({ path, title, description, section, published: publishedDay, modified: latest(extractable ? latest(modifiedDate(publishedDay, lessonIds), EXTRACTABLE_DAY) : modifiedDate(publishedDay, lessonIds), rewriteDay(path)) });
const temaPublished = (group: string) => (group === "formatos" ? published.formatos : published.temas);
const levelPublished = (group: string) => (group === "gramatica" ? published.niveles : group === "formatos" ? published.formatos : published.otherLevels);

const allIndiceSections: { id: string; title: string; entries: IndiceEntry[] }[] = [
  { id: "portadas", title: "Portadas", entries: [
    row(MATERIAL_ELE_PATH, "Material ELE: clases listas para profesores de español | SpanishCue", "La portada de Material ELE: niveles, guías, temas y banco de actividades.", "Portadas", published.hub, lessons.map((lesson) => lesson.id), false),
    row(ACTIVIDADES_PATH, "Banco de actividades ELE: fichas, ejercicios y preguntas | SpanishCue", "Todas las fichas, ejercicios con soluciones y preguntas de conversación, cada una en su página.", "Portadas", published.banco, [], false),
    row(CORTAS_PATH, cortasTitle, cortasDescription, "Portadas", cortasPublished, [], false),
  ] },
  { id: "niveles", title: "Material ELE por nivel", entries: eleLevels.map((page) => row(page.path, page.title, page.description, "Por nivel", published.levels, page.lessonIds)) },
  { id: "guias-largas", title: "Guías completas para profesores", entries: guiaPages.map((page) => { const entry = row(page.path, page.title, page.description, "Guías completas", page.published, page.lessonIds); return guiaFrescura[page.slug] ? { ...entry, modified: latest(entry.modified, FRESCURA_DAY) } : entry; }) },
  { id: "guias", title: "Guías por tema con fichas imprimibles", entries: eleTopics.map((page) => row(page.path, page.title, page.description, "Guías", page.published ?? published.topics, page.lessonIds)) },
  { id: "indices", title: "Índices de temas", entries: temaGroups.map((group) => row(group.path, group.title, group.description, group.label, group.id === "formatos" ? published.formatos : published.groups, temaPages.filter((page) => page.group === group.id).flatMap((page) => page.lessonIds), false)) },
  ...temaGroups.map((group) => ({ id: `temas-${group.id}`, title: `${group.label}: temas`, entries: temaPages.filter((page) => page.group === group.id).map((page) => row(page.path, page.title, page.description, group.label, temaPublished(group.id), page.lessonIds)) })),
  ...temaGroups.map((group) => ({ id: `niveles-${group.id}`, title: `${group.label}: temas por nivel`, entries: temaLevelPages.filter((page) => page.group === group.id).map((page) => row(page.path, page.title, page.description, `${group.label} por nivel`, levelPublished(group.id), page.lessonIds)) })),
  { id: "actividades", title: "Banco de actividades", entries: actividadPages.map((page) => row(page.path, page.title, page.description, "Actividades", page.parent.published ?? published.banco)) },
  { id: "ejercicios", title: "Ejercicios con soluciones", entries: ejercicioPages.map((page) => row(page.path, page.title, page.description, "Ejercicios", page.parent.published ?? published.banco)) },
  { id: "fichas", title: "Fichas de gramática para imprimir", entries: [row(FICHAS_PATH, fichasTitle, fichasDescription, "Fichas", fichasPublished, fichaPages.map((page) => page.id), false), ...fichaPages.map((page) => row(page.path, page.title, page.description, "Fichas", fichasPublished, [page.id]))].map(visibleSince) },
  { id: "fichas-gratis", title: "Fichas completas y 100 % gratis", entries: [row(FICHAS_GRATIS_PATH, fichasGratisTitle, fichasGratisDescription, "Fichas gratis", fichasGratisPublished), ...fichasGratis.map((page) => row(page.freePath, page.freeTitle, page.freeDescription, "Fichas gratis", fichasGratisPublished)), ...FICHAS_GRATIS_LEVELS.map((level) => row(packPath(level), `Pack de fichas ELE ${level} completas y gratis (PDF)`, `Todas las fichas ELE ${level} completas y gratis en un solo PDF, con soluciones.`, "Fichas gratis", fichasGratisPublished))].map(visibleSince) },
  { id: "plantillas", title: "Plantillas para profesores en PDF", entries: [row(PLANTILLAS_PATH, plantillasTitle, plantillasDescription, "Plantillas", plantillasPublished, [], false), ...plantillas.map((page) => row(page.path, page.title, page.description, "Plantillas", plantillasPublished))] },
  { id: "preguntas", title: "Preguntas de conversación por nivel", entries: preguntasPages.map((page) => row(page.path, page.title, page.description, "Preguntas", published.banco)) },
  { id: "lecturas", title: "Comprensión lectora por nivel", entries: [row(LECTURA_PATH, lecturaHub.title, lecturaHub.description, "Comprensión lectora", lecturasPublished), ...lecturaLevelPages.map((page) => row(page.path, page.title, page.description, "Comprensión lectora", lecturasPublished))] },
  { id: "dictados", title: "Dictados por nivel", entries: [row(DICTADOS_PATH, dictadoHub.title, dictadoHub.description, "Dictados", dictadosPublished), ...dictadoLevelPages.map((page) => row(page.path, page.title, page.description, "Dictados", dictadosPublished))] },
  { id: "escritura", title: "Expresión escrita por nivel", entries: [row(ESCRITURA_PATH, escrituraHub.title, escrituraHub.description, "Expresión escrita", escrituraPublished), ...escrituraLevelPages.map((page) => row(page.path, page.title, page.description, "Expresión escrita", escrituraPublished))] },
  { id: "tableros", title: "Tableros para clase", entries: [row(TABLEROS_PATH, tableroHub.title, tableroHub.description, "Tableros", tablerosPublished), ...tableros.map((board) => row(board.path, board.title, board.description, "Tableros", tablerosPublished))] },
  { id: "prueba-de-nivel", title: "Prueba de nivel", entries: [row(NIVEL_PATH, nivelPage.title, nivelPage.description, "Prueba de nivel", nivelPublished)] },
];

/** Consolidated URLs (app/seo-prune.ts) redirect, so the index and its feed never list them. */
export const indiceSections = allIndiceSections.map((section) => ({ ...section, entries: section.entries.filter((entry) => !isPrunedPath(entry.path)) }));
export const indiceEntries: IndiceEntry[] = indiceSections.flatMap((section) => section.entries);
export const lastModifiedByPath = new Map<string, string>([[INDICE_PATH, published.indice], ...indiceEntries.map((entry): [string, string] => [entry.path, entry.modified])]);
const entryByPath = new Map(indiceEntries.map((entry) => [entry.path, entry]));
/** Publication and last-change days of a Material ELE page, for the visible date line and the WebPage schema. */
export function pageDates(path: string): { datePublished: string; dateModified: string } {
  const entry = entryByPath.get(path);
  return entry ? { datePublished: entry.published, dateModified: entry.modified } : { datePublished: published.indice, dateModified: published.indice };
}
export const indiceCount = indiceEntries.length;
export const indiceTitle = `Índice completo de Material ELE: ${indiceCount} páginas para profesores | SpanishCue`;
export const indiceDescription = `Todas las páginas de Material ELE en una lista: ${eleLevels.length} niveles, ${eleTopics.length} guías, ${temaPages.length} temas, ${temaLevelPages.length} temas por nivel y ${actividadPages.length + ejercicioPages.length + preguntasPages.length} fichas del banco de actividades.`;

/** Atom feed of every Material ELE page, newest family first. Search engines accept it as a sitemap-style feed. */
export function materialEleAtom(): string {
  const escape = (text: string) => text.replace(/[<>&"']/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[char] ?? char);
  const entries = [...indiceEntries].sort((a, b) => (a.modified < b.modified ? 1 : a.modified > b.modified ? -1 : a.path.localeCompare(b.path)));
  const updated = entries[0]?.modified ?? published.indice;
  const item = (entry: IndiceEntry) => `  <entry>\n    <title>${escape(entry.title)}</title>\n    <link rel="alternate" type="text/html" href="https://spanishcue.com${entry.path}"/>\n    <id>https://spanishcue.com${entry.path}</id>\n    <updated>${entry.modified}T06:00:00Z</updated>\n    <published>${entry.published}T06:00:00Z</published>\n    <category term="${escape(entry.section)}"/>\n    <summary>${escape(entry.description)}</summary>\n  </entry>`;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="es">\n  <title>Material ELE de SpanishCue</title>\n  <subtitle>Clases, temas, fichas y ejercicios para profesores de español como lengua extranjera.</subtitle>\n  <link rel="self" type="application/atom+xml" href="https://spanishcue.com${FEED_PATH}"/>\n  <link rel="alternate" type="text/html" href="https://spanishcue.com${MATERIAL_ELE_PATH}"/>\n  <id>https://spanishcue.com${MATERIAL_ELE_PATH}</id>\n  <updated>${updated}T06:00:00Z</updated>\n  <author><name>SpanishCue</name><uri>https://spanishcue.com</uri></author>\n${entries.map(item).join("\n")}\n</feed>\n`;
}
