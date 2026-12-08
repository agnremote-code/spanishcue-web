// «Arma tu frase» (Ale 2026-12-08): every student builds HIS OWN introduction, always with «yo»,
// from what he picks or types. Pure helpers shared by the slides and the PDF.
import { ageWord, numberWord, type Bloque, type HablaYaContent, type Opcion, type Parte } from './types';

/** What the student chose, by part id: option index, typed text, list of indexes, age or country. */
export type Raw = Record<string, number | string | number[] | { pais: number | null; otro: string } | null | undefined>;
export type Linea = { id: string; es: string; en: string };

export const LETTERS = [...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'];
const pick = (o: Opcion, ella: boolean) => (ella && o.ella ? o.ella : o.es);
const clean = (s: string) => s.replace(/\s+/g, ' ').trim();

/** The letters of the first word of a name with their Spanish names, for the spelling tiles. */
export function letras(name: string, alfabeto: string[]): { letra: string; nombre: string }[] {
  const first = clean(name).split(' ')[0] ?? '';
  return [...first.toUpperCase()].flatMap((ch) => {
    const base = ch === 'Ñ' ? ch : ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const i = LETTERS.indexOf(base);
    return i >= 0 ? [{ letra: base, nombre: alfabeto[i] }] : [];
  });
}

/** «Se escribe: ele, u, ce, a.» for the first word of a name, with the class's own alphabet. */
export function spell(name: string, alfabeto: string[]): string {
  const names = letras(name, alfabeto).map((l) => l.nombre);
  return names.length ? `Se escribe: ${names.join(', ')}.` : '';
}

function list(items: string[]) {
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`;
}

/** The sentence(s) one part produces, or null while the student has not answered it. */
export function lineasDe(part: Parte, bloque: Bloque, raw: Raw, ella: boolean): Linea[] | null {
  const v = raw[part.id];
  switch (part.tipo) {
    case 'chips': {
      if (typeof v !== 'number') return null;
      const o = part.opciones[v];
      return o ? [{ id: part.id, es: pick(o, ella), en: o.en }] : null;
    }
    case 'gustos': {
      if (!Array.isArray(v) || !v.length) return null;
      const chosen = v.map((i) => part.opciones[i]).filter(Boolean);
      return [{ id: part.id, es: `Me gusta ${list(chosen.map((o) => o.es))}.`, en: `I like ${list(chosen.map((o) => o.en)).replace(/ y /, ' and ')}.` }];
    }
    case 'texto': {
      const text = typeof v === 'string' ? clean(v) : '';
      if (!text) return null;
      const out = [{ id: part.id, es: part.plantilla.replace('{x}', text), en: part.en.replace('{x}', text) }];
      if (part.deletrear && bloque.alfabeto) {
        const s = spell(text, bloque.alfabeto);
        if (s) out.push({ id: `${part.id}-deletreo`, es: s, en: 'It is spelt like this.' });
      }
      return out;
    }
    case 'pais': {
      if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
      const { pais, otro } = v;
      const n = typeof pais === 'number' ? bloque.nacionalidades?.[pais] : undefined;
      if (n) return [{ id: part.id, es: `Soy de ${n.pais}. Soy ${ella ? n.ella : n.el}.`, en: `I am from ${n.pais}.` }];
      const other = clean(otro ?? '');
      return other ? [{ id: part.id, es: `Soy de ${other}.`, en: `I am from ${other}.` }] : null;
    }
    case 'edad': {
      if (typeof v !== 'number' || !bloque.numeros) return null;
      if (v < 0) return [{ id: part.id, es: 'Prefiero no decir mi edad.', en: 'I prefer not to say my age.' }];
      return [{ id: part.id, es: `Tengo ${ageWord(v, bloque.numeros)} años.`, en: `I am ${v} years old.` }];
    }
    case 'cantidad': {
      if (typeof v !== 'number' || !bloque.numeros) return null;
      const word = numberWord(v, bloque.numeros).replace(/veintiuno$/, 'veintiún').replace(/ y uno$/, ' y un').replace(/^uno$/, 'un');
      return [{ id: part.id, es: part.plantilla.replace('{n}', word), en: part.en.replace('{n}', String(v)) }];
    }
  }
}

/** The whole introduction in the order of the class, closed with the goodbye. Missing parts are skipped. */
export function presentacion(content: HablaYaContent, raw: Raw, ella: boolean): Linea[] {
  const out: Linea[] = [];
  for (const b of content.bloques) for (const part of b.arma ?? []) out.push(...(lineasDe(part, b, raw, ella) ?? []));
  if (out.length && content.despedida) out.push({ id: 'despedida', ...content.despedida });
  return out;
}

/** How many required parts are answered, for the progress line on «Tu presentación». */
export function avance(content: HablaYaContent, raw: Raw, ella: boolean) {
  const required = content.bloques.flatMap((b) => (b.arma ?? []).filter((p) => !(p.tipo === 'texto' && p.opcional)).map((p) => ({ p, b })));
  return { done: required.filter(({ p, b }) => lineasDe(p, b, raw, ella)).length, total: required.length };
}
