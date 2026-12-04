'use client';

// Gimnasio La Estación · the lesson around the 3D station: title screen with
// the level and the mode, the HUD (where you are, the hour of the day, the
// progress, the map, the sound), the departures board your answers fill, the
// conversation card (situation, dialogue, three answers with their
// consequence, three corrections to make as a trainer, five questions for the
// student), the listening card shared with the other 3D worlds and, at half
// past eight, the class for everyone under the big clock, the whole board read
// aloud and a thank-you. Both modes live in the same world: switching never
// leaves it. The scenes of each level are loaded when needed. Without WebGL
// the circles open from a list.
import dynamic from 'next/dynamic';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import {
  ANDEN, ANNOUNCEMENTS, BALCONY, BOUNDS, CANTINA, CICLO, CONSIGNA, ESPERA, FLOOR_NAMES, FURNITURE, GALLERY, LIFTS, LIFT_SHAFT, LOCO, OFICINA, RAILS_X, RING, SCENES, SECTORS, STAIRS, TRACK, YOGA,
  boundsFor, sceneById, type Floor,
} from './layout.mjs';
import { LEVELS, loadLevel } from './levels.mjs';
import type { LevelContent, Text } from './levels.d.mts';
import { ANIMOS, CAST, DAY, GRACIAS, STORY, dayClock, dayPhase, sceneTime } from './story.mjs';
import { FINAL, STORAGE_KEY, choose, closeScene, createState, doneFor, invitadoById, logFor, normaliseLevel, openScene, progress, resetLevel, restore, sceneView, serialise, setLevel, undo } from './engine.mjs';
import { ListeningBadge, ListeningCard, ModeSwitch, useListeningDone, useListeningMode } from '../escucha-3d/Escucha';
import { createAmbience, type Ambience } from './ambience';
import { setShoutMuted } from '../escucha-3d/shout';
import type { Pose } from './World3D';
import './gimnasio.css';
import MusicVolume, { useMusicVolume } from '../escucha-3d/MusicVolume';

const World3D = dynamic(() => import('./World3D'), { ssr: false, loading: () => <div className="gym-loading">Abriendo la Estación del Norte…</div> });
const LETTERS = ['A', 'B', 'C'];
type State = ReturnType<typeof createState>;
const BOARD_ROWS = 17;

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

// A0 texts carry English under the Spanish (and so do the A1 scene words),
// shown while the EN switch is on.
const EnglishOn = createContext(true);
function Bi({ t, as: Tag = 'span', className }: { t: Text; as?: 'span' | 'p' | 'b'; className?: string }): ReactNode {
  const english = useContext(EnglishOn);
  if (typeof t === 'string') return <Tag className={className}>{t}</Tag>;
  return <Tag className={className}>{t.es}{english && <small className="gym-en" lang="en">{t.en}</small>}</Tag>;
}
const plain = (t: Text) => typeof t === 'string' ? t : t.es;

// One row of the departures board, its letters flipping into place.
function Flaps({ text, flip }: { text: string; flip: boolean }) {
  return <span className={flip ? 'gym-flaps is-flipping' : 'gym-flaps'} aria-label={text}>
    {Array.from(text.toUpperCase()).map((ch, i) => <i key={i} aria-hidden="true" style={flip ? { animationDelay: `${Math.min(i, 60) * 22}ms` } : undefined}>{ch === ' ' ? ' ' : ch}</i>)}
  </span>;
}

// The map of one floor: the hall with its zones and the rooms under the
// gallery, or the gallery with its rooms; the circles, the stairs and you.
const THINGS: Record<Floor, string[]> = {
  nave: ['counter', 'treadmill', 'rack', 'pressbench', 'dumbbells', 'mirror', 'legpress', 'cantina', 'lockers', 'pulley', 'bag', 'woodbench'],
  altillo: ['physiotable', 'bike', 'desk', 'wallbars', 'woodbench'],
};
function MiniMap({ floor, pose, done, onOpen }: { floor: Floor; pose: Pose | null; done: string[]; onOpen: (id: string) => void }) {
  const b = floor === 'altillo' ? boundsFor('altillo') : BOUNDS;
  const rect = (r: { x0: number; x1: number; z0: number; z1: number }, cls: string, key?: string | number) => <rect key={key} x={r.x0} y={r.z0} width={r.x1 - r.x0} height={r.z1 - r.z0} className={cls} />;
  const things = FURNITURE.filter(f => f.floor === floor && THINGS[floor].includes(f.type));
  const big = floor === 'nave' ? 2.2 : 1.1;
  return <svg className="gym-map" viewBox={`${b.minX - 1} ${b.minZ - 1} ${b.maxX - b.minX + 2} ${b.maxZ - b.minZ + 2}`} role="img" aria-label={`Mapa: ${FLOOR_NAMES[floor]}`}>
    <rect x={b.minX - 1} y={b.minZ - 1} width={b.maxX - b.minX + 2} height={b.maxZ - b.minZ + 2} className="gym-map-field" />
    {floor === 'nave' ? <>
      {rect(TRACK, 'gym-map-track')}
      <line x1={RAILS_X} y1={TRACK.z0} x2={RAILS_X} y2={TRACK.z1} className="gym-map-rails" />
      {rect(ANDEN, 'gym-map-anden')}
      {rect(LOCO, 'gym-map-loco')}{rect(RING, 'gym-map-room')}{rect(STAIRS, 'gym-map-stairs')}{rect(LIFT_SHAFT, 'gym-map-house')}
      {rect(CONSIGNA, 'gym-map-under')}{rect(CANTINA, 'gym-map-under')}{rect(ESPERA, 'gym-map-under')}
    </> : <>
      {rect({ x0: GALLERY.x0, x1: 25.6, z0: GALLERY.z0, z1: 47.6 }, 'gym-map-gallery')}{rect(BALCONY, 'gym-map-gallery')}
      {rect(OFICINA, 'gym-map-room')}{rect(YOGA, 'gym-map-room')}{rect(CICLO, 'gym-map-room')}{rect(LIFT_SHAFT, 'gym-map-house')}
    </>}
    {things.map((f, i) => <rect key={i} x={f.x - (f.rot === 1 || f.rot === 3 ? f.d : f.w) / 2} y={f.z - (f.rot === 1 || f.rot === 3 ? f.w : f.d) / 2} width={f.rot === 1 || f.rot === 3 ? f.d : f.w} height={f.rot === 1 || f.rot === 3 ? f.w : f.d} rx={0.15} className="gym-map-thing" />)}
    {LIFTS.filter(l => l.floor === floor).map(l => <circle key={l.id} cx={l.x} cy={l.z} r={big * 0.8} className="gym-map-lift"><title>{l.label}</title></circle>)}
    {SCENES.filter(s => s.floor === floor).map(s => <circle key={s.id} cx={s.spot.x} cy={s.spot.z} r={big} className={done.includes(s.id) ? 'gym-map-done' : 'gym-map-spot'} onClick={() => onOpen(s.id)}><title>{s.sector}</title></circle>)}
    {pose && pose.floor === floor && <g transform={`translate(${pose.x} ${pose.z}) rotate(${-pose.heading * 180 / Math.PI}) scale(${floor === 'altillo' ? 0.7 : 1.3})`}><path d="M0 2.6 L1.8 -1.6 L0 -0.6 L-1.8 -1.6 Z" className="gym-map-me" /></g>}
  </svg>;
}

// The departures board as a panel: the newest rows, or all of them.
function BoardPanel({ state, open, onToggle, english }: { state: State; open: boolean; onToggle: () => void; english: boolean }) {
  const lines = logFor(state);
  const a0 = state.level === 'A0' && english;
  const last = lines.slice(-2);
  return <button type="button" className={open ? 'gym-board is-open' : 'gym-board'} onClick={onToggle} aria-expanded={open} aria-label={`El tablero de salidas: ${lines.length} filas`}>
    <span className="gym-board-title">Salidas · metas de los socios</span>
    {lines.length === 0 && <em>El tablero está en blanco. Cada cliente que ayudas hoy hace girar una fila.</em>}
    <ul>{(open ? lines : last).map(n => <li key={n.id}><b>{sceneTime(n.id)}</b> {n.line.es}{a0 && <small lang="en">{n.line.en}</small>}</li>)}</ul>
    {!open && lines.length > 2 && <small className="gym-board-more">y {lines.length - 2} más…</small>}
  </button>;
}

// Half past eight: the class for everyone under the clock, the board read aloud, the thank-you.
function Finale({ english, rows, ambience, onClose }: { english: boolean; rows: { id: string; line: { es: string; en: string } }[]; ambience: { current: Ambience | null }; onClose: () => void }) {
  const [cheer, setCheer] = useState(0);
  const [showBoard, setShowBoard] = useState(false);
  useEffect(() => {
    ambience.current?.whistle();
    const t = window.setInterval(() => setCheer(i => (i + 1) % ANIMOS.length), 3200);
    return () => window.clearInterval(t);
  }, [ambience]);
  return <section className="gym-finale" aria-live="polite" aria-label="La clase final bajo el gran reloj">
    <div>
      <p className="gym-finale-kicker">20:30 · La gran nave, bajo el reloj</p>
      <h2 className="gym-finale-h">Clase para todos</h2>
      <p className="gym-cheer">{ANIMOS[cheer].es}{english && <small lang="en"> · {ANIMOS[cheer].en}</small>}</p>
      <p className="gym-gracias">{GRACIAS.es}{english && <small lang="en">{GRACIAS.en}</small>}</p>
      {showBoard && <ol className="gym-board-all">{rows.length ? rows.map(r => <li key={r.id}><b>{sceneTime(r.id)}</b> {r.line.es}</li>) : <li>El tablero está en blanco: juega los círculos del día y vuelve a las ocho y media.</li>}</ol>}
      <div className="gym-row">
        <button type="button" className="gym-secondary" onClick={() => setShowBoard(s => !s)}>{showBoard ? 'Ocultar el tablero' : 'Leer el tablero entero'}</button>
        <button type="button" className="gym-primary" onClick={onClose}>Seguir en el gimnasio</button>
      </div>
    </div>
  </section>;
}

export default function GimnasioGame() {
  const [state, setState] = useState<State>(() => createState());
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [has3d, setHas3d] = useState(true);
  const [list, setList] = useState(false);
  const [map, setMap] = useState(false);
  const [mapFloor, setMapFloor] = useState<Floor | null>(null);
  const [logOpen, setLogOpen] = useState(false);
  const [near, setNear] = useState<{ kind: 'scene' | 'person'; id: string } | null>(null);
  const [personId, setPersonId] = useState<string | null>(null);
  const [pose, setPose] = useState<Pose | null>(null);
  const [vocab, setVocab] = useState(true);
  const [english, setEnglish] = useState(true);
  const [talkAt, setTalkAt] = useState(0);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [sound, setSound] = useState(true);
  const [musicVolume, setMusicVolume] = useMusicVolume();
  const [announce, setAnnounce] = useState<string | null>(null);
  const [content, setContent] = useState<Record<string, LevelContent>>({});
  const [failed, setFailed] = useState(false);
  const [finale, setFinale] = useState(false);
  const [fresh, setFresh] = useState<number | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const ambience = useRef<Ambience | null>(null);
  const [mode, setMode] = useListeningMode('gimnasio');
  const [listenAt, setListenAt] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    const t = window.setTimeout(() => { setState(initialState()); setHas3d(webglAvailable()); setReady(true); }, 0);
    return () => window.clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { window.localStorage.setItem(STORAGE_KEY, serialise(state)); } catch { /* private mode */ }
  }, [state, ready]);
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
  const [heard, markHeard] = useListeningDone('gimnasio', state.level);
  const sector = pose ? SECTORS.find(s => s.id === pose.sector && s.floor === pose.floor) : null;
  const heardHere = mode === 'escucha' ? heard : done;
  // The day moves on with every circle of the mode you are playing. While a
  // circle is open the HUD shows that circle's own time, so it agrees with its text.
  const openId = mode === 'escucha' ? null : state.scene?.id;
  const clock = (openId && sceneTime(openId)) || dayClock(heardHere);
  const phase = dayPhase(heardHere);
  const evening = heardHere.includes(FINAL);
  const logAll = logFor(state);
  const a0 = state.level === 'A0';
  const showEnglish = a0 && english;

  // The board in the hall: the rows you have earned, the newest one flipping.
  const boardKey = logAll.map(r => `${r.id}:${r.line.es}`).join('|');
  const lastBoard = useRef<string[] | null>(null);
  useEffect(() => {
    const now = boardKey ? boardKey.split('|') : [];
    const before = lastBoard.current;
    lastBoard.current = now;
    if (!before) return;
    const changed = now.findIndex((row, i) => before[i] !== row);
    if (changed >= 0) { setFresh(changed); ambience.current?.flap(); }
  }, [boardKey]);
  const finalDone = done.includes(FINAL);
  const board = useMemo(() => ({ rows: logAll.map(r => ({ time: sceneTime(r.id) ?? '', text: r.line.es })), fresh, whole: finalDone || finale }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [boardKey, fresh, finalDone, finale]);

  useEffect(() => { ambience.current = createAmbience(); return () => { ambience.current?.dispose(); ambience.current = null; }; }, []);
  useEffect(() => { ambience.current?.setKind(sector?.sound ?? null); }, [sector?.sound]);
  useEffect(() => { ambience.current?.setPhase(phase); }, [phase]);
  useEffect(() => { ambience.current?.setMuted(!sound); setShoutMuted(!sound); }, [sound]);
  useEffect(() => { ambience.current?.setVolume(musicVolume); }, [musicVolume]);
  const [voice, setVoice] = useState(false);
  useEffect(() => { ambience.current?.duck(voice ? 0.05 : state.scene || listenAt !== undefined ? 0.3 : 1); }, [state.scene, listenAt, voice]);
  const onAudio = useCallback((playing: boolean) => setVoice(playing), []);
  // Nerea on the station PA and Marcelo on the phone: a new message about every 60 seconds.
  useEffect(() => {
    if (!entered) return;
    let i = Math.floor(Math.random() * ANNOUNCEMENTS.length);
    let hide = 0;
    const timer = window.setInterval(() => {
      if (state.scene || listenAt !== undefined || finale) return;
      i = (i + 1) % ANNOUNCEMENTS.length;
      ambience.current?.chime();
      setAnnounce(ANNOUNCEMENTS[i]);
      window.clearTimeout(hide);
      hide = window.setTimeout(() => setAnnounce(null), 8000);
    }, 60000);
    return () => { window.clearInterval(timer); window.clearTimeout(hide); };
  }, [entered, state.scene, listenAt, finale]);
  // The first time the final class is finished (either mode), the evening starts once its card closes.
  const wasEvening = useRef<boolean | null>(null);
  useEffect(() => {
    if (!ready) return;
    if (wasEvening.current === false && evening && !state.scene && listenAt === undefined) setFinale(true);
    if (!state.scene && listenAt === undefined) wasEvening.current = evening;
  }, [ready, evening, state.scene, listenAt]);

  const enter = () => { setEntered(true); ambience.current?.start(); };
  const open = useCallback((id: string) => {
    setList(false); setMap(false); setLogOpen(false); setFinale(false);
    if (mode === 'escucha') { setListenAt(id); return; }
    setTalkAt(0); setRevealed([]);
    setState(s => openScene(s, id));
  }, [mode]);
  const close = useCallback(() => setState(s => closeScene(s)), []);
  const meet = useCallback((id: string | null) => setPersonId(id), []);
  const switchMode = (next: typeof mode) => { setMode(next); setListenAt(undefined); if (state.scene) close(); };
  const pick = useCallback((index: number) => { setState(s => choose(s, index)); ambience.current?.whistle(); }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (state.scene) { close(); return; }
      if (personId) { setPersonId(null); return; }
      if (finale) { setFinale(false); return; }
      if (list) setList(false);
      if (map) setMap(false);
      if (logOpen) setLogOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.scene, list, map, close, personId, logOpen, finale]);

  useEffect(() => { cardRef.current?.focus({ preventScroll: true }); }, [view?.id, view?.pick]);

  const onCardKey = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (!view || view.ended) return;
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') return;
    const index = /^[1-3]$/.test(event.key) ? Number(event.key) - 1 : LETTERS.indexOf(event.key.toUpperCase());
    if (index >= 0) { event.preventDefault(); event.stopPropagation(); pick(index); }
  };

  const nearScene = near?.kind === 'scene' ? sceneById(near.id) : null;
  const nearWho = nearScene ? CAST[nearScene.cast[0]] : null;
  const busy = Boolean(state.scene) || listenAt !== undefined || Boolean(personId) || finale;
  const nearGuest = near?.kind === 'person' ? invitadoById(near.id) : null;
  const guest = personId ? invitadoById(personId) : null;
  const band = ['A0', 'A1', 'A2'].includes(state.level) ? 'basic' : ['B1', 'B2'].includes(state.level) ? 'mid' : 'high';
  const floorNow: Floor = pose?.floor ?? 'nave';
  const shownFloor = mapFloor ?? floorNow;
  const enButton = a0 && <button type="button" className="gym-en-toggle" aria-pressed={english} onClick={() => setEnglish(e => !e)} title={english ? 'Ocultar el inglés' : 'Mostrar el inglés'}>EN</button>;

  return <EnglishOn.Provider value={showEnglish}><main className="gym" data-level={state.level} data-mode={mode} data-busy={busy || undefined}>
    {ready && has3d && <World3D level={state.level} sceneId={state.scene?.id ?? (listenAt && sceneById(listenAt) ? listenAt : null)} mood={view?.mood ?? null}
      done={heardHere} paused={!entered || list || map || listenAt !== undefined} intro={!entered}
      onSpot={open} onNear={setNear} onPose={setPose} onFail={() => setHas3d(false)}
      personId={personId} onPerson={meet} phase={phase} clock={clock} board={board} finale={finale && entered} />}
    {ready && !has3d && <div className="gym-flat" aria-hidden="true" />}

    {/* ------------------------------------------------ title */}
    {!entered && <section className="gym-title" aria-labelledby="gym-title-h">
      <div className="gym-title-card">
        <p className="gym-kicker">Lunes 4 de enero de 2027 · {DAY.city} · Estación del Norte</p>
        <h1 id="gym-title-h">Gimnasio La Estación</h1>
        <p className="gym-tagline">Es el primer lunes del año y hoy se apuntan {DAY.newMembers} personas con propósitos nuevos. Marcelo, el entrenador jefe, se rompió la pierna esquiando el día 1. Inés te contrató el sábado: hoy es tu primer día como entrenador personal del gimnasio.</p>
        <p className="gym-lede">Una estación de tren de 1912, de hierro y cristal, convertida en gimnasio: el gran reloj sobre las antiguas taquillas, el viejo tablero de salidas, las cintas, las pesas, el ring en la antigua consigna, la pista junto a las vías y la locomotora Rosalía de 1925 convertida en rocódromo. Dieciocho clientes con un problema y diecisiete personas más con ganas de hablar. Corriges la técnica, motivas y adaptas; cada respuesta hace girar una fila del tablero, y a las ocho y media se lee entero bajo el reloj.</p>
        <p className="gym-label">Elige el nivel</p>
        <div className="gym-levels" role="radiogroup" aria-label="Nivel">
          {LEVELS.map(l => <button key={l.id} type="button" role="radio" aria-checked={state.level === l.id} className={state.level === l.id ? 'is-on' : undefined} onClick={() => setState(s => setLevel(s, l.id))}>
            <b>{l.label}</b><small>{l.hint}</small>
          </button>)}
        </div>
        <ModeSwitch mode={mode} onChange={setMode} />
        <p className="gym-note">{mode === 'escucha'
          ? 'Comprensión auditiva: en cada círculo escuchas lo que pasa hoy en el gimnasio (la megafonía de la estación, los socios, las llamadas de Marcelo, la radio), con voces de muchos países. Escuchar, elegir, responder, completar y leer.'
          : 'Conversación: en cada círculo lees la situación, eliges qué le dices al cliente, ves la consecuencia, corriges como entrenador y después respondes cinco preguntas sobre tu vida.'}</p>
        <button type="button" className="gym-enter" onClick={enter}>Entrar en la estación</button>
        <p className="gym-help">Camina con las flechas o WASD. Espacio para saltar, Shift para correr, N para el nitro. Arrastra para mirar. Párate en un círculo blanco o pulsa E. El círculo dorado al pie de la escalera de hierro sube al altillo. Con E también hablas con cualquier persona.</p>
      </div>
    </section>}

    {/* ------------------------------------------------ HUD */}
    {entered && <header className="gym-hud">
      <div className="gym-where"><span>{FLOOR_NAMES[floorNow]}</span><b>{sector?.name ?? 'La gran nave'}</b></div>
      <div className="gym-day"><span className="gym-clock" aria-label={`Hora: ${clock}.`}>{clock}</span>
        <small className="gym-date">{evening ? 'Fin del día' : 'Lunes 4 de enero'}</small></div>
      <div className="gym-hud-right">
        <span className="gym-progress">{mode === 'escucha' ? `${heard.length} de ${count.total} escuchas` : `${count.done} de ${count.total} clientes`} · {levelInfo.label}</span>
        <ModeSwitch mode={mode} onChange={switchMode} className="gym-mode" />
        <button type="button" onClick={() => setMap(m => !m)} aria-pressed={map}>Mapa</button>
        <button type="button" onClick={() => mode === 'escucha' ? setListenAt(null) : setList(true)}>{mode === 'escucha' ? 'Escuchas' : 'Escenas'}</button>
        {evening && !finale && <button type="button" onClick={() => setFinale(true)}>Las 20:30</button>}
        {enButton}
        <MusicVolume sound={sound} onSound={setSound} volume={musicVolume} onVolume={setMusicVolume} />
        <button type="button" onClick={() => setEntered(false)}>Nivel</button>
      </div>
    </header>}
    {entered && mode !== 'escucha' && !busy && !list && !map && <BoardPanel state={state} open={logOpen} onToggle={() => setLogOpen(o => !o)} english={english} />}
    {entered && !busy && !list && <aside className={map ? 'gym-mapbox is-big' : 'gym-mapbox'} onClick={() => !map && setMap(true)}>
      {map && <div className="gym-floors" role="group" aria-label="Planta">
        {(['nave', 'altillo'] as Floor[]).map(f => <button key={f} type="button" className={shownFloor === f ? 'is-on' : undefined} onClick={(e) => { e.stopPropagation(); setMapFloor(f); }}>{f === 'nave' ? 'La nave' : 'El altillo'}</button>)}
      </div>}
      <MiniMap floor={map ? shownFloor : floorNow} pose={pose} done={heardHere} onOpen={(id) => map && open(id)} />
      {map && <p>Toca un círculo para abrir su escena. <button type="button" className="gym-secondary" onClick={(e) => { e.stopPropagation(); setMap(false); setMapFloor(null); }}>Cerrar mapa</button></p>}
    </aside>}

    {announce && <p className="gym-announce" role="status"><span aria-hidden="true">📢</span><span>{announce}</span></p>}

    {entered && mode === 'escucha' && listenAt === undefined && !state.scene && !finale && <ListeningBadge game="gimnasio" done={heard} onList={() => setListenAt(null)} />}
    {listenAt !== undefined && <ListeningCard game="gimnasio" level={state.level} spot={listenAt} done={heard} onDone={markHeard} onClose={() => setListenAt(undefined)} onAudio={onAudio} />}
    {entered && !busy && !list && !map && near && <div className="gym-prompt" role="status">
      {nearScene ? <button type="button" onClick={() => open(nearScene.id)}><kbd>E</kbd>{mode === 'escucha' ? `Escuchar · ${nearScene.sector}` : `Hablar con ${nearWho?.name ?? ''}`}</button>
        : nearGuest ? <button type="button" onClick={() => setPersonId(near.id)}><kbd>E</kbd>{`Hablar con ${nearGuest.name}`}</button> : null}
    </div>}
    {entered && mode !== 'escucha' && !busy && !near && !list && !map && done.length === 0 && <p className="gym-hint">Los círculos blancos son tus clientes. Empieza en la recepción, bajo el gran reloj: Inés te espera con el teléfono en la mano.</p>}

    {finale && entered && <Finale english={showEnglish} rows={logAll} ambience={ambience} onClose={() => setFinale(false)} />}

    {/* ------------------------------------------------ anyone in the gym */}
    {guest && <section className="gym-panel gym-person" aria-labelledby="gym-person-h">
      <p className="gym-kicker">{guest.who.es}{showEnglish && <small lang="en"> · {guest.who.en}</small>}</p>
      <h2 id="gym-person-h">{guest.name}</h2>
      {band === 'basic' ? <>
        <p className="gym-person-say">«{guest.basic.es}»</p>
        {showEnglish && <p className="gym-person-en" lang="en">{guest.basic.en}</p>}
        <p className="gym-person-ask"><b>{guest.name}:</b> {guest.basicAsk.es}</p>
        {showEnglish && <p className="gym-person-en" lang="en">{guest.basicAsk.en}</p>}
      </> : <>
        <p className="gym-person-say">«{band === 'mid' ? guest.mid : guest.high}»</p>
        <p className="gym-person-ask"><b>{guest.name}:</b> {band === 'mid' ? guest.midAsk : guest.highAsk}</p>
      </>}
      <p className="gym-person-tip">Respóndele en voz alta.</p>
      <button type="button" className="gym-secondary" onClick={() => setPersonId(null)}>Seguir caminando <kbd>Esc</kbd></button>
    </section>}

    {/* ------------------------------------------------ scene list (teacher navigation) */}
    {(list || (ready && !has3d && entered && !state.scene && listenAt === undefined && !finale)) && <section className="gym-panel gym-list" aria-labelledby="gym-list-h">
      <h2 id="gym-list-h">Escenas · {levelInfo.label}</h2>
      <ol>{STORY.map(s => <li key={s.id}>
        <button type="button" className={heardHere.includes(s.id) ? 'is-done' : undefined} onClick={() => open(s.id)}>
          <span>{s.at} · {s.sector}</span><small>{CAST[s.cast[0]].full}</small>{heardHere.includes(s.id) && <i aria-label="hecha">✓</i>}
        </button>
      </li>)}</ol>
      <div className="gym-row">
        {has3d && <button type="button" className="gym-secondary" onClick={() => setList(false)}>Volver a la nave</button>}
        <button type="button" className="gym-secondary" onClick={() => setState(s => resetLevel(s))}>Empezar el nivel de nuevo</button>
      </div>
    </section>}

    {/* ------------------------------------------------ loading the level */}
    {state.scene && !view && <section className="gym-panel" role="status"><p>{failed ? 'No se pudo cargar este nivel. Revisa la conexión y vuelve a intentarlo.' : 'Cargando la escena…'}</p>
      <button type="button" className="gym-secondary" onClick={close}>Volver a la nave</button></section>}

    {/* ------------------------------------------------ conversation card */}
    {view && <section className="gym-card" aria-labelledby="gym-card-h" data-scene={view.id} data-ended={view.ended ? 'true' : 'false'} onKeyDown={onCardKey}>
      <header className="gym-card-head">
        <p><span>{sceneTime(view.id)} · {view.sector}</span><em>{view.name} · {view.role}</em></p>
        <button type="button" className="gym-close" onClick={close} aria-label="Volver a la nave">×</button>
      </header>
      <div className="gym-card-body" ref={cardRef} tabIndex={-1} aria-live="polite">
        <h2 id="gym-card-h"><Bi t={view.title} /></h2>
        <Bi t={view.line} as="p" className="gym-line" />
        <ul className="gym-dialogue">{view.dialogue.map((d, i) => <li key={i}><b>{d.who}</b><Bi t={d.line} /></li>)}</ul>
        <Bi t={view.ask} as="p" className="gym-ask" />
        {!view.chosen ? <>
          <p className="gym-say">Elige una respuesta y dila en voz alta.</p>
          <ol className="gym-options">{view.options.map((o, i) => <li key={i}><button type="button" onClick={() => pick(i)}><kbd>{LETTERS[i]}</kbd><Bi t={o.say} /></button></li>)}</ol>
        </> : <div className="gym-said">
          <p className="gym-chosen"><span>Tú</span><Bi t={view.chosen.say} /></p>
          <Bi t={view.chosen.reply} as="p" className="gym-reply" />
          <Bi t={view.chosen.end} as="p" className="gym-end" />
          {view.note && <div className="gym-wrote"><span>El tablero de salidas gira</span><Flaps key={`${view.id}:${view.pick}`} text={view.note.es} flip />{showEnglish && <small lang="en">{view.note.en}</small>}</div>}
        </div>}
        {view.drill.length > 0 && <section className="gym-drill" aria-labelledby="gym-drill-h">
          <h3 id="gym-drill-h">Corrige como entrenador</h3>
          <p className="gym-drill-tip">Mira lo que hace el cliente y dile la corrección en voz alta. Después compara.</p>
          <ol>{view.drill.map((d, i) => <li key={i}>
            <Bi t={d.see} as="p" className="gym-drill-see" />
            {revealed.includes(i) ? <Bi t={d.say} as="p" className="gym-drill-say" />
              : <button type="button" className="gym-secondary" onClick={() => setRevealed(r => [...r, i])}>Ver corrección</button>}
          </li>)}</ol>
        </section>}
        {view.log && <section className="gym-toast" aria-labelledby="gym-log-h">
          <h3 id="gym-log-h">El tablero entero · lo que Inés lee bajo el reloj</h3>
          {view.log.length === 0 ? <p>El tablero está en blanco: Inés no tiene nada que leer. Juega los otros círculos y vuelve; el tablero se llena con lo que haces hoy.</p>
            : <ol>{view.log.map((n, i) => <li key={i}>{n.es}{showEnglish && <small lang="en">{n.en}</small>}</li>)}</ol>}
          <p className="gym-toast-end">Estación del Norte · 20:30. La clase para todos empieza.</p>
          <p className="gym-toast-tip">Léelo en voz alta, despacio, como si fueras Inés bajo el reloj. {logAll.length < BOARD_ROWS && `Faltan ${BOARD_ROWS - logAll.length} filas.`}</p>
        </section>}
        {view.ended && <section className="gym-talk" aria-labelledby="gym-talk-h">
          <h3 id="gym-talk-h">Ahora, conversación</h3>
          <ol>{view.talk.map((q, i) => <li key={i} className={i === talkAt ? 'is-now' : undefined}><button type="button" onClick={() => setTalkAt(i)}><Bi t={q} /></button></li>)}</ol>
          <div className="gym-row">
            <button type="button" className="gym-secondary" disabled={talkAt === 0} onClick={() => setTalkAt(t => Math.max(0, t - 1))}>← Anterior</button>
            <button type="button" className="gym-secondary" disabled={talkAt === view.talk.length - 1} onClick={() => setTalkAt(t => Math.min(view.talk.length - 1, t + 1))}>Siguiente pregunta →</button>
          </div>
        </section>}
        {vocab && <details className="gym-words" open={view.ended}>
          <summary>Palabras de la escena</summary>
          <ul>{view.words.map(w => <li key={plain(w)}><Bi t={w} /></li>)}</ul>
        </details>}
      </div>
      <footer className="gym-card-foot">
        {view.chosen && <button type="button" className="gym-secondary" onClick={() => setState(s => undo(s))}>← Otra respuesta</button>}
        <button type="button" className={view.ended ? 'gym-primary' : 'gym-secondary'} onClick={close}>{view.ended ? (view.id === FINAL ? 'Empezar la clase' : 'Siguiente cliente') : 'Volver a la nave'} <kbd>Esc</kbd></button>
        {enButton}
        <label className="gym-toggle"><input type="checkbox" checked={vocab} onChange={e => setVocab(e.target.checked)} /> Vocabulario</label>
      </footer>
    </section>}
  </main></EnglishOn.Provider>;
}
