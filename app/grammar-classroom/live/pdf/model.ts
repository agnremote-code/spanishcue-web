import type { Block, ChoiceItem, LiveLesson } from '../types';
import { normalize } from '../hints';
import { optionOrders, tileOrder } from '../order';

/**
 * The downloadable topic sheet of a grammar class (Ale, 2026-12-03): the WHOLE topic of the class, not
 * the page on screen, as a small PDF in the style of his «Verbos de cambio» quick reference. Theory and
 * vocabulary are bilingual (Spanish + English in italics) at every level; exercises come next and the
 * answer key closes the sheet on a page of its own. This module only turns the class data into a plain
 * outline; ./build.ts draws it. English comes from the class itself (`en` fields and the beginner
 * dictionary) and from the sheet's own file (live/pdf-en/g<id>.json: vocabulary + the missing lines).
 */

export type Pair = { es: string; en?: string };
export type PdfExtras = { vocab: { es: string; en: string; note?: string }[]; en: Record<string, string> };

export type TheoryItem =
  | { kind: 'concept'; label: Pair; question: Pair; formula: string[]; meaning: Pair; examples: Pair[]; note?: Pair }
  | { kind: 'compare'; title: Pair; columns: { label: Pair; sentence: Pair; idea: Pair }[] }
  | { kind: 'tip'; title: Pair; text: Pair }
  | { kind: 'table'; title?: Pair; head: string[]; rows: string[][]; note?: Pair }
  | { kind: 'dialogue'; title: Pair; setting: Pair; lines: { who: string; text: Pair }[] }
  | { kind: 'recap'; items: { label: Pair; formula: string; example: string; caption: Pair }[] };

export type Mistake = { wrong: string; right: string; why: Pair };

export type ExerciseItem = {
  /** What the learner reads (Spanish, may carry **bold** / [[marks]]). */
  text: string;
  /** A small line above the item (context, speaker). */
  context?: string;
  /** English gloss of the item when the class has one. */
  en?: string;
  /** Lettered options, when the item is closed. */
  options?: string[];
  /** A line to write on. */
  line?: boolean;
};

export type Exercise = {
  n: number;
  title: Pair;
  instruction: Pair;
  /** Word bank / categories shown before the items. */
  bank?: string[];
  /** A text to read before the items (listening transcript, dialogue). */
  reading?: { title?: string; lines: string[] };
  items: ExerciseItem[];
  /** Free production: no key. */
  open?: { task: string[]; starters?: string[]; words?: string[]; lines: number };
};

export type Answer = { n: number; title: string; lines: string[] };

export type PdfSheet = {
  id: number;
  level: string;
  code?: string;
  title: Pair;
  subtitle: Pair;
  intro: Pair[];
  theory: TheoryItem[];
  mistakes: { title: Pair; items: Mistake[] }[];
  vocab: { es: string; en: string; note?: string }[];
  exercises: Exercise[];
  answers: Answer[];
};

/** Fixed sheet copy, Spanish with its English. */
export const SHEET = {
  kicker: 'SPANISHCUE  /  GRAMÁTICA · GRAMMAR',
  theory: { es: 'Teoría', en: 'Theory' },
  inContext: { es: 'En contexto', en: 'In context' },
  mistakes: { es: 'Errores frecuentes', en: 'Common mistakes' },
  vocab: { es: 'Vocabulario', en: 'Vocabulary' },
  exercises: { es: 'Ejercicios', en: 'Exercises' },
  answers: { es: 'Respuestas', en: 'Answer key' },
  summary: { es: 'Resumen', en: 'Summary' },
  use: { es: 'Uso', en: 'Use' },
  structure: { es: 'Estructura', en: 'Structure' },
  exercise: 'Ejercicio',
  model: { es: 'Modelo', en: 'Model answer' },
  correct: 'Correcta (sin cambios)',
  footer: 'Tendencias generales del español, no reglas absolutas.',
  footerEn: 'General tendencies, not absolute rules.',
  site: 'spanishcue.com',
  instructions: {
    choice: { es: 'Elige la opción correcta.', en: 'Choose the correct option.' },
    fix: { es: '¿Está bien la frase? Si no, corrígela.', en: 'Is the sentence right? If not, correct it.' },
    classify: { es: 'Clasifica cada frase en su grupo.', en: 'Put each sentence in the right group.' },
    chat: { es: 'Completa la conversación con la opción correcta.', en: 'Complete the conversation with the correct option.' },
    build: { es: 'Ordena las palabras para formar la frase.', en: 'Put the words in order to make the sentence.' },
    machine: { es: 'Forma la frase con una palabra de cada grupo.', en: 'Build the sentence with one word from each group.' },
    rewrite: { es: 'Transforma la frase como se indica.', en: 'Rewrite the sentence as shown.' },
    reading: { es: 'Lee el texto y responde.', en: 'Read the text and answer.' },
    talk: { es: 'Responde y conversa. Usa el tema de la clase.', en: 'Answer and talk. Use the grammar of the class.' },
    write: { es: 'Escribe tu texto.', en: 'Write your text.' },
  },
  titles: {
    choice: { es: 'Elige', en: 'Choose' },
    fix: { es: 'Corrige', en: 'Correct' },
    classify: { es: 'Clasifica', en: 'Classify' },
    chat: { es: 'Completa el diálogo', en: 'Complete the dialogue' },
    build: { es: 'Ordena', en: 'Word order' },
    machine: { es: 'Forma frases', en: 'Build sentences' },
    rewrite: { es: 'Transforma', en: 'Rewrite' },
    reading: { es: 'Lectura', en: 'Reading' },
    talk: { es: 'Conversación', en: 'Speaking' },
    write: { es: 'Escritura', en: 'Writing' },
  },
} as const;

const LETTERS = 'abcdefgh';
/** «Comprueba · Check» and similar quick-check titles say nothing on paper: the step title replaces them. */
const GENERIC = /^(comprueba|check|practica|práctica)\b/i;

/** Plain text of inline markup, for the answer key and file names. */
export const plain = (value: string) => value.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[\[([^|\]]+)(?:\|[a-z]+)?\]\]/g, '$1');

/** A title already written «Español · English» is split; otherwise its English is looked up. */
function splitTitle(text: string, find: (es: string) => string | undefined): Pair {
  const at = text.indexOf(' · ');
  if (at > 0) {
    const en = find(text);
    if (en) return { es: text, en };
    return { es: text.slice(0, at), en: text.slice(at + 3) };
  }
  return { es: text, en: find(text) };
}

export function buildSheet(lesson: LiveLesson, extras: PdfExtras | undefined, code?: string): PdfSheet {
  const extra = extras?.en ?? {};
  const own = lesson.english ?? {};
  const find = (es: string | undefined) => (es ? extra[es] ?? own[es] : undefined);
  const pair = (es: string, en?: string): Pair => ({ es, en: en || find(es) });
  const title = (es: string) => splitTitle(es, find);

  const intro: Pair[] = [];
  const theory: TheoryItem[] = [];
  const mistakes: PdfSheet['mistakes'] = [];
  const exercises: Exercise[] = [];
  const answers: Answer[] = [];
  const seen = new Set<string>();
  const once = (key: string) => (seen.has(key) ? false : (seen.add(key), true));

  const addExercise = (ex: Omit<Exercise, 'n'>, key?: string[]) => {
    const n = exercises.length + 1;
    exercises.push({ ...ex, n });
    if (key?.length) answers.push({ n, title: ex.title.es, lines: key });
  };
  // Las opciones salen en el mismo orden que en la clase.
  const choiceItems = (items: ChoiceItem[], key: string[]): ExerciseItem[] => {
    const orders = optionOrders(items.map(item => ({ text: item.prompt, options: item.options, answer: item.answer })));
    return items.map((item, i) => {
      key.push(`${i + 1}. ${LETTERS[orders[i].indexOf(item.answer)]}) ${plain(item.options[item.answer] ?? '')}`);
      return { text: item.prompt, context: item.context, en: item.en, options: orders[i].map(o => item.options[o]) };
    });
  };

  let stageIndex = 0;
  for (const stage of lesson.stages) {
    stageIndex++;
    for (const step of stage.steps) {
      const stepTitle = title(step.title);
      const exTitle = (raw: string | undefined, fallback: Pair) => (raw && !GENERIC.test(raw) ? title(raw) : stepTitle.es && stageIndex > 0 && raw && GENERIC.test(raw) ? stepTitle : fallback);
      for (const b of step.blocks as Block[]) {
        switch (b.kind) {
          case 'lead':
            if (intro.length < 2 && stageIndex === 1 && once(`lead:${b.text}`)) intro.push(pair(b.text, b.en));
            break;
          case 'concept':
            if (once(`concept:${b.label}:${b.meaning}`)) theory.push({
              kind: 'concept', label: pair(b.label), question: pair(b.question, b.en), formula: b.formula,
              meaning: pair(b.meaning), examples: b.examples.map(e => pair(e.es, e.en)), note: b.note ? pair(b.note) : undefined,
            });
            break;
          case 'compare':
            if (once(`compare:${b.title}`)) theory.push({
              kind: 'compare', title: title(b.title),
              columns: b.columns.map(c => ({ label: pair(c.label), sentence: pair(c.sentence, c.en), idea: pair(c.idea) })),
            });
            break;
          case 'tip':
            if (once(`tip:${b.title}`)) theory.push({ kind: 'tip', title: title(b.title), text: pair(b.text, b.en) });
            break;
          case 'table':
            if (once(`table:${b.title ?? ''}:${b.rows.length}:${b.rows[0]?.join('|')}`)) theory.push({
              kind: 'table', title: b.title ? title(b.title) : undefined, head: b.head, rows: b.rows, note: b.note ? pair(b.note) : undefined,
            });
            break;
          case 'explore':
            if (once(`explore:${b.title}`)) theory.push({
              kind: 'dialogue', title: title(b.title), setting: pair(b.setting),
              lines: b.lines.map(l => ({ who: l.who, text: pair(l.text, l.en) })),
            });
            break;
          case 'mistakes':
            if (once(`mistakes:${b.title}:${b.items[0]?.wrong}`)) mistakes.push({
              title: title(b.title), items: b.items.map(m => ({ wrong: m.wrong, right: m.right, why: pair(m.why) })),
            });
            break;
          case 'recap':
            if (once('recap')) theory.push({
              kind: 'recap', items: b.items.map(r => ({ label: pair(r.label), formula: r.formula, example: r.example, caption: pair(r.caption, r.en) })),
            });
            break;
          case 'choice': {
            const key: string[] = [];
            addExercise({ title: exTitle(b.title, SHEET.titles.choice), instruction: SHEET.instructions.choice, items: choiceItems(b.items, key) }, key);
            break;
          }
          case 'fix': {
            const orders = optionOrders(b.items.map(item => item.options ? { text: item.sentence, options: item.options, answer: item.answer ?? 0 } : undefined));
            const key = b.items.map((item, i) => `${i + 1}. ${item.ok ? `${SHEET.correct}` : plain(item.options?.[item.answer ?? 0] ?? '')}`);
            addExercise({
              title: exTitle(b.title, SHEET.titles.fix), instruction: SHEET.instructions.fix,
              items: b.items.map((item, i) => ({ text: item.sentence, options: item.ok || !item.options ? undefined : orders[i].map(o => item.options![o]), line: !item.options })),
            }, key);
            break;
          }
          case 'classify': {
            const label = (id: string) => plain(b.categories.find(c => c.id === id)?.label ?? id);
            addExercise({
              title: exTitle(b.title, SHEET.titles.classify), instruction: SHEET.instructions.classify,
              bank: b.categories.map(c => c.label), items: b.items.map(item => ({ text: item.text })),
            }, b.items.map((item, i) => `${i + 1}. ${label(item.answer)}`));
            break;
          }
          case 'chat-fill': {
            const key: string[] = [];
            let gap = 0;
            const orders = optionOrders(b.lines.map(line => line.options ? { text: line.text, options: line.options, answer: line.answer ?? 0 } : undefined));
            const items = b.lines.map((line, i) => {
              if (line.options && typeof line.answer === 'number') {
                gap++;
                key.push(`${gap}. ${plain(line.options[line.answer])}`);
                return { text: line.text, context: line.who, options: orders[i].map(o => line.options![o]) };
              }
              return { text: line.text, context: line.who };
            });
            addExercise({ title: exTitle(b.title, SHEET.titles.chat), instruction: SHEET.instructions.chat, items }, key);
            break;
          }
          case 'build':
            addExercise({
              title: exTitle(b.title, SHEET.titles.build), instruction: SHEET.instructions.build,
              items: b.items.map(item => ({ text: tileOrder(item.tiles, said => item.accept.some(a => normalize(a) === normalize(said))).map(t => item.tiles[t]).join('  /  '), en: item.en, line: true })),
            }, b.items.map((item, i) => `${i + 1}. ${plain(item.accept[0] ?? '')}`));
            break;
          case 'machine':
            addExercise({
              title: exTitle(b.title, SHEET.titles.machine), instruction: SHEET.instructions.machine,
              bank: b.columns.map(c => `${c.label}: ${c.options.join(' · ')}`),
              items: b.items.map(item => ({ text: item.goal, en: item.en, line: true })),
            }, b.items.map((item, i) => `${i + 1}. ${item.answer.join(' ')}`));
            break;
          case 'rewrite':
            addExercise({
              title: exTitle(b.title, SHEET.titles.rewrite), instruction: SHEET.instructions.rewrite,
              items: b.items.map(item => ({ text: item.prompt, context: item.instruction, line: true })),
            }, b.items.map((item, i) => `${i + 1}. ${plain(item.accept[0] ?? '')}`));
            break;
          case 'listen': {
            const key: string[] = [];
            const items = choiceItems([b.gist, ...b.details], key);
            addExercise({
              title: { es: `${SHEET.titles.reading.es}: ${plain(b.title)}`, en: SHEET.titles.reading.en }, instruction: SHEET.instructions.reading,
              reading: { title: b.channel, lines: b.transcript.split(/\n+/).map(s => s.trim()).filter(Boolean) }, items,
            }, key);
            break;
          }
          case 'talk':
            addExercise({
              title: SHEET.titles.talk, instruction: SHEET.instructions.talk,
              items: b.cards.map(card => ({ text: card.q, context: card.followUps.length ? card.followUps.join(' · ') : undefined })),
            });
            break;
          case 'write':
            addExercise({
              title: title(b.title), instruction: SHEET.instructions.write, items: [],
              reading: { lines: [b.situation] },
              open: { task: b.task, starters: b.starters, words: b.words, lines: Math.min(12, Math.max(6, Math.round(b.minWords / 10))) },
            }, [`${SHEET.model.es} · ${SHEET.model.en}:`, plain(b.model)]);
            break;
          default:
            break;
        }
      }
    }
  }

  return {
    id: lesson.id, level: lesson.level, code,
    title: pair(lesson.title), subtitle: pair(lesson.subtitle),
    intro, theory, mistakes, vocab: extras?.vocab ?? [], exercises, answers,
  };
}


/** Every Spanish line of the theory that the sheet shows with English; what has none is missing. */
export function missingEnglish(sheet: PdfSheet): string[] {
  const out = new Set<string>();
  const need = (p: Pair | undefined) => { if (p && p.es && !p.en && /[a-záéíóúñ]/i.test(p.es) && !isFormOnly(p.es) && !carriesEnglish(p.es)) out.add(p.es); };
  sheet.intro.forEach(need);
  need(sheet.title); need(sheet.subtitle);
  for (const t of sheet.theory) {
    switch (t.kind) {
      case 'concept': need(t.label); need(t.question); need(t.meaning); t.examples.forEach(need); need(t.note); break;
      case 'compare': need(t.title); t.columns.forEach(c => { need(c.label); need(c.sentence); need(c.idea); }); break;
      case 'tip': need(t.title); need(t.text); break;
      case 'table': need(t.title); need(t.note); break;
      case 'dialogue': need(t.title); need(t.setting); t.lines.forEach(l => need(l.text)); break;
      case 'recap': t.items.forEach(r => { need(r.label); need(r.caption); }); break;
    }
  }
  for (const m of sheet.mistakes) { need(m.title); m.items.forEach(i => need(i.why)); }
  return [...out];
}

/** Labels that are only Spanish forms («HACERSE», «PONERSE / QUEDARSE») need no English. */
function isFormOnly(text: string) {
  const t = plain(text).trim();
  return t.length <= 40 && t === t.toUpperCase() && !/[.?!:]/.test(t) && t.split(/\s+/).length <= 4;
}

const EN_WORD = /\b(the|is|are|a|an|to|and|or|not|with|without|of|for|in|on|at|by|from|you|your|he|she|it|we|they|i|my|his|her|him|this|that|what|when|where|who|how|which|one|two|does|do|still|always|never|after|before|only|here|there|be|has|have|goes|needs|stays|add|write|drop|every|day|plural|accent|like|already|says|whose|options|clue|faces|street|morning|afternoon|evening|night|calls|phones)\b/gi;
const ES_WORD = /\b(el|la|los|las|es|y|que|del|una|un|para|por|con|se|su|sus|lleva|va|son|está|están)\b/gi;
const count = (re: RegExp, text: string) => (text.match(re) ?? []).length;
/** Lines the class already writes in both languages: «Texto. (English.)» or «LABEL · english». */
export function carriesEnglish(text: string) {
  const t = plain(text).trim();
  const paren = t.match(/\(([^()]+)\)[.!?]?$/);
  if (paren && paren[1].trim().split(/\s+/).length >= 2 && count(EN_WORD, paren[1]) >= 1 && count(EN_WORD, paren[1]) >= count(ES_WORD, paren[1])) return true;
  const dot = t.lastIndexOf(' · ');
  if (dot > 0) {
    const right = t.slice(dot + 3);
    if (!/[áéíóúñ¿¡]/i.test(right) && (count(EN_WORD, right) > count(ES_WORD, right) || (right === right.toLowerCase() && /[a-z]/.test(right) && count(ES_WORD, right) === 0))) return true;
  }
  return false;
}
