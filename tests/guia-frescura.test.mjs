import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";

const result = await build({
  stdin: { contents: 'export * from "./app/material-ele/guia-frescura.ts"; export { guiaPages } from "./app/material-ele/guias.ts"; export { pageDates } from "./app/material-ele/indice.ts";', resolveDir: process.cwd() },
  bundle: true, write: false, format: "esm", platform: "node", loader: { ".json": "json" },
});
const mod = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);

test("ten real guides carry a dated summary table and their dateModified follows it", () => {
  const slugs = Object.keys(mod.guiaFrescura);
  assert.equal(slugs.length, 10);
  const bySlug = new Map(mod.guiaPages.map((page) => [page.slug, page]));
  for (const slug of slugs) {
    const page = bySlug.get(slug);
    assert.ok(page, slug);
    const table = mod.guiaFrescura[slug];
    assert.equal(table.head.length, 3);
    assert.ok(table.rows.length >= 3 && table.rows.every((row) => row.length === 3 && row.every(Boolean)), slug);
    assert.ok(mod.pageDates(page.path).dateModified >= mod.FRESCURA_DAY, slug);
  }
});
