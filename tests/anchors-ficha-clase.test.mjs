import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';

// Varied anchors between classes and worksheets (Ale 2026-12-03): no single wording dominates.
const built = await build({ stdin: { contents: `export * from "./app/material-ele/anchors"; export { fichaPages } from "./app/material-ele/fichas";`, resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', loader: { '.webp': 'empty', '.css': 'empty', '.png': 'empty', '.jpg': 'empty' } });
const s = await import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);

for (const fn of ['freeFichaAnchor', 'sampleFichaAnchor', 'classAnchor']) {
  test(`${fn}: stable per page, exact topic name in a minority of links`, () => {
    const texts = s.fichaPages.map((page) => s[fn](page.id, page.name, page.level));
    assert.equal(s[fn](42, 'X', 'A1'), s[fn](42, 'X', 'A1'));
    const exact = s.fichaPages.filter((page, i) => texts[i].includes(page.name)).length;
    assert.ok(exact / texts.length < 0.6, `${fn}: ${exact}/${texts.length} anchors repeat the topic name`);
    const counts = new Map();
    for (const text of texts) counts.set(text, (counts.get(text) ?? 0) + 1);
    assert.ok(Math.max(...counts.values()) / texts.length < 0.4, `${fn}: one wording dominates`);
  });
}

test('the class preview and the sample worksheet use the varied anchors', async () => {
  assert.match(await readFile('app/vista-previa/[id]/page.tsx', 'utf8'), /freeFichaAnchor\(lesson\.id/);
  assert.match(await readFile('app/material-ele/ficha/[slug]/page.tsx', 'utf8'), /classAnchor\(page\.id/);
});
