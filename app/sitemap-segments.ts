import sitemap from "./sitemap";

/**
 * Segmented sitemaps (plan SEO 2026-12-08, nivel 2): the same URLs as /sitemap.xml, split so Bing and
 * Google can read what is new first. /sitemap.xml stays the full list (IndexNow diffs it on every deploy).
 * - sitemap-new.xml: URLs whose lastmod is within the last NEW_DAYS days of the build.
 * - sitemap-resources.xml: teaching material (Material ELE, resources, guides, conjugator, exercises).
 * - sitemap-pages.xml: everything else (home, classes, landings, comparisons, legal).
 */
export const SITEMAP_SEGMENTS = ["new", "pages", "resources"] as const;
export type SitemapSegment = (typeof SITEMAP_SEGMENTS)[number];
export const NEW_DAYS = 30;

const RESOURCE_PREFIXES = [
  "/material-ele", "/recursos", "/resources", "/guides", "/conjugacion", "/spanish-verbs", "/spanish-conjugation",
  "/ejercicios", "/indicativo-o-subjuntivo", "/indefinido-o-imperfecto", "/ser-o-estar", "/por-o-para",
  "/verbos-con-preposicion", "/dudas-del-espanol", "/packs", "/manuales", "/solucionario", "/practicar-conjugacion",
  "/spanish-conversation", "/spanish-grammar", "/infografias", "/descargas",
];

export function isResourcePath(path: string): boolean {
  return RESOURCE_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`) || path.startsWith(`${prefix}-`));
}

function day(value: string | Date | undefined): string | undefined {
  if (!value) return undefined;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString().slice(0, 10);
}

export function segmentEntries(segment: SitemapSegment, nowMs: number = Date.now()) {
  const cutoff = nowMs - NEW_DAYS * 86_400_000;
  return sitemap()
    .map((entry) => ({ url: entry.url, lastmod: day(entry.lastModified) }))
    .filter(({ url, lastmod }) => {
      const path = new URL(url).pathname;
      if (segment === "new") return Boolean(lastmod) && Date.parse(lastmod as string) >= cutoff;
      return segment === "resources" ? isResourcePath(path) : !isResourcePath(path);
    });
}

const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function segmentXml(segment: SitemapSegment, nowMs?: number): string {
  const rows = segmentEntries(segment, nowMs).map(({ url, lastmod }) => `<url><loc>${escape(url)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join("\n")}\n</urlset>\n`;
}

export function segmentResponse(segment: SitemapSegment): Response {
  return new Response(segmentXml(segment), { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate" } });
}
