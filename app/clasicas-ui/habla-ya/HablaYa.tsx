'use client';

// «Habla ya» (2026-12-08): the survival-Spanish series inside the classic
// conversation classes. Ale's brief: travellers and beginners who want to speak
// in about three months need the basics (introduce yourself, order, ask the
// way…), taught in a dynamic, interactive way that is NOT a grammar class, with
// slides that slide one after another, a downloadable PDF and one main goal the
// student really reaches by the end. Each class is a passport: every block is a
// stop that gets stamped; the class ends with role-plays and a timed challenge
// where the student completes the mission alone.
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ClassicTopBar } from '../TopBar';
import { ageWord, numberWord, type Bi, type Bloque, type Ejercicio, type HablaYaContent, type HablaYaMeta } from './types';
import '../clasicas.css';
import './habla-ya.css';

type Slide =
  | { kind: 'portada' }
  | { kind: 'frases' | 'ojo' | 'practica' | 'habla' | 'numeros'; bloque: number }
  | { kind: 'roleplay' } | { kind: 'identidad' } | { kind: 'modelo' } | { kind: 'desafio' } | { kind: 'resumen' };

const LETTERS = [...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'];
const reduced = () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

/** Device voice in Spanish: tap any phrase to hear it. Notes in brackets are not read. */
function speak(text: string) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const clean = text.replace(/\([^)]*\)/g, '').replace(/[«»]/g, '').trim();
    const u = new SpeechSynthesisUtterance(clean);
    const voices = synth.getVoices();
    const voice = voices.find((v) => /^es[-_](MX|US|419)/i.test(v.lang)) ?? voices.find((v) => /^es\b/i.test(v.lang));
    if (voice) u.voice = voice;
    u.lang = voice?.lang ?? 'es-MX';
    u.rate = 0.9;
    synth.speak(u);
  } catch { /* no speech engine: the text is still on screen */ }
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

function shuffled<T>(list: T[], seed: number): T[] {
  const out = [...list];
  let s = seed * 9301 + 49297;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  if (out.join(' ') === list.join(' ') && out.length > 1) [out[0], out[1]] = [out[1], out[0]];
  return out;
}

function Elegir({ item, en }: { item: Extract<Ejercicio, { tipo: 'elegir' }>; en: boolean }) {
  const [picked, setPicked] = useState<number | null>(null);
  return <div className="hy-ex">
    <div className="hy-ex-head">{item.pista && <span className="hy-pista">{item.pista}</span>}<T v={item.pregunta} en={en} as="p" className="hy-ex-q" /></div>
    <div className="hy-options">
      {item.opciones.map((o, i) => {
        const state = picked === null ? '' : i === item.correcta ? ' is-right' : i === picked ? ' is-wrong' : ' is-dim';
        return <button type="button" key={o} className={`hy-option${state}`} disabled={picked !== null && picked === item.correcta} onClick={() => { setPicked(i); chime(i === item.correcta); if (i === item.correcta) speak(o); }}>{o}</button>;
      })}
    </div>
    {picked !== null && picked !== item.correcta && <button type="button" className="hy-link" onClick={() => setPicked(null)}>Otra vez</button>}
  </div>;
}

function Ordenar({ item, en, seed }: { item: Extract<Ejercicio, { tipo: 'ordenar' }>; en: boolean; seed: number }) {
  const pool = useMemo(() => shuffled(item.palabras.map((w, i) => ({ w, i })), seed).map((x) => x.i), [item.palabras, seed]);
  const [chosen, setChosen] = useState<number[]>([]);
  const done = chosen.length === item.palabras.length;
  const right = done && chosen.every((idx, pos) => item.palabras[idx] === item.palabras[pos]);
  useEffect(() => { if (done) { chime(right); if (right) speak(item.palabras.join(' ')); } }, [done, right, item.palabras]);
  return <div className="hy-ex">
    <div className="hy-ex-head"><span className="hy-pista">🧩</span><T v={item.pregunta} en={en} as="p" className="hy-ex-q" /></div>
    <div className={`hy-built${done ? (right ? ' is-right' : ' is-wrong') : ''}`} aria-live="polite">
      {chosen.length ? chosen.map((idx, pos) => <button type="button" key={pos} className="hy-word is-placed" onClick={() => setChosen((c) => c.filter((_, p) => p !== pos))}>{item.palabras[idx]}</button>) : <span className="hy-built-hint">Toca las palabras en orden</span>}
    </div>
    <div className="hy-words">
      {pool.map((idx) => <button type="button" key={idx} className="hy-word" disabled={chosen.includes(idx)} onClick={() => setChosen((c) => [...c, idx])}>{item.palabras[idx]}</button>)}
    </div>
    {done && !right && <button type="button" className="hy-link" onClick={() => setChosen([])}>Otra vez</button>}
  </div>;
}

function Practica({ bloque, en, index, onDone }: { bloque: Bloque; en: boolean; index: number; onDone: () => void }) {
  const [at, setAt] = useState(0);
  const item = bloque.practica[at];
  return <div className="hy-practica">
    <div className="hy-dots" role="tablist" aria-label="Ejercicios">
      {bloque.practica.map((_, i) => <button type="button" role="tab" key={i} aria-selected={i === at} className={i === at ? 'is-on' : ''} onClick={() => setAt(i)}>{i + 1}</button>)}
    </div>
    {item.tipo === 'elegir' ? <Elegir key={`${index}-${at}`} item={item} en={en} /> : <Ordenar key={`${index}-${at}`} item={item} en={en} seed={index * 10 + at + 3} />}
    <div className="hy-practica-nav">
      <button type="button" className="hy-btn is-ghost" disabled={at === 0} onClick={() => setAt((a) => a - 1)}>← Anterior</button>
      {at < bloque.practica.length - 1
        ? <button type="button" className="hy-btn" onClick={() => setAt((a) => a + 1)}>Siguiente ejercicio →</button>
        : <button type="button" className="hy-btn" onClick={onDone}>¡A hablar! →</button>}
    </div>
  </div>;
}

function Numeros({ bloque, en }: { bloque: Bloque; en: boolean }) {
  const numeros = bloque.numeros!;
  const [n, setN] = useState(34);
  const [who, setWho] = useState<number | null>(null);
  const personas = bloque.personas ?? [];
  const persona = who === null ? null : personas[who];
  return <div className="hy-num">
    <div className="hy-num-builder">
      <p className="hy-kicker">Arma un número</p>
      <div className="hy-num-big"><b>{n}</b><span>{numberWord(n, numeros)}</span></div>
      <input type="range" min={0} max={100} value={n} onChange={(e) => setN(Number(e.target.value))} aria-label="Número" />
      <div className="hy-num-row">
        <button type="button" className="hy-btn is-ghost" onClick={() => setN((v) => Math.max(0, v - 1))}>−1</button>
        <button type="button" className="hy-btn is-ghost" onClick={() => setN((v) => Math.min(100, v + 1))}>+1</button>
        <button type="button" className="hy-btn is-ghost" onClick={() => setN((v) => Math.min(100, v + 10))}>+10</button>
        <button type="button" className="hy-btn" onClick={() => speak(`Tengo ${ageWord(n, numeros)} años`)}>🔊 Tengo {ageWord(n, numeros)} años</button>
      </div>
      <ul className="hy-rules">{numeros.reglas.map((r) => <T key={r.es} v={r} en={en} as="li" />)}</ul>
    </div>
    <div className="hy-num-people">
      <p className="hy-kicker">¿Cuántos años tiene?</p>
      <div className="hy-people">
        {personas.map((p, i) => <button type="button" key={p.nombre} className={`hy-person${who === i ? ' is-on' : ''}`} onClick={() => setWho(i)}><span aria-hidden="true">{p.emoji}</span>{p.nombre}</button>)}
      </div>
      <div className="hy-person-say">
        {persona ? <>
          <p className="hy-person-q">¿Cuántos años tiene {persona.nombre}?</p>
          <details><summary>Ver respuesta</summary><p><b>{persona.nombre} tiene {ageWord(persona.edad, numeros)} años.</b> <Say text={`${persona.nombre} tiene ${ageWord(persona.edad, numeros)} años`} /> <small>({persona.edad})</small></p></details>
        </> : <p className="hy-person-q is-hint">Toca a una persona: el alumno adivina su edad y la dice en voz alta.</p>}
      </div>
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

function Desafio({ content, en }: { content: HablaYaContent; en: boolean }) {
  const d = content.desafio;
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
      </div>
      <ul className="hy-check">
        {d.checklist.map((c, i) => <li key={c.es}><button type="button" aria-pressed={ticks[i]} className={ticks[i] ? 'is-on' : ''} onClick={() => setTicks((tk) => tk.map((v, j) => (j === i ? !v : v)))}><span className="hy-check-box" aria-hidden="true">{ticks[i] ? '✓' : ''}</span><T v={c} en={en} /></button></li>)}
      </ul>
      <p className="hy-score">{count} / {ticks.length}</p>
    </div>
    {done && <div className="hy-stamp-big" role="status"><span>MISIÓN CUMPLIDA</span><small>{content.serie.es} · {content.numero}</small></div>}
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
  const [role, setRole] = useState(0);
  const [card, setCard] = useState<number | null>(null);
  const [pdf, setPdf] = useState<'idle' | 'working' | 'error'>('idle');
  const touch = useRef<{ x: number; y: number } | null>(null);

  const slides = useMemo<Slide[]>(() => {
    const out: Slide[] = [{ kind: 'portada' }];
    content.bloques.forEach((b, i) => {
      out.push({ kind: 'frases', bloque: i });
      if (b.numeros) out.push({ kind: 'numeros', bloque: i });
      out.push({ kind: 'ojo', bloque: i }, { kind: 'practica', bloque: i }, { kind: 'habla', bloque: i });
    });
    out.push({ kind: 'roleplay' }, { kind: 'identidad' }, { kind: 'modelo' }, { kind: 'desafio' }, { kind: 'resumen' });
    return out;
  }, [content.bloques]);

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
  const stopOf = (s: Slide) => ('bloque' in s ? s.bloque : s.kind === 'portada' ? -1 : s.kind === 'desafio' || s.kind === 'resumen' ? content.bloques.length + 1 : content.bloques.length);
  const currentStop = stopOf(current);
  const firstSlideOf = (stop: number) => slides.findIndex((s) => stopOf(s) === stop);

  async function downloadPdf() {
    if (pdf === 'working') return;
    setPdf('working');
    try {
      const { downloadHablaYaPdf } = await import('./pdf');
      await downloadHablaYaPdf(content);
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
      case 'frases':
        return <Panel tag={tagOf('Frases listas')} title={b!.titulo} sub={b!.meta} en={en}>
          <div className={`hy-frases${b!.alfabeto || b!.nacionalidades || b!.profesiones ? ' has-extra' : ''}`}>
            <ul className="hy-phrases">{b!.frases.map((f) => <Phrase key={f.es} v={f} en={en} />)}</ul>
            <Extra bloque={b!} en={en} />
          </div>
        </Panel>;
      case 'numeros':
        return <Panel tag={tagOf('Los números')} title={{ es: 'Del 0 al 100, sin miedo', en: 'From 0 to 100, no fear' }} en={en}><Numeros bloque={b!} en={en} /></Panel>;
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
      case 'practica':
        return <Panel tag={tagOf('Práctica rápida')} title={b!.titulo} en={en}><Practica bloque={b!} en={en} index={s.bloque} onDone={() => go(i + 1)} /></Panel>;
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
      case 'identidad': {
        const id = card === null ? null : content.identidades[card];
        return <Panel tag="Juego" title={{ es: 'Identidad secreta', en: 'Secret identity' }} sub={{ es: 'Saca una tarjeta y preséntate como esa persona. El profe te hace preguntas.', en: 'Draw a card and introduce yourself as that person. The teacher asks you questions.' }} en={en}>
          <div className="hy-id-wrap">
            <button type="button" className="hy-btn is-big" onClick={() => setCard((c) => { let next = Math.floor(Math.random() * content.identidades.length); if (next === c) next = (next + 1) % content.identidades.length; return next; })}>🎲 Sacar tarjeta</button>
            {id ? <div className="hy-id" key={card}>
              <div className="hy-id-photo" aria-hidden="true">{id.emoji}</div>
              <dl>
                <dt>Nombre</dt><dd>{id.nombre}</dd>
                <dt>De</dt><dd>{id.de}</dd>
                <dt>Vive en</dt><dd>{id.vive}</dd>
                <dt>Edad</dt><dd>{id.edad}</dd>
                <dt>Trabajo</dt><dd>{id.trabajo.es}{en && <small className="hy-en" lang="en">{id.trabajo.en}</small>}</dd>
                <dt>Español</dt><dd>{id.porque.es}{en && <small className="hy-en" lang="en">{id.porque.en}</small>}</dd>
              </dl>
            </div> : <div className="hy-id is-back" aria-hidden="true"><span>PASAPORTE</span></div>}
          </div>
        </Panel>;
      }
      case 'modelo':
        return <Panel tag="Modelo" title={{ es: 'Así suena una presentación completa', en: 'This is what a full introduction sounds like' }} sub={{ es: 'Escúchala, cambia los datos por los tuyos y practícala una vez en voz alta.', en: 'Listen to it, swap the details for yours and practise it once out loud.' }} en={en}>
          <div className="hy-model">
            <button type="button" className="hy-btn" onClick={() => speak(content.modelo.map((m) => m.es).join(' '))}>🔊 Escuchar todo</button>
            <ul className="hy-phrases is-model">{content.modelo.map((m) => <Phrase key={m.es} v={m} en={en} />)}</ul>
          </div>
        </Panel>;
      case 'desafio':
        return <Panel tag="Desafío final" title={content.desafio.titulo} sub={content.desafio.consigna} en={en}>
          <Desafio content={content} en={en} />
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
    <nav className="hy-passport" aria-label="Paradas de la clase">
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
