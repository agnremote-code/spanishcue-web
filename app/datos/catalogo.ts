/**
 * «SpanishCue en cifras» (owner request 2026-12-03: original data that models can cite). Every number
 * here is computed from the catalog at build time, so the page and its CSV never drift from the site.
 * The only external figures are the Instituto Cervantes ones in CERVANTES_2025, each with its source.
 * Server only (imports the catalog).
 */
import { isFreeLesson } from "../access-policy";
import { catalogLessons } from "../conversation-families/catalog";
import type { Category } from "../lesson-catalog";
import { LESSON_SALE_CENTS } from "../lesson-sale";
import { PACK_LEVELS, packLessons, packName, packPath } from "../lesson-packs";
import { FICHAS_GRATIS_PATH, fichasGratis } from "../material-ele/fichas-gratis";
import { LEVEL_PACK_CENTS, SITE_CLASS_COUNT, usd } from "../site-facts";

export const CATALOGO_PATH = "/datos/catalogo-spanishcue-en-cifras";
export const CATALOGO_CSV_PATH = "/datos/catalogo-spanishcue-2026-12.csv";
export const catalogoDates = { datePublished: "2026-12-03", dateModified: "2026-12-03" };
export const CATALOGO_LEVELS = ["A0", "A1", "A2", "B1", "B2", "C1", "C2"] as const;
export const CATALOGO_CATEGORIES: readonly Category[] = ["Gramática", "Conversación", "Escucha", "Fonética", "Vocabulario"];

/** Classes per category and primary CEFR level, as the library lists them (level variants of one family count once). */
export const byCategoryLevel = CATALOGO_CATEGORIES.map((category) => {
  const inCategory = catalogLessons.filter((lesson) => lesson.category === category);
  return {
    category,
    levels: CATALOGO_LEVELS.map((level) => inCategory.filter((lesson) => lesson.level === level).length),
    total: inCategory.length,
    free: inCategory.filter((lesson) => isFreeLesson(lesson.id)).length,
  };
});

export const levelTotals = CATALOGO_LEVELS.map((_, index) => byCategoryLevel.reduce((sum, row) => sum + row.levels[index], 0));
export const catalogTotal = byCategoryLevel.reduce((sum, row) => sum + row.total, 0);
export const freeTotal = byCategoryLevel.reduce((sum, row) => sum + row.free, 0);
export { SITE_CLASS_COUNT };

/** What each level pack opens, with the price per class. */
export const packRows = PACK_LEVELS.map((level) => {
  const classes = packLessons(level).length;
  return { level, name: packName(level), path: packPath(level), classes, price: usd(LEVEL_PACK_CENTS), perClass: usd(Math.round(LEVEL_PACK_CENTS / classes)) };
});
export const packClassTotal = packRows.reduce((sum, row) => sum + row.classes, 0);
export const singleClassPrice = usd(LESSON_SALE_CENTS);

/** Complete free worksheets (no account) per level. */
export const fichasGratisByLevel = PACK_LEVELS.map((level) => ({ level, count: fichasGratis.filter((page) => page.level === level).length }));
export { FICHAS_GRATIS_PATH };

/** Instituto Cervantes, «El español: lengua para el mundo. Informe 2025» (anuario «El español en el mundo 2025»). */
export const CERVANTES_2025 = {
  title: "El español: lengua para el mundo. Informe 2025",
  url: "https://observatoriodelespanol.cervantes.org/documentos/2025_el-espanol-lengua-para-el-mundo-2025_es_web-1-3.pdf",
  potentialSpeakers: "635.743.644",
  nativeSpeakers: "519.115.258",
  learners: "24.069.206",
  learnersGrowth: "1,5 %",
  teachersCounted: false,
};

/** The CSV published at CATALOGO_CSV_PATH (tests keep the file equal to this). */
export function catalogoCsv(): string {
  const rows = [
    ["tabla", "fila", ...CATALOGO_LEVELS, "total", "gratis"],
    ...byCategoryLevel.map((row) => ["clases_por_categoria_y_nivel", row.category, ...row.levels.map(String), String(row.total), String(row.free)]),
    ["clases_por_categoria_y_nivel", "Total", ...levelTotals.map(String), String(catalogTotal), String(freeTotal)],
    ...packRows.map((row) => ["packs_de_gramatica", row.level, ...CATALOGO_LEVELS.map((level) => (level === row.level ? String(row.classes) : "")), String(row.classes), "0"]),
    ...fichasGratisByLevel.map((row) => ["fichas_completas_gratis", row.level, ...CATALOGO_LEVELS.map((level) => (level === row.level ? String(row.count) : "")), String(row.count), String(row.count)]),
  ];
  return `${rows.map((row) => row.join(",")).join("\n")}\n`;
}
