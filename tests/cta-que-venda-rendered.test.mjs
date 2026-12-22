// «CTA que venda» (Ale, 2026-12-22) against the built Worker (scripts/test-worker.mjs): the pages that receive the
// Google clicks carry the class of their topic beside the title, its button ends inside that class, and the public
// page of that class opens with the way in. Source rules: tests/cta-que-venda.test.mjs.
import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const origin = process.env.CHESPANISH_TEST_ORIGIN || 'http://127.0.0.1:8787';
const get = (path) => fetch(origin + path, { redirect: 'manual' });
async function dom(path) {
  const response = await get(path);
  assert.equal(response.status, 200, path);
  return { response, document: new JSDOM(await response.text()).window.document };
}
const returnTo = (href) => new URL(href, origin).searchParams.get('returnTo');

// One page of each template that Google sends teachers to: exercise, activity, topic, level, format and format by level.
const LANDINGS = ['/material-ele/ejercicio/verbos-reflexivos', '/material-ele/actividad/tu-o-usted', '/material-ele/futuro', '/material-ele/a1', '/material-ele/formatos/comprension-auditiva', '/material-ele/formatos/comprension-auditiva/a1'];
const GUIDE = '/material-ele/guia/actividades-de-reyes-magos-en-clase-de-espanol';

let firstClass;

for (const path of LANDINGS) test(`${path} sells the class of its topic beside the title`, async () => {
  const { document } = await dom(path);
  const hero = document.querySelector('.hero-with-class');
  assert.ok(hero?.querySelector('h1'), 'the title and the class share the first block');
  const cards = document.querySelectorAll('aside.class-offer.class-cta');
  assert.equal(cards.length, 1);
  const card = cards[0];
  assert.ok(hero.contains(card));
  assert.match(card.getAttribute('data-class-offer'), /^\d+$/);
  assert.ok(card.querySelector('.class-offer-cover img[src]'), 'cover');
  // One main button for a visitor who never had the trial: it starts the trial and ends inside this class.
  const go = card.querySelectorAll('a.class-offer-go.trial-cta');
  assert.equal(go.length, 1);
  assert.match(go[0].textContent, /^Abrir esta clase gratis/);
  const classPath = returnTo(go[0].getAttribute('href'));
  assert.match(classPath, /^\/[a-z0-9]/);
  assert.equal(new URL(go[0].getAttribute('href'), origin).pathname, '/prueba');
  // After the trial the pass takes its place; with PRO or a running trial the same card opens the class itself.
  assert.equal(card.querySelector('a.class-offer-go.trial-ended-only').getAttribute('href'), '/pase');
  assert.equal(card.querySelector('a.class-offer-go.class-cta-open').getAttribute('href'), classPath);
  // The class it names is a real PRO class: without access its address answers with the public page, not the class.
  const lesson = await get(classPath);
  assert.equal(lesson.status, 200, classPath);
  assert.equal(lesson.headers.get('x-spanishcue-view'), 'preview', classPath);
  // The general offer under the title and the band that closes the page lead into the same class.
  const inline = document.querySelector('.inline-pro-offer a[href^="/prueba"]');
  assert.equal(returnTo(inline.getAttribute('href')), classPath, 'inline offer');
  const band = [...document.querySelectorAll('a[href^="/prueba"]')].find((link) => /^Probar todas las clases/.test(link.textContent));
  assert.equal(returnTo(band.getAttribute('href')), classPath, 'closing band');
  // No free class is promised without the account, and nothing is typed by hand about prices.
  assert.doesNotMatch(card.textContent, /sin (crear )?cuenta|sin registr/i);
  firstClass ??= { path: classPath, id: card.getAttribute('data-class-offer'), title: card.querySelector('.class-offer-title').textContent };
});

test('a listening page sells a listening class of its level, not a 3D world', async () => {
  const { document } = await dom('/material-ele/formatos/comprension-auditiva/a1');
  const card = document.querySelector('aside.class-offer');
  assert.match(card.querySelector('.class-offer-kicker').textContent, /· A1$/);
  assert.match(card.querySelector('.class-offer-lead').textContent, /^Audio con voces/);
  const { document: grammar } = await dom('/material-ele/futuro');
  assert.match(grammar.querySelector('aside.class-offer .class-offer-lead').textContent, /^Teoría, práctica con corrección/);
});

test('a guide shows the first PRO class it cites beside its title', async () => {
  const { document } = await dom(GUIDE);
  const card = document.querySelector('aside.class-offer[data-placement="guide_hero_class"]');
  assert.ok(card);
  assert.ok(document.querySelector('h1').closest('section').contains(card));
  const classPath = returnTo(card.querySelector('a.class-offer-go.trial-cta').getAttribute('href'));
  assert.equal((await get(classPath)).headers.get('x-spanishcue-view'), 'preview');
});

test('the public page of that class opens with the way in and the class on screen', async () => {
  assert.ok(firstClass, 'a landing page ran first');
  const { response, document } = await dom(firstClass.path);
  assert.equal(response.headers.get('x-spanishcue-view'), 'preview');
  const go = document.querySelector('a.class-wall-go.trial-cta');
  assert.equal(go.getAttribute('href'), `/prueba?returnTo=${encodeURIComponent(firstClass.path)}`);
  assert.match(go.textContent, /^Abrir la clase entera gratis/);
  const media = document.querySelector('figure.class-wall-media');
  const video = media.querySelector('video');
  if (video) { assert.ok(video.hasAttribute('muted')); assert.equal(video.getAttribute('preload'), 'none'); assert.ok(!video.hasAttribute('autoplay')); } else assert.ok(media.querySelector('img[src]'));
  // Both come before the description and before the wall, which keeps every way in.
  const before = (a, b) => Boolean(a.compareDocumentPosition(b) & 4);
  const wall = document.querySelector('[data-muro]');
  assert.ok(before(go, document.querySelector('#clase')));
  assert.ok(before(media, document.querySelector('#clase')));
  assert.ok(before(go, wall));
  assert.ok(wall.querySelector('a[href^="/prueba?returnTo="]'));
  assert.ok(wall.querySelector('a[href="/pricing"]'));
});

test('the trial page shows the class it is about to open, and only a class', async () => {
  assert.ok(firstClass, 'a landing page ran first');
  const { document } = await dom(`/prueba?returnTo=${encodeURIComponent(firstClass.path)}`);
  const wanted = document.querySelector('[data-trial-class]');
  assert.equal(wanted.getAttribute('data-trial-class'), firstClass.id);
  assert.ok(wanted.textContent.includes(firstClass.title));
  assert.ok(wanted.querySelector('img[src]'));
  for (const path of ['/prueba', '/prueba?returnTo=%2Fmaterial-ele', '/prueba?returnTo=https%3A%2F%2Fexample.com%2F']) assert.equal((await dom(path)).document.querySelector('[data-trial-class]'), null, path);
});

test('the free worksheets carry none of it', async () => {
  const { document } = await dom('/material-ele/fichas-gratis');
  assert.equal(document.querySelector('.class-offer, .class-cta, .hero-with-class'), null);
});
