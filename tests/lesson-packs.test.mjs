import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';
import { readFile, readdir } from 'node:fs/promises';

// «Pack de gramática por nivel» (Ale 2026-12-03): one payment opens every PRO grammar class of one level.
const load = async (contents) => {
  const built = await build({ stdin: { contents, resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', loader: { '.webp': 'empty', '.css': 'empty' } });
  return import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);
};
const s = await load(`export * from "./app/lesson-packs"; export * from "./app/lesson-sale-server"; export { LESSON_SALE_CENTS } from "./app/lesson-sale";
  export { isFreeLesson } from "./app/access-policy"; export { lessons } from "./app/lesson-catalog"; export { ANNUAL_CENTS, MONTHLY_CENTS } from "./app/site-facts";
  export { ownsLesson } from "./db/lesson-purchases"; export { mayReadPrivateMedia } from "./worker/private-asset-auth";`);
const cfg = { apiKey: 'test', clientToken: 'test', webhookSecret: 'test', priceId: 'pri_01m6k17xns79tsteephk45n7qq', trialPriceId: 'pri_01m3xv2ybze2yve1phknvm3r4b', annualPriceId: 'pri_01m6k19ak3sep13j06ysgrxzp7' };

test('six level packs at US$24.90, between the single class and the year', () => {
  assert.equal(s.LEVEL_PACK_CENTS, 2490);
  assert.ok(s.LEVEL_PACK_CENTS > s.LESSON_SALE_CENTS && s.LEVEL_PACK_CENTS < s.ANNUAL_CENTS);
  assert.deepEqual([...s.PACK_LEVELS], ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
  assert.deepEqual(s.PACK_LEVELS.map(s.packId), [900001, 900002, 900003, 900004, 900005, 900006]);
  for (const level of s.PACK_LEVELS) {
    assert.equal(s.packLevelFromId(s.packId(level)), level);
    assert.equal(s.packLevelFromSlug(`gramatica-${level.toLowerCase()}`), level);
    assert.ok(s.packLessons(level).length >= 20, `${level} pack has real content`);
  }
  assert.equal(s.packLevelFromId(900000), null);
  assert.equal(s.packLevelFromId(900007), null);
  assert.equal(s.packLevelFromSlug('gramatica-c3'), null);
});

test('every PRO grammar class is in exactly its level pack; free and non-grammar classes never', () => {
  const ids = new Set();
  for (const level of s.PACK_LEVELS) for (const lesson of s.packLessons(level)) {
    assert.equal(lesson.category, 'Gramática');
    assert.equal(lesson.level, level);
    assert.equal(s.isFreeLesson(lesson.id), false, `${lesson.id} is free`);
    assert.equal(ids.has(lesson.id), false, `${lesson.id} in two packs`);
    ids.add(lesson.id);
    assert.equal(s.packIdForLesson(lesson.id), s.packId(level));
    assert.ok(lesson.id < s.PACK_ID_BASE);
  }
  for (const lesson of s.lessons) {
    if (lesson.category !== 'Gramática' || s.isFreeLesson(lesson.id)) {
      assert.equal(s.packIdForLesson(lesson.id), null, `${lesson.id} must not be in a pack`);
    }
  }
  assert.equal(s.lessonPurchasable(239), false, 'a free class is never sold');
});

const level = 'B1';
const tx = (over = {}) => {
  const item = s.paddlePackItem(level);
  return {
    id: 'txn_01packsale000000000000000a', status: 'completed', subscription_id: null, currency_code: 'USD',
    customer_id: 'ctm_x', customer: { id: 'ctm_x', email: 'Profe@Example.com' }, billed_at: '2026-12-03T10:00:00Z',
    custom_data: { spanishcue_checkout_offer: 'pack', spanishcue_lesson_id: String(s.packId(level)) },
    items: [{ quantity: 1, price: { ...item, id: 'pri_01packnoncatalog0000000000', product_id: 'pro_01packnoncatalog00000000', product: undefined } }],
    details: { totals: { total: '2490' } }, ...over,
  };
};

test('a pack purchase is verified from the Paddle transaction only', () => {
  const ok = s.verifiedPaddlePackPurchase(tx(), cfg);
  assert.deepEqual(ok && { id: ok.lessonId, email: ok.email, amount: ok.amountCents }, { id: 900003, email: 'profe@example.com', amount: 2490 });
  assert.equal(s.isPaddlePackCheckout(tx()), true);
  assert.equal(s.isPaddleLessonCheckout(tx()), false, 'a pack is not a single class');
  assert.equal(s.verifiedPaddleLessonPurchase(tx(), cfg), null, 'the single-class verifier rejects a pack');
  assert.equal(s.verifiedPaddlePackPurchase(tx({ status: 'paid' }), cfg), null);
  assert.equal(s.verifiedPaddlePackPurchase(tx({ subscription_id: 'sub_x' }), cfg), null);
  assert.equal(s.verifiedPaddlePackPurchase(tx({ details: { totals: { total: '490' } } }), cfg), null, 'single-class amount');
  assert.equal(s.verifiedPaddlePackPurchase(tx({ custom_data: { spanishcue_checkout_offer: 'pack', spanishcue_lesson_id: '900009' } }), cfg), null, 'unknown pack');
  assert.equal(s.verifiedPaddlePackPurchase(tx({ custom_data: { spanishcue_checkout_offer: 'pack', spanishcue_lesson_id: '900004' } }), cfg), null, 'price for another pack');
  const cheap = tx(); cheap.items[0].price.unit_price = { amount: '490', currency_code: 'USD' };
  assert.equal(s.verifiedPaddlePackPurchase(cheap, cfg), null, 'price below the pack');
  const catalog = tx(); catalog.items[0].price.id = cfg.priceId;
  assert.equal(s.verifiedPaddlePackPurchase(catalog, cfg), null, 'catalog price');
  const recurring = tx(); recurring.items[0].price.billing_cycle = { interval: 'month', frequency: 1 };
  assert.equal(s.verifiedPaddlePackPurchase(recurring, cfg), null, 'recurring');
});

test('a pack opens the classes and audio of its level to its buyer only', async () => {
  const { DatabaseSync } = await import('node:sqlite');
  const sqlite = new DatabaseSync(':memory:');
  for (const name of (await readdir('drizzle')).filter(f => f.endsWith('.sql')).sort()) sqlite.exec((await readFile(`drizzle/${name}`, 'utf8')).replaceAll('--> statement-breakpoint', ''));
  const statement = (sql, args = []) => ({
    bind: (...values) => statement(sql, values),
    run: async () => ({ meta: { changes: Number(sqlite.prepare(sql).run(...args).changes) } }),
    first: async () => sqlite.prepare(sql).get(...args) ?? null,
    all: async () => ({ results: sqlite.prepare(sql).all(...args) }),
  });
  const env = { DB: { prepare: sql => statement(sql) }, CHESPANISH_OWNER_UID: 'uid-owner', CHESPANISH_OWNER_EMAIL: 'owner@example.test' };
  for (const name of ['buyer', 'mailbuyer', 'stranger']) {
    sqlite.prepare(`INSERT INTO users (id, email, normalized_email, role, status, created_at, updated_at, last_sign_in_at) VALUES (?, ?, ?, 'teacher', 'active', 1, 1, 1)`).run(name, `${name}@example.test`, `${name}@example.test`);
    sqlite.prepare(`INSERT INTO auth_identities (user_id, provider, provider_subject, provider_email, email_verified, created_at, last_seen_at) VALUES (?, 'firebase', ?, ?, 1, 1, 1)`).run(name, `uid-${name}`, `${name}@example.test`);
  }
  const buy = (txn, id, email, userId) => sqlite.prepare(`INSERT INTO lesson_purchases (provider_transaction_id, lesson_id, email, user_id, amount_cents, paid_at, created_at, updated_at) VALUES (?, ?, ?, ?, 2490, 1, 1, 1)`).run(txn, id, email, userId);
  buy('txn_pack', s.packId('B1'), 'buyer@example.test', 'buyer');
  buy('txn_packmail', s.packId('B1'), 'mailbuyer@example.test', null);
  const inPack = s.packLessons('B1')[0].id;
  const lastInPack = s.packLessons('B1').at(-1).id;
  const otherLevel = s.packLessons('A2')[0].id;
  const owns = (name, id) => s.ownsLesson(env.DB, { userId: name, email: `${name}@example.test` }, id);
  assert.equal(await owns('buyer', inPack), true);
  assert.equal(await owns('buyer', lastInPack), true);
  assert.equal(await owns('buyer', s.packId('B1')), true, 'the pack itself');
  assert.equal(await owns('buyer', otherLevel), false, 'another level stays closed');
  assert.equal(await owns('stranger', inPack), false);
  assert.equal(await owns('mailbuyer', inPack), true, 'bought before sign-up, bound by verified email');
  assert.equal(sqlite.prepare(`SELECT user_id FROM lesson_purchases WHERE provider_transaction_id = 'txn_packmail'`).get().user_id, 'mailbuyer');

  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    if (!String(url).startsWith('https://identitytoolkit.googleapis.com/')) throw new Error(`unexpected fetch ${url}`);
    const name = JSON.parse(init.body).idToken.replace(/^token-/, '').replace(/-x+$/, '');
    return new Response(JSON.stringify({ users: [{ localId: `uid-${name}`, email: `${name}@example.test`, emailVerified: true }] }), { status: 200 });
  };
  const as = (name) => new Request('https://spanishcue.test/x', { headers: { cookie: `__session=token-${name}-${'x'.repeat(40)}` } });
  try {
    assert.equal(await s.mayReadPrivateMedia(as('buyer'), env, `/audio/grammar-classroom/${inPack}.mp3`), true);
    assert.equal(await s.mayReadPrivateMedia(as('buyer'), env, `/audio/grammar-classroom/${otherLevel}.mp3`), false);
    assert.equal(await s.mayReadPrivateMedia(as('stranger'), env, `/audio/grammar-classroom/${inPack}.mp3`), false);
    assert.equal(await s.mayReadPrivateMedia(as('buyer'), env, `/assets/${inPack}.js`), false, 'never private chunks');
  } finally {
    globalThis.fetch = realFetch;
  }
});

test('Worker, webhook, status, PDF and pages are wired to packs', async () => {
  const worker = await readFile('worker/index.ts', 'utf8');
  assert.match(worker, /lessonPurchasable\(lesson\?\.id\)/);
  assert.match(worker, /buyerId&&lessonPurchasable\(ownedCandidate\)/);
  assert.match(worker, /pathname==='\/packs'\|\|pathname\.startsWith\('\/packs\/'\)/, 'pack pages read identity and skip the edge cache');
  assert.match(await readFile('app/api/billing/paddle/webhook/route.ts', 'utf8'), /isPaddlePackCheckout\(remoteTransaction\)[\s\S]*verifiedPaddlePackPurchase/);
  assert.match(await readFile('app/api/billing/lesson/status/route.ts', 'utf8'), /verifiedPaddlePackPurchase/);
  assert.match(await readFile('app/api/billing/lesson/pdf/route.ts', 'utf8'), /lessonPurchasable\(id\)/);
  assert.match(await readFile('app/api/billing/paddle/pack-checkout/route.ts', 'utf8'), /request\.headers\.get\("origin"\) !== new URL\(request\.url\)\.origin/);
  assert.match(await readFile('scripts/protect-client-assets.mjs', 'utf8'), /"app\/packs\/PackBuy\.tsx"/, 'the buy button chunk is public');
  const sitemap = await readFile('app/sitemap.ts', 'utf8');
  assert.match(sitemap, /PACKS_PATH/);
  const fichas = await readFile('app/material-ele/fichas-gratis.ts', 'utf8');
  assert.doesNotMatch(fichas, /lesson-packs/, 'fichas gratis stay free of payment signals');
});

test('the paywall of a PRO grammar class offers «el pack de su nivel», and /pricing names the packs', async () => {
  const preview = await readFile('app/vista-previa/[id]/page.tsx', 'utf8');
  assert.match(preview, /packLevelFromId\(packIdForLesson\(lesson\.id\)\)/);
  assert.match(preview, /href=\{packPath\(packLevel\)\}/);
  const acceso = await readFile('app/acceso/page.tsx', 'utf8');
  assert.match(acceso, /packLevelFromId\(packIdForLesson\(requestedLesson\.id\)\)/);
  assert.equal((acceso.match(/href=\{packPath\(packLevel\)\}/g) ?? []).length, 2, 'sale and subscription paywalls both offer the pack');
  const pricing = await readFile('app/pricing/page.tsx', 'utf8');
  assert.match(pricing, /href=\{PACKS_PATH\}/);
  // A PRO grammar class has a pack; a free class does not.
  const pro = s.packLessons('B1')[0];
  assert.equal(s.packLevelFromId(s.packIdForLesson(pro.id)), 'B1');
  assert.equal(s.packIdForLesson(350), null);
});

test('pack pages give Google a Product image (Merchant listings: image is required)', async () => {
  const { readFile } = await import('node:fs/promises');
  const src = await readFile(new URL('../app/packs/[nivel]/page.tsx', import.meta.url), 'utf8');
  assert.match(src, /"@type": "Product"[\s\S]{0,400}image: "https:\/\/spanishcue\.com\/og\.png"/);
});
