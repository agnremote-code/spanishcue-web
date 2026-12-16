import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { build } from 'esbuild';
import { createRequire } from 'node:module';

// Ale 2026-12-16: going back to the theory and returning wiped every answer of the week.
// Sections unmount when the learner moves; answers must come back exactly as they were left.
const dom = new JSDOM('<div id="root"></div>', { url: 'https://spanishcue.test' });
for (const key of ['window', 'document', 'HTMLElement', 'Event', 'localStorage']) globalThis[key] = dom.window[key];
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const require = createRequire(import.meta.url);
const React = require('react');
const { act } = React;
const { createRoot } = require('react-dom/client');
const built = await build({
  stdin: { resolveDir: process.cwd(), loader: 'tsx', contents: `
    import { useMemo } from 'react';
    import { ExerciseView } from './app/autoestudio/engine/Exercises';
    import { QuizSection, SpeakingSection } from './app/autoestudio/engine/Sections';
    import { copyFor } from './app/autoestudio/engine/copy';
    import { createAnswerStore, answersStorageKey, sameShape } from './app/autoestudio/progress/answers';
    export { sameShape, createAnswerStore };
    const gap = { id: 'a1-01-p1', type: 'gap', prompt: 'Completa', items: [{ q: 'Yo ___ Ana.', answers: [['soy']] }, { q: 'Tú ___ de Chile.', answers: [['eres']] }] };
    const choice = { id: 'a1-01-p2', type: 'choice', prompt: 'Elige', items: [{ q: '¿Ser o estar?', options: ['soy', 'estoy'], answer: 0 }] };
    const open = { id: 'a1-01-p3', type: 'open', prompt: 'Escribe', items: [{ prompt: 'Preséntate', checklist: ['Uso ser'] }] };
    const speaking = { tasks: [{ title: 'Habla', prompt: 'Describe', seconds: 45, selfCheck: ['Explico cada resultado'] }] };
    const quiz = [{ type: 'choice', q: 'Yo ___', options: ['soy', 'eres'], answer: 0 }];
    export default function Week({ show, onFinish }) {
      const saved = useMemo(() => createAnswerStore(window.localStorage, answersStorageKey('local', 'a1-01')), []);
      const ctx = { t: copyFor('es'), showEnglish: false, saved };
      if (show === 'theory') return <p id="theory">Teoría</p>;
      if (show === 'speaking') return <SpeakingSection speaking={speaking} ctx={ctx} />;
      if (show === 'quiz') return <QuizSection items={quiz} ctx={ctx} onFinish={onFinish} />;
      return <div><ExerciseView exercise={gap} ctx={ctx} /><ExerciseView exercise={choice} ctx={ctx} /><ExerciseView exercise={open} ctx={ctx} /></div>;
    }
  ` },
  bundle: true, platform: 'node', format: 'cjs', write: false,
  jsx: 'automatic', external: ['react', 'react-dom', 'next/*'], loader: { '.css': 'empty' },
});
const compiled = { exports: {} };
new Function('require', 'module', 'exports', built.outputFiles[0].text)(require, compiled, compiled.exports);
const Week = compiled.exports.default;

const root = createRoot(document.getElementById('root'));
const show = (props) => act(async () => root.render(React.createElement(Week, props)));
const type = (element, text) => act(() => {
  const proto = element.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(element, text);
  element.dispatchEvent(new Event('input', { bubbles: true }));
});
const click = (element) => act(() => element.dispatchEvent(new window.MouseEvent('click', { bubbles: true })));
const button = (text) => [...document.querySelectorAll('button')].find(b => b.textContent.includes(text));

test('answers, checks, picks, open texts and ticks survive leaving for the theory and coming back', async () => {
  await show({ show: 'practice' });
  const inputs = document.querySelectorAll('.ae-gapline input');
  await type(inputs[0], 'soy');
  await type(inputs[1], 'eres');
  await click(button(copyLabel('check')));
  await click(button('estoy'));
  await type(document.querySelector('.ae-open textarea'), 'Me llamo Ana y soy de Lima.');
  await click(document.querySelector('.ae-open input[type=checkbox]'));

  await show({ show: 'theory' });
  assert.ok(document.getElementById('theory'), 'left the exercises');
  await show({ show: 'practice' });

  const back = document.querySelectorAll('.ae-gapline input');
  assert.equal(back[0].value, 'soy');
  assert.equal(back[1].value, 'eres');
  assert.equal(back[0].className, 'correct', 'the check result is still shown');
  assert.equal(button('estoy').getAttribute('aria-pressed'), 'true', 'the picked option is still picked');
  assert.equal(document.querySelector('.ae-open textarea').value, 'Me llamo Ana y soy de Lima.');
  assert.equal(document.querySelector('.ae-open input[type=checkbox]').checked, true);
});

test('speaking self-checks stay ticked', async () => {
  await show({ show: 'speaking' });
  await click(document.querySelector('.ae-checklist input'));
  await show({ show: 'theory' });
  await show({ show: 'speaking' });
  assert.equal(document.querySelector('.ae-checklist input').checked, true);
});

test('a finished quiz comes back finished and is not scored twice', async () => {
  let finished = 0;
  const onFinish = () => { finished += 1; };
  await show({ show: 'quiz', onFinish });
  await click(button('soy'));
  assert.equal(finished, 1);
  await show({ show: 'theory' });
  await show({ show: 'quiz', onFinish });
  assert.equal(button('soy').getAttribute('aria-pressed'), 'true');
  assert.equal(finished, 1, 'restoring the quiz does not add an attempt');
  await act(() => root.unmount());
});

test('answers saved for an older layout of a week are ignored, not crashed on', () => {
  const { sameShape } = compiled.exports;
  assert.equal(sameShape([['a'], ['b']], [[''], ['']]), true);
  assert.equal(sameShape([['a']], [[''], ['']]), false);
  assert.equal(sameShape([['a', 'b'], ['c']], [[''], ['']]), false);
  assert.equal(sameShape('x', false), false);
  dom.window.close();
});

function copyLabel(key) {
  return { check: 'Comprobar' }[key];
}
