import { fichaPages } from "./fichas";
import { fichasGratis } from "./fichas-gratis";
import { guiaBySlug, guiaPages, type GuiaPage } from "./guias";

/**
 * Guide ↔ worksheet links (owner plan «máxima citabilidad», phase 6, 2026-12-02): every teaching guide links to
 * three worksheets and every worksheet to its guide, with varied descriptive anchors (never «aquí»).
 * A worksheet's guide is the most specific guide that cites its class; otherwise the guide about worksheets.
 * Data-report guides (no teaching sequence) take no worksheet links.
 */
const FALLBACK_GUIDE = "fichas-ele-para-imprimir-y-proyectar";
const REPORT_GUIDES = new Set(["ia-de-google-en-busquedas-de-profes-de-ele"]);

export type FichaLink = { href: string; anchor: string; level: string; free: boolean };

type Sheet = { id: number; name: string; level: string; href: string; free: boolean };
const freeById = new Map(fichasGratis.map((page) => [page.id, page]));
/** One sheet per class: the complete free one when it exists, else the sample. */
const sheets: Sheet[] = [
  ...fichasGratis.map((page) => ({ id: page.id, name: page.name, level: page.level, href: page.freePath, free: true })),
  ...fichaPages.filter((page) => !freeById.has(page.id)).map((page) => ({ id: page.id, name: page.name, level: page.level, href: page.path, free: false })),
];
const sheetById = new Map(sheets.map((sheet) => [sheet.id, sheet]));
const lower = (text: string) => (/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(text) ? `${text.charAt(0).toLowerCase()}${text.slice(1)}` : text);
const topic = (page: GuiaPage) => page.h1.split(":")[0].replace(/ en ELE$/, "").trim();

const sheetAnchors = [
  (s: Sheet) => `Ficha ${s.level} de ${lower(s.name)}${s.free ? ", completa y gratis" : " con soluciones"}`,
  (s: Sheet) => `${s.name}: ejercicios ${s.level} para imprimir o proyectar`,
  (s: Sheet) => `Practicar ${lower(s.name)} (${s.level}) con una ficha${s.free ? " gratis" : ""}`,
];

const teaching = guiaPages.filter((page) => !REPORT_GUIDES.has(page.slug));
const levelOrder = ["A1", "A2", "B1", "B2", "C1", "C2"];
const freeSpread = [...sheets].filter((sheet) => sheet.free).sort((a, b) => levelOrder.indexOf(a.level) - levelOrder.indexOf(b.level) || a.id - b.id);

export const fichasByGuia = new Map<string, FichaLink[]>(teaching.map((page, guideIndex) => {
  const cited = page.lessonIds.map((id) => sheetById.get(id)).filter((sheet): sheet is Sheet => Boolean(sheet)).sort((a, b) => Number(b.free) - Number(a.free));
  // Guides that cite fewer than three sheets complete the list with free sheets, a different slice per guide.
  const filler = freeSpread.slice((guideIndex * 3) % freeSpread.length).concat(freeSpread).filter((sheet) => !cited.includes(sheet));
  const picked = [...cited, ...filler].slice(0, 3);
  return [page.slug, picked.map((sheet, index) => ({ href: sheet.href, anchor: sheetAnchors[index % sheetAnchors.length](sheet), level: sheet.level, free: sheet.free }))];
}));

const guideAnchors = [
  (page: GuiaPage) => page.h1,
  (page: GuiaPage) => `Guía para profesores: ${lower(topic(page))}`,
  (page: GuiaPage) => `${topic(page)}, paso a paso en la guía de SpanishCue`,
];

/** The guide a worksheet links to, by class id; the anchor varies with the id so sibling sheets don't repeat it. */
export function guiaForFicha(lessonId: number): { href: string; anchor: string } | undefined {
  const page = teaching.filter((guide) => guide.lessonIds.includes(lessonId)).sort((a, b) => a.lessonIds.length - b.lessonIds.length)[0] ?? guiaBySlug.get(FALLBACK_GUIDE);
  return page ? { href: page.path, anchor: guideAnchors[lessonId % guideAnchors.length](page) } : undefined;
}
