// Entrenador de verbos v2 (/practicar-conjugacion): spaced repetition per conjugated form,
// dialects, filters, exclusions, daily goal, statistics and the FREE / PRO split.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';

const r = await build({ stdin: { contents: 'export * from "./app/practicar-conjugacion/srs.ts";', resolveDir: process.cwd() }, bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'error' });
const m = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
const c = (verb, tense, pronoun) => ({ verb, tense, pronoun });
const read = (path) => readFileSync(path, 'utf8');
const T0 = Date.UTC(2026, 11, 2, 12, 0, 0);

test('dialects decide the pronouns and the accepted forms', () => {
  assert.deepEqual(m.DIALECT.get('rioplatense').pronouns, ['yo', 'vos', 'el', 'nos', 'ellos']);
  assert.ok(m.DIALECT.get('espana').pronouns.includes('vosotros'));
  assert.ok(!m.DIALECT.get('latam').pronouns.includes('vosotros'));
  assert.deepEqual(m.answersFor(c('tener', 'presente', 'vos')), ['tenés']);
  assert.deepEqual(m.answersFor(c('ser', 'presente', 'vos')), ['sos']);
  assert.deepEqual(m.answersFor(c('ir', 'imperativo', 'vos')), ['andá']);
  assert.deepEqual(m.answersFor(c('hablar', 'indefinido', 'vos')), ['hablaste']);
  assert.deepEqual(m.answersFor(c('tener', 'presente', 'tu')), ['tienes', 'tenés']);
  assert.deepEqual(m.answersFor(c('hablar', 'presente', 'vosotros')), ['habláis']);
  const settings = m.withDialect(m.DEFAULT_TRAINER_SETTINGS, 'espana');
  assert.deepEqual(settings.pronouns, ['yo', 'tu', 'el', 'nos', 'vosotros', 'ellos']);
});

test('invalid combinations are never generated; non-personal forms have no person', () => {
  assert.equal(m.validPronoun('imperativo', 'yo'), false);
  assert.equal(m.validPronoun('imperativoNegativo', 'yo'), false);
  assert.equal(m.validPronoun('gerundio', '-'), true);
  assert.equal(m.validPronoun('gerundio', 'yo'), false);
  assert.equal(m.cardOf('tener|imperativo|yo'), null);
  assert.deepEqual(m.answersFor(c('decir', 'participio', '-')), ['dicho']);
  assert.deepEqual(m.answersFor(c('dormir', 'gerundio', '-')), ['durmiendo']);
  assert.deepEqual(m.answersFor(c('comer', 'progresivo', 'nos')), ['estamos comiendo']);
  assert.equal(m.pronounLabel('imperativo', 'el'), 'usted');
});

test('written answers: trim, case, Unicode, accents only when strict, empty', () => {
  const card = c('hablar', 'indefinido', 'el');
  assert.equal(m.check(card, '  Habló ', true).verdict, 'correct');
  assert.equal(m.check(card, 'habló', true).verdict, 'correct', 'decomposed accent');
  assert.deepEqual(m.check(card, 'hablo', true), { verdict: 'accent', expected: 'habló', accepted: false });
  assert.equal(m.check(card, 'hablo', false).accepted, true);
  assert.equal(m.check(card, '', true).verdict, 'empty');
  assert.equal(m.check(card, 'hablé', true).verdict, 'incorrect');
  assert.equal(m.check(c('tener', 'presente', 'vos'), 'vos tenés', true).verdict, 'correct');
  assert.equal(m.checkVoice(c('tener', 'indefinido', 'yo'), ['Yo tuve ayer']).result.verdict, 'correct');
});

test('filters: intersection between categories, union inside one; frequency first', () => {
  const s = m.sanitizeSettings({ terminations: ['ar'], types: ['regular'], frequency: 100 }, false).settings;
  const verbs = m.eligibleVerbs(s);
  assert.ok(verbs.length > 5);
  assert.ok(verbs.every((verb) => verb.endsWith('ar') && m.verbType(verb) === 'regular'));
  assert.equal(m.VERBS_BY_FREQUENCY[0], 'ser');
  assert.ok(m.frequencyRank('tener') < m.frequencyRank('construir'));
  const both = m.eligibleVerbs({ ...s, terminations: ['ar', 'er'], types: ['regular', 'irregular'] });
  assert.ok(both.some((verb) => verb.endsWith('er')) && both.some((verb) => m.verbType(verb) === 'irregular'));
  assert.ok(both.every((verb) => !verb.endsWith('ir')));
});

test('FREE keeps presente + indefinido with every verb; PRO opens the other tenses', () => {
  const free = m.sanitizeSettings({ rev: 2, tenses: ['presente', 'subjPresente', 'gerundio'], frequency: 0, list: Array(20).fill('').map((_, i) => m.VERBS_BY_FREQUENCY[i]) }, false);
  assert.deepEqual(free.settings.tenses, ['presente']);
  assert.deepEqual(free.removed, ['subjPresente', 'gerundio']);
  assert.equal(free.settings.frequency, 0, 'every verb is free');
  assert.equal(free.settings.list.length, 20, 'free lists have no cap');
  assert.ok(m.eligibleVerbs(free.settings).length > 1200);
  assert.equal(m.DEFAULT_TRAINER_SETTINGS.frequency, 0);
  const pro = m.sanitizeSettings({ tenses: ['presente', 'subjPresente', 'gerundio'], frequency: 0 }, true);
  assert.deepEqual(pro.settings.tenses, ['presente', 'subjPresente', 'gerundio']);
  for (const tense of m.PRACTICE_TENSES) assert.equal(tense.pro, !['presente', 'indefinido'].includes(tense.key), tense.key);
  // Saves from before the change (capped at 30 verbs) open every verb once; later choices stick.
  assert.equal(m.sanitizeSettings({ frequency: 30 }, false).settings.frequency, 0);
  assert.equal(m.sanitizeSettings({ frequency: 30, rev: 2 }, false).settings.frequency, 30);
});

test('verbs take turns: 40 new cards cover many verbs, not 4', () => {
  const settings = m.sanitizeSettings({ rev: 2, tenses: ['presente', 'indefinido'], frequency: 0 }, false).settings;
  const pool = m.poolFor(settings);
  let state = m.emptyState();
  let last;
  const verbs = new Set();
  let t = T0;
  for (let i = 0; i < 40; i++) {
    const pick = m.selectNext(state, pool, { now: t, lastKey: last });
    verbs.add(pick.card.verb);
    state = m.record(state, pick.card, 'easy', 'flashcard', 50, {}, t).state;
    last = m.keyOf(pick.card);
    t += 15000;
  }
  assert.ok(verbs.size >= 20, `only ${verbs.size} verbs in 40 cards`);
  assert.ok([...verbs].every((verb) => m.frequencyRank(verb) <= 60), 'most used verbs first');
});

test('known forms do not come back soon; failed ones do', () => {
  const settings = m.sanitizeSettings({ rev: 2, tenses: ['presente'], frequency: 0 }, false).settings;
  const pool = m.poolFor(settings);
  let state = m.emptyState();
  let last;
  const known = new Set();
  let failed;
  const shown = [];
  let t = T0;
  for (let i = 0; i < 60; i++) {
    const pick = m.selectNext(state, pool, { now: t, lastKey: last });
    const key = m.keyOf(pick.card);
    shown.push(key);
    const rating = i === 2 ? 'hard' : 'easy';
    if (i === 2) failed = key;
    state = m.record(state, pick.card, known.has(key) ? 'easy' : rating, 'flashcard', 50, {}, t).state;
    if (rating === 'easy' && key !== failed) known.add(key);
    last = key;
    t += 20000;
  }
  for (const key of known) assert.equal(shown.filter((item) => item === key).length, 1, `${key} repeated within 20 minutes`);
  assert.ok(shown.filter((item) => item === failed).length >= 2, 'the failed form came back');
  const rec = m.unpack(state.records[shown[0]]);
  assert.equal(rec.step, m.FIRST_SIGHT_STEP);
  assert.ok(rec.due - m.minutesNow(T0) >= 3 * 1440 * 0.6, 'a form known at first sight waits days');
});

test('learning record per form: EASY climbs, HARD goes back; other forms untouched', () => {
  let state = m.emptyState();
  const card = c('tener', 'presente', 'yo');
  state = m.record(state, card, 'easy', 'flashcard', 20, {}, T0).state;
  let rec = m.unpack(state.records['tener|presente|yo']);
  assert.equal(rec.step, m.FIRST_SIGHT_STEP, 'known at first sight waits 3 days');
  assert.equal(rec.easy, 1);
  state = m.record(state, card, 'easy', 'flashcard', 20, {}, T0 + 3600e3).state;
  state = m.record(state, card, 'easy', 'flashcard', 20, {}, T0 + 2 * 86400e3).state;
  rec = m.unpack(state.records['tener|presente|yo']);
  assert.equal(rec.step, m.FIRST_SIGHT_STEP + 2);
  assert.equal(rec.consecutive, 3);
  state = m.record(state, card, 'hard', 'flashcard', 20, {}, T0 + 6 * 86400e3).state;
  rec = m.unpack(state.records['tener|presente|yo']);
  assert.equal(rec.step, m.FIRST_SIGHT_STEP);
  assert.equal(rec.consecutive, 0);
  assert.equal(rec.lastHard, true);
  assert.equal(m.statusOf(rec), 'difficult');
  assert.equal(state.records['tener|presente|tu'], undefined, 'mastering yo does not touch tú');
  const written = m.record(m.emptyState(), card, 'hard', 'written', 20, { verdict: 'incorrect', typed: 'teno' }, T0).state;
  assert.equal(m.unpack(written.records['tener|presente|yo']).incorrect, 1);
});

test('selection: due first, failed card waits its cooldown, new by frequency, never purely random', () => {
  const settings = m.sanitizeSettings({ tenses: ['presente'], pronouns: ['yo', 'tu'], frequency: 10 }, false).settings;
  const pool = m.poolFor(settings);
  let state = m.emptyState();
  const first = m.selectNext(state, pool, { now: T0, random: () => 0 });
  assert.equal(first.source, 'new');
  assert.ok(m.frequencyRank(first.card.verb) <= 3, 'new forms come from the most used verbs');
  state = m.record(state, first.card, 'hard', 'flashcard', 20, {}, T0).state;
  const shown = [];
  let last = m.keyOf(first.card);
  for (let i = 0; i < 12; i++) {
    const pick = m.selectNext(state, pool, { now: T0 + i * 1000, lastKey: last, random: () => 0.5 });
    shown.push(m.keyOf(pick.card));
    state = m.record(state, pick.card, 'easy', 'flashcard', 20, {}, T0 + i * 1000).state;
    last = m.keyOf(pick.card);
  }
  const back = shown.indexOf(m.keyOf(first.card));
  assert.ok(back >= m.COOLDOWN, `failed card returns after the cooldown, got position ${back}`);
  // A due review beats new cards.
  const later = T0 + 10 * 86400e3;
  if (state.count % m.NEW_EVERY === m.NEW_EVERY - 1) state = { ...state, count: state.count + 1 };
  assert.equal(m.selectNext(state, pool, { now: later, random: () => 0 }).source, 'due');
  // Every NEW_EVERY exercises a new form comes in even with reviews waiting.
  const injected = { ...state, count: m.NEW_EVERY * 10 - 1 };
  assert.equal(m.selectNext(injected, pool, { now: later, random: () => 0 }).source, 'new');
});

test('exclusions remove a verb or one form from practice and keep the records', () => {
  let state = m.emptyState();
  state = m.record(state, c('tener', 'presente', 'yo'), 'easy', 'flashcard', 20, {}, T0).state;
  const base = m.sanitizeSettings({ tenses: ['presente'], frequency: 10 }, false).settings;
  const noTener = m.poolFor({ ...base, excludedVerbs: ['tener'] });
  assert.ok(!noTener.verbs.includes('tener'));
  const noTengo = m.poolFor({ ...base, excludedCards: ['tener|presente|yo'] });
  assert.equal(m.inPool(c('tener', 'presente', 'yo'), noTengo), false);
  assert.equal(m.inPool(c('tener', 'presente', 'tu'), noTengo), true);
  assert.ok(state.records['tener|presente|yo'], 'record kept');
});

test('daily goal, streaks, undo and rating correction count once', () => {
  let state = m.emptyState();
  let rec;
  for (let i = 0; i < 3; i++) {
    rec = m.record(state, c(m.VERBS_BY_FREQUENCY[i], 'presente', 'yo'), 'easy', 'flashcard', 3, {}, T0 + i * 1000, '2026-12-02');
    state = rec.state;
  }
  assert.equal(rec.goalReachedNow, true);
  assert.equal(m.daily(state, 3, '2026-12-02').reached, true);
  assert.equal(m.goalStreak({ '2026-12-01': 1, '2026-12-02': 1 }, new Date(2026, 11, 2)), 2);
  const changed = m.changeRating(state, rec.undo, c(m.VERBS_BY_FREQUENCY[2], 'presente', 'yo'), 'hard', 'flashcard', 3, {}, T0 + 5000);
  assert.equal(changed.state.days['2026-12-02'], 3, 'a corrected rating is not counted twice');
  assert.equal(m.unpack(changed.state.records[`${m.VERBS_BY_FREQUENCY[2]}|presente|yo`]).hard, 1);
  const undone = m.undoLast(changed.state, changed.undo);
  assert.equal(undone.days['2026-12-02'], 2);
  assert.equal(undone.records[`${m.VERBS_BY_FREQUENCY[2]}|presente|yo`], undefined);
  const stats = m.statsFor(state, new Date(2026, 11, 2));
  assert.equal(stats.total, 3);
  assert.equal(stats.easy, 3);
  assert.equal(stats.accuracy, null, 'self-rated cards are not written accuracy');
});

test('legacy v1 progress converts; merge keeps the latest review per form', () => {
  const legacy = JSON.stringify({ v: 1, items: { 'tener|presente|1': [3, 100, 5, 1], 'ir|imperativo|0': [1, 1, 1, 0] }, days: { '2026-12-01': 4 } });
  const state = m.parseState(null, legacy);
  assert.ok(state.records['tener|presente|tu']);
  assert.equal(Object.keys(state.records).length, 1, 'invalid imperative yo dropped');
  assert.equal(state.days['2026-12-01'], 4);
  const a = m.record(m.emptyState(), c('ser', 'presente', 'yo'), 'easy', 'flashcard', 20, {}, T0).state;
  const b = m.record(m.emptyState(), c('ser', 'presente', 'yo'), 'hard', 'flashcard', 20, {}, T0 + 60e3).state;
  assert.equal(m.unpack(m.mergeStates(a, b).records['ser|presente|yo']).lastHard, true);
});

test('page wiring: public chunk, starts FREE, no lookbehind', () => {
  assert.match(read('scripts/protect-client-assets.mjs'), /"app\/practicar-conjugacion\/EntrenadorApp\.tsx"/);
  const app = read('app/practicar-conjugacion/EntrenadorApp.tsx');
  assert.match(app, /sanitizeSettings\(wanted, false\)/, 'starts FREE until the server answers');
  assert.match(app, /TRAINER_ACCESS_PATH/);
  assert.doesNotMatch(app + read('app/practicar-conjugacion/srs.ts'), /\(\?<[=!]/, 'no regex lookbehind (Safari)');
  assert.match(read('app/practicar-conjugacion/page.tsx'), /<EntrenadorApp \/>/);
});

test('variety: the same verb does not come back within VERB_GAP cards, failed forms wait the cooldown', () => {
  const pool = m.poolFor(m.sanitizeSettings({}, false).settings);
  let state = m.emptyState();
  let last;
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const verbs = [];
  const shownAt = new Map();
  for (let i = 0; i < 80; i++) {
    const pick = m.selectNext(state, pool, { now: T0 + i * 8000, lastKey: last, random });
    const key = m.keyOf(pick.card);
    if (shownAt.has(key)) assert.ok(i - shownAt.get(key) > m.COOLDOWN, `${key} came back after ${i - shownAt.get(key)} cards`);
    shownAt.set(key, i);
    verbs.push(pick.card.verb);
    state = m.record(state, pick.card, random() < 0.4 ? 'hard' : 'easy', 'flashcard', 20, {}, T0 + i * 8000).state;
    last = key;
  }
  for (let i = 1; i < verbs.length; i++) {
    assert.ok(!verbs.slice(Math.max(0, i - m.VERB_GAP), i).includes(verbs[i]), `${verbs[i]} repeated at card ${i}`);
  }
});
