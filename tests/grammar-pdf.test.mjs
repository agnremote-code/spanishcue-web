import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';
import { readFile, readdir } from 'node:fs/promises';

// Downloadable topic sheet of the grammar classes (Ale, 2026-12-03).
const built = await build({ stdin: { contents: 'export * from "./app/grammar-classroom/live/pdf/model"; export * from "./app/grammar-classroom/live/pdf/doc"; export { loadLiveLesson, liveLessonIds } from "./app/grammar-classroom/live/registry"; export { withoutPdf } from "./app/grammar-classroom/live/without-pdf";', resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', loader: { '.json': 'json' } });
const m = await import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);
const sheetIds = (await readdir('app/grammar-classroom/live/pdf-en')).map(f => Number(f.match(/^g(\d+)\.json$/)?.[1])).filter(Boolean);

test('every sheet file belongs to a live class and is attached to it', async () => {
  assert.ok(sheetIds.length >= 1);
  for (const id of sheetIds) {
    assert.ok(m.liveLessonIds.includes(id), `pdf-en/g${id}.json has no class`);
    const lesson = await m.loadLiveLesson(id);
    assert.ok(lesson.pdf, `class ${id}: sheet data not attached in registry.ts`);
  }
});

test('every live grammar class ships its topic-sheet PDF (new classes included)', () => {
  // Ale, 2026-12-08: class 250 went live without its PDF. A new grammar class is not done
  // until app/grammar-classroom/live/pdf-en/g<id>.json exists (vocabulary + missing English).
  const missing = m.liveLessonIds.filter(id => !sheetIds.includes(id));
  assert.deepEqual(missing, [], `grammar classes without PDF sheet: ${missing.join(', ')}`);
});

test('a finished sheet is bilingual: theory with English, a real vocabulary list, exercises and a key', async () => {
  for (const id of sheetIds) {
    const lesson = await m.loadLiveLesson(id);
    const sheet = m.buildSheet(lesson, lesson.pdf, 'G000');
    assert.deepEqual(m.missingEnglish(sheet), [], `class ${id}: theory lines without English`);
    assert.ok(sheet.vocab.length >= 12, `class ${id}: vocabulary has ${sheet.vocab.length} words`);
    for (const v of sheet.vocab) assert.ok(v.es.trim() && v.en.trim(), `class ${id}: empty vocabulary entry`);
    assert.ok(sheet.theory.length >= 3, `class ${id}: theory`);
    assert.ok(sheet.exercises.length >= 4, `class ${id}: exercises`);
    assert.ok(sheet.answers.length >= 3, `class ${id}: answer key`);
    for (const a of sheet.answers) for (const line of a.lines) assert.doesNotMatch(line, /undefined/, `class ${id}: answer ${a.n}`);
    const doc = m.sheetDocument(sheet, { stamp: 'x' });
    assert.ok(Array.isArray(doc.content) && doc.content.length > 5);
  }
});

test('every live grammar class builds a sheet, even before its English is written', async () => {
  for (const id of m.liveLessonIds) {
    const lesson = await m.loadLiveLesson(id);
    const sheet = m.buildSheet(lesson, lesson.pdf);
    assert.ok(sheet.theory.length + sheet.exercises.length > 0, `class ${id}`);
    assert.doesNotThrow(() => m.sheetDocument(sheet), `class ${id}`);
  }
});

test('the sheet data never reaches the page: only the PRO route returns it', async () => {
  const lesson = await m.loadLiveLesson(sheetIds[0]);
  assert.equal(m.withoutPdf(lesson).pdf, undefined);
  for (const file of ['app/grammar-classroom/GrammarPage.tsx', 'app/api/grammar/clase-completa/route.ts', 'app/autoestudio/tema/[slug]/page.tsx']) {
    assert.match(await readFile(file, 'utf8'), /withoutPdf\((await loadLiveLesson|full\))/, file);
  }
  const route = await readFile('app/api/grammar/pdf/route.ts', 'utf8');
  assert.match(route, /fullAccessFromHeaders\(request\.headers\)/);
  assert.match(route, /ownsLesson\(/);
  assert.match(route, /status: 403/);
  assert.match(await readFile('worker/index.ts', 'utf8'), /pathname==='\/api\/grammar\/pdf'/, 'identity headers for the route');
});

test('pdfmake stays out of the Worker and loads only on click', async () => {
  const plugin = await readFile('build/ssr-client-only-plugin.ts', 'utf8');
  assert.match(plugin, /"app\/grammar-classroom\/live\/PdfButton\.tsx"/);
  const button = await readFile('app/grammar-classroom/live/PdfButton.tsx', 'utf8');
  assert.match(button, /await import\('\.\/pdf\/download'\)/);
  assert.doesNotMatch(button, /from 'pdfmake/);
  const classroom = await readFile('app/grammar-classroom/live/LiveClassroom.tsx', 'utf8');
  assert.match(classroom, /\{pdf && !homework && <PdfButton lessonId=\{lesson\.id\} \/>\}/);
  for (const f of ['Lato-Regular.ttf', 'Lato-Bold.ttf', 'Lato-Italic.ttf', 'Lato-BoldItalic.ttf']) {
    const bytes = await readFile(`public/fonts/pdf/${f}`);
    assert.ok(bytes.length < 120_000, `${f} is not subset`);
  }
});
