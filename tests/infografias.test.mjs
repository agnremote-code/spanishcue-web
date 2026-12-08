import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import test from "node:test";
import { build } from "esbuild";

const result = await build({
  stdin: { contents: 'export * from "./app/infografias/data.ts"; export { default as sitemap } from "./app/sitemap.ts";', resolveDir: process.cwd() },
  bundle: true, write: false, format: "esm", platform: "node", loader: { ".json": "json" },
});
const mod = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);
const words = (text) => text.trim().split(/\s+/).length;

test("each infographic has real files: WebP under 200 KB with the declared size, PNG and og:image", () => {
  for (const item of mod.infografias) {
    for (const file of [item.image.webp, item.image.png, item.og]) assert.ok(existsSync(`public${file}`), file);
    assert.ok(statSync(`public${item.image.webp}`).size < 200_000, item.image.webp);
    const webp = readFileSync(`public${item.image.webp}`);
    assert.equal(webp.toString("ascii", 8, 12), "WEBP");
    assert.match(item.image.webp, new RegExp(item.slug.split("-").slice(0, 2).join("-")));
    assert.ok(item.image.alt.toLowerCase().includes(item.h1.toLowerCase().split(" ").slice(0, 3).join(" ")), "alt carries the keyword");
  }
});

test("citable blocks: 40–60 word answer, «X es … que …» definition, a summary table, CC BY embed credit", () => {
  for (const item of mod.infografias) {
    assert.ok(words(item.answer) >= 40 && words(item.answer) <= 60, `${item.slug}: ${words(item.answer)} words`);
    assert.match(item.definition, / es una? .+ que /);
    assert.ok(item.table.rows.length >= 5);
    assert.ok(item.title.length <= 70 && item.description.length <= 165, item.slug);
    const code = mod.embedCode(item);
    assert.match(code, /creativecommons\.org\/licenses\/by\/4\.0/);
    assert.match(code, new RegExp(`https://spanishcue\\.com/infografias/${item.slug}`));
  }
});

test("the hub and every infographic are in the sitemap", () => {
  const urls = new Set(mod.sitemap().map((entry) => entry.url));
  assert.ok(urls.has("https://spanishcue.com/infografias"));
  for (const item of mod.infografias) assert.ok(urls.has(`https://spanishcue.com/infografias/${item.slug}`), item.slug);
});
