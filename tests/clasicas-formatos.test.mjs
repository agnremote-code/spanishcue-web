// Ale 2026-12-15: «cada clase clásica tiene que ser TOTALMENTE distinta… son
// todas iguales, tarjetas, ruleta». Every classic on the escenas engine plays a
// different game: no two classes share a format, and every format exists in
// the engine. A new classic therefore needs a NEW format (catalogue of ideas in
// /mnt/project-files/handoffs/clasicas.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

const engine = readFileSync('app/clasicas-ui/escenas/EscenaConversation.tsx', 'utf8') + readFileSync('app/clasicas-ui/escenas/formatos.tsx', 'utf8');
const pages = readdirSync('app', { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(`app/${d.name}/page.tsx`))
  .map((d) => ({ slug: d.name, src: readFileSync(`app/${d.name}/page.tsx`, 'utf8') }))
  .filter((p) => p.src.includes('clasicas-ui/escenas/EscenaConversation'))
  .map((p) => ({ slug: p.slug, formato: p.src.match(/formato:\s*["']([a-z]+)["']/)?.[1] }));

test('every escenas classic declares a format the engine knows', () => {
  assert.ok(pages.length >= 22, `found ${pages.length} escenas classics`);
  for (const p of pages) {
    assert.ok(p.formato, `${p.slug} has no formato`);
    assert.match(engine, new RegExp(`\\b${p.formato}\\b`), `${p.slug}: unknown formato ${p.formato}`);
  }
});

test('no two classic classes share a game format', () => {
  const seen = new Map();
  for (const p of pages) {
    assert.ok(!seen.has(p.formato), `${p.slug} repeats the format «${p.formato}» of ${seen.get(p.formato)}: every classic needs its own mechanic`);
    seen.set(p.formato, p.slug);
  }
});

test('every new format shows the question in its own object, not the shared card', () => {
  const formatos = readFileSync('app/clasicas-ui/escenas/formatos.tsx', 'utf8');
  assert.doesNotMatch(formatos, /QuestionCard/);
});
