'use client';

// «Habla ya» (2026-12-08): the survival-Spanish series inside the classic
// conversation classes. Ale's brief: travellers and beginners who want to speak
// in about three months need the basics (introduce yourself, order, ask the
// way…), taught in a dynamic, interactive way that is NOT a grammar class, with
// slides that slide one after another, a downloadable PDF and one main goal the
// student really reaches by the end. Each class is a passport: every block is a
// stop that gets stamped; the class ends with role-plays and a timed challenge
// where the student completes the mission alone.
import { createPortal } from 'react-dom';
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ClassicTopBar } from '../TopBar';
import { avance, letras, lineasDe, presentacion, LETTERS, type Raw } from './arma';
import { ageWord, numberWord, type Paso, type PasosTexto, type Bi, type Bloque, type HablaYaContent, type HablaYaMeta, type Linea2 } from './types';
import '../clasicas.css';
import './habla-ya.css';

type Slide =
  | { kind: 'portada' }
  | { kind: 'paso'; paso: number } | { kind: 'claves' }
  | { kind: 'frases' | 'dialogo' | 'ojo' | 'arma' | 'habla' | 'numeros'; bloque: number }
  | { kind: 'presentacion' } | { kind: 'ruleta' } | { kind: 'roleplay' } | { kind: 'desafio' } | { kind: 'resumen' };

const reduced = () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

// Voices (2026-12-09): Ale heard the device voice (on a Mac Chrome can pick a robotic,
// English-sounding one) and called it horrible. Every fixed line of the class is now
// recorded with native neural voices (es-MX Dalia / Jorge, scripts/generate-habla-ya-audio.py)
// and played from MP3 sprites; the manifest is keyed by a hash of the spoken text. Only the
// student's own typed sentences (his name, his city…) fall back to the best Spanish voice
// of the device, never a novelty or English one.
const cleanSpoken = (text: string) => text.replace(/\([^)]*\)/g, '').replace(/[«»]/g, '').replace(/\s+/g, ' ').trim();
function fnv1a(text: string) {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(text)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
type Clip = [string, number, number];
let clips: Record<string, Clip> | null = null;
let clipsFor = '';
function loadClips(slug: string) {
  if (clipsFor === slug || typeof window === 'undefined') return;
  clipsFor = slug;
  clips = null;
  fetch(`/datos/habla-ya-voz/${slug}.json`)
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (clipsFor !== slug) return;
      clips = (data as { clips?: Record<string, Clip> } | null)?.clips ?? null;
      // Decode every sprite up front so a tap plays at once (Ale 2026-12-11: «tiene delay», «se reproduce 2 veces»).
      for (const file of new Set(Object.values(clips ?? {}).map((c) => c[0]))) void decodeSprite(file);
    })
    .catch(() => { /* device voice stays as the fallback */ });
}
// Novelty and low-quality system voices that sound robotic or English (macOS «Eddy», «Flo», «Grandpa»…).
const BAD_VOICE = /(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|compact|espeak)/i;
const GOOD_VOICE = /(natural|online|neural|premium|enhanced|mejorada|google|paulina|m[oó]nica|dalia|jorge|elena|tom[aá]s|salom[eé]|helena|sabina|laura|pablo|ximena|elvira|[aá]lvaro)/i;
function bestSpanishVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices().filter((v) => /^es([-_]|$)/i.test(v.lang) && !BAD_VOICE.test(v.name));
  const score = (v: SpeechSynthesisVoice) => (GOOD_VOICE.test(v.name) ? 0 : 2) + (/^es[-_](MX|419|US|AR|CO)/i.test(v.lang) ? 0 : 1);
  return voices.sort((a, b) => score(a) - score(b))[0] ?? null;
}
// Web Audio sprites (2026-12-11): a fresh <audio src="…#t=a,b"> per tap reloaded the MP3 (delay) and stopped
// only on the next «timeupdate», up to ~250 ms late, so the start of the NEXT clip leaked in (heard as a
// second word). Decoded buffers play the exact segment, instantly; <audio> stays only as a fallback.
let ctx: AudioContext | null = null;
const sprites = new Map<string, Promise<AudioBuffer | null>>();
const decoded = new Map<string, AudioBuffer>();
function audioCtx(): AudioContext | null {
  if (ctx) return ctx;
  const AC = typeof window !== 'undefined' ? (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext) : undefined;
  if (!AC) return null;
  try { ctx = new AC(); } catch { ctx = null; }
  return ctx;
}
function decodeSprite(file: string): Promise<AudioBuffer | null> {
  const known = sprites.get(file);
  if (known) return known;
  const c = audioCtx();
  const job = !c ? Promise.resolve(null) : fetch(`/audio/habla-ya/${file}`)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
    .then((buf) => c.decodeAudioData(buf))
    .then((b) => { decoded.set(file, b); return b; })
    .catch(() => { sprites.delete(file); return null; });
  sprites.set(file, job);
  return job;
}
let source: AudioBufferSourceNode | null = null;
let player: HTMLAudioElement | null = null;
let queueId = 0;
function stopAll() {
  queueId++;
  if (source) { const s = source; source = null; try { s.onended = null; s.stop(); } catch { /* already stopped */ } }
  player?.pause();
  player = null;
  try { window.speechSynthesis?.cancel(); } catch { /* no engine */ }
}
/** Plays one line: the recorded clip when there is one, else the device's best Spanish voice. Resolves when it ends. */
function playOne(text: string, id: number): Promise<void> {
  return new Promise((resolve) => {
    if (id !== queueId) { resolve(); return; }
    const clean = cleanSpoken(text);
    const clip = clips?.[fnv1a(clean)];
    const c = clip ? audioCtx() : null;
    const buf = clip ? decoded.get(clip[0]) : undefined;
    if (clip && c && buf) {
      const [, start, end] = clip;
      const node = c.createBufferSource();
      node.buffer = buf;
      node.connect(c.destination);
      source = node;
      node.onended = () => { if (source === node) source = null; resolve(); };
      const go = () => { if (id !== queueId) { resolve(); return; } try { node.start(0, start, Math.max(0.05, end - start)); } catch { resolve(); } };
      if (c.state === 'suspended') c.resume().then(go, go); else go();
      return;
    }
    if (clip) void decodeSprite(clip[0]);
    if (clip && typeof Audio !== 'undefined') {
      const [file, start, end] = clip;
      const a = new Audio(`/audio/habla-ya/${file}#t=${start},${end}`);
      player = a;
      let done = false;
      const finish = () => { if (done) return; done = true; a.pause(); resolve(); };
      a.addEventListener('pause', finish);
      a.addEventListener('ended', finish);
      a.addEventListener('timeupdate', () => { if (a.currentTime >= end) finish(); });
      a.play().catch(() => { done = true; speakDevice(clean).then(resolve); });
      return;
    }
    speakDevice(clean).then(resolve);
  });
}
function speakDevice(clean: string): Promise<void> {
  return new Promise((resolve) => {
    try {
      const synth = window.speechSynthesis;
      if (!synth || !clean) { resolve(); return; }
      const u = new SpeechSynthesisUtterance(clean);
      const voice = bestSpanishVoice();
      if (voice) u.voice = voice;
      u.lang = voice?.lang ?? 'es-MX';
      u.rate = 0.9;
      u.onend = () => resolve();
      u.onerror = () => resolve();
      synth.speak(u);
    } catch { resolve(); }
  });
}

/** Tap any phrase to hear it. Notes in brackets are not read. */
function speak(text: string) {
  stopAll();
  void playOne(text, queueId);
}

/** Several lines in a row (a whole dialogue or the student's script). */
async function speakAll(texts: string[]) {
  stopAll();
  const id = queueId;
  for (const text of texts) {
    if (id !== queueId) return;
    await playOne(text, id);
    await new Promise((r) => window.setTimeout(r, 250));
  }
}

function chime(ok: boolean) {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    (ok ? [660, 990] : [300]).forEach((f, i) => {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
      const at = ctx.currentTime + i * 0.12;
      g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.14, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.35);
      o.start(at); o.stop(at + 0.4);
    });
    window.setTimeout(() => ctx.close(), 900);
  } catch { /* silent */ }
}

function T({ v, en, as: Tag = 'span', className }: { v: Bi; en: boolean; as?: 'span' | 'p' | 'h2' | 'h3' | 'li'; className?: string }) {
  return <Tag className={className}>{v.es}{en && <small className="hy-en" lang="en">{v.en}</small>}</Tag>;
}

function Say({ text }: { text: string }) {
  return <button type="button" className="hy-say" onClick={(e) => { e.stopPropagation(); speak(text); }} aria-label={`Escuchar: ${text}`} title="Escuchar">🔊</button>;
}

function Phrase({ v, en }: { v: Bi; en: boolean }) {
  return <li className="hy-phrase"><Say text={v.es} /><span className="hy-phrase-es">{v.es}</span>{en && <small className="hy-en" lang="en">{v.en}</small>}</li>;
}

function Numeros({ bloque, en }: { bloque: Bloque; en: boolean }) {
  const numeros = bloque.numeros!;
  const max = numeros.max ?? 100;
  const step = numeros.step ?? 1;
  const [n, setN] = useState(numeros.inicial ?? 34);
  return <div className="hy-num">
    <div className="hy-num-builder">
      <p className="hy-kicker">Desliza el contador</p>
      <div className="hy-num-big"><b>{n}</b><span>{numberWord(n, numeros)}</span></div>
      <input type="range" min={0} max={max} step={step} value={n} onChange={(e) => setN(Number(e.target.value))} aria-label="Número" />
      <div className="hy-num-row">
        <button type="button" className="hy-btn is-ghost" onClick={() => setN((v) => Math.max(0, v - step))}>−{step}</button>
        <button type="button" className="hy-btn is-ghost" onClick={() => setN((v) => Math.min(max, v + step))}>+{step}</button>
        <button type="button" className="hy-btn is-ghost" onClick={() => setN((v) => Math.min(max, v + step * 10))}>+{step * 10}</button>
        {max > 100 && <button type="button" className="hy-btn is-ghost" onClick={() => setN((v) => Math.min(max, v + 100))}>+100</button>}
        <button type="button" className="hy-btn" onClick={() => speak(numberWord(n, numeros))}>🔊 {numberWord(n, numeros)}</button>
      </div>
    </div>
    <div className="hy-num-people">
      <p className="hy-kicker">Cómo funcionan</p>
      <ul className="hy-rules">{numeros.reglas.map((r) => <T key={r.es} v={r} en={en} as="li" />)}</ul>
    </div>
  </div>;
}

/** «Arma tu frase»: the student answers about HIMSELF and sees (and hears) his own sentences. */
function Arma({ bloque, en, raw, setRaw, ella }: { bloque: Bloque; en: boolean; raw: Raw; setRaw: (id: string, value: Raw[string]) => void; ella: boolean }) {
  return <div className="hy-arma">
    {(bloque.arma ?? []).map((part) => {
      const lines = lineasDe(part, bloque, raw, ella);
      const v = raw[part.id];
      return <div className="hy-part" key={part.id}>
        <T v={part.label} en={en} as="p" className="hy-part-q" />
        {part.tipo === 'chips' && <div className="hy-chips">{part.opciones.map((o, i) => <button type="button" key={o.es} aria-pressed={v === i} className={`hy-chip is-pick${v === i ? ' is-on' : ''}`} onClick={() => setRaw(part.id, v === i ? null : i)}>{ella && o.ella ? o.ella : o.es}{en && <small lang="en">{o.en}</small>}</button>)}</div>}
        {part.tipo === 'gustos' && <div className="hy-chips">{part.opciones.map((o, i) => { const list = Array.isArray(v) ? v : []; const on = list.includes(i); return <button type="button" key={o.es} aria-pressed={on} className={`hy-chip is-pick${on ? ' is-on' : ''}`} onClick={() => setRaw(part.id, on ? list.filter((x) => x !== i) : [...list, i].slice(-3))}>{o.es}{en && <small lang="en">{o.en}</small>}</button>; })}</div>}
        {part.tipo === 'texto' && <>
          <label className="hy-input"><span>{part.plantilla.split('{x}')[0]}</span><input type="text" value={typeof v === 'string' ? v : ''} placeholder="escribe aquí lo tuyo" maxLength={60} onChange={(e) => setRaw(part.id, e.target.value)} /><span>{part.plantilla.split('{x}')[1]}</span></label>
          <p className="hy-example">Ejemplo: <i>{part.plantilla.replace('{x}', part.ejemplo)}</i> → tú escribes el tuyo.</p>
          {part.deletrear && bloque.alfabeto && <Deletreo name={typeof v === 'string' ? v : ''} alfabeto={bloque.alfabeto} />}
        </>}
        {part.tipo === 'pais' && (() => { const val = v && typeof v === 'object' && !Array.isArray(v) ? v : { pais: null, otro: '' }; return <>
          <div className="hy-chips">{bloque.nacionalidades?.map((x, i) => <button type="button" key={x.pais} aria-pressed={val.pais === i} className={`hy-chip is-pick${val.pais === i ? ' is-on' : ''}`} onClick={() => setRaw(part.id, { pais: val.pais === i ? null : i, otro: '' })}>{x.pais}</button>)}</div>
          <label className="hy-input"><span>Otro país: Soy de</span><input type="text" value={val.otro} placeholder="escribe tu país" maxLength={40} onChange={(e) => setRaw(part.id, { pais: null, otro: e.target.value })} /><span>.</span></label>
        </>; })()}
        {part.tipo === 'edad' && bloque.numeros && (() => { const age = typeof v === 'number' && v >= 0 ? v : 30; return <div className="hy-num-builder is-inline">
          <div className="hy-num-big"><b>{typeof v === 'number' && v < 0 ? '—' : age}</b><span>{typeof v === 'number' && v < 0 ? 'prefiero no decirlo' : numberWord(age, bloque.numeros)}</span></div>
          <input type="range" min={1} max={100} value={age} onChange={(e) => setRaw(part.id, Number(e.target.value))} aria-label="Tu edad" />
          <div className="hy-num-row">
            <button type="button" className="hy-btn is-ghost" onClick={() => setRaw(part.id, Math.max(1, age - 1))}>−1</button>
            <button type="button" className="hy-btn is-ghost" onClick={() => setRaw(part.id, Math.min(100, age + 1))}>+1</button>
            <button type="button" className="hy-btn is-ghost" onClick={() => setRaw(part.id, -1)}>Prefiero no decirlo</button>
          </div>
        </div>; })()}
        {part.tipo === 'cantidad' && bloque.numeros && (() => { const n = typeof v === 'number' ? v : part.inicial; return <div className="hy-num-builder is-inline">
          <div className="hy-num-big"><b>{n}</b><span>{numberWord(n, bloque.numeros)}</span></div>
          <input type="range" min={part.min} max={part.max} step={part.step} value={n} onChange={(e) => setRaw(part.id, Number(e.target.value))} aria-label={part.label.es} />
          <div className="hy-num-row">
            <button type="button" className="hy-btn is-ghost" onClick={() => setRaw(part.id, Math.max(part.min, n - part.step))}>−{part.step}</button>
            <button type="button" className="hy-btn is-ghost" onClick={() => setRaw(part.id, Math.min(part.max, n + part.step))}>+{part.step}</button>
            <button type="button" className="hy-btn is-ghost" onClick={() => setRaw(part.id, Math.min(part.max, n + part.step * 10))}>+{part.step * 10}</button>
          </div>
        </div>; })()}
        <div className={`hy-mine${lines ? ' is-on' : ''}`} aria-live="polite">
          {lines ? lines.map((l) => <p key={l.id}><Say text={l.es} /> <b>{l.es}</b>{en && <small className="hy-en" lang="en">{l.en}</small>}</p>) : <p className="hy-mine-hint">{part.tipo === 'texto' && part.opcional ? 'Opcional' : 'Tu frase aparece aquí'}</p>}
        </div>
      </div>;
    })}
  </div>;
}

/** Spelling help right where the student types his name: his letters as tiles, and the whole alphabet one tap away. */
function Deletreo({ name, alfabeto }: { name: string; alfabeto: string[] }) {
  const tiles = letras(name, alfabeto);
  return <div className="hy-spell">
    {tiles.length > 0 && <div className="hy-spell-tiles" aria-label="Tu nombre letra por letra">
      {tiles.map((l, k) => <button type="button" key={k} onClick={() => speak(l.nombre)}><b>{l.letra}</b><span>{l.nombre}</span></button>)}
      <button type="button" className="hy-btn is-ghost" onClick={() => speakAll(tiles.map((l) => l.nombre))}>🔊 Deletrear</button>
    </div>}
    <details className="hy-abc-drop">
      <summary>🔤 Ver el abecedario (toca una letra para oírla)</summary>
      <div className="hy-abc">{alfabeto.map((l, k) => <button type="button" key={l} onClick={() => speak(l)}><b>{LETTERS[k] ?? ''}</b><span>{l}</span></button>)}</div>
    </details>
  </div>;
}

/** A short real exchange: listen to all of it, or tap one line. */
function Dialogo({ lines, en }: { lines: Linea2[]; en: boolean }) {
  const speakers = [...new Set(lines.map((l) => l.quien))];
  return <div className="hy-dialog">
    <button type="button" className="hy-btn" onClick={() => speakAll(lines.map((l) => l.es))}>🔊 Escuchar el diálogo</button>
    <ol>{lines.map((l, k) => <li key={k} className={speakers.indexOf(l.quien) % 2 ? 'is-right' : ''}>
      <span className="hy-who">{l.quien}</span>
      <button type="button" className="hy-bubble" onClick={() => speak(l.es)}>{l.es}{en && <small className="hy-en" lang="en">{l.en}</small>}</button>
    </li>)}</ol>
  </div>;
}

/** «¿Qué te dicen?»: the wheel lands on a real question, says it, and the student answers about himself. */
function Ruleta({ data, en }: { data: NonNullable<HablaYaContent['ruleta']>; en: boolean }) {
  const [at, setAt] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [idea, setIdea] = useState(false);
  const [seen, setSeen] = useState<number[]>([]);
  const q = data.preguntas[at];
  function spin() {
    if (spinning) return;
    setIdea(false);
    const pool = data.preguntas.map((_, k) => k).filter((k) => !seen.includes(k));
    const options = pool.length ? pool : data.preguntas.map((_, k) => k);
    const target = options[Math.floor(Math.random() * options.length)];
    if (reduced()) { setAt(target); setSeen((s) => (pool.length ? [...s, target] : [target])); speak(data.preguntas[target].es); return; }
    setSpinning(true);
    let ticks = 0;
    const id = window.setInterval(() => {
      ticks += 1;
      setAt(Math.floor(Math.random() * data.preguntas.length));
      if (ticks >= 12) {
        window.clearInterval(id);
        setAt(target);
        setSeen((s) => (pool.length ? [...s, target] : [target]));
        setSpinning(false);
        speak(data.preguntas[target].es);
      }
    }, 90);
  }
  return <div className="hy-wheel">
    <div className={`hy-wheel-card${spinning ? ' is-spinning' : ''}`} aria-live="polite">
      <p className="hy-kicker">Te dicen…</p>
      <p className="hy-wheel-q">{q.es}</p>
      {en && <small className="hy-en" lang="en">{q.en}</small>}
      {idea && q.pista && <p className="hy-wheel-idea">💬 {q.pista.es}{en && <small className="hy-en" lang="en">{q.pista.en}</small>}</p>}
    </div>
    <div className="hy-num-row">
      <button type="button" className="hy-btn is-big" onClick={spin} disabled={spinning}>🎡 Girar</button>
      <button type="button" className="hy-btn is-ghost" onClick={() => speak(q.es)}>🔊 Otra vez</button>
      {q.pista && <button type="button" className="hy-btn is-ghost" aria-pressed={idea} onClick={() => setIdea((x) => !x)}>{idea ? 'Tapar la idea' : '¿Te trabás? Ver una idea'}</button>}
      <span className="hy-count">{seen.length}/{data.preguntas.length}</span>
    </div>
  </div>;
}

function Extra({ bloque, en }: { bloque: Bloque; en: boolean }) {
  const [female, setFemale] = useState(false);
  if (bloque.alfabeto) return <div className="hy-extra"><p className="hy-kicker">El alfabeto para deletrear</p><div className="hy-abc">{bloque.alfabeto.map((l, k) => <button type="button" key={l} onClick={() => speak(l)}><b>{LETTERS[k] ?? ''}</b><span>{l}</span></button>)}</div></div>;
  const list = bloque.nacionalidades ?? bloque.profesiones;
  if (!list) return null;
  return <div className="hy-extra">
    <div className="hy-extra-head">
      <p className="hy-kicker">{bloque.nacionalidades ? 'Países y nacionalidades' : 'Profesiones'}</p>
      <div className="hy-seg" role="group" aria-label="Masculino o femenino">
        <button type="button" aria-pressed={!female} onClick={() => setFemale(false)}>él</button>
        <button type="button" aria-pressed={female} onClick={() => setFemale(true)}>ella</button>
      </div>
    </div>
    <div className="hy-chips">
      {bloque.nacionalidades?.map((x) => <button type="button" key={x.pais} className="hy-chip" onClick={() => speak(`Soy de ${x.pais}. Soy ${female ? x.ella : x.el}.`)}><small>{x.pais}</small>{female ? x.ella : x.el}</button>)}
      {bloque.profesiones?.map((x) => <button type="button" key={x.el} className="hy-chip" onClick={() => speak(`Soy ${female ? x.ella : x.el}.`)}>{female ? x.ella : x.el}{en && <small lang="en">{x.en}</small>}</button>)}
    </div>
  </div>;
}

function Desafio({ content, en, mine }: { content: HablaYaContent; en: boolean; mine: { id: string; es: string }[] }) {
  const d = content.desafio;
  const [script, setScript] = useState(false);
  const [left, setLeft] = useState(d.segundos);
  const [running, setRunning] = useState(false);
  const [ticks, setTicks] = useState<boolean[]>(() => d.checklist.map(() => false));
  const endAt = useRef(0);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      const next = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000));
      setLeft(next);
      if (next === 0) { setRunning(false); chime(true); }
    }, 200);
    return () => window.clearInterval(id);
  }, [running]);
  const count = ticks.filter(Boolean).length;
  const done = count === ticks.length;
  const pct = left / d.segundos;
  return <div className="hy-challenge">
    <div className="hy-clock" style={{ '--p': pct } as CSSProperties}>
      <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" className="hy-clock-bg" /><circle cx="60" cy="60" r="52" className="hy-clock-fg" pathLength={1} /></svg>
      <b>{left}</b><span>segundos</span>
    </div>
    <div className="hy-challenge-side">
      <div className="hy-num-row">
        <button type="button" className="hy-btn" onClick={() => { if (running) { setRunning(false); return; } endAt.current = Date.now() + (left || d.segundos) * 1000; if (!left) setLeft(d.segundos); setRunning(true); }}>{running ? '⏸ Pausa' : left === d.segundos ? '▶ Empezar' : left ? '▶ Seguir' : '↺ Otra vez'}</button>
        <button type="button" className="hy-btn is-ghost" onClick={() => { setRunning(false); setLeft(d.segundos); setTicks(d.checklist.map(() => false)); }}>Reiniciar</button>
        {mine.length > 0 && <button type="button" className="hy-btn is-ghost" aria-pressed={script} onClick={() => setScript((v) => !v)}>{script ? 'Tapar mi guion' : 'Ver mi guion'}</button>}
      </div>
      {script && <ol className="hy-script">{mine.map((m) => <li key={m.id}>{m.es}</li>)}</ol>}
      <ul className="hy-check">
        {d.checklist.map((c, i) => <li key={c.es}><button type="button" aria-pressed={ticks[i]} className={ticks[i] ? 'is-on' : ''} onClick={() => setTicks((tk) => tk.map((v, j) => (j === i ? !v : v)))}><span className="hy-check-box" aria-hidden="true">{ticks[i] ? '✓' : ''}</span><T v={c} en={en} /></button></li>)}
      </ul>
      <p className="hy-score">{count} / {ticks.length}</p>
    </div>
    {done && <div className="hy-stamp-big" role="status"><span>MISIÓN CUMPLIDA</span><small>{content.serie.es} · {content.numero}</small></div>}
  </div>;
}

/** «Paso a paso»: the big question, the pattern with a blank, two examples, and the introduction growing below. */
/** 0–100 chart: click a number and it pops up big, spelt out and spoken. */
function TablaNumeros({ numeros }: { numeros: NonNullable<Bloque['numeros']> }) {
  const [n, setN] = useState<number | null>(null);
  const open = (v: number) => { const x = Math.max(0, Math.min(100, v)); setN(x); speak(numberWord(x, numeros)); };
  useEffect(() => {
    if (n === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setN(null);
      if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); open(n + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); open(n - 1); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });
  return <div className="hy-tabla">
    <div className="hy-tabla-grid">{Array.from({ length: 101 }, (_, k) => <button type="button" key={k} className={k % 10 === 0 ? 'is-ten' : ''} onClick={() => open(k)}>{k}</button>)}</div>
    {n !== null && typeof document !== 'undefined' && createPortal(<div className="hy-tabla-pop" role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) setN(null); }}>
      <div className="hy-tabla-card">
        <b>{n}</b>
        <p className="hy-tabla-word">{numberWord(n, numeros)}</p>
        <p className="hy-tabla-age">Tengo {ageWord(n, numeros)} años.</p>
        <div className="hy-tabla-row">
          <button type="button" className="hy-btn is-ghost" onClick={() => open(n - 1)}>←</button>
          <button type="button" className="hy-btn" onClick={() => speak(numberWord(n, numeros))}>🔊 Otra vez</button>
          <button type="button" className="hy-btn is-ghost" onClick={() => speak(`Tengo ${ageWord(n, numeros)} años.`)}>🔊 Tengo… años</button>
          <button type="button" className="hy-btn is-ghost" onClick={() => open(n + 1)}>→</button>
          <button type="button" className="hy-btn is-ghost" onClick={() => setN(null)}>Cerrar ✕</button>
        </div>
      </div>
    </div>, document.querySelector('main.hy') ?? document.body)}
  </div>;
}

/** «Estoy casado.» + «Estoy casada.» → «Estoy casado / casada.» (only the last word changes). */
function opcionLabel(x: { es: string; ella?: string }) {
  if (!x.ella) return x.es;
  const a = x.es.replace(/\.$/, '').split(' ');
  const b = x.ella.replace(/\.$/, '').split(' ');
  return a.length === b.length && a.slice(0, -1).join(' ') === b.slice(0, -1).join(' ') ? `${a.join(' ')} / ${b[b.length - 1]}.` : `${x.es} / ${x.ella}`;
}
/** The introduction growing below each step. With paragraphs (`parrafo`), every paragraph reached so far is
 *  shown, one under the other; the final slide shows the whole introduction, paragraph by paragraph. */
const PASOS_TEXTO: PasosTexto = { caja: 'Mi presentación', tag: 'Preséntate', final: { es: '¡Ahora preséntate entero!', en: 'Now introduce yourself, all of it!' } };
function MiPresentacion({ pasos, i, final, en, caja = PASOS_TEXTO.caja }: { pasos: Paso[]; i: number; final: boolean; en: boolean; caja?: string }) {
  const groups: { titulo?: Bi; items: { p: Paso; k: number }[] }[] = [];
  pasos.forEach((p, k) => { if (!groups.length || p.parrafo) groups.push({ titulo: p.parrafo, items: [] }); groups[groups.length - 1].items.push({ p, k }); });
  const line = (items: { p: Paso; k: number }[]) => items.filter(({ k }) => final || k <= i).map(({ p, k }) => <span key={p.modelo} className={!final && k === i ? 'is-new' : ''}>{p.modelo} </span>);
  if (groups.length < 2) return <div className={`hy-paso-mine${final ? ' is-final' : ''}`}><p className="hy-kicker">{caja}</p><p>{line(groups[0]?.items ?? [])}</p></div>;
  if (final) return <div className="hy-paso-mine is-final is-long">
    <p className="hy-kicker">{caja} · {groups.length} párrafos</p>
    {groups.map((g, n) => <div key={n} className="hy-paso-par"><p className="hy-paso-par-t">{n + 1}. {g.titulo?.es}{en && g.titulo && <small className="hy-en" lang="en"> · {g.titulo.en}</small>}</p><p>{line(g.items)}</p></div>)}
  </div>;
  // Ale 2026-12-11: previous paragraphs stay one tap away (collapsed, in order) for doubts; the current one is open.
  const n = groups.findIndex((g) => g.items.some(({ k }) => k === i));
  return <div className="hy-paso-mine is-long">
    <p className="hy-kicker">{caja} · párrafo {n + 1} de {groups.length}</p>
    {groups.slice(0, n).map((g, m) => <details key={m} className="hy-paso-par hy-paso-prev"><summary className="hy-paso-par-t">{m + 1}. {g.titulo?.es}{en && g.titulo && <small className="hy-en" lang="en"> · {g.titulo.en}</small>} · ver</summary><p>{line(g.items)}</p></details>)}
    <div className="hy-paso-par"><p className="hy-paso-par-t">{n + 1}. {groups[n].titulo?.es}{en && groups[n].titulo && <small className="hy-en" lang="en"> · {groups[n].titulo!.en}</small>}</p><p>{line(groups[n].items)}</p></div>
  </div>;
}
/** Spelling screen of «Paso a paso» (Ale 2026-12-11: «tenía spelling y todo»): the whole alphabet always
 *  visible with audio, and a box where the student types his name to see and hear it letter by letter. */
function PasoDeletreo({ alfabeto }: { alfabeto: string[] }) {
  const [name, setName] = useState('');
  const tiles = letras(name, alfabeto);
  return <div className="hy-paso-abc">
    <p className="hy-kicker">El abecedario · toca una letra para oírla</p>
    <div className="hy-abc">{alfabeto.map((l, k) => <button type="button" key={l} onClick={() => speak(l)}><b>{LETTERS[k] ?? ''}</b><span>{l}</span></button>)}</div>
    <label className="hy-paso-abc-name"><span>Escribe tu nombre:</span>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ana" autoComplete="off" spellCheck={false} />
    </label>
    {tiles.length > 0 && <div className="hy-spell-tiles" aria-label="Tu nombre letra por letra">
      {tiles.map((l, k) => <button type="button" key={k} onClick={() => speak(l.nombre)}><b>{l.letra}</b><span>{l.nombre}</span></button>)}
      <button type="button" className="hy-btn is-ghost" onClick={() => speakAll(tiles.map((l) => l.nombre))}>🔊 Deletrear</button>
    </div>}
  </div>;
}
/** Birthday step: tap a day and a month, the date sentence builds itself and can be heard. */
function PasoCalendario({ cal, numeros, en }: { cal: NonNullable<Paso['calendario']>; numeros?: Bloque['numeros']; en: boolean }) {
  const [dia, setDia] = useState<number | null>(null);
  const [mes, setMes] = useState<number | null>(null);
  const word = (n: number) => (numeros ? numberWord(n, numeros) : String(n));
  const frase = dia != null && mes != null ? `Mi cumpleaños es el ${word(dia)} de ${cal.meses[mes].es}.` : null;
  return <div className="hy-paso-cal">
    <div>
      <p className="hy-kicker">Los meses{en && <small className="hy-en" lang="en"> · The months</small>}</p>
      <div className="hy-cal-meses">{cal.meses.map((m, k) => <button type="button" key={m.es} aria-pressed={mes === k} onClick={() => { setMes(k); speak(m.es); }}>{m.es}{en && <small lang="en">{m.en}</small>}</button>)}</div>
    </div>
    <div>
      <p className="hy-kicker">Los días del mes · toca un número para oírlo{en && <small className="hy-en" lang="en"> · Days of the month</small>}</p>
      <div className="hy-cal-dias">{Array.from({ length: 31 }, (_, k) => k + 1).map((n) => <button type="button" key={n} aria-pressed={dia === n} onClick={() => { setDia(n); speak(word(n)); }}><b>{n}</b><span>{word(n)}</span></button>)}</div>
    </div>
    {frase && <p className="hy-cal-frase"><button type="button" className="hy-btn is-ghost" onClick={() => speakAll([word(dia!), cal.meses[mes!].es])}>🔊</button> {frase}</p>}
    <div>
      <p className="hy-kicker">Los días de la semana{en && <small className="hy-en" lang="en"> · Days of the week</small>}</p>
      <div className="hy-chips">{cal.semana.map((d) => <button type="button" key={d.es} className="hy-chip" onClick={() => speak(d.es)}>{d.es}{en && <small lang="en">{d.en}</small>}</button>)}</div>
    </div>
  </div>;
}
/** Slider for prices or amounts on a «Paso a paso» step: the number, in words, inside the step's sentence, with audio. */
function PasoContador({ c, numeros }: { c: NonNullable<Paso['contador']>; numeros: NonNullable<Bloque['numeros']> }) {
  const max = numeros.max ?? 100;
  const step = numeros.step ?? 1;
  const [n, setN] = useState(c.inicial ?? numeros.inicial ?? 20);
  const frase = c.frase.replace('{n}', numberWord(n, numeros));
  return <div className="hy-paso-cont">
    <p className="hy-kicker">Mueve el contador · toca 🔊 para oírlo</p>
    <div className="hy-num-big"><b>{n}</b><span>{numberWord(n, numeros)}</span></div>
    <input type="range" min={0} max={max} step={step} value={n} onChange={(e) => setN(Number(e.target.value))} aria-label="Número" />
    <p className="hy-cal-frase"><button type="button" className="hy-btn is-ghost" onClick={() => speak(numberWord(n, numeros))}>🔊</button> {frase}</p>
  </div>;
}
function PasoSlide({ pasos, i, en, numeros, alfabeto, texto = PASOS_TEXTO }: { pasos: Paso[]; i: number; en: boolean; numeros?: Bloque['numeros']; alfabeto?: string[]; texto?: PasosTexto }) {
  const final = i >= pasos.length;
  const p = pasos[Math.min(i, pasos.length - 1)];
  return <div className="hy-panel hy-paso">
    <p className="hy-tag">{final ? 'Todo junto' : `${texto.tag} · paso ${i + 1} de ${pasos.length}`}</p>
    {final
      ? <h2 className="hy-paso-q">{texto.final.es}{en && <small className="hy-en" lang="en">{texto.final.en}</small>}</h2>
      : <>
        <h2 className="hy-paso-q"><Say text={p.pregunta.es} /> {p.pregunta.es}{en && <small className="hy-en" lang="en">{p.pregunta.en}</small>}</h2>
        <p className="hy-paso-model">{p.modelo}{en && <small className="hy-en" lang="en">{p.en}</small>}</p>
        {p.nota && <p className="hy-paso-nota">💡 {p.nota.es}{en && <small className="hy-en" lang="en">{p.nota.en}</small>}</p>}
        {p.opciones && <div className="hy-paso-opts">{p.opciones.map((g) => <div key={g.label.es}>
          <p className="hy-kicker">{g.label.es}{en && <small className="hy-en" lang="en"> · {g.label.en}</small>}</p>
          <div className="hy-chips">{g.items.map((x) => <button type="button" key={x.es} className="hy-chip" onClick={() => speakAll(x.ella ? [x.es, x.ella] : [x.es])}>{opcionLabel(x)}{en && <small lang="en">{x.en}</small>}</button>)}</div>
        </div>)}</div>}
        <ul className="hy-paso-ej">{p.ejemplos.map((e) => <li key={e}><Say text={e} /> {e}</li>)}</ul>
        {p.tabla && numeros && <TablaNumeros numeros={numeros} />}
        {p.alfabeto && alfabeto && <PasoDeletreo alfabeto={alfabeto} />}
        {p.calendario && <PasoCalendario cal={p.calendario} numeros={numeros} en={en} />}
        {p.contador && numeros && <PasoContador c={p.contador} numeros={numeros} />}
      </>}
    <MiPresentacion pasos={pasos} i={i} final={final} en={en} caja={texto.caja} />
  </div>;
}

/** After «Todo junto» (Ale 2026-12-11): only English key words, in the order of the steps and grouped
 *  by paragraph, so the student says the whole thing in Spanish with no model text. */
function ClavesSlide({ pasos, en }: { pasos: Paso[]; en: boolean }) {
  const groups: { titulo?: Bi; items: Bi[] }[] = [];
  pasos.forEach((p) => { if (!groups.length || p.parrafo) groups.push({ titulo: p.parrafo, items: [] }); if (p.clave) groups[groups.length - 1].items.push(p.clave); });
  let n = 0;
  return <div className="hy-panel hy-claves">
    <p className="hy-tag">Sin ayuda</p>
    <h2 className="hy-paso-q">Ahora solo con estas palabras<small className="hy-en" lang="en">Now with these key words only</small></h2>
    <p className="hy-sub">Mira solo las palabras y dilo todo en español, en este orden, sin leer el texto.</p>
    <div className="hy-claves-grid">{groups.map((g, k) => <div key={k} className="hy-claves-par">
      {g.titulo && <p className="hy-claves-t">{k + 1}. {g.titulo.en}</p>}
      <ol start={n + 1}>{g.items.map((c) => { n += 1; return <li key={c.en}>{c.en}{en && <small lang="es"> · {c.es}</small>}</li>; })}</ol>
    </div>)}</div>
  </div>;
}

function Panel({ tag, title, children, en, sub }: { tag: string; title: Bi; children: ReactNode; en: boolean; sub?: Bi }) {
  return <div className="hy-panel">
    <p className="hy-tag">{tag}</p>
    <T v={title} en={en} as="h2" className="hy-h2" />
    {sub && <T v={sub} en={en} as="p" className="hy-sub" />}
    <div className="hy-body">{children}</div>
  </div>;
}

export default function HablaYa({ meta, content }: { meta: HablaYaMeta; content: HablaYaContent }) {
  const [en, setEn] = useState(false);
  const [at, setAt] = useState(0);
  useEffect(() => { loadClips(meta.slug); return () => stopAll(); }, [meta.slug]);
  const [role, setRole] = useState(0);
  const [raw, setRawState] = useState<Raw>({});
  const [ella, setElla] = useState(false);
  const setRaw = useCallback((id: string, value: Raw[string]) => setRawState((r) => ({ ...r, [id]: value })), []);
  const mine = useMemo(() => presentacion(content, raw, ella), [content, raw, ella]);
  const [pdf, setPdf] = useState<'idle' | 'working' | 'error'>('idle');
  const touch = useRef<{ x: number; y: number } | null>(null);

  const slides = useMemo<Slide[]>(() => {
    const out: Slide[] = [{ kind: 'portada' }];
    (content.pasos ?? []).forEach((_, i) => out.push({ kind: 'paso', paso: i }));
    if (content.pasos?.length) out.push({ kind: 'paso', paso: content.pasos.length });
    if (content.pasos?.some((p) => p.clave)) out.push({ kind: 'claves' });
    content.bloques.forEach((b, i) => {
      out.push({ kind: 'frases', bloque: i });
      if (b.dialogo?.length) out.push({ kind: 'dialogo', bloque: i });
      if (b.numeros) out.push({ kind: 'numeros', bloque: i });
      out.push({ kind: 'ojo', bloque: i });
      if (b.arma?.length) out.push({ kind: 'arma', bloque: i });
      out.push({ kind: 'habla', bloque: i });
    });
    out.push({ kind: 'presentacion' });
    if (content.ruleta?.preguntas.length) out.push({ kind: 'ruleta' });
    out.push({ kind: 'roleplay' }, { kind: 'desafio' }, { kind: 'resumen' });
    return out;
  }, [content.bloques, content.ruleta, content.pasos]);

  const go = useCallback((next: number) => setAt(Math.max(0, Math.min(slides.length - 1, next))), [slides.length]);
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
  // The passport: one stamp per block, then «Roleplay» and «Desafío».
  const stops = [...content.bloques.map((b) => ({ icon: b.icon, label: b.titulo.es })), { icon: '🎭', label: 'Roleplay' }, { icon: '🏁', label: 'Desafío' }];
  const stopOf = (s: Slide) => ('bloque' in s ? s.bloque : s.kind === 'portada' || s.kind === 'paso' || s.kind === 'claves' ? -1 : s.kind === 'desafio' || s.kind === 'resumen' ? content.bloques.length + 1 : content.bloques.length);
  const currentStop = stopOf(current);
  const firstSlideOf = (stop: number) => slides.findIndex((s) => stopOf(s) === stop);

  async function downloadPdf() {
    if (pdf === 'working') return;
    setPdf('working');
    try {
      const { downloadHablaYaPdf } = await import('./pdf');
      await downloadHablaYaPdf(content, mine);
      setPdf('idle');
    } catch {
      setPdf('error');
    }
  }

  function renderSlide(s: Slide, i: number) {
    const near = Math.abs(i - at) <= 1;
    if (!near) return null;
    const b = 'bloque' in s ? content.bloques[s.bloque] : null;
    const tagOf = (word: string) => `Parada ${(b ? content.bloques.indexOf(b) : 0) + 1} · ${word}`;
    switch (s.kind) {
      case 'portada':
        return <div className="hy-cover">
          <div className="hy-cover-text">
            <p className="hy-serie"><span>{content.serie.es}</span> Clase {content.numero}</p>
            <h1>{content.titulo.es}{en && <small className="hy-en" lang="en">{content.titulo.en}</small>}</h1>
            <T v={content.lema} en={en} as="p" className="hy-lema" />
            <div className="hy-mission"><p className="hy-kicker">🎯 Tu misión</p><T v={content.mision} en={en} as="p" /></div>
            <button type="button" className="hy-btn is-big" onClick={() => go(1)}>Empezar el viaje →</button>
            <T v={content.paraQuien} en={en} as="p" className="hy-for" />
          </div>
          <div className="hy-cover-passport" aria-label="Al final de la clase puedes">
            <p className="hy-kicker">Al final puedes…</p>
            <ul>{content.logros.map((l, k) => <li key={l.es}><span className="hy-mini-stamp">{stops[k]?.icon ?? '✓'}</span><T v={l} en={en} /></li>)}</ul>
          </div>
        </div>;
      case 'paso':
        return <PasoSlide pasos={content.pasos!} i={s.paso} en={en} numeros={content.bloques.find((x) => x.numeros)?.numeros} alfabeto={content.bloques.find((x) => x.alfabeto)?.alfabeto} texto={content.pasosTexto} />;
      case 'claves':
        return <ClavesSlide pasos={content.pasos!} en={en} />;
      case 'frases':
        return <Panel tag={tagOf('Frases listas')} title={b!.titulo} sub={b!.meta} en={en}>
          <div className={`hy-frases${b!.alfabeto || b!.nacionalidades || b!.profesiones ? ' has-extra' : ''}`}>
            <ul className="hy-phrases">{b!.frases.map((f) => <Phrase key={f.es} v={f} en={en} />)}</ul>
            <Extra bloque={b!} en={en} />
          </div>
        </Panel>;
      case 'dialogo':
        return <Panel tag={tagOf('Así suena de verdad')} title={{ es: 'Escucha una charla real', en: 'Listen to a real exchange' }} sub={{ es: 'Escúchala, repite cada línea y después hazla con el profe cambiando los datos por los tuyos.', en: 'Listen, repeat each line and then act it out with the teacher using your own details.' }} en={en}>
          <Dialogo lines={b!.dialogo!} en={en} />
        </Panel>;
      case 'ruleta':
        return <Panel tag="¿Qué te dicen?" title={content.ruleta!.titulo} sub={content.ruleta!.sub} en={en}><Ruleta data={content.ruleta!} en={en} /></Panel>;
      case 'numeros':
        return <Panel tag={tagOf('Los números')} title={(b!.numeros!.max ?? 100) > 100 ? { es: 'Precios: del 0 al 1000', en: 'Prices: from 0 to 1000' } : { es: 'Del 0 al 100, sin miedo', en: 'From 0 to 100, no fear' }} en={en}><Numeros bloque={b!} en={en} /></Panel>;
      case 'ojo':
        return <Panel tag={tagOf('Ojo con esto')} title={{ es: 'La trampa que todos pisan', en: 'The trap everybody falls into' }} en={en}>
          <div className="hy-traps">
            {b!.ojo.map((o) => <div className="hy-trap" key={o.mal}>
              <p className="hy-bad"><span aria-hidden="true">✗</span> {o.mal}</p>
              <p className="hy-good"><span aria-hidden="true">✓</span> {o.bien} <Say text={o.bien.split(' / ')[0]} /></p>
              <T v={o.por} en={en} as="p" className="hy-why" />
            </div>)}
            {b!.dato && <div className="hy-dato"><p className="hy-kicker">💡 Dato de viaje</p><T v={b!.dato} en={en} as="p" /></div>}
          </div>
        </Panel>;
      case 'arma':
        return <Panel tag={tagOf('Arma tu frase')} title={{ es: 'Ahora con TUS datos', en: 'Now with YOUR details' }} sub={{ es: 'Elige o escribe: la frase es tuya, con «yo». Tócala para escucharla y dila en voz alta.', en: 'Choose or type: the sentence is yours, with «yo». Tap it to hear it and say it out loud.' }} en={en}>
          {b!.arma!.some((p) => p.tipo === 'chips' && p.opciones.some((o) => o.ella) || p.tipo === 'pais') && <div className="hy-seg is-who" role="group" aria-label="Hombre o mujer"><span>Hablo como</span><button type="button" aria-pressed={!ella} onClick={() => setElla(false)}>hombre</button><button type="button" aria-pressed={ella} onClick={() => setElla(true)}>mujer</button></div>}
          <p className="hy-own">✍️ Son <b>tus</b> datos reales. Lo que aparece como «Ejemplo» es solo un modelo: cámbialo por lo tuyo.</p>
          <Arma bloque={b!} en={en} raw={raw} setRaw={setRaw} ella={ella} />
        </Panel>;
      case 'habla':
        return <Panel tag={tagOf('Tu turno')} title={{ es: '¡Ahora habla tú!', en: 'Now you speak!' }} en={en}>
          <ol className="hy-talk">{b!.habla.map((h) => <T key={h.es} v={h} en={en} as="li" />)}</ol>
          <p className="hy-stamp-note"><span className="hy-mini-stamp">{b!.icon}</span> Parada {s.bloque + 1} sellada. Pasa a la siguiente.</p>
        </Panel>;
      case 'roleplay': {
        const r = content.roleplays[role];
        return <Panel tag="Roleplay" title={{ es: 'Escena real: úsalo todo', en: 'Real scene: use it all' }} en={en}>
          <div className="hy-roles" role="tablist">{content.roleplays.map((x, k) => <button type="button" role="tab" key={x.id} aria-selected={k === role} className={k === role ? 'is-on' : ''} onClick={() => setRole(k)}><span aria-hidden="true">{x.icon}</span>{x.titulo.es}</button>)}</div>
          <div className="hy-role">
            <T v={r.escena} en={en} as="p" className="hy-role-scene" />
            <T v={r.profe} en={en} as="p" className="hy-role-teacher" />
            <ol className="hy-steps">{r.pasos.map((p) => <T key={p.es} v={p} en={en} as="li" />)}</ol>
          </div>
        </Panel>;
      }
      case 'presentacion': {
        const { done, total } = avance(content, raw, ella);
        const tuyo = content.tuyo ?? { tag: 'Tu presentación', titulo: { es: 'Esta es tu presentación', en: 'This is your introduction' }, sub: { es: 'Todo lo que armaste, junto y en orden. Escúchala, léela dos veces en voz alta y después tápala.', en: 'Everything you built, together and in order. Listen to it, read it out loud twice and then cover it.' }, escuchar: 'Escuchar mi presentación' };
        return <Panel tag={tuyo.tag} title={tuyo.titulo} sub={tuyo.sub} en={en}>
          <div className="hy-model">
            <div className="hy-num-row">
              <button type="button" className="hy-btn" disabled={!mine.length} onClick={() => speakAll(mine.map((m) => m.es))}>🔊 {tuyo.escuchar}</button>
              <button type="button" className="hy-btn is-ghost" onClick={() => setRawState({})}>Borrar y empezar otra</button>
              <span className="hy-count">{done}/{total}</span>
            </div>
            {mine.length ? <ul className="hy-phrases is-mine">{mine.map((m) => <Phrase key={m.id} v={m} en={en} />)}</ul> : <p className="hy-why">Todavía no hay frases: vuelve a las paradas y completa «Arma tu frase».</p>}
          </div>
        </Panel>;
      }
      case 'desafio':
        return <Panel tag="Desafío final" title={content.desafio.titulo} sub={content.desafio.consigna} en={en}>
          <Desafio content={content} en={en} mine={mine} />
          <div className="hy-reverse"><T v={content.desafio.vuelta} en={en} as="p" className="hy-kicker" /><div className="hy-chips">{content.desafio.preguntas.map((q) => <button type="button" key={q.es} className="hy-chip" onClick={() => speak(q.es)}>{q.es}{en && <small lang="en">{q.en}</small>}</button>)}</div></div>
        </Panel>;
      case 'resumen':
        return <Panel tag="Chuleta" title={{ es: 'Todo lo de hoy en una página', en: 'Everything from today on one page' }} en={en}>
          <div className="hy-summary">
            {content.bloques.map((x) => <div key={x.id} className="hy-sum-card"><p><span aria-hidden="true">{x.icon}</span> {x.titulo.es}</p><ul>{x.frases.slice(0, 4).map((f) => <li key={f.es}>{f.es}</li>)}</ul></div>)}
          </div>
          <div className="hy-end">
            <button type="button" className="hy-btn is-big" onClick={downloadPdf} aria-busy={pdf === 'working'}>{pdf === 'working' ? 'Preparando el PDF…' : '⬇ Descargar la clase en PDF'}</button>
            {pdf === 'error' && <p role="alert" className="hy-why">No se pudo preparar el PDF. Prueba otra vez.</p>}
            <T v={content.siguiente} en={en} as="p" className="hy-next" />
          </div>
        </Panel>;
    }
  }

  return <main className="cx hy" style={{ '--cx-accent': meta.accent } as CSSProperties}>
    <ClassicTopBar title={meta.title}>
      <button type="button" className={`hy-top-btn${en ? ' is-on' : ''}`} aria-pressed={en} onClick={() => setEn((v) => !v)} title="Mostrar el inglés debajo del español">EN</button>
      <button type="button" className="hy-top-btn" onClick={downloadPdf} title="Descargar la clase en PDF" aria-busy={pdf === 'working'}>{pdf === 'working' ? '…' : 'PDF'}</button>
    </ClassicTopBar>
    <nav className={`hy-passport${stops.length > 9 ? ' is-many' : ''}`} aria-label="Paradas de la clase">
      {stops.map((s, k) => <button type="button" key={s.label} className={`hy-stop${k < currentStop ? ' is-done' : ''}${k === currentStop ? ' is-here' : ''}`} onClick={() => go(firstSlideOf(k))} title={s.label}>
        <span className="hy-stop-icon" aria-hidden="true">{s.icon}</span><span className="hy-stop-label">{s.label}</span>
      </button>)}
    </nav>
    <div className="hy-stage"
      onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
      onTouchEnd={(e) => {
        const start = touch.current; touch.current = null;
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.x; const dy = e.changedTouches[0].clientY - start.y;
        const el = e.target as HTMLElement;
        if (el.closest('input,.hy-words,.hy-built')) return;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) go(at + (dx < 0 ? 1 : -1));
      }}>
      <div className="hy-track" style={{ transform: `translateX(${-at * 100}%)`, transition: reduced() ? 'none' : undefined }}>
        {slides.map((s, i) => <section key={i} className={`hy-slide hy-s-${s.kind}${i === at ? ' is-current' : ''}`} aria-hidden={i !== at} inert={i !== at ? true : undefined} data-block={'bloque' in s ? content.bloques[s.bloque].id : s.kind}>
          {renderSlide(s, i)}
        </section>)}
      </div>
    </div>
    <footer className="hy-nav">
      <button type="button" className="hy-btn is-ghost" disabled={at === 0} onClick={() => go(at - 1)}>← Atrás</button>
      <div className="hy-progress" aria-label={`Slide ${at + 1} de ${slides.length}`}><span style={{ width: `${((at + 1) / slides.length) * 100}%` }} /></div>
      <span className="hy-count">{at + 1}/{slides.length}</span>
      <button type="button" className="hy-btn" disabled={at === slides.length - 1} onClick={() => go(at + 1)}>Siguiente →</button>
    </footer>
  </main>;
}
