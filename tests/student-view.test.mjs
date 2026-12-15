// Ale, 2026-12-15: «esos no tienen que tener acceso a poner tarjeta». A teacher's student never sees a paid offer.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';

const built = await build({ entryPoints: ['app/marketing/student-view.ts'], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'error' });
const v = await import(`data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`);

test('the student marker is readable, long-lived and only hides marketing', () => {
  assert.match(v.STUDENT_VIEW_SET_COOKIE, /^sc_alumno=1; Path=\/; Secure; SameSite=Lax; Max-Age=\d+$/);
  assert.doesNotMatch(v.STUDENT_VIEW_SET_COOKIE, /HttpOnly/);
  assert.equal(v.hasStudentViewCookie('a=1; sc_alumno=1'), true);
  assert.equal(v.hasStudentViewCookie('sc_alumno=10'), false);
  assert.equal(v.hasStudentViewCookie(null), false);
});

test('the Worker marks every verified student pass and every redeemed link', async () => {
  const worker = await readFile('worker/index.ts', 'utf8');
  assert.match(worker, /\(shareSession \|\| studentPass\) && request\.method === 'GET' && !hasStudentViewCookie/);
  assert.match(worker, /safe\.headers\.append\('Set-Cookie',STUDENT_VIEW_SET_COOKIE\)/);
});

test('the layout hides every paid offer before paint and the offers stay quiet for students', async () => {
  const layout = await readFile('app/layout.tsx', 'utf8');
  assert.match(layout, /__html: STUDENT_VIEW_BOOT/);
  assert.match(v.STUDENT_VIEW_BOOT, /classList\.add\("sc-student"\)/);
  assert.match(v.STUDENT_VIEW_BOOT, /classList\.remove\("has-free-bar"\)/);
  const css = await readFile('app/marketing/marketing.css', 'utf8');
  for (const cls of ['.mk-free-version', '.promo-sticky-bar', '.site-exit', '.ficha-pass-bar', '.end-pro-offer', '.inline-pro-offer', '.bauti', '.ae-upsell', '.checkout-plan-button', 'a[href^="/pricing"]', 'a[href^="/acceso"]']) assert.ok(css.includes(`html.sc-student ${cls}`), cls);
  for (const file of ['PromoStickyBar', 'SiteExitOffer', 'FichaPassBar']) assert.match(await readFile(`app/marketing/${file}.tsx`, 'utf8'), /if \(isStudentView\(\)\) return;/, file);
});

test('autoestudio never sends a student to a payment', async () => {
  const player = await readFile('app/autoestudio/ModulePlayer.tsx', 'utf8');
  assert.match(player, /fullAccess=\{fullAccess \|\| Boolean\(session\)\}/);
  assert.match(player, /nextLocked && session \?/);
  const claim = await readFile('app/autoestudio/claim/ClaimClient.tsx', 'utf8');
  assert.doesNotMatch(claim, /\/acceso/);
});
