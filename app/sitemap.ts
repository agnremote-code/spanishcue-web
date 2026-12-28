import { PAU_MODIFIED, PAU_PATH } from "./pau-2027/data";
import { DESCARGAS_PATH, DESCARGAS_UPDATED, descargaDate, descargaPath, descargas } from "./descargas/data";
import { INFOGRAFIAS_DATE, INFOGRAFIAS_PATH, infografiaPath, infografias } from "./infografias/data";
import { COMPARATIVAS_DATE, COMPARATIVAS_PATH, comparativaPaths } from "./comparativas/data";
import { isPrunedNoindexPath, isPrunedPath } from "./seo-prune";
import type { MetadataRoute } from "next";
import { isFreeLesson, localLessonPath } from "./access-policy";
import { freeAutoestudioModules } from "./autoestudio/access";
import { CONVERSATION_HUB_PATH, CONVERSATION_QUESTIONS_PATH, conversationLevels } from "./growth/conversation-levels";
import { grammarLevels } from './growth/grammar';
import { grammarTopicPages } from './growth/grammar-topics';
import { guideModifiedDate } from "./guides/guide-format";
import { lessons } from "./lesson-catalog";
import { PACK_LEVELS, PACKS_PATH, packPath as levelPackPath } from "./lesson-packs";
import { MATERIAL_ELE_PATH, elePages } from "./material-ele/data";
import { temaGroups, temaLevelPages, temaPages } from "./material-ele/temas";
import { ACTIVIDADES_PATH, CORTAS_PATH, bancoPaths } from "./material-ele/actividades";
import { INDICE_PATH, lastModifiedByPath } from "./material-ele/indice";
import { elePreviewLesson } from "./material-ele/media";
import { guiaPages } from "./material-ele/guias";
import { FICHAS_PATH, fichaPages } from "./material-ele/fichas";
import { FICHAS_GRATIS_LEVELS, FICHAS_GRATIS_PATH, fichasGratis, packPath } from "./material-ele/fichas-gratis";
import { CLEANUP_PILOT_SLUGS } from "./material-ele/piloto-limpieza";
import { PLANTILLAS_PATH, plantillaFiles, plantillas } from "./material-ele/plantillas";
import { LECTURA_OG, LECTURA_PATH, lecturaLevelPages } from "./material-ele/lecturas";
import { DICTADOS_PATH, dictadoLevelPages } from "./material-ele/dictados";
import { ESCRITURA_PATH, escrituraLevelPages } from "./material-ele/escritura";
import { TABLEROS_PATH, tableros } from "./material-ele/tableros";
import { NIVEL_OG, NIVEL_PATH } from "./material-ele/prueba-nivel";
import { CONJUGACION_PATH, verbPath, verbos } from "./conjugacion/verbos";
import { SPANISH_VERBS_PATH, verbPathEn } from "./conjugacion/verbos-en";
import { IRREGULARES_PATH, tiempoPages } from "./conjugacion/tiempos";
import { MODO_PATH, modoPath } from "./indicativo-o-subjuntivo/data";
import { expresiones } from "./indicativo-o-subjuntivo/expresiones";
import { PREP_PATH, prepGroups, prepVerbPath } from "./verbos-con-preposicion/data";
import { verbosPrep } from "./verbos-con-preposicion/verbos";
import { PASADO_PATH, pasadoPath } from "./indefinido-o-imperfecto/data";
import { marcadores } from "./indefinido-o-imperfecto/marcadores";
import { SER_PATH, serPath, serSlugs } from "./ser-o-estar/data";
import { PORPARA_PATH, porParaPath } from "./por-o-para/data";
import { TRAINER_PATH, TRAINER_PATH_EN } from "./practicar-conjugacion/drill";
import { usosPorPara } from "./por-o-para/usos";
import { gapPaths } from "./ejercicios-gramatica/data";
import { lessonCards } from "./growth/lessons";
import { RECURSOS_PATH, recursoPathForLesson, resourceLessons, resourcePathForLesson } from "./resource-seo";
import { canonicalUrl, isSearchPrivatePath, languageAlternates } from "./seo";
import { teachingGuides } from "./teaching-guides";
import { usCatalog } from "./us-content/catalog.generated";
import { MANUALES_PATH, manualUnits, manualesPublished } from "./manuales/data";
import { solucionarioPublished, solucionarios } from "./solucionario/data";

type Entry = MetadataRoute.Sitemap[number];
type Frequency = NonNullable<Entry["changeFrequency"]>;

/** Date the newest class was added to the catalog (YYYY-MM-DD). */
export const newestLessonDate = lessons.map((lesson) => lesson.news?.addedAt ?? "").reduce((a, b) => (b > a ? b : a), "") || undefined;

/** Public Autoestudio level maps; module bodies are PRO except the free weeks. */
export const autoestudioLevelPaths = ["a1", "a2", "b1", "b2", "c1", "c2"].map((level) => `/autoestudio/${level}`);

/**
 * Hand-curated public routes with their crawl priority. Only clean, canonical
 * URLs appear here: no `?lang=` variants, only the two explicitly indexable
 * purchase landings under /lp, and nothing that carries noindex.
 */
const curatedRoutes: { path: string; priority: number; changeFrequency: Frequency; lastModified?: string }[] = [
  // The home page lists the catalog, so it last changed when the newest class was added.
  { path: "/", priority: 1, changeFrequency: "weekly", lastModified: newestLessonDate },
  { path: "/academias", priority: 0.9, changeFrequency: "monthly" },
  { path: "/para-profesores", priority: 0.9, changeFrequency: "monthly" },
  { path: "/aprender-espanol", priority: 0.8, changeFrequency: "monthly" },
  { path: "/spanish-teacher-resources", priority: 0.9, changeFrequency: "weekly", lastModified: "2026-12-02" },
  { path: "/ready-to-teach-spanish-lessons", priority: 0.85, changeFrequency: "monthly", lastModified: "2026-12-08" },
  { path: "/spanishcue-pricing", priority: 0.85, changeFrequency: "monthly", lastModified: "2026-12-08" },
  { path: "/spanishcue-reviews", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-08" },
  { path: "/material-ele-para-profesores-de-preply-e-italki", priority: 0.85, changeFrequency: "monthly", lastModified: "2026-12-08" },
  { path: "/material-ele-para-adultos-y-empresas", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-12" },
  { path: "/lp/spanish-teacher-resources", priority: 0.95, changeFrequency: "weekly" },
  { path: "/lp/online-spanish-teaching-resources", priority: 0.95, changeFrequency: "weekly" },
  { path: CONVERSATION_HUB_PATH, priority: 0.9, changeFrequency: "weekly" },
  ...conversationLevels.map((level) => ({ path: level.path, priority: 0.8, changeFrequency: "monthly" as Frequency })),
  { path: CONVERSATION_QUESTIONS_PATH, priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-02" },
  { path: "/resources", priority: 0.8, changeFrequency: "weekly" },
  { path: RECURSOS_PATH, priority: 0.85, changeFrequency: "weekly" },
  { path: "/guides", priority: 0.8, changeFrequency: "weekly" },
  { path: "/pricing", priority: 0.8, changeFrequency: "monthly" },
  { path: "/pase", priority: 0.7, changeFrequency: "monthly" },
  // «Prueba gratis de 7 días, sin tarjeta» (owner, 2026-12-22; app/prueba/trial.ts).
  { path: "/prueba", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-22" },
  { path: PACKS_PATH, priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-03" },
  ...PACK_LEVELS.map(level => ({ path: levelPackPath(level), priority: 0.6, changeFrequency: "monthly" as Frequency, lastModified: "2026-12-03" })),
  { path: "/spanish-grammar-lessons", priority: 0.9, changeFrequency: "weekly" },
  ...grammarLevels.map(level => ({path: level.path, priority: 0.8, changeFrequency: "monthly" as Frequency})),
  ...grammarTopicPages.filter(topic => topic.path.startsWith("/spanish-grammar-lessons/")).map(topic => ({path: topic.path, priority: 0.7, changeFrequency: "monthly" as Frequency})),
  { path: "/about", priority: 0.5, changeFrequency: "monthly" },
  { path: "/equipo", priority: 0.5, changeFrequency: "monthly" },
  { path: "/datos", priority: 0.6, changeFrequency: "weekly" },
  { path: "/spanish-reading-comprehension", priority: 0.6, changeFrequency: "monthly" },
  ...["a1", "a2", "b1"].map((level) => ({ path: `/spanish-reading-comprehension/${level}`, priority: 0.5, changeFrequency: "monthly" as Frequency })),
  { path: "/spanish-vocabulary", priority: 0.6, changeFrequency: "monthly" },
  ...usCatalog.filter((entry) => entry.family === "vocabulary").map((entry) => ({ path: `/spanish-vocabulary/${entry.slug}`, priority: 0.5, changeFrequency: "monthly" as Frequency })),
  { path: "/spanish-verb-practice", priority: 0.6, changeFrequency: "monthly" },
  ...usCatalog.filter((entry) => entry.family === "verbs").map((entry) => ({ path: `/spanish-verb-practice/${entry.slug}`, priority: 0.5, changeFrequency: "monthly" as Frequency })),
  { path: "/spanish-grammar-practice", priority: 0.6, changeFrequency: "monthly" },
  { path: "/ap-spanish-language", priority: 0.6, changeFrequency: "monthly" },
  { path: "/ap-spanish-language/themes", priority: 0.6, changeFrequency: "monthly" },
  ...usCatalog.filter((entry) => entry.family === "ap").map((entry) => ({ path: `/ap-spanish-language/themes/${entry.slug}`, priority: 0.5, changeFrequency: "monthly" as Frequency })),
  { path: "/spanish-sub-plans", priority: 0.6, changeFrequency: "monthly" },
  ...["spanish-1", "spanish-2", "spanish-3"].map((course) => ({ path: `/spanish-sub-plans/${course}`, priority: 0.5, changeFrequency: "monthly" as Frequency })),
  ...["argumentative-essay", "project-presentation", "listening-and-reading"].map((part) => ({ path: `/ap-spanish-language/${part}`, priority: 0.5, changeFrequency: "monthly" as Frequency })),
  ...["ser-vs-estar", "preterite-vs-imperfect", "subjunctive", "por-vs-para", "preterite", "imperfect", "present-perfect", "future-tense", "reflexive-verbs", "direct-object-pronouns"].map((topic) => ({ path: `/spanish-grammar-practice/${topic}`, priority: 0.5, changeFrequency: "monthly" as Frequency })),
  ...usCatalog.filter((entry) => entry.family === "grammar").map((entry) => ({ path: `/spanish-grammar-practice/${entry.slug}`, priority: 0.5, changeFrequency: "monthly" as Frequency })),
  { path: "/datos/catalogo-spanishcue-en-cifras", priority: 0.6, changeFrequency: "monthly" },
  { path: "/datos/errores-preterito-perfecto-a2", priority: 0.6, changeFrequency: "monthly" },
  { path: "/datos/que-autocompleta-google-en-gramatica", priority: 0.6, changeFrequency: "monthly" },
  { path: PAU_PATH, priority: 0.7, changeFrequency: "weekly", lastModified: PAU_MODIFIED },
  { path: MATERIAL_ELE_PATH, priority: 0.95, changeFrequency: "weekly" },
  { path: "/alternativa-a-profedeele", priority: 0.8, changeFrequency: "monthly" },
  ...comparativaPaths.map((path) => ({ path, priority: path === COMPARATIVAS_PATH ? 0.8 : 0.7, changeFrequency: "monthly" as Frequency, lastModified: COMPARATIVAS_DATE })),
  { path: "/clases-de-espanol-listas-para-dar", priority: 0.85, changeFrequency: "monthly", lastModified: "2026-12-08" },
  ...["/deberes-de-espanol-para-alumnos", "/spanish-homework-for-tutors"].map((path) => ({ path, priority: 0.9, changeFrequency: "monthly" as Frequency, lastModified: "2026-12-28" })),
  { path: "/spanishcue", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-08" },
  { path: "/material-ele-por-nivel", priority: 0.85, changeFrequency: "monthly", lastModified: "2026-12-08" },
  { path: "/recursos-para-dar-clases-de-espanol-online", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-08" },
  { path: "/como-preparar-una-clase-de-espanol-en-10-minutos", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-08" },
  { path: "/que-es-spanishcue", priority: 0.85, changeFrequency: "monthly", lastModified: "2026-12-08" },
  { path: "/spanishcue-opiniones", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-08" },
  { path: "/vale-la-pena-spanishcue", priority: 0.85, changeFrequency: "monthly", lastModified: "2026-12-21" },
  { path: "/is-spanishcue-worth-it", priority: 0.85, changeFrequency: "monthly", lastModified: "2026-12-21" },
  { path: "/cuanto-cuesta-spanishcue", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-08" },
  { path: "/cuanto-cobrar-por-clase-de-espanol", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-10" },
  { path: "/materiales-ele-para-profesores", priority: 0.85, changeFrequency: "monthly", lastModified: "2026-12-08" },
  { path: "/prensa", priority: 0.5, changeFrequency: "monthly", lastModified: "2026-12-02" },
  // Coverage audit 2026-12-02 (citabilidad phase 6): indexable pages linked from the home that the sitemap missed.
  { path: "/clase-gratis", priority: 0.5, changeFrequency: "monthly" },
  { path: "/partners", priority: 0.4, changeFrequency: "monthly" },
  ...["/legal", "/subscription-terms", "/refunds"].map((path) => ({ path, priority: 0.2, changeFrequency: "yearly" as Frequency })),
  { path: "/clases-de-espanol-en-3d", priority: 0.85, changeFrequency: "monthly" },
  { path: "/mejor-material-para-profesores-de-ele", priority: 0.85, changeFrequency: "monthly" },
  { path: "/material-interactivo-subjuntivo-b1-b2", priority: 0.85, changeFrequency: "monthly", lastModified: "2026-12-09" },
  ...guiaPages.map((page) => ({ path: page.path, priority: 0.85, changeFrequency: "monthly" as Frequency })),
  ...elePages.map((page) => ({ path: page.path, priority: page.kind === "level" ? 0.85 : 0.8, changeFrequency: "monthly" as Frequency })),
  ...temaGroups.map((group) => ({ path: group.path, priority: 0.85, changeFrequency: "weekly" as Frequency })),
  ...temaPages.map((page) => ({ path: page.path, priority: 0.75, changeFrequency: "monthly" as Frequency })),
  ...temaLevelPages.map((page) => ({ path: page.path, priority: 0.7, changeFrequency: "monthly" as Frequency })),
  { path: ACTIVIDADES_PATH, priority: 0.85, changeFrequency: "weekly" },
  { path: CORTAS_PATH, priority: 0.85, changeFrequency: "monthly" },
  // Reading comprehension by level (2026-12-22): one URL per level owns the intent, the texts live inside it.
  { path: LECTURA_PATH, priority: 0.85, changeFrequency: "monthly" },
  ...lecturaLevelPages.map((page) => ({ path: page.path, priority: 0.8, changeFrequency: "monthly" as Frequency })),
  { path: NIVEL_PATH, priority: 0.85, changeFrequency: "monthly" },
  // Dictations by level (2026-12-22): one URL per level, the thirty texts live inside them.
  { path: DICTADOS_PATH, priority: 0.85, changeFrequency: "monthly" },
  ...dictadoLevelPages.map((page) => ({ path: page.path, priority: 0.8, changeFrequency: "monthly" as Frequency })),
  // Writing tasks by level (2026-12-29): one URL per level, the thirty tasks live inside them.
  { path: ESCRITURA_PATH, priority: 0.85, changeFrequency: "monthly" },
  ...escrituraLevelPages.map((page) => ({ path: page.path, priority: 0.8, changeFrequency: "monthly" as Frequency })),
  // Board games for class (2026-12-28): a hub and one printable board per URL.
  { path: TABLEROS_PATH, priority: 0.85, changeFrequency: "monthly" },
  ...tableros.map((board) => ({ path: board.path, priority: 0.8, changeFrequency: "monthly" as Frequency })),
  ...bancoPaths.map((path) => ({ path, priority: 0.7, changeFrequency: "monthly" as Frequency })),
  { path: FICHAS_GRATIS_PATH, priority: 0.9, changeFrequency: "weekly" },
  ...fichasGratis.filter((page) => !CLEANUP_PILOT_SLUGS.has(page.slug)).map((page) => ({ path: page.freePath, priority: 0.8, changeFrequency: "monthly" as Frequency })),
  ...FICHAS_GRATIS_LEVELS.map((level) => ({ path: packPath(level), priority: 0.75, changeFrequency: "monthly" as Frequency })),
  // Material by coursebook unit and worksheet answer keys (owner, 2026-12-02; batch 1, 20 URLs).
  { path: MANUALES_PATH, priority: 0.8, changeFrequency: "weekly", lastModified: manualesPublished },
  ...manualUnits.map((item) => ({ path: item.path, priority: 0.7, changeFrequency: "monthly" as Frequency, lastModified: manualesPublished })),
  ...solucionarios.map((page) => ({ path: page.path, priority: 0.6, changeFrequency: "monthly" as Frequency, lastModified: solucionarioPublished })),
  { path: FICHAS_PATH, priority: 0.85, changeFrequency: "weekly" },
  ...fichaPages.map((page) => ({ path: page.path, priority: 0.75, changeFrequency: "monthly" as Frequency })),
  { path: PLANTILLAS_PATH, priority: 0.85, changeFrequency: "weekly" },
  ...plantillas.map((page) => ({ path: page.path, priority: 0.8, changeFrequency: "monthly" as Frequency })),
  { path: INDICE_PATH, priority: 0.8, changeFrequency: "weekly" },
  { path: CONJUGACION_PATH, priority: 0.85, changeFrequency: "monthly" },
  { path: TRAINER_PATH, priority: 0.85, changeFrequency: "monthly" },
  { path: TRAINER_PATH_EN, priority: 0.85, changeFrequency: "monthly" },
  { path: SPANISH_VERBS_PATH, priority: 0.85, changeFrequency: "monthly" },
  ...verbos.map((verb) => ({ path: verbPathEn(verb), priority: 0.6, changeFrequency: "monthly" as Frequency })),
  { path: IRREGULARES_PATH, priority: 0.8, changeFrequency: "monthly" },
  ...tiempoPages.map((page) => ({ path: page.path, priority: 0.75, changeFrequency: "monthly" as Frequency })),
  ...verbos.map((verb) => ({ path: verbPath(verb), priority: 0.6, changeFrequency: "monthly" as Frequency })),
  { path: MODO_PATH, priority: 0.85, changeFrequency: "monthly" },
  ...expresiones.map((e) => ({ path: modoPath(e.slug), priority: 0.7, changeFrequency: "monthly" as Frequency })),
  { path: PREP_PATH, priority: 0.85, changeFrequency: "monthly" },
  ...prepGroups.map((g) => ({ path: g.path, priority: 0.75, changeFrequency: "monthly" as Frequency })),
  ...verbosPrep.map((e) => ({ path: prepVerbPath(e), priority: 0.7, changeFrequency: "monthly" as Frequency })),
  { path: PASADO_PATH, priority: 0.85, changeFrequency: "monthly" },
  ...marcadores.map((m) => ({ path: pasadoPath(m.slug), priority: 0.7, changeFrequency: "monthly" as Frequency })),
  { path: SER_PATH, priority: 0.85, changeFrequency: "monthly" },
  ...serSlugs().map((slug) => ({ path: serPath(slug), priority: 0.7, changeFrequency: "monthly" as Frequency })),
  { path: PORPARA_PATH, priority: 0.85, changeFrequency: "monthly" },
  ...usosPorPara.map((u) => ({ path: porParaPath(u.slug), priority: 0.7, changeFrequency: "monthly" as Frequency })),
  ...gapPaths().map((path) => ({ path, priority: path.split("/").length === 2 ? 0.85 : 0.7, changeFrequency: "monthly" as Frequency })),
  { path: "/ele-recursos-profesores", priority: 0.7, changeFrequency: "monthly" },
  { path: "/free-spanish-lesson", priority: 0.7, changeFrequency: "monthly" },
  { path: "/online-spanish-teaching-resources", priority: 0.6, changeFrequency: "monthly" },
  { path: "/sistema-verbal", priority: 0.6, changeFrequency: "monthly" },
  { path: INFOGRAFIAS_PATH, priority: 0.6, changeFrequency: "monthly", lastModified: INFOGRAFIAS_DATE },
  ...infografias.map((item) => ({ path: infografiaPath(item), priority: 0.7, changeFrequency: "monthly" as Frequency, lastModified: INFOGRAFIAS_DATE })),
  { path: DESCARGAS_PATH, priority: 0.6, changeFrequency: "monthly", lastModified: DESCARGAS_UPDATED },
  ...descargas.map((item) => ({ path: descargaPath(item), priority: 0.7, changeFrequency: "monthly" as Frequency, lastModified: descargaDate(item) })),
  // 2026-12-22: the page showed an error to visitors without an account until its snippet script became public.
  { path: "/material-ele/conjugador-para-tu-web", priority: 0.75, changeFrequency: "monthly", lastModified: "2026-12-22" },
  { path: "/material-ele/preguntas-para-tu-web", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-08" },
  { path: "/autoestudio", priority: 0.7, changeFrequency: "monthly" },
  ...autoestudioLevelPaths.map((path) => ({ path, priority: 0.6, changeFrequency: "monthly" as Frequency })),
  ...[...freeAutoestudioModules].map((path) => ({ path, priority: 0.5, changeFrequency: "monthly" as Frequency })),
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.3, changeFrequency: "yearly" },
  { path: "/cookies", priority: 0.3, changeFrequency: "yearly" },
];

type Media = Pick<Entry, "images" | "videos">;

/** Image and video sitemap data of a Material ELE page: the covers of its classes and the recording the page shows.
 * The recording itself is public (it plays without an account), so `requires_subscription` is always "no", even for a PRO class. */
function pageMedia(path: string, lessonIds: readonly number[]): Media {
  const images = [...new Set(lessonCards(lessonIds).slice(0, 8).map((card) => canonicalUrl(card.image)))];
  const preview = elePreviewLesson(lessonIds);
  const videos: Entry["videos"] = preview
    ? [{ title: `Así se ve la clase «${preview.title}»`, thumbnail_loc: canonicalUrl(preview.image), description: `${preview.subtitle} Grabación de la clase interactiva de SpanishCue (${preview.level}), tal como la ve el alumno en pantalla.`, content_loc: canonicalUrl(preview.video), publication_date: `${preview.addedAt}T06:00:00Z`, family_friendly: "yes", requires_subscription: "no", live: "no" }]
    : undefined;
  return { ...(images.length ? { images } : {}), ...(videos ? { videos } : {}) };
}
const mediaByPath = new Map<string, Media>([...temaPages, ...temaLevelPages].map((page) => [page.path, pageMedia(page.path, page.lessonIds)]));
for (const page of [...elePages, ...guiaPages]) mediaByPath.set(page.path, pageMedia(page.path, page.lessonIds));
for (const page of plantillas) mediaByPath.set(page.path, { images: [canonicalUrl(plantillaFiles(page.slug).preview)] });
for (const item of infografias) mediaByPath.set(infografiaPath(item), { images: [canonicalUrl(item.image.webp), canonicalUrl(item.image.png)] });
mediaByPath.set(PLANTILLAS_PATH, { images: plantillas.map((page) => canonicalUrl(plantillaFiles(page.slug).preview)) });
for (const path of [LECTURA_PATH, ...lecturaLevelPages.map((page) => page.path)]) mediaByPath.set(path, { images: [canonicalUrl(LECTURA_OG)] });
mediaByPath.set(NIVEL_PATH, { images: [canonicalUrl(NIVEL_OG)] });

function entry(path: string, priority: number, changeFrequency: Frequency, lastModified?: string, media?: Media): Entry {
  const languages = languageAlternates(path);
  return {
    url: canonicalUrl(path),
    priority,
    changeFrequency,
    ...(lastModified ? { lastModified } : {}),
    ...(languages ? { alternates: { languages } } : {}),
    ...(media ?? {}),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  const entries: Entry[] = [];
  const push = (item: Entry) => {
    if (seen.has(item.url) || isSearchPrivatePath(new URL(item.url).pathname) || isPrunedPath(new URL(item.url).pathname) || isPrunedNoindexPath(new URL(item.url).pathname)) return;
    seen.add(item.url);
    entries.push(item);
  };

  for (const route of curatedRoutes) push(entry(route.path, route.priority, route.changeFrequency, route.lastModified ?? lastModifiedByPath.get(route.path), mediaByPath.get(route.path)));

  for (const lesson of lessons) {
    const path = localLessonPath(lesson);
    // PRO classes answer with their public block (statement, objective, level, two examples) and the wall
    // (app/vista-previa, citability phase 3), so their clean URLs are indexable too.
    if (path) push(entry(path, isFreeLesson(lesson.id) ? 0.7 : 0.5, "monthly", undefined, { images: [canonicalUrl(lesson.image)] }));
  }

  for (const lesson of resourceLessons) push(entry(resourcePathForLesson(lesson), 0.6, "monthly", undefined, { images: [canonicalUrl(lesson.image)] }));
  for (const lesson of resourceLessons) push(entry(recursoPathForLesson(lesson), 0.65, "monthly", undefined, { images: [canonicalUrl(lesson.image)] }));

  for (const item of teachingGuides.map((guide) => entry(`/guides/${guide.slug}`, 0.6, "monthly", guideModifiedDate(guide)))) push(item);

  return entries;
}
