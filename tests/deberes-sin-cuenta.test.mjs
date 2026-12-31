// Homework for a student straight after the email, without an account (docs/deberes-sin-cuenta.md): who may open a
// panel, whose students it shows, until when the weeks stay open, and the move to the account.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import { build } from 'esbuild';

const SECRET = 'test-only-secret-not-used-in-any-deployment-0000000000';
const ORIGIN = 'https://spanishcue.test';
const DAY = 86400;
const bundle = async (contents) => {
  const r = await build({ stdin: { contents, resolveDir: process.cwd(), loader: 'ts' }, bundle: true, write: false, format: 'esm', platform: 'node', loader: { '.css': 'empty' }, external: ['cloudflare:workers'] });
  return import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
};
const m = await bundle(`export * as panel from './app/deberes/guest-panel.ts'; export {createPass as startHomework} from './app/autoestudio/share/server.ts'; export {panelEmail} from './app/deberes/panel-mail.ts'; export {homeworkMessage} from './app/deberes/message.ts';
 export * as share from './app/autoestudio/share/server.ts'; export * as trial from './app/prueba/trial.ts'; export {adoptGuestLearners} from './db/guest-learners.ts'; export {studentWorldPass} from './app/jugar/student-pass.ts';
 export {authenticatedRequestHeaders} from './app/firebase-session.ts'; export {learnerErrors} from './app/autoestudio/errors/server.ts'; export {pickStudent,studentLine,studentName} from './app/deberes/student-status.ts'; export {isSearchPrivatePath,isEdgeCacheablePath} from './app/seo.ts';`);

const db = new DatabaseSync(':memory:');
db.exec('PRAGMA foreign_keys=ON');
for (const name of ['0011_autoestudio_share', '0012_homework_errors']) db.exec(await readFile(`drizzle/${name}.sql`, 'utf8'));
db.exec('CREATE TABLE newsletter_subscribers (id TEXT PRIMARY KEY, email TEXT, normalized_email TEXT UNIQUE, status TEXT, unsubscribe_token TEXT, created_at TEXT)');
const statement = (sql, values = []) => ({
  bind: (...next) => statement(sql, next),
  first: async () => db.prepare(sql).get(...values) || null,
  all: async () => ({ results: db.prepare(sql).all(...values) }),
  run: async () => sql.startsWith('PRAGMA') ? (db.exec(sql), { meta: { changes: 0 } }) : { meta: { changes: Number(db.prepare(sql).run(...values).changes) } },
});
const DB = { prepare: (sql) => statement(sql), async batch(list) { db.exec('BEGIN'); try { const out = []; for (const s of list) out.push(await s.run()); db.exec('COMMIT'); return out; } catch (e) { db.exec('ROLLBACK'); throw e; } } };
const env = { DB, AUTOESTUDIO_SHARE_SECRET: SECRET, RESEND_API_KEY: 'test-key' };
const now = () => Math.floor(Date.now() / 1000);
const subscriber = (letter, seconds = now(), status = 'active') => {
  const id = letter.repeat(48);
  db.prepare('INSERT INTO newsletter_subscribers VALUES(?,?,?,?,?,?)').run(id, `${letter}@example.test`, `${letter}@example.test`, status, 'f'.repeat(48), new Date(seconds * 1000).toISOString());
  return id;
};
const trialCookie = async (id, end) => `${m.trial.TRIAL_COOKIE}=${await m.trial.trialToken(SECRET, id, end)}`;
const mails = [];
const fetcher = async (url, init) => { mails.push({ url, body: JSON.parse(init.body) }); return new Response('{}', { status: 200 }); };
const request = (body, headers = {}) => new Request(`${ORIGIN}/api/autoestudio/passes`, { method: body ? 'POST' : 'GET', headers: { origin: ORIGIN, 'content-type': 'application/json', ...headers }, ...(body ? { body: JSON.stringify(body) } : {}) });
const call = async (fn) => { try { return await fn(); } catch (e) { return m.share.shareError(e); } };
const start = (body, headers) => call(() => m.startHomework(request(body, headers), env, fetcher));
/** What the Worker does: verified cookies become headers, the browser's own are erased. */
const asWorker = async (cookie, extra = {}) => {
  const headers = m.authenticatedRequestHeaders(new Headers({ ...extra }), null);
  m.panel.applyGuestTeacherHeader(headers, await m.panel.panelFromCookie(cookie, SECRET));
  const trial = await m.trial.activeTrialFromCookie(cookie, SECRET);
  if (trial) headers.set(m.trial.TRIAL_HEADER, String(trial.end));
  return { ...Object.fromEntries(headers), cookie };
};
const panelCookie = (response) => response.headers.getSetCookie().find((c) => c.startsWith(`${m.panel.PANEL_COOKIE}=`))?.split(';')[0];
const list = async (headers) => (await call(() => m.share.listPasses(request(null, headers), env)));

test('an email on trial gives homework in one step: the link opens the level, the panel opens in this browser, one mail', async () => {
  const id = subscriber('a'), cookie = await trialCookie(id, now() + 7 * DAY);
  const made = await start({ level: 'a2', alias: 'Ana' }, { cookie });
  assert.equal(made.status, 201);
  const data = await made.json();
  assert.equal(data.pass.alias, 'Ana');
  const cookies = made.headers.getSetCookie();
  assert.match(cookies[0], /^__Host-sc-panel=g1\.[^;]+; Path=\/; HttpOnly; Secure; SameSite=Lax; Max-Age=7776000$/);
  assert.ok(cookies.includes(m.panel.PANEL_HINT_SET));
  // The student named by the teacher lands on the level at once.
  const redeemed = await m.share.redeem(request(null), data.link.split('/s/')[1], env);
  assert.equal(redeemed.headers.get('location'), '/autoestudio/a2');
  const student = redeemed.headers.get('set-cookie').split(';')[0];
  assert.equal((await m.studentWorldPass(student, env))?.alias, 'Ana', 'every week opens while the trial runs');
  // The teacher sees them, and only them.
  const headers = await asWorker(`${cookie}; ${panelCookie(made)}`);
  const panel = await list(headers);
  assert.equal(panel.status, 200);
  const listing = await panel.json();
  assert.deepEqual(listing.learners.map((l) => l.alias), ['Ana']);
  assert.equal(listing.guest, true);
  // The mail: the message for the student and a link to the panel that expires.
  assert.equal(mails.length, 1);
  const mail = mails[0].body;
  assert.deepEqual(mail.to, ['a@example.test']);
  assert.ok(mail.text.includes(data.link) && mail.text.includes('/api/prueba/abrir?p=g1.'));
  assert.doesNotMatch(mail.text, /¡/);
  const token = mail.text.match(/p=(g1\.[a-f0-9.]+)/)[1];
  assert.ok(await m.panel.readPanelToken(token, SECRET));
  assert.equal(await m.panel.readPanelToken(token, SECRET, now() + 31 * DAY), null, 'expires after 30 days');
});

test('nothing without the signed trial: no email, an ended trial, forged cookies or headers', async () => {
  const id = 'a'.repeat(48);
  const before = db.prepare('SELECT COUNT(*) n FROM autoestudio_learners').get().n;
  for (const headers of [{}, { cookie: await trialCookie(id, now() - 60) }, { cookie: `${m.trial.TRIAL_COOKIE}=v1.${id}.${now() + DAY}.${'0'.repeat(64)}` }, { cookie: `sc_prueba=${now() + DAY}; sc_profe=1` }]) {
    assert.equal((await start({ level: 'a1' }, headers)).status, 401);
    assert.equal((await list(await asWorker(headers.cookie ?? ''))).status, 401);
  }
  // A browser cannot name an owner: the Worker erases the header before anything reads it.
  const owner = db.prepare('SELECT owner_id FROM autoestudio_learners').get().owner_id;
  assert.equal((await list(await asWorker('', { [m.panel.GUEST_TEACHER_HEADER]: owner }))).status, 401);
  assert.equal((await start({ level: 'a1' }, { cookie: await trialCookie('9'.repeat(48), now() + DAY) })).status, 401, 'an entry that no longer exists');
  assert.equal((await start({ level: 'a1' }, { cookie: await trialCookie(id, now() + DAY), origin: 'https://evil.test' })).status, 403);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM autoestudio_learners').get().n, before);
});

test('typing somebody else\'s email never shows their students', async () => {
  // The same email in another browser carries the same trial, but no panel.
  const id = 'a'.repeat(48), cookie = await trialCookie(id, now() + 7 * DAY);
  assert.equal((await list(await asWorker(cookie))).status, 401);
  const other = await start({ level: 'b1', alias: 'Luis' }, { cookie });
  assert.equal(other.status, 201);
  const listing = await (await list(await asWorker(`${cookie}; ${panelCookie(other)}`))).json();
  assert.deepEqual(listing.learners.map((l) => l.alias), ['Luis'], 'a panel of its own, without Ana');
  // Nor their detail, their mistakes or their links.
  const headers = await asWorker(`${cookie}; ${panelCookie(other)}`);
  const ana = db.prepare("SELECT l.id, p.id AS pass FROM autoestudio_learners l JOIN autoestudio_passes p ON p.learner_id=l.id WHERE l.alias='Ana'").get();
  assert.equal((await call(() => m.share.learnerDetail(request(null, headers), ana.id, env))).status, 404);
  assert.equal((await call(() => m.learnerErrors(request(null, headers), ana.id, env))).status, 404);
  assert.equal((await call(() => m.share.mutatePass(request({ action: 'copy' }, headers), ana.pass, env))).status, 404);
  // Three panels per email at most.
  assert.equal((await start({ level: 'b1' }, { cookie })).status, 201);
  const fourth = await start({ level: 'b1' }, { cookie });
  assert.equal(fourth.status, 403);
  assert.equal((await fourth.json()).error, 'panel_limit');
});

test('altered, foreign or expired panel tokens open nothing', async () => {
  const owner = m.panel.newGuestOwner('b'.repeat(48));
  const good = await m.panel.panelToken(SECRET, owner, now() + DAY);
  assert.equal(await m.panel.readPanelToken(good, SECRET), owner);
  const parts = good.split('.');
  for (const bad of [good.slice(0, -1) + (good.endsWith('0') ? '1' : '0'), [parts[0], 'c'.repeat(48), ...parts.slice(2)].join('.'), [parts[0], parts[1], 'd'.repeat(32), ...parts.slice(3)].join('.'), [...parts.slice(0, 3), String(now() + 900 * DAY), parts[4]].join('.'), await m.panel.panelToken('x'.repeat(64), owner, now() + DAY), await m.trial.trialToken(SECRET, 'b'.repeat(48), now() + DAY), '', 'g1']) assert.equal(await m.panel.readPanelToken(bad, SECRET), null, bad);
  assert.equal(await m.panel.readPanelToken(await m.panel.panelToken(SECRET, owner, now() - 1), SECRET), null);
  assert.equal(await m.panel.panelToken(SECRET, 'firebase-uid', now() + DAY), null, 'never a token for an account');
});

test('limits: names are checked, a trial holds six students, and after it two', async () => {
  const id = subscriber('c'), cookie = await trialCookie(id, now() + 7 * DAY);
  for (const alias of ['me@example.com', 'https://x.co', '612 345 678 900', 'A']) assert.equal((await start({ level: 'a1', alias }, { cookie })).status, 400, alias);
  const first = await start({ level: 'a1' }, { cookie });
  assert.equal((await first.json()).pass.alias, null, 'without a name the student picks a nickname');
  const headers = await asWorker(`${cookie}; ${panelCookie(first)}`);
  for (let i = 2; i <= m.share.GUEST_HOMEWORK_LEARNERS; i++) assert.equal((await start({ level: 'a1' }, headers)).status, 201);
  const extra = await start({ level: 'a1' }, headers);
  assert.equal((await extra.json()).error, 'guest_learner_limit');
  // After the trial the panel is still readable, without new students.
  const after = await asWorker(panelCookie(first));
  assert.equal((await list(after)).status, 200);
  assert.equal((await (await start({ level: 'a1' }, after)).json()).error, 'free_learner_limit');
});

test('the student\'s PRO weeks close with the trial of that email, by the date in the database', async () => {
  const id = subscriber('d'), cookie = await trialCookie(id, now() + 7 * DAY);
  const made = await (await start({ level: 'b1', alias: 'Eva' }, { cookie })).json();
  const student = (await m.share.redeem(request(null), made.link.split('/s/')[1], env)).headers.get('set-cookie').split(';')[0];
  assert.ok(await m.studentWorldPass(student, env));
  db.prepare('UPDATE newsletter_subscribers SET created_at=? WHERE id=?').run(new Date((now() - 8 * DAY) * 1000).toISOString(), id);
  assert.equal(await m.studentWorldPass(student, env), null);
  assert.ok(await m.share.verifyShareSession(student, env), 'the link itself keeps working: preview weeks and saved progress');
  db.prepare('DELETE FROM newsletter_subscribers WHERE id=?').run(id);
  assert.equal(await m.studentWorldPass(student, env), null);
});

test('signing in moves the students, their links and their mistakes to the account', async () => {
  const id = subscriber('e'), cookie = await trialCookie(id, now() + 7 * DAY);
  const made = await start({ level: 'a1', alias: 'Noa' }, { cookie });
  const { pass, link } = await made.json();
  const owner = db.prepare('SELECT owner_id FROM autoestudio_learners WHERE id=?').get(pass.learnerId).owner_id;
  db.prepare("INSERT INTO homework_errors(id,learner_id,owner_id,pass_id,level,module_id,section,exercise_id,item_index,exercise_type,question,answer_given,answer_correct,explanation,category,category_label,attempt,verdict,created_at) VALUES('err',?,?,?,'a1','a1-01','practice','x',0,'choice','q','g','c','e','ser-estar','Ser y estar',1,'wrong','2026-12-30')").run(pass.learnerId, owner, pass.id);
  // Another account, another email and no cookie: nothing moves.
  assert.equal(await m.adoptGuestLearners(DB, { uid: 'uid-x', email: 'nobody@example.test', cookieOwner: null }), 0);
  assert.equal(await m.adoptGuestLearners(DB, { uid: 'uid-x', email: 'nobody@example.test', cookieOwner: 'uid-other-teacher' }), 0, 'never the learners of another account');
  const anaOwner = db.prepare("SELECT owner_id FROM autoestudio_learners WHERE alias='Ana'").get().owner_id;
  // S1 (board 2026-12-31): the verified email alone moves nothing. Anyone can open a panel under another person's
  // email, so adopting by email would give strangers' passes that account's PRO access.
  assert.equal(await m.adoptGuestLearners(DB, { uid: 'uid-e', email: 'E@example.test', cookieOwner: null }), 0, 'email alone is not a proof');
  assert.equal(db.prepare('SELECT owner_id FROM autoestudio_learners WHERE id=?').get(pass.learnerId).owner_id, owner);
  assert.equal(await m.adoptGuestLearners(DB, { uid: 'uid-e', email: 'E@example.test', cookieOwner: owner }), 1);
  for (const table of ['autoestudio_learners', 'autoestudio_passes', 'homework_errors']) assert.equal(db.prepare(`SELECT COUNT(*) n FROM ${table} WHERE owner_id='uid-e'`).get().n, 1, table);
  assert.equal(db.prepare("SELECT owner_id FROM autoestudio_learners WHERE alias='Ana'").get().owner_id, anaOwner);
  assert.equal((await m.share.redeem(request(null), link.split('/s/')[1], env)).headers.get('location'), '/autoestudio/a1', 'the link already sent still works');
  assert.equal(db.prepare('PRAGMA foreign_key_check').all().length, 0);
  // With the panel's cookie the account may have another email.
  assert.equal(await m.adoptGuestLearners(DB, { uid: 'uid-a', email: 'other@example.test', cookieOwner: anaOwner }), 1);
  assert.equal(await m.adoptGuestLearners(DB, { uid: 'uid-a', email: 'other@example.test', cookieOwner: anaOwner }), 0, 'once');
});

test('the calls to action say only what the panel knows', () => {
  const pass = (alias, extra = {}) => ({ learnerId: 'x', level: 'a2', revokedAt: null, createdAt: '2026-12-30', alias, summary: null, errors: null, ...extra });
  assert.equal(m.pickStudent([]), null);
  assert.equal(m.pickStudent([pass('Ana', { revokedAt: 'x' })]), null);
  const ana = m.pickStudent([pass('Luis'), pass('Ana', { summary: { lastActivity: '2026-12-30' }, errors: { total: 6, corrected: 2 } })]);
  assert.equal(m.studentLine(ana, true), 'Ana tiene 4 errores para repasar');
  assert.equal(m.studentLine(m.pickStudent([pass('Ana', { errors: { total: 1, corrected: 0 } })]), true), 'Ana tiene 1 error para repasar');
  assert.equal(m.studentLine(m.pickStudent([pass('Ana', { summary: { lastActivity: 'x' } })]), true), 'Ana ya empezó sus deberes');
  assert.equal(m.studentLine(m.pickStudent([pass(null)]), true), 'Tu alumno de A2 todavía no empezó sus deberes');
  assert.match(m.homeworkMessage('Ana', 'https://x'), /^Hola, Ana\. .*https:\/\/x$/);
});

test('wiring: private page, no password asked first, and the Worker is the only one who names the owner', async () => {
  const read = (file) => readFile(file, 'utf8');
  assert.equal(m.isSearchPrivatePath('/mis-alumnos'), true);
  assert.equal(m.isEdgeCacheablePath('/mis-alumnos'), false);
  const worker = await read('worker/index.ts');
  assert.match(worker, /pathname==='\/mis-alumnos'/);
  assert.match(worker, /applyGuestTeacherHeader\(verifiedHeaders,identityAware&&!verifiedUser/);
  assert.match(await read('app/firebase-session.ts'), /headers\.delete\(GUEST_TEACHER_HEADER\)/);
  const protect = await read('scripts/protect-client-assets.mjs');
  for (const file of ['app/deberes/StudentStart.tsx', 'app/deberes/StudentOffer.tsx', 'app/mis-alumnos/GuestStudents.tsx']) assert.ok(protect.includes(`"${file}"`), file);
  assert.match(await read('app/prueba/TrialOfferBlock.tsx'), /<StudentOffer /);
  assert.match(await read('app/marketing/marketing.css'), /html\.sc-student \.student-offer/);
});
