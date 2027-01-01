'use client';

// Seventeen more game formats for the classic classes (Ale 2026-12-15: «cada
// clase clásica tiene que ser TOTALMENTE distinta… son todas iguales, tarjetas,
// ruleta»). Rule: simple to use in a live class, very creative, and never the
// same mechanic or the same question card twice. Each format shows the question
// in its own object (a chat bubble, a metro sign, a polaroid caption, a news
// headline, a letter…). Same data as always: six categories per level, five
// questions and three starters each. Catalogue and «never repeat» rule in
// /mnt/project-files/handoffs/clasicas.md.
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from 'react';
import type { Bi, Categoria, LevelId } from '../../conversacion-clasica/types';
import { L, Text, es, rand, reduced, two, ui, type Deck } from './core';
import './formatos.css';

export type FormatoNuevo =
  | 'metro' | 'polaroid' | 'puertas' | 'tragamonedas' | 'chat' | 'jenga' | 'linterna' | 'playlist' | 'bingo'
  | 'stories' | 'rasca' | 'buzon' | 'noticias' | 'estrellas' | 'swipe' | 'pinata' | 'memoria' | 'galleta' | 'chicles' | 'globos' | 'ascensor' | 'pasaporte' | 'gps' | 'poste' | 'capsula' | 'velas' | 'dardos' | 'pecera' | 'huerto' | 'calendario';

export const FORMATOS_NUEVOS: Record<FormatoNuevo, { label: string; cta: string; ctaEn: string }> = {
  metro: { label: '🚇 Línea de metro', cta: 'Subir al metro', ctaEn: 'Get on the metro' },
  polaroid: { label: '📸 Polaroid', cta: 'Sacar una foto', ctaEn: 'Take a photo' },
  puertas: { label: '🚪 Tres puertas', cta: 'Elegir una puerta', ctaEn: 'Choose a door' },
  tragamonedas: { label: '🎰 Tragamonedas', cta: 'Tirar de la palanca', ctaEn: 'Pull the lever' },
  chat: { label: '💬 Chat', cta: 'Abrir los mensajes', ctaEn: 'Open the messages' },
  jenga: { label: '🧱 Torre', cta: 'Sacar un bloque', ctaEn: 'Pull out a block' },
  linterna: { label: '🔦 Linterna', cta: 'Encender la linterna', ctaEn: 'Turn on the torch' },
  playlist: { label: '🎧 Playlist', cta: 'Darle al play', ctaEn: 'Press play' },
  bingo: { label: '🔢 Bingo', cta: 'Sacar una bolilla', ctaEn: 'Draw a ball' },
  stories: { label: '📱 Historias', cta: 'Ver las historias', ctaEn: 'Watch the stories' },
  rasca: { label: '🎟️ Rasca y habla', cta: 'Rascar el boleto', ctaEn: 'Scratch the ticket' },
  buzon: { label: '📮 Buzón', cta: 'Abrir el buzón', ctaEn: 'Open the mailbox' },
  noticias: { label: '📺 Noticiero', cta: 'Encender la tele', ctaEn: 'Turn on the TV' },
  estrellas: { label: '⭐ Reseñas', cta: 'Escribir una reseña', ctaEn: 'Write a review' },
  swipe: { label: '💘 Desliza', cta: 'Empezar a deslizar', ctaEn: 'Start swiping' },
  pinata: { label: '🪅 Piñata', cta: 'Romper la piñata', ctaEn: 'Break the piñata' },
  memoria: { label: '🧠 Memoria', cta: 'Dar vuelta dos fichas', ctaEn: 'Turn over two tiles' },
  galleta: { label: '🥠 Galleta de la fortuna', cta: 'Partir una galleta', ctaEn: 'Crack a cookie' },
  chicles: { label: '🍬 Máquina de chicles', cta: 'Girar la manija', ctaEn: 'Turn the handle' },
  globos: { label: '🎈 Globos', cta: 'Reventar un globo', ctaEn: 'Pop a balloon' },
  ascensor: { label: '🛗 Ascensor', cta: 'Llamar al ascensor', ctaEn: 'Call the lift' },
  pasaporte: { label: '🛂 Pasaporte', cta: 'Sellar el pasaporte', ctaEn: 'Stamp the passport' },
  gps: { label: '🧭 GPS', cta: 'Elegir un destino', ctaEn: 'Choose a destination' },
  poste: { label: '🪧 Cruce de caminos', cta: 'Elegir un camino', ctaEn: 'Choose a path' },
  capsula: { label: '⏳ Cápsula del tiempo', cta: 'Abrir la cápsula', ctaEn: 'Open the capsule' },
  velas: { label: '🎂 Tarta con velas', cta: 'Soplar una vela', ctaEn: 'Blow out a candle' },
  dardos: { label: '🎯 Diana de dardos', cta: 'Tirar un dardo', ctaEn: 'Throw a dart' },
  pecera: { label: '🐟 La pecera', cta: 'Pescar un pez', ctaEn: 'Catch a fish' },
  huerto: { label: '🌱 El huerto', cta: 'Plantar una semilla', ctaEn: 'Plant a seed' },
  calendario: { label: '🗒️ Calendario de taco', cta: 'Arrancar una hoja', ctaEn: 'Tear off a page' },
};

type P = { cats: Categoria[]; deck: Deck; level: LevelId };
const wait = (ms: number) => (reduced() ? 0 : ms);
const shuffle = <T,>(list: T[]) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const seg = (i: number) => `es-seg-${i % 6}`;
const colour = (i: number) => `var(--es-c${(i % 6) + 1})`;

function Starters({ items, className = 'fx-starters' }: { items: Bi[]; className?: string }) {
  return <ul className={className} aria-label="Para empezar">{items.map((s, i) => <li key={i}><Text value={s} /></li>)}</ul>;
}

// 2026-12-21 Ale: «tampoco me des cosas con instrucciones». The empty state keeps
// only the format's icon, big; the object itself shows what to do.
function Hint({ icon }: { icon: string; es?: string; en?: string }) {
  return <div className="fx-hint" aria-hidden="true"><span>{icon}</span></div>;
}

/* 🚇 Metro: a metro line with one station per topic. The train travels stop by stop; the platform sign shows the question. */
function Metro({ cats, deck }: P) {
  const [at, setAt] = useState<number | null>(null);
  const go = (i: number) => { if (at !== null && at !== i) deck.next(at); setAt(i); };
  const next = () => go(at === null ? 0 : (at + 1) % cats.length);
  const pos = at === null ? -0.5 : at;
  return <div className="es-game fx-metro">
    <div className="fx-metro-line" style={{ '--n': cats.length } as CSSProperties}>
      <span className="fx-metro-track" aria-hidden="true" />
      <span className="fx-metro-train" style={{ left: `${((pos + 0.5) / cats.length) * 100}%` }} aria-hidden="true">🚇</span>
      {cats.map((c, i) => <button key={i} type="button" className={`fx-metro-stop${at === i ? ' is-here' : ''}`} onClick={() => go(i)} style={{ '--stop': colour(i) } as CSSProperties}>
        <i aria-hidden="true" /><span aria-hidden="true">{c.icon}</span><Text value={c.title} as="b" />
      </button>)}
    </div>
    {at === null
      ? <div className="fx-metro-board is-empty"><p className="fx-metro-head"><span>L1</span><L es="Próximo tren: ahora" en="Next train: now" /></p><button type="button" className="es-btn is-primary" onClick={next}>🚇 <L es="Subir al metro" en="Get on the metro" /></button></div>
      : <div className="fx-metro-board" key={`${at}-${es(deck.question(at))}`}>
        <p className="fx-metro-head"><span style={{ background: colour(at) }}>{two(at + 1)}</span><Text value={cats[at].title} /><em>{cats[at].icon}</em></p>
        <Text value={deck.question(at)} as="h2" className="fx-metro-q" />
        <Starters items={cats[at].starters} className="fx-metro-starters" />
        <div className="fx-actions">
          <button type="button" className="es-btn is-primary" onClick={next}><L es="Próxima estación ▶" en="Next stop" /></button>
          <button type="button" className="es-btn" onClick={() => deck.next(at)}><L es="Otra pregunta aquí" en="Another question here" /></button>
        </div>
      </div>}
  </div>;
}

/* 📸 Polaroid: an instant camera. Each photo develops slowly, the question is the handwritten caption; old photos hang on a string. */
function Polaroid({ cats, deck }: P) {
  const [shots, setShots] = useState<{ c: number; q: Bi; id: number }[]>([]);
  const [busy, setBusy] = useState(false);
  const snap = () => {
    if (busy) return;
    const c = rand(cats.length); const q = deck.question(c); deck.next(c);
    setBusy(true); setShots((s) => [{ c, q, id: Date.now() }, ...s].slice(0, 7));
    window.setTimeout(() => setBusy(false), wait(2400));
  };
  const front = shots[0];
  return <div className="es-game fx-polaroid">
    {shots.length > 1 && <div className="fx-pol-string" aria-label="Fotos anteriores">
      {shots.slice(1).map((s, i) => <button key={s.id} type="button" className="fx-pol-mini" style={{ '--r': `${(i % 2 ? 1 : -1) * (3 + (i % 3) * 2)}deg` } as CSSProperties} onClick={() => setShots((all) => [s, ...all.filter((x) => x.id !== s.id)])} title={es(s.q)}>
        <span className={seg(s.c)}>{cats[s.c].icon}</span>
      </button>)}
    </div>}
    <div className="fx-pol-stage">
      <div className="fx-pol-camera">
        <span className="fx-pol-lens" aria-hidden="true" /><span className="fx-pol-flash" aria-hidden="true" />
        <button type="button" className="es-btn is-primary" onClick={snap} disabled={busy}>📸 {front ? <L es="Otra foto" en="Another photo" /> : <L es="Sacar una foto" en="Take a photo" />}</button>
      </div>
      {front
        ? <figure className="fx-pol-photo" key={front.id}>
          <div className={`fx-pol-img ${seg(front.c)}`}><span aria-hidden="true">{cats[front.c].icon}</span><Text value={cats[front.c].title} as="b" /></div>
          <figcaption><Text value={front.q} as="h2" /></figcaption>
        </figure>
        : <Hint icon="🎞️" es="La foto se revela sola… y trae una pregunta" en="The photo develops by itself… and brings a question" />}
    </div>
    {front && <Starters items={cats[front.c].starters} />}
  </div>;
}

/* 🚪 Tres puertas: three closed doors, nobody knows what is behind them. Open one: the room behind is the topic. */
function Puertas({ cats, deck }: P) {
  const [open, setOpen] = useState<{ door: number; c: number } | null>(null);
  const [round, setRound] = useState(1);
  const pick = (door: number) => { if (!open) setOpen({ door, c: rand(cats.length) }); };
  const again = () => { if (open) deck.next(open.c); setOpen(null); setRound((r) => r + 1); };
  return <div className="es-game fx-puertas">
    <p className="fx-puertas-round"><L es={`Ronda ${round}`} en={`Round ${round}`} /> · {open ? <L es="¡Puerta abierta!" en="Door open!" /> : <L es="Elige una puerta" en="Choose a door" />}</p>
    <div className="fx-doors">
      {[0, 1, 2].map((d) => {
        const isOpen = open?.door === d;
        return <button key={`${round}-${d}`} type="button" className={`fx-door${isOpen ? ' is-open' : ''}${open && !isOpen ? ' is-shut' : ''}`} onClick={() => pick(d)} disabled={Boolean(open)} aria-label={`Puerta ${d + 1}`}>
          <span className={`fx-door-room ${isOpen ? seg(open.c) : ''}`}>{isOpen && <span aria-hidden="true">{cats[open.c].icon}</span>}</span>
          <span className="fx-door-leaf"><b>{d + 1}</b><i aria-hidden="true" /></span>
        </button>;
      })}
    </div>
    {open && <div className="fx-puertas-q" key={es(deck.question(open.c))}>
      <p className="fx-tag"><L es={`Detrás de la puerta ${open.door + 1}`} en={`Behind door ${open.door + 1}`} />: <Text value={cats[open.c].title} /></p>
      <Text value={deck.question(open.c)} as="h2" />
      <Starters items={cats[open.c].starters} />
      <div className="fx-actions">
        <button type="button" className="es-btn is-primary" onClick={again}>🚪 <L es="Otras tres puertas" en="Three new doors" /></button>
        <button type="button" className="es-btn" onClick={() => deck.next(open.c)}><L es="Otra pregunta de esta sala" en="Another question from this room" /></button>
      </div>
    </div>}
  </div>;
}

/* 🎰 Tragamonedas: three reels: the topic, who answers and a twist. Pull the lever and talk with the twist. */
const QUIEN: Bi[] = [ui('Tú', 'You'), ui('Tu profe', 'Your teacher'), ui('Los dos', 'Both of you'), ui('Tú', 'You')];
const RETO: Bi[] = [ui('Con un ejemplo real', 'With a real example'), ui('En 30 segundos', 'In 30 seconds'), ui('Con una historia', 'With a story'), ui('Sin decir «no sé»', 'Without saying “I don’t know”'), ui('Como si tuvieras 80 años', 'As if you were 80'), ui('En tres frases', 'In three sentences'), ui('Con mucho drama', 'With lots of drama'), ui('Primero lo bueno, luego lo malo', 'First the good, then the bad')];
const LAPS = 24;
function Reel({ items, at, ms, render }: { items: number; at: number; ms: number; render: (i: number) => React.ReactNode }) {
  return <div className="fx-reel"><div className="fx-reel-strip" style={{ transform: `translateY(calc(${-at} * var(--fx-reel-h)))`, transitionDuration: `${ms}ms` }}>
    {Array.from({ length: items * LAPS }, (_, k) => <div key={k} className="fx-reel-cell">{render(k % items)}</div>)}
  </div></div>;
}
function Tragamonedas({ cats, deck }: P) {
  const [pos, setPos] = useState<[number, number, number]>([0, 0, 0]);
  const [anim, setAnim] = useState(true);
  const [spinning, setSpinning] = useState(false);
  const [done, setDone] = useState(false);
  const sizes: [number, number, number] = [cats.length, QUIEN.length, RETO.length];
  const result = pos.map((p, i) => p % sizes[i]) as [number, number, number];
  const pull = () => {
    if (spinning) return;
    if (done) deck.next(result[0]);
    const go = () => {
      setAnim(true); setSpinning(true); setDone(false);
      setPos((cur) => cur.map((p, i) => { const n = sizes[i]; const base = p % n; return base + n * (3 + i * 2) + rand(n); }) as [number, number, number]);
      window.setTimeout(() => { setSpinning(false); setDone(true); }, wait(2500));
    };
    // Reels near the end of their strip jump back (invisible) before the next spin.
    if (pos.some((p, i) => p > sizes[i] * (LAPS - 9))) {
      setAnim(false); setPos((cur) => cur.map((p, i) => p % sizes[i]) as [number, number, number]);
      window.requestAnimationFrame(() => window.requestAnimationFrame(go));
    } else go();
  };
  const ms = (i: number) => (anim && !reduced() ? 1300 + i * 550 : 0);
  return <div className={`es-game fx-slot${spinning ? ' is-spinning' : ''}`}>
    <div className="fx-slot-machine">
      <p className="fx-slot-title">★ <L es="HABLA Y GANA" en="TALK AND WIN" /> ★</p>
      <div className="fx-slot-window">
        <Reel items={cats.length} at={pos[0]} ms={ms(0)} render={(i) => <><span aria-hidden="true">{cats[i].icon}</span><small><Text value={cats[i].title} /></small></>} />
        <Reel items={QUIEN.length} at={pos[1]} ms={ms(1)} render={(i) => <><span aria-hidden="true">{i === 1 ? '🧑‍🏫' : i === 2 ? '👥' : '🙋'}</span><small><Text value={QUIEN[i]} /></small></>} />
        <Reel items={RETO.length} at={pos[2]} ms={ms(2)} render={(i) => <><span aria-hidden="true">{['🌍', '⏱️', '📖', '🚫', '👵', '3️⃣', '🎭', '⚖️'][i]}</span><small><Text value={RETO[i]} /></small></>} />
      </div>
      <button type="button" className="fx-slot-lever" onClick={pull} disabled={spinning} aria-label="Tirar de la palanca"><i aria-hidden="true" /></button>
      <button type="button" className="es-btn is-primary fx-slot-btn" onClick={pull} disabled={spinning}>🎰 {spinning ? <L es="Girando…" en="Spinning…" /> : <L es="Tirar de la palanca" en="Pull the lever" />}</button>
    </div>
    <div className="fx-slot-ticket" aria-live="polite">
      {done
        ? <div key={pos.join('-')} className="fx-ticket-in">
          <p className="fx-tag">{cats[result[0]].icon} <Text value={cats[result[0]].title} /></p>
          <Text value={deck.question(result[0])} as="h2" />
          <p className="fx-slot-rules"><b><Text value={QUIEN[result[1]]} /></b> · <Text value={RETO[result[2]]} /></p>
          <Starters items={cats[result[0]].starters} />
        </div>
        : <Hint icon="🎰" es="Tres rodillos: tema, quién responde y un reto" en="Three reels: topic, who answers and a twist" />}
    </div>
  </div>;
}

/* 💬 Chat: a phone with six chats, one per topic. Each contact writes a question; answer out loud with a «voice note». */
type ChatMsg = { me: boolean; q?: Bi; secs?: number };
function Chat({ cats, deck }: P) {
  const [open, setOpen] = useState<number | null>(null);
  const [log, setLog] = useState<Record<number, ChatMsg[]>>({});
  const [typing, setTyping] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = scroller.current; if (el) el.scrollTop = el.scrollHeight; }, [log, typing, open]);
  const receive = (c: number) => {
    const q = deck.question(c); deck.next(c);
    setTyping(true);
    window.setTimeout(() => { setTyping(false); setLog((l) => ({ ...l, [c]: [...(l[c] ?? []), { me: false, q }] })); }, wait(1200));
  };
  const openChat = (c: number) => { setOpen(c); if (!log[c]?.length && !typing) receive(c); };
  const answer = () => {
    if (open === null || typing) return;
    setLog((l) => ({ ...l, [open]: [...(l[open] ?? []), { me: true, secs: 15 + rand(70) }] }));
    receive(open);
  };
  const msgs = open === null ? [] : log[open] ?? [];
  const lastQ = msgs.map((m, i) => (m.me ? -1 : i)).filter((i) => i >= 0).pop();
  return <div className={`es-game fx-chat${open !== null ? ' has-open' : ''}`}>
    <div className="fx-phone">
      <aside className="fx-chat-list">
        <p className="fx-chat-list-head"><L es="Chats" en="Chats" /></p>
        {cats.map((c, i) => {
          const last = [...(log[i] ?? [])].reverse().find((m) => !m.me);
          return <button key={i} type="button" className={`fx-chat-row${open === i ? ' is-open' : ''}`} onClick={() => openChat(i)}>
            <span className={`fx-avatar ${seg(i)}`} aria-hidden="true">{c.icon}</span>
            <span className="fx-chat-row-text"><Text value={c.title} as="b" /><small>{last?.q ? es(last.q) : <L es="Nuevo mensaje" en="New message" />}</small></span>
            {!log[i]?.length && <em className="fx-unread">1</em>}
          </button>;
        })}
      </aside>
      <section className="fx-chat-room">
        {open === null
          ? <Hint icon="💬" es="Tienes 6 chats sin leer. Abre uno." en="You have 6 unread chats. Open one." />
          : <>
            <header className="fx-chat-head">
              <button type="button" className="fx-chat-back" onClick={() => setOpen(null)} aria-label="Volver a los chats">‹</button>
              <span className={`fx-avatar ${seg(open)}`} aria-hidden="true">{cats[open].icon}</span>
              <span><Text value={cats[open].title} as="b" /><small>{typing ? <L es="escribiendo…" en="typing…" /> : <L es="en línea" en="online" />}</small></span>
            </header>
            <div className="fx-chat-msgs" ref={scroller}>
              {msgs.map((m, i) => m.me
                ? <p key={i} className="fx-bubble is-me"><span className="fx-voice" aria-hidden="true">▶ <i /></span><small>0:{two(m.secs ?? 30)} ✓✓</small></p>
                : <div key={i} className={`fx-bubble${i === lastQ ? ' is-last' : ''}`}><Text value={m.q as Bi} /></div>)}
              {typing && <p className="fx-bubble is-typing" aria-label="escribiendo"><i /><i /><i /></p>}
            </div>
            <Starters items={cats[open].starters} className="fx-chat-chips" />
            <footer className="fx-chat-bar">
              <span><L es="Responde en voz alta…" en="Answer out loud…" /></span>
              <button type="button" className="fx-mic" onClick={answer} disabled={typing} aria-label="Enviar nota de voz y recibir otra pregunta">🎙️</button>
            </footer>
          </>}
      </section>
    </div>
  </div>;
}

/* 🧱 Torre: pull a block, answer its question. Every block makes the tower shakier until it falls. */
const ROWS = 9;
function Jenga({ cats, deck }: P) {
  const [tower, setTower] = useState(1);
  const [out, setOut] = useState<number[]>([]);
  const [current, setCurrent] = useState<number | null>(null);
  const [fallen, setFallen] = useState<number | null>(null);
  const blocks = Array.from({ length: ROWS }, (_, r) => (r % 2 ? [r * 3] : [r * 3, r * 3 + 1, r * 3 + 2])).flat();
  const catOf = (b: number) => (b * 5 + Math.floor(b / 3)) % cats.length;
  const pull = (b: number) => {
    if (fallen !== null || out.includes(b)) return;
    if (current !== null) deck.next(catOf(current));
    const pulled = out.length + 1;
    setOut((o) => [...o, b]); setCurrent(b);
    if (pulled >= 3 && rand(100) < 6 * pulled) window.setTimeout(() => setFallen(rand(cats.length)), wait(700));
  };
  const rebuild = () => { if (fallen !== null) deck.next(fallen); setOut([]); setCurrent(null); setFallen(null); setTower((t) => t + 1); };
  const c = fallen ?? (current !== null ? catOf(current) : null);
  return <div className={`es-game fx-jenga${fallen !== null ? ' is-fallen' : ''}`}>
    <div className="fx-tower-wrap">
      <p className="fx-tower-count">🧱 <L es={`Bloques fuera: ${out.length}`} en={`Blocks out: ${out.length}`} /></p>
      <div className="fx-tower" key={tower} style={{ '--wobble': `${Math.min(out.length, 10) * 0.35}deg` } as CSSProperties}>
        {Array.from({ length: ROWS }, (_, r) => <div key={r} className={`fx-row${r % 2 ? ' is-long' : ''}`} style={{ '--fall': `${(r % 2 ? 1 : -1) * (20 + r * 9)}deg`, animationDelay: `${(ROWS - r) * 40}ms` } as CSSProperties}>
          {blocks.filter((b) => Math.floor(b / 3) === r).map((b) => <button key={b} type="button" className={`fx-block${out.includes(b) ? ' is-out' : ''}${current === b ? ' is-current' : ''}`} style={{ '--blk': colour(catOf(b)) } as CSSProperties} onClick={() => pull(b)} disabled={out.includes(b) || fallen !== null} aria-label={`Bloque: ${es(cats[catOf(b)].title)}`}>
            <span aria-hidden="true">{cats[catOf(b)].icon}</span>
          </button>)}
        </div>).reverse()}
      </div>
    </div>
    <div className="fx-jenga-side" aria-live="polite">
      {c === null
        ? <Hint icon="🧱" es="Saca un bloque de la torre… con cuidado" en="Pull a block out of the tower… carefully" />
        : <div className="fx-plank" key={`${fallen}-${current}-${es(deck.question(c))}`}>
          {fallen !== null && <p className="fx-fall">💥 <L es="¡Se cayó la torre! Pregunta de castigo:" en="The tower fell! Penalty question:" /></p>}
          <p className="fx-tag">{cats[c].icon} <Text value={cats[c].title} /></p>
          <Text value={deck.question(c)} as="h2" />
          <Starters items={cats[c].starters} />
          {fallen !== null && <div className="fx-actions"><button type="button" className="es-btn is-primary" onClick={rebuild}>🧱 <L es="Armar otra torre" en="Build a new tower" /></button></div>}
        </div>}
    </div>
  </div>;
}

/* 🔦 Linterna: a dark room. Move the torch, find the hidden objects, each one hides a topic. */
const SPOTS: [number, number][] = [[14, 24], [48, 16], [82, 28], [22, 74], [58, 64], [86, 78], [36, 44], [70, 46]];
function Linterna({ cats, deck }: P) {
  const room = useRef<HTMLDivElement>(null);
  const [spots, setSpots] = useState<[number, number][]>(() => cats.map((_, i) => SPOTS[i % SPOTS.length]));
  const [found, setFound] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);
  const [light, setLight] = useState(false);
  const jitter = (i: number): [number, number] => [8 + rand(84), 12 + rand(76) + (i % 2)];
  // eslint-disable-next-line react-hooks/set-state-in-effect -- hide the objects in new places only after hydration
  useEffect(() => { setSpots(cats.map((_, i) => jitter(i))); }, [cats]);
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const el = room.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - r.left}px`); el.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  const find = (i: number) => { if (found !== null && found !== i) deck.next(found); setFound(i); setSeen((s) => (s.includes(i) ? s : [...s, i])); };
  const hideAgain = () => { if (found === null) return; deck.next(found); setSpots((s) => s.map((p, i) => (i === found ? jitter(i) : p))); setFound(null); };
  return <div className={`es-game fx-linterna${found !== null ? ' has-found' : ''}`}>
    <div ref={room} className={`fx-room${light ? ' is-lit' : ''}`} onPointerMove={move} onPointerDown={move}>
      {cats.map((c, i) => <button key={i} type="button" className={`fx-hidden${seen.includes(i) ? ' is-seen' : ''}${found === i ? ' is-found' : ''}`} style={{ left: `${spots[i][0]}%`, top: `${spots[i][1]}%` }} onClick={() => find(i)} aria-label={es(c.title)}>{c.icon}</button>)}
      <span className="fx-dark" aria-hidden="true" />
      <p className="fx-room-count">🔦 {seen.length} / {cats.length}</p>
      <button type="button" className="fx-switch" aria-pressed={light} onClick={() => setLight(!light)}>{light ? '🌑' : '💡'} <L es={light ? 'Apagar la luz' : 'Encender la luz'} en={light ? 'Lights off' : 'Lights on'} /></button>
    </div>
    <div className="fx-case" aria-live="polite">
      {found === null
        ? <Hint icon="🔦" es="Mueve la linterna y encuentra los 6 objetos escondidos" en="Move the torch and find the 6 hidden objects" />
        : <div key={es(deck.question(found))} className="fx-case-in">
          <p className="fx-tag">{cats[found].icon} <Text value={cats[found].title} /></p>
          <Text value={deck.question(found)} as="h2" />
          <Starters items={cats[found].starters} />
          <div className="fx-actions">
            <button type="button" className="es-btn is-primary" onClick={hideAgain}>🌑 <L es="Volver a la oscuridad" en="Back into the dark" /></button>
            <button type="button" className="es-btn" onClick={() => deck.next(found)}><L es="Otra pregunta" en="Another question" /></button>
          </div>
        </div>}
    </div>
  </div>;
}

/* 🎧 Playlist: each topic is a song. While it «plays», the question is the lyric and the song lasts two minutes of talking. */
function Playlist({ cats, deck }: P) {
  const [track, setTrack] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [take, setTake] = useState(0);
  const go = (t: number) => { deck.next(track); setTrack((t + cats.length) % cats.length); setTake((k) => k + 1); setPlaying(true); };
  const again = () => { deck.next(track); setTake((k) => k + 1); setPlaying(true); };
  return <div className={`es-game fx-playlist${playing ? ' is-playing' : ''}`}>
    <div className="fx-player">
      <div className={`fx-album ${seg(track)}`}><span aria-hidden="true">{cats[track].icon}</span><span className="fx-vinyl" aria-hidden="true" /></div>
      <div className="fx-now">
        <p className="fx-now-label"><span className="fx-eq" aria-hidden="true"><i /><i /><i /><i /></span><L es={playing ? 'Sonando ahora' : 'En pausa'} en={playing ? 'Now playing' : 'Paused'} /> · <Text value={cats[track].title} /></p>
        <Text value={deck.question(track)} as="h2" className="fx-lyric" key={`${track}-${take}`} />
        <Starters items={cats[track].starters} />
        <div className="fx-progress" aria-hidden="true"><i key={`${track}-${take}`} /></div>
        <p className="fx-times"><span>0:00</span><span>2:00</span></p>
        <div className="fx-controls">
          <button type="button" onClick={() => go(rand(cats.length))} aria-label="Aleatorio">🔀</button>
          <button type="button" onClick={() => go(track - 1)} aria-label="Anterior">⏮</button>
          <button type="button" className="fx-play" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pausa' : 'Reproducir'}>{playing ? '⏸' : '▶'}</button>
          <button type="button" onClick={() => go(track + 1)} aria-label="Siguiente">⏭</button>
          <button type="button" onClick={again} aria-label="Otra pregunta de este tema">🔁</button>
        </div>
      </div>
    </div>
    <ol className="fx-tracks">
      {cats.map((c, i) => <li key={i}><button type="button" className={i === track ? 'is-on' : ''} onClick={() => go(i)}>
        <span className="fx-track-n">{i === track && playing ? <span className="fx-eq" aria-hidden="true"><i /><i /><i /></span> : i + 1}</span>
        <span aria-hidden="true">{c.icon}</span><Text value={c.title} as="b" /><small>2:00</small>
      </button></li>)}
    </ol>
  </div>;
}

/* 🔢 Bingo: a card with every question. Draw a ball, answer, mark it. Line? Bingo? */
function Bingo({ cats }: P) {
  const rows = Math.min(...cats.map((c) => c.questions.length), 5);
  const [marked, setMarked] = useState<number[]>([]);
  const [called, setCalled] = useState<number | null>(null);
  const [rolling, setRolling] = useState(false);
  const cell = (c: number, r: number) => c * rows + r;
  const total = cats.length * rows;
  const draw = () => {
    if (rolling) return;
    const free = Array.from({ length: total }, (_, k) => k).filter((k) => !marked.includes(k) && k !== called);
    if (!free.length) return;
    setRolling(true); setCalled(null);
    window.setTimeout(() => { setCalled(free[rand(free.length)]); setRolling(false); }, wait(900));
  };
  const mark = () => { if (called !== null && !marked.includes(called)) setMarked((m) => [...m, called]); };
  const lines = Array.from({ length: rows }, (_, r) => cats.every((_, c) => marked.includes(cell(c, r)))).filter(Boolean).length
    + cats.filter((_, c) => Array.from({ length: rows }, (_, r) => marked.includes(cell(c, r))).every(Boolean)).length;
  const bingo = marked.length === total;
  const cc = called === null ? null : Math.floor(called / rows); const rr = called === null ? 0 : called % rows;
  return <div className="es-game fx-bingo">
    <div className="fx-bingo-card" style={{ '--cols': cats.length } as CSSProperties}>
      {cats.map((c, i) => <span key={`h${i}`} className={`fx-bingo-head ${seg(i)}`} title={es(c.title)}>{c.icon}</span>)}
      {Array.from({ length: rows }, (_, r) => cats.map((_, c) => {
        const k = cell(c, r);
        return <button key={k} type="button" className={`fx-bingo-cell${marked.includes(k) ? ' is-marked' : ''}${called === k ? ' is-called' : ''}`} onClick={() => setCalled(k)}>{k + 1}</button>;
      })).flat()}
    </div>
    <div className="fx-bingo-side" aria-live="polite">
      <div className="fx-bingo-top">
        <span className={`fx-ball${rolling ? ' is-rolling' : ''}`}>{rolling ? '?' : called !== null ? called + 1 : '★'}</span>
        <button type="button" className="es-btn is-primary" onClick={draw} disabled={rolling || bingo}>🔢 <L es="Sacar bolilla" en="Draw a ball" /></button>
        {lines > 0 && <span className="fx-lines">{bingo ? '🎉 ¡BINGO!' : <L es={`¡Línea! × ${lines}`} en={`Line! × ${lines}`} />}</span>}
      </div>
      {cc !== null
        ? <div className="fx-bingo-q" key={called}>
          <p className="fx-tag">{cats[cc].icon} <Text value={cats[cc].title} /></p>
          <Text value={cats[cc].questions[rr]} as="h2" />
          <Starters items={cats[cc].starters} />
          <div className="fx-actions"><button type="button" className="es-btn" onClick={mark} disabled={marked.includes(called as number)}>✔ <L es="Marcar en el cartón" en="Mark it on the card" /></button></div>
        </div>
        : <Hint icon="🎱" es="Saca una bolilla: cada número es una pregunta" en="Draw a ball: every number is a question" />}
    </div>
  </div>;
}

/* 📱 Historias: stories like on a phone. Each topic is a circle; tap right for the next story, left to go back. */
function Stories({ cats }: P) {
  const [c, setC] = useState(0);
  const [q, setQ] = useState(0);
  const [likes, setLikes] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const n = cats[c].questions.length;
  const open = (k: number) => { setC(k); setQ(0); setSeen((s) => (s.includes(k) ? s : [...s, k])); };
  const next = () => (q < n - 1 ? setQ(q + 1) : open((c + 1) % cats.length));
  const prev = () => (q > 0 ? setQ(q - 1) : c > 0 ? (setC(c - 1), setQ(cats[c - 1].questions.length - 1)) : undefined);
  return <div className="es-game fx-stories">
    <div className="fx-rings">
      {cats.map((k, i) => <button key={i} type="button" className={`fx-ring${seen.includes(i) && i !== c ? ' is-seen' : ''}${i === c ? ' is-on' : ''}`} onClick={() => open(i)}>
        <span className={seg(i)} aria-hidden="true">{k.icon}</span><Text value={k.title} as="b" />
      </button>)}
    </div>
    <div className={`fx-story ${seg(c)}`} key={`${c}-${q}`}>
      <div className="fx-bars" aria-hidden="true">{cats[c].questions.map((_, i) => <i key={i} className={i < q ? 'is-done' : i === q ? 'is-now' : ''} />)}</div>
      <p className="fx-story-head"><span aria-hidden="true">{cats[c].icon}</span><Text value={cats[c].title} as="b" /><small>{two(q + 1)}/{two(n)}</small></p>
      <Text value={cats[c].questions[q]} as="h2" />
      <Starters items={cats[c].starters} className="fx-stickers" />
      <button type="button" className="fx-tap is-prev" onClick={prev} aria-label="Historia anterior" />
      <button type="button" className="fx-tap is-next" onClick={next} aria-label="Historia siguiente" />
      <footer className="fx-story-foot"><span><L es="Responde en voz alta…" en="Reply out loud…" /></span><button type="button" onClick={() => setLikes((l) => l + 1)} aria-label="Me gusta">❤️{likes > 0 && <b key={likes} className="fx-heart">❤️</b>}</button></footer>
    </div>
    <div className="fx-story-nav">
      <button type="button" className="es-btn" onClick={prev}>‹ <L es="Anterior" en="Back" /></button>
      <button type="button" className="es-btn is-primary" onClick={next}><L es="Siguiente ›" en="Next" /></button>
    </div>
  </div>;
}

/* 🎟️ Rasca y habla: a scratch card. Scratch the silver with the finger or the mouse: the question is underneath. */
function Rasca({ cats, deck }: P) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ticket, setTicket] = useState<{ c: number; id: number } | null>(null);
  const [shown, setShown] = useState(false);
  const moves = useRef(0);
  useEffect(() => {
    const cv = canvas.current; if (!cv || !ticket) return;
    const r = cv.getBoundingClientRect(); const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.max(1, r.width * dpr); cv.height = Math.max(1, r.height * dpr);
    const ctx = cv.getContext('2d'); if (!ctx) return;
    const g = ctx.createLinearGradient(0, 0, cv.width, cv.height);
    g.addColorStop(0, '#c9ccd6'); g.addColorStop(0.45, '#f4f5f8'); g.addColorStop(0.55, '#b7bbc7'); g.addColorStop(1, '#dfe2ea');
    ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = 'rgba(70,74,92,.55)'; ctx.font = `800 ${22 * dpr}px system-ui, sans-serif`; ctx.textAlign = 'center';
    for (let y = 40 * dpr; y < cv.height; y += 64 * dpr) for (let x = (y / (64 * dpr)) % 2 ? 90 * dpr : 40 * dpr; x < cv.width; x += 180 * dpr) ctx.fillText('RASCA ★', x, y);
    moves.current = 0;
  }, [ticket]);
  const scratch = (e: RPointerEvent<HTMLCanvasElement>) => {
    if (e.type === 'pointermove' && e.buttons === 0 && e.pointerType === 'mouse') return;
    const cv = canvas.current; const ctx = cv?.getContext('2d'); if (!cv || !ctx || shown) return;
    const r = cv.getBoundingClientRect(); const k = cv.width / r.width;
    ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc((e.clientX - r.left) * k, (e.clientY - r.top) * k, 30 * k, 0, Math.PI * 2); ctx.fill();
    moves.current += 1;
    if (moves.current % 12 === 0) {
      const data = ctx.getImageData(0, 0, cv.width, cv.height).data; let clear = 0; let all = 0;
      for (let i = 3; i < data.length; i += 4 * 61) { all += 1; if (data[i] === 0) clear += 1; }
      if (clear / all > 0.48) setShown(true);
    }
  };
  const newTicket = () => { if (ticket) deck.next(ticket.c); setShown(false); setTicket({ c: rand(cats.length), id: Date.now() }); };
  return <div className="es-game fx-rasca">
    {ticket
      ? <div className="fx-ticket" key={ticket.id}>
        <p className="fx-ticket-head"><span>🎟️ <L es="RASCA Y HABLA" en="SCRATCH AND TALK" /></span><span className={`fx-ticket-prize ${seg(ticket.c)}`}>{cats[ticket.c].icon} <Text value={cats[ticket.c].title} /></span></p>
        <div className={`fx-scratch${shown ? ' is-shown' : ''}`}>
          <Text value={deck.question(ticket.c)} as="h2" />
          <canvas ref={canvas} onPointerDown={scratch} onPointerMove={scratch} aria-label="Zona para rascar" />
        </div>
        {shown && <Starters items={cats[ticket.c].starters} />}
        <div className="fx-actions">
          <button type="button" className="es-btn is-primary" onClick={newTicket}>🎟️ <L es="Otro boleto" en="Another ticket" /></button>
          {!shown && <button type="button" className="es-btn" onClick={() => setShown(true)}><L es="Rascar todo" en="Scratch it all" /></button>}
        </div>
      </div>
      : <div className="fx-ticket is-closed"><Hint icon="🎟️" es="Cada boleto esconde una pregunta" en="Every ticket hides a question" /><div className="fx-actions"><button type="button" className="es-btn is-primary" onClick={newTicket}>🎟️ <L es="Comprar un boleto" en="Get a ticket" /></button></div></div>}
  </div>;
}

/* 📮 Buzón: a red mailbox full of letters. Take one out, open the envelope, read the letter and answer it out loud. */
function Buzon({ cats, deck }: P) {
  const [stage, setStage] = useState<'buzon' | 'sobre' | 'carta'>('buzon');
  const [c, setC] = useState(0);
  const [read, setRead] = useState(0);
  const take = () => { setC(rand(cats.length)); setStage('sobre'); };
  const another = () => { deck.next(c); setRead((r) => r + 1); setStage('buzon'); };
  return <div className={`es-game fx-buzon is-${stage}`}>
    <div className="fx-mailbox-wrap">
      <button type="button" className="fx-mailbox" onClick={take} disabled={stage !== 'buzon'} aria-label="Sacar una carta del buzón">
        <span className="fx-mb-body"><span className="fx-mb-slot" /><b>CORREO</b></span><span className="fx-mb-flag" aria-hidden="true" /><span className="fx-mb-post" aria-hidden="true" />
      </button>
      <p className="fx-read">✉️ <L es={`Cartas leídas: ${read}`} en={`Letters read: ${read}`} /></p>
    </div>
    <div className="fx-desk" aria-live="polite">
      {stage === 'buzon' && <Hint icon="📮" es="Toca el buzón y saca una carta" en="Tap the mailbox and take out a letter" />}
      {stage === 'sobre' && <button type="button" className="fx-envelope" onClick={() => setStage('carta')}>
        <span className="fx-env-flap" aria-hidden="true" />
        <span className={`fx-stamp ${seg(c)}`} aria-hidden="true">{cats[c].icon}</span>
        <span className="fx-env-to"><L es="Para: ti" en="To: you" /><br /><Text value={cats[c].title} as="b" /></span>
        <em><L es="Abrir el sobre" en="Open the envelope" /></em>
      </button>}
      {stage === 'carta' && <article className="fx-letter" key={es(deck.question(c))}>
        <p className="fx-letter-date">{cats[c].icon} <Text value={cats[c].title} /></p>
        <p className="fx-letter-hi"><L es="Hola:" en="Hi there," /></p>
        <Text value={deck.question(c)} as="h2" />
        <p className="fx-letter-ps"><L es="P. D.: Puedes empezar así…" en="P.S. You can start like this…" /></p>
        <Starters items={cats[c].starters} />
        <p className="fx-letter-sign"><L es="Un abrazo, alguien que te escucha" en="Hugs, someone who listens" /></p>
        <div className="fx-actions"><button type="button" className="es-btn is-primary" onClick={another}>📮 <L es="Otra carta" en="Another letter" /></button></div>
      </article>}
    </div>
  </div>;
}

/* 📺 Noticiero: a TV news broadcast. Each channel is a topic; the headline is the question and you are the correspondent. */
function Noticias({ cats, deck }: P) {
  const [ch, setCh] = useState<number | null>(null);
  const [noise, setNoise] = useState(false);
  const zap = (to?: number) => {
    if (ch !== null) deck.next(ch);
    const pool = cats.map((_, i) => i).filter((i) => i !== ch);
    setNoise(true);
    window.setTimeout(() => { setCh(to ?? pool[rand(pool.length)]); setNoise(false); }, wait(550));
  };
  return <div className="es-game fx-tv">
    <div className="fx-tv-set">
      <div className={`fx-tv-screen${noise ? ' is-noise' : ''}${ch === null ? ' is-off' : ''}`}>
        {ch === null
          ? <button type="button" className="fx-tv-power" onClick={() => zap()}>⏻ <L es="Encender la tele" en="Turn on the TV" /></button>
          : <div className={`fx-studio ${seg(ch)}`} key={`${ch}-${es(deck.question(ch))}`}>
            <p className="fx-live"><b>● <L es="EN VIVO" en="LIVE" /></b><span>SC24 · <L es={`Canal ${ch + 1}`} en={`Channel ${ch + 1}`} /></span></p>
            <span className="fx-studio-icon" aria-hidden="true">{cats[ch].icon}</span>
            <div className="fx-lower">
              <p className="fx-breaking"><L es="ÚLTIMO MOMENTO" en="BREAKING NEWS" /> · <Text value={cats[ch].title} /></p>
              <Text value={deck.question(ch)} as="h2" />
            </div>
            <div className="fx-ticker" aria-hidden="true"><span>{[...cats, ...cats].map((k) => `${k.icon} ${es(k.title)}`).join('   ·   ')}</span></div>
          </div>}
      </div>
      <div className="fx-remote">
        {cats.map((k, i) => <button key={i} type="button" className={ch === i ? 'is-on' : ''} onClick={() => zap(i)} aria-label={`Canal ${i + 1}: ${es(k.title)}`}>{i + 1}</button>)}
      </div>
    </div>
    {ch !== null && <div className="fx-tv-under">
      <Starters items={cats[ch].starters} />
      <div className="fx-actions">
        <button type="button" className="es-btn is-primary" onClick={() => zap()}>📺 <L es="Cambiar de canal" en="Change the channel" /></button>
        <button type="button" className="es-btn" onClick={() => deck.next(ch)}><L es="Siguiente noticia" en="Next story" /></button>
      </div>
    </div>}
  </div>;
}

/* ⭐ Reseñas: rate the topic with stars first, then defend your review out loud. */
function Estrellas({ cats, deck }: P) {
  const [c, setC] = useState<number | null>(null);
  const [stars, setStars] = useState(0);
  const [log, setLog] = useState<{ c: number; s: number }[]>([]);
  const nextReview = () => {
    if (c !== null) { deck.next(c); if (stars) setLog((l) => [{ c, s: stars }, ...l].slice(0, 8)); }
    setC(rand(cats.length)); setStars(0);
  };
  const avg = log.length ? (log.reduce((a, b) => a + b.s, 0) / log.length).toFixed(1) : null;
  return <div className="es-game fx-reviews">
    <div className="fx-review">
      {c === null
        ? <><Hint icon="⭐" es="Primero pones estrellas, después defiendes tu reseña" en="First you give stars, then you defend your review" /><div className="fx-actions"><button type="button" className="es-btn is-primary" onClick={nextReview}>⭐ <L es="Empezar" en="Start" /></button></div></>
        : <div key={es(deck.question(c))}>
          <p className="fx-review-head"><span className={`fx-avatar ${seg(c)}`} aria-hidden="true">{cats[c].icon}</span><Text value={cats[c].title} as="b" /></p>
          <Text value={deck.question(c)} as="h2" />
          <p className="fx-review-ask"><L es="¿Cuánto te importa este tema? Ponle estrellas:" en="How much does this topic matter to you? Give it stars:" /></p>
          <div className="fx-stars" role="radiogroup" aria-label="Estrellas">
            {[1, 2, 3, 4, 5].map((s) => <button key={s} type="button" role="radio" aria-checked={stars === s} className={s <= stars ? 'is-on' : ''} onClick={() => setStars(s)} aria-label={`${s} estrellas`}>★</button>)}
          </div>
          {stars > 0 && <div className="fx-defend">
            <p className="fx-review-ask is-big"><L es={`¿Por qué ${stars} ${stars === 1 ? 'estrella' : 'estrellas'}? ¡Defiende tu reseña!`} en={`Why ${stars} ${stars === 1 ? 'star' : 'stars'}? Defend your review!`} /></p>
            <Starters items={cats[c].starters} />
          </div>}
          <div className="fx-actions"><button type="button" className="es-btn is-primary" onClick={nextReview}><L es="Siguiente reseña →" en="Next review" /></button></div>
        </div>}
    </div>
    <aside className="fx-review-log">
      <p><b><L es="Tus reseñas" en="Your reviews" /></b>{avg && <span>★ {avg}</span>}</p>
      {log.length ? <ul>{log.map((r, i) => <li key={i}><span className="fx-mini-stars">{'★'.repeat(r.s)}<i>{'★'.repeat(5 - r.s)}</i></span> {cats[r.c].icon} <Text value={cats[r.c].title} /></li>)}</ul> : <small>…</small>}
    </aside>
  </div>;
}

/* 💘 Desliza: a stack of profiles. Swipe left to skip, right for a match: a match means you talk about it now. */
function Swipe({ cats, deck }: P) {
  const [queue, setQueue] = useState<number[]>(() => [0, 1, 2]);
  const [dx, setDx] = useState(0);
  const [drag, setDrag] = useState<number | null>(null);
  const [leaving, setLeaving] = useState<'left' | 'right' | null>(null);
  const [match, setMatch] = useState<number | null>(null);
  const [matches, setMatches] = useState(0);
  const top = queue[0];
  const decide = (dir: 'left' | 'right') => {
    if (leaving || match !== null) return;
    setLeaving(dir); setDx(0);
    window.setTimeout(() => {
      setLeaving(null);
      if (dir === 'right') { setMatch(top); setMatches((m) => m + 1); } else { deck.next(top); setQueue((q) => [...q.slice(1), rand(cats.length)]); }
    }, wait(380));
  };
  const nextProfile = () => { if (match === null) return; deck.next(match); setMatch(null); setQueue((q) => [...q.slice(1), rand(cats.length)]); };
  const down = (e: RPointerEvent<HTMLDivElement>) => { if (match !== null) return; setDrag(e.clientX); e.currentTarget.setPointerCapture(e.pointerId); };
  const moveP = (e: RPointerEvent<HTMLDivElement>) => { if (drag !== null) setDx(e.clientX - drag); };
  const up = () => { if (drag === null) return; setDrag(null); if (dx > 110) decide('right'); else if (dx < -110) decide('left'); else setDx(0); };
  if (match !== null) return <div className="es-game fx-swipe">
    <div className={`fx-match ${seg(match)}`} key={es(deck.question(match))}>
      <p className="fx-match-title">💘 <L es="¡Es un match!" en="It's a match!" /></p>
      <p className="fx-tag">{cats[match].icon} <Text value={cats[match].title} /></p>
      <Text value={deck.question(match)} as="h2" />
      <Starters items={cats[match].starters} />
      <div className="fx-actions"><button type="button" className="es-btn is-primary" onClick={nextProfile}><L es="Siguiente perfil →" en="Next profile" /></button><button type="button" className="es-btn" onClick={() => deck.next(match)}><L es="Otra pregunta" en="Another question" /></button></div>
    </div>
  </div>;
  return <div className="es-game fx-swipe">
    <p className="fx-swipe-count">💘 <L es={`Matches: ${matches}`} en={`Matches: ${matches}`} /></p>
    <div className="fx-stack">
      {queue.slice(0, 3).map((c, i) => {
        const isTop = i === 0;
        const x = isTop ? (leaving === 'right' ? 700 : leaving === 'left' ? -700 : dx) : 0;
        return <div key={`${i}-${c}-${queue.length}`} className={`fx-profile ${seg(c)}${isTop ? ' is-top' : ''}${isTop && drag !== null ? ' is-drag' : ''}`}
          style={{ transform: isTop ? `translateX(${x}px) rotate(${x / 18}deg)` : `translateY(${i * 14}px) scale(${1 - i * 0.05})`, zIndex: 3 - i }}
          onPointerDown={isTop ? down : undefined} onPointerMove={isTop ? moveP : undefined} onPointerUp={isTop ? up : undefined} onPointerCancel={isTop ? up : undefined}>
          {isTop && <><span className="fx-stamp-no" style={{ opacity: Math.max(0, -dx / 110) }}>PASO</span><span className="fx-stamp-yes" style={{ opacity: Math.max(0, dx / 110) }}>¡HABLO!</span></>}
          <span className="fx-profile-icon" aria-hidden="true">{cats[c].icon}</span>
          <Text value={cats[c].title} as="b" />
          {isTop && <Text value={deck.question(c)} as="h2" />}
        </div>;
      })}
    </div>
    <div className="fx-swipe-btns">
      <button type="button" className="fx-round is-no" onClick={() => decide('left')} aria-label="Paso">✕</button>
      <button type="button" className="fx-round is-yes" onClick={() => decide('right')} aria-label="Hablo de esto">♥</button>
    </div>
    <p className="fx-swipe-help"><L es="← Paso · Hablo de esto →" en="← Skip · I'll talk about this →" /></p>
  </div>;
}

/* 🪅 Piñata: hit it until it breaks. One of the sweets that falls out carries the topic. */
const CANDY = ['🍬', '🍭', '🍫', '🍬', '🧁', '🍭', '🍩', '🍬', '⭐', '🍭'];
function Pinata({ cats, deck }: P) {
  const [need, setNeed] = useState(4);
  const [hits, setHits] = useState(0);
  const [c, setC] = useState<number | null>(null);
  const [round, setRound] = useState(0);
  const hit = () => {
    if (c !== null) return;
    const h = hits + 1; setHits(h);
    if (h >= need) setC(rand(cats.length));
  };
  const hang = () => { if (c !== null) deck.next(c); setC(null); setHits(0); setNeed(3 + rand(4)); setRound((r) => r + 1); };
  return <div className={`es-game fx-pinata${c !== null ? ' is-broken' : ''}`}>
    <div className="fx-pinata-sky">
      <span className="fx-rope" aria-hidden="true" />
      <button type="button" key={`${round}-${hits}`} className={`fx-pinata-body${hits ? ' is-hit' : ''}`} onClick={hit} disabled={c !== null} aria-label="Golpear la piñata">🪅</button>
      {c !== null && <div className="fx-candies" aria-hidden="true">{CANDY.map((k, i) => <i key={i} style={{ '--dx': `${(i - 4.5) * 46}px`, '--dy': `${180 + (i % 3) * 60}px`, '--rot': `${(i % 2 ? 1 : -1) * (90 + i * 30)}deg` } as CSSProperties}>{k}</i>)}</div>}
      <p className="fx-hits">{c === null ? <><L es="Golpes" en="Hits" /> {Array.from({ length: need }, (_, i) => <i key={i} className={i < hits ? 'is-on' : ''} />)}</> : <L es="¡Se rompió!" en="It broke!" />}</p>
    </div>
    <div className="fx-wrapper" aria-live="polite">
      {c === null
        ? <Hint icon="🪅" es="Golpea la piñata hasta romperla" en="Hit the piñata until it breaks" />
        : <div className={`fx-candy-card ${seg(c)}`} key={es(deck.question(c))}>
          <p className="fx-tag">🍬 {cats[c].icon} <Text value={cats[c].title} /></p>
          <Text value={deck.question(c)} as="h2" />
          <Starters items={cats[c].starters} />
          <div className="fx-actions"><button type="button" className="es-btn is-primary" onClick={hang}>🪅 <L es="Colgar otra piñata" en="Hang another piñata" /></button><button type="button" className="es-btn" onClick={() => deck.next(c)}><L es="Otro caramelo" en="Another sweet" /></button></div>
        </div>}
    </div>
  </div>;
}

/* 🧠 Memoria: twelve tiles face down, two of each topic. Find a pair and you unlock its question. */
function Memoria({ cats, deck }: P) {
  const pairs = () => cats.flatMap((_, i) => [i, i]);
  const [tiles, setTiles] = useState<number[]>(pairs);
  const [up, setUp] = useState<number[]>([]);
  const [done, setDone] = useState<number[]>([]);
  const [prize, setPrize] = useState<number | null>(null);
  const [tries, setTries] = useState(0);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- shuffle only after hydration
  useEffect(() => { setTiles(shuffle(cats.flatMap((_, i) => [i, i]))); }, [cats]);
  const flip = (k: number) => {
    if (up.length === 2 || up.includes(k) || done.includes(tiles[k])) return;
    const next = [...up, k]; setUp(next);
    if (next.length === 2) {
      setTries((t) => t + 1);
      if (tiles[next[0]] === tiles[next[1]]) { const c = tiles[k]; if (prize !== null) deck.next(prize); setDone((d) => [...d, c]); setPrize(c); setUp([]); }
      else window.setTimeout(() => setUp([]), wait(950));
    }
  };
  const reset = () => { if (prize !== null) deck.next(prize); setTiles(shuffle(pairs())); setUp([]); setDone([]); setPrize(null); setTries(0); };
  const all = done.length === cats.length;
  return <div className="es-game fx-memoria">
    <div className="fx-tiles">
      {tiles.map((c, k) => {
        const face = up.includes(k) || done.includes(c);
        return <button key={k} type="button" className={`fx-tile${face ? ' is-up' : ''}${done.includes(c) ? ' is-done' : ''}`} onClick={() => flip(k)} aria-label={face ? es(cats[c].title) : `Ficha ${k + 1}`}>
          <span className="fx-tile-back" aria-hidden="true">?</span>
          <span className={`fx-tile-face ${seg(c)}`}><span aria-hidden="true">{cats[c].icon}</span></span>
        </button>;
      })}
    </div>
    <div className="fx-memo-side" aria-live="polite">
      <p className="fx-memo-score">🧠 <L es={`Parejas: ${done.length}/${cats.length} · Intentos: ${tries}`} en={`Pairs: ${done.length}/${cats.length} · Tries: ${tries}`} /></p>
      {prize === null
        ? <Hint icon="🧠" es="Encuentra dos fichas iguales para abrir una pregunta" en="Find two matching tiles to unlock a question" />
        : <div className="fx-memo-q" key={es(deck.question(prize))}>
          <p className="fx-tag">{cats[prize].icon} <Text value={cats[prize].title} /></p>
          <Text value={deck.question(prize)} as="h2" />
          <Starters items={cats[prize].starters} />
          <div className="fx-actions"><button type="button" className="es-btn" onClick={() => deck.next(prize)}><L es="Otra pregunta" en="Another question" /></button></div>
        </div>}
      {all && <div className="fx-actions"><button type="button" className="es-btn is-primary" onClick={reset}>🔀 <L es="¡Completo! Mezclar otra vez" en="Done! Shuffle again" /></button></div>}
    </div>
  </div>;
}

/* 🥠 Galleta de la fortuna: a plate of six cookies, one per topic, wrapped so nobody knows which is which.
   Crack one: the two halves fall apart and the paper slip inside unrolls with the question and lucky numbers. */
function Galleta({ cats, deck }: P) {
  const [order, setOrder] = useState<number[]>(() => cats.map((_, i) => i));
  const [open, setOpen] = useState<number | null>(null);
  const [eaten, setEaten] = useState<number[]>([]);
  const [lucky, setLucky] = useState<number[]>([]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- shuffle only after hydration
  useEffect(() => { setOrder(shuffle(cats.map((_, i) => i))); }, [cats]);
  const crack = (c: number) => {
    if (open !== null) deck.next(open);
    setOpen(c); setEaten((e) => (e.includes(c) ? e : [...e, c]));
    setLucky(Array.from({ length: 4 }, () => 1 + rand(49)));
  };
  const refill = () => { if (open !== null) deck.next(open); setOrder(shuffle(cats.map((_, i) => i))); setEaten([]); setOpen(null); };
  return <div className={`es-game fx-galleta${open !== null ? ' is-open' : ''}`}>
    <div className="fx-plate">
      <div className="fx-cookies">
        {order.map((c, k) => <button key={c} type="button" className={`fx-cookie${eaten.includes(c) ? ' is-eaten' : ''}${open === c ? ' is-cracked' : ''}`} onClick={() => crack(c)} aria-label={eaten.includes(c) ? es(cats[c].title) : `Galleta ${k + 1}`}>
          <span className="fx-half is-l" aria-hidden="true">🥠</span><span className="fx-half is-r" aria-hidden="true">🥠</span>
          {eaten.includes(c) && <span className="fx-crumb" aria-hidden="true">{cats[c].icon}</span>}
        </button>)}
      </div>
      {eaten.length === cats.length && <div className="fx-actions"><button type="button" className="es-btn is-primary" onClick={refill}>🥠 <L es="Traer más galletas" en="Bring more cookies" /></button></div>}
    </div>
    <div className="fx-fortune-wrap" aria-live="polite">
      {open === null
        ? <Hint icon="🥠" es="Cada galleta esconde un tema. Pártela y lee tu fortuna en voz alta." en="Each cookie hides a topic. Crack it and read your fortune aloud." />
        : <div className="fx-fortune" key={es(deck.question(open))}>
          <p className="fx-tag">{cats[open].icon} <Text value={cats[open].title} /></p>
          <Text value={deck.question(open)} as="h2" />
          <Starters items={cats[open].starters} />
          <p className="fx-lucky"><L es="Números de la suerte" en="Lucky numbers" /> {lucky.map((n, i) => <b key={i}>{two(n)}</b>)}</p>
          <div className="fx-actions"><button type="button" className="es-btn" onClick={() => deck.next(open)}><L es="Otra fortuna" en="Another fortune" /></button></div>
        </div>}
    </div>
  </div>;
}

/* 🍬 Máquina de chicles: a glass gumball machine with one coloured ball per topic. Turn the handle: the machine shakes,
   one ball rolls down the chute and opens like a capsule with the question. Empty machine → refill. */
const GUM_PILE = [[28, 72], [52, 77], [75, 70], [39, 50], [64, 49], [51, 28]];
function Chicles({ cats, deck }: P) {
  const [left, setLeft] = useState<number[]>(() => cats.map((_, i) => i));
  const [out, setOut] = useState<number | null>(null);
  const [turning, setTurning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const turn = () => {
    if (turning) return;
    const pool = left.length ? left : cats.map((_, i) => i);
    const c = pool[rand(pool.length)];
    if (out !== null) deck.next(out);
    setTurning(true); setOut(null);
    timer.current = setTimeout(() => { setLeft(pool.filter((x) => x !== c)); setOut(c); setTurning(false); }, wait(900));
  };
  return <div className={`es-game fx-chicles${turning ? ' is-turning' : ''}`}>
    <div className="fx-gum-machine">
      <div className="fx-gum-globe" aria-hidden="true">
        {cats.map((_, i) => <span key={i} className={`fx-gum-ball${left.includes(i) && out !== i ? '' : ' is-gone'}`} style={{ '--ball': colour(i), '--bx': `${GUM_PILE[i % 6][0]}%`, '--by': `${GUM_PILE[i % 6][1]}%` } as CSSProperties} />)}
      </div>
      <div className="fx-gum-body">
        <button type="button" className="fx-gum-handle" onClick={turn} disabled={turning} aria-label="Girar la manija"><span aria-hidden="true">⟳</span></button>
        <span className="fx-gum-chute" aria-hidden="true">{out !== null && <i className="fx-gum-drop" style={{ background: colour(out) }} />}</span>
      </div>
      <button type="button" className="es-btn is-primary" onClick={turn} disabled={turning}>🍬 <L es={left.length ? 'Girar la manija' : 'Rellenar y girar'} en={left.length ? 'Turn the handle' : 'Refill and turn'} /></button>
    </div>
    <div className="fx-gum-wrap" aria-live="polite">
      {out === null
        ? <Hint icon="🍬" es="Cada bolita esconde un tema. Gira la manija y abre la que salga." en="Each gumball hides a topic. Turn the handle and open the one that comes out." />
        : <div className="fx-gum-capsule" key={es(deck.question(out))} style={{ '--ball': colour(out) } as CSSProperties}>
          <p className="fx-tag">{cats[out].icon} <Text value={cats[out].title} /></p>
          <Text value={deck.question(out)} as="h2" />
          <Starters items={cats[out].starters} />
          <div className="fx-actions"><button type="button" className="es-btn" onClick={() => deck.next(out)}><L es="Otra pregunta de este color" en="Another question in this colour" /></button></div>
        </div>}
    </div>
  </div>;
}

/* 🎈 Globos: six balloons float up, one colour per topic. Tap one: it pops with confetti and the question is written on the
   little card that was tied to its string. Popped balloons stay gone until the sky is empty → blow them up again. */
function Globos({ cats, deck }: P) {
  const [left, setLeft] = useState<number[]>(() => cats.map((_, i) => i));
  const [out, setOut] = useState<number | null>(null);
  const [popping, setPopping] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const pop = (c: number) => {
    if (popping !== null) return;
    if (out !== null) deck.next(out);
    setPopping(c); setOut(null);
    timer.current = setTimeout(() => { setLeft((l) => l.filter((x) => x !== c)); setOut(c); setPopping(null); }, wait(450));
  };
  const refill = () => { if (out !== null) deck.next(out); setLeft(cats.map((_, i) => i)); setOut(null); };
  return <div className="es-game fx-globos">
    <div className="fx-sky">
      {cats.map((cat, i) => left.includes(i) || popping === i
        ? <button key={i} type="button" className={`fx-balloon${popping === i ? ' is-popping' : ''}`} onClick={() => pop(i)} disabled={popping !== null}
          style={{ '--ball': colour(i), '--d': `${(i * 0.37) % 1.6}s`, '--x': `${(i * 17) % 3}px` } as CSSProperties} aria-label={`Reventar el globo ${i + 1}`}>
          <span className="fx-balloon-skin" aria-hidden="true"><b>{cat.icon}</b></span><span className="fx-balloon-string" aria-hidden="true" />
          {popping === i && <span className="fx-confetti" aria-hidden="true">{Array.from({ length: 10 }, (_, k) => <i key={k} style={{ '--a': `${k * 36}deg` } as CSSProperties} />)}</span>}
        </button>
        : <span key={i} className="fx-balloon-gone" aria-hidden="true" />)}
    </div>
    <div className="fx-tagcard-wrap" aria-live="polite">
      {out === null
        ? left.length
          ? <Hint icon="🎈" es="Cada globo lleva un tema atado al hilo. Revienta uno y habla." en="Each balloon has a topic tied to its string. Pop one and talk." />
          : <button type="button" className="es-btn is-primary" onClick={refill}>🎈 <L es="Inflar otra vez" en="Blow them up again" /></button>
        : <div className="fx-tagcard" key={es(deck.question(out))} style={{ '--ball': colour(out) } as CSSProperties}>
          <p className="fx-tag">{cats[out].icon} <Text value={cats[out].title} /></p>
          <Text value={deck.question(out)} as="h2" />
          <Starters items={cats[out].starters} />
          <div className="fx-actions">
            <button type="button" className="es-btn" onClick={() => deck.next(out)}><L es="Otra pregunta de este globo" en="Another question from this balloon" /></button>
            {!left.length && <button type="button" className="es-btn" onClick={refill}><L es="Inflar otra vez" en="Blow them up again" /></button>}
          </div>
        </div>}
    </div>
  </div>;
}

/* 🛗 Ascensor: a brushed-steel lift panel, one lit button per topic (the floor directory of a building). Press a floor:
   the doors close, the amber display counts the floors up or down, a soft chime and the doors slide open onto a warm
   cabin where the question waits. Same floor again → another question on that floor. */
function Ascensor({ cats, deck }: P) {
  const [floor, setFloor] = useState(0);
  const [dir, setDir] = useState<1 | -1 | 0>(0);
  const [called, setCalled] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const moving = called !== null && open === null;
  const go = (c: number) => {
    if (moving) return;
    if (open === c) { deck.next(c); return; }
    if (open !== null) deck.next(open);
    const to = c + 1, steps = Math.abs(to - floor), d = to > floor ? 1 : -1;
    setCalled(c); setOpen(null); setDir(d);
    for (let k = 1; k <= steps; k++) timers.current.push(setTimeout(() => setFloor((f) => f + d), wait(420 + k * 300)));
    timers.current.push(setTimeout(() => { setDir(0); setOpen(c); }, wait(420 + steps * 300 + 260)));
  };
  return <div className="es-game fx-ascensor">
    <div className="fx-lift-panel">
      <div className="fx-lift-display" aria-live="polite">
        <span className={`fx-lift-arrow${dir === 1 ? ' is-up' : dir === -1 ? ' is-down' : ''}`} aria-hidden="true">{dir === -1 ? '▼' : '▲'}</span>
        <b>{floor === 0 ? 'PB' : floor}</b>
      </div>
      <ol className="fx-lift-buttons">
        {[...cats.keys()].reverse().map((i) => <li key={i}>
          <button type="button" className={`fx-lift-btn${called === i ? ' is-lit' : ''}`} onClick={() => go(i)} disabled={moving} style={{ '--ball': colour(i) } as CSSProperties} aria-label={`Piso ${i + 1}`}>
            <span className="fx-lift-num" aria-hidden="true">{i + 1}</span>
            <span className="fx-lift-label"><span aria-hidden="true">{cats[i].icon}</span> <Text value={cats[i].title} /></span>
          </button>
        </li>)}
      </ol>
    </div>
    <div className={`fx-lift-shaft${open !== null ? ' is-open' : ''}`}>
      <div className="fx-lift-cabin" aria-live="polite">
        {open === null
          ? <Hint icon="🛗" />
          : <div className="fx-lift-card" key={es(deck.question(open))} style={{ '--ball': colour(open) } as CSSProperties}>
            <p className="fx-tag">{open + 1} · {cats[open].icon} <Text value={cats[open].title} /></p>
            <Text value={deck.question(open)} as="h2" />
            <Starters items={cats[open].starters} />
            <div className="fx-actions"><button type="button" className="es-btn" onClick={() => deck.next(open)}><L es="Otra pregunta en este piso" en="Another question on this floor" /></button></div>
          </div>}
      </div>
      <span className="fx-lift-door is-left" aria-hidden="true" /><span className="fx-lift-door is-right" aria-hidden="true" />
    </div>
  </div>;
}

/* 🛂 Pasaporte: an open passport. The left page holds six empty visa boxes, one per topic; press one and a rubber stamp
   comes down, leaving a slanted ink stamp in that topic's colour. The facing page is the visa itself: the question is
   printed on it like an entry permit. Same visa again → another question; every stamp stays on the page. */
const ROT = [-8, 6, -4, 9, -10, 5];
function Pasaporte({ cats, deck }: P) {
  const [stamped, setStamped] = useState<number[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [pressing, setPressing] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const stamp = (c: number) => {
    if (pressing !== null) return;
    if (open === c) { deck.next(c); return; }
    if (open !== null) deck.next(open);
    setPressing(c);
    timer.current = setTimeout(() => { setStamped((s) => (s.includes(c) ? s : [...s, c])); setOpen(c); setPressing(null); }, wait(520));
  };
  return <div className="es-game fx-pasaporte">
    <div className="fx-pass-book">
      <div className="fx-pass-page is-left">
        <p className="fx-pass-head" aria-hidden="true"><span>PASAPORTE</span><span>PASSPORT</span></p>
        <ol className="fx-pass-grid">
          {cats.map((cat, i) => <li key={i}>
            <button type="button" className={`fx-pass-slot${stamped.includes(i) ? ' is-stamped' : ''}${open === i ? ' is-open' : ''}${pressing === i ? ' is-pressing' : ''}`} onClick={() => stamp(i)} disabled={pressing !== null}
              style={{ '--ink': colour(i), '--rot': `${ROT[i % ROT.length]}deg` } as CSSProperties} aria-label={`Visado ${i + 1}`}>
              <span className="fx-pass-ink" aria-hidden="true"><b>{cat.icon}</b><Text value={cat.title} as="em" /><i>{two(i + 1)} · ES</i></span>
              <span className="fx-pass-empty"><span aria-hidden="true">{cat.icon}</span><Text value={cat.title} /></span>
              {pressing === i && <span className="fx-pass-rubber" aria-hidden="true" />}
            </button>
          </li>)}
        </ol>
      </div>
      <div className="fx-pass-page is-right" aria-live="polite">
        {open === null
          ? <Hint icon="🛂" />
          : <div className="fx-pass-visa" key={es(deck.question(open))} style={{ '--ink': colour(open) } as CSSProperties}>
            <p className="fx-pass-visa-head"><span>VISADO · VISA</span><b>{two(open + 1)}</b></p>
            <p className="fx-tag">{cats[open].icon} <Text value={cats[open].title} /></p>
            <Text value={deck.question(open)} as="h2" />
            <Starters items={cats[open].starters} />
            <div className="fx-actions"><button type="button" className="es-btn" onClick={() => deck.next(open)}><L es="Otra pregunta con este sello" en="Another question with this stamp" /></button></div>
            <span className="fx-pass-mrz" aria-hidden="true">{'P<ESP<<SPANISHCUE<<<<<<<<<<<<<<<<<<<<<<<<<<<'}</span>
          </div>}
      </div>
    </div>
  </div>;
}

/* 🧭 GPS: a navigation app. Six saved destinations (one per topic) on the left; tap one and the map draws the route
   from the blue «you are here» dot while the banner says «Recalculando…»; on arrival the pin drops and a bottom sheet
   slides up with the question, like the arrival card of a maps app. Same destination again → another question. */
const GPS_HOME: [number, number] = [9, 30];
const GPS_PTS: [number, number][] = [[28, 12], [54, 26], [76, 11], [90, 24], [64, 15], [40, 24]];
const gpsRoute = (i: number) => { const [x, y] = GPS_PTS[i]; const mid = Math.round((GPS_HOME[1] + y) / 2 + 2); return `M${GPS_HOME[0]} ${GPS_HOME[1]} V${mid} H${x} V${y}`; };
function Gps({ cats, deck }: P) {
  const [routing, setRouting] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [trip, setTrip] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const go = (c: number) => {
    if (routing !== null) return;
    if (open === c) { deck.next(c); return; }
    if (open !== null) deck.next(open);
    setOpen(null); setRouting(c); setTrip((n) => n + 1);
    timer.current = setTimeout(() => { setOpen(c); setRouting(null); }, wait(1500));
  };
  const shown = routing ?? open;
  return <div className="es-game fx-gps">
    <div className="fx-gps-app">
      <aside className="fx-gps-side">
        <p className="fx-gps-search" aria-hidden="true"><span>🔎</span><L es="¿A dónde vamos?" en="Where to?" /></p>
        <ol className="fx-gps-list">
          {cats.map((cat, i) => <li key={i}>
            <button type="button" className={`fx-gps-dest${shown === i ? ' is-on' : ''}`} onClick={() => go(i)} disabled={routing !== null}
              style={{ '--ink': colour(i) } as CSSProperties} aria-label={`Destino ${i + 1}`}>
              <span className="fx-gps-ico" aria-hidden="true">{cat.icon}</span>
              <span className="fx-gps-name"><Text value={cat.title} /></span>
              <span className="fx-gps-eta" aria-hidden="true">{4 + i * 3} min</span>
            </button>
          </li>)}
        </ol>
      </aside>
      <div className="fx-gps-map">
        <svg className="fx-gps-svg" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
          <path className="fx-gps-river" d="M-2 40 C 20 34, 34 58, 60 52 S 92 30, 104 34" />
          {shown !== null && <g key={trip} style={{ '--ink': colour(shown) } as CSSProperties}>
            <path className="fx-gps-casing" d={gpsRoute(shown)} pathLength={1} />
            <path className="fx-gps-route" d={gpsRoute(shown)} pathLength={1} />
          </g>}
        </svg>
        <span className="fx-gps-me" style={{ left: `${GPS_HOME[0]}%`, top: `${(GPS_HOME[1] / 60) * 100}%` }} aria-hidden="true" />
        {GPS_PTS.slice(0, cats.length).map(([x, y], i) => <span key={i} className={`fx-gps-pin${open === i ? ' is-here' : ''}${shown === i ? ' is-target' : ''}`}
          style={{ left: `${x}%`, top: `${(y / 60) * 100}%`, '--ink': colour(i) } as CSSProperties} aria-hidden="true"><b>{cats[i].icon}</b></span>)}
        <div className={`fx-gps-banner${routing !== null ? ' is-routing' : open !== null ? ' is-arrived' : ''}`} aria-live="polite">
          {routing !== null
            ? <><span className="fx-gps-spin" aria-hidden="true" /><L es="Recalculando…" en="Recalculating…" /></>
            : open !== null ? <><span aria-hidden="true">🏁</span><L es="Has llegado a tu destino" en="You have arrived" /></>
            : <><span aria-hidden="true">🧭</span><L es="Estás aquí" en="You are here" /></>}
        </div>
        {open !== null && <div className="fx-gps-sheet" key={es(deck.question(open))} style={{ '--ink': colour(open) } as CSSProperties}>
          <span className="fx-gps-grab" aria-hidden="true" />
          <p className="fx-tag">{cats[open].icon} <Text value={cats[open].title} /></p>
          <Text value={deck.question(open)} as="h2" />
          <Starters items={cats[open].starters} />
          <div className="fx-actions"><button type="button" className="es-btn" onClick={() => deck.next(open)}><L es="Otra pregunta en este destino" en="Another question at this destination" /></button></div>
        </div>}
      </div>
    </div>
  </div>;
}

/* ⏳ Cápsula del tiempo: a sealed steel time capsule with six keepsakes inside, one per topic, each with a paper tag.
   Tap a keepsake: the lid lifts, the object rises out of the capsule and a folded letter opens beside it with the
   question, sealed with wax in the topic's colour and dated «abrir en» ten years from now. Same keepsake again → another letter. */
function Capsula({ cats, deck }: P) {
  const [open, setOpen] = useState<number | null>(null);
  const [letters, setLetters] = useState(0);
  const year = new Date().getFullYear() + 10;
  const pick = (c: number) => {
    if (open === c) deck.next(c); else { if (open !== null) deck.next(open); setOpen(c); }
    setLetters((n) => n + 1);
  };
  return <div className={`es-game fx-capsula${open !== null ? ' is-open' : ''}`}>
    <div className="fx-cap-scene">
      <div className="fx-cap-box">
        <span className="fx-cap-lid" aria-hidden="true"><i /><i /><i /><i /></span>
        <span className="fx-cap-label" aria-hidden="true">{year}</span>
        <div className="fx-cap-items">
          {cats.map((cat, i) => <button key={i} type="button" className={`fx-cap-item${open === i ? ' is-on' : ''}`}
            onClick={() => pick(i)} style={{ '--ink': colour(i), '--tilt': `${[-4, 3, -2, 4, -3, 2][i % 6]}deg` } as CSSProperties}>
            <span className="fx-cap-obj" aria-hidden="true">{cat.icon}</span>
            <span className="fx-cap-tag"><Text value={cat.title} as="b" /></span>
          </button>)}
        </div>
      </div>
      <span className="fx-cap-shadow" aria-hidden="true" />
    </div>
    <div className="fx-cap-desk" aria-live="polite">
      {open === null
        ? <Hint icon="⏳" />
        : <div className="fx-cap-letter" key={es(deck.question(open))} style={{ '--ink': colour(open) } as CSSProperties}>
          <span className="fx-cap-seal" aria-hidden="true">{cats[open].icon}</span>
          <p className="fx-cap-date"><Text value={cats[open].title} /><em><L es={`Abrir en ${year}`} en={`Open in ${year}`} /> · nº {letters}</em></p>
          <Text value={deck.question(open)} as="h2" />
          <Starters items={cats[open].starters} />
          <div className="fx-actions"><button type="button" className="es-btn" onClick={() => pick(open)}><L es="Otra carta de este objeto" en="Another letter from this keepsake" /></button></div>
        </div>}
    </div>
  </div>;
}

/* 🪧 Cruce de caminos: a signpost at a crossroads with six arrow boards, one per topic, pointing left and right.
   Tap a board: it swings, lights up in its colour and the trail marker at the end of that path shows the question,
   with the «km» you have walked so far. Same board again → another question on that path. */
function Poste({ cats, deck }: P) {
  const [open, setOpen] = useState<number | null>(null);
  const [walked, setWalked] = useState(0);
  const pick = (c: number) => {
    if (open === c) deck.next(c); else { if (open !== null) deck.next(open); setOpen(c); }
    setWalked((w) => w + 1);
  };
  return <div className={`es-game fx-poste${open !== null ? ' is-open' : ''}`}>
    <div className="fx-post-scene">
      <span className="fx-post-sun" aria-hidden="true" />
      <span className="fx-post-road is-l" aria-hidden="true" /><span className="fx-post-road is-r" aria-hidden="true" />
      <div className="fx-post">
        <span className="fx-post-pole" aria-hidden="true" />
        {cats.map((cat, i) => <button key={i} type="button" className={`fx-post-arrow ${i % 2 ? 'is-r' : 'is-l'}${open === i ? ' is-on' : ''}`}
          onClick={() => pick(i)} style={{ '--ink': colour(i), '--tilt': `${[-3, 2, -1, 3, -2, 1][i % 6]}deg` } as CSSProperties}>
          <span className="fx-post-ico" aria-hidden="true">{cat.icon}</span><Text value={cat.title} as="b" />
        </button>)}
        <span className="fx-post-base" aria-hidden="true" />
      </div>
    </div>
    <div className="fx-post-trail" aria-live="polite">
      {open === null
        ? <Hint icon="🪧" />
        : <div className="fx-post-marker" key={es(deck.question(open))} style={{ '--ink': colour(open) } as CSSProperties}>
          <p className="fx-post-km"><i className="fx-post-km-ico" aria-hidden="true">{cats[open].icon}</i><Text value={cats[open].title} /><em>{walked} km</em></p>
          <Text value={deck.question(open)} as="h2" />
          <Starters items={cats[open].starters} />
          <div className="fx-actions"><button type="button" className="es-btn" onClick={() => pick(open)}><L es="Seguir por este camino" en="Keep going down this path" /></button></div>
        </div>}
    </div>
  </div>;
}

/* 🎂 Tarta con velas: a two-tier birthday cake on a glass stand with six tall candles, one per topic, each with a
   ribbon of its colour and the topic written on a little flag. Tap a candle: the flame flickers out in a curl of
   smoke and a folded greeting card opens beside the cake with the question («deseo nº N»). The candle relights
   when you leave it, so the same candle again → another question on that topic. */
function Velas({ cats, deck }: P) {
  const [open, setOpen] = useState<number | null>(null);
  const [wishes, setWishes] = useState(0);
  const pick = (c: number) => {
    if (open === c) deck.next(c); else { if (open !== null) deck.next(open); setOpen(c); }
    setWishes((n) => n + 1);
  };
  return <div className={`es-game fx-velas${open !== null ? ' is-open' : ''}`}>
    <div className="fx-vel-scene">
      <span className="fx-vel-glow" aria-hidden="true" />
      <div className="fx-vel-cake">
        <div className="fx-vel-candles">
          {cats.map((cat, i) => <button key={i} type="button" className={`fx-vel-candle${open === i ? ' is-out' : ''}`} aria-label={es(cat.title)}
            onClick={() => pick(i)} style={{ '--ink': colour(i), '--h': `${[92, 112, 100, 118, 96, 106][i % 6]}px` } as CSSProperties}>
            <span className="fx-vel-flame" aria-hidden="true" /><span className="fx-vel-smoke" aria-hidden="true" />
            <span className="fx-vel-stick" aria-hidden="true"><i>{cat.icon}</i></span>
          </button>)}
        </div>
        <span className="fx-vel-tier is-top" aria-hidden="true" />
        <span className="fx-vel-tier is-bottom" aria-hidden="true" />
        <span className="fx-vel-stand" aria-hidden="true" />
      </div>
      <div className="fx-vel-places">
        {cats.map((cat, i) => <button key={i} type="button" className={`fx-vel-place${open === i ? ' is-on' : ''}`} onClick={() => pick(i)}
          style={{ '--ink': colour(i) } as CSSProperties}><i aria-hidden="true">{cat.icon}</i><Text value={cat.title} as="b" /></button>)}
      </div>
    </div>
    <div className="fx-vel-table" aria-live="polite">
      {open === null
        ? <Hint icon="🎂" />
        : <div className="fx-vel-card" key={es(deck.question(open))} style={{ '--ink': colour(open) } as CSSProperties}>
          <p className="fx-vel-wish"><i aria-hidden="true">{cats[open].icon}</i><Text value={cats[open].title} /><em><L es={`Deseo nº ${wishes}`} en={`Wish no. ${wishes}`} /></em></p>
          <Text value={deck.question(open)} as="h2" />
          <Starters items={cats[open].starters} />
          <div className="fx-actions"><button type="button" className="es-btn" onClick={() => pick(open)}><L es="Otro deseo con esta vela" en="Another wish on this candle" /></button></div>
        </div>}
    </div>
  </div>;
}

/* 🎯 Diana de dardos: a modern dartboard on a cork wall, cut into six coloured sectors, one per topic. Tap a sector
   (on the board or on its label below): a dart flies in from the corner, sticks in that sector with a wobble and
   the chalk scoreboard beside it writes the question, «tiro nº N» and the points. Same sector again → another dart,
   another question on that topic. */
const DART_PTS = [20, 50, 25, 60, 40, 30];
function wedgePath(i: number, n: number, r0: number, r1: number) {
  const a0 = ((i / n) * 360 - 90) * (Math.PI / 180), a1 = (((i + 1) / n) * 360 - 90) * (Math.PI / 180);
  const p = (r: number, a: number) => `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`;
  return `M${p(r0, a0)} L${p(r1, a0)} A${r1} ${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
}
function Dardos({ cats, deck }: P) {
  const [open, setOpen] = useState<number | null>(null);
  const [shots, setShots] = useState(0);
  const [hit, setHit] = useState<{ x: number; y: number } | null>(null);
  const n = cats.length;
  const pick = (c: number) => {
    if (open === c) deck.next(c); else { if (open !== null) deck.next(open); setOpen(c); }
    const a = (((c + 0.5) / n) * 360 - 90 + (rand(21) - 10)) * (Math.PI / 180);
    const r = 46 + rand(26);
    setHit({ x: 50 + (r * Math.cos(a)) / 2, y: 50 + (r * Math.sin(a)) / 2 });
    setShots((k) => k + 1);
  };
  return <div className={`es-game fx-dardos${open !== null ? ' is-open' : ''}`}>
    <div className="fx-dart-wall">
      <div className="fx-dart-board">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="98" className="fx-dart-rim" />
          {cats.map((_, i) => <g key={i} className={`fx-dart-wedge${open === i ? ' is-on' : ''}`} style={{ '--ink': colour(i) } as CSSProperties} onClick={() => pick(i)}>
            <path d={wedgePath(i, n, 18, 88)} className="is-outer" />
            <path d={wedgePath(i, n, 52, 60)} className="is-ring" />
          </g>)}
          <circle cx="100" cy="100" r="18" className="fx-dart-bull" />
          <circle cx="100" cy="100" r="7" className="fx-dart-eye" />
          {cats.map((cat, i) => { const a = (((i + 0.5) / n) * 360 - 90) * (Math.PI / 180); return <text key={i} x={100 + 72 * Math.cos(a)} y={100 + 72 * Math.sin(a)} className="fx-dart-ico">{cat.icon}</text>; })}
        </svg>
        {hit && <span key={shots} className="fx-dart" style={{ left: `${hit.x}%`, top: `${hit.y}%` } as CSSProperties} aria-hidden="true"><i /></span>}
      </div>
      <div className="fx-dart-sectors">
        {cats.map((cat, i) => <button key={i} type="button" className={`fx-dart-sector${open === i ? ' is-on' : ''}`} onClick={() => pick(i)}
          style={{ '--ink': colour(i) } as CSSProperties}><i aria-hidden="true">{cat.icon}</i><Text value={cat.title} as="b" /></button>)}
      </div>
    </div>
    <div className="fx-dart-side" aria-live="polite">
      {open === null
        ? <Hint icon="🎯" />
        : <div className="fx-dart-score" key={es(deck.question(open))} style={{ '--ink': colour(open) } as CSSProperties}>
          <p className="fx-dart-head"><i aria-hidden="true">{cats[open].icon}</i><Text value={cats[open].title} /><em><L es={`Tiro nº ${shots}`} en={`Throw no. ${shots}`} /> · {DART_PTS[open % 6]}</em></p>
          <Text value={deck.question(open)} as="h2" />
          <Starters items={cats[open].starters} />
          <div className="fx-actions"><button type="button" className="es-btn" onClick={() => pick(open)}><L es="Otro dardo a este tema" en="Another dart at this topic" /></button></div>
        </div>}
    </div>
  </div>;
}

/* 🐟 La pecera: a glass aquarium with sand, swaying weed and rising bubbles; six fish in the topic colours swim
   across at different depths, each wearing its topic icon. Tap a fish (or its tag under the tank): a fishing line
   drops from the surface, the fish is hooked and lifted, and beside the tank a wet «ficha de pesca» card shows the
   question, «pez nº N» and the catch. Same fish again → another question on that topic. */
const FISH_LANES = [14, 30, 46, 22, 58, 38];
function Fish({ ink }: { ink: string }) {
  return <svg viewBox="0 0 120 64" aria-hidden="true">
    <path d="M96 32 L118 12 L114 32 L118 52 Z" style={{ fill: ink }} opacity=".85" />
    <ellipse cx="54" cy="32" rx="46" ry="26" style={{ fill: ink }} />
    <path d="M30 10 Q54 -4 74 10" style={{ fill: ink }} opacity=".7" />
    <ellipse cx="50" cy="40" rx="30" ry="12" fill="#fff" opacity=".16" />
    <circle cx="24" cy="26" r="7" fill="#fff" /><circle cx="22" cy="26" r="3.4" fill="#132430" />
    <path d="M10 36 Q14 40 18 36" stroke="#132430" strokeWidth="2.2" fill="none" strokeLinecap="round" />
  </svg>;
}
function Pecera({ cats, deck }: P) {
  const [open, setOpen] = useState<number | null>(null);
  const [caught, setCaught] = useState(0);
  const pick = (c: number) => {
    if (open === c) deck.next(c); else { if (open !== null) deck.next(open); setOpen(c); }
    setCaught((k) => k + 1);
  };
  return <div className={`es-game fx-pecera${open !== null ? ' is-open' : ''}`}>
    <div className="fx-tank-wrap">
      <div className="fx-tank">
        <div className="fx-tank-water" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => <span key={i} className="fx-bubble" style={{ left: `${8 + i * 10.5}%`, animationDelay: `${(i * 0.83) % 5}s`, '--s': `${6 + (i % 4) * 3}px` } as CSSProperties} />)}
          <i className="fx-weed is-a" /><i className="fx-weed is-b" /><i className="fx-weed is-c" />
          <b className="fx-sand" />
        </div>
        {open !== null && <span key={`l${caught}`} className="fx-line" style={{ left: `${open % 2 ? 62 : 34}%`, '--depth': `${FISH_LANES[open % 6]}%` } as CSSProperties} aria-hidden="true" />}
        {cats.map((cat, i) => <button key={i} type="button" aria-label={es(cat.title)}
          className={`fx-fish${i % 2 ? ' is-left' : ''}${open === i ? ' is-hooked' : ''}`}
          style={{ '--ink': colour(i), '--lane': `${FISH_LANES[i % 6]}%`, '--dur': `${11 + (i * 2.3) % 7}s`, '--delay': `${-i * 1.9}s`, '--x': `${open === i ? (i % 2 ? 62 : 34) : 0}%` } as CSSProperties}
          onClick={() => pick(i)}>
          <Fish ink={colour(i)} /><i aria-hidden="true">{cat.icon}</i>
        </button>)}
      </div>
      <div className="fx-fish-tags">
        {cats.map((cat, i) => <button key={i} type="button" className={`fx-fish-tag${open === i ? ' is-on' : ''}`} onClick={() => pick(i)}
          style={{ '--ink': colour(i) } as CSSProperties}><i aria-hidden="true">{cat.icon}</i><Text value={cat.title} as="b" /></button>)}
      </div>
    </div>
    <div className="fx-catch-side" aria-live="polite">
      {open === null
        ? <Hint icon="🎣" />
        : <div className="fx-catch" key={es(deck.question(open))} style={{ '--ink': colour(open) } as CSSProperties}>
          <p className="fx-catch-head"><i aria-hidden="true">{cats[open].icon}</i><Text value={cats[open].title} /><em><L es={`Pez nº ${caught}`} en={`Fish no. ${caught}`} /></em></p>
          <Text value={deck.question(open)} as="h2" />
          <Starters items={cats[open].starters} />
          <div className="fx-actions"><button type="button" className="es-btn" onClick={() => pick(open)}><L es="Pescar otro de este tema" en="Catch another on this topic" /></button></div>
        </div>}
    </div>
  </div>;
}

/* 🌱 El huerto: a wooden raised bed with six soil mounds, one seed per topic. Tap a mound (or its seed packet
   label): a watering can pours, the seed sprouts and grows a stage (sprout → leaves → bloom in the topic colour),
   and beside the bed a kraft «sobre de semillas» shows the question and «brote nº N». Same mound again → it keeps
   growing and gives another question on that topic. */
function Sprout({ stage, ink }: { stage: number; ink: string; icon?: string }) {
  const h = [0, 34, 58, 78][Math.min(stage, 3)];
  return <svg viewBox="0 0 80 100" aria-hidden="true" className="fx-sprout">
    {stage > 0 && <path d={`M40 96 C40 ${96 - h * 0.4} 42 ${96 - h * 0.7} 40 ${96 - h}`} stroke="#2f7a3c" strokeWidth="4" fill="none" strokeLinecap="round" />}
    {stage > 0 && <path d={`M40 ${96 - h * 0.35} C26 ${88 - h * 0.35} 18 ${92 - h * 0.5} 16 ${82 - h * 0.45} C30 ${80 - h * 0.4} 36 ${86 - h * 0.35} 40 ${96 - h * 0.35}Z`} fill="#4fae5c" />}
    {stage > 1 && <path d={`M40 ${96 - h * 0.6} C54 ${88 - h * 0.6} 62 ${92 - h * 0.72} 64 ${82 - h * 0.68} C50 ${80 - h * 0.62} 44 ${86 - h * 0.6} 40 ${96 - h * 0.6}Z`} fill="#3d9a4c" />}
    {stage > 2 && <g transform={`translate(40 ${96 - h})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx="0" cy="-11" rx="7" ry="11" transform={`rotate(${a})`} style={{ fill: ink }} />)}
      <circle r="8" fill="#ffe27a" />
    </g>}
    {stage === 2 && <ellipse cx="40" cy={90 - h} rx="6" ry="9" style={{ fill: ink }} />}
  </svg>;
}
function Huerto({ cats, deck }: P) {
  const [open, setOpen] = useState<number | null>(null);
  const [grown, setGrown] = useState<number[]>(() => cats.map(() => 0));
  const [count, setCount] = useState(0);
  const pick = (c: number) => {
    if (open === c) deck.next(c); else { if (open !== null) deck.next(open); setOpen(c); }
    setGrown((g) => g.map((v, i) => (i === c ? Math.min(v + 1, 2) : v)));
    setCount((k) => k + 1);
  };
  return <div className={`es-game fx-huerto${open !== null ? ' is-open' : ''}`}>
    <div className="fx-bed-wrap">
      <div className="fx-bed">
        <div className="fx-bed-soil">
          {cats.map((cat, i) => <button key={i} type="button" aria-label={es(cat.title)}
            className={`fx-plot${open === i ? ' is-on' : ''}${grown[i] ? ' is-grown' : ''}`}
            style={{ '--ink': colour(i) } as CSSProperties} onClick={() => pick(i)}>
            {open === i && <span key={`w${count}`} className="fx-can" aria-hidden="true">💧</span>}
            <Sprout stage={grown[i] ? grown[i] + 1 : 0} ink={colour(i)} icon={cat.icon} />
            <b className="fx-mound" aria-hidden="true">{grown[i] ? null : <i className="fx-seed" />}</b>
            <i className="fx-seed-label" aria-hidden="true">{cat.icon}</i>
          </button>)}
        </div>
        <div className="fx-bed-plank" aria-hidden="true" />
      </div>
      <div className="fx-seed-tags">
        {cats.map((cat, i) => <button key={i} type="button" className={`fx-seed-tag${open === i ? ' is-on' : ''}`} onClick={() => pick(i)}
          style={{ '--ink': colour(i) } as CSSProperties}><i aria-hidden="true">{cat.icon}</i><Text value={cat.title} as="b" /></button>)}
      </div>
    </div>
    <div className="fx-packet-side" aria-live="polite">
      {open === null
        ? <Hint icon="🌱" />
        : <div className="fx-packet" key={es(deck.question(open))} style={{ '--ink': colour(open) } as CSSProperties}>
          <p className="fx-packet-head"><i aria-hidden="true">{cats[open].icon}</i><Text value={cats[open].title} /><em><L es={`Brote nº ${count}`} en={`Sprout no. ${count}`} /></em></p>
          <Text value={deck.question(open)} as="h2" />
          <Starters items={cats[open].starters} />
          <div className="fx-actions"><button type="button" className="es-btn" onClick={() => pick(open)}><L es="Regar otra vez" en="Water it again" /></button></div>
        </div>}
    </div>
  </div>;
}

/* 📅 Calendario de taco: a desk tear-off calendar on a metal stand. The cover sheet is a blank 1 de enero.
   Each of the six day tabs on the side is a topic: tap one and the top sheet tears off and flies away, and the
   next day's sheet shows the topic and the question in big type. Tap the same tab (or «Arrancar otra hoja») for
   another question on that topic; every tear turns the calendar one day. */
const CAL_DAYS: Bi[] = [
  { es: 'viernes', en: 'Friday' }, { es: 'sábado', en: 'Saturday' }, { es: 'domingo', en: 'Sunday' }, { es: 'lunes', en: 'Monday' },
  { es: 'martes', en: 'Tuesday' }, { es: 'miércoles', en: 'Wednesday' }, { es: 'jueves', en: 'Thursday' },
];
const calMonth = (day: number): Bi => (day <= 31 ? { es: 'Enero', en: 'January' } : { es: 'Febrero', en: 'February' });
const calDate = (day: number) => (day <= 31 ? day : day - 31);
function Calendario({ cats, deck }: P) {
  const [open, setOpen] = useState<number | null>(null);
  const [day, setDay] = useState(1);
  const [torn, setTorn] = useState<{ day: number; k: number } | null>(null);
  const pick = (c: number) => {
    if (open === c) deck.next(c); else { if (open !== null) deck.next(open); setOpen(c); }
    setTorn({ day, k: day });
    setDay((d) => (d >= 59 ? 1 : d + 1));
  };
  return <div className={`es-game fx-calendario${open !== null ? ' is-open' : ''}`}>
    <div className="fx-cal-stand">
      <div className="fx-cal-block" style={open !== null ? { '--ink': colour(open) } as CSSProperties : undefined}>
        <div className="fx-cal-rings" aria-hidden="true"><i /><i /></div>
        <div className="fx-cal-stack" aria-hidden="true"><i /><i /><i /></div>
        <div className="fx-cal-sheet" key={day} aria-live="polite">
          <p className="fx-cal-month"><Text value={calMonth(day)} /><span><Text value={CAL_DAYS[(day - 1) % 7]} /></span></p>
          {open === null
            ? <div className="fx-cal-cover"><b>{calDate(day)}</b><Hint icon="✏️" /></div>
            : <div className="fx-cal-body">
              <div className="fx-cal-head"><b>{calDate(day)}</b><p><i aria-hidden="true">{cats[open].icon}</i><Text value={cats[open].title} /></p></div>
              <Text value={deck.question(open)} as="h2" />
              <Starters items={cats[open].starters} />
              <div className="fx-actions"><button type="button" className="es-btn" onClick={() => pick(open)}><L es="Arrancar otra hoja" en="Tear off another page" /></button></div>
            </div>}
        </div>
        {torn && <div className="fx-cal-fly" key={`t${torn.k}`} aria-hidden="true"><p className="fx-cal-month" /><b>{calDate(torn.day)}</b></div>}
      </div>
    </div>
    <div className="fx-cal-tabs">
      {cats.map((cat, i) => <button key={i} type="button" className={`fx-cal-tab${open === i ? ' is-on' : ''}`} onClick={() => pick(i)}
        style={{ '--ink': colour(i) } as CSSProperties}><i aria-hidden="true">{cat.icon}</i><Text value={cat.title} as="b" /></button>)}
    </div>
  </div>;
}

const GAMES: Record<FormatoNuevo, (p: P) => React.ReactNode> = {
  metro: Metro, polaroid: Polaroid, puertas: Puertas, tragamonedas: Tragamonedas, chat: Chat, jenga: Jenga, linterna: Linterna,
  playlist: Playlist, bingo: Bingo, stories: Stories, rasca: Rasca, buzon: Buzon, noticias: Noticias, estrellas: Estrellas,
  swipe: Swipe, pinata: Pinata, memoria: Memoria, galleta: Galleta, chicles: Chicles, globos: Globos, ascensor: Ascensor, pasaporte: Pasaporte, gps: Gps, poste: Poste, capsula: Capsula, velas: Velas, dardos: Dardos, pecera: Pecera, huerto: Huerto, calendario: Calendario,
};

export function NuevoFormato({ formato, ...p }: P & { formato: FormatoNuevo }) {
  const Game = GAMES[formato];
  return <Game {...p} />;
}
