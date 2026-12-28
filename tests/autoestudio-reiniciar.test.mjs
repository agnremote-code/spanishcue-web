import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM, VirtualConsole } from 'jsdom';
import { build } from 'esbuild';
import { createRequire } from 'node:module';

// Evelyn Sosa (PRO teacher), 2026-12-25: once a week was done there was no way to start it again,
// nor to use it with several students without saving. Learners on a teacher's link keep Ale's
// 2026-12-16 rule: nothing they did may disappear.
const dom = new JSDOM('<div id="root"></div>', { url: 'https://spanishcue.test/autoestudio/a1/semana-1', virtualConsole: new VirtualConsole() });
globalThis.self = dom.window;
for (const key of ['window', 'document', 'HTMLElement', 'HTMLInputElement', 'HTMLTextAreaElement', 'Event', 'localStorage']) globalThis[key] = dom.window[key];
Object.defineProperty(globalThis, 'navigator', { value: dom.window.navigator, configurable: true });
dom.window.HTMLElement.prototype.scrollIntoView = function () {};
dom.window.scrollTo = () => {};
dom.window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const calls = [];
const session = { passId: 'p1', learnerId: 'l1', level: 'a1', alias: 'Ana', revision: 1 };
globalThis.fetch = async (url, init) => {
  calls.push({ url: String(url), method: init?.method ?? 'GET' });
  return new Response(JSON.stringify({ session, progress: { version: 1, modules: {} } }), { status: 200 });
};
const require = createRequire(import.meta.url);
const React = require('react');
const { act } = React;
const { createRoot } = require('react-dom/client');
const built = await build({
  stdin: { resolveDir: process.cwd(), loader: 'tsx', contents: `
    import ModulePlayer from './app/autoestudio/ModulePlayer';
    import { LocaleProvider } from './app/i18n/LocaleProvider';
    import { findModule } from './app/autoestudio/curriculum/course';
    const mod = findModule('a1', 'semana-1')!;
    const level = { id: 'a1', code: 'A1', name: 'Acceso', color: '#075de7', mascot: '/m.webp', support: 'es' };
    export default function Week(props) {
      return <LocaleProvider initialLocale="es"><ModulePlayer module={mod} level={level as never} objectives={[]} previous={null} next={null} related={[]} nextLocked={false} {...props} /></LocaleProvider>;
    }
  ` },
  bundle: true, platform: 'node', format: 'cjs', write: false,
  jsx: 'automatic', external: ['react', 'react-dom', 'next/*'], loader: { '.css': 'empty' },
});
const compiled = { exports: {} };
new Function('require', 'module', 'exports', built.outputFiles[0].text)(require, compiled, compiled.exports);
const Week = compiled.exports.default;

const PROGRESS = 'spanishcue.autoestudio.progress.v1';
const ANSWERS = 'spanishcue.autoestudio.answers.v1.local.a1-01';
let root;
const settle = () => act(async () => { await new Promise(r => setTimeout(r, 5)); });
async function open(props) {
  if (root) await act(async () => root.unmount());
  window.history.replaceState(null, '', '/autoestudio/a1/semana-1');
  root = createRoot(document.getElementById('root'));
  await act(async () => root.render(React.createElement(Week, props)));
  await settle();
}
const click = async (element) => { assert.ok(element, 'element to click'); await act(async () => element.click()); await settle(); };
const button = (text) => [...document.querySelectorAll('button')].find(b => b.textContent.includes(text));
const goTo = (position) => click(document.querySelectorAll('.ae-stations ol button')[position]);
const input = () => document.querySelector('.ae-stage-body .ae-gapline input');
const type = (element, text) => act(async () => {
  const proto = element.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(element, text);
  element.dispatchEvent(new Event('input', { bubbles: true }));
});
const stored = () => ({ progress: localStorage.getItem(PROGRESS), answers: localStorage.getItem(ANSWERS) });
const GRAMMAR = 2, WRITING = 8;

test('restart this stage empties only that stage', async () => {
  localStorage.clear();
  await open({ fullAccess: true });
  await goTo(WRITING);
  await type(document.querySelector('.ae-editor textarea'), 'Me llamo Ana.');
  await goTo(GRAMMAR);
  await type(input(), 'soy');
  await click(document.querySelector('.ae-stage-foot .ae-primary'));
  await goTo(GRAMMAR);
  assert.equal(input().value, 'soy', 'still saved by default');
  await click(button('Reiniciar esta etapa'));
  assert.equal(input().value, '');
  assert.equal(JSON.parse(localStorage.getItem(PROGRESS)).modules['a1-01'].sections.grammar, undefined);
  await goTo(WRITING);
  assert.equal(document.querySelector('.ae-editor textarea').value, 'Me llamo Ana.', 'other stages stay');
});

test('restart the week asks first, clears this week and keeps the others', async () => {
  const before = JSON.parse(localStorage.getItem(PROGRESS));
  before.modules['a1-02'] = { startedAt: '2026-12-01T00:00:00.000Z', sections: { goal: '2026-12-01T00:00:00.000Z' } };
  localStorage.setItem(PROGRESS, JSON.stringify(before));
  await open({ fullAccess: false });
  assert.equal(button('Modo clase'), undefined, 'class mode is for PRO teachers');
  await goTo(GRAMMAR);
  await type(input(), 'soy');
  await click(button('Reiniciar la semana'));
  assert.equal(input().value, 'soy', 'nothing is lost before confirming');
  await click(button('Sí, reiniciar'));
  await goTo(GRAMMAR);
  assert.equal(input().value, '');
  await goTo(WRITING);
  assert.equal(document.querySelector('.ae-editor textarea').value, '');
  const after = JSON.parse(localStorage.getItem(PROGRESS)).modules;
  assert.deepEqual(after['a1-01'].sections, {});
  assert.deepEqual(after['a1-02'], before.modules['a1-02']);
});

test('class mode starts empty every time, saves nothing and leaves the saved progress alone', async () => {
  await goTo(GRAMMAR);
  await type(input(), 'guardado');
  await open({ fullAccess: true });
  const before = stored();
  await goTo(GRAMMAR);
  const saved = stored();
  assert.equal(saved.answers, before.answers);
  await click(button('Modo clase'));
  assert.equal(input().value, '', 'starts empty, on the same stage');
  await type(input(), 'alumno 1');
  await goTo(1);
  await goTo(GRAMMAR);
  assert.equal(input().value, 'alumno 1', 'kept while the class lasts');
  await open({ fullAccess: true });
  await goTo(GRAMMAR);
  assert.equal(input().value, '', 'empty again for the next student');
  assert.deepEqual(stored(), saved, 'nothing written');
  await click(button('Modo clase'));
  assert.equal(input().value, 'guardado', 'the saved progress is back');
});

test('a learner on a teacher link never sees a restart, even if class mode was on in that browser', async () => {
  localStorage.setItem('spanishcue.autoestudio.class-mode.v1', '1');
  await open({ fullAccess: false, session });
  assert.equal(document.querySelector('.ae-restart'), null);
  await goTo(GRAMMAR);
  await type(input(), 'soy');
  await open({ fullAccess: false, session });
  await goTo(GRAMMAR);
  assert.equal(input().value, 'soy');
});

test('a teacher inside a student link can practise in class mode without writing to the student', async () => {
  await open({ fullAccess: true, session });
  assert.equal(button('Reiniciar la semana'), undefined, 'the synced progress of the student cannot be wiped');
  await click(button('Modo clase'));
  await new Promise(r => setTimeout(r, 600));
  calls.length = 0;
  await goTo(GRAMMAR);
  await type(input(), 'mal');
  for (const b of [...document.querySelectorAll('.ae-stage-body button')].filter(b => !b.disabled)) if (b.isConnected) await act(async () => b.click());
  await click(document.querySelector('.ae-stage-foot .ae-primary'));
  await new Promise(r => setTimeout(r, 600));
  assert.deepEqual(calls.filter(c => c.method !== 'GET'), []);
  assert.ok(button('Reiniciar la semana'));
  await act(async () => root.unmount());
  dom.window.close();
});
