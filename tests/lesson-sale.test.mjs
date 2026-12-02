import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';
import { readFile, access } from 'node:fs/promises';

const load = async (contents) => {
  const built = await build({ stdin: { contents, resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', loader: { '.webp': 'empty', '.css': 'empty' } });
  return import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);
};
const s = await load('export * from "./app/lesson-sale"; export * from "./app/lesson-sale-server"; export { isFreeLesson } from "./app/access-policy"; export { PADDLE_PRODUCT_ID } from "./app/paddle-config";');
const cfg = { apiKey: 'test', clientToken: 'test', webhookSecret: 'test', priceId: 'pri_01m6k17xns79tsteephk45n7qq', trialPriceId: 'pri_01m3xv2ybze2yve1phknvm3r4b', annualPriceId: 'pri_01m6k19ak3sep13j06ysgrxzp7' };
const id = s.LESSON_SALE_IDS[0];
const tx = (over = {}) => {
  const item = s.paddleLessonItem({ id, title: 'Clase' });
  return {
    id: 'txn_01lessonsale0000000000000a', status: 'completed', subscription_id: null, currency_code: 'USD',
    customer_id: 'ctm_x', customer: { id: 'ctm_x', email: 'Profe@Example.com' }, billed_at: '2026-12-01T10:00:00Z',
    custom_data: { spanishcue_checkout_offer: 'lesson', spanishcue_lesson_id: String(id) },
    items: [{ quantity: 1, price: { ...item, id: 'pri_01lessonnoncatalog00000000', product_id: 'pro_01lessonnoncatalog0000000', product: undefined } }],
    details: { totals: { total: '490' } }, ...over,
  };
};

test('batch 1 sells 30 PRO grammar classes at US$4.90, never a free class', () => {
  assert.equal(s.LESSON_SALE_CENTS, 490);
  assert.equal(s.LESSON_SALE_IDS.length, 30);
  assert.equal(new Set(s.LESSON_SALE_IDS).size, 30);
  for (const lessonId of s.LESSON_SALE_IDS) assert.equal(s.isFreeLesson(lessonId), false, `${lessonId} is free`);
  assert.equal(s.LESSON_SALE_IDS.includes(143), false, 'the newsletter gift class is not sold');
  assert.equal(s.lessonOnSale(40), false);
});

test('every class on sale has its four gallery images', async () => {
  for (const lessonId of s.LESSON_SALE_IDS) {
    for (const image of s.lessonGallery(lessonId, 'x')) await access(`public${image.src}`);
  }
});

test('a single-class purchase is verified from the Paddle transaction only', () => {
  const ok = s.verifiedPaddleLessonPurchase(tx(), cfg);
  assert.equal(ok.lessonId, id);
  assert.equal(ok.email, 'profe@example.com');
  assert.equal(ok.userId, null);
  assert.equal(s.verifiedPaddleLessonPurchase(tx({ status: 'paid' }), cfg), null);
  assert.equal(s.verifiedPaddleLessonPurchase(tx({ subscription_id: 'sub_x' }), cfg), null);
  assert.equal(s.verifiedPaddleLessonPurchase(tx({ details: { totals: { total: '100' } } }), cfg), null);
  assert.equal(s.verifiedPaddleLessonPurchase(tx({ custom_data: { spanishcue_checkout_offer: 'lesson', spanishcue_lesson_id: '40' } }), cfg), null, 'free class');
  const otherClass = tx(); otherClass.items[0].price.custom_data = { spanishcue_lesson_id: String(s.LESSON_SALE_IDS[1]) };
  assert.equal(s.verifiedPaddleLessonPurchase(otherClass, cfg), null, 'price for another class');
  const catalog = tx(); catalog.items[0].price.id = cfg.priceId;
  assert.equal(s.verifiedPaddleLessonPurchase(catalog, cfg), null, 'catalog price');
  const pro = tx(); pro.items[0].price.product_id = s.PADDLE_PRODUCT_ID;
  assert.equal(s.verifiedPaddleLessonPurchase(pro, cfg), null, 'PRO product');
  const recurring = tx(); recurring.items[0].price.billing_cycle = { interval: 'month', frequency: 1 };
  assert.equal(s.verifiedPaddleLessonPurchase(recurring, cfg), null, 'recurring');
});

test('the Paddle item is a non-catalog one-time product named after the class', () => {
  const item = s.paddleLessonItem({ id, title: 'Perífrasis' });
  assert.equal(item.product.name, 'Clase suelta · Perífrasis');
  assert.equal(item.unit_price.amount, '490');
  assert.equal('billing_cycle' in item, false);
  assert.equal('product_id' in item, false);
});

test('purchase block uses Ale\'s literal texts and the offer lines wait for their offers', async () => {
  const block = await readFile('app/acceso/LessonPurchase.tsx', 'utf8');
  for (const text of ['Esta clase · $4,90 · para siempre', 'Comprar esta clase', 'Pago único. Acceso permanente. No es una suscripción. 30 días de garantía.', 'Tuya', 'Abrir clase', 'Acceso permanente. No caduca.']) assert.ok(block.includes(text), text);
  assert.equal(s.SITE_CLASS_COUNT, 364);
  const copy = s.lessonSaleCopy();
  assert.equal(copy.dayPassLine === null, !s.DAY_PASS_LIVE);
  assert.equal(copy.annualLine === null, !s.ANNUAL_89_LIVE);
});

test('the Worker strips the owned-class header and opens only that class and its audio', async () => {
  const worker = await readFile('worker/index.ts', 'utf8');
  assert.match(worker, /verifiedHeaders\.delete\(OWNED_LESSON_HEADER\)/);
  assert.match(worker, /!studentWorld&&!ownedLesson\)/);
  assert.match(worker, /!studentAudio && !ownedLesson\)/);
});

test('fichas never sell a class, and the table is prepared in both deploys', async () => {
  for (const file of ['app/material-ele/fichas.ts']) assert.doesNotMatch(await readFile(file, 'utf8'), /lesson-sale|Comprar esta clase/);
  for (const name of ['deploy-production', 'deploy-staging']) {
    const yml = await readFile(`.github/workflows/${name}.yml`, 'utf8');
    assert.match(yml, /drizzle\/0021_lesson_purchases\.sql/);
    assert.match(yml, /verify-lesson-purchases-schema\.mjs/);
  }
  assert.match(await readFile('drizzle/0021_lesson_purchases.sql', 'utf8'), /CREATE TABLE IF NOT EXISTS lesson_purchases/);
});

test('the purchase block and thank-you page ship public client chunks (no lesson content)', async () => {
  const script = await readFile('scripts/protect-client-assets.mjs', 'utf8');
  for (const file of ['app/acceso/LessonPurchase.tsx', 'app/clase-suelta/gracias/ThankYou.tsx']) assert.ok(script.includes(`"${file}"`), file);
});
