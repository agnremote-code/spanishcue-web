import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import { build } from 'esbuild';

// Fase 2 (Ale, 2026-12-01): five anonymous funnel events in D1 and an owner-only panel.
async function setup() {
  const sqlite = new DatabaseSync(':memory:');
  const sql = await readFile('drizzle/0022_funnel_events.sql', 'utf8');
  sqlite.exec('CREATE TABLE existing_data (value TEXT); INSERT INTO existing_data VALUES (\'keep\')');
  sqlite.exec(sql); sqlite.exec(sql);
  assert.equal(sqlite.prepare('SELECT value FROM existing_data').get().value, 'keep');
  const db = { prepare(query) { const make = (...values) => { const statement = sqlite.prepare(query); return {
    async first() { return statement.get(...values) ?? null; },
    async all() { return { results: statement.all(...values) }; },
    async run() { return { meta: { changes: Number(statement.run(...values).changes) } }; },
  }; }; return { bind: make, ...make() }; } };
  const bundle = await build({ stdin: { contents: `export { POST } from './app/api/funnel/route'; export * from './db/funnel-events';`, resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', plugins: [{ name: 'env', setup(b) {
    b.onResolve({ filter: /^cloudflare:workers$/ }, () => ({ path: 'env', namespace: 'test-env' }));
    b.onLoad({ filter: /.*/, namespace: 'test-env' }, () => ({ contents: 'export const env = globalThis.__FUNNEL_TEST_ENV;' }));
  } }] });
  globalThis.__FUNNEL_TEST_ENV = Object.assign(globalThis.__FUNNEL_TEST_ENV ?? {}, { DB: db });
  const mod = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
  return { sqlite, db, mod };
}
const post = (body, origin = 'https://spanishcue.test') => new Request('https://spanishcue.test/api/funnel', { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body) });

test('the five owner names, and only two may come from a browser', async () => {
  const { mod } = await setup();
  assert.deepEqual([...mod.FUNNEL_EVENTS], ['conjugation_to_lesson', 'teacher_lead', 'widget_copy', 'day_pass_purchase', 'pro_subscription']);
  assert.deepEqual([...mod.CLIENT_FUNNEL_EVENTS], ['conjugation_to_lesson', 'widget_copy']);
});

test('/api/funnel stores anonymous client events and refuses payments, other origins and junk', async () => {
  const { sqlite, mod } = await setup();
  const ok = await mod.POST(post({ event: 'conjugation_to_lesson', source_page: '/conjugacion/tener?utm_source=x&email=a@b.c', variant: 'a', verb_family: 'tener-deber-haber' }));
  assert.equal(ok.status, 204);
  assert.equal((await mod.POST(post({ event: 'widget_copy', source_page: '/material-ele/conjugador-para-tu-web', variant: 'snippet' }))).status, 204);
  assert.equal((await mod.POST(post({ event: 'pro_subscription', transaction_id: 'txn_fake' }))).status, 204);
  assert.equal((await mod.POST(post({ event: 'day_pass_purchase' }))).status, 204);
  assert.equal((await mod.POST(post({ event: 'widget_copy' }, 'https://evil.test'))).status, 403);
  assert.equal((await mod.POST(post('not json'))).status, 204);
  assert.equal((await mod.POST(post({ event: 'widget_copy', variant: '<script>', source_page: 'https://evil.test/x' }))).status, 204);
  assert.equal((await mod.POST(post('x'.repeat(2000)))).status, 413);
  const rows = sqlite.prepare('SELECT event, source_page, variant, verb_family, transaction_id FROM funnel_events ORDER BY id').all().map(r => ({ ...r }));
  assert.deepEqual(rows, [
    { event: 'conjugation_to_lesson', source_page: '/conjugacion/tener', variant: 'a', verb_family: 'tener-deber-haber', transaction_id: null },
    { event: 'widget_copy', source_page: '/material-ele/conjugador-para-tu-web', variant: 'snippet', verb_family: null, transaction_id: null },
    { event: 'widget_copy', source_page: null, variant: null, verb_family: null, transaction_id: null },
  ]);
});

test('paid events count once per transaction and a missing table never throws', async () => {
  const { sqlite, db, mod } = await setup();
  for (let i = 0; i < 3; i++) assert.equal(await mod.recordFunnelEvent(db, { event: 'day_pass_purchase', transactionId: 'txn_01abc', variant: 'conjugador_b' }), true);
  await mod.recordFunnelEvent(db, { event: 'pro_subscription', transactionId: 'txn_01abc' });
  await mod.recordFunnelEvent(db, { event: 'teacher_lead', sourcePage: '/conjugacion/ser' });
  assert.deepEqual(sqlite.prepare('SELECT event, COUNT(*) n FROM funnel_events GROUP BY event ORDER BY event').all().map(r => [r.event, r.n]), [['day_pass_purchase', 1], ['pro_subscription', 1], ['teacher_lead', 1]]);
  assert.equal(await mod.recordFunnelEvent(db, { event: 'not_an_event' }), false);
  const broken = { prepare() { throw new Error('no such table: funnel_events'); } };
  assert.equal(await mod.recordFunnelEvent(broken, { event: 'teacher_lead' }), false);
  const summary = await mod.funnelSummary(db, 0);
  assert.equal(summary.firsts.length, 3);
  assert.deepEqual(mod.paidFunnelContext({ utm_campaign: 'conjugador_a' }).variant, 'conjugador_a');
  assert.equal(mod.paidFunnelContext({ utm_campaign: 'google' }).variant, null);
  assert.equal(mod.paidFunnelContext({ utm_source: 'chatgpt.com' }).variant, 'src:chatgpt.com');
  assert.equal(mod.paidFunnelContext({ utm_source: 'chatgpt.com', utm_campaign: 'conjugador_b' }).variant, 'conjugador_b');
  assert.equal(mod.paidFunnelContext({ utm_source: 'bad source!' }).variant, null);
});

test('events are wired where they happen, and the panel is owner-only', async () => {
  const [paddle, paypal, newsletter, snippet, panel, admin, prod, staging, limit] = await Promise.all([
    'app/api/billing/paddle/webhook/route.ts', 'app/api/billing/webhook/route.ts', 'app/api/newsletter/route.ts', 'app/material-ele/EmbedSnippet.tsx',
    'app/admin/embudo/page.tsx', 'app/admin/page.tsx', '.github/workflows/deploy-production.yml', '.github/workflows/deploy-staging.yml', 'worker/rate-limit.ts',
  ].map(path => readFile(path, 'utf8')));
  assert.match(paddle, /event: "day_pass_purchase", transactionId/);
  assert.equal((paddle.match(/event: "pro_subscription", transactionId/g) || []).length, 3);
  assert.equal((paypal.match(/event: "pro_subscription", transactionId: providerPaymentId/g) || []).length, 2);
  assert.match(newsletter, /if \(subscriber\.created\) await recordFunnelEvent\(environment\.DB, \{ event: 'teacher_lead'/);
  assert.match(snippet, /sendFunnelEvent\("widget_copy"/);
  assert.match(panel, /if \(!ownerFromHeaders\(h\)\) redirect\('\/cuenta'\)/);
  assert.match(admin, /href="\/admin\/embudo"/);
  for (const wf of [prod, staging]) assert.match(wf, /--file drizzle\/0022_funnel_events\.sql --yes/);
  assert.match(limit, /"\/api\/funnel"/);
});
