// Worker memory budget (PERF-001). The Workers runtime keeps every uploaded
// module resident in the isolate, imported or not. With the ~10 MB of paid
// chunk bodies bundled, the isolate started at ~134 MiB, above Cloudflare's
// 128 MB limit, so every request ran on a freshly started isolate (~1 s TTFB).
// Paid chunks must stay encrypted static blobs and the bundle must not grow
// back past the budget. Run after the build:
// node --import ./scripts/worker-shape-loader.mjs --test tests/worker-startup.test.mjs
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, readdir, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const server = resolve("dist/server");
const client = resolve("dist/client");
// Uploaded modules: about 23.5 MiB after the SSR diet of 2026-11-11; the
// build itself enforces the same budget (scripts/check-worker-bundle.mjs).
import { WORKER_BUNDLE_BUDGET_MIB } from "../scripts/check-worker-bundle.mjs";
const BUNDLE_BUDGET_BYTES = WORKER_BUNDLE_BUDGET_MIB * 1024 * 1024;

async function moduleBytes(directory) {
  let total = 0;
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) total += await moduleBytes(path);
    else if (/\.m?js$/.test(entry.name)) total += (await stat(path)).size;
  }
  return total;
}

const records = async () => (await import(pathToFileURL(resolve(server, "private-client-assets.js")).href)).default;

test("paid chunk bodies stay out of the Worker bundle", async () => {
  const report = JSON.parse(await readFile("dist/.openai/client-protection-report.json", "utf8"));
  const assets = await records();
  assert.deepEqual(Object.keys(assets).sort(), report.protectedFiles.map((file) => `/${file}`).sort());
  for (const [path, record] of Object.entries(assets)) {
    assert.match(record.assetPath, /^\/_protected-client\/[0-9a-f]{64}\.bin$/, path);
    assert.equal((await stat(client + record.assetPath)).size, record.size + 16, path);
  }
  assert.ok((await stat(resolve(server, "private-client-assets.js"))).size < 512 * 1024, "only decryption records ship in the bundle");
  const bytes = await moduleBytes(server);
  assert.ok(bytes <= BUNDLE_BUDGET_BYTES, `Worker modules total ${(bytes / 1048576).toFixed(1)} MiB, budget ${BUNDLE_BUDGET_BYTES / 1048576} MiB`);
});

test("every paid chunk decrypts to its original JavaScript", async () => {
  const worker = await import(pathToFileURL(resolve(server, "index.js")).href);
  const env = { ASSETS: { fetch: async (request) => new Response(await readFile(client + new URL(request.url).pathname)) } };
  for (const [path, record] of Object.entries(await records())) {
    const response = await worker.__testServePrivateMedia(new Request(`https://spanishcue.test${path}`), env, record);
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get("content-type"), "text/javascript; charset=utf-8", path);
    assert.match(response.headers.get("cache-control"), /no-store/, path);
    const body = Buffer.from(await response.arrayBuffer());
    assert.equal(`"${createHash("sha256").update(body).digest("hex")}"`, record.etag, path);
  }
});

test("live grammar lessons ship as encrypted blobs and decrypt in the Worker", async () => {
  await import(pathToFileURL(resolve(server, "index.js")).href);
  const lessons = (await import(pathToFileURL(resolve(server, "private-lesson-assets.js")).href)).default;
  const ids = Object.keys(lessons);
  assert.ok(ids.length >= 100, "every live lesson has an encrypted record");
  const assets = { fetch: async (request) => new Response(await readFile(client + new URL(request.url).pathname)) };
  for (const id of ids) {
    assert.match(lessons[id].assetPath, /^\/_protected-lessons\/[0-9a-f]{64}\.bin$/, id);
    const lesson = await globalThis.__spanishcueLiveLessons.load(assets, Number(id));
    assert.equal(lesson.id, Number(id));
    assert.equal(lesson.stages.length, 7, id);
  }
  assert.equal(await globalThis.__spanishcueLiveLessons.load(assets, 222), undefined);
});

test("Autoestudio modules ship as encrypted blobs and decrypt in the Worker", async () => {
  await import(pathToFileURL(resolve(server, "index.js")).href);
  const modules = (await import(pathToFileURL(resolve(server, "private-autoestudio-assets.js")).href)).default;
  const ids = Object.keys(modules);
  assert.ok(ids.length >= 80, "every published module has an encrypted record");
  const assets = { fetch: async (request) => new Response(await readFile(client + new URL(request.url).pathname)) };
  for (const id of ids) {
    assert.match(modules[id].assetPath, /^\/_protected-autoestudio\/[0-9a-f]{64}\.bin$/, id);
    const body = await globalThis.__spanishcueAutoestudio.load(assets, id);
    assert.equal(body.module.id, id);
    assert.ok(Array.isArray(body.module.newObjectives), id);
  }
  assert.equal(await globalThis.__spanishcueAutoestudio.load(assets, "zz-99"), undefined);
});

test("classic conversation question banks ship as encrypted blobs and decrypt in the Worker", async () => {
  await import(pathToFileURL(resolve(server, "index.js")).href);
  const classes = (await import(pathToFileURL(resolve(server, "private-clasicas-assets.js")).href)).default;
  const slugs = Object.keys(classes);
  assert.equal(slugs.length, 22, "every classic class has an encrypted record");
  const assets = { fetch: async (request) => new Response(await readFile(client + new URL(request.url).pathname)) };
  for (const slug of slugs) {
    assert.match(classes[slug].assetPath, /^\/_protected-clasicas\/[0-9a-f]{64}\.bin$/, slug);
    const content = await globalThis.__spanishcueClasicas.load(assets, slug);
    // «Habla ya» classes (app/clasicas-ui/habla-ya) carry one bilingual mission, not seven levels.
    if (slug.startsWith("habla-ya-")) { assert.ok(content.bloques.length >= 6, slug); continue; }
    // «Learn with Chunks» classes (app/clasicas-ui/chunks) carry 12 chunks and a closing open-question «Charla».
    if (slug.startsWith("chunks-")) { assert.ok(content.chunks.length >= 10 && content.preguntas.length >= 10, slug); continue; }
    assert.deepEqual(Object.keys(content), ["A0", "A1", "A2", "B1", "B2", "C1", "C2"], slug);
    assert.equal(content.B1.categorias.length, 6, slug);
  }
  assert.equal(await globalThis.__spanishcueClasicas.load(assets, "no-existe"), undefined);
});

test("long-form guide prose ships as encrypted blobs and decrypts in the Worker", async () => {
  await import(pathToFileURL(resolve(server, "index.js")).href);
  const guides = (await import(pathToFileURL(resolve(server, "private-guide-assets.js")).href)).default;
  const keys = Object.keys(guides);
  assert.ok(keys.filter((key) => key.startsWith("guia:")).length >= 18, "every Material ELE guide has an encrypted record");
  assert.ok(keys.filter((key) => key.startsWith("guide:")).length >= 50, "every English teaching guide has an encrypted record");
  const assets = { fetch: async (request) => new Response(await readFile(client + new URL(request.url).pathname)) };
  for (const key of keys) {
    assert.match(guides[key].assetPath, /^\/_protected-guides\/[0-9a-f]{64}\.bin$/, key);
    const body = await globalThis.__spanishcueGuides.load(assets, key);
    assert.ok(Array.isArray(body.sections) && body.sections.length >= 2, key);
    if (key.startsWith("guia:")) assert.ok(body.intro && body.faq.length >= 3, key);
  }
  assert.equal(await globalThis.__spanishcueGuides.load(assets, "guia:no-existe"), undefined);
});
