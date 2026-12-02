import { MATERIAL_ELE_PATH } from "./data";
import { fichaPages, type FichaPage } from "./fichas";

/**
 * «Fichas completas y gratis» (owner request 2026-11-19): a self-contained section of COMPLETE
 * worksheets (theory, typical mistakes, exercises, writing, conversation and answer key) that
 * teachers and resource sites can use and link with no account and no payment. Link partners
 * declined the sample-based /material-ele/fichas, so this section is free end to end: no prices,
 * no subscription, no class links and no calls to buy anywhere in it or in its PDFs (owner rule, lifted
 * on 2026-12-01 for the FICHAS_TANDA1 pages only: one link to their class at the end, never in the PDF).
 * The interactive classes stay as they are; only the printable worksheet of these classes opens.
 * Ids only here; content comes from ./ficha-content on the pages.
 */
export const FICHAS_GRATIS_PATH = `${MATERIAL_ELE_PATH}/fichas-gratis`;
export const fichasGratisPublished = "2026-11-19";
export const FICHAS_GRATIS_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

/** Curated by topic demand: the core of each level's grammar programme. */
export const FICHAS_GRATIS_IDS: readonly number[] = [
  // A1
  42, 43, 44, 48, 140, 303, 305, 311, 312, 314, 318, 320, 323, 327, 331, 337, 338, 339,
  // A2
  141, 142, 143, 144, 145, 213, 214, 230, 348, 352, 353, 362, 363, 364, 366, 369, 372, 373, 375, 380,
  // B1
  18, 146, 147, 148, 149, 217, 231, 391, 392, 393, 394, 398, 399, 401, 415, 416, 418, 419, 537, 538,
  // B2
  23, 150, 151, 152, 153, 219, 220, 232, 233, 234, 438, 440, 443, 450, 455, 456,
  // C1
  37, 119, 469, 470, 471, 472, 473, 476, 479, 482, 489, 490, 491, 498,
  // C2
  508, 509, 516, 517, 519, 521, 522, 524, 527, 530, 531, 532,
];

export type FichaGratisPage = FichaPage & { freePath: string; freeTitle: string; freeDescription: string; freeH1: string; classLink: boolean };

// tanda1:start (owner copy mentions PRO; the source test skips this block)
/**
 * Batch 1 of title tests (owner, 2026-12-01): literal <title> and meta description written by the owner
 * for the 18 worksheets with the most volume. Only title and meta change; the H1 stays. These pages also
 * get one contextual link at the end to their PRO class (owner lifted the no-link rule for them; outreach
 * is stopped). Measure CTR 7 days after deploy against the previous 7 days: docs/seo-plan/fichas-tanda1.md.
 */
export const FICHAS_TANDA1: Record<string, { title: string; description: string }> = {
  "la-ciudad-de-los-motores": { title: "Ser, estar y hay: ficha A1 completa y gratis", description: "Teoría, errores típicos y ejercicios con soluciones de ser, estar y hay. PDF gratis, sin registro. La clase entera de 60 min está en PRO." },
  "presente-de-indicativo": { title: "Presente de indicativo: ficha A1 con soluciones", description: "Ficha completa del presente regular e irregular: teoría, errores típicos y ejercicios corregidos. PDF gratis. La clase lista para dar, en PRO." },
  "preterito-perfecto-simple-indicativo": { title: "Pretérito indefinido: ficha A2 completa", description: "Formas regulares e irregulares, marcadores y ejercicios con soluciones. PDF gratis, sin cuenta. La clase de 60 min con audio, en PRO." },
  "preterito-imperfecto-indicativo": { title: "Pretérito imperfecto: ficha A2 gratis", description: "Teoría, usos y ejercicios corregidos del imperfecto para describir. PDF sin registro. La clase entera, con conversación, está en PRO." },
  "past-b1": { title: "Imperfecto e indefinido: ficha B1 con soluciones", description: "Ficha completa para contrastar imperfecto e indefinido: teoría, ejemplos y ejercicios corregidos. PDF gratis. Clase lista, en PRO." },
  "presente-de-subjuntivo": { title: "Presente de subjuntivo: ficha B1 completa", description: "Morfología, usos de deseo y recomendación, y ejercicios con soluciones. PDF gratis, sin registro. La clase de 60 min está en PRO." },
  "por-para-razones-objetivos": { title: "Por y para: ficha B1 con ejercicios", description: "Ficha completa de por y para con motivo, destino y destinatario. Teoría y soluciones. PDF gratis. La clase entera, en PRO." },
  "gustar-interesar-doler-faltar-concordancia": { title: "Gustar, doler y faltar: ficha A2 de concordancia", description: "Teoría y ejercicios corregidos de verbos de afección y sus pronombres. PDF gratis, sin cuenta. La clase con audio y conversación, en PRO." },
  "objeto-indirecto-le-les-me-te": { title: "Objeto indirecto (le, les, me, te): ficha A2", description: "Ficha completa del objeto indirecto: teoría, posición y ejercicios con soluciones. PDF gratis. La clase de 60 min está en PRO." },
  "condicional-simple-indicativo": { title: "Condicional simple: ficha B1 completa", description: "Formas, usos de cortesía e hipótesis, y ejercicios corregidos. PDF gratis, sin registro. La clase entera, con conversación, está en PRO." },
  "futuro-simple-indicativo": { title: "Futuro simple: ficha A2 con soluciones", description: "Ficha de futuro para predicciones y promesas: teoría y ejercicios corregidos. PDF gratis. La clase lista para dar está en PRO." },
  "imperativo": { title: "Imperativo: ficha A2 (afirmativo y negativo)", description: "Imperativo de tú, afirmativo y negativo, con ejercicios y soluciones. PDF gratis, sin cuenta. La clase completa de 60 min con audio está en PRO." },
  "pero-hay-un-matiz": { title: "Conectores de contraste: ficha B1", description: "Ficha completa para matizar una opinión con pero, sin embargo y aunque. Teoría y soluciones. PDF gratis. La clase, en PRO." },
  "la-galeria-de-los-articulos": { title: "Artículos en español: ficha A1 completa", description: "Determinados e indeterminados, concordancia y ejercicios corregidos. PDF gratis, sin registro. La clase de 60 min está en PRO." },
  "preposiciones-basicas": { title: "Preposiciones a, de, en, con, sin: ficha A1", description: "Teoría y ejercicios corregidos de las preposiciones básicas. PDF gratis, sin cuenta. La clase entera, con conversación, está en PRO." },
  "ser-y-estar-con-adjetivos-que-cambian-de-significado": { title: "Ser y estar con adjetivos: ficha B1", description: "Ficha completa de adjetivos que cambian de significado con ser y estar. Ejercicios y soluciones. PDF gratis. La clase está en PRO." },
  "aunque-cambie-el-dato": { title: "Aunque + subjuntivo: ficha B2 con soluciones", description: "Concesión con subjuntivo, matices y ejercicios corregidos. PDF gratis, sin registro. La clase completa de 60 min está en PRO." },
  "relativas-complejas-cuyo-el-cual-lo": { title: "Relativas con cuyo y el cual: ficha C1", description: "Teoría, registro y ejercicios corregidos de relativas complejas. PDF gratis, sin cuenta. La clase de 60 min con escritura está en PRO." },
};
// tanda1:end

const byId = new Map(fichaPages.map((page) => [page.id, page]));

function fichaGratis(page: FichaPage): FichaGratisPage {
  const freeH1 = `Ficha ${page.level} completa y gratis: ${page.name}`;
  const long = `Ficha ELE ${page.level} completa y gratis: ${page.name}`;
  const freeTitle = long.length <= 78 ? long : `Ficha ${page.level} gratis: ${page.name}`.slice(0, 78).trim();
  const lower = `${page.name.charAt(0).toLowerCase()}${page.name.slice(1)}`;
  let freeDescription = `Ficha ELE ${page.level} completa y 100 % gratis: ${lower}. Teoría, errores típicos, ejercicios y soluciones en PDF.`;
  if (freeDescription.length > 165) freeDescription = `Ficha ELE ${page.level} completa y gratis en PDF, con teoría, ejercicios y soluciones: ${lower}`;
  if (freeDescription.length > 165) freeDescription = `${freeDescription.slice(0, 162).trim()}…`;
  if (freeDescription.length < 110) freeDescription = `${freeDescription} Sin registro y sin pagos.`;
  if (freeDescription.length < 110) freeDescription = `${freeDescription} Lista para imprimir o proyectar.`;
  const tanda = FICHAS_TANDA1[page.slug];
  return { ...page, freePath: `${FICHAS_GRATIS_PATH}/${page.slug}`, freeTitle: tanda?.title ?? freeTitle, freeDescription: tanda?.description ?? freeDescription, freeH1, classLink: Boolean(tanda) };
}

/** Every curated worksheet, in level order and then in the order above. */
export const fichasGratis: FichaGratisPage[] = FICHAS_GRATIS_IDS
  .map((id) => byId.get(id))
  .filter((page): page is FichaPage => Boolean(page))
  .map(fichaGratis)
  .sort((a, b) => FICHAS_GRATIS_LEVELS.indexOf(a.level as never) - FICHAS_GRATIS_LEVELS.indexOf(b.level as never));
export const fichaGratisBySlug = new Map(fichasGratis.map((page) => [page.slug, page]));
export const fichaGratisById = new Map(fichasGratis.map((page) => [page.id, page]));

/** One printable pack per level: every worksheet of the level in one PDF. */
export const packSlug = (level: string) => `pack-${level.toLowerCase()}`;
export const packPath = (level: string) => `${FICHAS_GRATIS_PATH}/${packSlug(level)}`;
export const packLevelBySlug = new Map(FICHAS_GRATIS_LEVELS.map((level) => [packSlug(level), level]));

export const fichasGratisTitle = "Fichas ELE completas y 100 % gratis, con soluciones (PDF)";
export const fichasGratisDescription = `${fichasGratis.length} fichas ELE completas y 100 % gratis, de A1 a C2: teoría, errores típicos, ejercicios y soluciones. Sin registro y sin pagos.`;
