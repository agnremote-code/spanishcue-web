import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';

// Board Thursday review 2026-12-10: the topic-sheet route opened only classes sold alone (lessonOnSale),
// so a level-pack buyer got 403 on the PDF button of a class the Worker had already opened for them.
const sqlite = new DatabaseSync(':memory:');
sqlite.exec('CREATE TABLE users (id TEXT PRIMARY KEY)');
sqlite.exec(await readFile('drizzle/0021_lesson_purchases.sql', 'utf8'));
const db = { prepare(query) { return { bind(...values) { const statement = sqlite.prepare(query); return {
  async first() { return statement.get(...values) ?? null; },
  async all() { return { results: statement.all(...values) }; },
  async run() { return { meta: { changes: Number(statement.run(...values).changes) } }; },
}; } }; } };
globalThis.__PDF_TEST_ENV = { DB: db };

const built = await build({
  stdin: { contents: 'export { GET } from "./app/api/grammar/pdf/route"; export { lessonOnSale } from "./app/lesson-sale"; export { packIdForLesson } from "./app/lesson-packs"; export { liveLessonIds } from "./app/grammar-classroom/live/registry";', resolveDir: process.cwd() },
  bundle: true, write: false, format: 'esm', platform: 'node', loader: { '.json': 'json' },
  plugins: [{ name: 'env', setup(b) {
    b.onResolve({ filter: /^cloudflare:workers$/ }, () => ({ path: 'env', namespace: 'test-env' }));
    b.onLoad({ filter: /.*/, namespace: 'test-env' }, () => ({ contents: 'export const env = globalThis.__PDF_TEST_ENV;' }));
  } }],
});
const m = await import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);

const get = (id, headers = {}) => m.GET(new Request(`https://spanishcue.test/api/grammar/pdf?id=${id}`, { headers }));
const buyer = { 'x-chespanish-account-id': 'u-pack', 'x-chespanish-user-email': 'pack@example.test' };

test('a level-pack buyer downloads the topic sheet of a pack class not sold alone; others stay closed', async () => {
  const id = m.liveLessonIds.find(lessonId => !m.lessonOnSale(lessonId) && m.packIdForLesson(lessonId) !== null);
  assert.ok(id, 'a live grammar class that is only in a pack');
  const pack = m.packIdForLesson(id);
  sqlite.prepare('INSERT INTO users VALUES (?)').run('u-pack');
  sqlite.prepare(`INSERT INTO lesson_purchases (provider_transaction_id, lesson_id, email, user_id, amount_cents, paid_at, created_at, updated_at)
    VALUES ('txn_pack1', ?, 'pack@example.test', 'u-pack', 2490, 1, 1, 1)`).run(pack);

  const ok = await get(id, buyer);
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get('cache-control'), 'private, no-store');
  assert.equal((await ok.json()).lesson.id, id);

  // Anonymous, a stranger, a buyer with no account id, and a class of another level stay 403.
  assert.equal((await get(id)).status, 403);
  assert.equal((await get(id, { 'x-chespanish-account-id': 'u-other', 'x-chespanish-user-email': 'other@example.test' })).status, 403);
  assert.equal((await get(id, { 'x-chespanish-user-email': 'pack@example.test' })).status, 403);
  const other = m.liveLessonIds.find(lessonId => !m.lessonOnSale(lessonId) && m.packIdForLesson(lessonId) !== null && m.packIdForLesson(lessonId) !== pack);
  if (other) assert.equal((await get(other, buyer)).status, 403);
});
