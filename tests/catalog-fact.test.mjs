import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";

const result = await build({
  stdin: { contents: 'export * from "./app/growth/CatalogFact.tsx"; export { catalogSummary } from "./app/growth/lessons.ts"; export { SITE_ROUTE_COUNT } from "./app/site-facts.ts";', resolveDir: process.cwd() },
  bundle: true, write: false, format: "esm", platform: "node", loader: { ".json": "json" }, jsx: "automatic",
});
const mod = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);

test("the citable fact uses real catalog figures", () => {
  const s = mod.catalogSummary;
  const routes = [s.grammar, s.conversation, s.listening, s.pronunciation, s.vocabulary].filter((n) => n > 0).length;
  assert.equal(mod.SITE_ROUTE_COUNT, routes);
  assert.match(mod.catalogFactText(), new RegExp(`^${s.total} clases · ${routes} rutas · actualizado en [a-z]+ de 20\\d\\d$`));
  assert.equal(mod.catalogUpdatedLabel("2026-12-08"), "diciembre de 2026");
});
