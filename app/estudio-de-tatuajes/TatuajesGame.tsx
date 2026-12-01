'use client';

// Tinta Brava · the lesson around the 3D tattoo studio: title screen with the
// level and the mode, the HUD (where you are, the clock of the Saturday,
// progress, map, sound), the appointment book that your answers write, the
// conversation card (situation, dialogue, three answers with their
// consequence, five questions for the student) and the listening card shared
// with the other 3D worlds. Both modes live in the same world: switching
// never leaves it. The scenes of each level are loaded when needed. Without
// WebGL the circles open from a list.
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { ANNOUNCEMENTS, PATIO, ROOMS, SCENES, SECTORS, STREET, sceneById } from './layout.mjs';
import { LEVELS, loadLevel } from './levels.mjs';
import type { LevelContent, Text } from './levels.d.mts';
import { CAST, LIBRO_IDS, STUDIO, STORY, dayPhase, studioClock } from './story.mjs';
import { FINAL, STORAGE_KEY, choose, closeScene, createState, doneFor, invitadoById, logFor, normaliseLevel, openScene, progress, resetLevel, restore, sceneView, serialise, setLevel, undo } from './engine.mjs';
import { ListeningBadge, ListeningCard, ModeSwitch, useListeningDone, useListeningMode } from '../escucha-3d/Escucha';
import { createAmbience, type Ambience } from './ambience';
import { setShoutMuted } from '../escucha-3d/shout';
import type { Pose } from './World3D';
import './tatuajes.css';
import MusicVolume, { useMusicVolume } from '../escucha-3d/MusicVolume';

const World3D = dynamic(() => import('./World3D'), { ssr: false, loading: () => <div className="tb-loading">Abriendo Tinta Brava…</div> });
const LETTERS = ['A', 'B', 'C'];
type State = ReturnType<typeof createState>;

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch { return false; }
}

function initialState(): State {
  if (typeof window === 'undefined') return createState();
  const params = new URLSearchParams(window.location.search);
  const asked = normaliseLevel(params.get('level') ?? params.get('nivel'));
  let raw: string | null = null;
  try { raw = window.localStorage.getItem(STORAGE_KEY); } catch { raw = null; }
  const state = restore(raw);
  return { ...(asked ? setLevel(state, asked) : state), scene: null };
}

// A0 texts carry English under the Spanish, and so do the A1 scene words;
// the other levels are Spanish only.
function Bi({ t, as: Tag = 'span', className }: { t: Text; as?: 'span' | 'p' | 'b'; className?: string }): ReactNode {
  if (typeof t === 'string') return <Tag className={className}>{t}</Tag>;
  return <Tag className={className}>{t.es}<small className="tb-en" lang="en">{t.en}</small></Tag>;
}
const plain = (t: Text) => typeof t === 'string' ? t : t.es;

// The map of the one floor: the street with the café, the studio's rooms and the courtyard.
const GROUND = { minX: -17, minZ: -25, w: 34, h: 54 };
function MiniMap({ pose, done, onOpen }: { pose: Pose | null; done: string[]; onOpen: (id: string) => void }) {
  const rect = (r: { x0: number; x1: number; z0: number; z1: number }, cls: string, key?: string | number) => <rect key={key} x={r.x0} y={r.z0} width={r.x1 - r.x0} height={r.z1 - r.z0} className={cls} />;
  return <svg className="tb-map" viewBox={`${GROUND.minX} ${GROUND.minZ} ${GROUND.w} ${GROUND.h}`} role="img" aria-label="Mapa del estudio">
    <rect x={GROUND.minX} y={GROUND.minZ} width={GROUND.w} height={GROUND.h} className="tb-map-bg" />
    {rect(STREET, 'tb-map-street')}
    {rect(PATIO, 'tb-map-patio')}
    {ROOMS.map((r, i) => rect(r, 'tb-map-room', i))}
    {SCENES.map(s => <circle key={s.id} cx={s.spot.x} cy={s.spot.z} r={1.4} className={done.includes(s.id) ? 'tb-map-done' : 'tb-map-spot'} onClick={() => onOpen(s.id)}><title>{s.sector}</title></circle>)}
    {pose && <g transform={`translate(${pose.x} ${pose.z}) rotate(${-pose.heading * 180 / Math.PI}) scale(0.8)`}><path d="M0 2.6 L1.8 -1.6 L0 -0.6 L-1.8 -1.6 Z" className="tb-map-me" /></g>}
  </svg>;
}

// The appointment book of the day, written by your answers.
function Book({ state, open, onToggle }: { state: State; open: boolean; onToggle: () => void }) {
  const lines = logFor(state);
  const a0 = state.level === 'A0';
  const last = lines.slice(-2);
  return <button type="button" className={open ? 'tb-notes is-open' : 'tb-notes'} onClick={onToggle} aria-expanded={open} aria-label={`El libro de reservas: ${lines.length} líneas`}>
    <span className="tb-notes-title">Libro de reservas · sábado</span>
    {lines.length === 0 && <em>La página está en blanco. Mónica lo leerá a las once de la noche.</em>}
    <ul>{(open ? lines : last).map(n => <li key={n.id}>{n.line.es}{a0 && <small lang="en">{n.line.en}</small>}</li>)}</ul>
    {!open && lines.length > 2 && <small className="tb-notes-more">y {lines.length - 2} más…</small>}
  </button>;
}

// How many people left with new ink, said as a sentence in the final card (never a counter on screen).
function inkedSentence(n: number, a0: boolean) {
  const es = n === 0 ? 'Hoy nadie ha salido con un tatuaje nuevo.' : n === 1 ? 'Hoy ha salido una persona con un tatuaje nuevo.' : `Hoy han salido ${n} personas con un tatuaje nuevo.`;
  const won = n < STUDIO.goal;
  const bet = won ? 'Yoli gana la apuesta: la cena la paga Mónica.' : 'Yoli pierde la apuesta y paga la cena.';
  const en = n === 1 ? 'Today one person left with a new tattoo.' : `Today ${n} people left with a new tattoo.`;
  return { es: `${es} ${bet}`, en: a0 ? `${en} ${won ? 'Yoli wins the bet: Mónica pays for dinner.' : 'Yoli loses the bet and pays for dinner.'}` : '' };
}

export default function TatuajesGame() {
  const [state, setState] = useState<State>(() => createState());
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [has3d, setHas3d] = useState(true);
  const [list, setList] = useState(false);
  const [map, setMap] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [near, setNear] = useState<{ kind: 'scene' | 'person'; id: string } | null>(null);
  const [personId, setPersonId] = useState<string | null>(null);
  const [pose, setPose] = useState<Pose | null>(null);
  const [vocab, setVocab] = useState(true);
  const [talkAt, setTalkAt] = useState(0);
  const [sound, setSound] = useState(true);
  const [musicVolume, setMusicVolume] = useMusicVolume();
  const [announce, setAnnounce] = useState<string | null>(null);
  const [content, setContent] = useState<Record<string, LevelContent>>({});
  const [failed, setFailed] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const ambience = useRef<Ambience | null>(null);
  // Comprensión auditiva: the circles open a listening (undefined = closed, null = the list).
  const [mode, setMode] = useListeningMode('tatuajes');
  const [listenAt, setListenAt] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    const t = window.setTimeout(() => { setState(initialState()); setHas3d(webglAvailable()); setReady(true); }, 0);
    return () => window.clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { window.localStorage.setItem(STORAGE_KEY, serialise(state)); } catch { /* private mode */ }
  }, [state, ready]);
  // The scenes of the chosen level, loaded once per level.
  const level = state.level;
  useEffect(() => {
    if (!ready || content[level]) return;
    let alive = true;
    loadLevel(level).then(c => { if (alive) setContent(all => ({ ...all, [level]: c })); }).catch(() => { if (alive) setFailed(true); });
    return () => { alive = false; };
  }, [ready, level, content]);

  const view = useMemo(() => sceneView(state, content[state.level]), [state, content]);
  const done = doneFor(state);
  const count = progress(state);
  const levelInfo = LEVELS.find(l => l.id === state.level)!;
  const [heard, markHeard] = useListeningDone('tatuajes', state.level);
  const sector = pose ? SECTORS.find(s => s.id === pose.sector) : null;
  const heardHere = mode === 'escucha' ? heard : done;
  // The Saturday moves on, from midday light to night, with every circle of the mode you are playing.
  const clock = studioClock(heardHere);
  const day = dayPhase(heardHere);

  // Ambient sound: per sector, ducked while a card or a listening is open.
  useEffect(() => { ambience.current = createAmbience(); return () => { ambience.current?.dispose(); ambience.current = null; }; }, []);
  useEffect(() => { ambience.current?.setKind(sector?.sound ?? null); }, [sector?.sound]);
  useEffect(() => { ambience.current?.setDay(day); }, [day]);
  useEffect(() => { ambience.current?.setMuted(!sound); setShoutMuted(!sound); }, [sound]);
  useEffect(() => { ambience.current?.setVolume(musicVolume); }, [musicVolume]);
  const [voice, setVoice] = useState(false);
  useEffect(() => { ambience.current?.duck(voice ? 0.05 : state.scene || listenAt !== undefined ? 0.3 : 1); }, [state.scene, listenAt, voice]);
  const onAudio = useCallback((playing: boolean) => setVoice(playing), []);
  // Mónica calls out from the back: a new line about every 60 seconds.
  useEffect(() => {
    if (!entered) return;
    let i = Math.floor(Math.random() * ANNOUNCEMENTS.length);
    let hide = 0;
    const timer = window.setInterval(() => {
      if (state.scene || listenAt !== undefined) return;
      i = (i + 1) % ANNOUNCEMENTS.length;
      ambience.current?.chime();
      setAnnounce(ANNOUNCEMENTS[i]);
      window.clearTimeout(hide);
      hide = window.setTimeout(() => setAnnounce(null), 7000);
    }, 60000);
    return () => { window.clearInterval(timer); window.clearTimeout(hide); };
  }, [entered, state.scene, listenAt]);

  const enter = () => { setEntered(true); ambience.current?.start(); };
  const open = useCallback((id: string) => {
    setList(false); setMap(false); setLogOpen(false);
    if (mode === 'escucha') { setListenAt(id); return; }
    setTalkAt(0);
    setState(s => openScene(s, id));
  }, [mode]);
  const close = useCallback(() => setState(s => closeScene(s)), []);
  const meet = useCallback((id: string | null) => setPersonId(id), []);
  const switchMode = (next: typeof mode) => { setMode(next); setListenAt(undefined); if (state.scene) close(); };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (state.scene) { close(); return; }
      if (personId) { setPersonId(null); return; }
      if (list) setList(false);
      if (map) setMap(false);
      if (logOpen) setLogOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.scene, list, map, close, personId, logOpen]);

  useEffect(() => { cardRef.current?.focus({ preventScroll: true }); }, [view?.id, view?.pick]);

  const onCardKey = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (!view || view.ended) return;
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') return;
    const index = /^[1-3]$/.test(event.key) ? Number(event.key) - 1 : LETTERS.indexOf(event.key.toUpperCase());
    if (index >= 0) { event.preventDefault(); event.stopPropagation(); setState(s => choose(s, index)); }
  };

  const nearScene = near?.kind === 'scene' ? sceneById(near.id) : null;
  const nearWho = nearScene ? CAST[nearScene.cast[0]] : null;
  const busy = Boolean(state.scene) || listenAt !== undefined || Boolean(personId);
  const nearGuest = near?.kind === 'person' ? invitadoById(near.id) : null;
  const guest = personId ? invitadoById(personId) : null;
  const band = ['A0', 'A1', 'A2'].includes(state.level) ? 'basic' : ['B1', 'B2'].includes(state.level) ? 'mid' : 'high';
  const logAll = logFor(state);
  const a0 = state.level === 'A0';
  const sentence = view?.back != null ? inkedSentence(view.back, a0) : null;

  return <main className="tb" data-level={state.level} data-mode={mode}>
    {ready && has3d && <World3D level={state.level} sceneId={state.scene?.id ?? (listenAt && sceneById(listenAt) ? listenAt : null)} mood={view?.mood ?? null}
      done={heardHere} paused={!entered || list || map || listenAt !== undefined} intro={!entered}
      onSpot={open} onNear={setNear} onPose={setPose} onFail={() => setHas3d(false)}
      personId={personId} onPerson={meet} day={day} />}
    {ready && !has3d && <div className="tb-flat" aria-hidden="true" />}

    {/* ------------------------------------------------ title */}
    {!entered && <section className="tb-title" aria-labelledby="tb-title-h">
      <div className="tb-title-card">
        <p className="tb-kicker">{STUDIO.address} · un sábado</p>
        <h1 id="tb-title-h">Tinta Brava: el estudio de tatuajes</h1>
        <p className="tb-tagline">Hoy trabajas en la recepción de Tinta Brava, un estudio de tatuajes abierto desde 1991 en una gran ciudad. De las once de la mañana a las once de la noche entra gente con una historia en la piel o con ganas de escribirla. Yoli ha apostado una cena a que hoy no salen ni diez personas con un tatuaje nuevo.</p>
        <p className="tb-lede">Un estudio entero: la acera con el Café Brújula enfrente, la sala de espera con la pared del flash, el mostrador, la sala del láser, cuatro puestos de tatuar, la cabina privada, la trastienda, el despacho de Mónica con La Vieja en su vitrina y el patio del limonero. Dieciocho círculos blancos con alguien que viene a decidir algo (una abuela que cumple ochenta, un marinero con nueve puertos en el brazo, un kanji que dice «pollo frito», una cirujana que se marea con las agujas) y diecisiete personas más. Cada respuesta escribe una línea del libro de reservas.</p>
        <p className="tb-label">Elige el nivel</p>
        <div className="tb-levels" role="radiogroup" aria-label="Nivel">
          {LEVELS.map(l => <button key={l.id} type="button" role="radio" aria-checked={state.level === l.id} className={state.level === l.id ? 'is-on' : undefined} onClick={() => setState(s => setLevel(s, l.id))}>
            <b>{l.label}</b><small>{l.hint}</small>
          </button>)}
        </div>
        <ModeSwitch mode={mode} onChange={setMode} />
        <p className="tb-note">{mode === 'escucha'
          ? 'Comprensión auditiva: en cada círculo escuchas lo que pasa en el estudio (el mostrador, los puestos, la cabina, el patio), con voces de distintos países. Escuchar, elegir, responder, completar y leer.'
          : 'Conversación: en cada círculo lees la situación, eliges qué decir, ves la consecuencia y después respondes cinco preguntas sobre tu vida.'}</p>
        <button type="button" className="tb-enter" onClick={enter}>Abrir el estudio</button>
        <p className="tb-help">Camina con las flechas o WASD. Espacio para saltar, Shift para correr, N para el nitro. Arrastra para mirar. Párate en un círculo blanco o pulsa E. Con E también hablas con cualquier persona.</p>
      </div>
    </section>}

    {/* ------------------------------------------------ HUD */}
    {entered && <header className="tb-hud">
      <div className="tb-where"><span>Tinta Brava</span><b>{sector?.name ?? 'La acera'}</b></div>
      <div className="tb-night"><span className="tb-clock" aria-label={`Hora: ${clock}`}>{clock}</span></div>
      <div className="tb-hud-right">
        <span className="tb-progress">{mode === 'escucha' ? `${heard.length} de ${count.total} escuchas` : `${count.done} de ${count.total} escenas`} · {levelInfo.label}</span>
        <ModeSwitch mode={mode} onChange={switchMode} className="tb-mode" />
        <button type="button" onClick={() => setMap(m => !m)} aria-pressed={map}>Mapa</button>
        <button type="button" onClick={() => mode === 'escucha' ? setListenAt(null) : setList(true)}>{mode === 'escucha' ? 'Escuchas' : 'Escenas'}</button>
        <MusicVolume sound={sound} onSound={setSound} volume={musicVolume} onVolume={setMusicVolume} />
        <button type="button" onClick={() => setEntered(false)}>Nivel</button>
      </div>
    </header>}
    {entered && mode !== 'escucha' && !busy && !list && !map && <Book state={state} open={logOpen} onToggle={() => setLogOpen(o => !o)} />}
    {entered && !busy && !list && <aside className={map ? 'tb-mapbox is-big' : 'tb-mapbox'} onClick={() => !map && setMap(true)}>
      <MiniMap pose={pose} done={heardHere} onOpen={(id) => map && open(id)} />
      {map && <p>Toca un círculo para abrir su escena. <button type="button" className="tb-secondary" onClick={(e) => { e.stopPropagation(); setMap(false); }}>Cerrar mapa</button></p>}
    </aside>}

    {announce && <p className="tb-announce" role="status"><span aria-hidden="true">📢</span><span>{announce}</span></p>}

    {entered && mode === 'escucha' && listenAt === undefined && !state.scene && <ListeningBadge game="tatuajes" done={heard} onList={() => setListenAt(null)} />}
    {listenAt !== undefined && <ListeningCard game="tatuajes" level={state.level} spot={listenAt} done={heard} onDone={markHeard} onClose={() => setListenAt(undefined)} onAudio={onAudio} />}
    {entered && !busy && !list && !map && near && <div className="tb-prompt" role="status">
      {nearScene ? <button type="button" onClick={() => open(nearScene.id)}><kbd>E</kbd>{mode === 'escucha' ? `Escuchar · ${nearScene.sector}` : `Hablar con ${nearWho?.name ?? ''}`}</button>
        : nearGuest ? <button type="button" onClick={() => setPersonId(near.id)}><kbd>E</kbd>{`Hablar con ${nearGuest.name}`}</button> : null}
    </div>}
    {entered && mode !== 'escucha' && !busy && !near && !list && !map && done.length === 0 && <p className="tb-hint">Los círculos blancos son las escenas. Entra por la puerta de cristal: en la recepción te espera una señora que cumple ochenta años.</p>}

    {/* ------------------------------------------------ anyone in the studio */}
    {guest && <section className="tb-panel tb-person" aria-labelledby="tb-person-h">
      <p className="tb-kicker">{guest.who.es}{a0 && <small lang="en"> · {guest.who.en}</small>}</p>
      <h2 id="tb-person-h">{guest.name}</h2>
      {band === 'basic' ? <>
        <p className="tb-person-say">«{guest.basic.es}»</p>
        {a0 && <p className="tb-person-en" lang="en">{guest.basic.en}</p>}
        <p className="tb-person-ask"><b>{guest.name}:</b> {guest.basicAsk.es}</p>
        {a0 && <p className="tb-person-en" lang="en">{guest.basicAsk.en}</p>}
      </> : <>
        <p className="tb-person-say">«{band === 'mid' ? guest.mid : guest.high}»</p>
        <p className="tb-person-ask"><b>{guest.name}:</b> {band === 'mid' ? guest.midAsk : guest.highAsk}</p>
      </>}
      <p className="tb-person-tip">Respóndele en voz alta.</p>
      <button type="button" className="tb-secondary" onClick={() => setPersonId(null)}>Seguir caminando <kbd>Esc</kbd></button>
    </section>}

    {/* ------------------------------------------------ scene list (teacher navigation) */}
    {(list || (ready && !has3d && entered && !state.scene && listenAt === undefined)) && <section className="tb-panel tb-list" aria-labelledby="tb-list-h">
      <h2 id="tb-list-h">Escenas · {levelInfo.label}</h2>
      <ol>{STORY.map(s => <li key={s.id}>
        <button type="button" className={heardHere.includes(s.id) ? 'is-done' : undefined} onClick={() => open(s.id)}>
          <span>{s.sector}</span><small>{CAST[s.cast[0]].full}</small>{heardHere.includes(s.id) && <i aria-label="hecha">✓</i>}
        </button>
      </li>)}</ol>
      <div className="tb-row">
        {has3d && <button type="button" className="tb-secondary" onClick={() => setList(false)}>Volver al estudio</button>}
        <button type="button" className="tb-secondary" onClick={() => setState(s => resetLevel(s))}>Empezar el nivel de nuevo</button>
      </div>
    </section>}

    {/* ------------------------------------------------ loading the level */}
    {state.scene && !view && <section className="tb-panel" role="status"><p>{failed ? 'No se pudo cargar este nivel. Revisa la conexión y vuelve a intentarlo.' : 'Cargando la escena…'}</p>
      <button type="button" className="tb-secondary" onClick={close}>Volver al estudio</button></section>}

    {/* ------------------------------------------------ conversation card */}
    {view && <section className="tb-card" aria-labelledby="tb-card-h" data-scene={view.id} data-ended={view.ended ? 'true' : 'false'} onKeyDown={onCardKey}>
      <header className="tb-card-head">
        <p><span>{view.sector}</span><em>{view.name} · {view.role}</em></p>
        <button type="button" className="tb-close" onClick={close} aria-label="Volver al estudio">×</button>
      </header>
      <div className="tb-card-body" ref={cardRef} tabIndex={-1} aria-live="polite">
        <h2 id="tb-card-h"><Bi t={view.title} /></h2>
        <Bi t={view.line} as="p" className="tb-line" />
        <ul className="tb-dialogue">{view.dialogue.map((d, i) => <li key={i}><b>{d.who}</b><Bi t={d.line} /></li>)}</ul>
        <Bi t={view.ask} as="p" className="tb-ask" />
        {!view.chosen ? <>
          <p className="tb-say">Elige una respuesta y dila en voz alta.</p>
          <ol className="tb-options">{view.options.map((o, i) => <li key={i}><button type="button" onClick={() => setState(s => choose(s, i))}><kbd>{LETTERS[i]}</kbd><Bi t={o.say} /></button></li>)}</ol>
        </> : <div className="tb-said">
          <p className="tb-chosen"><span>Tú</span><Bi t={view.chosen.say} /></p>
          <Bi t={view.chosen.reply} as="p" className="tb-reply" />
          <Bi t={view.chosen.end} as="p" className="tb-end" />
          {view.note && <p className="tb-wrote"><span>Escribes en el libro de reservas</span>{view.note.es}{a0 && <small lang="en">{view.note.en}</small>}</p>}
        </div>}
        {view.log && <section className="tb-toast" aria-labelledby="tb-log-h">
          <h3 id="tb-log-h">El libro de reservas</h3>
          {view.log.length === 0 ? <p>El libro está en blanco: Mónica lo cierra sin leer nada. Juega los otros círculos y vuelve; el libro se escribe con lo que haces hoy.</p>
            : <ol>{view.log.map((n, i) => <li key={i}>{n.es}{a0 && <small lang="en">{n.en}</small>}</li>)}</ol>}
          {sentence && <p className="tb-returned">{sentence.es}{a0 && <small lang="en" className="tb-en">{sentence.en}</small>}</p>}
          <p className="tb-toast-end">Las once de la noche. Se baja la persiana.</p>
          <p className="tb-toast-tip">Léelo en voz alta, despacio, con la voz de Mónica. {logAll.length < LIBRO_IDS.length && `Faltan ${LIBRO_IDS.length - logAll.length} líneas.`}</p>
        </section>}
        {view.ended && <section className="tb-talk" aria-labelledby="tb-talk-h">
          <h3 id="tb-talk-h">Ahora, conversación</h3>
          <ol>{view.talk.map((q, i) => <li key={i} className={i === talkAt ? 'is-now' : undefined}><button type="button" onClick={() => setTalkAt(i)}><Bi t={q} /></button></li>)}</ol>
          <div className="tb-row">
            <button type="button" className="tb-secondary" disabled={talkAt === 0} onClick={() => setTalkAt(t => Math.max(0, t - 1))}>← Anterior</button>
            <button type="button" className="tb-secondary" disabled={talkAt === view.talk.length - 1} onClick={() => setTalkAt(t => Math.min(view.talk.length - 1, t + 1))}>Siguiente pregunta →</button>
          </div>
        </section>}
        {vocab && <details className="tb-words" open={view.ended}>
          <summary>Palabras de la escena</summary>
          <ul>{view.words.map(w => <li key={plain(w)}><Bi t={w} /></li>)}</ul>
        </details>}
      </div>
      <footer className="tb-card-foot">
        {view.chosen && <button type="button" className="tb-secondary" onClick={() => setState(s => undo(s))}>← Otra respuesta</button>}
        <button type="button" className={view.ended ? 'tb-primary' : 'tb-secondary'} onClick={close}>{view.ended ? (view.id === FINAL ? 'Bajar la persiana' : 'Seguir en la recepción') : 'Volver al estudio'} <kbd>Esc</kbd></button>
        <label className="tb-toggle"><input type="checkbox" checked={vocab} onChange={e => setVocab(e.target.checked)} /> Vocabulario</label>
      </footer>
    </section>}
  </main>;
}
