// Every fixed line a «Habla ya» class can read aloud, with the voice that reads it.
// Used by scripts/generate-habla-ya-audio.py (2026-12-09: native recorded voices instead of the device voice).
import { numberWord, ageWord } from '../app/clasicas-ui/habla-ya/types.ts';

export const cleanSpoken = (text) => text.replace(/\([^)]*\)/g, '').replace(/[«»]/g, '').replace(/\s+/g, ' ').trim();

const slug = process.argv[2];
const { CONTENT: c } = await import(`../app/${slug}/content/index.mjs`);
const out = new Map();
const add = (text, voice = 'f') => { const k = text && cleanSpoken(text); if (k && /[\p{L}\p{N}]/u.test(k) && !out.has(k)) out.set(k, voice); };
const cap = (w) => w.replace(/veintiuno$/, 'veintiún').replace(/ y uno$/, ' y un').replace(/^uno$/, 'un');
for (const b of c.bloques) {
  for (const f of b.frases) add(f.es);
  const speakers = [...new Set((b.dialogo ?? []).map((l) => l.quien))];
  for (const l of b.dialogo ?? []) add(l.es, speakers.indexOf(l.quien) % 2 ? 'm' : 'f');
  for (const o of b.ojo) add(o.bien.split(' / ')[0]);
  for (const l of b.alfabeto ?? []) add(l);
  for (const x of b.nacionalidades ?? []) { add(`Soy de ${x.pais}. Soy ${x.el}.`, 'm'); add(`Soy de ${x.pais}. Soy ${x.ella}.`); }
  for (const x of b.profesiones ?? []) { add(`Soy ${x.el}.`, 'm'); add(`Soy ${x.ella}.`); }
  if (b.numeros) { const max = b.numeros.max ?? 100; const step = b.numeros.step ?? 1; for (let n = 0; n <= max; n += step) add(numberWord(n, b.numeros)); }
  for (const p of b.arma ?? []) {
    if (p.tipo === 'chips') for (const o of p.opciones) { add(o.es, o.ella ? 'm' : 'f'); add(o.ella); }
    if (p.tipo === 'edad' && b.numeros) { add('Prefiero no decir mi edad.'); for (let n = 0; n <= 100; n++) add(`Tengo ${ageWord(n, b.numeros)} años.`); }
    if (p.tipo === 'cantidad' && b.numeros) for (let n = p.min; n <= p.max; n += p.step) add(p.plantilla.replace('{n}', cap(numberWord(n, b.numeros))));
    if (p.tipo === 'pais') for (const x of b.nacionalidades ?? []) { add(`Soy de ${x.pais}. Soy ${x.el}.`, 'm'); add(`Soy de ${x.pais}. Soy ${x.ella}.`); }
  }
}
for (const p of c.pasos ?? []) { for (const x of [...(p.calendario?.meses ?? []), ...(p.calendario?.semana ?? [])]) add(x.es); add(p.pregunta.es); for (const e of p.ejemplos) add(e); for (const g of p.opciones ?? []) for (const o of g.items) { add(o.es, o.ella ? 'm' : 'f'); add(o.ella); } }
for (const q of c.ruleta?.preguntas ?? []) add(q.es);
for (const q of c.desafio.preguntas) add(q.es);
add(c.despedida?.es);
console.log(JSON.stringify([...out].map(([text, voice]) => ({ text, voice }))));
