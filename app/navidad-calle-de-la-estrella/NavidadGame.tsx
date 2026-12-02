'use client';

// Nochebuena en la Calle de la Estrella · the lesson around the 3D street:
// title screen with the level and the mode, the HUD (where you are, the clock
// of the night until midnight, progress, map, sound), the garland of the
// street that your answers light bulb by bulb, the conversation card
// (situation, dialogue, three answers with their consequence, five questions
// for the student) and the listening card shared with the other 3D worlds.
// Both modes live in the same world: switching never leaves it. The scenes of
// each level are loaded when needed. Without WebGL the circles open from a list.
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { ANNOUNCEMENTS, ATRIO, BOUNDS, EAST_WALK, FONDO, HOUSES, PLAZA, ROAD, SCENES, SECTORS, STAR, TABLE, WEST_WALK, sceneById } from './layout.mjs';
import { LEVELS, loadLevel } from './levels.mjs';
import type { LevelContent, Text } from './levels.d.mts';
import { CAST, LUCES_IDS, NIGHT, STORY, WISHES, nightClock, nightPhase, sceneTime } from './story.mjs';
import { FINAL, STORAGE_KEY, choose, closeScene, createState, doneFor, invitadoById, logFor, normaliseLevel, openScene, progress, resetLevel, restore, sceneView, serialise, setLevel, undo } from './engine.mjs';
import { ListeningBadge, ListeningCard, ModeSwitch, useListeningDone, useListeningMode } from '../escucha-3d/Escucha';
import { createAmbience, type Ambience } from './ambience';
import { setShoutMuted } from '../escucha-3d/shout';
import type { Pose } from './World3D';
import './navidad.css';
import MusicVolume, { useMusicVolume } from '../escucha-3d/MusicVolume';

const World3D = dynamic(() => import('./World3D'), { ssr: false, loading: () => <div className="nb-loading">Llegando a la Calle de la Estrella…</div> });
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
  return <Tag className={className}>{t.es}<small className="nb-en" lang="en">{t.en}</small></Tag>;
}
const plain = (t: Text) => typeof t === 'string' ? t : t.es;

// The map of the street: snow on the even side, summer on the odd side, the
// sixteen houses with their numbers, the long table on the white line, the
// choir's porch, the plaza with the Star, the circles and you.
const STAR_PATH = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 ? 1.3 : 3.2, a = Math.PI * i / 5;
  return `${i ? 'L' : 'M'}${(STAR.x + Math.sin(a) * r).toFixed(2)} ${(STAR.z - Math.cos(a) * r).toFixed(2)}`;
}).join(' ') + ' Z';
function MiniMap({ pose, done, onOpen }: { pose: Pose | null; done: string[]; onOpen: (id: string) => void }) {
  const b = BOUNDS;
  const rect = (r: { x0: number; x1: number; z0: number; z1: number }, cls: string, key?: string | number) => <rect key={key} x={r.x0} y={r.z0} width={r.x1 - r.x0} height={r.z1 - r.z0} className={cls} />;
  return <svg className="nb-map" viewBox={`${b.minX - 1} ${b.minZ - 1} ${b.maxX - b.minX + 2} ${b.maxZ - b.minZ + 2}`} role="img" aria-label="Mapa de la Calle de la Estrella">
    <rect x={b.minX - 1} y={b.minZ - 1} width={(b.maxX - b.minX + 2) / 2} height={b.maxZ - b.minZ + 2} className="nb-map-snow" />
    <rect x={0} y={b.minZ - 1} width={(b.maxX - b.minX + 2) / 2} height={b.maxZ - b.minZ + 2} className="nb-map-summer" />
    {rect(WEST_WALK, 'nb-map-walk')}
    {rect(EAST_WALK, 'nb-map-walk')}
    {rect(ROAD, 'nb-map-road')}
    <line x1={0} y1={ROAD.z0} x2={0} y2={ROAD.z1} className="nb-map-line" />
    {rect(PLAZA, 'nb-map-plaza')}
    {rect(ATRIO, 'nb-map-atrio')}
    {rect(FONDO, 'nb-map-fondo')}
    {HOUSES.map(h => <g key={h.n}>{rect(h, 'nb-map-house')}<text x={(h.x0 + h.x1) / 2} y={(h.z0 + h.z1) / 2 + 1.4} className="nb-map-num">{h.n}</text></g>)}
    {rect(TABLE, 'nb-map-table')}
    <path d={STAR_PATH} className={done.includes(FINAL) ? 'nb-map-star is-lit' : 'nb-map-star'} />
    {SCENES.map(s => <circle key={s.id} cx={s.spot.x} cy={s.spot.z} r={2.4} className={done.includes(s.id) ? 'nb-map-done' : 'nb-map-spot'} onClick={() => onOpen(s.id)}><title>{s.sector}</title></circle>)}
    {pose && <g transform={`translate(${pose.x} ${pose.z}) rotate(${-pose.heading * 180 / Math.PI}) scale(1.4)`}><path d="M0 2.6 L1.8 -1.6 L0 -0.6 L-1.8 -1.6 Z" className="nb-map-me" /></g>}
  </svg>;
}

// The garland of the street: one bulb for every circle, lit by your answers.
function Garland({ state, open, onToggle }: { state: State; open: boolean; onToggle: () => void }) {
  const lines = logFor(state);
  const lit = new Set(lines.map(n => n.id));
  const a0 = state.level === 'A0';
  const last = lines.slice(-2);
  return <button type="button" className={open ? 'nb-notes is-open' : 'nb-notes'} onClick={onToggle} aria-expanded={open} aria-label={`La guirnalda de la calle: ${lines.length} de ${LUCES_IDS.length} bombillas encendidas`}>
    <span className="nb-notes-title">La guirnalda de la calle</span>
    <span className="nb-bulbs" aria-hidden="true">{LUCES_IDS.map(id => <i key={id} className={lit.has(id) ? 'is-lit' : undefined} />)}</span>
    {lines.length === 0 && <em>Todas las bombillas están apagadas. Cada vecino al que ayudas enciende una.</em>}
    <ul>{(open ? lines : last).map(n => <li key={n.id}>{n.line.es}{a0 && <small lang="en">{n.line.en}</small>}</li>)}</ul>
    {!open && lines.length > 2 && <small className="nb-notes-more">y {lines.length - 2} más…</small>}
  </button>;
}

export default function NavidadGame() {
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
  const [mode, setMode] = useListeningMode('navidad');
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
  const [heard, markHeard] = useListeningDone('navidad', state.level);
  const sector = pose ? SECTORS.find(s => s.id === pose.sector) : null;
  const heardHere = mode === 'escucha' ? heard : done;
  // The night moves on towards midnight with every circle of the mode you are playing.
  // While a circle is open the clock shows that circle's own time, so the HUD agrees with its text.
  const openId = mode === 'escucha' ? null : state.scene?.id;
  const clock = (openId && sceneTime(openId)) || nightClock(heardHere);
  const sky = nightPhase(heardHere);

  // Ambient sound: per sector, ducked while a card or a listening is open.
  useEffect(() => { ambience.current = createAmbience(); return () => { ambience.current?.dispose(); ambience.current = null; }; }, []);
  useEffect(() => { ambience.current?.setKind(sector?.sound ?? null); }, [sector?.sound]);
  useEffect(() => { ambience.current?.setSky(sky); }, [sky]);
  useEffect(() => { ambience.current?.setMuted(!sound); setShoutMuted(!sound); }, [sound]);
  useEffect(() => { ambience.current?.setVolume(musicVolume); }, [musicVolume]);
  const [voice, setVoice] = useState(false);
  useEffect(() => { ambience.current?.duck(voice ? 0.05 : state.scene || listenAt !== undefined ? 0.3 : 1); }, [state.scene, listenAt, voice]);
  const onAudio = useCallback((playing: boolean) => setVoice(playing), []);
  const onBoom = useCallback((k: number) => ambience.current?.boom(k), []);
  // The street's loudspeaker and Doña Pura's megaphone: a new message about every 60 seconds.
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

  return <main className="nb" data-level={state.level} data-mode={mode} data-busy={busy || undefined}>
    {ready && has3d && <World3D level={state.level} sceneId={state.scene?.id ?? (listenAt && sceneById(listenAt) ? listenAt : null)} mood={view?.mood ?? null}
      done={heardHere} paused={!entered || list || map || listenAt !== undefined} intro={!entered}
      onSpot={open} onNear={setNear} onPose={setPose} onFail={() => setHas3d(false)} onBoom={onBoom}
      personId={personId} onPerson={meet} sky={sky} />}
    {ready && !has3d && <div className="nb-flat" aria-hidden="true" />}

    {/* ------------------------------------------------ title */}
    {!entered && <section className="nb-title" aria-labelledby="nb-title-h">
      <div className="nb-title-card">
        <p className="nb-kicker">{NIGHT.date} · de las seis de la tarde a medianoche</p>
        <h1 id="nb-title-h">Nochebuena en la Calle de la Estrella</h1>
        <p className="nb-tagline">En la Calle de la Estrella pasa algo que nadie sabe explicar: cada Nochebuena, en la acera de los números pares nieva, y en la de los impares es una noche de verano. Dieciséis casas, y cada una celebra como en un país distinto. Son las seis de la tarde, Doña Pura tiene una lista de dieciocho tareas y la Estrella de la plaza, que cuelga ahí desde {NIGHT.starYear}, solo se enciende a medianoche si nadie en la calle pasa la noche solo ni peleado. El año pasado no se encendió.</p>
        <p className="nb-lede">Una calle entera: la acera del invierno con muñecos de nieve y pinos, la acera del verano con palmeras, piscina y luciérnagas, la raya blanca del medio, la mesa larga encima de la raya, el atrio del coro y la plaza de la Estrella. Dieciocho círculos blancos con un vecino que necesita ayuda (una posada que no encuentra posada, sesenta hallacas por videollamada, un pan de pascua quemado, dos hermanos que no se hablan desde marzo, un viudo que cena solo) y diecisiete vecinos más. Cada vecino al que ayudas enciende una bombilla de la guirnalda; a medianoche, brindis, fuegos artificiales y la Estrella.</p>
        <p className="nb-label">Elige el nivel</p>
        <div className="nb-levels" role="radiogroup" aria-label="Nivel">
          {LEVELS.map(l => <button key={l.id} type="button" role="radio" aria-checked={state.level === l.id} className={state.level === l.id ? 'is-on' : undefined} onClick={() => setState(s => setLevel(s, l.id))}>
            <b>{l.label}</b><small>{l.hint}</small>
          </button>)}
        </div>
        <ModeSwitch mode={mode} onChange={setMode} />
        <p className="nb-note">{mode === 'escucha'
          ? 'Comprensión auditiva: en cada círculo escuchas lo que pasa en la calle (las cocinas, el coro, los mensajes de voz, la mesa larga), con voces de muchos países. Escuchar, elegir, responder, completar y leer.'
          : 'Conversación: en cada círculo lees la situación, eliges qué decir, ves la consecuencia y después respondes cinco preguntas sobre tu vida.'}</p>
        <button type="button" className="nb-enter" onClick={enter}>Entrar en la calle</button>
        <p className="nb-help">Camina con las flechas o WASD. Espacio para saltar, Shift para correr, N para el nitro. Arrastra para mirar. Párate en un círculo blanco o pulsa E. Con E también hablas con cualquier vecino de la calle.</p>
      </div>
    </section>}

    {/* ------------------------------------------------ HUD */}
    {entered && <header className="nb-hud">
      <div className="nb-where"><span>Calle de la Estrella</span><b>{sector?.name ?? 'La calle'}</b></div>
      <div className="nb-night"><span className="nb-clock" aria-label={`Hora: ${clock}. La Estrella se enciende a medianoche.`}>{clock}</span><small className="nb-midnight">{sky >= 2 ? '¡Feliz Navidad!' : 'Medianoche 00:00'}</small></div>
      <div className="nb-hud-right">
        <span className="nb-progress">{mode === 'escucha' ? `${heard.length} de ${count.total} escuchas` : `${count.done} de ${count.total} escenas`} · {levelInfo.label}</span>
        <ModeSwitch mode={mode} onChange={switchMode} className="nb-mode" />
        <button type="button" onClick={() => setMap(m => !m)} aria-pressed={map}>Mapa</button>
        <button type="button" onClick={() => mode === 'escucha' ? setListenAt(null) : setList(true)}>{mode === 'escucha' ? 'Escuchas' : 'Escenas'}</button>
        <MusicVolume sound={sound} onSound={setSound} volume={musicVolume} onVolume={setMusicVolume} />
        <button type="button" onClick={() => setEntered(false)}>Nivel</button>
      </div>
    </header>}
    {entered && mode !== 'escucha' && !busy && !list && !map && <Garland state={state} open={logOpen} onToggle={() => setLogOpen(o => !o)} />}
    {entered && !busy && !list && <aside className={map ? 'nb-mapbox is-big' : 'nb-mapbox'} onClick={() => !map && setMap(true)}>
      <MiniMap pose={pose} done={heardHere} onOpen={(id) => map && open(id)} />
      {map && <p>Toca un círculo para abrir su escena. <button type="button" className="nb-secondary" onClick={(e) => { e.stopPropagation(); setMap(false); }}>Cerrar mapa</button></p>}
    </aside>}

    {announce && <p className="nb-announce" role="status"><span aria-hidden="true">📢</span><span>{announce}</span></p>}

    {entered && mode === 'escucha' && listenAt === undefined && !state.scene && <ListeningBadge game="navidad" done={heard} onList={() => setListenAt(null)} />}
    {listenAt !== undefined && <ListeningCard game="navidad" level={state.level} spot={listenAt} done={heard} onDone={markHeard} onClose={() => setListenAt(undefined)} onAudio={onAudio} />}
    {entered && !busy && !list && !map && near && <div className="nb-prompt" role="status">
      {nearScene ? <button type="button" onClick={() => open(nearScene.id)}><kbd>E</kbd>{mode === 'escucha' ? `Escuchar · ${nearScene.sector}` : `Hablar con ${nearWho?.name ?? ''}`}</button>
        : nearGuest ? <button type="button" onClick={() => setPersonId(near.id)}><kbd>E</kbd>{`Hablar con ${nearGuest.name}`}</button> : null}
    </div>}
    {entered && mode !== 'escucha' && !busy && !near && !list && !map && done.length === 0 && <p className="nb-hint">Los círculos blancos son las escenas. Empieza en la plaza, al fondo de la calle: Doña Pura te espera bajo la Estrella con su lista.</p>}

    {/* ------------------------------------------------ any neighbour on the street */}
    {guest && <section className="nb-panel nb-person" aria-labelledby="nb-person-h">
      <p className="nb-kicker">{guest.who.es}{a0 && <small lang="en"> · {guest.who.en}</small>}</p>
      <h2 id="nb-person-h">{guest.name}</h2>
      {band === 'basic' ? <>
        <p className="nb-person-say">«{guest.basic.es}»</p>
        {a0 && <p className="nb-person-en" lang="en">{guest.basic.en}</p>}
        <p className="nb-person-ask"><b>{guest.name}:</b> {guest.basicAsk.es}</p>
        {a0 && <p className="nb-person-en" lang="en">{guest.basicAsk.en}</p>}
      </> : <>
        <p className="nb-person-say">«{band === 'mid' ? guest.mid : guest.high}»</p>
        <p className="nb-person-ask"><b>{guest.name}:</b> {band === 'mid' ? guest.midAsk : guest.highAsk}</p>
      </>}
      <p className="nb-person-tip">Respóndele en voz alta.</p>
      <button type="button" className="nb-secondary" onClick={() => setPersonId(null)}>Seguir caminando <kbd>Esc</kbd></button>
    </section>}

    {/* ------------------------------------------------ scene list (teacher navigation) */}
    {(list || (ready && !has3d && entered && !state.scene && listenAt === undefined)) && <section className="nb-panel nb-list" aria-labelledby="nb-list-h">
      <h2 id="nb-list-h">Escenas · {levelInfo.label}</h2>
      <ol>{STORY.map(s => <li key={s.id}>
        <button type="button" className={heardHere.includes(s.id) ? 'is-done' : undefined} onClick={() => open(s.id)}>
          <span>{s.sector}</span><small>{CAST[s.cast[0]].full}</small>{heardHere.includes(s.id) && <i aria-label="hecha">✓</i>}
        </button>
      </li>)}</ol>
      <div className="nb-row">
        {has3d && <button type="button" className="nb-secondary" onClick={() => setList(false)}>Volver a la calle</button>}
        <button type="button" className="nb-secondary" onClick={() => setState(s => resetLevel(s))}>Empezar el nivel de nuevo</button>
      </div>
    </section>}

    {/* ------------------------------------------------ loading the level */}
    {state.scene && !view && <section className="nb-panel" role="status"><p>{failed ? 'No se pudo cargar este nivel. Revisa la conexión y vuelve a intentarlo.' : 'Cargando la escena…'}</p>
      <button type="button" className="nb-secondary" onClick={close}>Volver a la calle</button></section>}

    {/* ------------------------------------------------ conversation card */}
    {view && <section className="nb-card" aria-labelledby="nb-card-h" data-scene={view.id} data-ended={view.ended ? 'true' : 'false'} onKeyDown={onCardKey}>
      <header className="nb-card-head">
        <p><span>{view.sector}</span><em>{view.name} · {view.role}</em></p>
        <button type="button" className="nb-close" onClick={close} aria-label="Volver a la calle">×</button>
      </header>
      <div className="nb-card-body" ref={cardRef} tabIndex={-1} aria-live="polite">
        <h2 id="nb-card-h"><Bi t={view.title} /></h2>
        <Bi t={view.line} as="p" className="nb-line" />
        <ul className="nb-dialogue">{view.dialogue.map((d, i) => <li key={i}><b>{d.who}</b><Bi t={d.line} /></li>)}</ul>
        <Bi t={view.ask} as="p" className="nb-ask" />
        {!view.chosen ? <>
          <p className="nb-say">Elige una respuesta y dila en voz alta.</p>
          <ol className="nb-options">{view.options.map((o, i) => <li key={i}><button type="button" onClick={() => setState(s => choose(s, i))}><kbd>{LETTERS[i]}</kbd><Bi t={o.say} /></button></li>)}</ol>
        </> : <div className="nb-said">
          <p className="nb-chosen"><span>Tú</span><Bi t={view.chosen.say} /></p>
          <Bi t={view.chosen.reply} as="p" className="nb-reply" />
          <Bi t={view.chosen.end} as="p" className="nb-end" />
          {view.note && <p className="nb-wrote"><span>Se enciende una bombilla de la guirnalda</span>{view.note.es}{a0 && <small lang="en">{view.note.en}</small>}</p>}
        </div>}
        {view.log && <section className="nb-toast" aria-labelledby="nb-log-h">
          <h3 id="nb-log-h">Medianoche · la guirnalda de la calle</h3>
          <p className="nb-toast-wish"><b>{WISHES[0]}</b> · <b>{WISHES[1]}</b></p>
          {view.log.length === 0 ? <p>La guirnalda está apagada: Doña Pura no tiene nada que leer bajo la Estrella. Ayuda a los vecinos en los otros círculos y vuelve; cada respuesta enciende una bombilla.</p>
            : <ol>{view.log.map((n, i) => <li key={i}>{n.es}{a0 && <small lang="en">{n.en}</small>}</li>)}</ol>}
          <p className="nb-toast-end">Calle de la Estrella · 25 de diciembre, 00:00. Brindis bajo la Estrella; dentro de una semana, otra noche y otro año.</p>
          <p className="nb-toast-tip">Léela en voz alta, despacio, como si brindaras con toda la calle. {logAll.length < LUCES_IDS.length && `Faltan ${LUCES_IDS.length - logAll.length} bombillas.`}</p>
        </section>}
        {view.ended && <section className="nb-talk" aria-labelledby="nb-talk-h">
          <h3 id="nb-talk-h">Ahora, conversación</h3>
          <ol>{view.talk.map((q, i) => <li key={i} className={i === talkAt ? 'is-now' : undefined}><button type="button" onClick={() => setTalkAt(i)}><Bi t={q} /></button></li>)}</ol>
          <div className="nb-row">
            <button type="button" className="nb-secondary" disabled={talkAt === 0} onClick={() => setTalkAt(t => Math.max(0, t - 1))}>← Anterior</button>
            <button type="button" className="nb-secondary" disabled={talkAt === view.talk.length - 1} onClick={() => setTalkAt(t => Math.min(view.talk.length - 1, t + 1))}>Siguiente pregunta →</button>
          </div>
        </section>}
        {vocab && <details className="nb-words" open={view.ended}>
          <summary>Palabras de la escena</summary>
          <ul>{view.words.map(w => <li key={plain(w)}><Bi t={w} /></li>)}</ul>
        </details>}
      </div>
      <footer className="nb-card-foot">
        {view.chosen && <button type="button" className="nb-secondary" onClick={() => setState(s => undo(s))}>← Otra respuesta</button>}
        <button type="button" className={view.ended ? 'nb-primary' : 'nb-secondary'} onClick={close}>{view.ended ? (view.id === FINAL ? '¡Feliz Navidad!' : 'Seguir por la calle') : 'Volver a la calle'} <kbd>Esc</kbd></button>
        <label className="nb-toggle"><input type="checkbox" checked={vocab} onChange={e => setVocab(e.target.checked)} /> Vocabulario</label>
      </footer>
    </section>}
  </main>;
}
