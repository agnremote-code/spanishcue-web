/**
 * Content negotiation for AI agents (owner plan «máxima citabilidad», 2026-12-02).
 *
 * A GET to an open page with `Accept: text/markdown` gets the same page as clean
 * Markdown with YAML frontmatter (title, description, canonical URL, date, level).
 * Every other request gets the normal HTML, which advertises the Markdown twin
 * with `<link rel="alternate" type="text/markdown">` and a `Link` header.
 *
 * Only open pages qualify (the same list the edge cache serves to anonymous
 * visitors: Material ELE, guides, conjugator, data pages…). Lessons, accounts,
 * checkout and PRO surfaces never have a Markdown twin, and the anti-scraping
 * rules in worker/anti-scrape.ts run first, exactly as for HTML.
 *
 * The converter is a small string tokenizer: no DOM, no regex lookbehind (Safari
 * rule; this file also runs in tests on Node).
 */
import { isEdgeCacheablePath, isSearchPrivatePath } from "../app/seo";

const ORIGIN = "https://spanishcue.com";
export const MARKDOWN_TYPE = "text/markdown; charset=utf-8";

/** True when the client asks for Markdown (browsers never do). `text/markdown;q=0` is a refusal. */
export function wantsMarkdown(request: Request): boolean {
  if (request.method !== "GET" && request.method !== "HEAD") return false;
  const accept = (request.headers.get("accept") || "").toLowerCase();
  for (const part of accept.split(",")) {
    const [type, ...params] = part.trim().split(";").map((value) => value.trim());
    if (type !== "text/markdown" && type !== "text/x-markdown") continue;
    const q = params.find((param) => param.startsWith("q="));
    return !q || Number(q.slice(2)) > 0;
  }
  return false;
}

/** Open pages that have a Markdown twin: anonymous, identical for everyone, indexable. */
export function hasMarkdownTwin(pathname: string): boolean {
  if (pathname === "/sitemap.xml" || pathname.startsWith("/sitemap-") || pathname === "/robots.txt") return false;
  // The home is personalised for signed-in teachers, but its Markdown is always rendered anonymously (worker markdownTwin).
  if (pathname === "/") return true;
  if (/\.[a-z0-9]{2,5}$/i.test(pathname)) return false;
  return isEdgeCacheablePath(pathname) && !isSearchPrivatePath(pathname);
}

export function markdownLinkHeader(url: string): string {
  return `<${url}>; rel="alternate"; type="text/markdown"`;
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", laquo: "«", raquo: "»", ndash: "–", mdash: "—", hellip: "…", rarr: "→", larr: "←", middot: "·", copy: "©", iexcl: "¡", iquest: "¿" };
export function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
    if (code[0] === "#") {
      const value = code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(value) ? String.fromCodePoint(value) : match;
    }
    return ENTITIES[code.toLowerCase()] ?? match;
  });
}

function attribute(tag: string, name: string): string | null {
  const match = new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i").exec(tag);
  if (!match) return null;
  return decodeEntities(match[2] ?? match[3] ?? match[4] ?? "");
}

/** Elements whose whole content is chrome, code or interaction, never reading text. */
const SKIP = new Set(["script", "style", "svg", "noscript", "template", "nav", "header", "footer", "aside", "button", "form", "select", "textarea", "iframe", "canvas", "video", "audio", "dialog", "object"]);
const VOID = new Set(["br", "hr", "img", "input", "meta", "link", "source", "wbr", "area", "base", "col", "embed", "track", "param"]);
const BLOCK = new Set(["p", "div", "section", "article", "main", "blockquote", "figure", "figcaption", "caption", "details", "summary", "dl", "dt", "dd", "address"]);

function absolute(href: string, base: string): string | null {
  if (!href || href.startsWith("#") || /^(javascript|mailto|tel|data):/i.test(href)) return href.startsWith("mailto:") ? href : null;
  try {
    return new URL(href, base).toString();
  } catch {
    return null;
  }
}

type Cell = { text: string[] };
type Table = { rows: Cell[][]; head: boolean[] };

/** Body of the page (inside <main>, else <body>) as Markdown. */
export function htmlToMarkdown(html: string, baseUrl = ORIGIN): string {
  let source = html.replace(/<!--[\s\S]*?-->/g, "");
  const main = /<main\b[^>]*>([\s\S]*)<\/main>/i.exec(source);
  if (main) source = main[1];
  else {
    const body = /<body\b[^>]*>([\s\S]*)<\/body>/i.exec(source);
    if (body) source = body[1];
  }
  const out: string[] = [];
  let sink: string[] = out;
  const skip: string[] = [];
  const lists: { ordered: boolean; index: number }[] = [];
  const links: { href: string | null; start: number; sink: string[] }[] = [];
  const tables: Table[] = [];
  let cell: Cell | null = null;
  let pre = 0;
  const tokens = source.match(/<\/?[a-zA-Z][^>]*>|[^<]+|</g) || [];
  for (const token of tokens) {
    if (token[0] !== "<" || token === "<") {
      if (skip.length) continue;
      const text = decodeEntities(token);
      sink.push(pre ? text : text.replace(/\s+/g, " "));
      continue;
    }
    const closing = token[1] === "/";
    const name = (/^<\/?([a-zA-Z0-9]+)/.exec(token)?.[1] || "").toLowerCase();
    if (skip.length) {
      if (name === skip[skip.length - 1]) {
        if (closing) skip.pop();
        else if (!VOID.has(name) && !token.endsWith("/>")) skip.push(name);
      }
      continue;
    }
    if (!closing && (SKIP.has(name) || /\saria-hidden\s*=\s*["']?true/i.test(token) || /\shidden(\s|>|=)/i.test(token) || /\sclass=["'][^"']*printOnly/.test(token))) {
      if (!VOID.has(name) && !token.endsWith("/>")) skip.push(name);
      continue;
    }
    if (/^h[1-6]$/.test(name)) {
      sink.push(closing ? "\n\n" : `\n\n${"#".repeat(Number(name[1]))} `);
    } else if (BLOCK.has(name)) {
      sink.push(name === "blockquote" && !closing ? "\n\n> " : "\n\n");
    } else if (name === "br") {
      sink.push(pre ? "\n" : "  \n");
    } else if (name === "hr") {
      sink.push("\n\n---\n\n");
    } else if (name === "ul" || name === "ol") {
      if (closing) lists.pop();
      else lists.push({ ordered: name === "ol", index: Number(attribute(token, "start") || 1) - 1 });
      sink.push(lists.length && !closing ? "\n" : "\n\n");
    } else if (name === "li" && !closing) {
      const list = lists[lists.length - 1];
      const indent = "   ".repeat(Math.max(0, lists.length - 1));
      sink.push(`\n${indent}${list?.ordered ? `${++list.index}.` : "-"} `);
    } else if (name === "a") {
      if (!closing) links.push({ href: absolute(attribute(token, "href") || "", baseUrl), start: sink.length, sink });
      else {
        const link = links.pop();
        if (link && link.sink === sink) {
          const label = sink.splice(link.start).join("").replace(/\s+/g, " ").trim();
          sink.push(link.href && label ? `[${label}](${link.href})` : label);
        }
      }
    } else if (name === "strong" || name === "b") {
      if (!pre) sink.push("**");
    } else if (name === "em" || name === "i") {
      if (!pre) sink.push("_");
    } else if (name === "s" || name === "del") {
      if (!pre) sink.push("~~");
    } else if (name === "code") {
      if (!pre) sink.push("`");
    } else if (name === "pre") {
      if (closing) {
        pre = Math.max(0, pre - 1);
        sink.push("\n```\n\n");
      } else {
        pre += 1;
        sink.push("\n\n```text\n");
      }
    } else if (name === "img" && !closing) {
      const alt = attribute(token, "alt");
      if (alt) sink.push(alt);
    } else if (name === "table") {
      if (!closing) tables.push({ rows: [], head: [] });
      else {
        const table = tables.pop();
        cell = null;
        sink = out;
        if (table) out.push(renderTable(table));
      }
    } else if (name === "tr" && !closing) {
      const table = tables[tables.length - 1];
      if (table) {
        table.rows.push([]);
        table.head.push(false);
      }
    } else if (name === "th" || name === "td") {
      const table = tables[tables.length - 1];
      if (!table) continue;
      if (closing) {
        cell = null;
        sink = out;
      } else {
        if (!table.rows.length) {
          table.rows.push([]);
          table.head.push(false);
        }
        cell = { text: [] };
        table.rows[table.rows.length - 1].push(cell);
        if (name === "th") table.head[table.rows.length - 1] = true;
        sink = cell.text;
      }
    }
  }
  return tidy(out.join(""));
}

function renderTable(table: Table): string {
  const rows = table.rows.filter((row) => row.length).map((row) => row.map((cell) => cell.text.join("").replace(/\s+/g, " ").replace(/\|/g, "\\|").trim()));
  if (!rows.length) return "";
  const width = Math.max(...rows.map((row) => row.length));
  const pad = (row: string[]) => [...row, ...Array(width - row.length).fill("")];
  const headIndex = table.head.findIndex(Boolean);
  const head = headIndex === 0 ? pad(rows[0]) : Array(width).fill("");
  const body = headIndex === 0 ? rows.slice(1) : rows;
  const line = (row: string[]) => `| ${pad(row).join(" | ")} |`;
  return `\n\n${line(head)}\n| ${Array(width).fill("---").join(" | ")} |\n${body.map(line).join("\n")}\n\n`;
}

function tidy(markdown: string): string {
  const lines = markdown.split("\n").map((line) => line.replace(/[ \t]+$/g, (spaces) => (spaces === "  " ? spaces : "")));
  const cleaned: string[] = [];
  let fence = false;
  for (const raw of lines) {
    if (raw.startsWith("```")) fence = !fence;
    const line = fence || raw.startsWith("```") ? raw : raw.replace(/^ (?=\S)/, "").replace(/(\S) {2,}(?=\S)/g, "$1 ");
    if (!fence && /^(\s*)([-*]|\d+\.|#{1,6}|>)\s*$/.test(line)) continue;
    if (!fence && /^\*\*\s*\*\*$|^__$|^_\s*_$/.test(line.trim())) continue;
    cleaned.push(line);
  }
  return cleaned.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

export type MarkdownMeta = { title: string; description: string; url: string; date: string | null; level: string | null; language: string };

const LEVEL_ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];

/** Frontmatter facts read from the rendered page: <title>, meta description, canonical, JSON-LD dates and level. */
export function pageMeta(html: string, fallbackUrl: string): MarkdownMeta {
  const head = /<head\b[^>]*>([\s\S]*?)<\/head>/i.exec(html)?.[1] ?? html.slice(0, 20000);
  const title = decodeEntities((/<title[^>]*>([\s\S]*?)<\/title>/i.exec(head)?.[1] ?? "").trim());
  const metaTag = /<meta\b[^>]*name=["']description["'][^>]*>/i.exec(head)?.[0];
  const description = metaTag ? attribute(metaTag, "content") ?? "" : "";
  const canonicalTag = /<link\b[^>]*rel=["']canonical["'][^>]*>/i.exec(head)?.[0];
  const url = (canonicalTag && attribute(canonicalTag, "href")) || fallbackUrl;
  const json = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((match) => match[1]).join("\n");
  const date = /"dateModified"\s*:\s*"([0-9]{4}-[0-9]{2}-[0-9]{2})/.exec(json)?.[1] ?? /"datePublished"\s*:\s*"([0-9]{4}-[0-9]{2}-[0-9]{2})/.exec(json)?.[1] ?? null;
  const declared = /"educationalLevel"\s*:\s*"([^"]+)"/.exec(json)?.[1];
  const h1 = decodeEntities((/<h1\b[^>]*>([\s\S]*?)<\/h1>/i.exec(html)?.[1] ?? "").replace(/<[^>]+>/g, ""));
  const found = LEVEL_ORDER.filter((level) => new RegExp(`\\b${level}\\b`).test(`${declared ?? ""} ${title} ${h1}`));
  const level = found.length === 0 ? null : found.length === 1 ? found[0] : `${found[0]}–${found[found.length - 1]}`;
  const language = /<html[^>]*\slang=["']?([a-z]{2})/i.exec(html)?.[1] ?? (/<main[^>]*\slang=["']?([a-z]{2})/i.exec(html)?.[1] ?? "es");
  return { title, description, url, date, level, language };
}

const yaml = (value: string) => JSON.stringify(value);

export function markdownDocument(html: string, url: string): string {
  const meta = pageMeta(html, url);
  const mainLang = /<main[^>]*\slang=["']?([a-z]{2})/i.exec(html)?.[1];
  const lines = [
    "---",
    `title: ${yaml(meta.title)}`,
    meta.description ? `description: ${yaml(meta.description)}` : null,
    `url: ${yaml(meta.url)}`,
    `fecha: ${meta.date ? meta.date : "null"}`,
    `nivel: ${meta.level ? yaml(meta.level) : "null"}`,
    `idioma: ${mainLang ?? meta.language}`,
    `fuente: "SpanishCue"`,
    `cita: ${yaml(`${meta.title.replace(/\s*\|\s*SpanishCue\s*$/i, "")}. SpanishCue. ${meta.url}`)}`,
    // Search for Agents: where to search the rest of the site (app/agent-search.ts).
    "agent:",
    '  endpoint: "https://spanishcue.com/.well-known/search"',
    "---",
    "",
  ].filter((line): line is string => line !== null);
  return `${lines.join("\n")}${htmlToMarkdown(html, meta.url)}`;
}
