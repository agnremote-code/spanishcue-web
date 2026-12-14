import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';

// Schema audit (Ale 2026-12-03): free worksheets, exercises, activities and prompts declare LearningResource;
// topic-by-level pages declare the Course their classes form.
const src = (path) => readFile(path, 'utf8');

test('free resources carry LearningResource markup', async () => {
  assert.match(await src('app/material-ele/fichas-gratis/[slug]/page.tsx'), /learningResourceSchema\(\{ pathname: page\.freePath[^)]*learningResourceType: "worksheet"/);
  assert.match(await src('app/material-ele/banco-components.tsx'), /resource \? <JsonLd data=\{learningResourceSchema\(/);
  for (const [file, type] of [['ejercicio/[slug]', 'exercise'], ['actividad/[slug]', 'activity'], ['preguntas/[nivel]', 'conversation prompts']]) {
    assert.match(await src(`app/material-ele/${file}/page.tsx`), new RegExp(`<BancoFrame [^>]*resource=\\{\\{ type: "${type}"`), file);
  }
});

test('topic-by-level pages declare a Course with their classes', async () => {
  assert.match(await src('app/material-ele/[slug]/[tema]/[nivel]/page.tsx'), /courseSchema\(\{ pathname: page\.path[^}]*educationalLevel: page\.level/);
});
