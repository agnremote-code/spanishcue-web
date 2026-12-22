// «Prueba gratis de 7 días, sin tarjeta» (Ale, 2026-12-22): «Quien deja su email o crea cuenta abre todo 7 días,
// una sola vez. Después paga o vuelve al plan gratis. El pase de US$1 queda como alternativa.»
//
// What must hold: the trial opens PRO only while it runs, only from proof the server signed or stored, once per
// email and once per account; without it nothing PRO opens; a paying teacher is never treated as a trial.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import { build } from 'esbuild';

const SECRET = 's'.repeat(40);
const OTHER_SECRET = 'o'.repeat(40);
const ORIGIN = 'https://spanishcue.test';
const DAY = 86400;
const ID = 'a'.repeat(48);

const env = globalThis.__PRUEBA_TEST_ENV = { AUTOESTUDIO_SHARE_SECRET: SECRET, CHESPANISH_OWNER_UID: 'uid-owner', CHESPANISH_OWNER_EMAIL: 'owner@example.test' };
const bundle = await build({
  stdin: {
    contents: `
      export * as trial from './app/prueba/trial';
      export * as state from './app/prueba/state';
      export * as store from './db/trial';
      export * as accounts from './db/accounts';
      export * as session from './app/firebase-session';
      export * as policy from './app/access-policy';
      export * as media from './worker/private-asset-auth';
      export * as newsletter from './app/newsletter/server';
      export * as facts from './app/site-facts';
      export { POST as activate } from './app/api/prueba/route';
      export { GET as open } from './app/api/prueba/abrir/route';
      export { GET as pdf } from './app/api/grammar/pdf/route';
      export { DELETE as signOut } from './app/api/auth/session/route';
    `,
    resolveDir: process.cwd(),
    loader: 'ts',
  },
  bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'error',
  plugins: [{ name: 'test-env', setup(b) {
    b.onResolve({ filter: /^cloudflare:workers$/ }, () => ({ path: 'env', namespace: 'test-env' }));
    b.onLoad({ filter: /.*/, namespace: 'test-env' }, () => ({ contents: 'export const env = globalThis.__PRUEBA_TEST_ENV;' }));
    // The access rule of the topic sheet is under test here, not the 251 classes behind it (tests/grammar-pdf).
    b.onResolve({ filter: /\/live\/registry$/ }, () => ({ path: 'registry', namespace: 'test-registry' }));
    b.onLoad({ filter: /.*/, namespace: 'test-registry' }, () => ({ contents: 'export const loadLiveLesson = async (id) => ({ id, title: "Clase" }); export const liveLessonIds = [];' }));
  } }],
});
const m = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const { trial } = m;
const LAUNCH = trial.TRIAL_LAUNCH_SECONDS;
const WEEK = trial.TRIAL_SECONDS;
const realFetch = globalThis.fetch;
test.afterEach(() => { globalThis.fetch = realFetch; });

const nowSeconds = () => Math.floor(Date.now() / 1000);
const iso = (seconds) => new Date(seconds * 1000).toISOString();
const sign = (end, id = ID, secret = SECRET) => trial.trialToken(secret, id, end);
const trialCookie = async (end, id = ID, secret = SECRET) => `${trial.TRIAL_COOKIE}=${await sign(end, id, secret)}`;

async function database() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec('PRAGMA foreign_keys = ON');
  for (const name of (await readdir('drizzle')).filter((file) => file.endsWith('.sql')).sort()) {
    sqlite.exec((await readFile(`drizzle/${name}`, 'utf8')).replaceAll('--> statement-breakpoint', ''));
  }
  const statement = (sql, args = []) => ({
    bind: (...values) => statement(sql, values),
    run: async () => ({ meta: { changes: Number(sqlite.prepare(sql).run(...args).changes) } }),
    first: async () => sqlite.prepare(sql).get(...args) ?? null,
    all: async () => ({ results: sqlite.prepare(sql).all(...args) }),
  });
  env.DB = { prepare: (sql) => statement(sql) };
  return sqlite;
}

function seedUser(sqlite, id, { role = 'teacher', status = 'active' } = {}) {
  sqlite.prepare(`INSERT INTO users (id, email, normalized_email, role, status, created_at, updated_at, last_sign_in_at)
    VALUES (?, ?, ?, ?, ?, 1, 1, 1)`).run(id, `${id}@example.test`, `${id}@example.test`, role, status);
  sqlite.prepare(`INSERT INTO auth_identities (user_id, provider, provider_subject, provider_email, email_verified, created_at, last_seen_at)
    VALUES (?, 'firebase', ?, ?, 1, 1, 1)`).run(id, `uid-${id}`, `${id}@example.test`);
}
function seedSubscriber(sqlite, name, createdSeconds, id = ID) {
  sqlite.prepare(`INSERT INTO newsletter_subscribers (id, email, normalized_email, source_path, status, unsubscribe_token, consent_at, created_at, updated_at)
    VALUES (?, ?, ?, '/descargas', 'active', ?, ?, ?, ?)`).run(id, `${name}@example.test`, `${name}@example.test`, id.split('').reverse().join('').replace(/^./, 'f'), iso(createdSeconds), iso(createdSeconds), iso(createdSeconds));
}
function seedGrant(sqlite, userId, { productCode = 'spanishcue-pro', source, reference = null, expiresAt = null, startsAt = 1 }) {
  sqlite.prepare(`INSERT INTO access_grants (user_id, product_code, access_level, source, source_reference, status, starts_at, expires_at, created_at, updated_at)
    VALUES (?, ?, 'full', ?, ?, 'active', ?, ?, 1, 1)`).run(userId, productCode, source, reference, startsAt, expiresAt);
}
const grants = (sqlite, userId) => sqlite.prepare('SELECT source, plan_code AS plan, starts_at AS startsAt, expires_at AS expiresAt, status FROM access_grants WHERE user_id = ? ORDER BY id').all(userId).map((row) => ({ ...row }));
const resolve = (id) => m.accounts.resolveFirebaseAccount(env.DB, { uid: `uid-${id}`, email: `${id}@example.test`, emailVerified: true, displayName: null });
// The headers the Worker hands to pages and routes for this account (never the browser's own).
const workerHeaders = async (id, browser = {}) => m.session.authenticatedRequestHeaders(new Headers(browser), { uid: `uid-${id}`, email: `${id}@example.test`, emailVerified: true, displayName: null }, await resolve(id), { uid: 'uid-owner', email: 'owner@example.test' });
function firebaseKnows() {
  globalThis.fetch = async (url, init) => {
    if (!String(url).startsWith('https://identitytoolkit.googleapis.com/')) throw new Error(`unexpected fetch ${url}`);
    const name = JSON.parse(init.body).idToken.replace(/^token-/, '').replace(/-x+$/, '');
    return new Response(JSON.stringify({ users: [{ localId: `uid-${name}`, email: `${name}@example.test`, emailVerified: true }] }), { status: 200 });
  };
}
const sessionCookie = (name) => `__session=token-${name}-${'x'.repeat(40)}`;
const visitor = (...cookies) => new Request(`${ORIGIN}/x`, { headers: cookies.length ? { cookie: cookies.join('; ') } : {} });

test('the offer is 7 days, the one figure every page and mail reads', () => {
  assert.equal(m.facts.FREE_TRIAL_DAYS, 7);
  assert.equal(trial.TRIAL_DAYS, 7);
  assert.equal(WEEK, 7 * DAY);
  assert.equal(iso(LAUNCH), '2026-12-22T13:57:00.000Z');
});

test('a trial window is 7 days from the first contact and exists only from the launch on', () => {
  assert.equal(trial.trialEndFor(LAUNCH), LAUNCH + WEEK);
  assert.equal(trial.trialEndFor(LAUNCH + 90.7), LAUNCH + 90 + WEEK);
  assert.equal(trial.trialEndFor(LAUNCH - 1), null, 'an email from before the launch has no window of its own');
  for (const value of [NaN, Infinity, undefined]) assert.equal(trial.trialEndFor(value), null);
  assert.equal(trial.secondsFromIso(iso(LAUNCH)), LAUNCH);
  for (const value of [null, undefined, '', 'ayer']) assert.ok(Number.isNaN(trial.secondsFromIso(value)));
  assert.equal(trial.trialDaysLeft(1000 + 6 * DAY + 3 * 3600, 1000), 7);
  assert.equal(trial.trialDaysLeft(1000 + 60, 1000), 1);
  assert.equal(trial.trialDaysLeft(1000, 1000), 0);
  assert.equal(trial.trialDaysLeft(900, 1000), 0);
  assert.equal(trial.trialEndLabel(Date.UTC(2026, 11, 29, 11) / 1000, 'es', 'UTC'), 'martes, 29 de diciembre');
});

test('only a token signed by the server names a trial: nothing forged, altered or re-signed opens one', async () => {
  const end = LAUNCH + WEEK;
  const token = await sign(end);
  assert.match(token, /^v1\.a{48}\.\d{10}\.[a-f0-9]{64}$/);
  assert.deepEqual(await trial.readTrialToken(token, SECRET), { subscriberId: ID, end });
  // A longer trial, another list entry, a cut signature, a flipped character.
  const later = token.replace(`.${end}.`, `.${end + 30 * DAY}.`);
  assert.notEqual(later, token);
  const last = token.at(-1) === 'a' ? 'b' : 'a';
  for (const forged of [later, token.replace(ID, 'b'.repeat(48)), token.slice(0, -1), token.slice(0, -1) + last, `${token}0`, `v2${token.slice(2)}`, token.toUpperCase(), '', null, undefined, 'v1.x.y.z', `${token}${'a'.repeat(200)}`]) {
    assert.equal(await trial.readTrialToken(forged, SECRET), null, String(forged).slice(0, 40));
  }
  assert.equal(await trial.readTrialToken(await sign(end, ID, OTHER_SECRET), SECRET), null, 'signed with another secret');
  // Without a real secret nothing is signed and nothing is trusted.
  for (const weak of [undefined, '', 'short', 'x'.repeat(31)]) {
    assert.equal(await trial.trialToken(weak, ID, end), null);
    assert.equal(await trial.readTrialToken(token, weak), null);
  }
  for (const bad of [['A'.repeat(48), end], [ID.slice(1), end], [ID, end + 0.5], [ID, 99], [ID, 12345678901]]) assert.equal(await trial.trialToken(SECRET, ...bad), null);
  // The gift cookie is signed with the same secret for the same list entry: its signature is not a trial.
  const gift = (await m.newsletter.giftCookie(env, ID)).split(';')[0].split('=')[1];
  assert.equal(await m.newsletter.hasGift(`${m.newsletter.GIFT_COOKIE}=${gift}`, SECRET), true);
  assert.equal(await trial.readTrialToken(`v1.${ID}.${end}.${gift.split('.').at(-1)}`, SECRET), null);
});

test('the signed cookie opens the trial only while it runs; the readable cookie opens nothing', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: (LAUNCH + DAY) * 1000 });
  const end = LAUNCH + WEEK;
  const cookie = `a=1; ${await trialCookie(end)}; ${trial.TRIAL_HINT_COOKIE}=${end}`;
  assert.deepEqual(await trial.activeTrialFromCookie(cookie, SECRET), { subscriberId: ID, end });
  assert.equal(await trial.activeTrialFromCookie(`${trial.TRIAL_HINT_COOKIE}=${end + 300 * DAY}`, SECRET), null, 'the readable end is display only');
  assert.equal(await trial.activeTrialFromCookie(cookie, OTHER_SECRET), null);
  assert.equal(await trial.activeTrialFromCookie(null, SECRET), null);
  t.mock.timers.setTime(end * 1000);
  assert.equal(await trial.activeTrialFromCookie(cookie, SECRET), null, 'closed at the very second it ends');
  assert.deepEqual(await trial.trialFromCookie(cookie, SECRET), { subscriberId: ID, end }, 'an ended trial is still remembered');
  const [signed, hint] = trial.trialSetCookies(await sign(end), end);
  assert.match(signed, /^__Host-sc-prueba=v1\.[^;]+; Path=\/; HttpOnly; Secure; SameSite=Lax; Max-Age=7776000$/);
  assert.equal(hint, `sc_prueba=${end}; Path=/; Secure; SameSite=Lax; Max-Age=7776000`);
  assert.doesNotMatch(hint, /HttpOnly/);
  assert.equal(trial.trialHintEnd(`x=1; ${hint.split(';')[0]}`), end);
  for (const value of ['sc_prueba=', 'sc_prueba=abc', 'sc_prueba=-5', 'sc_prueba=1.5', '', null]) assert.equal(trial.trialHintEnd(value), null);
});

test('the Worker never trusts trial or access headers sent by a browser', async () => {
  const forged = { 'x-chespanish-access-level': 'full', 'x-chespanish-trial-expires': String(nowSeconds() + 300 * DAY), 'x-chespanish-trial-guest': '1', 'x-chespanish-owner': '1', 'x-chespanish-user-uid': 'forged', 'x-chespanish-account-id': 'forged', cookie: `sc_prueba=${nowSeconds() + DAY}` };
  const anonymous = m.session.authenticatedRequestHeaders(new Headers(forged), null);
  for (const name of Object.keys(forged).filter((key) => key !== 'cookie')) assert.equal(anonymous.get(name), null, name);
  assert.equal(m.policy.fullAccessFromHeaders(anonymous), false);
  assert.equal(trial.trialExpiresFromHeaders(anonymous), null);
  assert.equal(trial.guestTrialFromHeaders(anonymous), false);
  assert.equal(trial.paidAccessFromHeaders(anonymous), false);
  // Only the Worker marks a request as a trial, after it verified the signed cookie.
  const end = nowSeconds() + 3 * DAY;
  m.session.applyTrialHeaders(anonymous, end, true);
  assert.equal(m.policy.fullAccessFromHeaders(anonymous), true);
  assert.equal(trial.trialExpiresFromHeaders(anonymous), end);
  assert.equal(trial.guestTrialFromHeaders(anonymous), true);
  assert.equal(trial.paidAccessFromHeaders(anonymous), false, 'a trial is not paid access: buying stays open');
  const withSession = new Headers();
  m.session.applyTrialHeaders(withSession, end, false);
  assert.equal(trial.guestTrialFromHeaders(withSession), false);
  // The owner is never «on trial», whatever a header says.
  const owner = new Headers({ 'x-chespanish-owner': '1', 'x-chespanish-trial-expires': String(end) });
  assert.equal(trial.trialExpiresFromHeaders(owner), null);
  assert.equal(trial.paidAccessFromHeaders(owner), true);
  for (const value of ['', 'abc', '0', '-1', '1.5']) assert.equal(trial.trialExpiresFromHeaders(new Headers({ 'x-chespanish-trial-expires': value })), null, value);

  const worker = await readFile('worker/index.ts', 'utf8');
  assert.match(worker, /const cookieTrial=identityAware&&!fullAccessFromHeaders\(verifiedHeaders\)&&account\?\.status!=='disabled'\s*\? await activeTrialFromCookie\(routedHeaders\.get\("cookie"\),env\.AUTOESTUDIO_SHARE_SECRET\)\.catch\(\(\)=>null\)\s*: null;/);
  assert.match(worker, /if\(cookieTrial\)applyTrialHeaders\(verifiedHeaders,cookieTrial\.end,!verifiedUser\);/);
  assert.ok(worker.indexOf('const verifiedHeaders=authenticatedRequestHeaders(') < worker.indexOf('const cookieTrial='), 'browser headers are stripped before the trial is applied');
  assert.ok(worker.indexOf('if(cookieTrial)applyTrialHeaders(') < worker.indexOf('const fullAccess=fullAccessFromHeaders(verifiedHeaders);'), 'the access decision already includes the trial');
  // Only these two modules ever write the trial headers.
  const writers = [];
  for (const dir of ['app', 'worker', 'db']) for (const file of await readdir(dir, { recursive: true })) {
    if (!/\.tsx?$/.test(file)) continue;
    const source = await readFile(`${dir}/${file}`, 'utf8');
    if (/\.set\(\s*(TRIAL_HEADER|TRIAL_GUEST_HEADER|["']x-chespanish-trial)/.test(source)) writers.push(`${dir}/${file}`);
  }
  assert.deepEqual(writers, ['app/firebase-session.ts']);
});

test('the pages and routes that need the trial are resolved with the visitor identity', async () => {
  const worker = await readFile('worker/index.ts', 'utf8');
  const expression = (name) => worker.match(new RegExp(`const ${name}\\s*=\\s*([^;]+);`))[1];
  const administrative = new Function('pathname', `return ${expression('administrative')};`);
  const identityAware = new Function('pathname', 'administrative', 'premiumAudio', 'premiumBoard', 'autoestudio', 'shareApi', 'lesson', `return ${expression('identityAware')};`);
  const aware = (pathname, lesson) => Boolean(identityAware(pathname, administrative(pathname), false, false, false, false, lesson));
  for (const path of ['/prueba', '/api/prueba', '/acceso', '/pricing', '/cuenta', '/api/grammar/pdf', '/api/grammar/clase-completa']) assert.equal(aware(path), true, path);
  assert.equal(aware('/gramatica/una-clase-pro', { id: 400 }), true, 'every class page');
  assert.equal(Boolean(identityAware('/audio/grammar-classroom/400.mp3', false, true, false, false, false, undefined)), true, 'premium audio');
  // The two routes that only read the signed cookie themselves need no identity, so they never cost a Firebase call.
  for (const path of ['/api/prueba/abrir', '/api/newsletter']) assert.equal(aware(path), false, path);
  for (const file of ['app/api/prueba/abrir/route.ts', 'app/api/newsletter/route.ts']) assert.doesNotMatch(await readFile(file, 'utf8'), /FromHeaders\(/, file);
});

test('an account gets its 7 days once: started with the account, never restarted, closed when they end', async (t) => {
  const start = LAUNCH + 40 * DAY;
  t.mock.timers.enable({ apis: ['Date'], now: start * 1000 });
  const sqlite = await database();
  seedUser(sqlite, 'nueva');
  assert.equal((await resolve('nueva')).accessLevel, 'free');
  assert.equal(await m.store.accountTrial(env.DB, 'nueva'), null);

  const first = await m.store.startAccountTrial(env.DB, { userId: 'nueva', email: 'Nueva@Example.test ' });
  assert.deepEqual(first, { startsAt: start, expiresAt: start + WEEK, started: true });
  assert.deepEqual(grants(sqlite, 'nueva'), [{ source: 'free_trial', plan: 'prueba-7-dias', startsAt: start, expiresAt: start + WEEK, status: 'active' }]);
  let account = await resolve('nueva');
  assert.deepEqual([account.accessLevel, account.accessSource, account.accessExpiresAt], ['full', 'free_trial', start + WEEK]);
  let headers = await workerHeaders('nueva', { 'x-chespanish-trial-expires': '9999999999' });
  assert.equal(m.policy.fullAccessFromHeaders(headers), true);
  assert.equal(trial.trialExpiresFromHeaders(headers), start + WEEK, 'the real end, not the one the browser sent');
  assert.equal(trial.guestTrialFromHeaders(headers), false);
  assert.equal(trial.paidAccessFromHeaders(headers), false);

  // Asking again, on any day, returns the same window.
  t.mock.timers.setTime((start + 3 * DAY) * 1000);
  assert.deepEqual(await m.store.startAccountTrial(env.DB, { userId: 'nueva', email: 'nueva@example.test' }), { startsAt: start, expiresAt: start + WEEK, started: false });
  assert.equal((await resolve('nueva')).accessLevel, 'full');

  // The last second, then the end: back to the free plan, with no way to start again.
  t.mock.timers.setTime((start + WEEK - 1) * 1000);
  assert.equal((await resolve('nueva')).accessLevel, 'full');
  t.mock.timers.setTime((start + WEEK) * 1000);
  account = await resolve('nueva');
  assert.deepEqual([account.accessLevel, account.accessSource, account.accessExpiresAt], ['free', null, null]);
  headers = await workerHeaders('nueva');
  assert.equal(m.policy.fullAccessFromHeaders(headers), false);
  assert.equal(trial.trialExpiresFromHeaders(headers), null);
  t.mock.timers.setTime((start + 60 * DAY) * 1000);
  assert.deepEqual(await m.store.startAccountTrial(env.DB, { userId: 'nueva', email: 'nueva@example.test' }), { startsAt: start, expiresAt: start + WEEK, started: false });
  assert.equal((await resolve('nueva')).accessLevel, 'free');
  assert.equal(grants(sqlite, 'nueva').length, 1);
  await assert.rejects(m.store.startAccountTrial(env.DB, { userId: '', email: 'x@example.test' }), /trial_account_required/);
});

test('one trial per email: an account reuses the 7 days its email already started, even when they are over', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: (LAUNCH + 3 * DAY) * 1000 });
  const sqlite = await database();
  // Left the email on day 0, creates the account on day 3: 4 days left, not 7 more.
  seedUser(sqlite, 'lead');
  seedSubscriber(sqlite, 'lead', LAUNCH + 3600, 'b'.repeat(48));
  assert.deepEqual(await m.store.startAccountTrial(env.DB, { userId: 'lead', email: 'LEAD@example.test' }), { startsAt: LAUNCH + 3600, expiresAt: LAUNCH + 3600 + WEEK, started: true });
  assert.equal((await resolve('lead')).accessExpiresAt, LAUNCH + 3600 + WEEK);

  // Left the email on day 0, creates the account on day 12: the trial of that email is over, the account gets none.
  t.mock.timers.setTime((LAUNCH + 12 * DAY) * 1000);
  seedUser(sqlite, 'tarde');
  seedSubscriber(sqlite, 'tarde', LAUNCH + 60, 'c'.repeat(48));
  const late = await m.store.startAccountTrial(env.DB, { userId: 'tarde', email: 'tarde@example.test' });
  assert.deepEqual(late, { startsAt: LAUNCH + 60, expiresAt: LAUNCH + 60 + WEEK, started: true });
  assert.equal((await resolve('tarde')).accessLevel, 'free');
  assert.equal(trial.trialExpiresFromHeaders(await workerHeaders('tarde')), null);

  // An email from before the launch never had a window: its account starts the 7 days when it is created.
  seedUser(sqlite, 'vieja');
  seedSubscriber(sqlite, 'vieja', LAUNCH - 20 * DAY, 'd'.repeat(48));
  const now = LAUNCH + 12 * DAY;
  assert.deepEqual(await m.store.startAccountTrial(env.DB, { userId: 'vieja', email: 'vieja@example.test' }), { startsAt: now, expiresAt: now + WEEK, started: true });
  assert.equal((await resolve('vieja')).accessLevel, 'full');
});

test('a trial never hides or replaces paid access, and a hand-made trial row without an end opens nothing', async (t) => {
  const now = LAUNCH + 50 * DAY;
  t.mock.timers.enable({ apis: ['Date'], now: now * 1000 });
  const sqlite = await database();
  for (const id of ['paga', 'pase', 'manual', 'sin-fin', 'otra', 'baja', 'owner']) seedUser(sqlite, id, id === 'owner' ? { role: 'owner' } : id === 'baja' ? { status: 'disabled' } : {});
  const trialGrant = { source: 'free_trial', expiresAt: now + 5 * DAY };

  sqlite.prepare(`INSERT INTO billing_subscriptions (user_id, provider, environment, provider_subscription_id, provider_plan_id, product_code, status, created_at, updated_at)
    VALUES ('paga', 'paypal', 'live', 'I-LIVE', 'P-1', 'spanishcue-pro', 'ACTIVE', 1, 1)`).run();
  seedGrant(sqlite, 'paga', trialGrant);
  seedGrant(sqlite, 'paga', { source: 'billing', reference: 'I-LIVE', expiresAt: now + 30 * DAY });
  let account = await resolve('paga');
  assert.deepEqual([account.accessLevel, account.accessSource], ['full', 'billing']);
  let headers = await workerHeaders('paga');
  assert.equal(trial.trialExpiresFromHeaders(headers), null, 'a subscriber is never shown a trial');
  assert.equal(trial.paidAccessFromHeaders(headers), true);

  seedGrant(sqlite, 'pase', trialGrant);
  seedGrant(sqlite, 'pase', { source: 'day_pass', reference: 'txn_1', expiresAt: now + 3600 });
  account = await resolve('pase');
  assert.deepEqual([account.accessLevel, account.accessSource], ['full', 'day_pass']);
  assert.equal(trial.paidAccessFromHeaders(await workerHeaders('pase')), true);

  seedGrant(sqlite, 'manual', trialGrant);
  seedGrant(sqlite, 'manual', { productCode: 'teacher_library', source: 'manual' });
  assert.equal((await resolve('manual')).accessSource, 'manual');
  assert.equal(trial.paidAccessFromHeaders(await workerHeaders('manual')), true);

  seedGrant(sqlite, 'sin-fin', { source: 'free_trial', expiresAt: null });
  assert.equal((await resolve('sin-fin')).accessLevel, 'free', 'a trial always has an end');
  seedGrant(sqlite, 'otra', { source: 'trial', expiresAt: now + 5 * DAY });
  assert.equal((await resolve('otra')).accessLevel, 'free', 'only the free_trial source is the trial');

  seedGrant(sqlite, 'baja', trialGrant);
  assert.equal((await resolve('baja')).accessLevel, 'free', 'a disabled account stays closed');

  seedGrant(sqlite, 'owner', trialGrant);
  headers = await workerHeaders('owner');
  assert.equal(trial.trialExpiresFromHeaders(headers), null);
  assert.equal(trial.paidAccessFromHeaders(headers), true);

  // Paying during the trial: the subscription takes over at once and outlives it.
  seedUser(sqlite, 'compra');
  await m.store.startAccountTrial(env.DB, { userId: 'compra', email: 'compra@example.test' });
  assert.equal(trial.paidAccessFromHeaders(await workerHeaders('compra')), false);
  sqlite.prepare(`INSERT INTO billing_subscriptions (user_id, provider, environment, provider_subscription_id, provider_plan_id, product_code, status, created_at, updated_at)
    VALUES ('compra', 'paddle', 'live', 'sub_1', 'pri_1', 'spanishcue-pro', 'active', 1, 1)`).run();
  seedGrant(sqlite, 'compra', { source: 'billing', reference: 'sub_1', expiresAt: now + 365 * DAY });
  assert.equal(trial.paidAccessFromHeaders(await workerHeaders('compra')), true);
  t.mock.timers.setTime((now + 30 * DAY) * 1000);
  assert.deepEqual([(await resolve('compra')).accessLevel, (await resolve('compra')).accessSource], ['full', 'billing']);
});

test('every checkout and the paywall turn away paid access only, so a teacher can buy on any day of the trial', async () => {
  for (const file of ['app/api/billing/checkout/route.ts', 'app/api/billing/paddle/checkout/route.ts', 'app/api/billing/paddle/lesson-checkout/route.ts', 'app/api/billing/paddle/pack-checkout/route.ts', 'app/api/billing/founder-status/route.ts']) {
    const source = await readFile(file, 'utf8');
    assert.match(source, /paidAccessFromHeaders\(/, file);
    assert.doesNotMatch(source, /fullAccessFromHeaders\(/, file);
  }
  const paywall = await readFile('app/acceso/page.tsx', 'utf8');
  assert.match(paywall, /trialOffer\(/);
});

test('«Activar mis 7 días gratis» needs a verified session, runs once and refuses paid accounts', async (t) => {
  const start = LAUNCH + 20 * DAY;
  t.mock.timers.enable({ apis: ['Date'], now: start * 1000 });
  const sqlite = await database();
  for (const id of ['profe', 'paga']) seedUser(sqlite, id);
  seedGrant(sqlite, 'paga', { productCode: 'teacher_library', source: 'manual' });
  const post = (headers, origin = ORIGIN) => m.activate(new Request(`${ORIGIN}/api/prueba`, { method: 'POST', headers: { ...(origin ? { origin } : {}), ...Object.fromEntries(headers ?? []) } }));

  assert.equal((await post(null, 'https://evil.test')).status, 403);
  assert.equal((await post(null, null)).status, 403);
  // What a browser without a session reaches the route with: the Worker removed every identity header.
  const anonymous = await post(m.session.authenticatedRequestHeaders(new Headers({ 'x-chespanish-account-id': 'profe', 'x-chespanish-user-email': 'profe@example.test' }), null));
  assert.equal(anonymous.status, 401);
  assert.equal((await anonymous.json()).code, 'account_required');
  assert.equal(grants(sqlite, 'profe').length, 0);

  const paid = await post(await workerHeaders('paga'));
  assert.equal(paid.status, 409);
  assert.equal((await paid.json()).code, 'already_pro');
  assert.deepEqual(grants(sqlite, 'paga').map((row) => row.source), ['manual']);

  const first = await post(await workerHeaders('profe'));
  assert.equal(first.status, 201);
  assert.deepEqual(await first.json(), { trial: { endsAt: start + WEEK, state: 'active' }, started: true });
  assert.equal(first.headers.get('cache-control'), 'private, no-store');
  assert.deepEqual(first.headers.getSetCookie(), [`sc_prueba=${start + WEEK}; Path=/; Secure; SameSite=Lax; Max-Age=7776000`]);
  assert.equal((await resolve('profe')).accessSource, 'free_trial');

  // Again during the trial (the account now reads as full access from the trial): the same window.
  t.mock.timers.setTime((start + 2 * DAY) * 1000);
  const again = await post(await workerHeaders('profe'));
  assert.equal(again.status, 200);
  assert.deepEqual(await again.json(), { trial: { endsAt: start + WEEK, state: 'active' }, started: false });
  // After the end: «ended», no new days.
  t.mock.timers.setTime((start + 9 * DAY) * 1000);
  const after = await post(await workerHeaders('profe'));
  assert.equal(after.status, 200);
  assert.deepEqual(await after.json(), { trial: { endsAt: start + WEEK, state: 'ended' }, started: false });
  assert.equal((await resolve('profe')).accessLevel, 'free');
  assert.equal(grants(sqlite, 'profe').length, 1);

  env.DB = { prepare() { throw new Error('d1 down'); } };
  assert.equal((await post(await m.session.authenticatedRequestHeaders(new Headers(), { uid: 'uid-profe', email: 'profe@example.test', emailVerified: true, displayName: null }, { userId: 'profe', email: 'profe@example.test', displayName: null, role: 'teacher', status: 'active', accessLevel: 'free', accessSource: null, accessExpiresAt: null }))).status, 503);
});

test('the link of the mails opens the trial of its email in any browser, and only that', async (t) => {
  const now = LAUNCH + 2 * DAY;
  t.mock.timers.enable({ apis: ['Date'], now: now * 1000 });
  const end = LAUNCH + WEEK;
  const token = await sign(end);
  const follow = (query, cookie) => m.open(new Request(`${ORIGIN}/api/prueba/abrir?${query}`, { headers: cookie ? { cookie } : {} }));
  const klass = '/gramatica/ser-identidad-y-origen';

  const plain = await follow(`c=${token}`);
  assert.equal(plain.status, 302);
  assert.equal(plain.headers.get('location'), '/prueba?estado=abierta');
  assert.equal(plain.headers.get('cache-control'), 'private, no-store');
  assert.equal(plain.headers.get('referrer-policy'), 'no-referrer');
  assert.deepEqual(plain.headers.getSetCookie(), trial.trialSetCookies(token, end));

  // One click in a mail of the series: straight to its class, with the campaign.
  const direct = await follow(`c=${token}&returnTo=${encodeURIComponent(klass)}&utm_source=email&utm_medium=email&utm_campaign=serie3_d2`);
  assert.equal(direct.headers.get('location'), `${klass}?utm_source=email&utm_medium=email&utm_campaign=serie3_d2`);
  assert.equal(direct.headers.getSetCookie().length, 2);
  assert.doesNotMatch(direct.headers.get('location'), /c=|v1\./, 'the token never stays in the address');

  // Never an open redirect, an API route or a loop.
  for (const target of ['https://evil.test/x', '//evil.test/x', '/\\evil.test', 'javascript:alert(1)', '/api/billing/checkout', '/prueba?estado=abierta', '/', `/${'a'.repeat(400)}`]) {
    const response = await follow(`c=${token}&returnTo=${encodeURIComponent(target)}`);
    const location = response.headers.get('location');
    assert.equal(new URL(location, ORIGIN).origin, ORIGIN, target);
    assert.equal(new URL(location, ORIGIN).pathname, '/prueba', target);
    assert.equal(new URL(location, ORIGIN).searchParams.get('returnTo'), null, target);
  }
  // Campaign values are copied only when they look like one.
  assert.equal((await follow(`c=${token}&utm_campaign=${encodeURIComponent('<script>')}&utm_source=email&utm_term=x&next=/cuenta`)).headers.get('location'), '/prueba?estado=abierta&utm_source=email');

  // A forged, altered or foreign token opens nothing and stores nothing.
  for (const bad of [token.replace(`.${end}.`, `.${end + DAY}.`), await sign(end, ID, OTHER_SECRET), 'x', '']) {
    const response = await follow(`c=${bad}&returnTo=${encodeURIComponent(klass)}`);
    assert.equal(response.status, 302);
    assert.equal(response.headers.get('location'), `/prueba?estado=enlace&returnTo=${encodeURIComponent(klass)}`);
    assert.deepEqual(response.headers.getSetCookie(), []);
  }
  assert.equal((await follow('')).headers.get('location'), '/prueba?estado=enlace');

  // An authentic link whose 7 days are over: «tu prueba terminó», remembered so the walls stop offering it.
  t.mock.timers.setTime((end + 60) * 1000);
  const ended = await follow(`c=${token}&returnTo=${encodeURIComponent(klass)}`);
  assert.equal(ended.headers.get('location'), `/prueba?estado=terminada&returnTo=${encodeURIComponent(klass)}`);
  assert.deepEqual(ended.headers.getSetCookie(), trial.trialSetCookies(token, end));
  assert.equal(await trial.activeTrialFromCookie(ended.headers.getSetCookie()[0].split(';')[0], SECRET), null);
});

test('following a link never costs a browser the days it already has', async (t) => {
  const now = LAUNCH + 2 * DAY;
  t.mock.timers.enable({ apis: ['Date'], now: now * 1000 });
  const follow = (token, cookie) => m.open(new Request(`${ORIGIN}/api/prueba/abrir?c=${token}&returnTo=%2Fultima-llamada`, { headers: cookie ? { cookie } : {} }));
  const running = LAUNCH + WEEK, longer = LAUNCH + WEEK + 3 * DAY, over = now - DAY;
  const other = 'b'.repeat(48);

  // An old link (ended) on a browser with a running trial: the running one stays and the class opens.
  let response = await follow(await sign(over, other), await trialCookie(running));
  assert.equal(response.headers.get('location'), '/ultima-llamada');
  assert.deepEqual(response.headers.getSetCookie(), []);
  // A link that ends sooner than what the browser carries changes nothing.
  response = await follow(await sign(running, other), await trialCookie(longer));
  assert.equal(response.headers.get('location'), '/ultima-llamada');
  assert.deepEqual(response.headers.getSetCookie(), []);
  // A link that ends later replaces it.
  response = await follow(await sign(longer, other), await trialCookie(running));
  assert.deepEqual(response.headers.getSetCookie(), trial.trialSetCookies(await sign(longer, other), longer));
  // A forged link on a browser with a running trial: nothing changes, the trial goes on.
  response = await follow('v1.forged', await trialCookie(running));
  assert.equal(response.headers.get('location'), '/ultima-llamada');
  assert.deepEqual(response.headers.getSetCookie(), []);
  // An ended link on a browser that remembers an ended trial keeps what it has.
  response = await follow(await sign(over, other), await trialCookie(over - DAY));
  assert.equal(new URL(response.headers.get('location'), ORIGIN).searchParams.get('estado'), 'terminada');
  assert.deepEqual(response.headers.getSetCookie(), []);
  // A forged cookie gives the browser nothing to keep.
  response = await follow(await sign(over, other), `${trial.TRIAL_COOKIE}=v1.${ID}.${longer}.${'0'.repeat(64)}`);
  assert.equal(new URL(response.headers.get('location'), ORIGIN).searchParams.get('estado'), 'terminada');
});

test('private files open for a running trial and stay closed without one', async (t) => {
  const now = LAUNCH + 30 * DAY;
  t.mock.timers.enable({ apis: ['Date'], now: now * 1000 });
  const sqlite = await database();
  for (const id of ['gratis', 'prueba', 'vencida', 'pro']) seedUser(sqlite, id);
  seedUser(sqlite, 'baja', { status: 'disabled' });
  seedGrant(sqlite, 'prueba', { source: 'free_trial', expiresAt: now + 2 * DAY });
  seedGrant(sqlite, 'vencida', { source: 'free_trial', expiresAt: now - 60 });
  seedGrant(sqlite, 'baja', { source: 'free_trial', expiresAt: now + 2 * DAY });
  seedGrant(sqlite, 'pro', { productCode: 'teacher_library', source: 'manual' });
  firebaseKnows();
  const files = ['/assets/clase-pro.js', '/audio/grammar-classroom/231.mp3', '/audio/frecuencia-abierta/tono-sincera.mp3'];
  const reads = async (request) => { const results = []; for (const path of files) results.push(await m.media.mayReadPrivateMedia(request, env, path)); return results; };
  const open = [true, true, true], closed = [false, false, false];
  const running = await trialCookie(now + DAY), over = await trialCookie(now - 1);

  // No trial: closed for a visitor, for a free account and for an account whose trial ended.
  assert.deepEqual(await reads(visitor()), closed);
  assert.equal(await m.media.hasFullLibraryAccess(visitor(), env), false);
  assert.deepEqual(await reads(visitor(sessionCookie('gratis'))), closed);
  assert.deepEqual(await reads(visitor(sessionCookie('vencida'))), closed);
  // Nothing a browser can make up opens them.
  for (const cookie of [over, `${trial.TRIAL_HINT_COOKIE}=${now + 300 * DAY}`, await trialCookie(now + DAY, ID, OTHER_SECRET), `${trial.TRIAL_COOKIE}=v1.${ID}.${now + DAY}.${'0'.repeat(64)}`, (await trialCookie(now + DAY)).replace(`.${now + DAY}.`, `.${now + 30 * DAY}.`)]) {
    assert.deepEqual(await reads(visitor(cookie)), closed, cookie.slice(0, 60));
    assert.deepEqual(await reads(visitor(sessionCookie('gratis'), cookie)), closed, cookie.slice(0, 60));
  }

  // The trial of an email, with or without a session, and the trial of an account.
  assert.deepEqual(await reads(visitor(running)), open);
  assert.equal(await m.media.hasFullLibraryAccess(visitor(running), env), true);
  assert.deepEqual(await reads(visitor(sessionCookie('gratis'), running)), open);
  assert.deepEqual(await reads(visitor(sessionCookie('vencida'), running)), open);
  assert.deepEqual(await reads(visitor(sessionCookie('prueba'))), open);
  assert.deepEqual(await reads(visitor(sessionCookie('pro'))), open);
  // A session Firebase no longer accepts falls back to what the browser carries.
  globalThis.fetch = async () => new Response('{}', { status: 400 });
  assert.deepEqual(await reads(visitor(sessionCookie('gratis'), running)), open);
  assert.deepEqual(await reads(visitor(sessionCookie('gratis'))), closed);
  firebaseKnows();
  // A disabled account stays closed, whatever it carries.
  assert.deepEqual(await reads(visitor(sessionCookie('baja'))), closed);
  assert.deepEqual(await reads(visitor(sessionCookie('baja'), running)), closed);

  // The same files a second after the end.
  t.mock.timers.setTime((now + DAY) * 1000);
  assert.deepEqual(await reads(visitor(running)), closed);
  t.mock.timers.setTime((now + 2 * DAY) * 1000);
  assert.deepEqual(await reads(visitor(sessionCookie('prueba'))), closed);

  // Without the signing secret no cookie is trusted.
  t.mock.timers.setTime(now * 1000);
  assert.deepEqual(await Promise.all(files.map((path) => m.media.mayReadPrivateMedia(visitor(running), { ...env, AUTOESTUDIO_SHARE_SECRET: undefined }, path))), closed);
  assert.match(await readFile('scripts/protect-client-assets.mjs', 'utf8'), /mayReadPrivateMedia\(request,env,path\)/);
});

test('an email opens its trial in the browser once: a second email there waits for its own mail', async () => {
  const subscriber = { id: ID, createdAt: iso(LAUNCH + 3600) };
  const end = LAUNCH + 3600 + WEEK;
  const day2 = LAUNCH + 2 * DAY, day9 = LAUNCH + 9 * DAY;
  const signup = (who, carried, now) => m.newsletter.signupTrial(env, who, carried, now);

  // A new email on a browser with no trial: open now, with both cookies.
  const fresh = await signup(subscriber, null, day2);
  assert.deepEqual(fresh.answer, { endsAt: end, state: 'active' });
  assert.deepEqual(fresh.cookies, trial.trialSetCookies(await sign(end), end));
  // The same email again, on any device, opens the same window: the days never restart.
  assert.deepEqual((await signup(subscriber, null, LAUNCH + 6 * DAY)).answer, { endsAt: end, state: 'active' });
  // A browser that already has a running trial keeps it, whatever email is typed.
  assert.deepEqual(await signup({ id: 'b'.repeat(48), createdAt: iso(day2) }, { end: end - 5 }, day2), { answer: { endsAt: end - 5, state: 'active' }, cookies: [] });
  // A browser whose trial ended, with a brand-new email: no instant second trial here. Its days open from the mail.
  assert.deepEqual(await signup({ id: 'b'.repeat(48), createdAt: iso(day9) }, { end: end - 5 }, day9), { answer: { endsAt: day9 + WEEK, state: 'mail' }, cookies: [] });
  // The same email after its 7 days, with or without a remembered trial.
  assert.deepEqual(await signup(subscriber, { end }, day9), { answer: { endsAt: end, state: 'ended' }, cookies: [] });
  assert.deepEqual(await signup(subscriber, null, day9), { answer: { endsAt: end, state: 'ended' }, cookies: [] });
  // An email from before the launch: no window of its own (the free account starts its trial).
  assert.deepEqual(await signup({ id: ID, createdAt: iso(LAUNCH - DAY) }, null, day2), { answer: null, cookies: [] });
  assert.deepEqual(await signup({ id: ID }, null, day2), { answer: null, cookies: [] });
  // Without the signing secret nothing opens.
  assert.deepEqual(await m.newsletter.signupTrial({ ...env, AUTOESTUDIO_SHARE_SECRET: 'short' }, subscriber, null, day2), { answer: { endsAt: end, state: 'ended' }, cookies: [] });

  const route = await readFile('app/api/newsletter/route.ts', 'utf8');
  assert.match(route, /const signed = await trialFromCookie\(cookies, environment\.AUTOESTUDIO_SHARE_SECRET\)\.catch\(\(\) => null\);/);
  // The readable cookie can only hold a second instant trial back (an ended one), never stand for a running one.
  assert.match(route, /const carried = signed \?\? \(hinted && hinted <= Math\.floor\(Date\.now\(\) \/ 1000\) \? \{ end: hinted \} : null\);/);
});

test('the list from before the trial gets one fixed window, the same for every email, and accounts keep their own 7 days', async (t) => {
  const START = trial.LIST_TRIAL_START_SECONDS, END = trial.LIST_TRIAL_END_SECONDS;
  // Thursday 7 to Thursday 14 January 2027, for the emails that were never offered the trial.
  assert.equal(iso(START), '2027-01-07T05:00:00.000Z');
  assert.equal(iso(END), '2027-01-14T20:59:59.000Z');
  // «hasta el jueves 14 de enero» wherever the teacher reads it, from the Americas to Moscow, and in the mails (UTC).
  for (const zone of ['America/Los_Angeles', 'America/Mexico_City', 'America/Argentina/Buenos_Aires', 'UTC', 'Europe/Madrid', 'Europe/Athens', 'Europe/Moscow']) {
    assert.equal(trial.trialEndLabel(END, 'es', zone), 'jueves, 14 de enero', zone);
  }
  assert.equal(m.newsletter.trialUntil(END), 'el jueves 14 de enero');
  const old = LAUNCH - 30 * DAY, mid = START + 3 * DAY;
  assert.equal(trial.listTrialEndFor(old, START - 1), null, 'not before the window');
  assert.equal(trial.listTrialEndFor(old, START), END);
  assert.equal(trial.listTrialEndFor(LAUNCH - 1, END - 1), END);
  assert.equal(trial.listTrialEndFor(old, END), null, 'not after it');
  assert.equal(trial.listTrialEndFor(LAUNCH, mid), null, 'an email that came with the trial live has its own 7 days only');
  for (const value of [NaN, Infinity, undefined]) assert.equal(trial.listTrialEndFor(value, mid), null);
  // The 7 of the offer is never exceeded on screen, even in the hours before the first full day.
  assert.ok(END - START > WEEK);
  assert.equal(trial.trialDaysLeft(END, START), 7);
  assert.equal(trial.trialDaysLeft(END, END - 2 * DAY - 60), 3);

  const veteran = { id: ID, createdAt: iso(old) };
  const signup = (who, carried, now) => m.newsletter.signupTrial(env, who, carried, now);
  // Before the window an old email has nothing of its own (the free account starts its trial), exactly as before.
  assert.deepEqual(await signup(veteran, null, START - 1), { answer: null, cookies: [] });
  assert.equal(await m.newsletter.subscriberTrial(env, veteran, START - 1), null);
  // During it the same email opens everything until the end of the window, on any day and on any device.
  const opened = await signup(veteran, null, mid);
  assert.deepEqual(opened.answer, { endsAt: END, state: 'active', list: true });
  assert.deepEqual(opened.cookies, trial.trialSetCookies(await sign(END), END));
  assert.deepEqual((await signup(veteran, null, END - 60)).answer, { endsAt: END, state: 'active', list: true });
  assert.deepEqual(await m.newsletter.subscriberTrial(env, veteran, mid), { end: END, token: await sign(END), list: true });
  // Its token is an ordinary trial token: the Worker opens with it until the end and not one second later.
  assert.deepEqual(await trial.activeTrialFromCookie(`${trial.TRIAL_COOKIE}=${await sign(END)}`, SECRET, END - 1), { subscriberId: ID, end: END });
  assert.equal(await trial.activeTrialFromCookie(`${trial.TRIAL_COOKIE}=${await sign(END)}`, SECRET, END), null);
  // A browser whose earlier trial ended gets it at once all the same: every old email has the same end, so nothing
  // can be chained with it, and no mail carries a personal link to it.
  assert.deepEqual((await signup(veteran, { end: START - DAY }, mid)).answer, { endsAt: END, state: 'active', list: true });
  // A browser with a running trial keeps the one it has.
  assert.deepEqual(await signup(veteran, { end: mid + DAY }, mid), { answer: { endsAt: mid + DAY, state: 'active' }, cookies: [] });
  // After the window: nothing of its own again, or «terminó» where the browser remembers it.
  assert.deepEqual(await signup(veteran, null, END), { answer: null, cookies: [] });
  assert.deepEqual(await signup(veteran, { end: END }, END + DAY), { answer: { endsAt: END, state: 'ended' }, cookies: [] });
  // An email that came with the trial live: only its own 7 days, never the window of the old list.
  assert.deepEqual(await signup({ id: ID, createdAt: iso(LAUNCH + DAY) }, null, mid), { answer: { endsAt: LAUNCH + DAY + WEEK, state: 'ended' }, cookies: [] });
  assert.deepEqual((await signup({ id: ID, createdAt: iso(mid - DAY) }, null, mid)).answer, { endsAt: mid - DAY + WEEK, state: 'active' });
  // Without the signing secret nothing opens.
  assert.deepEqual(await m.newsletter.signupTrial({ ...env, AUTOESTUDIO_SHARE_SECRET: 'short' }, veteran, null, mid), { answer: null, cookies: [] });

  // Accounts are untouched: an old email that creates its account during the window, or after it, gets its own 7
  // days from that moment, and the window never counts as a trial the account already had.
  t.mock.timers.enable({ apis: ['Date'], now: mid * 1000 });
  const sqlite = await database();
  seedUser(sqlite, 'durante');
  seedSubscriber(sqlite, 'durante', old, 'b'.repeat(48));
  assert.deepEqual(await m.store.startAccountTrial(env.DB, { userId: 'durante', email: 'durante@example.test' }), { startsAt: mid, expiresAt: mid + WEEK, started: true });
  t.mock.timers.setTime((END + 20 * DAY) * 1000);
  seedUser(sqlite, 'despues');
  seedSubscriber(sqlite, 'despues', old, 'c'.repeat(48));
  assert.deepEqual(await m.store.startAccountTrial(env.DB, { userId: 'despues', email: 'despues@example.test' }), { startsAt: END + 20 * DAY, expiresAt: END + 20 * DAY + WEEK, started: true });
  assert.equal((await resolve('despues')).accessLevel, 'full');

  // What the teacher reads: the days really left, the way to another device without a personal mail, and on /prueba
  // (the link of the announcement) until when that same email opens everything.
  const opened_ = await readFile('app/prueba/TrialOpened.tsx', 'utf8');
  assert.match(opened_, /const left = useTrialDaysLeft\(trial\.endsAt\);/);
  assert.match(opened_, /clases abiertas \$\{span\}/);
  assert.match(opened_, /\? \(es \? "Ya están abiertas en este navegador; en otro dispositivo, deja este mismo email y se abren ahí también\. "/);
  assert.doesNotMatch(await readFile('app/descargas/DownloadSignup.tsx', 'utf8'), /clases abiertas \$\{TRIAL_DAYS\} días/);
  const page = await readFile('app/prueba/page.tsx', 'utf8');
  assert.match(page, /const listForm = Boolean\(params\.lista\) && listTrialRunning\(\) && \(state === "signup" \|\| state === "ended"\);/);
  assert.match(page, /const listUntil = listForm \? trialEndLabel\(LIST_TRIAL_END_SECONDS, locale, "Europe\/Madrid"\) : "";/);
  // A browser or an account that already used a trial still gets the form there: the window is for the email.
  assert.match(page, /\{state === "ended" && endsAt && !listForm && <TrialOpened/);
  assert.match(page, /\{\(state === "signup" \|\| listForm\) && <>/);
  // The bar never counts more than the 7 days of the offer.
  assert.match(await readFile('app/prueba/TrialBar.tsx', 'utf8'), /const days = left \? Math\.min\(TRIAL_DAYS, Math\.ceil\(left\.seconds \/ 86400\)\) : null;/);
  assert.equal(trial.listTrialRunning(START - 1), false);
  assert.equal(trial.listTrialRunning(START), true);
  assert.equal(trial.listTrialRunning(END - 1), true);
  assert.equal(trial.listTrialRunning(END), false);
  assert.match(page, /<TrialSignup returnTo=\{returnTo\} locale=\{locale\} listUntil=\{listUntil\} \/>/);
  // The form says it, and stops saying it once the email is in; its button promises no 7 days that may not be left.
  const form = await readFile('app/prueba/TrialSignup.tsx', 'utf8');
  assert.match(form, /\{listUntil && <p className="trial-form-note" data-trial-list>\{es \? `¿Ya recibías nuestros emails\? Deja ese mismo email y tienes todo abierto hasta el \$\{listUntil\}\.`/);
  assert.match(form, /listUntil \? \(es \? "Abrir todas las clases gratis" : "Open every lesson for free"\)/);
  // /prueba with the trial running: the window of the list is named as such, and a signed-in teacher reads nothing about a mail.
  assert.match(page, /trial=\{\{ endsAt, state: "active", list: endsAt === LIST_TRIAL_END_SECONDS \}\} signedIn=\{offer\.state === "active" && !offer\.guest\}/);
  assert.match(opened_, /const where = signedIn \? "" : trial\.list/);
});

test('a PDF mail names the 7 days only for a trial that starts with it', async (t) => {
  const START = trial.LIST_TRIAL_START_SECONDS, END = trial.LIST_TRIAL_END_SECONDS;
  const download = m.newsletter.requestedDownload('cuaderno-de-ejercicios-ele');
  assert.ok(download);
  const mail = (running) => m.newsletter.downloadEmail(ORIGIN, 'f'.repeat(48), download, running);
  const both = (sent) => [sent.text, sent.html];
  // A new email: its 7 days start today.
  t.mock.timers.enable({ apis: ['Date'], now: (LAUNCH + DAY) * 1000 });
  for (const body of both(mail({ end: LAUNCH + DAY + WEEK, token: await sign(LAUNCH + DAY + WEEK) }))) {
    assert.match(body, /Además, desde hoy tienes/);
    assert.match(body, /7 días de SpanishCue PRO gratis, sin tarjeta/);
    assert.match(body, /Abrir mis 7 días gratis/);
  }
  // The same email asks for another PDF on day 5: its trial is named without «desde hoy» and without a 7 it no longer has.
  for (const body of both(mail({ end: LAUNCH + 3 * DAY, token: await sign(LAUNCH + 3 * DAY) }))) {
    assert.match(body, /Además, tienes/);
    assert.match(body, /SpanishCue PRO gratis, sin tarjeta/);
    assert.match(body, /Abrir todas las clases/);
    assert.match(body, /abiertas hasta el viernes 25 de diciembre/);
    assert.doesNotMatch(body, /desde hoy|7 días/);
  }
  // An email from before the trial, during the window of its list: the same wording, with the end of the window.
  t.mock.timers.setTime((START + 4 * DAY) * 1000);
  const list = mail({ end: END, token: await sign(END), list: true });
  for (const body of both(list)) {
    assert.match(body, /Además, tienes/);
    assert.match(body, /abiertas hasta el jueves 14 de enero/);
    assert.doesNotMatch(body, /desde hoy|7 días/);
  }
  assert.ok(list.html.includes(`${ORIGIN}/api/prueba/abrir?c=${await sign(END)}&amp;utm_source=email`));
  // Without a running trial the mail keeps the gift class and the pass, as before.
  for (const body of both(mail(null))) assert.match(body, /clase de regalo/);
});

test('the series of mails gets a personal link while the trial runs and a harmless one otherwise', async () => {
  const end = LAUNCH + WEEK;
  const running = await m.newsletter.subscriberTrial(env, { id: ID, createdAt: iso(LAUNCH) }, LAUNCH + DAY);
  assert.deepEqual(running, { end, token: await sign(end) });
  assert.equal(await m.newsletter.subscriberTrial(env, { id: ID, createdAt: iso(LAUNCH) }, end), null);
  assert.equal(await m.newsletter.subscriberTrial(env, { id: ID, createdAt: iso(LAUNCH - 1) }, LAUNCH + DAY), null);
  assert.deepEqual(m.newsletter.seriesPayload(ORIGIN, 'newsletter', running), { source: 'newsletter', trial_link: `${ORIGIN}/api/prueba/abrir?c=${running.token}`, trial_until: 'el martes 29 de diciembre' });
  assert.deepEqual(m.newsletter.seriesPayload(ORIGIN, 'account', null), { source: 'account', trial_link: `${ORIGIN}/prueba?ref=mail`, trial_until: 'el final de tus 7 días' });
  assert.equal(m.newsletter.NURTURE_EVENT, 'spanishcue.newsletter.subscribed.v3');
});

test('with an email only the classes open on screen; the PDF of a topic asks for the free account', async (t) => {
  const now = LAUNCH + 30 * DAY;
  t.mock.timers.enable({ apis: ['Date'], now: now * 1000 });
  const sqlite = await database();
  seedUser(sqlite, 'prueba');
  seedGrant(sqlite, 'prueba', { source: 'free_trial', expiresAt: now + 2 * DAY });
  const get = (headers) => m.pdf(new Request(`${ORIGIN}/api/grammar/pdf?id=231`, { headers }));

  const anonymous = await get(m.session.authenticatedRequestHeaders(new Headers({ 'x-chespanish-access-level': 'full' }), null));
  assert.equal(anonymous.status, 403);
  assert.equal((await anonymous.json()).error, 'pro_required');

  const guestHeaders = m.session.authenticatedRequestHeaders(new Headers(), null);
  m.session.applyTrialHeaders(guestHeaders, now + DAY, true);
  const guest = await get(guestHeaders);
  assert.equal(guest.status, 401);
  assert.deepEqual(await guest.json(), { error: 'account_required' });
  assert.equal(guest.headers.get('cache-control'), 'private, no-store');

  const account = await get(await workerHeaders('prueba'));
  assert.equal(account.status, 200);
  assert.match((await account.json()).stamp, /^Descargado por prueba@example\.test · /);

  const button = await readFile('app/grammar-classroom/live/PdfButton.tsx', 'utf8');
  assert.match(button, /account_required/);
});

test('signing out drops a trial bar that belonged to the account and keeps the one of an email', async (t) => {
  const now = LAUNCH + 2 * DAY;
  t.mock.timers.enable({ apis: ['Date'], now: now * 1000 });
  const end = LAUNCH + WEEK;
  const leave = (cookie, origin = ORIGIN) => m.signOut(new Request(`${ORIGIN}/api/auth/session`, { method: 'DELETE', headers: { origin, ...(cookie ? { cookie } : {}) } }));
  const sessionCleared = '__session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0';

  assert.equal((await leave(null, 'https://evil.test')).status, 403);
  assert.deepEqual((await leave(null)).headers.getSetCookie(), [sessionCleared]);
  // The account's trial: the readable end goes with the session.
  assert.deepEqual((await leave(`__session=x; sc_prueba=${end}`)).headers.getSetCookie(), [sessionCleared, trial.TRIAL_HINT_CLEAR]);
  // The browser also carries the trial of an email: the bar stays, with that trial's own end.
  assert.deepEqual((await leave(`__session=x; sc_prueba=${end + DAY}; ${await trialCookie(end)}`)).headers.getSetCookie(), [sessionCleared, `sc_prueba=${end}; Path=/; Secure; SameSite=Lax; Max-Age=7776000`]);
  // A forged signed cookie does not keep the bar.
  assert.deepEqual((await leave(`sc_prueba=${end}; ${trial.TRIAL_COOKIE}=v1.${ID}.${end}.${'0'.repeat(64)}`)).headers.getSetCookie(), [sessionCleared, trial.TRIAL_HINT_CLEAR]);
  // An ended trial stays remembered, so the walls keep saying it ended.
  assert.deepEqual((await leave(`sc_prueba=${now - DAY}`)).headers.getSetCookie(), [sessionCleared]);
});

test('each visitor is offered the trial only when it can still be taken', async (t) => {
  const now = LAUNCH + 30 * DAY;
  t.mock.timers.enable({ apis: ['Date'], now: now * 1000 });
  const sqlite = await database();
  for (const id of ['nueva', 'corre', 'usada', 'paga']) seedUser(sqlite, id);
  seedGrant(sqlite, 'corre', { source: 'free_trial', expiresAt: now + 2 * DAY });
  seedGrant(sqlite, 'usada', { source: 'free_trial', expiresAt: now - DAY });
  seedGrant(sqlite, 'paga', { productCode: 'teacher_library', source: 'manual' });
  const offer = async (headers) => m.state.trialOffer(headers);

  assert.deepEqual(await offer(m.session.authenticatedRequestHeaders(new Headers(), null)), { state: 'signup' });
  assert.deepEqual(await offer(await workerHeaders('nueva')), { state: 'start' });
  assert.deepEqual(await offer(await workerHeaders('corre')), { state: 'active', endsAt: now + 2 * DAY, guest: false, daysLeft: 2 });
  assert.deepEqual(await offer(await workerHeaders('usada')), { state: 'ended', endsAt: now - DAY });
  assert.deepEqual(await offer(await workerHeaders('paga')), { state: 'paid' });
  // A browser without a session: its own signed cookie, running (as the Worker marks it) or ended.
  const guest = m.session.authenticatedRequestHeaders(new Headers(), null);
  m.session.applyTrialHeaders(guest, now + DAY, true);
  assert.deepEqual(await offer(guest), { state: 'active', endsAt: now + DAY, guest: true, daysLeft: 1 });
  assert.deepEqual(await offer(m.session.authenticatedRequestHeaders(new Headers({ cookie: await trialCookie(now - 60) }), null)), { state: 'ended', endsAt: now - 60 });
  assert.deepEqual(await offer(m.session.authenticatedRequestHeaders(new Headers({ cookie: `${trial.TRIAL_COOKIE}=v1.${ID}.${now - 60}.${'0'.repeat(64)}; sc_prueba=${now - 60}` }), null)), { state: 'signup' }, 'a forged cookie is not a used trial');
  // A failed read offers the step that answers with the truth, never a class.
  env.DB = { prepare() { throw new Error('d1 down'); } };
  assert.deepEqual(await offer(await m.session.authenticatedRequestHeaders(new Headers(), { uid: 'uid-usada', email: 'usada@example.test', emailVerified: true, displayName: null }, { userId: 'usada', email: 'usada@example.test', displayName: null, role: 'teacher', status: 'active', accessLevel: 'free', accessSource: null, accessExpiresAt: null })), { state: 'start' });
  assert.equal(m.state.trialHref('/'), '/prueba');
  assert.equal(m.state.trialHref('/gramatica/por-y-para?x=1'), '/prueba?returnTo=%2Fgramatica%2Fpor-y-para%3Fx%3D1');
});

test('pages kept at the edge switch to the trial bar before paint, from the readable cookie alone', () => {
  const page = (cookie, bodyClasses = ['has-free-bar']) => {
    const set = (initial) => { const items = new Set(initial); return { add: (c) => items.add(c), remove: (c) => items.delete(c), contains: (c) => items.has(c), items }; };
    const document = { cookie, documentElement: { classList: set([]) }, body: { classList: set(bodyClasses) } };
    new Function('document', trial.TRIAL_BOOT)(document);
    return { html: [...document.documentElement.classList.items], body: [...document.body.classList.items] };
  };
  const future = nowSeconds() + 3 * DAY, past = nowSeconds() - 60;
  assert.deepEqual(page(`a=1; sc_prueba=${future}; b=2`), { html: ['sc-trial'], body: ['has-trial-bar'] });
  assert.deepEqual(page(`sc_prueba=${future}`, []), { html: ['sc-trial'], body: [] }, 'pages without the bar slot get no bar offset');
  assert.deepEqual(page(`sc_prueba=${past}`), { html: ['sc-trial-ended'], body: ['has-free-bar'] });
  for (const cookie of ['', 'sc_prueba=', 'sc_prueba=abc', `xsc_prueba=${future}`, `sc_prueba=${future}9`, `sc_prueba=${String(future).slice(0, 9)}`]) assert.deepEqual(page(cookie), { html: [], body: ['has-free-bar'] }, cookie);
  assert.doesNotThrow(() => new Function('document', trial.TRIAL_BOOT)({ get cookie() { throw new Error('blocked'); } }));
});

test('the trial is wired where visitors meet it, and a teacher\'s student never sees it', async () => {
  const read = (file) => readFile(file, 'utf8');
  const layout = await read('app/layout.tsx');
  assert.match(layout, /__html: TRIAL_BOOT/);
  assert.match(layout, /\{trialBar && <TrialBar end=\{trialExpires\} \/>\}/);
  assert.ok(layout.indexOf('__html: STUDENT_VIEW_BOOT') < layout.indexOf('__html: TRIAL_BOOT'), 'the student view wins: it runs first and removes the bar slot');

  const css = await read('app/marketing/marketing.css');
  for (const cls of ['.trial-bar', '.trial-cta', '.trial-ended-note', '.trial-ended-only', '.trial-offer', '.trial-opened', 'a[href^="/prueba"]']) assert.ok(css.includes(`html.sc-student ${cls}`), `students: ${cls}`);
  for (const cls of ['.mk-free-version', '.promo-sticky-bar', '.site-exit', '.ficha-pass-bar', '.trial-cta']) assert.ok(css.includes(`html.sc-trial ${cls}`), `during the trial: ${cls}`);
  assert.match(css, /html\.sc-trial-ended \.trial-cta\{display:none!important\}/);
  for (const file of ['PromoStickyBar', 'SiteExitOffer', 'FichaPassBar']) assert.match(await read(`app/marketing/${file}.tsx`), /if \(isTrialView\(\)\) return;/, file);

  // The components a public page loads are public chunks (a private chunk would break the page for visitors).
  const protect = await read('scripts/protect-client-assets.mjs');
  for (const name of ['TrialBar', 'TrialSignup', 'TrialActivate', 'TrialOpened', 'TrialLink', 'TrialHintSync']) assert.ok(protect.includes(`"app/prueba/${name}.tsx"`), name);

  // The owner's rule for the free worksheets section stands: nothing there leads to a trial, a form or a payment.
  for (const file of ['app/material-ele/fichas-gratis/page.tsx', 'app/fichas-para-profes/page.tsx']) {
    const source = await read(file).catch(() => '');
    assert.doesNotMatch(source, /\/prueba|TrialLink|TrialSignup|trial-cta/, file);
  }

  // New accounts start the trial by themselves; the session route never takes the identity from the body.
  const sessionRoute = await read('app/api/auth/session/route.ts');
  assert.match(sessionRoute, /startAccountTrial\(/);
  const activation = await read('app/api/prueba/route.ts');
  assert.match(activation, /accountIdFromHeaders\(request\.headers\)/);
  assert.doesNotMatch(activation, /request\.(json|text|formData)\(/);
  assert.match(await read('db/trial.ts'), /ON CONFLICT\(user_id, product_code, source\) DO NOTHING/);
  assert.doesNotMatch(await read('db/trial.ts'), /\bUPDATE\b|DO UPDATE/);
});
