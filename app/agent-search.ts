import { CATALOGO_PATH, CITATION_FORMAT, CITATION_PATH, LLMS_FULL_PATH } from "./citabilidad";
import { COMPARATIVAS_PATH, comparativaPath, comparativas } from "./comparativas/data";
import { indiceEntries } from "./material-ele/indice";
import { PAU_PATH } from "./pau-2027/data";
import { SITE_ORIGIN } from "./seo";

/**
 * Agent-facing discovery (owner plan «máxima citabilidad», phase 7, from Cloudflare's Agent Readiness audit):
 * /.well-known/search (Search for Agents: plain-text query in, Markdown results out) and
 * /.well-known/api-catalog (RFC 9727 linkset). Both list only open pages, from the same data as the sitemap.
 */
export const AGENT_SEARCH_PATH = "/.well-known/search";
export const API_CATALOG_PATH = "/.well-known/api-catalog";
const MAX_RESULTS = 10;

type Doc = { path: string; title: string; description: string };
const strip = (title: string) => title.replace(/\s*\|\s*SpanishCue\s*$/i, "");
const docs: Doc[] = [
  ...indiceEntries.map((entry) => ({ path: entry.path, title: strip(entry.title), description: entry.description })),
  { path: COMPARATIVAS_PATH, title: "Comparativas de material para profesores de español", description: "SpanishCue frente a Twinkl, TpT, Wordwall, Liveworksheets, Señor Wooly y Rockalingua." },
  ...comparativas.map((page) => ({ path: comparativaPath(page), title: page.h1, description: page.description })),
  { path: PAU_PATH, title: "PAU 2027 (EBAU, Selectividad): fechas por comunidad y examen de Lengua", description: "Fechas publicadas por comunidad, las que faltan y la estructura del examen de Lengua, con fuentes y CSV." },
  { path: "/conjugacion", title: "Conjugación de verbos en español", description: "Más de 1.200 verbos conjugados en todos los tiempos, con irregularidades y ejercicio." },
  { path: "/que-es-spanishcue", title: "Qué es SpanishCue", description: "Qué es SpanishCue pieza por pieza: qué trae cada clase, qué suma la plataforma, precios y qué no es." },
];

const fold = (text: string) => text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const terms = (text: string) => fold(text).split(/[^a-z0-9ñ]+/).filter((word) => word.length > 1);
const indexed = docs.map((doc) => ({ doc, title: fold(doc.title), body: fold(`${doc.title} ${doc.description} ${doc.path.replace(/[/-]/g, " ")}`) }));

export function agentSearch(query: string): Doc[] {
  const words = terms(query).slice(0, 12);
  if (!words.length) return [];
  return indexed
    .map((item) => ({ item, score: words.reduce((sum, word) => sum + (item.title.includes(word) ? 3 : 0) + (item.body.includes(word) ? 1 : 0), 0), all: words.every((word) => item.body.includes(word)) }))
    .filter((hit) => hit.score > 0)
    .sort((a, b) => Number(b.all) - Number(a.all) || b.score - a.score || a.item.doc.path.length - b.item.doc.path.length)
    .slice(0, MAX_RESULTS)
    .map((hit) => hit.item.doc);
}

const url = (path: string) => `${SITE_ORIGIN}${path}`;

export function agentSearchMarkdown(query: string | null): string {
  const instructions = [
    "# Buscar en SpanishCue",
    "",
    `Uso: GET ${url(AGENT_SEARCH_PATH)}?q=<consulta> (texto libre en español, por ejemplo «subjuntivo b1» o «fichas gratis a2»). Devuelve hasta ${MAX_RESULTS} páginas abiertas en Markdown, con su URL canónica.`,
    "Cada página también se puede pedir en Markdown con la cabecera Accept: text/markdown.",
    `Cita así: ${CITATION_FORMAT} (política: ${url(CITATION_PATH)}).`,
    `Todo el material abierto en un archivo: ${url(LLMS_FULL_PATH)} · Catálogo de fichas en JSON: ${url(CATALOGO_PATH)}`,
    "",
  ];
  if (!query?.trim()) return instructions.join("\n");
  const results = agentSearch(query);
  const lines = [`# Resultados para «${query.trim().slice(0, 120)}»`, "", ...(results.length ? results.map((doc, index) => `${index + 1}. [${doc.title}](${url(doc.path)}): ${doc.description}`) : ["Sin resultados. Prueba con un tema gramatical (ser y estar, subjuntivo) o un nivel (A1–C2)."]), "", "---", "", ...instructions.slice(2)];
  return lines.join("\n");
}

/** RFC 9727 API catalog: the machine-readable resources of the site, as a linkset. */
export function apiCatalog() {
  return {
    linkset: [
      {
        anchor: url(CATALOGO_PATH),
        "service-doc": [{ href: url(CITATION_PATH), type: "text/plain" }],
        describedby: [{ href: url("/llms.txt"), type: "text/markdown" }],
      },
      {
        anchor: url(AGENT_SEARCH_PATH),
        "service-doc": [{ href: url(AGENT_SEARCH_PATH), type: "text/markdown" }],
      },
      {
        anchor: url(LLMS_FULL_PATH),
        describedby: [{ href: url("/llms.txt"), type: "text/markdown" }],
      },
    ],
  };
}
