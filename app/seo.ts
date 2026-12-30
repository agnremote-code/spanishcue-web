import { isPrunedNoindexPath } from "./seo-prune";
import type { Locale } from "./i18n/messages";
import { resourceLanguagePair } from "./resource-seo";

/**
 * Indexation and canonical rules for spanishcue.com.
 *
 * - Every public page has exactly one canonical URL: the clean path on the
 *   apex domain, without query parameters. `?lang=` only switches the UI
 *   language (and stores a cookie); it never creates a second indexable
 *   document, so it is never a canonical or an hreflang alternate.
 * - hreflang is emitted only for real language pairs: two distinct URLs whose
 *   main content is the same page in two languages (`languagePairs`).
 * - Pages that must stay out of search carry `noindex` both in the HTML
 *   (`robots` metadata) and in the `X-Robots-Tag` header the Worker adds.
 *   robots.txt must NOT block them, or Google could never read the noindex.
 *
 * The strategy behind these rules lives in docs/seo-strategy.md.
 */
export const SITE_ORIGIN = "https://spanishcue.com";
export const SITE_NAME = "SPANISHCUE";

export function normalizePathname(pathname: string): string {
  let path = pathname.split(/[?#]/)[0] || "/";
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.length > 1) path = path.replace(/\/+$/, "");
  return path || "/";
}

/** Absolute, clean URL for a path: no query string, no hash, no trailing slash. */
export function canonicalUrl(pathname: string): string {
  return `${SITE_ORIGIN}${normalizePathname(pathname)}`;
}

/**
 * Real language pairs: the same content published at two URLs. Everything else
 * is a single-language document and gets no hreflang at all.
 */
export const languagePairs: ReadonlyArray<{ es: string; en: string }> = [
  // Few on purpose (2026-10-07): /ele-recursos-profesores is a campaign
  // landing while /spanish-teacher-resources is a content hub, so they are not
  // translations of each other. Add a pair only when both URLs carry the same
  // content in two languages; the sitemap and metadata pick it up automatically.
  // Homework for a teacher's students: one component, two languages (app/deberes, 2026-12-28).
  { es: "/deberes-de-espanol-para-alumnos", en: "/spanish-homework-for-tutors" },
];

export function languageAlternates(pathname: string): Record<string, string> | undefined {
  const path = normalizePathname(pathname);
  // Every lesson resource page exists in both languages (/recursos ↔ /resources).
  const pair = languagePairs.find((item) => item.es === path || item.en === path) ?? resourceLanguagePair(path) ?? verbLanguagePair(path);
  // A pair is only declared while both pages are indexable (SEO plan, app/seo-prune.ts).
  if (!pair || isPrunedNoindexPath(pair.es) || isPrunedNoindexPath(pair.en)) return undefined;
  return {
    es: canonicalUrl(pair.es),
    en: canonicalUrl(pair.en),
    "x-default": canonicalUrl(pair.en),
  };
}

/** Verb conjugation pages exist in both languages (/conjugacion/tener ↔ /spanish-verbs/tener). */
function verbLanguagePair(path: string): { es: string; en: string } | undefined {
  if (path === "/conjugacion" || path === "/spanish-verbs") return { es: "/conjugacion", en: "/spanish-verbs" };
  if (path === "/practicar-conjugacion" || path === "/spanish-conjugation-practice") return { es: "/practicar-conjugacion", en: "/spanish-conjugation-practice" };
  const match = /^\/(?:conjugacion|spanish-verbs)\/([^/]+)$/.exec(path);
  if (!match || match[1] === "irregulares") return undefined;
  return { es: `/conjugacion/${match[1]}`, en: `/spanish-verbs/${match[1]}` };
}

/** Paths whose default UI language is English when no explicit choice exists. */
export function isEnglishDefaultPath(pathname: string): boolean {
  const path = normalizePathname(pathname);
  // Spanish-first campaign pages: the switcher or ?lang=en gives English.
  if (path === "/lp/ele-recursos-profesores" || path === "/lp/google-teachers") return false;
  return (
    path === "/about" ||
    path === "/resources" ||
    path.startsWith("/resources/") ||
    path === "/guides" ||
    path.startsWith("/guides/") ||
    path === "/lp" ||
    path.startsWith("/lp/") ||
    path.startsWith("/spanish-") ||
    path === "/ap-spanish-language" ||
    path.startsWith("/ap-spanish-language/") ||
    path === "/online-spanish-teaching-resources" ||
    path === "/free-spanish-lesson"
  );
}

/**
 * Account, checkout, admin, API, most campaign and tooling surfaces: served
 * normally, but excluded from search results with `noindex`.
 */
export function isSearchPrivatePath(pathname: string): boolean {
  const path = normalizePathname(pathname);
  return (
    path === "/ingresar" ||
    path === "/cuenta" ||
    path === "/mis-alumnos" ||
    path === "/acceso" ||
    path === "/pro" ||
    path.startsWith("/pro/") ||
    path === "/admin" ||
    path.startsWith("/admin/") ||
    path === "/api" ||
    path.startsWith("/api/") ||
    path === "/auth" ||
    path.startsWith("/auth/") ||
    path === "/demo" ||
    path.startsWith("/demo/") ||
    path === "/s" ||
    path.startsWith("/s/") ||
    path === "/autoestudio/claim" ||
    path.startsWith("/autoestudio/clase/") ||
    path === "/zeely" ||
    path === "/balance-2026" ||
    path === "/newsletter" ||
    path.startsWith("/newsletter/") ||
    (isCampaignPath(path) && !isIndexablePurchaseLandingPath(path))
  );
}

/**
 * Public organic pages whose HTML never depends on the visitor: the growth hubs,
 * the grammar and conversation pages, guides, lesson previews and About. None of
 * them is identity-aware in the Worker (every identity header is stripped), so
 * an anonymous request (no cookies, no query string, no client-navigation
 * headers) can be served from the edge cache. Home, pricing, lessons, account,
 * checkout, autoestudio, campaign landings and APIs stay `private, no-store`.
 */
export function isEdgeCacheablePath(pathname: string): boolean {
  const path = normalizePathname(pathname);
  if (isSearchPrivatePath(path)) return false;
  return (
    path === "/about" ||
    path === "/equipo" ||
    path === "/datos" ||
    path.startsWith("/datos/") ||
    path === "/manuales" ||
    path.startsWith("/aula-internacional/") ||
    path.startsWith("/solucionario/") ||
    path === "/spanish-reading-comprehension" ||
    path.startsWith("/spanish-reading-comprehension/") ||
    path === "/spanish-grammar-practice" ||
    path.startsWith("/spanish-grammar-practice/") ||
    path === "/spanish-sub-plans" ||
    path.startsWith("/spanish-sub-plans/") ||
    path === "/spanish-verb-practice" ||
    path.startsWith("/spanish-verb-practice/") ||
    path === "/spanish-vocabulary" ||
    path.startsWith("/spanish-vocabulary/") ||
    path === "/ap-spanish-language" ||
    path.startsWith("/ap-spanish-language/") ||
    path === "/resources" ||
    path.startsWith("/resources/") ||
    path === "/recursos" ||
    path.startsWith("/recursos/") ||
    path === "/guides" ||
    path.startsWith("/guides/") ||
    path === "/spanish-teacher-resources" ||
    path === "/ready-to-teach-spanish-lessons" ||
    path === "/deberes-de-espanol-para-alumnos" ||
    path === "/spanish-homework-for-tutors" ||
    path === "/spanishcue-pricing" ||
    path === "/spanishcue-reviews" ||
    path === "/material-ele-para-profesores-de-preply-e-italki" ||
    path === "/material-ele-para-adultos-y-empresas" ||
    path === "/spanish-conversation-activities" ||
    path.startsWith("/spanish-conversation-activities/") ||
    path === "/spanish-conversation-questions" ||
    path === "/spanish-grammar-lessons" ||
    path.startsWith("/spanish-grammar-lessons/") ||
    path === "/alternativa-a-profedeele" ||
    path === "/comparativas" ||
    path === "/pau-2027" ||
    path.startsWith("/comparativas/") ||
    path === "/clases-de-espanol-listas-para-dar" ||
    path === "/que-es-spanishcue" ||
    path === "/spanishcue" ||
    path === "/material-ele-por-nivel" ||
    path === "/recursos-para-dar-clases-de-espanol-online" ||
    path === "/como-preparar-una-clase-de-espanol-en-10-minutos" ||
    path === "/spanishcue-opiniones" ||
    path === "/vale-la-pena-spanishcue" ||
    path === "/is-spanishcue-worth-it" ||
    path === "/cuanto-cuesta-spanishcue" ||
    path === "/cuanto-cobrar-por-clase-de-espanol" ||
    path === "/materiales-ele-para-profesores" ||
    path === "/prensa" ||
    path === "/clases-de-espanol-en-3d" ||
    path === "/mejor-material-para-profesores-de-ele" ||
    path === "/material-interactivo-subjuntivo-b1-b2" ||
    path === "/material-ele" ||
    path === "/conjugacion" ||
    path === "/practicar-conjugacion" ||
    path === "/spanish-conjugation-practice" ||
    path === "/spanish-verbs" ||
    path.startsWith("/spanish-verbs/") ||
    path.startsWith("/conjugacion/") ||
    path === "/indicativo-o-subjuntivo" ||
    path.startsWith("/indicativo-o-subjuntivo/") ||
    path === "/verbos-con-preposicion" ||
    path.startsWith("/verbos-con-preposicion/") ||
    path === "/indefinido-o-imperfecto" ||
    path.startsWith("/indefinido-o-imperfecto/") ||
    path === "/ser-o-estar" ||
    path === "/por-o-para" ||
    path.startsWith("/ejercicios-de-") ||
    path === "/dudas-del-espanol" ||
    path.startsWith("/dudas-del-espanol/") ||
    path.startsWith("/por-o-para/") ||
    path.startsWith("/ser-o-estar/") ||
    path.startsWith("/material-ele/") ||
    path === "/infografias" ||
    path.startsWith("/infografias/") ||
    path === "/descargas" ||
    path.startsWith("/descargas/") ||
    // Crawler endpoints: identical for every visitor and fetched constantly by
    // bots, so the edge answers them instead of the Worker (2026-11-02 incident).
    path === "/sitemap.xml" ||
    path === "/sitemap-new.xml" ||
    path === "/sitemap-pages.xml" ||
    path === "/sitemap-resources.xml" ||
    path === "/robots.txt" ||
    // Machine-readable layer for assistants (app/citabilidad.ts): same bytes for everyone.
    path === "/llms.txt" ||
    path === "/llms-full.txt" ||
    path === "/catalogo.json"
  );
}

/**
 * Legacy `?lang=` URLs (the old UI language toggle) are redirected to the clean
 * URL while the locale cookie keeps the choice, so search engines stop seeing
 * two URLs per page (Search Console listed `/clase/201?lang=en` next to
 * `/clase/201`). Private and campaign surfaces keep the parameter: auth mail
 * links and ad landings depend on it, and they are noindex anyway.
 */
export function redirectsLanguageQuery(pathname: string): boolean {
  return !isSearchPrivatePath(pathname);
}

/** Two owner-selected purchase landings are public; other /lp routes stay noindex. */
export const indexedPurchaseLandingPaths = [
  "/lp/spanish-teacher-resources",
  "/lp/online-spanish-teaching-resources",
] as const;

export function isIndexablePurchaseLandingPath(pathname: string): boolean {
  return (indexedPurchaseLandingPaths as readonly string[]).includes(normalizePathname(pathname));
}

/** Campaign variants (`/lp/*`), excluding the two indexable purchase landings. */
export function isCampaignPath(pathname: string): boolean {
  const path = normalizePathname(pathname);
  return path === "/lp" || path.startsWith("/lp/");
}

/**
 * Value for the `X-Robots-Tag` response header, or null when the page is
 * indexable. Campaign variants stay `follow` so their links keep pointing
 * crawlers at the indexable hubs.
 */
export function robotsHeaderFor(pathname: string): string | null {
  if (isPrunedNoindexPath(normalizePathname(pathname))) return "noindex, follow";
  if (isIndexablePurchaseLandingPath(pathname)) return null;
  if (isCampaignPath(pathname)) return "noindex, follow";
  if (isSearchPrivatePath(pathname)) return "noindex, nofollow";
  return null;
}

export type SeoLocale = Locale;

export const homeMetaCopy: Record<Locale, { title: string; description: string }> = {
  es: {
    title: "SPANISHCUE: clases de español listas para enseñar (A1–C2)",
    description:
      "Clases visuales de español para profesores y tutores: conversación, gramática, escucha y fonética de A1 a C2. Elige, abre y enseña sin preparar desde cero.",
  },
  en: {
    title: "SPANISHCUE: Interactive Spanish Lessons for Teachers (A1–C2)",
    description:
      "Interactive Spanish lessons for teachers and online tutors: conversation, grammar, listening and pronunciation from A1 to C2. Choose a lesson, open it, teach.",
  },
};
