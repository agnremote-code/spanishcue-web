'use client';

// Clásicas con escena (2026-12-01): the redesigned engine of the classic
// conversation classes. Ale found the old look yellowish and plain («diarios
// viejos») and asked for modern, colourful designs, more impact and less text,
// formats that really make students talk, and every class at every level with
// the level switcher on top. Each class picks one illustrated theme (escena)
// and one game format:
//  · ruleta  — spin the wheel, it lands on a category and serves one question;
//  · cartas  — face-down cards, flip one and talk about what it says;
//  · dado    — roll a six-faced die, each face is a category (2026-12-03);
//  · circuito — a gym circuit (2026-12-03): six stations, five reps each;
//              every question answered is one rep, the board fills up;
//  · timer   — «3 minutos»: one topic per screen and three minutes to talk
//              (only for a couple of classes: Ale finds it slow as a default).
// Only one question is ever on screen, big. The full bank stays one tap away
// for the teacher at the bottom.
import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties } from 'react';
import { LEVEL_IDS, type Bi, type Categoria, type ClassicContent, type ClassicMeta, type LevelId } from '../../conversacion-clasica/types';
import { ClassicTopBar } from '../TopBar';
import { Escena, type EscenaId } from './Escena';
import '../clasicas.css';
import './escenas.css';

export type Formato = 'ruleta' | 'cartas' | 'dado' | 'circuito' | 'timer';
export type EscenaMeta = ClassicMeta & { escena: EscenaId; formato: Formato };
const SECONDS = 180;
const es = (v: Bi) => (typeof v === 'string' ? v : v.es);
const en = (v: Bi) => (typeof v === 'string' ? null : v.en);
const two = (n: number) => String(n).padStart(2, '0');
const reduced = () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

// EN toggle (Ale 2026-12-11): every level, A0 to C2, carries its English, but
// it only shows when the teacher turns «EN» on. Off by default, Spanish only.
const EnContext = createContext(false);
const ui = (es: string, en: string): Bi => ({ es, en });

function Text({ value, as: Tag = 'span', className }: { value: Bi; as?: 'span' | 'p' | 'h2' | 'h3' | 'b'; className?: string }) {
  const on = useContext(EnContext);
  const english = on ? en(value) : null;
  return <Tag className={className}>{es(value)}{english && <small className="es-en" lang="en">{english}</small>}</Tag>;
}

/** Button and label copy: Spanish, with the English underneath only when EN is on. */
function L({ es: text, en: english }: { es: string; en: string }) {
  const on = useContext(EnContext);
  return <>{text}{on && <small className="es-en es-en-ui" lang="en">{english}</small>}</>;
}

function readLevel(storageKey: string): LevelId | null {
  const ok = (v: string | null | undefined): v is LevelId => Boolean(v && (LEVEL_IDS as readonly string[]).includes(v));
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = (params.get('nivel') ?? params.get('level'))?.toUpperCase();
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

/** One question at a time per category, walking the bank from a random start so a class never opens the same way twice. */
function useDeck(level: LevelId, cats: Categoria[]) {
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

function QuestionCard({ cat, n, total, question, starters, onNext, nextLabel, onBack, backLabel }: {
  cat: Categoria; n: number; total: number; question: Bi; starters: Bi[]; onNext: () => void; nextLabel: Bi; onBack?: () => void; backLabel?: Bi;
}) {
  return <div className="es-frame es-qcard" key={es(question)}>
    <div className="es-screen">
      <p className="es-screen-label"><span>{cat.icon} <Text value={cat.title} /></span><span>{two(n)} / {two(total)}</span></p>
      <Text value={question} as="h2" className="es-topic es-question" />
      <ul className="es-starters-line" aria-label="Para empezar">{starters.map((s, i) => <li key={i}><Text value={s} /></li>)}</ul>
      <div className="es-timer-ctl">
        <button type="button" className="es-btn is-primary" onClick={onNext}><Text value={nextLabel} /></button>
        {onBack && backLabel && <button type="button" className="es-btn" onClick={onBack}><Text value={backLabel} /></button>}
      </div>
    </div>
  </div>;
}

function Ruleta({ cats, deck }: { cats: Categoria[]; deck: ReturnType<typeof useDeck> }) {
  const [deg, setDeg] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [landed, setLanded] = useState<number | null>(null);
  const seg = 360 / cats.length;
  const spin = () => {
    if (spinning) return;
    if (landed !== null) deck.next(landed);
    const target = Math.floor(Math.random() * cats.length);
    const centre = target * seg + seg / 2;
    setDeg((d) => d - (d % 360) + 360 * 5 + (360 - centre));
    setLanded(null); setSpinning(true);
    window.setTimeout(() => { setSpinning(false); setLanded(target); }, reduced() ? 50 : 4200);
  };
  const r = 150; const cx = 160;
  const arc = (i: number) => {
    const a0 = ((i * seg - 90) * Math.PI) / 180; const a1 = (((i + 1) * seg - 90) * Math.PI) / 180;
    return `M${cx} ${cx} L${cx + r * Math.cos(a0)} ${cx + r * Math.sin(a0)} A${r} ${r} 0 ${seg > 180 ? 1 : 0} 1 ${cx + r * Math.cos(a1)} ${cx + r * Math.sin(a1)}Z`;
  };
  const label = (i: number) => { const a = (((i + 0.5) * seg - 90) * Math.PI) / 180; return [cx + r * 0.64 * Math.cos(a), cx + r * 0.64 * Math.sin(a)]; };
  return <div className={`es-game es-ruleta${landed !== null ? ' has-card' : ''}`}>
    <div className="es-wheel-wrap">
      <span className="es-pointer" aria-hidden="true" />
      <svg viewBox="0 0 320 320" className="es-wheel" style={{ transform: `rotate(${deg}deg)`, transitionDuration: reduced() ? '0s' : '4.1s' }} aria-hidden="true">
        {cats.map((c, i) => <g key={i}><path d={arc(i)} className={`es-seg es-seg-${i % 6}`} /><text x={label(i)[0]} y={label(i)[1]} textAnchor="middle" dominantBaseline="central" fontSize="34">{c.icon}</text></g>)}
        <circle cx={cx} cy={cx} r="30" className="es-hub" />
      </svg>
      <button type="button" className="es-btn is-primary es-spin" onClick={spin} disabled={spinning}>{spinning ? <L es="Girando…" en="Spinning…" /> : landed === null ? <L es="¡Girar!" en="Spin!" /> : <L es="Girar otra vez" en="Spin again" />}</button>
    </div>
    <div className="es-ruleta-side" aria-live="polite">
      {landed !== null
        ? <QuestionCard cat={cats[landed]} n={landed + 1} total={cats.length} question={deck.question(landed)} starters={cats[landed].starters} onNext={() => deck.next(landed)} nextLabel={ui('Otra de este tema', 'Another one on this topic')} onBack={spin} backLabel={ui('Girar otra vez', 'Spin again')} />
        : <div className="es-ruleta-hint"><b>{spinning ? '…' : <L es="Gira la ruleta" en="Spin the wheel" />}</b><span>{cats.map((c) => c.icon).join(' ')}</span></div>}
    </div>
  </div>;
}

// Each face of the die turned to the front: [rotateX, rotateY].
const FACE: [number, number][] = [[0, 0], [0, 180], [0, -90], [0, 90], [-90, 0], [90, 0]];

function Dado({ cats, deck }: { cats: Categoria[]; deck: ReturnType<typeof useDeck> }) {
  const [rot, setRot] = useState<[number, number]>([-18, 24]);
  const [rolling, setRolling] = useState(false);
  const [landed, setLanded] = useState<number | null>(null);
  const roll = () => {
    if (rolling) return;
    if (landed !== null) deck.next(landed);
    const target = Math.floor(Math.random() * cats.length);
    const [fx, fy] = FACE[target % FACE.length];
    setRot(([x, y]) => [x - (x % 360) + 360 * 3 + fx, y - (y % 360) + 360 * 4 + fy]);
    setLanded(null); setRolling(true);
    window.setTimeout(() => { setRolling(false); setLanded(target); }, reduced() ? 50 : 2300);
  };
  return <div className={`es-game es-dado${landed !== null ? ' has-card' : ''}`}>
    <div className="es-dado-wrap">
      <div className="es-cubo" style={{ transform: `rotateX(${rot[0]}deg) rotateY(${rot[1]}deg)`, transitionDuration: reduced() ? '0s' : '2.2s' }} aria-hidden="true">
        {cats.slice(0, 6).map((c, i) => <span key={i} className={`es-cara es-cara-${i} es-seg-${i % 6}`}>{c.icon}</span>)}
      </div>
      <span className="es-dado-shadow" aria-hidden="true" />
      <button type="button" className="es-btn is-primary es-tirar" onClick={roll} disabled={rolling}>{rolling ? <L es="Rodando…" en="Rolling…" /> : landed === null ? <L es="🎲 ¡Tirar el dado!" en="Roll the die!" /> : <L es="🎲 Tirar otra vez" en="Roll again" />}</button>
    </div>
    <div className="es-ruleta-side" aria-live="polite">
      {landed !== null
        ? <QuestionCard cat={cats[landed]} n={landed + 1} total={cats.length} question={deck.question(landed)} starters={cats[landed].starters} onNext={() => deck.next(landed)} nextLabel={ui('Otra de este tema', 'Another one on this topic')} onBack={roll} backLabel={ui('Tirar otra vez', 'Roll again')} />
        : <div className="es-dado-hint"><b>{rolling ? '…' : <L es="Tira el dado" en="Roll the die" />}</b><span>{cats.map((c) => c.icon).join(' ')}</span></div>}
    </div>
  </div>;
}

function Cartas({ cats, deck, level }: { cats: Categoria[]; deck: ReturnType<typeof useDeck>; level: LevelId }) {
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a new level deals the cards again
  useEffect(() => { setOpen(null); setSeen([]); }, [level]);
  const flip = (i: number) => { setOpen(i); setSeen((s) => (s.includes(i) ? s : [...s, i])); };
  if (open !== null) return <div className="es-game es-cartas-open">
    <QuestionCard cat={cats[open]} n={open + 1} total={cats.length} question={deck.question(open)} starters={cats[open].starters} onNext={() => deck.next(open)} nextLabel={ui('Otra carta de este tema', 'Another card on this topic')} onBack={() => { deck.next(open); setOpen(null); }} backLabel={ui('Volver a la mesa', 'Back to the table')} />
  </div>;
  return <div className="es-game es-cartas">
    {cats.map((c, i) => <button key={i} type="button" className={`es-carta es-seg-${i % 6}${seen.includes(i) ? ' is-seen' : ''}`} onClick={() => flip(i)} style={{ animationDelay: `${i * 70}ms` }}>
      <span className="es-carta-n">{two(i + 1)}</span>
      <span className="es-carta-icon" aria-hidden="true">{c.icon}</span>
      <Text value={c.title} as="b" />
    </button>)}
  </div>;
}


const REPS = 5;

/** Circuito: a gym circuit board. Each station is a category; each question talked about is one rep. */
function Circuito({ cats, deck, level }: { cats: Categoria[]; deck: ReturnType<typeof useDeck>; level: LevelId }) {
  const [open, setOpen] = useState<number | null>(null);
  const [reps, setReps] = useState<number[]>(() => cats.map(() => 0));
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a new level starts a fresh circuit
  useEffect(() => { setOpen(null); setReps(cats.map(() => 0)); }, [level, cats]);
  const total = reps.reduce((a, b) => a + b, 0);
  const max = cats.length * REPS;
  const rep = (i: number) => { setReps((r) => r.map((v, j) => (j === i ? Math.min(REPS, v + 1) : v))); deck.next(i); };
  const surprise = () => {
    const left = cats.map((_, i) => i).filter((i) => reps[i] < REPS && i !== open);
    const pool = left.length ? left : cats.map((_, i) => i);
    setOpen(pool[Math.floor(Math.random() * pool.length)]);
  };
  const meter = <div className="es-circuito-meter" role="status">
    <span>💪 <L es="Repeticiones" en="Reps" /> <b>{total}</b> / {max}</span>
    <span className="es-circuito-bar" aria-hidden="true"><i style={{ width: `${(total / max) * 100}%` }} /></span>
    <button type="button" className="es-btn is-ghost" onClick={surprise}>🔀 <L es="Estación sorpresa" en="Surprise station" /></button>
  </div>;
  if (open !== null) {
    const done = reps[open] >= REPS;
    return <div className="es-game es-circuito-open">
      {meter}
      <QuestionCard cat={cats[open]} n={reps[open] + (done ? 0 : 1)} total={REPS} question={deck.question(open)} starters={cats[open].starters}
        onNext={() => (done ? surprise() : rep(open))} nextLabel={done ? ui('✔ Estación completa · otra', 'Station complete · next one') : ui('✔ Repetición hecha', 'Rep done')}
        onBack={() => setOpen(null)} backLabel={ui('Volver al circuito', 'Back to the circuit')} />
    </div>;
  }
  return <div className="es-game es-circuito">
    {meter}
    <div className="es-estaciones">
      {cats.map((c, i) => <button key={i} type="button" className={`es-estacion es-seg-${i % 6}${reps[i] >= REPS ? ' is-done' : ''}`} onClick={() => setOpen(i)} style={{ animationDelay: `${i * 70}ms` }}>
        <span className="es-carta-n"><L es={`Estación ${i + 1}`} en={`Station ${i + 1}`} /></span>
        <span className="es-carta-icon" aria-hidden="true">{c.icon}</span>
        <Text value={c.title} as="b" />
        <span className="es-reps" aria-label={`${reps[i]} de ${REPS} repeticiones`}>{Array.from({ length: REPS }, (_, k) => <i key={k} className={k < reps[i] ? 'is-on' : ''} />)}</span>
      </button>)}
    </div>
  </div>;
}

function Timer({ cats, level }: { cats: Categoria[]; level: LevelId }) {
  const [active, setActive] = useState(0);
  const [ideas, setIdeas] = useState(false);
  const [sound, setSound] = useState(true);
  const stageRef = useRef<HTMLElement>(null);
  const index = Math.min(active, cats.length - 1);
  const topic = cats[index];
  const choose = useCallback((i: number) => { setActive(i); setIdeas(false); }, []);
  const timer = useTimer(`${level}-${index}`, sound);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest('button, input, textarea, select, a') && e.key === ' ') return;
      if (e.key === 'ArrowRight' && index < cats.length - 1) choose(index + 1);
      else if (e.key === 'ArrowLeft' && index > 0) choose(index - 1);
      else if (e.key === ' ') { e.preventDefault(); if (timer.running) timer.pause(); else timer.start(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, cats.length, choose, timer]);
  const fullscreen = () => { const el = stageRef.current; if (!el) return; if (document.fullscreenElement) void document.exitFullscreen?.(); else void el.requestFullscreen?.(); };
  const minutes = Math.floor(timer.left / 60); const seconds = two(timer.left % 60); const done = timer.left === 0;
  return <section className={`es-game es-stage${done ? ' is-done' : ''}${timer.running ? ' is-running' : ''}`} ref={stageRef}>
    <div className="es-frame" key={`${level}-${index}`}><div className="es-screen">
      <p className="es-screen-label"><span><L es={`Tema ${two(index + 1)}`} en={`Topic ${two(index + 1)}`} /></span><span>{two(index + 1)} / {two(cats.length)}</span></p>
      <span className="es-screen-icon" aria-hidden="true">{topic.icon}</span>
      <Text value={topic.title} as="h2" className="es-topic" />
      <div className="es-timer" role="timer" aria-live="off" aria-label={`Quedan ${minutes} minutos y ${seconds} segundos`}>
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" className="es-ring-bg" /><circle cx="60" cy="60" r="54" className="es-ring" style={{ strokeDashoffset: `${(1 - timer.left / SECONDS) * 339.3}` }} /></svg>
        <b>{done ? <L es="¡Ya!" en="Time!" /> : `${minutes}:${seconds}`}</b>
      </div>
      <div className="es-timer-ctl">
        {timer.running
          ? <button type="button" className="es-btn is-primary" onClick={timer.pause}>⏸ <L es="Pausa" en="Pause" /></button>
          : <button type="button" className="es-btn is-primary" onClick={timer.start}>▶ {done ? <L es="Otra vez" en="Again" /> : timer.left < SECONDS ? <L es="Seguir" en="Continue" /> : <L es="¡A hablar!" en="Start talking!" />}</button>}
        <button type="button" className="es-btn" onClick={timer.reset} disabled={timer.left === SECONDS && !timer.running}>↺</button>
      </div>
    </div></div>
    <div className="es-stage-nav">
      <button type="button" className="es-btn" disabled={index === 0} onClick={() => choose(index - 1)}>←</button>
      <button type="button" className="es-btn is-ghost" aria-pressed={ideas} onClick={() => setIdeas(!ideas)}>💡 <L es="Ideas" en="Ideas" /></button>
      <button type="button" className="es-btn is-ghost" aria-pressed={sound} onClick={() => setSound(!sound)} aria-label={sound ? 'Silenciar la alarma' : 'Activar la alarma'}>{sound ? '🔔' : '🔕'}</button>
      <button type="button" className="es-btn is-ghost es-full" onClick={fullscreen} aria-label="Pantalla completa">⛶</button>
      <button type="button" className="es-btn is-primary" disabled={index === cats.length - 1} onClick={() => choose(index + 1)}><L es="Siguiente →" en="Next" /></button>
    </div>
    {ideas && <div className="es-ideas cx-rise"><ul>{topic.questions.map((q, i) => <li key={i}><Text value={q} /></li>)}</ul></div>}
  </section>;
}

const FORMATO: Record<Formato, { label: string; cta: string; ctaEn: string }> = {
  ruleta: { label: '🎡 Ruleta', cta: 'Girar la ruleta', ctaEn: 'Spin the wheel' },
  cartas: { label: '🃏 Cartas', cta: 'Dar vuelta una carta', ctaEn: 'Turn over a card' },
  dado: { label: '🎲 Dado', cta: 'Tirar el dado', ctaEn: 'Roll the die' },
  circuito: { label: '🏋️ Circuito', cta: 'Empezar el circuito', ctaEn: 'Start the circuit' },
  timer: { label: '⏱ 3 minutos', cta: '¡A hablar 3 minutos!', ctaEn: 'Talk for 3 minutes!' },
};

export default function EscenaConversation({ meta, content }: { meta: EscenaMeta; content: ClassicContent }) {
  const storageKey = `spanishcue.clasica.${meta.slug}.level`;
  const [level, setLevel] = useState<LevelId>('B1');
  const [bank, setBank] = useState(false);
  const [english, setEnglish] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- restore the saved level after hydration
  useEffect(() => { const saved = readLevel(storageKey); if (saved) setLevel(saved); }, [storageKey]);
  const pick = (next: LevelId) => {
    setLevel(next);
    try {
      window.localStorage.setItem(storageKey, next);
      const url = new URL(window.location.href); url.searchParams.set('nivel', next); window.history.replaceState(null, '', url);
    } catch { /* the level still changes for this visit */ }
  };
  const cats = content[level].categorias;
  const deck = useDeck(level, cats);
  const style = { '--cx-accent': meta.accent } as CSSProperties;
  const play = () => document.getElementById('es-juego')?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });

  const f = FORMATO[meta.formato];
  return <EnContext.Provider value={english}><main className="cx es" data-escena={meta.escena} data-formato={meta.formato} style={style}>
    <Escena id={meta.escena} className="es-backdrop" />
    <ClassicTopBar title={meta.title} context={meta.kicker}>
      <div className="cx-seg es-levels" role="radiogroup" aria-label="Nivel">
        {LEVEL_IDS.map((id) => <button key={id} type="button" role="radio" aria-checked={id === level} onClick={() => pick(id)}>{id}</button>)}
      </div>
      <button type="button" className={`es-en-toggle${english ? ' is-on' : ''}`} aria-pressed={english} onClick={() => setEnglish((v) => !v)} title="Mostrar el inglés debajo del español">EN</button>
    </ClassicTopBar>

    <header className="es-hero">
      <div className="es-hero-text cx-rise">
        <p className="es-kicker">{f.label} · <L es={`Nivel ${level}`} en={`Level ${level}`} /></p>
        <h1>{meta.title}</h1>
        <button type="button" className="es-btn is-primary es-play" onClick={play}><L es={f.cta} en={f.ctaEn} /> <span aria-hidden="true">↓</span></button>
      </div>
      <figure className="es-cover cx-rise"><img src={meta.image} alt="" width="1200" height="750" /></figure>
    </header>

    <section className="es-play-area" id="es-juego" aria-label="Juego de conversación">
      {meta.formato === 'ruleta' && <Ruleta key={level} cats={cats} deck={deck} />}
      {meta.formato === 'cartas' && <Cartas cats={cats} deck={deck} level={level} />}
      {meta.formato === 'dado' && <Dado key={level} cats={cats} deck={deck} />}
      {meta.formato === 'circuito' && <Circuito cats={cats} deck={deck} level={level} />}
      {meta.formato === 'timer' && <Timer cats={cats} level={level} />}
    </section>

    <section className="es-bank-wrap">
      <button type="button" className="es-btn is-ghost es-bank-toggle" aria-expanded={bank} onClick={() => setBank(!bank)}><L es={`${bank ? 'Ocultar' : 'Ver'} todas las preguntas · ${level}`} en={`${bank ? 'Hide' : 'Show'} all the questions`} /></button>
      {bank && <div className="es-bank cx-rise">{cats.map((c, i) => <div key={i} className="es-bank-cat">
        <h3>{c.icon} <Text value={c.title} /></h3>
        <ol>{c.questions.map((q, j) => <li key={j}><Text value={q} /></li>)}</ol>
      </div>)}</div>}
    </section>
  </main></EnContext.Provider>;
}
