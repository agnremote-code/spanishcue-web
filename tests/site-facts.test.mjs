import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const load = async (contents) => {
  const built = await build({ stdin: { contents, resolveDir: process.cwd(), loader: 'ts' }, bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'error',
    loader: { '.css': 'empty', '.webp': 'empty', '.png': 'empty', '.jpg': 'empty', '.mp3': 'empty', '.mp4': 'empty' }, external: ['cloudflare:*', 'next/*', 'react', 'react-dom', 'server-only'] });
  return import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);
};
const f = await load('export * from "./app/site-facts"; export { catalogLessons } from "./app/conversation-families/catalog"; export * as promo from "./app/promo-config"; export * as billing from "./app/billing-config";');

test('owner values (2026-12-01, monthly 19,90 again since 2026-12-03, 3-month plan): annual 99 since the founder close (89 kept valid), pass 1, Centro 249 (5 teachers, 300 students), free 3 + one 3D world', () => {
  assert.equal(f.MONTHLY_CENTS, 1990);
  assert.equal(f.QUARTERLY_CENTS, 3990);
  assert.ok(f.QUARTERLY_CENTS < 3 * f.MONTHLY_CENTS && f.QUARTERLY_CENTS > f.ANNUAL_CENTS / 4, 'the 3-month plan sits between the month and the year');
  assert.equal(f.PRICE_LABELS.es.perClass, 'US$0,25 por clase');
  assert.equal(f.ANNUAL_CENTS, 9900);
  assert.equal(f.FOUNDER_ANNUAL_CENTS, 8900);
  assert.equal(f.annualCentsAt(), 9900);
  assert.equal(f.DAY_PASS_CENTS, 100);
  assert.equal(f.DAY_PASS_HOURS, 24);
  assert.equal(f.CENTRO_ANNUAL_CENTS, 24900);
  assert.equal(f.CENTRO_TEACHERS, 5);
  assert.equal(f.CENTRO_STUDENTS, 300);
  assert.equal(f.FREE_PLAN_CLASSES, 3);
  assert.equal(f.FREE_PLAN_3D_WORLDS, 1);
  assert.equal(f.FEATURED_PLAN, 'annual');
  assert.equal(f.PRICE_LABELS.es.monthly, `US$${'19,90'}/mes`);
  assert.equal(f.PRICE_LABELS.en.annual, 'US$99/year');
});

test('floors: the annual never goes below US$79, and the only free trial is the 7 days without a card', () => {
  assert.ok(f.ANNUAL_CENTS >= f.ANNUAL_FLOOR_CENTS);
  assert.equal(f.ANNUAL_FLOOR_CENTS, 7900);
  assert.ok(f.promo.ANNUAL_PASS_CENTS >= f.ANNUAL_FLOOR_CENTS, 'the year after a pass stays above the floor');
  assert.equal(f.promo.ANNUAL_PASS_THEN_CENTS, f.FOUNDER_ANNUAL_CENTS, 'the pass holder keeps the founder year; existing annual88 renewals stay recognised');
  // Owner, 2026-12-22: «7 días gratis sin tarjeta» (app/prueba/trial.ts). A paid first period at checkout is never free:
  // nothing that takes a card starts at zero and renews by itself.
  assert.equal(f.FREE_TRIAL_DAYS, 7);
  assert.ok(!f.promo.TRIAL_CHARGE_CENTS.includes(0), 'no free trial that takes a card');
  assert.equal(f.promo.DISCOUNT_10_OFFERED, false, 'the 10% month is retired while the cheaper launch monthly is on sale');
});

test('the public class count is the home catalog count', () => {
  assert.equal(f.SITE_CLASS_COUNT, f.catalogLessons.length);
});

test('existing subscribers keep their price: the earlier PayPal plan and the regular Paddle amount stay valid', () => {
  assert.equal(f.billing.PAYPAL_LIVE_MONTHLY_PLAN_ID, 'P-6KF00654VL845614NNLVQQNY');
  assert.equal(f.billing.PAYPAL_LIVE_PRICE_CENTS, f.MONTHLY_CENTS);
  assert.equal(f.billing.paypalPreviousPlanCents('P-3BD325196L6259056NMHLFBI'), 1290);
  assert.ok(f.billing.PAYPAL_ALLOWED_CENTS.includes(1990));
  assert.ok(f.billing.PAYPAL_ALLOWED_CENTS.includes(1500));
  for (const cents of [1990, 15000, 1290, 8900, 3990]) assert.ok(f.promo.PADDLE_FULL_CHARGE_CENTS.includes(cents), String(cents));
  for (const cents of [1290, 1990, 8900, 3990, 100]) assert.ok(f.promo.guestPaddleFirstCharge(cents), String(cents));
});

test('generated public files are in sync with the single source', () => {
  execFileSync(process.execPath, ['scripts/sync-site-facts.mjs', '--check'], { stdio: 'pipe' });
});

const SCAN = ['app', 'server', 'worker', 'db'];
const skipDir = new Set(['node_modules', 'audio-words', 'mundo']);
function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const info = statSync(path);
    if (info.isDirectory()) { if (!skipDir.has(name)) yield* files(path); }
    else if (/\.(ts|tsx|mjs)$/.test(name)) yield path;
  }
}

test('no price or class count is hardcoded outside app/site-facts.ts', () => {
  const offenders = [];
  const pattern = /US\$ ?19[.,]90|\$19[.,]90|19,90|US\$ ?150\b|\$150\b|150 ?(?:al año|\/año|\/year)|\b(?:362|345|338|369) ?(?:clases|lessons|classes)\b/;
  for (const dir of SCAN) for (const path of files(dir)) {
    if (path === join('app', 'site-facts.ts')) continue;
    readFileSync(path, 'utf8').split('\n').forEach((line, i) => { if (pattern.test(line)) offenders.push(`${path}:${i + 1}`); });
  }
  assert.deepEqual(offenders, []);
});
