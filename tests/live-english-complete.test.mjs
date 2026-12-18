// EN toggle in live grammar classes: the English must cover the whole Spanish line.
// Ale (2026-12-02) saw «La rutina de Nora» show only the last sentence of a two-sentence
// paragraph, and a «habits and routines» gloss out of line with its label pill.
import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
await build({ entryPoints: ['app/grammar-classroom/live/registry.ts', 'app/grammar-classroom/live/Rich.tsx'], bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', external: ['react', 'react-dom', 'three'], loader: { '.css': 'empty', '.webp': 'empty', '.png': 'empty', '.mp3': 'empty', '.svg': 'empty', '.jpg': 'empty' }, outdir: 'node_modules/.cache/live-english', logLevel: 'error' });
const { getLiveLesson, liveLessonIds } = require('../node_modules/.cache/live-english/registry.js');
const { englishFor } = require('../node_modules/.cache/live-english/Rich.js');

const lessons = liveLessonIds.map(getLiveLesson);
const bilingual = lessons.filter((lesson) => lesson.english);
const strip = (s) => s.replace(/\[\[([^|\]]+)(\|[^\]]*)?\]\]/g, '$1').replace(/\*\*/g, '');
const ES_FN = /(^|[^\p{L}])(el|la|los|las|es|de|del|que|y|un|una|con|por|para|no|en|está|son|hay|yo|tu|tú|mi|se|me|te)(?=[^\p{L}]|$)/iu;
const EN_FN = /(^|[^\p{L}])(the|is|am|are|my|your|we|you|I|it|to|on|in|with|without|at|do|does|can|this|there|of|a|an)(?=[^\p{L}]|$)/u;
const tail = (s) => (s.match(/\(([^()]*)\)[.!?]?\s*$/) || [])[1];
/** The Spanish line already carries its English (« · English», a trailing gloss in brackets, or it is an English prompt). */
const carriesEnglish = (s) => {
  const t = tail(s);
  const body = strip(s).replace(/\((tú|usted|vos|ustedes)\)\s*$/, '');
  return / · /.test(s)
    || /\([^()]*\)/.test(s) && [...s.matchAll(/\(([^()]*)\)/g)].some((m) => EN_FN.test(m[1]))
    || t !== undefined && !/[áéíóúñ¿¡]/i.test(t)
    || /\b(the|is|are|faces|means|sometimes)\b/.test(s) && /[=:.] /.test(s)
    || EN_FN.test(body) && !ES_FN.test(body);
};

test('the lesson dictionary (full translation) wins over an older short `en` helper', () => {
  const dict = { 'Uno. Dos.': 'One. Two.' };
  assert.equal(englishFor(dict, 'Uno. Dos.', 'Two.'), 'One. Two.');
  assert.equal(englishFor(dict, 'Tres.', 'Three.'), 'Three.');
  assert.equal(englishFor(undefined, 'Uno. Dos.', 'Two.'), 'Two.');
  assert.equal(englishFor(dict, undefined, 'Own only'), 'Own only');
  assert.equal(englishFor(undefined, 'Siguiente', undefined), 'Next');
});

test('«La rutina de Nora» shows the whole paragraph in English', () => {
  const lesson = getLiveLesson(140);
  const lead = lesson.stages.flatMap((s) => s.steps).find((s) => s.title === 'La rutina de Nora').blocks.find((b) => b.kind === 'lead');
  const line = englishFor(lesson.english, lead.text, lead.en);
  assert.match(line, /Nora works in a bookshop/);
  assert.match(line, /opens the shop at nine/);
  assert.match(line, /we use the \*\*present\*\*/);
});

test('every sentence of the A0–A1 bilingual classes has English when EN is on', () => {
  const KEYS = new Set(['text', 'meaning', 'note', 'question', 'prompt', 'why', 'goal', 'instruction', 'self', 'teacher', 'both', 'context', 'situation', 'setting', 'q', 'followUps', 'hint', 'example', 'idea', 'sentence', 'caption', 'before', 'task', 'transcript', 'model', 'wrong', 'right', 'title']);
  const missing = [];
  for (const lesson of bilingual) {
    const walk = (node, key, ownEn) => {
      if (Array.isArray(node)) return node.forEach((child) => walk(child, key, false));
      if (node && typeof node === 'object') { for (const [k, v] of Object.entries(node)) if (k !== 'en' && k !== 'english') walk(v, k, typeof node.en === 'string'); return; }
      if (typeof node !== 'string' || !KEYS.has(key) || ownEn) return;
      if (strip(node).split(/\s+/).length < 2 || !/\p{L}/u.test(node)) return;
      if (/ \+ /.test(node)) return; // formulas such as «de + el aeropuerto» stay Spanish
      if (lesson.english[node] || carriesEnglish(node)) return;
      if (/\(|·/.test(node) || !(ES_FN.test(strip(node)) || /[áéíóúñ¿¡]/i.test(node))) return; // bilingual or not Spanish
      missing.push(`${lesson.id} ${key}: ${node}`);
    };
    walk(lesson, 'root', false);
  }
  assert.deepEqual(missing, []);
});

const SPANISH = /[áéíóúñ¿¡]|(^|[^\p{L}])(está|soy|estoy|vengo|voy|pongo|hago|salgo|del|los|las|que|con|para|por|una|es|el|la)(?=[^\p{L}]|$)/iu;
const EN_WORD = /(^|[^\p{L}])(the|is|it|its|you|I|we|they|and|or|to|of|in|on|at|with|my|your|don't|pleases|like|says|means)(?=[^\p{L}]|$)/iu;

test('dictionary English is not shifted onto the neighbouring Spanish line', () => {
  const shifted = [];
  for (const lesson of bilingual) {
    for (const [es, en] of Object.entries(lesson.english)) {
      // A Spanish citation in the English («...») must come from its own Spanish line.
      for (const [, quote] of strip(en).matchAll(/«([^»]+)»/g)) {
        if (!es.includes('«') && SPANISH.test(quote) && !EN_WORD.test(quote) && !strip(es).toLowerCase().includes(quote.toLowerCase().replace(/[.?!…]+$/, ''))) shifted.push(`${lesson.id}: ${es} → ${en}`);
      }
      // A one-word option must not carry a whole sentence.
      if (!/\s/.test(es.trim()) && /(___|[.?!])$/.test(strip(en).trim()) && strip(en).split(/\s+/).length > 3) shifted.push(`${lesson.id}: ${es} → ${en}`);
    }
  }
  assert.deepEqual(shifted, []);
});

test('the English of a multi-sentence Spanish line keeps every sentence', () => {
  const sentences = (s) => (strip(s).replace(/\b(Sr|Sra|Mr|Mrs|Ms|Dr|etc)\./g, '$1').match(/[^.!?…]+[.!?…]+["»”’)]*/g) || []).filter((x) => /\p{L}{2,}/u.test(x) && x.trim().split(/\s+/).length > 2).length;
  const short = [];
  for (const lesson of bilingual) {
    for (const [es, en] of Object.entries(lesson.english)) {
      if (carriesEnglish(es) || strip(es).includes(strip(en).replace(/[.?!]$/, ''))) continue;
      if ((strip(es).match(/[^.!?…]+[.!?…]+/g) || []).some((x) => EN_WORD.test(x) && !SPANISH.test(x))) continue; // Spanish line with its English inline
      const words = (x) => strip(x).split(/\s+/).length;
      if (sentences(es) >= 2 && sentences(en) < sentences(es) && words(en) < words(es) * 0.6) short.push(`${lesson.id}: ${es} → ${en}`);
    }
  }
  assert.deepEqual(short, []);
});

test('a label gloss sits beside its pill, not under a dashed rule', () => {
  const blocks = readFileSync('app/grammar-classroom/live/Blocks.tsx', 'utf8');
  assert.match(blocks, /<span className="gl-badge">\{block\.label\}<\/span><English of=\{block\.label\} text=\{block\.en\} gloss \/>/);
  assert.match(blocks, /<span className="gl-badge">\{item\.label\}<\/span><English of=\{item\.label\} text=\{item\.en\} gloss \/>/);
  const css = readFileSync('app/grammar-classroom/live/live.css', 'utf8');
  const rule = css.match(/\.gl-en-gloss\{([^}]*)\}/)?.[1] ?? '';
  assert.match(rule, /border:0/);
  assert.match(rule, /margin:0/);
});

test('English never gives the answer away on option buttons (Ale 2026-12-18)', () => {
  const blocks = readFileSync('app/grammar-classroom/live/Blocks.tsx', 'utf8');
  // «¿Cómo se corrige?»: correction options carry no English; the right one is translated only once solved.
  const fix = blocks.slice(blocks.indexOf('function Fix('), blocks.indexOf('function ChatFill('));
  assert.match(fix, /data-fix=\{o\}[^\n]*>\{option\}<\/button>/);
  assert.match(fix, /\{fixed && <English of=\{right\} \/>\}/);
  // Choice, chat gaps and the machine translate options only when every option has English.
  assert.doesNotMatch(blocks, />\{option\}<English of=\{option\} tight \/>/);
  assert.equal((blocks.match(/\{option\}\{(optionsEn|allEnglish\([^)]*\)) && <English of=\{option\} tight \/>\}/g) || []).length, 3);
});
