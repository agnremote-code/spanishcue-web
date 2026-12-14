import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';

// «SpanishCue en cifras» (owner request 2026-12-03): original, citable data computed from the catalog.
const built = await build({ stdin: { contents: `export * from "./app/datos/catalogo"; export { informes } from "./app/datos/informes";`, resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', loader: { '.webp': 'empty', '.css': 'empty', '.png': 'empty', '.jpg': 'empty' } });
const s = await import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);

test('the catalog figures add up to the public class count', () => {
  assert.equal(s.catalogTotal, s.SITE_CLASS_COUNT);
  assert.equal(s.levelTotals.reduce((a, b) => a + b, 0), s.catalogTotal);
  assert.equal(s.packRows.length, 6);
  assert.ok(s.packRows.every((row) => row.classes > 0));
  assert.equal(s.CERVANTES_2025.teachersCounted, false);
  assert.match(s.CERVANTES_2025.url, /^https:\/\/observatoriodelespanol\.cervantes\.org\//);
});

test('the published CSV is exactly what the catalog gives today', async () => {
  const csv = await readFile(`public${s.CATALOGO_CSV_PATH}`, 'utf8');
  assert.equal(csv, s.catalogoCsv(), 'regenerate public/datos/catalogo-spanishcue-2026-12.csv from catalogoCsv()');
});

test('the report is listed on /datos, in the sitemap and in llms.txt', async () => {
  assert.ok(s.informes.some((informe) => informe.path === s.CATALOGO_PATH && informe.dataset));
  assert.ok((await readFile('app/sitemap.ts', 'utf8')).includes(s.CATALOGO_PATH));
  assert.ok((await readFile('app/llms.ts', 'utf8')).includes(s.CATALOGO_PATH));
});
