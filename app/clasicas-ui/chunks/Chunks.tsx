'use client';

// «Learn with Chunks» (Ale 2026-12-10): a premium series inside PRO built on the lexical
// approach. Michael Lewis (The Lexical Approach, 1993) and Cambridge Papers in ELT «Chunks»
// (2019): learners store language as ready-made blocks, so a class follows the cycle
// hear the block → say it aloud (shadowing) → make it yours (swap in your own ending) → talk,
// and ends with a spaced review plan (tomorrow, in 3 days, in a week).
// Ale 2026-12-10: «más simple pero para enseñar bien» → teacher-led, one chunk per screen,
// only three kinds of screen (chunk, charla, repaso); no extra sections.
// Visual brief: the «Habla ya 1 · Presentarte» look Ale loves (one huge idea per slide,
// audio on every phrase, slides that slide), made more premium: every chunk is drawn as one
// solid block, never as loose words.
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ClassicTopBar } from '../TopBar';
import { fill, spokenChunk, SLOT, type Bi, type Chunk, type ChunksContent, type ChunksMeta } from './types';
import { loadClips, speak, stopAll } from './voz';
import '../clasicas.css';
import './chunks.css';

type Slide = { kind: 'portada' } | { kind: 'chunk'; i: number } | { kind: 'charla' } | { kind: 'repaso' };

const STEPS: { kind: Slide['kind'][]; n: string; label: Bi }[] = [
  { kind: ['chunk'], n: '1', label: { es: 'Escucha, repite y hazlo tuyo', en: 'Listen, repeat, make it yours' } },
  { kind: ['charla'], n: '2', label: { es: 'Habla', en: 'Talk' } },
];

const reduced = () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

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

/** One chunk per screen: hear it, say it, make it yours. */
function ChunkSlide({ c, i, total, en, mine, setMine }: { c: Chunk; i: number; total: number; en: boolean; mine: string; setMine: (v: string) => void }) {
  const shadow = useShadow();
  const frame = c.es.includes(SLOT);
  const own = mine.trim();
  const whole = frame && own ? fill(c.es, own) : spokenChunk(c.es);
  return <div className="ck-panel ck-chunk is-simple">
    <p className="ck-tag">Chunk {i + 1} <span>/ {total}</span></p>
    <h2 className="ck-hero-chunk" lang="es"><Block text={c.es} filler={own || null} /></h2>
    <p className="ck-gloss" lang="en">= {c.en}</p>
    <div className="ck-row">
      <button type="button" className="ck-btn is-big" onClick={() => void speak(whole)}>🔊 Escuchar</button>
      <button type="button" className={`ck-btn is-ghost ck-shadow is-${shadow.phase}`} onClick={() => shadow.run(whole)} disabled={shadow.phase === 'listen'}>
        {shadow.phase === 'listen' ? '👂 Escucha…' : shadow.phase === 'you' ? '🎙 ¡Tu turno! Dilo en voz alta' : '🎙 Repite conmigo'}
      </button>
    </div>
    {frame && <div className="ck-own">
      {c.numero
        ? <label className="ck-own-num"><span>Tu número</span><input type="range" min={c.numero.min} max={c.numero.max} value={Number(own) || c.numero.inicio} onChange={(e) => setMine(e.target.value)} /><b>{own || c.numero.inicio}</b></label>
        : <input className="ck-own-input" type="text" value={mine} onChange={(e) => setMine(e.target.value)} placeholder="Escribe tu final…" aria-label={`Tu final para: ${c.es}`} maxLength={40} />}
      {c.huecos && !c.numero && <div className="ck-chips">{c.huecos.map((h) => <button type="button" key={h.es} className={`ck-chip${own === h.es ? ' is-on' : ''}`} onClick={() => { setMine(h.es); void speak(fill(c.es, h.es)); }}>{h.es}</button>)}</div>}
    </div>}
    <ul className="ck-examples is-simple">{c.ejemplos.map((e) => <li key={e.es}><Say text={e.es} /><span>{e.es}{en && <small className="ck-en" lang="en">{e.en}</small>}</span></li>)}</ul>
    <T v={c.uso} en={en} as="p" className="ck-use-line" />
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
  // The student's own endings, one per frame chunk («Mis frases» on the last screen).
  const [mine, setMine] = useState<Record<number, string>>({});
  const touch = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => { loadClips(meta.slug); return () => stopAll(); }, [meta.slug]);

  const slides = useMemo<Slide[]>(() => [
    { kind: 'portada' },
    ...content.chunks.map((_, i) => ({ kind: 'chunk' as const, i })),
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
      case 'chunk':
        return <ChunkSlide c={content.chunks[s.i]} i={s.i} total={content.chunks.length} en={en} mine={mine[s.i] ?? ''} setMine={(v) => setMine((m) => ({ ...m, [s.i]: v }))} />;
      case 'charla':
        return <Panel tag="2 · Habla" title={{ es: 'Hablemos de verdad', en: 'Let’s really talk' }} sub={{ es: 'Preguntas abiertas sobre la vida. No hay respuesta correcta: cuenta, explica y da ejemplos. Si sale un chunk de hoy, mejor.', en: 'Open questions about life. There is no right answer: tell, explain and give examples. If one of today’s chunks comes out, even better.' }} en={en}><Charla items={content.preguntas} en={en} /></Panel>;
      case 'repaso':
        return <Panel tag="Tus chunks" title={{ es: `Los ${content.chunks.length} chunks de hoy`, en: `Today's ${content.chunks.length} chunks` }} sub={{ es: 'Toca cualquiera para escucharlo. Repásalos con este plan: así pasan a la memoria de largo plazo.', en: 'Tap any of them to hear it. Review them with this plan: that is how they move into long-term memory.' }} en={en}>
          <div className="ck-deck">{content.chunks.map((c) => <button type="button" key={c.es} className="ck-deck-card" onClick={() => void speak(spokenChunk(c.es))}><Block text={c.es} size="sm" /><small lang="en">{c.en}</small></button>)}</div>
          {Object.keys(mine).some((k) => mine[Number(k)].trim()) && <div className="ck-mine-list"><p className="ck-kicker">Mis frases</p><ol>{content.chunks.map((c, k) => mine[k]?.trim() ? <li key={c.es}>{fill(c.es, mine[k].trim())}</li> : null)}</ol></div>}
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
        if ((e.target as HTMLElement).closest('.ck-chips,.ck-own')) return;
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
