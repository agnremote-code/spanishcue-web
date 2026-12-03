import { ANNUAL_CENTS, DAY_PASS_CENTS, SITE_CLASS_COUNT, dollars } from "./site-facts";
/**
 * «Clase suelta · US$4,90» (owner order, 2026-12-01): every PRO grammar class can be bought alone,
 * one payment, permanent access to that class only. Client-safe: no secrets, no server imports.
 *
 * Rollout in batches (Ale's phase 5): only the ids in LESSON_SALE_IDS sell today. The first batch is
 * the 30 classes with the most Search Console impressions; measure 7 days before the next batch.
 */
import { isFreeLesson } from "./access-policy";

export const LESSON_SALE_CENTS = 490;
export const LESSON_SALE_OFFER = "lesson";
export const LESSON_PRODUCT_PREFIX = "Clase suelta · ";
/** Server-created header naming the one PRO class this visitor bought (stripped from every request first). */
export const OWNED_LESSON_HEADER = "x-spanishcue-owned-lesson";

/** Batch 1 (2026-12-01). PRO class URLs get no Search Console impressions of their own (they answer
 * with the paywall), so the ranking uses the Material ELE topic pages that list each class (28 days,
 * 20 classes with impressions) plus the 10 most-searched tenses of the verbal system (143 is the
 * newsletter gift and stays out). Each id needs public/grammar-gallery/<id>-{2,3,4}.webp. */
export const LESSON_SALE_IDS: readonly number[] = [
  429, 423, 543, 219, 494, 46, 459, 547, 545, 110, 385, 425, 512, 115, 119, 406, 408, 409, 458, 518, 140, 141, 142, 144, 145, 146, 147, 148, 149, 150,
];

export function lessonOnSale(id: number | null | undefined): id is number {
  return typeof id === "number" && Number.isInteger(id) && !isFreeLesson(id) && LESSON_SALE_IDS.includes(id);
}

export function lessonProductName(title: string) {
  return `${LESSON_PRODUCT_PREFIX}${title}`.slice(0, 200);
}

export function ownedLessonFromHeaders(headers: Headers): number | null {
  const value = headers.get(OWNED_LESSON_HEADER);
  return value && /^\d{1,5}$/.test(value) ? Number(value) : null;
}

/** The class's audio file is opened together with the class page. */
export function lessonAudioPath(id: number) {
  return `/audio/grammar-classroom/${id}.mp3`;
}

/** The two lines that point to other offers only show once those offers are live in production:
 * the US$1 day pass (other thread, /pase) and the US$89 year (pricing restructure). */
export const DAY_PASS_LIVE = true;
/** The annual price of the single source is live since 2026-12-01. */
export const ANNUAL_89_LIVE = true;
export const DAY_PASS_PATH = "/pase";

/** The class count teachers see across the site lives in the single source (app/site-facts.ts). */
export { SITE_CLASS_COUNT };

export function lessonSaleCopy(classCount = SITE_CLASS_COUNT) {
  return {
    dayPassHref: DAY_PASS_LIVE ? DAY_PASS_PATH : null,
    dayPassLine: DAY_PASS_LIVE ? `O prueba las ${classCount} durante 24 horas por ${dollars(DAY_PASS_CENTS)} →` : null,
    annualLine: ANNUAL_89_LIVE ? `Si compras dos clases al mes, el año (${dollars(ANNUAL_CENTS)}) ya te sale más barato.` : null,
  };
}

/** Gallery of the class: its cover plus three frames of its preview video (public/grammar-gallery). */
export function lessonGallery(id: number, title: string) {
  return [
    { src: `/grammar-thumbnails/${id}.webp`, alt: title },
    ...[2, 3, 4].map(n => ({ src: `/grammar-gallery/${id}-${n}.webp`, alt: `${title} · vista ${n}` })),
  ];
}
