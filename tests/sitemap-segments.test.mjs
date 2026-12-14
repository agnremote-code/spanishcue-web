import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";

async function load() {
  const result = await build({
    stdin: { contents: 'export * from "./app/sitemap-segments.ts";\nexport { default as sitemap } from "./app/sitemap.ts";\nexport { default as robots } from "./app/robots.ts";', resolveDir: process.cwd() },
    bundle: true, write: false, format: "esm", platform: "node", loader: { ".json": "json" },
  });
  return import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);
}
const mod = await load();

test("pages + resources partition the full sitemap exactly; new is a subset with recent lastmod", () => {
  const all = mod.sitemap().map((entry) => entry.url);
  const pages = mod.segmentEntries("pages").map((e) => e.url);
  const resources = mod.segmentEntries("resources").map((e) => e.url);
  assert.equal(pages.length + resources.length, all.length);
  assert.deepEqual(new Set([...pages, ...resources]), new Set(all));
  assert.ok(resources.some((url) => url.includes("/material-ele")));
  assert.ok(pages.includes("https://spanishcue.com/"));
  const now = Date.now();
  for (const entry of mod.segmentEntries("new", now)) {
    assert.ok(all.includes(entry.url));
    assert.ok(Date.parse(entry.lastmod) >= now - mod.NEW_DAYS * 86_400_000, entry.url);
  }
});

test("segment XML is a valid urlset and robots.txt lists every sitemap", () => {
  const xml = mod.segmentXml("pages");
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.ok(xml.trim().endsWith("</urlset>"));
  const listed = [].concat(mod.robots().sitemap);
  for (const name of ["sitemap.xml", "sitemap-new.xml", "sitemap-pages.xml", "sitemap-resources.xml"]) assert.ok(listed.includes(`https://spanishcue.com/${name}`), name);
});
