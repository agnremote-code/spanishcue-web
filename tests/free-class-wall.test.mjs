import assert from 'node:assert/strict';
import test from 'node:test';
import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';

const built = await build({ stdin: { contents: 'export * from "./app/grammar-classroom/live/free-wall"; export { loadLiveLesson } from "./app/grammar-classroom/live/registry"; export { freeLessonIds } from "./app/access-policy";', resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', loader: { '.json': 'json' } });
const m = await import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);

test('free class wall (owner 2026-12-01): every free live class is cut on the server at 60 % at most, after theory and two exercises', async () => {
  let checked = 0;
  for (const id of m.freeLessonIds) {
    const lesson = await m.loadLiveLesson(id);
    if (!lesson) continue;
    checked++;
    const { lesson: cut, wall } = m.freeWallCut(lesson);
    const kept = cut.stages.flatMap(s => s.steps);
    assert.equal(kept.length, wall.keptSteps, `class ${id}`);
    assert.ok(kept.length >= 1, `class ${id}`);
    assert.ok(kept.length <= Math.floor(wall.totalSteps * m.FREE_WALL_SHARE) || kept.length === 1, `class ${id}: ${kept.length}/${wall.totalSteps}`);
    assert.ok(kept.length < wall.totalSteps, `class ${id} keeps everything`);
    // Nothing of the cut-off part reaches the page: no block of the rest, no English line only the rest uses.
    const rest = lesson.stages.flatMap(s => s.steps).slice(kept.length);
    const page = JSON.stringify(cut);
    for (const step of rest) for (const block of step.blocks) {
      const sample = JSON.stringify(block);
      if (sample.length > 200) assert.ok(!page.includes(sample), `class ${id} leaks a cut block`);
    }
  }
  assert.ok(checked >= 2, `checked ${checked}`);
});

test('free class wall (owner 2026-12-21): the rest opens free with an account; the pass and the plans stay on the wall', async () => {
  assert.equal(m.FREE_WALL_TEXT, 'Has visto la teoría y la práctica inicial. El resto —ejercicios, audio, conversación y escritura— se abre gratis con tu cuenta.');
  assert.equal(m.FREE_WALL_ACCOUNT_LABEL, 'Crear cuenta gratis y seguir');
  assert.equal(m.FREE_WALL_LOCKED_LABEL, 'Con cuenta');
  // The pass no longer says «continuar la clase»: continuing is free, the pass opens every class for a day.
  assert.equal(m.FREE_WALL_PASS_LABEL, 'Todas las clases 24 h · $1');
  assert.equal(m.DAY_PASS_LINK_LABEL, 'Pase de un día · $1');
  assert.equal(m.FREE_WALL_PLANS_LABEL, 'Ver planes');
  const room = await readFile('app/grammar-classroom/live/LiveClassroom.tsx', 'utf8');
  assert.match(room, /only="daypass" inlineConsent placement="free_class_wall" label=\{FREE_WALL_PASS_LABEL\}/);
  assert.match(room, /href="\/pricing"/);
  assert.match(room, /data-free-wall-account onClick=\{event => openAccount\(event, 'free_class_wall'\)\}>\{FREE_WALL_ACCOUNT_LABEL\}/);
  assert.doesNotMatch(room, /está en PRO|Clase completa en PRO/);
  const page = await readFile('app/grammar-classroom/GrammarPage.tsx', 'utf8');
  assert.match(page, /isFreeLesson\(id\)\?freeWallCut\(loaded\)/);
});

test('the whole free class comes from a server-checked route: any account gets it, a visitor without one does not', async () => {
  const route = await readFile('app/api/grammar/clase-completa/route.ts', 'utf8');
  assert.match(route, /!isFreeLesson\(id\)\) return Response\.json\(\{ error: "not_found" \}, \{ status: 404/);
  assert.match(route, /if \(!signedInFromHeaders\(request\.headers\) && !fullAccessFromHeaders\(request\.headers\)\) return Response\.json\(\{ error: "account_required" \}, \{ status: 401/);
  // The session comes from the headers the Worker recreates after verifying it, never from the browser's own.
  const policy = await readFile('app/access-policy.ts', 'utf8');
  assert.match(policy, /export function signedInFromHeaders\(h: Headers\) \{ return Boolean\(h\.get\('x-chespanish-user-uid'\)\); \}/);
  const worker = await readFile('worker/index.ts', 'utf8');
  assert.match(worker, /pathname==='\/api\/grammar\/clase-completa'/, 'the Worker resolves the session for this route');
  const session = await readFile('app/firebase-session.ts', 'utf8');
  assert.match(session, /headers\.delete\(VERIFIED_UID_HEADER\);/, 'and drops any uid header the browser sent');
  const built = await build({ stdin: { contents: 'export { GET } from "./app/api/grammar/clase-completa/route";', resolveDir: process.cwd() }, bundle: true, write: false, format: 'esm', platform: 'node', loader: { '.json': 'json' } });
  const { GET } = await import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);
  const ask = (id, headers = {}) => GET(new Request(`https://spanishcue.test/api/grammar/clase-completa?id=${id}`, { headers }));
  const [freeId] = m.freeLessonIds.filter(id => id !== 28);
  const visitor = await ask(freeId);
  assert.equal(visitor.status, 401);
  assert.deepEqual(await visitor.json(), { error: 'account_required' });
  assert.equal(visitor.headers.get('cache-control'), 'private, no-store');
  const account = await ask(freeId, { 'x-chespanish-user-uid': 'free-teacher' });
  assert.equal(account.status, 200);
  const lesson = await account.json();
  const whole = await m.loadLiveLesson(freeId);
  assert.equal(lesson.id, freeId);
  assert.equal(lesson.stages.flatMap(s => s.steps).length, whole.stages.flatMap(s => s.steps).length, 'the whole class, not the cut one');
  assert.equal(lesson.pdf, undefined, 'the topic PDF stays PRO');
  const pro = await ask(freeId, { 'x-chespanish-access-level': 'full' });
  assert.equal(pro.status, 200);
  // Only the free classes: a PRO class is not served here to anyone.
  const paid = await ask(351, { 'x-chespanish-user-uid': 'free-teacher', 'x-chespanish-access-level': 'full' });
  assert.equal(paid.status, 404);
});

test('the registration gate on a free class verifies an email account instead of leaving it with an error and no mail', async () => {
  const gate = await readFile('app/marketing/FreeLessonRegistrationGate.tsx', 'utf8');
  // The server opens a session only for a verified address (2026-09-20): the gate sends the mail and waits.
  assert.match(gate, /if \(user\.emailVerified\) return finish\(user\);/);
  assert.match(gate, /delivery = await sendVerificationAndSignOut\(user, locale, intent\);/);
  assert.match(gate, /await enter\(user, created \? "initial" : "resend"\);/);
  assert.match(gate, /if \(!user\.emailVerified\) \{\s+await signOutAndClearSession\(\);\s+throw NOT_VERIFIED_YET;/);
  assert.match(gate, /data-free-lesson-gate-step=\{pending \? "verify" : "form"\}/);
  for (const locale of ['es', 'en']) for (const key of ['verifyTitle', 'verifyBody', 'verifyNext', 'verifyDone', 'verifyResend', 'verifyResent', 'verifyNotYet', 'verifyBack']) {
    assert.match(gate.split(`  ${locale}: {`)[1].split('\n  },')[0], new RegExp(`\\b${key}: "`), `${locale}.${key}`);
  }
  // It never opens a session itself for an unverified address: that rule stays in the session route.
  const session = await readFile('app/api/auth/session/route.ts', 'utf8');
  assert.match(session, /if \(!user\.emailVerified\) \{\s+return Response\.json\(\s+\{\s+error: "Verifica tu email antes de entrar\.",\s+code: "EMAIL_NOT_VERIFIED",/);
  const auth = await readFile('app/ingresar/AuthForm.tsx', 'utf8');
  assert.match(auth, /export async function sendVerificationAndSignOut\(/);
  assert.match(auth, /export async function signOutAndClearSession\(/);
  // The wall's button and the class's «continue where you were» share their names with the gate.
  const shared = await import('../app/marketing/free-lesson-gate.mjs');
  assert.equal(shared.OPEN_REGISTRATION_EVENT, 'spanishcue:open-registration');
  assert.equal(shared.CONTINUE_CLASS_KEY, 'spanishcue:continue-class');
  assert.match(gate, /window\.addEventListener\(OPEN_REGISTRATION_EVENT, onAsk\);/);
  assert.match(gate, /window\.sessionStorage\.setItem\(CONTINUE_CLASS_KEY, String\(lessonId\)\);/);
});
