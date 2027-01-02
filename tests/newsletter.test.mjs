import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import { build } from 'esbuild';

const SECRET = 'x'.repeat(40);

async function setup() {
  const sqlite = new DatabaseSync(':memory:');
  const sql = await readFile('drizzle/0018_newsletter_subscribers.sql', 'utf8');
  sqlite.exec('CREATE TABLE existing_data (value TEXT); INSERT INTO existing_data VALUES (\'keep\')');
  sqlite.exec(sql); sqlite.exec(sql);
  assert.equal(sqlite.prepare('SELECT value FROM existing_data').get().value, 'keep');
  const db = { prepare(query) { return { bind(...values) { const statement = sqlite.prepare(query); return {
    async first() { return statement.get(...values) ?? null; },
    async all() { return { results: statement.all(...values) }; },
    async run() { return { meta: { changes: Number(statement.run(...values).changes) } }; },
  }; }, async all() { return { results: sqlite.prepare(query).all() }; } }; } };
  const calls = [];
  const known = new Set();
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    // Minimal Resend contacts: GET answers 404 until a POST /contacts created the contact.
    const contact = String(url).match(/\/contacts\/([^/]+)$/);
    if (contact && (init?.method ?? 'GET') === 'GET') return new Response('{}', { status: known.has(decodeURIComponent(contact[1])) ? 200 : 404 });
    if (String(url).endsWith('/contacts') && init?.method === 'POST') known.add(JSON.parse(init.body).email);
    return new Response('{"id":"x"}', { status: 200 });
  };
  globalThis.__resendKnown = known;
  // The bundled module is cached across tests: update the env object it captured.
  globalThis.__NEWSLETTER_TEST_ENV = Object.assign(globalThis.__NEWSLETTER_TEST_ENV ?? {}, { DB: db, AUTOESTUDIO_SHARE_SECRET: SECRET, RESEND_API_KEY: 're_test\n' });
  const bundle = await build({ stdin: { contents: `export { POST } from './app/api/newsletter/route'; export { GET as leave, POST as oneClick } from './app/api/newsletter/baja/route'; export { GET as admin } from './app/api/admin/newsletter/route'; export * from './app/newsletter/server'; export * from './app/newsletter/gift'; export { trialToken } from './app/prueba/trial'; export * from './app/newsletter/account-backfill'; export { GET as backfillStatus, POST as backfillRun } from './app/api/admin/newsletter/cuentas/route';`, resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', plugins: [{ name: 'env', setup(b) {
    b.onResolve({ filter: /^cloudflare:workers$/ }, () => ({ path: 'env', namespace: 'test-env' }));
    b.onLoad({ filter: /.*/, namespace: 'test-env' }, () => ({ contents: 'export const env = globalThis.__NEWSLETTER_TEST_ENV;' }));
  } }] });
  const mod = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
  return { sqlite, mod, calls };
}

const request = (body, origin = 'https://spanishcue.test') => new Request('https://spanishcue.test/api/newsletter', { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify(body) });

test('newsletter signup stores consented emails, unlocks only the gift class and unsubscribes in one click', async () => {
  const { sqlite, mod, calls } = await setup();
  const valid = { email: 'Ana@Example.test', consent: true, source: '/material-ele/subjuntivo' };
  assert.equal((await mod.POST(request(valid, 'https://evil.test'))).status, 403);
  for (const body of [null, [], {}, { ...valid, consent: false }, { ...valid, email: 'bad' }, { ...valid, email: 'a@b.c?bcc=x@y.z' }]) {
    assert.equal((await mod.POST(request(body))).status, 400, JSON.stringify(body));
  }
  const spam = await mod.POST(request({ ...valid, website: 'http://spam' }));
  assert.equal(spam.status, 201);
  assert.equal(spam.headers.get('set-cookie'), null);
  assert.equal(sqlite.prepare('SELECT count(*) n FROM newsletter_subscribers').get().n, 0);

  const ok = await mod.POST(request(valid));
  assert.equal(ok.status, 201);
  const answer = await ok.json();
  assert.equal(answer.href, mod.GIFT_LESSON_PATH);
  const setCookies = ok.headers.getSetCookie();
  const cookie = setCookies.find(c => c.startsWith('__Host-sc-regalo='));
  assert.match(cookie, /^__Host-sc-regalo=v1\.[a-f0-9]{48}\.[a-f0-9]{64}; Path=\/; HttpOnly; Secure; SameSite=Lax; Max-Age=31536000$/);
  const row = sqlite.prepare('SELECT * FROM newsletter_subscribers').get();
  // Free trial (owner, 2026-12-22): a new email opens every class for 7 days in this browser, counted from its first contact.
  const trialEnd = Math.floor(Date.parse(row.created_at) / 1000) + 7 * 86400;
  assert.deepEqual(answer.trial, { endsAt: trialEnd, state: 'active' });
  const trialCookie = setCookies.find(c => c.startsWith('__Host-sc-prueba='));
  assert.match(trialCookie, new RegExp(`^__Host-sc-prueba=v1\\.${row.id}\\.${trialEnd}\\.[a-f0-9]{64}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=7776000$`));
  assert.ok(setCookies.includes(`sc_prueba=${trialEnd}; Path=/; Secure; SameSite=Lax; Max-Age=7776000`));
  assert.equal(setCookies.length, 3);
  const trialToken = trialCookie.split(';')[0].split('=')[1];
  assert.equal(row.normalized_email, 'ana@example.test');
  assert.equal(row.source_path, '/material-ele/subjuntivo');
  assert.equal(row.status, 'active');
  // Resend: contact into the SpanishCue segment + one welcome email with a List-Unsubscribe header.
  const contact = calls.find(c => c.url === 'https://api.resend.com/contacts');
  assert.deepEqual(JSON.parse(contact.init.body).segments, [{ id: mod.NEWSLETTER_SEGMENT_ID }]);
  // A secret pasted with a trailing newline still yields a valid header.
  assert.equal(contact.init.headers.authorization, 'Bearer re_test');
  const mail = calls.filter(c => c.url === 'https://api.resend.com/emails');
  assert.equal(mail.length, 1);
  const sent = JSON.parse(mail[0].init.body);
  assert.deepEqual(sent.to, ['ana@example.test']);
  assert.match(sent.html, new RegExp(mod.GIFT_LESSON_PATH));
  assert.match(sent.headers['List-Unsubscribe'], new RegExp(`/api/newsletter/baja\\?t=${row.unsubscribe_token}`));
  // The welcome of a new email is the trial's: one click opens the same 7 days on any device.
  assert.equal(sent.subject, 'Tus 7 días de SpanishCue PRO gratis');
  assert.ok(sent.html.includes(`https://spanishcue.test/api/prueba/abrir?c=${trialToken}&amp;utm_source=email&amp;utm_medium=email&amp;utm_campaign=prueba_d0`));
  assert.ok(sent.text.includes(`https://spanishcue.test/api/prueba/abrir?c=${trialToken}&utm_source=email&utm_medium=email&utm_campaign=prueba_d0`));
  for (const body of [sent.html, sent.text]) {
    assert.ok(body.includes(`abiertas hasta ${mod.trialUntil(trialEnd)}`));
    assert.match(body, /No hay que crear cuenta ni poner tarjeta\. Al terminar no se cobra nada: vuelves al plan gratis\./);
  }
  assert.match(sent.html, /pricing\?utm_source=email&amp;utm_medium=email&amp;utm_campaign=prueba_d0/);
  // The welcome starts the Resend nurture automation exactly once.
  const nurture = calls.filter(c => c.url === 'https://api.resend.com/events/send');
  assert.equal(nurture.length, 1);
  // The series counts the days of the trial: its event carries the contact's own link and the last day in words.
  assert.equal(mod.NURTURE_EVENT, 'spanishcue.newsletter.subscribed.v3');
  assert.deepEqual(JSON.parse(nurture[0].init.body), { event: mod.NURTURE_EVENT, email: 'ana@example.test', payload: { source: 'newsletter', trial_link: `https://spanishcue.test/api/prueba/abrir?c=${trialToken}`, trial_until: mod.trialUntil(trialEnd) } });
  assert.match(mod.trialUntil(trialEnd), /^el (lunes|martes|miércoles|jueves|viernes|sábado|domingo) \d{1,2} de [a-z]+$/);

  // Same email again: no duplicate row, no second welcome email.
  assert.equal((await mod.POST(request({ ...valid, email: 'ana@example.test' }))).status, 201);
  assert.equal(sqlite.prepare('SELECT count(*) n FROM newsletter_subscribers').get().n, 1);
  assert.equal(calls.filter(c => c.url === 'https://api.resend.com/emails').length, 1);
  assert.equal(calls.filter(c => c.url === 'https://api.resend.com/events/send').length, 1);

  // A returning email that never reached Resend (mail was not configured when it signed up) gets the welcome now.
  globalThis.__resendKnown.delete('ana@example.test');
  assert.equal((await mod.POST(request({ ...valid, email: 'ana@example.test' }))).status, 201);
  assert.equal(calls.filter(c => c.url === 'https://api.resend.com/emails').length, 2);
  assert.equal(calls.filter(c => c.url === 'https://api.resend.com/events/send').length, 2);

  // The cookie opens the gift lesson and its audio only; forged or foreign cookies do not.
  const token = cookie.split(';')[0];
  assert.equal(await mod.hasGift(token, SECRET), true);
  assert.equal(await mod.hasGift(token, 'y'.repeat(40)), false);
  assert.equal(await mod.hasGift(token.replace(/.$/, c => c === 'a' ? 'b' : 'a'), SECRET), false);
  assert.equal(await mod.hasGift(null, SECRET), false);
  assert.equal(mod.giftCoversPath(mod.GIFT_LESSON_PATH, mod.GIFT_LESSON_ID), true);
  assert.equal(mod.giftCoversPath(mod.GIFT_AUDIO_PATH, null), true);
  assert.equal(mod.giftCoversPath('/gramatica/duda-posibilidad-y-certeza-en-enunciados', 394), false);
  assert.equal(mod.giftCoversPath('/audio/grammar-live/394.mp3', null), false);

  // Unsubscribe: bad token → error page, good token → unsubscribed + Resend contact updated.
  const bad = await mod.leave(new Request('https://spanishcue.test/api/newsletter/baja?t=nope'));
  assert.equal(bad.headers.get('location'), 'https://spanishcue.test/newsletter/baja?estado=enlace');
  const good = await mod.oneClick(new Request(`https://spanishcue.test/api/newsletter/baja?t=${row.unsubscribe_token}`, { method: 'POST' }));
  assert.equal(good.status, 200);
  assert.equal(sqlite.prepare('SELECT status FROM newsletter_subscribers').get().status, 'unsubscribed');
  assert.ok(calls.some(c => c.url === 'https://api.resend.com/contacts/ana%40example.test' && c.init.method === 'PATCH' && JSON.parse(c.init.body).unsubscribed === true));

  // Owner-only list without unsubscribe tokens.
  assert.equal((await mod.admin(new Request('https://spanishcue.test/api/admin/newsletter'))).status, 403);
  const list = await (await mod.admin(new Request('https://spanishcue.test/api/admin/newsletter', { headers: { 'x-chespanish-owner': '1' } }))).json();
  assert.equal(list.total, 1);
  assert.equal(list.active, 0);
  assert.equal(JSON.stringify(list).includes(row.unsubscribe_token), false);
  const csv = await mod.admin(new Request('https://spanishcue.test/api/admin/newsletter?format=csv', { headers: { 'x-chespanish-owner': '1' } }));
  assert.match(csv.headers.get('content-type'), /^text\/csv/);
  assert.match(await csv.text(), /^email,created_at,source_path,status,unsubscribed_at\n"ana@example.test",/i);
  assert.equal((await mod.admin(new Request('https://spanishcue.test/api/admin/newsletter?format=csv'))).status, 403);
});

// 2026-12-22 «PDF, después clase, después pago»: the PDF asked for with the email travels in the mail.
test('a PDF asked for with the email arrives by mail: as the welcome for a new contact, as one delivery mail for a known one', async (t) => {
  const { sqlite, mod, calls } = await setup();
  sqlite.exec(await readFile('drizzle/0022_funnel_events.sql', 'utf8'));
  // A fixed day after the week of 7 to 14 January 2027. In that week an email from before the trial launch opens
  // everything (the next test), so on the real clock the last part of this test failed from 7 to 14 January and
  // would have stopped every merge. What follows is the rule of every other day, whatever day the suite runs.
  t.mock.timers.enable({ apis: ['Date'], now: Date.UTC(2027, 1, 1, 10, 0, 0) });
  const mails = () => calls.filter(c => c.url === 'https://api.resend.com/emails');
  const events = () => calls.filter(c => c.url === 'https://api.resend.com/events/send');
  const first = await mod.POST(request({ email: 'reyes@example.test', consent: true, source: '/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol', download: 'material-ele-de-reyes-magos' }));
  assert.equal(first.status, 201);
  // The gift class opens in this browser exactly as before, and with it the free trial of a new email.
  const firstCookies = first.headers.getSetCookie();
  assert.match(firstCookies[0], /^__Host-sc-regalo=v1\./);
  const trialToken = firstCookies.find(c => c.startsWith('__Host-sc-prueba=')).split(';')[0].split('=')[1];
  const row = sqlite.prepare("SELECT * FROM newsletter_subscribers WHERE normalized_email='reyes@example.test'").get();
  // The lead keeps the page it came from; the PDF is the funnel variant.
  assert.equal(row.source_path, '/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol');
  const lead = sqlite.prepare("SELECT source_page, variant FROM funnel_events WHERE event='teacher_lead'").get();
  assert.deepEqual({ ...lead }, { source_page: '/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol', variant: 'pdf:reyes' });
  assert.equal(mails().length, 1);
  const sent = JSON.parse(mails()[0].init.body);
  assert.equal(sent.subject, 'Tu PDF: Material ELE de Reyes Magos: 8 actividades A1–B2');
  assert.equal(mails()[0].init.headers['idempotency-key'], `newsletter-welcome/${row.id}`);
  assert.deepEqual(sent.tags, [{ name: 'category', value: 'newsletter_download' }]);
  assert.equal(sent.headers['List-Unsubscribe'], `<https://spanishcue.test/api/newsletter/baja?t=${row.unsubscribe_token}>`);
  // A new email: the PDF first, then its 7 free days with the one-click link. The free trial takes the place of the pass.
  const trialEnd = Math.floor(Date.parse(row.created_at) / 1000) + 7 * 86400;
  const pdf = sent.html.indexOf('https://spanishcue.test/descargas/material-ele-reyes-magos-a1-b2-spanishcue.pdf');
  const trial = sent.html.indexOf(`https://spanishcue.test/api/prueba/abrir?c=${trialToken}&amp;utm_source=email&amp;utm_medium=email&amp;utm_campaign=descarga_reyes`);
  assert.ok(pdf > 0 && trial > pdf, `${pdf}/${trial}`);
  for (const body of [sent.html, sent.text]) {
    assert.match(body, /7 días de SpanishCue PRO gratis, sin tarjeta/);
    assert.match(body, /Abrir mis 7 días gratis/);
    assert.ok(body.includes(`abiertas hasta ${mod.trialUntil(trialEnd)}`));
    assert.match(body, /Al terminar no se cobra nada: vuelves al plan gratis/);
    assert.match(body, /PRO cuesta US\$99 al año o US\$19,90 al mes/);
    assert.doesNotMatch(body, /10 %|sin cuenta|sin registr|mes gratis|24 horas|US\$1\b/i);
  }
  assert.match(sent.html, /Darme de baja/);
  // A new contact enters the sequence once, with its own trial link.
  assert.equal(events().length, 1);
  assert.deepEqual(JSON.parse(events()[0].init.body), { event: mod.NURTURE_EVENT, email: 'reyes@example.test', payload: { source: 'newsletter', trial_link: `https://spanishcue.test/api/prueba/abrir?c=${trialToken}`, trial_until: mod.trialUntil(trialEnd) } });

  // The same teacher asks for another PDF: one delivery mail with its own key, and the sequence does not start again.
  assert.equal((await mod.POST(request({ email: 'Reyes@example.test', consent: true, source: '/material-ele/ejercicio/ser-y-estar', download: 'cuaderno-de-ejercicios-ele' }))).status, 201);
  assert.equal(mails().length, 2);
  const second = JSON.parse(mails()[1].init.body);
  assert.equal(second.subject, 'Tu PDF: Cuaderno de ejercicios ELE: 1280 frases con soluciones');
  assert.equal(mails()[1].init.headers['idempotency-key'], `newsletter-download/${row.id}/ejercicios`);
  assert.match(second.html, /cuaderno-de-ejercicios-ele-a1-c1-spanishcue\.pdf/);
  assert.equal(events().length, 1);
  assert.equal(sqlite.prepare("SELECT count(*) n FROM funnel_events WHERE event='teacher_lead'").get().n, 1);
  // Without a PDF a known contact gets nothing, as before.
  assert.equal((await mod.POST(request({ email: 'reyes@example.test', consent: true, source: '/clase-gratis' }))).status, 201);
  assert.equal(mails().length, 2);

  // An unknown or malformed slug is a plain signup: the welcome of a new email (its free trial, with the gift class).
  for (const [email, download] of [['otra@example.test', 'no-existe'], ['mas@example.test', { slug: 'material-ele-de-navidad' }], ['larga@example.test', 'x'.repeat(200)]]) {
    assert.equal((await mod.POST(request({ email, consent: true, source: '/descargas', download }))).status, 201);
    assert.equal(JSON.parse(mails().at(-1).init.body).subject, 'Tus 7 días de SpanishCue PRO gratis');
  }

  // An email from before the trial launch has no window of its own (its owner starts the trial with the free account):
  // its PDF mail keeps the three steps in order, the PDF, the gift class and the US$1 pass, and nothing else opens.
  const before = '2026-12-01T10:00:00.000Z';
  sqlite.prepare("INSERT INTO newsletter_subscribers (id,email,normalized_email,source_path,status,unsubscribe_token,consent_at,created_at,updated_at) VALUES (?,?,?,?,'active',?,?,?,?)")
    .run('a'.repeat(48), 'vieja@example.test', 'vieja@example.test', '/clase-gratis', 'b'.repeat(48), before, before, before);
  globalThis.__resendKnown.add('vieja@example.test');
  const sentBefore = mails().length, eventsBefore = events().length;
  const old = await mod.POST(request({ email: 'vieja@example.test', consent: true, source: '/descargas/material-ele-de-reyes-magos', download: 'material-ele-de-reyes-magos' }));
  assert.equal(old.status, 201);
  assert.equal((await old.json()).trial, null);
  assert.deepEqual(old.headers.getSetCookie().map(c => c.split('=')[0]), ['__Host-sc-regalo']);
  assert.equal(mails().length, sentBefore + 1);
  assert.equal(events().length, eventsBefore);
  const legacy = JSON.parse(mails().at(-1).init.body);
  assert.equal(mails().at(-1).init.headers['idempotency-key'], `newsletter-download/${'a'.repeat(48)}/reyes`);
  const legacyPdf = legacy.html.indexOf('https://spanishcue.test/descargas/material-ele-reyes-magos-a1-b2-spanishcue.pdf');
  const gift = legacy.html.indexOf(`https://spanishcue.test${mod.GIFT_LESSON_PATH}`);
  const pass = legacy.html.indexOf('https://spanishcue.test/pase?utm_source=email&amp;utm_medium=email&amp;utm_campaign=descarga_reyes');
  assert.ok(legacyPdf > 0 && gift > legacyPdf && pass > gift, `${legacyPdf}/${gift}/${pass}`);
  for (const body of [legacy.html, legacy.text]) {
    assert.match(body, /Abrir todo 24 horas por US\$1/);
    assert.match(body, /Pago único: no es una suscripción y no se renueva/);
    assert.match(body, /PRO cuesta US\$99 al año o US\$19,90 al mes/);
    assert.doesNotMatch(body, /10 %|sin cuenta|sin registr|mes gratis|prueba gratis|api\/prueba/i);
  }
  // A plain signup of such an email that Resend never knew gets the gift welcome, and its series event carries the
  // page that asks for the email instead of a personal link.
  sqlite.prepare("INSERT INTO newsletter_subscribers (id,email,normalized_email,source_path,status,unsubscribe_token,consent_at,created_at,updated_at) VALUES (?,?,?,?,'active',?,?,?,?)")
    .run('c'.repeat(48), 'antes@example.test', 'antes@example.test', '/clase-gratis', 'd'.repeat(48), before, before, before);
  assert.equal((await mod.POST(request({ email: 'antes@example.test', consent: true, source: '/clase-gratis' }))).status, 201);
  const giftWelcome = JSON.parse(mails().at(-1).init.body);
  assert.equal(giftWelcome.subject, `Tu clase de regalo: ${mod.GIFT_LESSON_TITLE}`);
  assert.match(giftWelcome.html, /pricing\?utm_source=email&amp;utm_medium=email&amp;utm_campaign=nurture_d0/);
  assert.deepEqual(JSON.parse(events().at(-1).init.body).payload, { source: 'newsletter', trial_link: 'https://spanishcue.test/prueba?ref=mail', trial_until: 'el final de tus 7 días' });
  assert.equal(mod.requestedDownload('material-ele-de-navidad').key, 'navidad');
  assert.equal(mod.requestedDownload(undefined), undefined);
});

test('the list from before the trial: its emails open the window of 7 to 14 January through any form, and only then', async (t) => {
  const { sqlite, mod, calls } = await setup();
  sqlite.exec(await readFile('drizzle/0022_funnel_events.sql', 'utf8'));
  const START = Date.UTC(2027, 0, 7, 5, 0, 0) / 1000, END = Date.UTC(2027, 0, 14, 20, 59, 59) / 1000, DAY = 86400;
  const mails = () => calls.filter(c => c.url === 'https://api.resend.com/emails');
  const events = () => calls.filter(c => c.url === 'https://api.resend.com/events/send');
  // Two emails that were on the list before the trial went live (22-dic 13:57 UTC): one Resend knows, one it never saw.
  const seed = (name, id, created) => sqlite.prepare(`INSERT INTO newsletter_subscribers (id, email, normalized_email, source_path, status, unsubscribe_token, consent_at, created_at, updated_at)
    VALUES (?, ?, ?, '/descargas/material-ele-de-navidad', 'active', ?, ?, ?, ?)`).run(id, `${name}@example.test`, `${name}@example.test`, id.split('').reverse().join('').replace(/^./, 'f'), created, created, created);
  seed('veterana', 'a1'.repeat(24), '2026-12-10T09:00:00.000Z');
  seed('olvidada', 'b2'.repeat(24), '2026-12-22T13:56:59.000Z');
  globalThis.__resendKnown.add('veterana@example.test');
  const post = (body, cookie) => mod.POST(new Request('https://spanishcue.test/api/newsletter', { method: 'POST', headers: { origin: 'https://spanishcue.test', 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: JSON.stringify({ consent: true, source: '/prueba', variant: 'prueba', ...body }) }));
  const trialCookies = (response) => response.headers.getSetCookie().filter(c => /^(__Host-sc-prueba|sc_prueba)=/.test(c));
  const listToken = await mod.trialToken(SECRET, 'a1'.repeat(24), END);

  // The day before the mail: exactly as today. No window of its own, the form sends it to the free account.
  t.mock.timers.enable({ apis: ['Date'], now: (START - DAY) * 1000 });
  const before = await post({ email: 'veterana@example.test' });
  assert.equal(before.status, 201);
  assert.equal((await before.json()).trial, null);
  assert.deepEqual(trialCookies(before), []);

  // During the window: the same email opens everything in this browser until Thursday 14, with no mail.
  t.mock.timers.setTime((START + 2 * DAY) * 1000);
  const during = await post({ email: ' Veterana@Example.test ' });
  assert.equal(during.status, 201);
  assert.deepEqual((await during.json()).trial, { endsAt: END, state: 'active', list: true });
  assert.deepEqual(trialCookies(during).map(c => c.split(';')[0]), [`__Host-sc-prueba=${listToken}`, `sc_prueba=${END}`]);
  assert.match(trialCookies(during)[0], /; HttpOnly; Secure; SameSite=Lax; /);
  // The first contact of that email is never rewritten, it is not counted as a new lead and gets no welcome again.
  assert.equal(sqlite.prepare("SELECT created_at FROM newsletter_subscribers WHERE normalized_email='veterana@example.test'").get().created_at, '2026-12-10T09:00:00.000Z');
  assert.equal(sqlite.prepare("SELECT count(*) n FROM funnel_events WHERE event='teacher_lead'").get().n, 0);
  assert.equal(mails().length, 0);
  assert.equal(events().length, 0);
  // Another device, or a browser whose earlier trial ended: the same answer at once (every email of that list ends on
  // the same day, so nothing is chained).
  const ended = await mod.trialToken(SECRET, 'c3'.repeat(24), START - DAY);
  const again = await post({ email: 'veterana@example.test' }, `__Host-sc-prueba=${ended}; sc_prueba=${START - DAY}`);
  assert.deepEqual((await again.json()).trial, { endsAt: END, state: 'active', list: true });
  assert.equal(trialCookies(again).length, 2);
  // A PDF asked for meanwhile: its mail names the trial as it is (no «desde hoy», no 7 it may not have) and opens it elsewhere.
  const pdf = await post({ email: 'veterana@example.test', source: '/descargas/cuaderno-de-ejercicios-ele', variant: undefined, download: 'cuaderno-de-ejercicios-ele' });
  assert.deepEqual((await pdf.json()).trial, { endsAt: END, state: 'active', list: true });
  assert.equal(mails().length, 1);
  const delivery = JSON.parse(mails()[0].init.body);
  for (const body of [delivery.text, delivery.html]) {
    assert.match(body, /Además, tienes/);
    assert.match(body, /abiertas hasta el jueves 14 de enero/);
    assert.doesNotMatch(body, /desde hoy|7 días/);
  }
  assert.ok(delivery.text.includes(`https://spanishcue.test/api/prueba/abrir?c=${listToken}&utm_source=email`));
  assert.equal(events().length, 0);

  // An email of that list that Resend had never seen gets the plain welcome and the series without a personal link:
  // those count «7 días desde hoy», which is only true for a new email.
  calls.length = 0;
  const forgotten = await post({ email: 'olvidada@example.test' });
  assert.deepEqual((await forgotten.json()).trial, { endsAt: END, state: 'active', list: true });
  assert.equal(mails().length, 1);
  const welcome = JSON.parse(mails()[0].init.body);
  assert.doesNotMatch(welcome.subject + welcome.text + welcome.html, /7 días de SpanishCue PRO gratis|Abrir mis 7 días gratis/);
  assert.match(welcome.text, /clase de regalo|desbloqueada/);
  assert.deepEqual(JSON.parse(events()[0].init.body).payload, { source: 'newsletter', trial_link: `https://spanishcue.test${mod.SERIES_TRIAL_LINK_FALLBACK}`, trial_until: mod.SERIES_TRIAL_UNTIL_FALLBACK });

  // A new email in those days has its own 7 days, as on any other day.
  calls.length = 0;
  const fresh = await post({ email: 'nueva@example.test' });
  const freshEnd = START + 2 * DAY + 7 * DAY;
  assert.deepEqual((await fresh.json()).trial, { endsAt: freshEnd, state: 'active' });
  assert.match(JSON.parse(mails()[0].init.body).subject, /^Tus 7 días de SpanishCue PRO gratis$/);

  // After Thursday 14: closed again for the list, and the browser that had it reads «terminó».
  t.mock.timers.setTime((END + 1) * 1000);
  const after = await post({ email: 'veterana@example.test' });
  assert.equal((await after.json()).trial, null);
  assert.deepEqual(trialCookies(after), []);
  const afterSame = await post({ email: 'veterana@example.test' }, `__Host-sc-prueba=${listToken}; sc_prueba=${END}`);
  assert.deepEqual((await afterSame.json()).trial, { endsAt: END, state: 'ended' });
  assert.deepEqual(trialCookies(afterSame), []);
});

test('signup refuses to store emails when the class cannot be unlocked', async () => {
  const { sqlite, mod } = await setup();
  globalThis.__NEWSLETTER_TEST_ENV.AUTOESTUDIO_SHARE_SECRET = '';
  assert.equal((await mod.POST(request({ email: 'b@example.test', consent: true }))).status, 503);
  assert.equal(sqlite.prepare('SELECT count(*) n FROM newsletter_subscribers').get().n, 0);
});

test('newsletter wiring: rate limits, Worker gate, private media, public chunks, migrations and noindex', async () => {
  const [worker, rate, media, protect, prod, staging, seo, footer] = await Promise.all(['worker/index.ts', 'worker/rate-limit.ts', 'worker/private-asset-auth.ts', 'scripts/protect-client-assets.mjs', '.github/workflows/deploy-production.yml', '.github/workflows/deploy-staging.yml', 'app/seo.ts', 'app/growth/components.tsx'].map(f => readFile(f, 'utf8')));
  assert.match(rate, /"\/api\/newsletter",/);
  // Mail providers send one-click unsubscribes from shared IPs: never limit those.
  assert.doesNotMatch(rate, /"\/api\/newsletter\/baja"/);
  assert.match(worker, /lesson&&!isFreeLesson\(lesson\.id\)&&!fullAccess&&!gifted/);
  assert.match(worker, /premiumAudio && !fullAccess && !gifted/);
  assert.match(media, /path === GIFT_AUDIO_PATH && await hasGift/);
  assert.match(protect, /mayReadPrivateMedia\(request,env,path\)/);
  assert.match(protect, /"app\/newsletter\/EmailGiftPopup\.tsx"/);
  assert.match(protect, /"app\/newsletter\/GiftSignup\.tsx"/);
  for (const workflow of [prod, staging]) assert.match(workflow, /drizzle\/0018_newsletter_subscribers\.sql/);
  assert.match(seo, /path\.startsWith\("\/newsletter\/"\)/);
  assert.match(footer, /<EmailGiftPopup \/>/);
});

test('a new free account joins the profes sequence once, respecting past unsubscribes', async () => {
  const { sqlite, mod, calls } = await setup();
  const env = globalThis.__NEWSLETTER_TEST_ENV;
  // Owner and paid accounts never enter the sequence.
  assert.equal(await mod.enrollAccount(env.DB, { email: 'ale@example.test', role: 'owner', accessLevel: 'full' }), null);
  assert.equal(await mod.enrollAccount(env.DB, { email: 'pro@example.test', role: 'teacher', accessLevel: 'full' }), null);
  assert.equal(sqlite.prepare('SELECT count(*) n FROM newsletter_subscribers').get().n, 0);

  const subscriber = await mod.enrollAccount(env.DB, { email: 'Profe@Example.test', role: 'teacher', accessLevel: 'free' });
  assert.equal(subscriber.email, 'profe@example.test');
  const row = sqlite.prepare('SELECT * FROM newsletter_subscribers').get();
  assert.equal(row.source_path, mod.ACCOUNT_SOURCE_PATH);
  assert.equal(row.status, 'active');
  await mod.deliverWelcome(env, (input, init) => fetch(input, init), 'https://spanishcue.test', subscriber, 'account');
  const mail = calls.filter(c => c.url === 'https://api.resend.com/emails');
  assert.equal(mail.length, 1);
  const sent = JSON.parse(mail[0].init.body);
  assert.equal(mail[0].init.headers['idempotency-key'], `account-welcome/${subscriber.id}`);
  assert.equal(sent.headers['List-Unsubscribe-Post'], 'List-Unsubscribe=One-Click');
  assert.equal(sent.headers['List-Unsubscribe'], `<https://spanishcue.test/api/newsletter/baja?t=${row.unsubscribe_token}>`);
  assert.match(sent.text, /\/gramatica\/indefinido-e-imperfecto/);
  // One offer only: the one the site shows at send time.
  const offer = mod.accountOffer();
  assert.ok(sent.text.includes(offer.cta) && sent.text.includes(offer.detail));
  assert.doesNotMatch(sent.text, /US\$150/);
  // The account mail does not claim a browser-unlocked gift class.
  assert.doesNotMatch(sent.text, /desbloqueada en este navegador/);
  const event = calls.find(c => c.url === 'https://api.resend.com/events/send');
  const trialEnd = Math.floor(Date.parse(row.created_at) / 1000) + 7 * 86400;
  assert.deepEqual(JSON.parse(event.init.body), { event: mod.NURTURE_EVENT, email: 'profe@example.test', payload: { source: 'account', trial_link: `https://spanishcue.test/api/prueba/abrir?c=${await mod.trialToken(SECRET, subscriber.id, trialEnd)}`, trial_until: mod.trialUntil(trialEnd) } });
  // The account mail speaks of the free trial only for an account that has it (the session route passes its end):
  // an older account entering the list from the admin backfill gets its link in the series instead.
  assert.doesNotMatch(sent.text + sent.html, /7 días de SpanishCue PRO gratis/);
  const withTrial = mod.accountWelcomeEmail('https://spanishcue.test', row.unsubscribe_token, undefined, trialEnd);
  for (const body of [withTrial.text, withTrial.html]) {
    assert.match(body, /7 días de SpanishCue PRO gratis, sin tarjeta/);
    assert.ok(body.includes(`abiertas hasta ${mod.trialUntil(trialEnd)}`));
    assert.match(body, /Al terminar no se cobra nada: sigues con el plan gratis/);
  }

  // Same email again (or one that unsubscribed earlier): untouched, no second enrollment.
  sqlite.prepare("UPDATE newsletter_subscribers SET status='unsubscribed'").run();
  assert.equal(await mod.enrollAccount(env.DB, { email: 'profe@example.test', role: 'teacher', accessLevel: 'free' }), null);
  assert.equal(sqlite.prepare('SELECT status FROM newsletter_subscribers').get().status, 'unsubscribed');
});

test('account sign-in wiring: only brand-new accounts are enrolled, after purchase binding', async () => {
  const [route, accounts] = await Promise.all(['app/api/auth/session/route.ts', 'db/accounts.ts'].map(f => readFile(f, 'utf8')));
  assert.match(accounts, /created: !existingIdentity && account\.id === candidateId/);
  const binding = route.indexOf('bindPurchaseToUser(env.DB');
  const enroll = route.indexOf('enrollAccount(env.DB, account, origin)');
  assert.ok(binding > 0 && enroll > binding);
  assert.match(route, /if \(accountCreated\) \{/);
  assert.match(route, /subscriber, "account", undefined, trialEndsAt\)/);
  // The free trial of a new account starts after the list entry (same window as the email) and never blocks sign-in.
  const trial = route.indexOf('startAccountTrial(env.DB, { userId: account.userId, email: user.email })');
  assert.ok(trial > enroll);
  assert.match(route, /const freeTeacher = account\.role !== "owner" && account\.accessLevel === "free";/);
  assert.match(route, /catch \{ console\.warn\("account_trial", \{ started: false \}\); \}/);
});

test('backfill: accounts since 5-nov get the first mail once; owner, paying and listed emails are skipped', async () => {
  const { sqlite, mod, calls } = await setup();
  const env = globalThis.__NEWSLETTER_TEST_ENV;
  env.CHESPANISH_OWNER_EMAIL = 'Dueno@Example.test';
  sqlite.exec(`CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT, normalized_email TEXT, role TEXT, status TEXT, created_at INTEGER);
    CREATE TABLE IF NOT EXISTS access_grants (user_id TEXT, source TEXT); CREATE TABLE IF NOT EXISTS billing_purchase_claims (normalized_email TEXT);`);
  const since = mod.ACCOUNT_BACKFILL_SINCE;
  const add = (id, email, created, role = 'teacher') => sqlite.prepare('INSERT INTO users VALUES (?,?,?,?,?,?)').run(id, email, email.toLowerCase(), role, 'active', created);
  add('old', 'old@example.test', since - 10);
  add('a', 'Uno@Example.test', since + 10);
  add('b', 'dos@example.test', since + 20);
  add('owner', 'dueno@example.test', since + 30);
  add('owner2', 'otra@example.test', since + 31, 'owner');
  add('pro', 'pro@example.test', since + 40); sqlite.prepare("INSERT INTO access_grants VALUES (?, 'billing')").run('pro');
  // The free 7-day trial is not a purchase: an account that only has it still gets the first mail.
  sqlite.prepare("INSERT INTO access_grants VALUES (?, 'free_trial')").run('b');
  add('payer', 'paga@example.test', since + 50); sqlite.prepare('INSERT INTO billing_purchase_claims VALUES (?)').run('paga@example.test');
  add('ale', 'agnremote+test@example.test', since + 60);
  add('listed', 'ya@example.test', since + 70);
  await mod.subscribe(env.DB, { email: 'ya@example.test', consent: true });
  sqlite.prepare("UPDATE newsletter_subscribers SET status='unsubscribed'").run();
  assert.deepEqual((await mod.pendingBackfillAccounts(env.DB, env.CHESPANISH_OWNER_EMAIL)).map(r => r.email), ['Uno@Example.test', 'dos@example.test']);

  const owner = { 'x-chespanish-owner': '1', origin: 'https://spanishcue.test' };
  assert.equal((await mod.backfillRun(new Request('https://spanishcue.test/api/admin/newsletter/cuentas', { method: 'POST', headers: { origin: 'https://spanishcue.test' } }))).status, 403);
  assert.equal((await mod.backfillRun(new Request('https://spanishcue.test/api/admin/newsletter/cuentas', { method: 'POST', headers: { 'x-chespanish-owner': '1', origin: 'https://evil.test' } }))).status, 403);
  calls.length = 0;
  const result = await mod.runAccountBackfill(env, (input, init) => fetch(input, init), 'https://spanishcue.test', env.CHESPANISH_OWNER_EMAIL, 0);
  assert.deepEqual(result, { processed: 2, sent: 2, remaining: 0 });
  const mails = calls.filter(c => c.url === 'https://api.resend.com/emails').map(c => JSON.parse(c.init.body).to[0]);
  assert.deepEqual(mails, ['uno@example.test', 'dos@example.test']);
  assert.equal(calls.filter(c => c.url === 'https://api.resend.com/events/send').length, 2);
  // Repeating is harmless: nothing left, nothing sent again; the unsubscribed email stays unsubscribed.
  const status = await mod.backfillStatus(new Request('https://spanishcue.test/api/admin/newsletter/cuentas', { headers: owner }));
  assert.deepEqual(await status.json(), { remaining: 0 });
  assert.equal(sqlite.prepare("SELECT status FROM newsletter_subscribers WHERE normalized_email='ya@example.test'").get().status, 'unsubscribed');
});

test('backfill: emails enrollAccount rejects never fill a batch or keep remaining above 0 (Thursday review L3)', async () => {
  const { sqlite, mod, calls } = await setup();
  const env = globalThis.__NEWSLETTER_TEST_ENV;
  env.CHESPANISH_OWNER_EMAIL = 'Dueno@Example.test';
  sqlite.exec(`CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT, normalized_email TEXT, role TEXT, status TEXT, created_at INTEGER);
    CREATE TABLE IF NOT EXISTS access_grants (user_id TEXT, source TEXT); CREATE TABLE IF NOT EXISTS billing_purchase_claims (normalized_email TEXT);
    DELETE FROM users; DELETE FROM newsletter_subscribers;`);
  const since = mod.ACCOUNT_BACKFILL_SINCE;
  const add = (id, email, created) => sqlite.prepare('INSERT INTO users VALUES (?,?,?,?,?,?)').run(id, email, email.toLowerCase(), 'teacher', 'active', created);
  // More invalid accounts than one batch, all older than the valid one.
  for (let i = 0; i < mod.ACCOUNT_BACKFILL_BATCH + 1; i += 1) add(`bad${i}`, `sin-arroba-${i}.example.test`, since + i);
  add('good', 'Buena@Example.test', since + 100);
  assert.deepEqual((await mod.pendingBackfillAccounts(env.DB, env.CHESPANISH_OWNER_EMAIL)).map(r => r.email), ['Buena@Example.test']);
  calls.length = 0;
  const result = await mod.runAccountBackfill(env, (input, init) => fetch(input, init), 'https://spanishcue.test', env.CHESPANISH_OWNER_EMAIL, 0);
  assert.deepEqual(result, { processed: 1, sent: 1, remaining: 0 });
  assert.deepEqual(calls.filter(c => c.url === 'https://api.resend.com/emails').map(c => JSON.parse(c.init.body).to[0]), ['buena@example.test']);
  const status = await mod.backfillStatus(new Request('https://spanishcue.test/api/admin/newsletter/cuentas', { headers: { 'x-chespanish-owner': '1', origin: 'https://spanishcue.test' } }));
  assert.deepEqual(await status.json(), { remaining: 0 });
});

test('account welcome carries a single offer: US$0,99 week until 30-nov, then the featured annual (10 % month retired 2026-12-01)', async () => {
  const { mod } = await setup();
  const beforeEnd = Date.UTC(2026, 10, 30, 23, 0) / 1000;
  const afterEnd = Date.UTC(2026, 11, 2) / 1000;
  const week = mod.accountWelcomeEmail('https://spanishcue.test', 'a'.repeat(48), beforeEnd);
  assert.match(week.text, /10 días por US\$0,99/);
  assert.match(week.text, /Hasta el 30 de noviembre\. Después, US\$19,90\/mes/);
  assert.doesNotMatch(week.text, /10 %|17,91/);
  const discount = mod.accountWelcomeEmail('https://spanishcue.test', 'a'.repeat(48), afterEnd);
  assert.match(discount.text, /PRO anual por US\$99/);
  assert.match(discount.text, /O US\$19,90\/mes con tarjeta o PayPal/);
  assert.match(discount.text, /utm_campaign=cuenta_d0_anual/);
  assert.doesNotMatch(discount.text, /10 %|17,91/);
  assert.doesNotMatch(discount.text, /0,99/);
  for (const mail of [week, discount]) assert.match(mail.html, /Darme de baja/);
  // Activation (docs/omega/LOG.md): the main action of the account welcome is the first student + Homework.
  for (const mail of [week, discount]) {
    assert.match(mail.text, /Crear mi primer alumno: https:\/\/spanishcue\.test\/cuenta\?.*utm_campaign=cuenta_d0_alumno/);
    assert.match(mail.html, /Crear mi primer alumno<\/a>/);
  }
});

test('signup origin: a YouTube short tag is stored with the source path, junk is ignored', async () => {
  const { sqlite, mod } = await setup();
  const ok = await mod.POST(request({ email: 'yt@example.test', consent: true, source: '/clase-gratis', origin: 'youtube.shorts-pasado.pasado-ayer' }));
  assert.equal(ok.status, 201);
  assert.equal(sqlite.prepare("SELECT source_path FROM newsletter_subscribers WHERE normalized_email='yt@example.test'").get().source_path, '/clase-gratis?o=youtube.shorts-pasado.pasado-ayer');
  for (const [email, origin] of [['a1@example.test', '<script>'], ['a2@example.test', 'x'.repeat(200)], ['a3@example.test', 42], ['a4@example.test', 'a.b.c.d']]) {
    await mod.POST(request({ email, consent: true, source: '/clase-gratis', origin }));
    assert.equal(sqlite.prepare('SELECT source_path FROM newsletter_subscribers WHERE normalized_email=?').get(email).source_path, '/clase-gratis');
  }
  await mod.enrollAccount(globalThis.__NEWSLETTER_TEST_ENV.DB, { email: 'cuenta@example.test', role: 'teacher', accessLevel: 'free' }, 'youtube.shorts-ser-estar');
  assert.equal(sqlite.prepare("SELECT source_path FROM newsletter_subscribers WHERE normalized_email='cuenta@example.test'").get().source_path, '/cuenta?o=youtube.shorts-ser-estar');
});

test('signup origin tag: built from UTM values, sanitized and bounded', async () => {
  const { originTag, withOrigin } = await import('data:text/javascript;base64,' + Buffer.from((await build({ entryPoints: ['app/marketing/signup-origin.ts'], bundle: true, write: false, format: 'esm', platform: 'node' })).outputFiles[0].text).toString('base64'));
  assert.equal(originTag('YouTube', 'shorts-pasado', 'pasado-ayer'), 'youtube.shorts-pasado.pasado-ayer');
  assert.equal(originTag('youtube', '', ''), 'youtube');
  assert.equal(originTag('', 'x', 'y'), undefined);
  assert.equal(originTag('e mail', 'nurture d0', null), 'e-mail.nurture-d0');
  assert.equal(withOrigin('/a?b=1', 'youtube'), '/a?b=1');
  const [client, form, auth] = await Promise.all(['app/marketing/signup-origin-client.ts', 'app/newsletter/GiftSignup.tsx', 'app/ingresar/AuthForm.tsx'].map(f => readFile(f, 'utf8')));
  assert.match(client, /readMarketingAttribution\(\)/);
  assert.match(form, /origin: signupOrigin\(\)/);
  assert.match(auth, /idToken, origin: signupOrigin\(\)/);
});
