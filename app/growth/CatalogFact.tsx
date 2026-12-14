import { lessons } from "../lesson-catalog";
import { SITE_CLASS_COUNT, SITE_ROUTE_COUNT } from "../site-facts";

/** Date the newest class was added (YYYY-MM-DD), read from the catalog at build. */
export const catalogUpdatedAt = lessons.map((lesson) => lesson.news?.addedAt ?? "").reduce((a, b) => (b > a ? b : a), "");

const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/** «diciembre de 2026». */
export function catalogUpdatedLabel(date: string = catalogUpdatedAt): string {
  const [year, month] = date.split("-").map(Number);
  return year && month ? `${MONTHS[month - 1]} de ${year}` : "";
}

/** The citable SpanishCue data line (plan SEO 2026-12-08, nivel 1 punto 8): every figure comes from the catalog. */
export function catalogFactText(): string {
  return `${SITE_CLASS_COUNT} clases · ${SITE_ROUTE_COUNT} rutas · actualizado en ${catalogUpdatedLabel()}`;
}

export function CatalogFact({ className }: { className?: string }) {
  return (
    <p className={className} data-citable="catalog-fact">
      <strong>SpanishCue en cifras:</strong> {catalogFactText()}.
    </p>
  );
}
