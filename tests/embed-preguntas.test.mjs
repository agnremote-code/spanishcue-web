import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";

const result = await build({
  stdin: { contents: 'export { GET } from "./app/embed/preguntas/route.ts"; export { conversationQuestions } from "./app/growth/conversation-questions.ts"; export * as Descargas from "./app/descargas/data.ts"; export { default as sitemap } from "./app/sitemap.ts"; export { ejercicioPages } from "./app/material-ele/actividades.ts"; export { default as freeClips } from "./app/material-ele/audios-gratis.json"; export { wantsTopicPdf, grammarClassCount, demandForPath } from "./app/marketing/demand.ts";', resolveDir: process.cwd() },
  bundle: true, write: false, format: "esm", platform: "node", loader: { ".json": "json" },
});
const mod = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);

test("the question widget is script-free, picks the asked level and rotates with «Otra pregunta»", async () => {
  const res = mod.GET(new Request("https://spanishcue.com/embed/preguntas?nivel=b1&n=3"));
  const html = await res.text();
  assert.doesNotMatch(html, /<script/i);
  const b1 = mod.conversationQuestions.filter((q) => q.level === "B1");
  assert.ok(html.includes(b1[3].es.replace(/"/g, "&quot;").replace(/'/g, "&#39;")));
  assert.match(html, /name="n" value="10"/);
  assert.match(html, /<option value="B1" selected>/);
  assert.equal(res.headers.get("x-robots-tag"), "noindex, follow");
  const fallback = await mod.GET(new Request("https://spanishcue.com/embed/preguntas?nivel=<x>")).text();
  assert.match(fallback, /<option value="A2" selected>/);
});

test("downloads exist, answers are 40–60 words and pages are in the sitemap", async () => {
  const { existsSync } = await import("node:fs");
  const urls = new Set(mod.sitemap().map((e) => e.url));
  assert.ok(urls.has("https://spanishcue.com/descargas"));
  assert.ok(urls.has("https://spanishcue.com/material-ele/preguntas-para-tu-web"));
  for (const item of mod.Descargas.descargas) {
    assert.ok(existsSync(`public${item.file}`) && existsSync(`public${item.og}`), item.slug);
    const words = item.answer.split(/\s+/).length;
    assert.ok(words >= 40 && words <= 60, `${item.slug}: ${words}`);
    assert.match(item.definition, / (es|son) .+ que /);
    assert.ok(urls.has(`https://spanishcue.com/descargas/${item.slug}`), item.slug);
  }
});

// 2026-12-22 «PDF, después clase, después pago»: every page with an email form offers the PDF that matches it.
test("PDF doors: each download has a key, a preview and an offer line, and pages get the matching PDF", async () => {
  const { existsSync } = await import("node:fs");
  const { readFile } = await import("node:fs/promises");
  const D = mod.Descargas;
  const keys = new Set();
  for (const item of D.descargas) {
    assert.match(item.key, /^[a-z0-9-]{3,20}$/, item.slug);
    assert.ok(!keys.has(item.key), item.key); keys.add(item.key);
    assert.ok(existsSync(`public${item.preview}`), item.preview);
    assert.ok([621, 679].includes(item.previewHeight), item.slug);
    assert.ok(item.door.title.length > 20 && item.door.lead.length > 40, item.slug);
    assert.match(D.descargaDate(item), /^2026-12-\d\d$/);
    // The offer never promises a class «sin cuenta» (clases-gratis rule, 2026-12-21).
    assert.doesNotMatch(JSON.stringify(item), /sin cuenta|sin registr/i, item.slug);
  }
  const door = (path) => D.descargaForPath(path).slug;
  assert.equal(door("/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol"), "material-ele-de-reyes-magos");
  assert.equal(door("/material-ele/guia/propositos-de-ano-nuevo-actividades-ele"), "material-ele-de-ano-nuevo");
  assert.equal(door("/material-ele/guia/actividades-de-navidad-para-clase-de-espanol"), "material-ele-de-navidad");
  assert.equal(door("/material-ele/guia/actividades-de-san-valentin-para-clase-de-espanol"), "material-ele-de-san-valentin");
  assert.equal(door("/material-ele/guia/actividades-de-carnaval-para-clase-de-espanol"), "material-ele-de-carnaval");
  for (const path of ["/material-ele/formatos/comprension-auditiva/a1", "/material-ele/comprension-auditiva", "/material-ele/ejercicio/comprension-auditiva"]) assert.equal(door(path), "comprension-auditiva-audios-con-preguntas", path);
  for (const path of ["/material-ele/preguntas/b1", "/material-ele/preguntas-de-conversacion"]) assert.equal(door(path), "banco-de-200-preguntas-de-conversacion", path);
  for (const path of ["/material-ele/actividad/el-regalo-perfecto", "/material-ele/formatos/roleplays/b1"]) assert.equal(door(path), "35-actividades-de-conversacion-por-nivel", path);
  for (const path of ["/material-ele/ejercicio/ser-y-estar", "/material-ele/subjuntivo", "/ser-o-estar", "/conjugacion/tener?x=1", "/material-ele/a1"]) assert.equal(door(path), D.DEFAULT_DOOR_SLUG, path);
  assert.ok(D.descargaBySlug.has(D.DEFAULT_DOOR_SLUG));
  // Only the seasonal PDFs take the slot under the hero of their guide.
  assert.deepEqual(D.descargas.filter((item) => item.top).map((item) => item.key), ["navidad", "reyes", "ano-nuevo", "san-valentin", "carnaval", "mujer"]);

  // The numbers the new pages state come from the data the PDFs are built from (scripts/descargas/build-captacion.mjs).
  const exercises = mod.ejercicioPages.filter((page) => page.slug !== "comprension-auditiva");
  const sentences = exercises.reduce((sum, page) => sum + page.exercise.items.length, 0);
  const workbook = D.descargaBySlug.get("cuaderno-de-ejercicios-ele");
  assert.ok(workbook.answer.includes(`${exercises.length} ejercicios`) && workbook.answer.includes(`${sentences} frases`), `${exercises.length}/${sentences}`);
  assert.ok(workbook.door.title.includes(`${sentences} frases`) && workbook.door.lead.includes(`${exercises.length} ejercicios`));
  const listening = D.descargaBySlug.get("comprension-auditiva-audios-con-preguntas");
  const seconds = mod.freeClips.map((clip) => clip.seconds);
  assert.ok(listening.answer.includes(`${mod.freeClips.length} audios`) && listening.answer.includes(`entre ${Math.min(...seconds)} y ${Math.max(...seconds)} segundos`));
  assert.deepEqual(listening.table.rows.map((row) => row[1].split(", ").length), [4, 4, 4]);
  for (const clip of mod.freeClips) assert.ok(listening.table.rows.some((row) => row[1].includes(clip.title)), clip.title);

  // Wiring: the inline form of the teacher pages is the door; the form names the PDF and the screen after it sells the pass.
  const [links, form, doorComponent, protect, css, guide, level] = await Promise.all(["app/material-ele/PopularLinks.tsx", "app/descargas/DownloadSignup.tsx", "app/descargas/PdfDoor.tsx", "scripts/protect-client-assets.mjs", "app/marketing/marketing.css", "app/material-ele/guia/[articulo]/page.tsx", "app/material-ele/[slug]/[tema]/[nivel]/page.tsx"].map((file) => readFile(file, "utf8")));
  assert.match(links, /return <PdfDoor source=\{source\} \/>;/);
  assert.match(doorComponent, /<DownloadSignup source=\{source\} slug=\{item\.slug\} file=\{item\.file\} label=\{label\} \/>/);
  assert.match(form, /source, download: slug, origin: signupOrigin\(\)/);
  assert.match(form, /href=\{GIFT_LESSON_PATH\}/);
  assert.match(form, /className="inline-pro-offer pdf-next-offer"/);
  assert.match(form, /only="daypass" inlineConsent placement="post_download"/);
  assert.match(form, /pierdes el derecho de desistimiento de 14 días/);
  // The form and everything it imports ship in a public chunk.
  assert.match(protect, /"app\/descargas\/DownloadSignup\.tsx"/);
  assert.match(protect, /"app\/acceso\/CheckoutButton\.tsx"/);
  // The pass card after a download is an .inline-pro-offer: hidden for PRO and for a teacher's students.
  assert.ok(css.includes("html.sc-student .inline-pro-offer"));
  assert.match(guide, /topDoor \? <div className=\{print\.noPrint\}><PdfDoor source=\{page\.path\} item=\{topDoor\} top \/><\/div> : <InlineProOffer path=\{page\.path\} \/>/);
  assert.match(guide, /\{topDoor \? <InlineProOffer path=\{page\.path\} \/> : <EleNewsletterInline source=\{page\.path\} \/>\}/);
  assert.match(level, /\{audios\.length \? <EleNewsletterInline source=\{page\.path\} \/> : null\}/);
  // The free worksheet pages stay without forms or prices (tests/material-ele-fichas).
  for (const file of ["app/material-ele/fichas-gratis/page.tsx", "app/material-ele/fichas-gratis/free-components.tsx"]) assert.doesNotMatch(await readFile(file, "utf8"), /PdfDoor|EleNewsletterInline|DownloadSignup/, file);
});

test("exercise pages sell the full-topic PDF of the grammar classes", async () => {
  const { readFile } = await import("node:fs/promises");
  assert.equal(mod.wantsTopicPdf("/material-ele/ejercicio/ser-y-estar"), true);
  assert.equal(mod.wantsTopicPdf("/descargas/cuaderno-de-ejercicios-ele"), true);
  assert.equal(mod.wantsTopicPdf("/material-ele/ser-y-estar"), false);
  // The listening exercise keeps the listening offer.
  assert.equal(mod.demandForPath("/material-ele/ejercicio/comprension-auditiva"), "escucha");
  // Every grammar class has its sheet (tests/grammar-pdf), so the count named in the offer is the count of sheets.
  const { readdirSync } = await import("node:fs");
  assert.equal(mod.grammarClassCount, readdirSync("app/grammar-classroom/live/pdf-en").filter((name) => /^g\d+\.json$/.test(name)).length);
  const offer = await readFile("app/marketing/InlineProOffer.tsx", "utf8");
  assert.match(offer, /const pdf = es && !demand && path !== undefined && wantsTopicPdf\(path\);/);
  assert.match(offer, /pdf \? "inline_offer_pdf" : "inline_offer"/);
});
