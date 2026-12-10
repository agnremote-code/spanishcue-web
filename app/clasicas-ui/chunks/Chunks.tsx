'use client';

// «Learn with Chunks» (Ale 2026-12-10): a premium series inside PRO built on the lexical
// approach. Michael Lewis (The Lexical Approach, 1993) and Cambridge Papers in ELT «Chunks»
// (2019): learners store language as ready-made blocks, so a class follows the cycle
// listen first → notice the chunks → repeat them aloud (shadowing) → rebuild them →
// choose them in context → retrieve them from memory → use them in their own speech,
// and ends with a spaced review plan (tomorrow, in 3 days, in a week).
// Visual brief: the «Habla ya 1 · Presentarte» look Ale loves (one huge idea per slide,
// audio on every phrase, slides that slide), made more premium: every chunk is drawn as one
// solid block, never as loose words.
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ClassicTopBar } from '../TopBar';
import { fill, spokenChunk, unmark, SLOT, type Bi, type Chunk, type ChunksContent, type ChunksMeta, type Linea } from './types';
import { chime, loadClips, speak, speakAll, stopAll } from './voz';
import '../clasicas.css';
import './chunks.css';

type Slide =
  | { kind: 'portada' } | { kind: 'escucha' } | { kind: 'chunk'; i: number }
  | { kind: 'arma' } | { kind: 'completa' } | { kind: 'recupera' } | { kind: 'tareas' } | { kind: 'charla' } | { kind: 'repaso' };

const STEPS: { kind: Slide['kind'][]; n: string; label: Bi }[] = [
  { kind: ['escucha'], n: '1', label: { es: 'Escucha', en: 'Listen' } },
  { kind: ['chunk'], n: '2', label: { es: 'Fíjate y repite', en: 'Notice & repeat' } },
  { kind: ['arma'], n: '3', label: { es: 'Arma', en: 'Build' } },
  { kind: ['completa'], n: '4', label: { es: 'Elige', en: 'Choose' } },
  { kind: ['recupera'], n: '5', label: { es: 'Recuerda', en: 'Recall' } },
  { kind: ['tareas'], n: '6', label: { es: 'Úsalo', en: 'Use it' } },
  { kind: ['charla'], n: '7', label: { es: 'Charla', en: 'Talk' } },
];

const reduced = () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

/** Deterministic shuffle (same on the server and in the browser) that never returns the original order. */
function mix<T>(items: T[], seed: number): T[] {
  if (items.length < 2) return items;
  const out = items.map((v, k) => ({ v, k: (k * 7 + seed * 3 + 5) % 11 + k / 100 }));
  out.sort((a, b) => a.k - b.k);
  const result = out.map((x) => x.v);
  return result.every((v, k) => v === items[k]) ? [...items.slice(1), items[0]] : result;
}

function T({ v, en, as: Tag = 'span', className }: { v: Bi; en: boolean; as?: 'span' | 'p' | 'h2' | 'h3' | 'li'; className?: string }) {
  return <Tag className={className}>{v.es}{en && <small className="ck-en" lang="en">{v.en}</small>}</Tag>;
}

function Say({ text, big }: { text: string; big?: boolean }) {
  return <button type="button" className={`ck-say${big ? ' is-big' : ''}`} onClick={(e) => { e.stopPropagation(); void speak(text); }} aria-label={`Escuchar: ${text}`} title="Escuchar">🔊</button>;
}

/** The chunk drawn as ONE block. An open slot is a dashed gap that the chosen filler slides into. */
function Block({ text, filler, size = 'xl' }: { text: string; filler?: string | null; size?: 'xl' | 'md' | 'sm' }) {
  if (!text.includes(SLOT)) return <span className={`ck-block is-${size}`}>{text}</span>;
  const [a, b] = text.split(SLOT);
  const tail = b.trim();
  const punct = /^[.!?…,]+$/.test(tail);
  return <span className={`ck-block is-${size} has-slot`}>
    {a.trim() && <span className="ck-fixed">{a.trim()}</span>}
    <span className="ck-slot-wrap"><span className={`ck-slot${filler ? ' is-filled' : ''}`} key={filler ?? ''}>{filler ?? '…'}</span>{punct && <span className="ck-fixed">{tail}</span>}</span>
    {tail && !punct && <span className="ck-fixed">{tail}</span>}
  </span>;
}

/** A dialogue line with the lesson's chunks highlighted when «noticing» is on. */
function Marked({ line, on }: { line: string; on: boolean }) {
  const parts = line.split(/(\[\[.*?\]\])/g).filter(Boolean);
  return <>{parts.map((p, k) => p.startsWith('[[') ? <mark key={k} className={on ? 'is-on' : ''}>{p.slice(2, -2)}</mark> : <span key={k}>{p}</span>)}</>;
}

function Escucha({ d, en }: { d: ChunksContent['dialogo']; en: boolean }) {
  const [notice, setNotice] = useState(false);
  const [now, setNow] = useState(-1);
  const speakers = useMemo(() => [...new Set(d.lineas.map((l) => l.quien))], [d.lineas]);
  const count = d.lineas.reduce((n, l) => n + (l.es.match(/\[\[/g)?.length ?? 0), 0);
  const play = (lines: Linea[]) => speakAll(lines.map((l) => unmark(l.es)), setNow);
  return <div className="ck-listen">
    <div className="ck-row">
      <button type="button" className="ck-btn is-big" onClick={() => play(d.lineas)}>▶ Escuchar la charla</button>
      <button type="button" className={`ck-btn ${notice ? '' : 'is-ghost'}`} aria-pressed={notice} onClick={() => setNotice((v) => !v)}>{notice ? `✨ ${count} chunks marcados` : '🔍 Fíjate en los chunks'}</button>
    </div>
    <ol className={`ck-dialog${notice ? ' is-notice' : ''}`}>
      {d.lineas.map((l, k) => <li key={k} className={`${speakers.indexOf(l.quien) % 2 ? 'is-right' : ''}${now === k ? ' is-now' : ''}`}>
        <span className="ck-who">{l.quien}</span>
        <button type="button" className="ck-bubble" onClick={() => { setNow(k); void speak(unmark(l.es)).then(() => setNow(-1)); }}>
          <Marked line={l.es} on={notice} />{en && <small className="ck-en" lang="en">{l.en}</small>}
        </button>
      </li>)}
    </ol>
  </div>;
}

/** Listen, then the screen gives the student three seconds to say it aloud (shadowing). */
function useShadow() {
  const [phase, setPhase] = useState<'idle' | 'listen' | 'you'>('idle');
  const timer = useRef<number | null>(null);
  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);
  const run = useCallback((text: string) => {
    if (timer.current) window.clearTimeout(timer.current);
    setPhase('listen');
    void speak(text).then(() => {
      setPhase('you');
      timer.current = window.setTimeout(() => setPhase('idle'), 3200);
    });
  }, []);
  return { phase, run };
}

function ChunkSlide({ c, i, total, en }: { c: Chunk; i: number; total: number; en: boolean }) {
  const [pick, setPick] = useState<number | null>(null);
  const shadow = useShadow();
  const filler = pick !== null && c.huecos ? c.huecos[pick] : null;
  const whole = filler ? fill(c.es, filler.es) : spokenChunk(c.es);
  return <div className="ck-panel ck-chunk">
    <div className="ck-chunk-head">
      <p className="ck-tag">Chunk {String(i + 1).padStart(2, '0')} <span>/ {total}</span></p>
      {c.huecos && <p className="ck-type">Plantilla · cambia el final</p>}
    </div>
    <div className="ck-hero">
      <h2 className="ck-hero-chunk" lang="es"><Block text={c.es} filler={filler?.es} /></h2>
      <p className="ck-gloss" lang="en">= {filler ? filler.en : c.en}</p>
      <div className="ck-row">
        <button type="button" className="ck-btn is-big" onClick={() => void speak(whole)}>🔊 Escuchar</button>
        <button type="button" className={`ck-btn is-ghost ck-shadow is-${shadow.phase}`} onClick={() => shadow.run(whole)} disabled={shadow.phase === 'listen'}>
          {shadow.phase === 'listen' ? '👂 Escucha…' : shadow.phase === 'you' ? '🎙 ¡Tu turno! Dilo en voz alta' : '🎙 Repite conmigo'}
        </button>
      </div>
      {c.huecos && <div className="ck-fillers">
        <p className="ck-kicker">Cambia el final y escúchalo</p>
        <div className="ck-chips">{c.huecos.map((h, k) => <button type="button" key={h.es} aria-pressed={pick === k} className={`ck-chip${pick === k ? ' is-on' : ''}`} onClick={() => { setPick(k); void speak(fill(c.es, h.es)); }}>{h.es}</button>)}</div>
      </div>}
    </div>
    <div className="ck-side">
      <div className="ck-card"><p className="ck-kicker">Cuándo se usa</p><T v={c.uso} en={en} as="p" className="ck-use" /></div>
      <div className="ck-card">
        <p className="ck-kicker">Así suena</p>
        <ul className="ck-examples">{c.ejemplos.map((e) => <li key={e.es}><Say text={e.es} /><span>{e.es}{en && <small className="ck-en" lang="en">{e.en}</small>}</span></li>)}</ul>
      </div>
      {c.ojo && <div className="ck-card is-ojo">
        <p className="ck-kicker">Ojo: suena a traducción</p>
        <p className="ck-bad">✗ {c.ojo.mal}</p>
        <p className="ck-good">✓ {c.huecos ? fill(c.es, c.huecos[0].es) : c.es.replace(/\s*___\s*/g, ' ')}</p>
        <T v={c.ojo.por} en={en} as="p" className="ck-why" />
      </div>}
    </div>
  </div>;
}

function Arma({ items, en }: { items: Bi[]; en: boolean }) {
  const [at, setAt] = useState(0);
  const [placed, setPlaced] = useState<number[]>([]);
  const [state, setState] = useState<'' | 'ok' | 'bad'>('');
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));
  const pieces = useMemo(() => items[at].es.split('|').map((p) => p.trim()), [items, at]);
  const order = useMemo(() => mix(pieces.map((_, k) => k), at + 1), [pieces, at]);
  const sentence = pieces.join(' ');
  function place(k: number) {
    if (state === 'ok' || placed.includes(k)) return;
    const next = [...placed, k];
    setPlaced(next);
    if (next.length === pieces.length) {
      const ok = next.every((v, n) => pieces[v] === pieces[n]);
      setState(ok ? 'ok' : 'bad');
      chime(ok);
      if (ok) { setDone((d) => d.map((v, n) => (n === at ? true : v))); window.setTimeout(() => void speak(sentence), 350); }
    }
  }
  const goTo = (n: number) => { setAt(n); setPlaced([]); setState(''); };
  return <div className="ck-build">
    <div className="ck-dots">{items.map((_, n) => <button type="button" key={n} className={`${n === at ? 'is-on' : ''}${done[n] ? ' is-done' : ''}`} onClick={() => goTo(n)} aria-label={`Frase ${n + 1}`}>{done[n] ? '✓' : n + 1}</button>)}</div>
    <p className="ck-build-en" lang="en">{items[at].en}</p>
    <div className={`ck-built is-${state || 'empty'}`} aria-live="polite">
      {placed.length ? placed.map((k) => <span key={k} className="ck-piece is-placed">{pieces[k]}</span>) : <span className="ck-hint">Toca los bloques en orden</span>}
    </div>
    <div className="ck-pieces">{order.map((k) => <button type="button" key={k} className="ck-piece" disabled={placed.includes(k)} onClick={() => place(k)}>{pieces[k]}</button>)}</div>
    <div className="ck-row">
      {state === 'bad' && <button type="button" className="ck-btn" onClick={() => { setPlaced([]); setState(''); }}>↺ Otra vez</button>}
      {state === 'ok' && <><button type="button" className="ck-btn is-ghost" onClick={() => void speak(sentence)}>🔊 Escuchar</button>{at < items.length - 1 && <button type="button" className="ck-btn" onClick={() => goTo(at + 1)}>Siguiente frase →</button>}</>}
      {state === '' && placed.length > 0 && <button type="button" className="ck-btn is-ghost" onClick={() => setPlaced((p) => p.slice(0, -1))}>← Quitar el último</button>}
      <span className="ck-count">{done.filter(Boolean).length}/{items.length}</span>
    </div>
    {en && state === 'ok' && <p className="ck-en" lang="en">{items[at].en}</p>}
  </div>;
}

function Completa({ items, en }: { items: ChunksContent['completa']; en: boolean }) {
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => items.map(() => null));
  const q = items[at];
  const a = answers[at];
  const score = answers.filter((x, n) => x === items[n].ok).length;
  function choose(k: number) {
    if (a === q.ok) return;
    setAnswers((s) => s.map((v, n) => (n === at ? k : v)));
    const ok = k === q.ok;
    chime(ok);
    if (ok) void speak(q.opciones[k]);
  }
  return <div className="ck-quiz">
    <div className="ck-dots">{items.map((_, n) => <button type="button" key={n} className={`${n === at ? 'is-on' : ''}${answers[n] === items[n].ok ? ' is-done' : ''}`} onClick={() => setAt(n)} aria-label={`Situación ${n + 1}`}>{answers[n] === items[n].ok ? '✓' : n + 1}</button>)}</div>
    <div className="ck-situation"><p className="ck-kicker">Situación {at + 1}</p><T v={q.situacion} en={en} as="p" /></div>
    <div className="ck-options">{q.opciones.map((o, k) => {
      const cls = a === null ? '' : k === q.ok && a === q.ok ? ' is-right' : k === a ? ' is-wrong' : a === q.ok ? ' is-dim' : '';
      return <button type="button" key={o} className={`ck-option${cls}`} onClick={() => choose(k)}>{o}</button>;
    })}</div>
    <div className="ck-row">
      {a === q.ok && at < items.length - 1 && <button type="button" className="ck-btn" onClick={() => setAt(at + 1)}>Siguiente →</button>}
      {a !== null && a !== q.ok && <span className="ck-why">Casi. Prueba otra opción.</span>}
      <span className="ck-count">{score}/{items.length}</span>
    </div>
  </div>;
}

/** Retrieval practice: the English meaning, then the Spanish chunk from memory; missed cards come back. */
function Recupera({ chunks }: { chunks: Chunk[] }) {
  const [queue, setQueue] = useState<number[]>(() => mix(chunks.map((_, k) => k), 4));
  const [shown, setShown] = useState(false);
  const [known, setKnown] = useState<number[]>([]);
  const k = queue[0];
  const reveal = () => { setShown(true); void speak(spokenChunk(chunks[k].es)); };
  const next = (ok: boolean) => {
    setShown(false);
    if (ok) setKnown((s) => [...s, k]);
    setQueue((q) => (ok ? q.slice(1) : [...q.slice(1, 3), q[0], ...q.slice(3)]));
  };
  if (k === undefined) return <div className="ck-recall is-done">
    <p className="ck-recall-big">🏆 ¡Los {chunks.length} chunks!</p>
    <p className="ck-why">Los recuerdas todos. Mañana, repítelo sin mirar.</p>
    <button type="button" className="ck-btn" onClick={() => { setQueue(mix(chunks.map((_, n) => n), known.length + 5)); setKnown([]); }}>↺ Empezar otra vez</button>
  </div>;
  return <div className="ck-recall">
    <div className="ck-meter" aria-label={`${known.length} de ${chunks.length}`}><span style={{ width: `${(known.length / chunks.length) * 100}%` }} /></div>
    <button type="button" className={`ck-flash${shown ? ' is-shown' : ''}`} onClick={() => (shown ? void speak(spokenChunk(chunks[k].es)) : reveal())}>
      <span className="ck-flash-en" lang="en">{chunks[k].en}</span>
      {shown ? <span className="ck-flash-es"><Block text={chunks[k].es} size="md" /></span> : <span className="ck-flash-q">¿Cómo se dice? Dilo en voz alta y toca para ver</span>}
    </button>
    <div className="ck-row is-center">
      {shown ? <>
        <button type="button" className="ck-btn is-ghost" onClick={() => next(false)}>↺ Otra vez</button>
        <button type="button" className="ck-btn is-ok" onClick={() => next(true)}>✓ Lo sé</button>
      </> : <button type="button" className="ck-btn is-big" onClick={reveal}>Mostrar</button>}
      <span className="ck-count">{known.length}/{chunks.length}</span>
    </div>
  </div>;
}

function Tareas({ tasks, en }: { tasks: ChunksContent['tareas']; en: boolean }) {
  const [t, setT] = useState(0);
  const [used, setUsed] = useState<Record<string, boolean>>({});
  const task = tasks[t];
  const count = task.usa.filter((u) => used[`${t}:${u}`]).length;
  return <div className="ck-use-it">
    <div className="ck-tabs" role="tablist">{tasks.map((x, k) => <button type="button" role="tab" key={x.titulo.es} aria-selected={k === t} className={k === t ? 'is-on' : ''} onClick={() => setT(k)}><span aria-hidden="true">{x.icon}</span>{x.titulo.es}</button>)}</div>
    <div className="ck-task">
      <p className="ck-task-icon" aria-hidden="true">{task.icon}</p>
      <T v={task.escena} en={en} as="p" className="ck-task-scene" />
      <p className="ck-kicker">Úsalos en la charla y márcalos</p>
      <div className="ck-chips">{task.usa.map((u) => { const key = `${t}:${u}`; return <button type="button" key={u} aria-pressed={Boolean(used[key])} className={`ck-chip is-big${used[key] ? ' is-on' : ''}`} onClick={() => setUsed((s) => ({ ...s, [key]: !s[key] }))}>{used[key] ? '✓ ' : ''}{u}</button>; })}</div>
      <p className="ck-score">{count}/{task.usa.length}{count === task.usa.length ? ' · ¡Perfecto!' : ''}</p>
    </div>
  </div>;
}

function Charla({ items, en }: { items: ChunksContent['preguntas']; en: boolean }) {
  const [q, setQ] = useState(0);
  const item = items[q];
  return <div className="ck-talk">
    <p className="ck-talk-count">{q + 1}/{items.length}</p>
    <p className="ck-talk-q">{item.es}</p>
    {en && <p className="ck-talk-en" lang="en">{item.en}</p>}
    {item.chunk && <p className="ck-talk-hint"><span>Prueba con</span><b className="ck-talk-chunk">{item.chunk.replace(SLOT, '…')}</b></p>}
    <div className="ck-talk-nav">
      <button type="button" className="ck-btn" disabled={q === 0} onClick={() => setQ(q - 1)}>← Anterior</button>
      <button type="button" className="ck-btn is-big" disabled={q === items.length - 1} onClick={() => setQ(q + 1)}>Otra pregunta →</button>
    </div>
  </div>;
}

function Panel({ tag, title, sub, en, children }: { tag: string; title: Bi; sub?: Bi; en: boolean; children: ReactNode }) {
  return <div className="ck-panel">
    <p className="ck-tag">{tag}</p>
    <T v={title} en={en} as="h2" className="ck-h2" />
    {sub && <T v={sub} en={en} as="p" className="ck-sub" />}
    <div className="ck-body">{children}</div>
  </div>;
}

export default function Chunks({ meta, content }: { meta: ChunksMeta; content: ChunksContent }) {
  const [en, setEn] = useState(false);
  const [at, setAt] = useState(0);
  const [pdf, setPdf] = useState<'idle' | 'working' | 'error'>('idle');
  const touch = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => { loadClips(meta.slug); return () => stopAll(); }, [meta.slug]);

  const slides = useMemo<Slide[]>(() => [
    { kind: 'portada' }, { kind: 'escucha' },
    ...content.chunks.map((_, i) => ({ kind: 'chunk' as const, i })),
    { kind: 'arma' }, { kind: 'completa' }, { kind: 'recupera' }, { kind: 'tareas' },
    ...(content.preguntas?.length ? [{ kind: 'charla' as const }] : []), { kind: 'repaso' },
  ], [content.chunks, content.preguntas]);
  const go = useCallback((next: number) => { stopAll(); setAt(Math.max(0, Math.min(slides.length - 1, next))); }, [slides.length]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(at + 1); }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(at - 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [at, go]);

  const current = slides[at];
  const stepOf = (s: Slide) => STEPS.findIndex((x) => x.kind.includes(s.kind));
  const step = current.kind === 'repaso' ? STEPS.length : stepOf(current);

  async function downloadPdf() {
    if (pdf === 'working') return;
    setPdf('working');
    try {
      const { downloadChunksPdf } = await import('./pdf');
      await downloadChunksPdf(content);
      setPdf('idle');
    } catch {
      setPdf('error');
    }
  }

  function renderSlide(s: Slide, i: number) {
    if (Math.abs(i - at) > 1) return null;
    switch (s.kind) {
      case 'portada':
        return <div className="ck-cover">
          <div className="ck-cover-main">
            <p className="ck-serie"><span>{content.serie.es}</span> Clase {content.numero} · {content.nivel}</p>
            <h1>{content.titulo.es}{en && <small className="ck-en" lang="en">{content.titulo.en}</small>}</h1>
            <T v={content.lema} en={en} as="p" className="ck-lema" />
            <div className="ck-cover-stack" aria-hidden="true">{content.chunks.slice(0, 5).map((c, k) => <span key={c.es} style={{ '--k': k } as CSSProperties}><Block text={c.es} size="sm" /></span>)}</div>
            <button type="button" className="ck-btn is-big is-light" onClick={() => go(1)}>Empezar →</button>
          </div>
          <div className="ck-cover-side">
            <p className="ck-count-big"><b>{content.chunks.length}</b><span>chunks<br />hoy</span></p>
            <div className="ck-what"><p className="ck-kicker">¿Qué es un chunk?</p><p>Un bloque de palabras que la gente dice siempre junto. Lo aprendes entero, como si fuera una sola palabra, y sale solo cuando hablas.</p>{en && <small className="ck-en" lang="en">A block of words people always say together. You learn it whole, as if it were a single word, and it comes out on its own when you speak.</small>}</div>
            <T v={content.idea} en={en} as="p" className="ck-idea" />
            <ol className="ck-method">{STEPS.map((x) => <li key={x.n}><b>{x.n}</b>{x.label.es}</li>)}</ol>
            <p className="ck-meta">{content.duracion} · audio con voces nativas · PDF</p>
          </div>
        </div>;
      case 'escucha':
        return <Panel tag="1 · Escucha primero" title={content.dialogo.titulo} sub={content.dialogo.escena} en={en}><Escucha d={content.dialogo} en={en} /></Panel>;
      case 'chunk':
        return <ChunkSlide c={content.chunks[s.i]} i={s.i} total={content.chunks.length} en={en} />;
      case 'arma':
        return <Panel tag="3 · Arma la frase" title={{ es: 'Bloque a bloque', en: 'Block by block' }} sub={{ es: 'Lee la frase en inglés y arma la española tocando los bloques en orden. Cada chunk se mueve entero.', en: 'Read the English sentence and build the Spanish one by tapping the blocks in order. Each chunk moves as a whole.' }} en={en}><Arma items={content.arma} en={en} /></Panel>;
      case 'completa':
        return <Panel tag="4 · Elige el chunk" title={{ es: '¿Qué dices aquí?', en: 'What do you say here?' }} sub={{ es: 'Una situación, tres respuestas. Solo una suena natural.', en: 'One situation, three answers. Only one sounds natural.' }} en={en}><Completa items={content.completa} en={en} /></Panel>;
      case 'recupera':
        return <Panel tag="5 · Recuerda" title={{ es: 'De memoria, en voz alta', en: 'From memory, out loud' }} sub={{ es: 'Ves el significado: di el chunk antes de mirar. Si no sale, vuelve en un rato. Recordar es lo que lo fija.', en: 'You see the meaning: say the chunk before you look. If it does not come, it comes back later. Recalling is what makes it stick.' }} en={en}><Recupera chunks={content.chunks} /></Panel>;
      case 'tareas':
        return <Panel tag="6 · Úsalo" title={{ es: 'Ahora en una charla de verdad', en: 'Now in a real conversation' }} sub={{ es: 'Con el profe o con un compañero. Marca cada chunk cuando lo uses.', en: 'With the teacher or a classmate. Tick each chunk when you use it.' }} en={en}><Tareas tasks={content.tareas} en={en} /></Panel>;
      case 'charla':
        return <Panel tag="7 · Charla" title={{ es: 'Hablemos de verdad', en: 'Let’s really talk' }} sub={{ es: 'Preguntas abiertas sobre la vida. No hay respuesta correcta: cuenta, explica y da ejemplos. Si sale un chunk de hoy, mejor.', en: 'Open questions about life. There is no right answer: tell, explain and give examples. If one of today’s chunks comes out, even better.' }} en={en}><Charla items={content.preguntas} en={en} /></Panel>;
      case 'repaso':
        return <Panel tag="Tus chunks" title={{ es: `Los ${content.chunks.length} chunks de hoy`, en: `Today's ${content.chunks.length} chunks` }} sub={{ es: 'Toca cualquiera para escucharlo. Repásalos con este plan: así pasan a la memoria de largo plazo.', en: 'Tap any of them to hear it. Review them with this plan: that is how they move into long-term memory.' }} en={en}>
          <div className="ck-deck">{content.chunks.map((c) => <button type="button" key={c.es} className="ck-deck-card" onClick={() => void speak(spokenChunk(c.es))}><Block text={c.es} size="sm" /><small lang="en">{c.en}</small></button>)}</div>
          <ol className="ck-plan">
            {[{ d: 'Hoy', t: 'Escúchalos y repítelos' }, { d: 'Mañana', t: 'Recuerda sin mirar' }, { d: 'En 3 días', t: 'Úsalos en una charla' }, { d: 'En 1 semana', t: 'Escríbelos de memoria' }].map((p) => <li key={p.d}><b>{p.d}</b><span>{p.t}</span></li>)}
          </ol>
          <div className="ck-end">
            <button type="button" className="ck-btn is-big" onClick={downloadPdf} aria-busy={pdf === 'working'}>{pdf === 'working' ? 'Preparando el PDF…' : '⬇ Descargar los chunks en PDF'}</button>
            {pdf === 'error' && <p role="alert" className="ck-why">No se pudo preparar el PDF. Prueba otra vez.</p>}
            <T v={content.siguiente} en={en} as="p" className="ck-next" />
          </div>
        </Panel>;
    }
  }

  return <main className="cx ck" style={{ '--cx-accent': meta.accent } as CSSProperties}>
    <ClassicTopBar title={meta.title}>
      <button type="button" className={`ck-top-btn${en ? ' is-on' : ''}`} aria-pressed={en} onClick={() => setEn((v) => !v)} title="Mostrar el inglés debajo del español">EN</button>
      <button type="button" className="ck-top-btn" onClick={downloadPdf} title="Descargar los chunks en PDF" aria-busy={pdf === 'working'}>{pdf === 'working' ? '…' : 'PDF'}</button>
    </ClassicTopBar>
    <nav className="ck-steps" aria-label="Pasos de la clase">
      {STEPS.map((x, k) => <button type="button" key={x.n} className={`ck-step${k < step ? ' is-done' : ''}${k === step ? ' is-here' : ''}`} onClick={() => go(slides.findIndex((sl) => x.kind.includes(sl.kind)))}>
        <b>{k < step ? '✓' : x.n}</b><span>{x.label.es}</span>
      </button>)}
      {current.kind === 'chunk' && <span className="ck-step-sub">{current.i + 1}/{content.chunks.length}</span>}
    </nav>
    <div className="ck-stage"
      onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
      onTouchEnd={(e) => {
        const start = touch.current; touch.current = null;
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.x; const dy = e.changedTouches[0].clientY - start.y;
        if ((e.target as HTMLElement).closest('.ck-pieces,.ck-built,.ck-chips')) return;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) go(at + (dx < 0 ? 1 : -1));
      }}>
      <div className="ck-track" style={{ transform: `translateX(${-at * 100}%)`, transition: reduced() ? 'none' : undefined }}>
        {slides.map((s, i) => <section key={i} className={`ck-slide ck-s-${s.kind}${i === at ? ' is-current' : ''}`} aria-hidden={i !== at} inert={i !== at ? true : undefined}>
          {renderSlide(s, i)}
        </section>)}
      </div>
    </div>
    <footer className="ck-nav">
      <button type="button" className="ck-btn is-ghost" disabled={at === 0} onClick={() => go(at - 1)}>← Atrás</button>
      <div className="ck-progress" aria-label={`Slide ${at + 1} de ${slides.length}`}><span style={{ width: `${((at + 1) / slides.length) * 100}%` }} /></div>
      <span className="ck-count">{at + 1}/{slides.length}</span>
      <button type="button" className="ck-btn" disabled={at === slides.length - 1} onClick={() => go(at + 1)}>Siguiente →</button>
    </footer>
  </main>;
}
