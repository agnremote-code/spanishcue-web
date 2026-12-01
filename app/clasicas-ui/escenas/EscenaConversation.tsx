'use client';

// Clásicas con escena (2026-12-01): the redesigned engine of the classic
// conversation classes. Ale found the old look yellowish and plain («diarios
// viejos») and asked for modern, colourful designs with a «3 minutos» format:
// one topic per screen, a big title and a three-minute timer to talk freely.
// Every class picks one illustrated theme (escena). Two modes share the same
// content: «Tópicos · 3 minutos» (each category becomes a topic, its questions
// stay hidden as ideas for when the student gets stuck) and «Preguntas» (the
// question bank, as before).
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { LEVEL_IDS, type Bi, type ClassicContent, type ClassicMeta, type LevelId } from '../../conversacion-clasica/types';
import { ClassicTopBar } from '../TopBar';
import { Escena, type EscenaId } from './Escena';
import '../clasicas.css';
import './escenas.css';

export type EscenaMeta = ClassicMeta & { escena: EscenaId };
const SECONDS = 180;
const es = (v: Bi) => (typeof v === 'string' ? v : v.es);
const en = (v: Bi) => (typeof v === 'string' ? null : v.en);
const two = (n: number) => String(n).padStart(2, '0');

function Text({ value, as: Tag = 'span', className }: { value: Bi; as?: 'span' | 'p' | 'h2' | 'h3'; className?: string }) {
  const english = en(value);
  return <Tag className={className}>{es(value)}{english && <small className="es-en" lang="en">{english}</small>}</Tag>;
}

function readLevel(storageKey: string): LevelId | null {
  const ok = (v: string | null | undefined): v is LevelId => Boolean(v && (LEVEL_IDS as readonly string[]).includes(v));
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('nivel')?.toUpperCase();
    if (ok(fromUrl)) return fromUrl;
    const saved = window.localStorage.getItem(storageKey);
    if (ok(saved)) return saved;
  } catch { /* storage blocked: keep the default */ }
  return null;
}

function chime() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    [660, 880, 1320].forEach((f, i) => {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
      const t = ctx.currentTime + i * 0.16;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      o.start(t); o.stop(t + 0.55);
    });
    window.setTimeout(() => ctx.close(), 1200);
  } catch { /* no audio: the screen still says time is up */ }
}

/** The three-minute timer: Date-based, so a background tab does not slow it down. */
function useTimer(resetKey: string, sound: boolean) {
  const [left, setLeft] = useState(SECONDS);
  const [running, setRunning] = useState(false);
  const endAt = useRef(0);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a new topic or level starts a fresh three minutes
  useEffect(() => { setRunning(false); setLeft(SECONDS); }, [resetKey]);
  useEffect(() => {
    if (!running) return;
    const tick = () => {
      const next = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000));
      setLeft(next);
      if (next === 0) { setRunning(false); if (sound) chime(); }
    };
    const id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
  }, [running, sound]);
  const start = () => { endAt.current = Date.now() + (left === 0 ? SECONDS : left) * 1000; if (left === 0) setLeft(SECONDS); setRunning(true); };
  const pause = () => setRunning(false);
  const reset = () => { setRunning(false); setLeft(SECONDS); };
  return { left, running, start, pause, reset };
}

export default function EscenaConversation({ meta, content }: { meta: EscenaMeta; content: ClassicContent }) {
  const storageKey = `spanishcue.clasica.${meta.slug}.level`;
  const [level, setLevel] = useState<LevelId>('B1');
  const [mode, setMode] = useState<'topicos' | 'preguntas'>('topicos');
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [ideas, setIdeas] = useState(false);
  const [sound, setSound] = useState(true);
  const stageRef = useRef<HTMLElement>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- restore the saved level after hydration
  useEffect(() => { const saved = readLevel(storageKey); if (saved) setLevel(saved); }, [storageKey]);
  const pick = (next: LevelId) => {
    setLevel(next); setSelected(null); setIdeas(false);
    try {
      window.localStorage.setItem(storageKey, next);
      const url = new URL(window.location.href); url.searchParams.set('nivel', next); window.history.replaceState(null, '', url);
    } catch { /* the level still changes for this visit */ }
  };
  const lesson = content[level];
  const cats = lesson.categorias;
  const index = Math.min(active, cats.length - 1);
  const topic = cats[index];
  const choose = useCallback((i: number) => { setActive(i); setSelected(null); setIdeas(false); }, []);
  const timer = useTimer(`${level}-${index}`, sound);
  const total = cats.reduce((n, c) => n + c.questions.length, 0);
  const style = { '--cx-accent': meta.accent } as CSSProperties;
  const go = (m: 'topicos' | 'preguntas') => {
    setMode(m);
    document.getElementById('es-modo')?.scrollIntoView({ behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  };
  const fullscreen = () => {
    const el = stageRef.current; if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen?.(); else void el.requestFullscreen?.();
  };

  // Keyboard on the stage: space starts or pauses, arrows change topic.
  useEffect(() => {
    if (mode !== 'topicos') return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.closest('button, input, textarea, select, a') && e.key === ' ')) return;
      if (e.key === 'ArrowRight' && index < cats.length - 1) choose(index + 1);
      else if (e.key === 'ArrowLeft' && index > 0) choose(index - 1);
      else if (e.key === ' ') { e.preventDefault(); if (timer.running) timer.pause(); else timer.start(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, index, cats.length, choose, timer]);

  const progress = timer.left / SECONDS;
  const minutes = Math.floor(timer.left / 60);
  const seconds = two(timer.left % 60);
  const done = timer.left === 0;

  return <main className="cx es" data-escena={meta.escena} style={style}>
    <Escena id={meta.escena} className="es-backdrop" />
    <ClassicTopBar title={meta.title} context={meta.kicker}>
      <div className="cx-seg es-levels" role="radiogroup" aria-label="Nivel">
        {LEVEL_IDS.map((id) => <button key={id} type="button" role="radio" aria-checked={id === level} onClick={() => pick(id)}>{id}</button>)}
      </div>
    </ClassicTopBar>

    <header className="es-hero">
      <div className="es-hero-text cx-rise">
        <p className="es-kicker">{meta.kicker} · Nivel {level}</p>
        <h1>{meta.title}</h1>
        <Text value={lesson.intro} as="p" className="es-intro" />
        <div className="es-hero-cta">
          <button type="button" className="es-btn is-primary" onClick={() => go('topicos')}><span aria-hidden="true">⏱</span> Tópicos · 3 minutos</button>
          <button type="button" className="es-btn" onClick={() => go('preguntas')}>Banco de preguntas</button>
        </div>
        <p className="es-facts"><span>{cats.length} tópicos</span><span>{total} preguntas</span><span>A0–C2</span></p>
      </div>
      <figure className="es-cover cx-rise"><img src={meta.image} alt="" width="1200" height="750" /></figure>
    </header>

    <div className="es-modebar" id="es-modo">
      <div className="es-tabs" role="tablist" aria-label="Formato de la clase">
        <button type="button" role="tab" aria-selected={mode === 'topicos'} onClick={() => setMode('topicos')}>⏱ Tópicos · 3 min</button>
        <button type="button" role="tab" aria-selected={mode === 'preguntas'} onClick={() => setMode('preguntas')}>💬 Preguntas</button>
      </div>
    </div>

    {mode === 'topicos' ? <section className="es-stage-wrap" aria-label="Tópicos con temporizador">
      <section className={`es-stage${done ? ' is-done' : ''}${timer.running ? ' is-running' : ''}`} ref={stageRef}>
        <div className="es-frame" key={`${level}-${index}`}><div className="es-screen">
          <p className="es-screen-label"><span>Tema {two(index + 1)}</span><span>{two(index + 1)} / {two(cats.length)}</span></p>
          <span className="es-screen-icon" aria-hidden="true">{topic.icon}</span>
          <Text value={topic.title} as="h2" className="es-topic" />
          <p className="es-screen-sub">{done ? '¡Tiempo! ¿Qué fue lo más interesante que escuchaste?' : 'Habla libremente de este tema durante tres minutos.'}</p>
          <div className="es-timer" role="timer" aria-live="off" aria-label={`Quedan ${minutes} minutos y ${seconds} segundos`}>
            <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" className="es-ring-bg" /><circle cx="60" cy="60" r="54" className="es-ring" style={{ strokeDashoffset: `${(1 - progress) * 339.3}` }} /></svg>
            <b>{minutes}:{seconds}</b>
          </div>
          <div className="es-timer-ctl">
            {timer.running
              ? <button type="button" className="es-btn is-primary" onClick={timer.pause}>⏸ Pausa</button>
              : <button type="button" className="es-btn is-primary" onClick={timer.start}>▶ {done ? 'Otra vez' : timer.left < SECONDS ? 'Seguir' : 'Empezar'}</button>}
            <button type="button" className="es-btn" onClick={timer.reset} disabled={timer.left === SECONDS && !timer.running}>↺ Reiniciar</button>
          </div>
        </div></div>
        <div className="es-stage-nav">
          <button type="button" className="es-btn" disabled={index === 0} onClick={() => choose(index - 1)}>← Anterior</button>
          <button type="button" className="es-btn is-ghost" aria-pressed={ideas} onClick={() => setIdeas(!ideas)}>💡 {ideas ? 'Ocultar ideas' : '¿Te trabás? Ver ideas'}</button>
          <button type="button" className="es-btn is-ghost" aria-pressed={sound} onClick={() => setSound(!sound)} aria-label={sound ? 'Silenciar la alarma' : 'Activar la alarma'}>{sound ? '🔔' : '🔕'}</button>
          <button type="button" className="es-btn is-ghost es-full" onClick={fullscreen} aria-label="Pantalla completa">⛶</button>
          <button type="button" className="es-btn is-primary" disabled={index === cats.length - 1} onClick={() => choose(index + 1)}>Siguiente →</button>
        </div>
        {ideas && <div className="es-ideas cx-rise">
          <p>Ideas para seguir hablando</p>
          <ul>{topic.questions.map((q, i) => <li key={i}><Text value={q} /></li>)}</ul>
          <p>Para empezar</p>
          <ul className="es-starters">{topic.starters.map((s, i) => <li key={i}><Text value={s} /></li>)}</ul>
        </div>}
      </section>
      <nav className="es-strip" aria-label="Todos los tópicos">
        {cats.map((c, i) => <button key={i} type="button" aria-current={i === index ? 'true' : undefined} onClick={() => choose(i)}>
          <small>Tema {two(i + 1)}</small><span aria-hidden="true">{c.icon}</span><b>{es(c.title)}</b>
        </button>)}
      </nav>
    </section> : <section className="es-bank" aria-label="Banco de preguntas">
      <nav className="es-cats" aria-label="Categorías">
        {cats.map((c, i) => <button key={i} type="button" aria-pressed={i === index} onClick={() => choose(i)}>
          <span aria-hidden="true">{c.icon}</span><b>{es(c.title)}</b>
        </button>)}
      </nav>
      <div className="es-panel" key={`${level}-${index}`}>
        <div className="es-panel-head cx-rise"><span aria-hidden="true">{topic.icon}</span><div><small>Categoría {two(index + 1)} de {two(cats.length)}</small><Text value={topic.title} as="h2" /></div></div>
        {selected !== null && topic.questions[selected] && <div className="es-spot cx-rise" key={selected} aria-live="polite">
          <small>Pregunta {two(selected + 1)}</small>
          <Text value={topic.questions[selected]} as="p" />
        </div>}
        <div className="es-qs">
          {topic.questions.map((q, i) => <button key={i} type="button" aria-pressed={selected === i} className="cx-rise" style={{ animationDelay: `${i * 45}ms` }} onClick={() => setSelected(selected === i ? null : i)}>
            <small>{two(i + 1)}</small><Text value={q} as="p" />
          </button>)}
        </div>
        <div className="es-ideas is-plain"><p>Para empezar a responder</p><ul className="es-starters">{topic.starters.map((s, i) => <li key={i}><Text value={s} /></li>)}</ul></div>
        <div className="es-stage-nav">
          <button type="button" className="es-btn" disabled={index === 0} onClick={() => choose(index - 1)}>← Categoría anterior</button>
          <button type="button" className="es-btn is-primary" disabled={index === cats.length - 1} onClick={() => choose(index + 1)}>Siguiente categoría →</button>
        </div>
      </div>
    </section>}
  </main>;
}
