import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";

const result = await build({
  stdin: { contents: 'export { GET } from "./app/embed/preguntas/route.ts"; export { conversationQuestions } from "./app/growth/conversation-questions.ts"; export * as Descargas from "./app/descargas/data.ts"; export { default as sitemap } from "./app/sitemap.ts";', resolveDir: process.cwd() },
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
