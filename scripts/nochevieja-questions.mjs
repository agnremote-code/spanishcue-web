// Nochevieja: la cuenta atrás a 2027 · every question this class asks the
// student (scene talk, listening open questions and the guests'), checked
// against every question already on the site (scripts/question-index.mjs):
// none may repeat or near-duplicate one. Usage: node scripts/nochevieja-questions.mjs
import { readFileSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { buildIndex, repeats } from './question-index.mjs';

export const OWN_DIRS = ['app/nochevieja-cuenta-atras-2027', 'app/escucha-3d/content/nochevieja'];
const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const es = (v) => (typeof v === 'string' ? v : v?.es ?? '');

export async function classQuestions(root = '.') {
  const out = [];
  for (const level of LEVELS) {
    const scenes = `${root}/app/nochevieja-cuenta-atras-2027/levels/${level.toLowerCase()}.mjs`;
    if (existsSync(scenes)) {
      const mod = (await import(pathToFileURL(scenes).href)).default;
      for (const [id, s] of Object.entries(mod)) for (const q of s.talk ?? []) out.push([es(q), `${level} ${id} talk`]);
    }
    const file = `${root}/app/escucha-3d/content/nochevieja/${level.toLowerCase()}.json`;
    if (existsSync(file)) for (const item of JSON.parse(readFileSync(file, 'utf8')).items) for (const o of item.open ?? []) out.push([o.q, `${level} listening ${item.id} open`]);
  }
  const guests = `${root}/app/nochevieja-cuenta-atras-2027/invitados.mjs`;
  if (existsSync(guests)) {
    const { INVITADOS } = await import(pathToFileURL(guests).href);
    for (const [key, p] of Object.entries(INVITADOS)) for (const k of ['basicAsk', 'midAsk', 'highAsk']) out.push([es(p[k]), `invitados ${key} ${k}`]);
  }
  return out;
}

export async function siteRepeats(root = '.') {
  const index = buildIndex({ root, exclude: OWN_DIRS });
  const problems = [];
  const mine = new Map();
  for (const [q, where] of await classQuestions(root)) {
    const hit = repeats(index, q);
    if (hit) problems.push(`${where}: «${q}» repeats (${hit.score.toFixed(2)}) «${hit.text}» in ${[...hit.where].join(', ')}`);
    const key = q.toLocaleLowerCase('es').trim();
    if (mine.has(key)) problems.push(`${where}: «${q}» is asked twice in this class (also ${mine.get(key)})`); else mine.set(key, where);
  }
  return problems;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const problems = await siteRepeats();
  for (const p of problems) console.error(p);
  console.log(problems.length ? `${problems.length} repeated questions` : 'Nochevieja: no question repeats the site');
  process.exitCode = problems.length ? 1 : 0;
}
