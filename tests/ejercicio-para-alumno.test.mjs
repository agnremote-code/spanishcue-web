// 2026-12-28: the exercise pages bring the steadiest Google clicks and sold nothing. A teacher can now send the exercise
// to a student, who does it without signing up and sends the result back; the general offer comes after the exercise.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';

const load = async (contents) => {
  const built = await build({ stdin: { contents, resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'error' });
  return import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);
};
const m = await load('export * from "./app/material-ele/exercise-share.ts"; export * from "./app/marketing/student-view.ts"; export * from "./app/material-ele/ejercicios-relacionados.ts"; export { ejercicioPages } from "./app/material-ele/actividades.ts"; export { isPrunedPath } from "./app/seo-prune.ts";');
const place = { origin: 'https://spanishcue.com', pathname: '/material-ele/ejercicio/futuro' };

test('the link opens the same page as a student, at the exercise', () => {
  assert.equal(m.studentLink(place, 'ejercicio'), 'https://spanishcue.com/material-ele/ejercicio/futuro?alumno=1#ejercicio');
  assert.equal(m.studentLink(place, ''), 'https://spanishcue.com/material-ele/ejercicio/futuro?alumno=1');
  const text = m.studentMessage('Futuro', 20, 'LINK');
  assert.match(text, /^Hola, /); // Owner: never open a message with «¡».
  assert.ok(text.includes('Futuro (20 frases)') && text.includes('\nLINK\n') && text.includes('«Mandar mi resultado»'));
});

test('the result names the sentences to review, not only a mark', () => {
  const mistake = (number) => ({ number, question: `Frase ${number} ___ (ser).`, written: 'es', solution: 'será' });
  const text = m.resultMessage('Futuro', 17, 20, [mistake(3), mistake(7)], 1, place);
  assert.match(text, /^Terminé el ejercicio de español: Futuro\. 17 de 20 correctas\./);
  assert.ok(text.includes('3. Frase 3 … (ser).\n   Mi respuesta: es · Solución: será'));
  assert.ok(text.includes('Sin responder: 1.'));
  assert.ok(text.endsWith('Ejercicio: https://spanishcue.com/material-ele/ejercicio/futuro'));
  const long = m.resultMessage('Futuro', 0, 20, Array.from({ length: 20 }, (_, i) => mistake(i + 1)), 0, place);
  assert.ok(long.includes('Y 12 más.') && !long.includes('\n9. '));
  assert.ok(!m.resultMessage('Futuro', 20, 20, [], 0, place).includes('Para repasar'));
});

test('a visit through the link shows no offer, and only that visit', async () => {
  const run = (search, cookie = '') => {
    const classes = new Set(), body = new Set(['has-free-bar']);
    const list = (set) => ({ add: (name) => set.add(name), remove: (name) => set.delete(name) });
    new Function('document', 'location', m.STUDENT_VIEW_BOOT)({ cookie, documentElement: { classList: list(classes) }, body: { classList: list(body) } }, { search });
    return classes.has('sc-student') && !body.has('has-free-bar');
  };
  assert.equal(run('?alumno=1'), true);
  assert.equal(run('?a=2&alumno=1&b=3'), true);
  assert.equal(run('', 'sc_alumno=1'), true);
  for (const search of ['', '?alumno=10', '?xalumno=1']) assert.equal(run(search), false, search);
  assert.match(await readFile('app/newsletter/EmailGiftPopup.tsx', 'utf8'), /if \(isStudentView\(\)\) return false;/);
  // No cookie is written: a teacher who opens the link keeps the normal site.
  for (const file of ['ExerciseShare.tsx', 'ExerciseCheck.tsx', 'exercise-share.ts']) assert.doesNotMatch(await readFile(`app/material-ele/${file}`, 'utf8'), /document\.cookie/, file);
});

test('exercise pages show the exercise before the general offer', async () => {
  const page = await readFile('app/material-ele/ejercicio/[slug]/page.tsx', 'utf8');
  assert.match(page, /<BancoFrame [^>]*offerAfter /);
  const frame = await readFile('app/material-ele/banco-components.tsx', 'utf8');
  assert.ok(frame.indexOf('{offerAfter ? children : null}') < frame.indexOf('<InlineProOffer path'));
  assert.ok(frame.indexOf('<InlineProOffer path') < frame.indexOf('{offerAfter ? null : children}'));
});

test('every exercise page links to eight live exercises and none is left without links', () => {
  const inbound = new Map();
  for (const page of m.ejercicioPages) {
    const links = m.relatedExercises(page);
    assert.equal(links.length, 8, page.slug);
    assert.equal(new Set(links.map((link) => link.path)).size, 8, page.slug);
    for (const link of links) {
      assert.notEqual(link.path, page.path);
      assert.ok(!m.isPrunedPath(link.path), link.path);
      assert.match(m.exerciseLinkLabel(link.page), /^Ejercicio.*\([ABC][12](–[ABC][12])?\)$/, link.path);
      inbound.set(link.path, (inbound.get(link.path) ?? 0) + 1);
    }
  }
  for (const page of m.ejercicioPages) if (!m.isPrunedPath(page.path)) assert.ok((inbound.get(page.path) ?? 0) >= 3, `${page.path}: ${inbound.get(page.path) ?? 0}`);
});
