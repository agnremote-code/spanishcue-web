'use client';

// Shared pieces of the escenas engine (2026-12-15): bilingual text, the EN
// switch context and the question deck. Every game format uses them.
import { createContext, useContext, useEffect, useState } from 'react';
import type { Bi, Categoria, LevelId } from '../../conversacion-clasica/types';

export const es = (v: Bi) => (typeof v === 'string' ? v : v.es);
export const en = (v: Bi) => (typeof v === 'string' ? null : v.en);
export const two = (n: number) => String(n).padStart(2, '0');
export const reduced = () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
export const rand = (n: number) => Math.floor(Math.random() * n);

// EN toggle (Ale 2026-12-11): every level, A0 to C2, carries its English, but
// it only shows when the teacher turns «EN» on. Off by default, Spanish only.
export const EnContext = createContext(false);
export const ui = (es: string, en: string): Bi => ({ es, en });

export function Text({ value, as: Tag = 'span', className }: { value: Bi; as?: 'span' | 'p' | 'h2' | 'h3' | 'b'; className?: string }) {
  const on = useContext(EnContext);
  const english = on ? en(value) : null;
  return <Tag className={className}>{es(value)}{english && <small className="es-en" lang="en">{english}</small>}</Tag>;
}

/** Button and label copy: Spanish, with the English underneath only when EN is on. */
export function L({ es: text, en: english }: { es: string; en: string }) {
  const on = useContext(EnContext);
  return <>{text}{on && <small className="es-en es-en-ui" lang="en">{english}</small>}</>;
}

/** One question at a time per category, walking the bank from a random start so a class never opens the same way twice. */
export function useDeck(level: LevelId, cats: Categoria[]) {
  const [seed, setSeed] = useState(0);
  const [turns, setTurns] = useState<Record<number, number>>({});
  // eslint-disable-next-line react-hooks/set-state-in-effect -- random start only after hydration
  useEffect(() => { setSeed(Math.floor(Math.random() * 1000)); }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a new level starts a fresh deck
  useEffect(() => { setTurns({}); }, [level]);
  const question = (c: number) => { const qs = cats[c].questions; return qs[(seed + c + (turns[c] ?? 0)) % qs.length]; };
  const next = (c: number) => setTurns((t) => ({ ...t, [c]: (t[c] ?? 0) + 1 }));
  return { question, next };
}

export type Deck = ReturnType<typeof useDeck>;
