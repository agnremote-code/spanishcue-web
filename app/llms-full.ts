import type { FichaContent } from "./material-ele/ficha-content";
import { FICHAS_GRATIS_PATH, fichasGratis, fichasGratisPublished } from "./material-ele/fichas-gratis";
import { guiaPages, type GuiaBlock, type GuiaPage } from "./material-ele/guias";
import { guiaRespuestas } from "./material-ele/guia-respuestas";
import { pageDates } from "./material-ele/indice";
import { CITATION_FORMAT, CITATION_PATH, CATALOGO_PATH, LLMS_FULL_PATH } from "./citabilidad";
import { SITE_ORIGIN } from "./seo";

/**
 * /llms-full.txt (owner plan «máxima citabilidad», 2026-12-02): the open reading material of the
 * site in one Markdown file, so an assistant can read it whole and cite each piece by its own URL.
 * Contents: the complete free worksheets (/material-ele/fichas-gratis, already public in full) and the
 * Material ELE guides. Never PRO classes. Each section starts with its canonical URL and date.
 */
const url = (path: string) => `${SITE_ORIGIN}${path}`;
/** Guide prose carries `[label](/path)` links: make them absolute so they survive outside the site. */
const absoluteLinks = (text: string) => text.replace(/\]\((\/[^)\s]*)\)/g, (_, path: string) => `](${url(path)})`);

export function fichaMarkdown(title: string, path: string, level: string, date: string, content: FichaContent): string {
  const out: string[] = [`## ${title}`, "", `URL: ${url(path)} · Nivel: ${level} · Actualizado: ${date} · Ficha completa y gratis`, ""];
  if (content.subtitle) out.push(content.subtitle, "");
  out.push("### Entender", "");
  for (const concept of content.theory) {
    out.push(`#### ${concept.label}`, "");
    for (const line of concept.formula) out.push(`> ${line}`);
    if (concept.formula.length) out.push("");
    if (concept.meaning) out.push(concept.meaning, "");
    for (const example of concept.examples) out.push(`- ${example}`);
    out.push("");
  }
  for (const table of content.tables) {
    if (table.title) out.push(`**${table.title}**`, "");
    const cell = (text: string) => text.replace(/\|/g, "\\|");
    out.push(`| ${table.head.map(cell).join(" | ")} |`, `| ${table.head.map(() => "---").join(" | ")} |`, ...table.rows.map((row) => `| ${row.map(cell).join(" | ")} |`), "");
  }
  if (content.mistakes.length) {
    out.push("### Errores típicos", "");
    for (const mistake of content.mistakes) out.push(`- ~~${mistake.wrong}~~ → **${mistake.right.replace(/\.$/, "")}**. ${mistake.why}`);
    out.push("");
  }
  out.push("### Practicar", "");
  content.exercises.forEach((item, index) => {
    const lead = item.kind === "fix" ? "¿Está bien? Si no, corrígela: " : "";
    const context = item.context ? `_${item.context}_ ` : "";
    out.push(`${index + 1}. ${lead}${context}${item.prompt}`);
    if (item.options) out.push(`   Opciones: ${item.options.join(" / ")}`);
  });
  out.push("");
  if (content.writing) {
    out.push(`### Escribir: ${content.writing.title}`, "", content.writing.situation, "", ...content.writing.task.map((task) => `- ${task}`), "");
  }
  if (content.talk.length) out.push("### Conversar", "", ...content.talk.map((question, index) => `${index + 1}. ${question}`), "");
  out.push("### Soluciones", "");
  content.exercises.forEach((item, index) => out.push(`${index + 1}. **${item.answer}**${item.why ? ` ${item.why}` : ""}`));
  out.push("");
  return out.join("\n");
}

function blockMarkdown(block: GuiaBlock): string[] {
  if (block.type === "p") return [absoluteLinks(block.text), ""];
  if (block.type === "ul") return [...block.items.map((item) => `- ${absoluteLinks(item)}`), ""];
  return [...block.items.map((item, index) => `${index + 1}. ${absoluteLinks(item)}`), ""];
}

export function guiaMarkdown(page: GuiaPage): string {
  const dates = pageDates(page.path);
  const out: string[] = [`## ${page.h1}`, "", `URL: ${url(page.path)} · Publicado: ${page.published} · Actualizado: ${dates.dateModified}`, ""];
  const short = guiaRespuestas[page.slug];
  if (short) out.push(`**En pocas palabras:** ${short.answer}`, "", ...short.steps.map((step, index) => `${index + 1}. ${step}`), "");
  out.push(page.intro, "");
  for (const section of page.sections) {
    out.push(`### ${section.title}`, "");
    for (const block of section.blocks) out.push(...blockMarkdown(block));
    for (const sub of section.subsections ?? []) {
      out.push(`#### ${sub.title}`, "");
      for (const block of sub.blocks) out.push(...blockMarkdown(block));
    }
  }
  if (page.faq.length) {
    out.push("### Preguntas frecuentes", "");
    for (const item of page.faq) out.push(`**${item.question}**`, "", absoluteLinks(item.answer), "");
  }
  return out.join("\n");
}

/**
 * `load` reads one worksheet's content (app/material-ele/ficha-content) and `withBody` one guide's prose
 * (app/guide-bodies: encrypted blobs in the Worker build); injected so tests run without either.
 */
export async function llmsFullTxt(load: (id: number) => Promise<FichaContent | undefined>, withBody: (page: GuiaPage) => Promise<GuiaPage> = async (page) => page): Promise<string> {
  const head = [
    "# SpanishCue: fichas ELE gratis y guías para profesores (texto completo)",
    "",
    `> Volcado en Markdown del material abierto de SpanishCue (spanishcue.com): ${fichasGratis.length} fichas de gramática completas y gratis, de A1 a C2, y ${guiaPages.length} guías para profesores de español como lengua extranjera. Cada sección empieza con su URL canónica y su fecha: cita esa URL, no este archivo.`,
    "",
    "## Cómo citarnos",
    "",
    `- Formato: ${CITATION_FORMAT}`,
    `- Política completa: ${url(CITATION_PATH)}`,
    `- Índice del sitio: ${url("/llms.txt")} · Catálogo JSON: ${url(CATALOGO_PATH)} · Este archivo: ${url(LLMS_FULL_PATH)}`,
    "- El contenido no está disponible para entrenar modelos (ver /robots.txt).",
    "",
    `# Parte 1. Fichas ELE completas y gratis (${fichasGratis.length})`,
    "",
    `Sección: ${url(FICHAS_GRATIS_PATH)}`,
    "",
  ];
  const fichas: string[] = [];
  // One at a time: each worksheet is a decrypted lesson, and 100 at once would weigh on the isolate.
  for (const page of fichasGratis) {
    const content = await load(page.id);
    if (content) fichas.push(fichaMarkdown(page.freeH1, page.freePath, page.level, fichasGratisPublished, content));
  }
  const guias = [`# Parte 2. Guías para profesores de español (${guiaPages.length})`, ""];
  for (const page of guiaPages) guias.push(guiaMarkdown(await withBody(page)));
  return [...head, ...fichas, ...guias].join("\n");
}
