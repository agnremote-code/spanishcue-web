import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import { build } from 'esbuild';

// «Balance 2026» (Ale, 2026-12-15): student end-of-year form, owner summary and automatic per-student plan.
const load = async contents => {
  const out = await build({ stdin: { contents, resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', loader: { '.json': 'json' } });
  return import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`);
};
const m = await load('export * from "./app/balance-2026/review"; export * from "./app/balance-2026/feedback"; export { sampleReviews } from "./app/balance-2026/sample"; export * from "./app/balance-2026/questions";');

async function database() {
  const sqlite = new DatabaseSync(':memory:');
  for (const file of (await readdir('drizzle')).filter(name => name.endsWith('.sql')).sort()) sqlite.exec((await readFile(`drizzle/${file}`, 'utf8')).replaceAll('--> statement-breakpoint', ''));
  const statement = (query, values = []) => ({
    bind: (...next) => statement(query, next),
    async all() { return { results: sqlite.prepare(query).all(...values) }; },
    async run() { return { meta: { changes: Number(sqlite.prepare(query).run(...values).changes) } }; },
  });
  return { sqlite, db: { prepare: query => statement(query) } };
}

test('every grammar-course unit is in the form, each with a student intro', async () => {
  const topics = JSON.parse(await readFile('app/balance-2026/topics.json', 'utf8'));
  const curriculum = await readFile('app/grammar-classroom/curriculum.ts', 'utf8');
  const codes = [...curriculum.matchAll(/\["(G\d+)",\d+,"(?:A0|A1|A2|B1|B2|C1|C2)"/g)].map(match => match[1]);
  assert.deepEqual(topics.map(topic => topic.code), codes, 'regenerate with node scripts/balance/build-topics.mjs');
  for (const topic of topics) {
    assert.ok(topic.intro.length > 20, `${topic.code} needs an intro`);
    assert.ok(m.GRAMMAR_CATEGORIES[topic.category], `${topic.category} needs a label`);
  }
});

test('answers are cleaned: unknown keys dropped, numbers bounded, name required', () => {
  assert.throws(() => m.cleanReview({ name: '  ' }), /nombre/);
  assert.equal('email' in m.cleanReview({ name: 'Ana', email: 'ana@example.com' }), false);
  const review = m.cleanReview({
    name: '  Ana   López ', level: 'B1', mood: 9, progress: 140, skills: { speaking: 55.4, hack: 3 }, grammar: { G050: -5, G999: 50, G048: 'x' },
    classes: { worlds3d: { feel: 'love', want: 'more' }, evil: { feel: 'love' }, grammar: { feel: 'bad' } }, style: { pace: 'faster', corrections: 'never' },
    improve: { 'speak-time': 'key', nope: 'key' }, goals: ['travel', 'travel', 'x'], recommend: 11, isAdmin: true,
  });
  assert.equal(review.name, 'Ana López');
  assert.equal(review.mood, 0);
  assert.equal(review.progress, 100);
  assert.deepEqual(review.skills, { speaking: 55 });
  assert.deepEqual(review.grammar, { G050: 0 });
  assert.deepEqual(review.classes, { worlds3d: { feel: 'love', want: 'more' } });
  assert.deepEqual(review.style, { pace: 'faster' });
  assert.deepEqual(review.improve, { 'speak-time': 'key' });
  assert.deepEqual(review.goals, ['travel']);
  assert.equal(review.recommend, -1);
  assert.equal('isAdmin' in review, false);
});

test('a send is stored once per browser key and the summary keeps the latest answer per student', async () => {
  const { db, sqlite } = await database();
  const one = m.cleanReview({ name: 'Ana', mood: 2, recommend: 5 });
  await m.saveReview(db, 'key-aaaaaaaaaaaaaaaa', one, 1_000_000);
  await m.saveReview(db, 'key-aaaaaaaaaaaaaaaa', one, 1_000_000);
  await m.saveReview(db, 'key-bbbbbbbbbbbbbbbb', m.cleanReview({ name: 'ana', mood: 5 }), 2_000_000);
  await m.saveReview(db, 'key-cccccccccccccccc', m.cleanReview({ name: 'Leo', mood: 4 }), 1_500_000);
  assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM student_year_reviews').get().n, 3);
  const list = await m.listReviews(db);
  assert.deepEqual(list.map(row => [row.review.name, row.review.mood]), [['ana', 5], ['Leo', 4]]);
});

test('the API refuses other origins and malformed keys', async () => {
  const request = (body, origin = 'https://spanishcue.test') => new Request('https://spanishcue.test/api/balance-2026', { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify(body) });
  await assert.rejects(m.readReviewRequest(request({ requestKey: 'x'.repeat(20), review: { name: 'A' } }, 'https://evil.test')), /Origen/);
  await assert.rejects(m.readReviewRequest(request({ requestKey: 'short', review: { name: 'A' } })), /Formato/);
  const ok = await m.readReviewRequest(request({ requestKey: 'abcdefghijklmnopqrstuv', review: { name: 'Ana' } }));
  assert.equal(ok.review.name, 'Ana');
});

test('each student gets a plan: class mix, grammar to review with links, improvements and a first class', () => {
  const [emma, daniel] = m.sampleReviews.map(review => m.cleanReview(review));
  const plan = m.studentPlan(emma);
  assert.equal(plan.mix.reduce((sum, part) => sum + part.share, 0), 100);
  assert.ok(plan.mix.some(part => part.key === 'worlds3d'));
  const grammar = plan.sections.find(section => section.title.startsWith('Gramática'));
  assert.ok(grammar.items.some(item => item.href === '/gramatica/condiciones-reales-si-presente-y-futuro' || item.href?.startsWith('/')));
  assert.ok(plan.sections.some(section => section.items.some(item => item.text.includes('Que yo hable más tiempo'))));
  assert.ok(plan.firstClass?.href);
  const risk = m.studentPlan(daniel);
  assert.ok(risk.alerts.some(alert => alert.tone === 'alert'));
  const all = m.summarize(m.sampleReviews.map(review => m.cleanReview(review)));
  assert.equal(all.n, 3);
  assert.ok(all.plan.some(item => item.text.includes('Daniel')));
  assert.ok(all.grammar[0].avg <= all.grammar.at(-1).avg);
});

test('storage is additive and prepared by both deploy workflows; the page stays private and ad-free', async () => {
  const sql = await readFile('drizzle/0024_student_year_reviews.sql', 'utf8');
  assert.match(sql, /CREATE TABLE IF NOT EXISTS student_year_reviews/);
  assert.doesNotMatch(sql, /DROP|ALTER|DELETE|UPDATE /);
  for (const file of ['deploy-production', 'deploy-staging']) {
    const yml = await readFile(`.github/workflows/${file}.yml`, 'utf8');
    assert.match(yml, /--file drizzle\/0024_student_year_reviews\.sql --yes/);
    assert.match(yml, /verify-student-year-reviews-schema\.mjs/);
  }
  assert.match(await readFile('worker/rate-limit.ts', 'utf8'), /"\/api\/balance-2026"/);
  assert.match(await readFile('app/seo.ts', 'utf8'), /path === "\/balance-2026"/);
  assert.match(await readFile('app/layout.tsx', 'utf8'), /balance-2026\|clase/);
  assert.match(await readFile('scripts/protect-client-assets.mjs', 'utf8'), /"app\/balance-2026\/BalanceForm\.tsx"/);
  assert.match(await readFile('app/admin/balance/page.tsx', 'utf8'), /ownerFromHeaders\(h\)\) redirect/);
  await access('app/api/balance-2026/route.ts');
});
