// «Prueba gratis de 7 días, sin tarjeta» against the built Worker (scripts/test-worker.mjs): an email opens every
// class, its audio and its private files for 7 days in that browser; without a trial, with an ended one or with
// anything a browser can make up, PRO stays closed. Unit rules: tests/prueba-gratis.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { deniesPaidLesson } from './helpers/paywall.mjs';

const origin = process.env.CHESPANISH_TEST_ORIGIN;
const secret = process.env.AUTOESTUDIO_TEST_SHARE_SECRET;
const enabled = Boolean(origin && secret);
const CLASS = '/gramatica/duda-posibilidad-y-certeza-en-enunciados';
const CLASS_ID = 394;
const WORLD = '/el-consorcio';
const AUDIO = '/audio/grammar-classroom/144.mp3';
const DAY = 86400;
const now = () => Math.floor(Date.now() / 1000);

const signed = (end, id = 'a'.repeat(48), key = secret) => {
  const payload = `v1.${id}.${end}`;
  return `${payload}.${createHmac('sha256', key).update(`prueba-gratis:${payload}`).digest('hex')}`;
};
const trialCookie = (end, id, key) => `__Host-sc-prueba=${signed(end, id, key)}`;
const get = (path, headers = {}) => fetch(origin + path, { headers, redirect: 'manual' });
const privateChunk = async () => `/${JSON.parse(await readFile('dist/.openai/client-protection-report.json', 'utf8')).protectedFiles[0]}`;

async function closed(headers, label) {
  const page = await get(CLASS, headers);
  assert.ok(deniesPaidLesson(page), `${label}: class ${page.status}`);
  assert.ok(deniesPaidLesson(await get(WORLD, headers)), `${label}: world`);
  assert.equal((await get(AUDIO, headers)).status, 403, `${label}: audio`);
  assert.notEqual((await get(await privateChunk(), headers)).status, 200, `${label}: private chunk`);
  const sheet = await get(`/api/grammar/pdf?id=${CLASS_ID}`, headers);
  assert.equal(sheet.status, 403, `${label}: topic PDF`);
}
async function open(headers, label) {
  for (const path of [CLASS, WORLD]) {
    const page = await get(path, headers);
    assert.equal(page.status, 200, `${label}: ${path}`);
    assert.equal(page.headers.get('x-spanishcue-view'), null, `${label}: ${path} is the class, not its public block`);
    assert.match(page.headers.get('cache-control') ?? '', /private, no-store/, `${label}: ${path} is never cached`);
  }
  const audio = await get(AUDIO, headers);
  assert.equal(audio.status, 200, `${label}: audio`);
  assert.equal(audio.headers.get('content-type'), 'audio/mpeg');
  assert.equal((await get(await privateChunk(), headers)).status, 200, `${label}: private chunk`);
}

test('without a trial every PRO class, its audio, its files and its topic PDF stay closed', { skip: !enabled }, async () => {
  await closed({}, 'visitor');
});

test('nothing a browser can make up opens a trial', { skip: !enabled }, async () => {
  const end = now() + 3 * DAY;
  const authentic = signed(end);
  const cases = {
    'ended trial': { cookie: trialCookie(now() - 60) },
    'readable cookie only': { cookie: `sc_prueba=${end}` },
    'another secret': { cookie: trialCookie(end, undefined, 'x'.repeat(64)) },
    'end moved forward': { cookie: `__Host-sc-prueba=${authentic.replace(`.${end}.`, `.${end + 30 * DAY}.`)}` },
    'cut signature': { cookie: `__Host-sc-prueba=${authentic.slice(0, -2)}` },
    'another cookie name': { cookie: `sc-prueba=${authentic}; __Secure-sc-prueba=${authentic}` },
    'forged headers': { 'x-chespanish-access-level': 'full', 'x-chespanish-trial-expires': String(end), 'x-chespanish-trial-guest': '1', 'x-chespanish-owner': '1' },
  };
  for (const [label, headers] of Object.entries(cases)) await closed(headers, label);
});

test('an email opens every class for that browser, and the same email never restarts the days', { skip: !enabled }, async () => {
  const signup = () => fetch(`${origin}/api/newsletter`, { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify({ email: 'prueba-gratis@example.test', consent: true, source: '/prueba' }) });
  const first = await signup();
  assert.equal(first.status, 201);
  const answer = await first.json();
  assert.equal(answer.trial.state, 'active');
  assert.ok(Math.abs(answer.trial.endsAt - (now() + 7 * DAY)) < 120, 'seven days from now');
  const cookies = first.headers.getSetCookie();
  const proof = cookies.find((cookie) => cookie.startsWith('__Host-sc-prueba='));
  assert.match(proof, /; Path=\/; HttpOnly; Secure; SameSite=Lax; Max-Age=7776000$/);
  assert.ok(cookies.includes(`sc_prueba=${answer.trial.endsAt}; Path=/; Secure; SameSite=Lax; Max-Age=7776000`));
  const headers = { cookie: proof.split(';')[0] };
  await open(headers, 'email trial');

  // The same email again: the same end, never seven more days.
  const again = await (await signup()).json();
  assert.deepEqual(again.trial, answer.trial);

  // A private page tells the browser the end it should show (the readable cookie is display only).
  const landing = await get('/prueba', headers);
  assert.equal(landing.status, 200);
  assert.ok(landing.headers.getSetCookie().includes(`sc_prueba=${answer.trial.endsAt}; Path=/; Secure; SameSite=Lax; Max-Age=7776000`));
  assert.match(await landing.text(), /data-trial-page="active"/);
});

test('with an email only the classes open on screen: the topic PDF and the account tools ask for the account', { skip: !enabled }, async () => {
  const headers = { cookie: trialCookie(now() + 2 * DAY) };
  await open(headers, 'signed trial');
  const sheet = await get(`/api/grammar/pdf?id=${CLASS_ID}`, headers);
  assert.equal(sheet.status, 401);
  assert.deepEqual(await sheet.json(), { error: 'account_required' });
  // No session: nothing to activate, no teacher tools, no owner pages.
  const activate = await fetch(`${origin}/api/prueba`, { method: 'POST', headers: { ...headers, origin } });
  assert.equal(activate.status, 401);
  assert.notEqual((await get('/admin', headers)).status, 200);
  assert.equal((await get('/api/admin/newsletter', headers)).status, 403);
  assert.equal((await get('/api/autoestudio/passes', headers)).status, 401);
});

test('a trial never closes the way to pay', { skip: !enabled }, async () => {
  const headers = { cookie: trialCookie(now() + 2 * DAY) };
  for (const path of ['/pricing', '/acceso', '/pase']) {
    const page = await get(path, headers);
    assert.equal(page.status, 200, path);
  }
  assert.match(await (await get('/prueba')).text(), /data-trial-page="signup"/);
  assert.match(await (await get('/prueba', { cookie: trialCookie(now() - 60) })).text(), /data-trial-page="ended"/);
});

test('the link of the mails opens the class in one click on any device, and a bad link opens nothing', { skip: !enabled }, async () => {
  const end = now() + 5 * DAY;
  const link = await get(`/api/prueba/abrir?c=${signed(end, 'b'.repeat(48))}&returnTo=${encodeURIComponent(CLASS)}&utm_source=email&utm_medium=email&utm_campaign=serie3_d2`);
  assert.equal(link.status, 302);
  assert.equal(link.headers.get('location'), `${CLASS}?utm_source=email&utm_medium=email&utm_campaign=serie3_d2`);
  assert.match(link.headers.get('cache-control') ?? '', /private, no-store/);
  const cookies = link.headers.getSetCookie();
  assert.equal(cookies.length, 2);
  const page = await get(link.headers.get('location'), { cookie: cookies.map((cookie) => cookie.split(';')[0]).join('; ') });
  assert.equal(page.status, 200);
  assert.equal(page.headers.get('x-spanishcue-view'), null);

  for (const bad of [signed(end, 'b'.repeat(48), 'y'.repeat(64)), 'x']) {
    const response = await get(`/api/prueba/abrir?c=${bad}&returnTo=${encodeURIComponent(CLASS)}`);
    assert.equal(response.status, 302);
    assert.equal(new URL(response.headers.get('location'), origin).pathname, '/prueba');
    assert.deepEqual(response.headers.getSetCookie(), []);
  }
  const offsite = await get(`/api/prueba/abrir?c=${signed(end)}&returnTo=${encodeURIComponent('https://example.com/x')}`);
  assert.equal(offsite.headers.get('location'), '/prueba?estado=abierta');
});

test('homework without an account: the email gives a student a link, its panel opens only for that browser and by its mail', { skip: !enabled }, async () => {
  const signup = await fetch(`${origin}/api/newsletter`, { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify({ email: 'deberes-sin-cuenta@example.test', consent: true, source: '/mis-alumnos' }) });
  const trial = signup.headers.getSetCookie().find((cookie) => cookie.startsWith('__Host-sc-prueba=')).split(';')[0];
  const begin = (cookie, body = { level: 'a2', alias: 'Ana' }) => fetch(`${origin}/api/autoestudio/passes`, { method: 'POST', headers: { origin, 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: JSON.stringify(body) });
  const made = await begin(trial);
  assert.equal(made.status, 201);
  const { link } = await made.json();
  const panel = made.headers.getSetCookie().find((cookie) => cookie.startsWith('__Host-sc-panel=')).split(';')[0];
  // Refused before its body is read. `wrangler dev`'s local proxy then answers 503 («Your worker restarted mid-request»)
  // to the next POST on that connection, so this is the last POST here; a GET is retried by the proxy itself.
  assert.equal((await begin('')).status, 401);

  // The student: straight to the level, with a PRO week open.
  const opened = await get(new URL(link).pathname);
  assert.equal(new URL(opened.headers.get('location'), origin).pathname, '/autoestudio/a2');
  const student = opened.headers.getSetCookie().map((cookie) => cookie.split(';')[0]).join('; ');
  assert.equal((await get('/autoestudio/a2/semana-3', { cookie: student })).status, 200);
  assert.equal((await get('/autoestudio/a2/semana-3')).status, 302, 'without the link the week stays PRO');

  // The teacher: this browser's panel. The same email elsewhere, or a header the browser made up, sees nothing.
  const passes = (headers) => get('/api/autoestudio/passes', headers);
  const listing = await (await passes({ cookie: `${trial}; ${panel}` })).json();
  assert.deepEqual(listing.learners.map((learner) => learner.alias), ['Ana']);
  assert.equal((await passes({ cookie: trial })).status, 401);
  assert.equal((await passes({ 'x-chespanish-guest-teacher': `prueba:${'a'.repeat(48)}:${'b'.repeat(32)}` })).status, 401);

  // The page in each state, never indexed.
  const page = await get('/mis-alumnos', { cookie: `${trial}; ${panel}` });
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /data-my-students="panel"/);
  assert.match(html, /noindex/);
  assert.match(await (await get('/mis-alumnos')).text(), /data-my-students="signup"/);

  // The link of the mail opens the panel in another browser, also when the trial is over; a forged one does not.
  const mailed = await get(`/api/prueba/abrir?p=${panel.split('=')[1]}&returnTo=%2Fmis-alumnos`);
  assert.equal(mailed.headers.get('location'), '/mis-alumnos');
  assert.ok(mailed.headers.getSetCookie().some((cookie) => cookie.startsWith('__Host-sc-panel=g1.')));
  const forged = await get(`/api/prueba/abrir?p=${panel.split('=')[1].slice(0, -3)}000&returnTo=%2Fmis-alumnos`);
  assert.equal(forged.headers.get('location'), '/mis-alumnos?estado=enlace');
  assert.deepEqual(forged.headers.getSetCookie(), []);
});
