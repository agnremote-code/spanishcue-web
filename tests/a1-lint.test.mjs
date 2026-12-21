// A1 lint, Phase 1 (scripts/a1-lint.mjs; scope in
// docs/audits/a1-lint-scope-20261216.md). A1 is present tense: production
// past forms may only go down from the committed baseline, and every new A1
// file starts with none.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BASELINE_PATH, RUBRIC_EXTRA_KNOWN, compare, countUnit, formatBaseline, lowered, readBaseline, scan, units } from '../scripts/a1-lint.mjs';
import { pastForms } from '../scripts/a1-past.mjs';
import { pastAtA1 } from '../scripts/check-boda.mjs';

const result = await scan();
const baseline = readBaseline();

test('the A1 content matches the baseline and no A1 rubric asks for past, conditional or subjunctive', () => {
  assert.deepEqual(result.errors, [], result.errors.join('\n'));
  const { errors } = compare(result.counts, baseline);
  assert.deepEqual(errors, [], errors.join('\n'));
});

test('Phase 1 covers the 3D level files, the 3D listening files and the HR tasks, not the country worlds', async () => {
  const files = (await units()).map((u) => u.file);
  assert.ok(files.filter((f) => /^app\/[^/]+\/levels\/a1\.mjs$/.test(f)).length >= 21, 'level files');
  assert.ok(files.filter((f) => /^app\/escucha-3d\/content\/[^/]+\/a1\.json$/.test(f)).length >= 35, 'listening files');
  assert.equal(files.filter((f) => f.startsWith('app/hr-crisis/misiones/')).length, 3, 'HR task files');
  assert.ok(!files.some((f) => f.includes('/mundo/contenido/')), 'country worlds stay out until the board decides');
});

test('the baseline is sorted, one file per line, and lists only files with past forms', () => {
  assert.equal(readFileSync(BASELINE_PATH, 'utf8'), formatBaseline(baseline));
  for (const [file, c] of Object.entries(baseline)) assert.ok(c.P > 0 || c.R > 0, `${file} has no counts`);
});

test('a new A1 file with a production past form fails; a receptive one only warns', () => {
  const counts = { ...result.counts, 'app/nuevo-mundo/levels/a1.mjs': { P: 1, R: 0 }, 'app/escucha-3d/content/nuevo/a1.json': { P: 0, R: 3 } };
  const { errors, warnings } = compare(counts, baseline);
  assert.equal(errors.length, 1, errors.join('\n'));
  assert.match(errors[0], /^app\/nuevo-mundo\/levels\/a1\.mjs: 1 past form/);
  assert.ok(warnings.some((w) => w.startsWith('app/escucha-3d/content/nuevo/a1.json: 3 past form')));
});

test('the ratchet: P up fails, P down fails until the baseline is lowered, R up warns, R down fails, a stale entry fails', () => {
  const [file] = Object.keys(baseline).filter((f) => baseline[f].P > 0);
  const b = baseline[file];
  const up = compare({ ...result.counts, [file]: { P: b.P + 1, R: b.R } }, baseline);
  assert.ok(up.errors.some((e) => e.includes(`rose from ${b.P} to ${b.P + 1}`)), up.errors.join('\n'));
  const down = compare({ ...result.counts, [file]: { P: b.P - 1, R: b.R } }, baseline);
  assert.ok(down.errors.some((e) => e.includes('lower the baseline')), down.errors.join('\n'));
  const rUp = compare({ ...result.counts, [file]: { P: b.P, R: b.R + 2 } }, baseline);
  assert.deepEqual(rUp.errors, []);
  assert.ok(rUp.warnings.some((w) => w.includes(`receptive past forms rose from ${b.R} to ${b.R + 2}`)));
  const rDown = compare({ ...result.counts, [file]: { P: b.P, R: Math.max(0, b.R - 1) } }, baseline);
  if (b.R > 0) assert.ok(rDown.errors.some((e) => e.includes('lower the baseline')));
  const stale = compare(result.counts, { ...baseline, 'app/no-existe/levels/a1.mjs': { P: 1, R: 0 } });
  assert.ok(stale.errors.some((e) => e.startsWith('app/no-existe/levels/a1.mjs: in the baseline but the file is gone')));
});

test('--update-baseline only lowers: it refuses a rise and a new production file, and drops files that reach zero', () => {
  const [file] = Object.keys(baseline).filter((f) => baseline[f].P > 0);
  assert.throws(() => lowered({ ...result.counts, [file]: { P: baseline[file].P + 1, R: baseline[file].R } }, baseline), /refused/);
  assert.throws(() => lowered({ ...result.counts, 'app/nuevo/levels/a1.mjs': { P: 2, R: 0 } }, baseline), /new file with P 2/);
  const fixed = { ...result.counts, [file]: { P: 0, R: 0 } };
  delete fixed[file];
  const next = lowered(fixed, baseline);
  assert.equal(next[file], undefined);
  const higherR = lowered({ ...result.counts, [file]: { P: baseline[file].P, R: baseline[file].R + 5 } }, baseline);
  assert.equal(higherR[file].R, baseline[file].R, 'R is never raised');
});

test('role maps: open listening questions and models, talk, option lines and HR hints are production; documents, narration and NPC lines are receptive', () => {
  const listening = countUnit({ file: 'x.json', shape: 'listening', data: [{ context: 'Ayer llovió.', lines: [{ s: 0, text: 'Fue un día largo.' }], choice: [{ q: '¿Qué hizo?', options: ['Comió', 'Durmió', 'Cantó'], answer: 0 }], open: [{ q: '¿Qué hiciste ayer?', model: 'Fue muy divertido.' }] }] });
  assert.deepEqual(listening.counts, { P: 2, R: 6 });
  const level = countUnit({ file: 'x.mjs', shape: 'level', known: null, data: { escena: { title: 'Una noche', line: 'Llegó tarde.', dialogue: [['lucio', 'Me dijo la verdad.']], ask: '¿Qué dices?', options: [{ say: 'Ya comiste.', reply: 'Sí.', end: 'Salió.', mood: 'calm' }], talk: [{ es: '¿Viajaste solo?', en: 'Did you travel alone?' }] } } });
  assert.deepEqual(level.counts, { P: 2, R: 3 });
  const hr = countUnit({ file: 'x.mjs', shape: 'hr', data: [{ t1: { line: 'Bruno se fue.', hints: ['¿Qué estudiaste?'], prompt: 'Escribe qué pasó.', write: { need: ['saludo'], model: 'Hola, ayer trabajé.' }, doc: { title: 'Nota', lines: [{ t: 'Álvaro llamó.' }] } } }], rubric: [{ id: 't1', write: { need: ['saludo', 'pasado'] } }] });
  assert.deepEqual(hr.counts, { P: 2, R: 2 }, 'hints and prompt are P; line and doc.lines[].t are R');
  assert.equal(hr.errors.length, 1);
  assert.match(hr.errors[0], /rubric need has «pasado»/);
  assert.equal(level.hits.length, 2);
});

test('the shared detector: La boda keeps «murió» as its fixed chunk; elsewhere it counts', () => {
  assert.deepEqual(pastAtA1('Mi papá murió en junio.'), []);
  assert.deepEqual(pastForms('Mi papá murió en junio.'), ['murió']);
  assert.deepEqual(pastForms('Mi papá murió en junio.', ['murió']), []);
  assert.deepEqual(pastForms('Cuéntame un chiste. Hoy es un día especial. Un café, por favor.'), []);
  assert.deepEqual(pastForms('¿Qué hiciste? Fue genial. Facundo ha llegado.'), ['hiciste', 'Fue', 'ha llegado']);
});

test('no unit is silently empty: every Phase 1 file yields A1 strings, and no role map meets an unknown key', async () => {
  for (const unit of await units()) {
    const one = countUnit(unit);
    assert.ok(one.strings > 0, `${unit.file}: no A1 strings found (missing default export, items or levels.A1?)`);
    assert.deepEqual(one.warnings.filter((w) => /role map/.test(w)), [], `${unit.file}: add the new key to its role map`);
  }
});

test('the HR rubric: past, conditional or subjunctive in need, extra or must fails, except the three known extras, which may only be removed', () => {
  const hr = (write, id = 't1') => countUnit({ file: 'x.mjs', shape: 'hr', data: [], rubric: [{ id, write }] }).errors;
  assert.equal(hr({ need: ['saludo', 'pasado'] }).length, 1);
  assert.equal(hr({ need: ['saludo'], extra: ['condicional'] }).length, 1);
  assert.equal(hr({ must: ['subjuntivo'] }).length, 1);
  assert.deepEqual(hr({ need: ['fecha'], extra: ['pasado'] }, 'm5-informe'), []);
  assert.match(hr({ need: ['fecha'], extra: ['negacion'] }, 'm5-informe')[0], /no longer in the A1 extra rubric/);
  assert.equal(RUBRIC_EXTRA_KNOWN.size, 3, 'the list only shrinks');
});

test('«se me perdió» is objetos-perdidos\' fixed formula; a bare «perdió» still counts', () => {
  const file = 'app/objetos-perdidos/levels/a1.mjs';
  const one = countUnit({ file, shape: 'level', data: { escena: { talk: ['Se me perdió el gato.', 'Rubén lo perdió.'] } } });
  assert.deepEqual(one.counts, { P: 1, R: 0 });
  const noche = countUnit({ file: 'n.mjs', shape: 'noche', data: { a: { reply: 'Escríbele: el mensaje llegó.', prompt: 'Llegó la cuenta.' } } });
  assert.deepEqual(noche.counts, { P: 1, R: 1 }, 'noche reply is a writing task (P); prompt is the situation (R)');
});
