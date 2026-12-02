'use client';

// Nochevieja: la cuenta atrás a 2027 · the lesson around 3D Monteclaro: title
// screen with the level and the mode, the HUD (where you are, the hour and the
// countdown to 2027, progress, map, sound), the wall of wishes your answers
// fill, the conversation card (situation, dialogue, three answers with their
// consequence, five questions for the student), the listening card shared
// with the other 3D worlds and, at midnight, the twelve chimes, the farewell
// to 2026 and the toast. Both modes live in the same world: switching never
// leaves it. The scenes of each level are loaded when needed. Without WebGL
// the circles open from a list.
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { ANNOUNCEMENTS, AURORA, BARRIER_Z, BOUNDS, EAST_BLOCK, FLOOR_NAMES, FOUNTAIN, FURNITURE, HUT, LIFTS, SCENES, SECTORS, SHED, STAGE, TANK, TOWER, WEST_BLOCK, boundsFor, sceneById, type Floor } from './layout.mjs';
import { LEVELS, loadLevel } from './levels.mjs';
import type { LevelContent, Text } from './levels.d.mts';
import { BRINDIS, CAST, GRACIAS, NIGHT, STORY, clockRuns, countdown, nightClock, nightPhase, sceneTime } from './story.mjs';
import { FINAL, STORAGE_KEY, choose, closeScene, createState, doneFor, invitadoById, logFor, normaliseLevel, openScene, progress, resetLevel, restore, sceneView, serialise, setLevel, undo } from './engine.mjs';
import { ListeningBadge, ListeningCard, ModeSwitch, useListeningDone, useListeningMode } from '../escucha-3d/Escucha';
import { createAmbience, type Ambience } from './ambience';
import { setShoutMuted } from '../escucha-3d/shout';
import type { Pose } from './World3D';
import './nochevieja.css';
import MusicVolume, { useMusicVolume } from '../escucha-3d/MusicVolume';

const World3D = dynamic(() => import('./World3D'), { ssr: false, loading: () => <div className="nv-loading">Llegando a la Plaza del Reloj…</div> });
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

// A0 texts carry English under the Spanish, and so do the A1 scene words.
function Bi({ t, as: Tag = 'span', className }: { t: Text; as?: 'span' | 'p' | 'b'; className?: string }): ReactNode {
  if (typeof t === 'string') return <Tag className={className}>{t}</Tag>;
  return <Tag className={className}>{t.es}<small className="nv-en" lang="en">{t.en}</small></Tag>;
}
const plain = (t: Text) => typeof t === 'string' ? t : t.es;

// The map of one floor: the square with the tower, the blocks and the crowd
// barrier, or the roof of the Aurora with the party; the circles, the stairs and you.
const ROOF_THINGS = FURNITURE.filter(f => f.floor === 'azotea' && ['djbooth', 'bar', 'gifts', 'pots', 'longtable', 'washer'].includes(f.type));
const STREET_THINGS = FURNITURE.filter(f => f.floor === 'calle' && ['ambulance', 'crates', 'van', 'dummy'].includes(f.type));
function MiniMap({ floor, pose, done, onOpen }: { floor: Floor; pose: Pose | null; done: string[]; onOpen: (id: string) => void }) {
  const b = floor === 'azotea' ? boundsFor('azotea') : BOUNDS;
  const rect = (r: { x0: number; x1: number; z0: number; z1: number }, cls: string, key?: string | number) => <rect key={key} x={r.x0} y={r.z0} width={r.x1 - r.x0} height={r.z1 - r.z0} className={cls} />;
  const things = floor === 'azotea' ? ROOF_THINGS : STREET_THINGS;
  return <svg className="nv-map" viewBox={`${b.minX - 1} ${b.minZ - 1} ${b.maxX - b.minX + 2} ${b.maxZ - b.minZ + 2}`} role="img" aria-label={`Mapa: ${FLOOR_NAMES[floor]}`}>
    <rect x={b.minX - 1} y={b.minZ - 1} width={b.maxX - b.minX + 2} height={b.maxZ - b.minZ + 2} className={floor === 'azotea' ? 'nv-map-roof' : 'nv-map-field'} />
    {floor === 'calle' ? <>
      {rect({ x0: -44, x1: 44, z0: BARRIER_Z, z1: 6 }, 'nv-map-plaza')}
      {rect({ x0: -44, x1: 44, z0: BARRIER_Z - 1, z1: BARRIER_Z }, 'nv-map-crowd')}
      {rect(AURORA, 'nv-map-house')}{rect(WEST_BLOCK, 'nv-map-house')}{rect(EAST_BLOCK, 'nv-map-house')}
      {rect(TOWER, 'nv-map-tower')}
      <circle cx={(FOUNTAIN.x0 + FOUNTAIN.x1) / 2} cy={(FOUNTAIN.z0 + FOUNTAIN.z1) / 2} r={2.5} className="nv-map-water" />
    </> : <>
      {rect(STAGE, 'nv-map-room')}{rect(SHED, 'nv-map-room')}{rect(HUT, 'nv-map-house')}
      <circle cx={(TANK.x0 + TANK.x1) / 2} cy={(TANK.z0 + TANK.z1) / 2} r={1.8} className="nv-map-thing" />
      <line x1={-3.2} y1={16} x2={4.2} y2={16} className="nv-map-wash" />
    </>}
    {things.map((f, i) => <rect key={i} x={f.x - (f.rot === 1 || f.rot === 3 ? f.d : f.w) / 2} y={f.z - (f.rot === 1 || f.rot === 3 ? f.w : f.d) / 2} width={f.rot === 1 || f.rot === 3 ? f.d : f.w} height={f.rot === 1 || f.rot === 3 ? f.w : f.d} rx={0.3} className="nv-map-thing" />)}
    {LIFTS.filter(l => l.floor === floor).map(l => <circle key={l.id} cx={l.x} cy={l.z} r={floor === 'azotea' ? 0.9 : 1.8} className="nv-map-lift"><title>{l.label}</title></circle>)}
    {SCENES.filter(s => s.floor === floor).map(s => <circle key={s.id} cx={s.spot.x} cy={s.spot.z} r={floor === 'azotea' ? 1.1 : 2.4} className={done.includes(s.id) ? 'nv-map-done' : 'nv-map-spot'} onClick={() => onOpen(s.id)}><title>{s.sector}</title></circle>)}
    {pose && pose.floor === floor && <g transform={`translate(${pose.x} ${pose.z}) rotate(${-pose.heading * 180 / Math.PI}) scale(${floor === 'azotea' ? 0.6 : 1.4})`}><path d="M0 2.6 L1.8 -1.6 L0 -0.6 L-1.8 -1.6 Z" className="nv-map-me" /></g>}
  </svg>;
}

// The wall of wishes on the old washing line: one paper for every answer.
function WishWall({ state, open, onToggle }: { state: State; open: boolean; onToggle: () => void }) {
  const lines = logFor(state);
  const a0 = state.level === 'A0';
  const last = lines.slice(-2);
  return <button type="button" className={open ? 'nv-notes is-open' : 'nv-notes'} onClick={onToggle} aria-expanded={open} aria-label={`El muro de los deseos: ${lines.length} papeles`}>
    <span className="nv-notes-title">El muro de los deseos · azotea del Aurora</span>
    {lines.length === 0 && <em>El tendedero está vacío. Cada cosa que haces esta noche cuelga un papel.</em>}
    <ul>{(open ? lines : last).map(n => <li key={n.id}>{n.line.es}{a0 && <small lang="en">{n.line.en}</small>}</li>)}</ul>
    {!open && lines.length > 2 && <small className="nv-notes-more">y {lines.length - 2} más…</small>}
  </button>;
}

// Midnight: twelve strokes of la Rosario, a farewell to 2026, the toast.
function Finale({ a0, wishes, ambience, onClose }: { a0: boolean; wishes: { id: string; line: { es: string; en: string } }[]; ambience: { current: Ambience | null }; onClose: () => void }) {
  const [stroke, setStroke] = useState(0);
  const [toast, setToast] = useState(0);
  const [showWishes, setShowWishes] = useState(false);
  useEffect(() => {
    let n = 0;
    const first = window.setTimeout(() => { n = 1; setStroke(1); ambience.current?.bell(); }, 1800);
    const timer = window.setInterval(() => {
      if (n < 1) return;
      n++;
      if (n <= 12) { setStroke(n); ambience.current?.bell(); }
      else if (n === 13) { setStroke(13); ambience.current?.boom(1); }
      else if (n > 13 && n % 2 === 0) ambience.current?.boom(0.4 + Math.random() * 0.6);
    }, 3000);
    return () => { window.clearTimeout(first); window.clearInterval(timer); };
  }, [ambience]);
  useEffect(() => {
    if (stroke < 13) return;
    const t = window.setInterval(() => setToast(i => (i + 1) % BRINDIS.length), 3200);
    return () => window.clearInterval(t);
  }, [stroke]);
  return <section className="nv-finale" aria-live="polite" aria-label="Las doce campanadas">
    {stroke < 13 ? <div>
      {stroke === 0 ? <p className="nv-farewell">Adiós, 2026. Gracias por todo lo que has traído, también lo difícil.</p>
        : <><p className="nv-stroke">{stroke}</p><p className="nv-stroke-label">Campanada {stroke} de 12 · una uva</p></>}
    </div> : <div>
      <p className="nv-farewell">La Rosario ha dado las doce. 2026 se queda atrás, en la plaza y en el tendedero.</p>
      <h2 className="nv-year">¡Feliz 2027!</h2>
      <p className="nv-toast-line">{BRINDIS[toast].es}{a0 && <small lang="en"> · {BRINDIS[toast].en}</small>}</p>
      <p className="nv-gracias">{GRACIAS.es}{a0 && <small lang="en">{GRACIAS.en}</small>}</p>
      {showWishes && <ol className="nv-wishes">{wishes.length ? wishes.map(w => <li key={w.id}>{w.line.es}</li>) : <li>El tendedero está vacío este año: juega los círculos y vuelve a las doce.</li>}</ol>}
      <div className="nv-row">
        <button type="button" className="nv-secondary" onClick={() => setShowWishes(s => !s)}>{showWishes ? 'Ocultar el muro' : 'Leer el muro de los deseos'}</button>
        <button type="button" className="nv-primary" onClick={onClose}>Seguir en la azotea</button>
      </div>
    </div>}
  </section>;
}

export default function NocheviejaGame() {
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
  const [talkAt, setTalkAt] = useState(0);
  const [sound, setSound] = useState(true);
  const [musicVolume, setMusicVolume] = useMusicVolume();
  const [announce, setAnnounce] = useState<string | null>(null);
  const [content, setContent] = useState<Record<string, LevelContent>>({});
  const [failed, setFailed] = useState(false);
  const [finale, setFinale] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const ambience = useRef<Ambience | null>(null);
  const [mode, setMode] = useListeningMode('nochevieja');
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
  const [heard, markHeard] = useListeningDone('nochevieja', state.level);
  const sector = pose ? SECTORS.find(s => s.id === pose.sector && s.floor === pose.floor) : null;
  const heardHere = mode === 'escucha' ? heard : done;
  // The night moves on with every circle of the mode you are playing. While a
  // circle is open the HUD shows that circle's own time, so it agrees with its text.
  const openId = mode === 'escucha' ? null : state.scene?.id;
  const clock = (openId && sceneTime(openId)) || nightClock(heardHere);
  const left = countdown(clock);
  const phase = nightPhase(heardHere);
  const newYear = heardHere.includes(FINAL);
  // The tower stopped at 20:47; it runs again once Don Ezequiel's circle is done.
  const towerClock = newYear ? NIGHT.midnight : clockRuns(heardHere) ? clock : NIGHT.stopped;
  const logAll = logFor(state);
  const wall = mode === 'escucha' ? Math.min(17, heard.filter(id => id !== FINAL).length) : logAll.length;

  useEffect(() => { ambience.current = createAmbience(); return () => { ambience.current?.dispose(); ambience.current = null; }; }, []);
  useEffect(() => { ambience.current?.setKind(sector?.sound ?? null); }, [sector?.sound]);
  useEffect(() => { ambience.current?.setPhase(phase); }, [phase]);
  useEffect(() => { ambience.current?.setMuted(!sound); setShoutMuted(!sound); }, [sound]);
  useEffect(() => { ambience.current?.setVolume(musicVolume); }, [musicVolume]);
  const [voice, setVoice] = useState(false);
  useEffect(() => { ambience.current?.duck(voice ? 0.05 : state.scene || listenAt !== undefined ? 0.3 : 1); }, [state.scene, listenAt, voice]);
  const onAudio = useCallback((playing: boolean) => setVoice(playing), []);
  // Radio Monteclaro and Maite's microphone: a new message about every 60 seconds.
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
      hide = window.setTimeout(() => setAnnounce(null), 7000);
    }, 60000);
    return () => { window.clearInterval(timer); window.clearTimeout(hide); };
  }, [entered, state.scene, listenAt, finale]);
  // The first time the chimes circle is finished (either mode), midnight starts once its card closes.
  const wasNew = useRef<boolean | null>(null);
  useEffect(() => {
    if (!ready) return;
    if (wasNew.current === false && newYear && !state.scene && listenAt === undefined) setFinale(true);
    if (!state.scene && listenAt === undefined) wasNew.current = newYear;
  }, [ready, newYear, state.scene, listenAt]);

  const enter = () => { setEntered(true); ambience.current?.start(); };
  const open = useCallback((id: string) => {
    setList(false); setMap(false); setLogOpen(false); setFinale(false);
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
    if (index >= 0) { event.preventDefault(); event.stopPropagation(); setState(s => choose(s, index)); }
  };

  const nearScene = near?.kind === 'scene' ? sceneById(near.id) : null;
  const nearWho = nearScene ? CAST[nearScene.cast[0]] : null;
  const busy = Boolean(state.scene) || listenAt !== undefined || Boolean(personId) || finale;
  const nearGuest = near?.kind === 'person' ? invitadoById(near.id) : null;
  const guest = personId ? invitadoById(personId) : null;
  const band = ['A0', 'A1', 'A2'].includes(state.level) ? 'basic' : ['B1', 'B2'].includes(state.level) ? 'mid' : 'high';
  const a0 = state.level === 'A0';
  const floorNow: Floor = pose?.floor ?? 'calle';
  const shownFloor = mapFloor ?? floorNow;

  return <main className="nv" data-level={state.level} data-mode={mode} data-busy={busy || undefined}>
    {ready && has3d && <World3D level={state.level} sceneId={state.scene?.id ?? (listenAt && sceneById(listenAt) ? listenAt : null)} mood={view?.mood ?? null}
      done={heardHere} paused={!entered || list || map || listenAt !== undefined} intro={!entered}
      onSpot={open} onNear={setNear} onPose={setPose} onFail={() => setHas3d(false)}
      personId={personId} onPerson={meet} phase={phase} clock={towerClock} wall={wall} finale={finale && entered} />}
    {ready && !has3d && <div className="nv-flat" aria-hidden="true" />}

    {/* ------------------------------------------------ title */}
    {!entered && <section className="nv-title" aria-labelledby="nv-title-h">
      <div className="nv-title-card">
        <p className="nv-kicker">31 de diciembre de 2026 · {NIGHT.city} · Plaza del Reloj</p>
        <h1 id="nv-title-h">Nochevieja: la cuenta atrás a 2027</h1>
        <p className="nv-tagline">Son las nueve de la noche en Monteclaro y el reloj de la torre, el que da las doce campanadas para toda la ciudad, se ha parado a las nueve menos trece. En la azotea del edificio Aurora, los vecinos preparan la fiesta y la presidenta acaba de descubrir que no hay uvas. Quedan tres horas para despedir 2026.</p>
        <p className="nv-lede">Una ciudad entera en la última noche del año: la plaza llena, la Torre del Reloj de 1866, la frutería que no cierra nunca, la ambulancia de guardia, el año viejo de papel maché y, siete pisos más arriba, la fiesta de la azotea con su escenario, su DJ sin música y el viejo tendedero donde se cuelgan los deseos. Dieciocho círculos blancos con alguien que necesita ayuda esta noche y diecisiete personas más con ganas de hablar. Cada respuesta cuelga un papel en el muro de los deseos, y a las doce se lee en voz alta.</p>
        <p className="nv-label">Elige el nivel</p>
        <div className="nv-levels" role="radiogroup" aria-label="Nivel">
          {LEVELS.map(l => <button key={l.id} type="button" role="radio" aria-checked={state.level === l.id} className={state.level === l.id ? 'is-on' : undefined} onClick={() => setState(s => setLevel(s, l.id))}>
            <b>{l.label}</b><small>{l.hint}</small>
          </button>)}
        </div>
        <ModeSwitch mode={mode} onChange={setMode} />
        <p className="nv-note">{mode === 'escucha'
          ? 'Comprensión auditiva: en cada círculo escuchas lo que pasa esta noche (Radio Monteclaro, la megafonía de la plaza, los vecinos, las llamadas de lejos), con voces de muchos países. Escuchar, elegir, responder, completar y leer.'
          : 'Conversación: en cada círculo lees la situación, eliges qué decir, ves la consecuencia y después respondes cinco preguntas sobre tu vida.'}</p>
        <button type="button" className="nv-enter" onClick={enter}>Entrar en la plaza</button>
        <p className="nv-help">Camina con las flechas o WASD. Espacio para saltar, Shift para correr, N para el nitro. Arrastra para mirar. Párate en un círculo blanco o pulsa E. El círculo dorado del portal sube a la azotea. Con E también hablas con cualquier persona.</p>
      </div>
    </section>}

    {/* ------------------------------------------------ HUD */}
    {entered && <header className="nv-hud">
      <div className="nv-where"><span>{FLOOR_NAMES[floorNow]}</span><b>{sector?.name ?? 'Monteclaro'}</b></div>
      <div className="nv-night"><span className="nv-clock" aria-label={`Hora: ${clock}.`}>{clock}</span>
        <small className="nv-count" aria-label={left.over ? 'Ya es 2027' : `Faltan ${left.h} horas y ${left.m} minutos para 2027`}>{left.over ? '¡2027!' : `${left.h} h ${String(left.m).padStart(2, '0')} min para 2027`}</small></div>
      <div className="nv-hud-right">
        <span className="nv-progress">{mode === 'escucha' ? `${heard.length} de ${count.total} escuchas` : `${count.done} de ${count.total} escenas`} · {levelInfo.label}</span>
        <ModeSwitch mode={mode} onChange={switchMode} className="nv-mode" />
        <button type="button" onClick={() => setMap(m => !m)} aria-pressed={map}>Mapa</button>
        <button type="button" onClick={() => mode === 'escucha' ? setListenAt(null) : setList(true)}>{mode === 'escucha' ? 'Escuchas' : 'Escenas'}</button>
        {newYear && !finale && <button type="button" onClick={() => setFinale(true)}>Las doce</button>}
        <MusicVolume sound={sound} onSound={setSound} volume={musicVolume} onVolume={setMusicVolume} />
        <button type="button" onClick={() => setEntered(false)}>Nivel</button>
      </div>
    </header>}
    {entered && mode !== 'escucha' && !busy && !list && !map && <WishWall state={state} open={logOpen} onToggle={() => setLogOpen(o => !o)} />}
    {entered && !busy && !list && <aside className={map ? 'nv-mapbox is-big' : 'nv-mapbox'} onClick={() => !map && setMap(true)}>
      {map && <div className="nv-floors" role="group" aria-label="Planta">
        {(['calle', 'azotea'] as Floor[]).map(f => <button key={f} type="button" className={shownFloor === f ? 'is-on' : undefined} onClick={(e) => { e.stopPropagation(); setMapFloor(f); }}>{f === 'calle' ? 'La plaza' : 'La azotea'}</button>)}
      </div>}
      <MiniMap floor={map ? shownFloor : floorNow} pose={pose} done={heardHere} onOpen={(id) => map && open(id)} />
      {map && <p>Toca un círculo para abrir su escena. <button type="button" className="nv-secondary" onClick={(e) => { e.stopPropagation(); setMap(false); setMapFloor(null); }}>Cerrar mapa</button></p>}
    </aside>}

    {announce && <p className="nv-announce" role="status"><span aria-hidden="true">📻</span><span>{announce}</span></p>}

    {entered && mode === 'escucha' && listenAt === undefined && !state.scene && !finale && <ListeningBadge game="nochevieja" done={heard} onList={() => setListenAt(null)} />}
    {listenAt !== undefined && <ListeningCard game="nochevieja" level={state.level} spot={listenAt} done={heard} onDone={markHeard} onClose={() => setListenAt(undefined)} onAudio={onAudio} />}
    {entered && !busy && !list && !map && near && <div className="nv-prompt" role="status">
      {nearScene ? <button type="button" onClick={() => open(nearScene.id)}><kbd>E</kbd>{mode === 'escucha' ? `Escuchar · ${nearScene.sector}` : `Hablar con ${nearWho?.name ?? ''}`}</button>
        : nearGuest ? <button type="button" onClick={() => setPersonId(near.id)}><kbd>E</kbd>{`Hablar con ${nearGuest.name}`}</button> : null}
    </div>}
    {entered && mode !== 'escucha' && !busy && !near && !list && !map && done.length === 0 && <p className="nv-hint">Los círculos blancos son las escenas. Empieza aquí, delante de la torre: Don Ezequiel, el relojero, mira el reloj parado.</p>}

    {finale && entered && <Finale a0={a0} wishes={logAll} ambience={ambience} onClose={() => setFinale(false)} />}

    {/* ------------------------------------------------ anyone in Monteclaro */}
    {guest && <section className="nv-panel nv-person" aria-labelledby="nv-person-h">
      <p className="nv-kicker">{guest.who.es}{a0 && <small lang="en"> · {guest.who.en}</small>}</p>
      <h2 id="nv-person-h">{guest.name}</h2>
      {band === 'basic' ? <>
        <p className="nv-person-say">«{guest.basic.es}»</p>
        {a0 && <p className="nv-person-en" lang="en">{guest.basic.en}</p>}
        <p className="nv-person-ask"><b>{guest.name}:</b> {guest.basicAsk.es}</p>
        {a0 && <p className="nv-person-en" lang="en">{guest.basicAsk.en}</p>}
      </> : <>
        <p className="nv-person-say">«{band === 'mid' ? guest.mid : guest.high}»</p>
        <p className="nv-person-ask"><b>{guest.name}:</b> {band === 'mid' ? guest.midAsk : guest.highAsk}</p>
      </>}
      <p className="nv-person-tip">Respóndele en voz alta.</p>
      <button type="button" className="nv-secondary" onClick={() => setPersonId(null)}>Seguir caminando <kbd>Esc</kbd></button>
    </section>}

    {/* ------------------------------------------------ scene list (teacher navigation) */}
    {(list || (ready && !has3d && entered && !state.scene && listenAt === undefined && !finale)) && <section className="nv-panel nv-list" aria-labelledby="nv-list-h">
      <h2 id="nv-list-h">Escenas · {levelInfo.label}</h2>
      <ol>{STORY.map(s => <li key={s.id}>
        <button type="button" className={heardHere.includes(s.id) ? 'is-done' : undefined} onClick={() => open(s.id)}>
          <span>{s.at} · {s.sector}</span><small>{CAST[s.cast[0]].full}</small>{heardHere.includes(s.id) && <i aria-label="hecha">✓</i>}
        </button>
      </li>)}</ol>
      <div className="nv-row">
        {has3d && <button type="button" className="nv-secondary" onClick={() => setList(false)}>Volver a la plaza</button>}
        <button type="button" className="nv-secondary" onClick={() => setState(s => resetLevel(s))}>Empezar el nivel de nuevo</button>
      </div>
    </section>}

    {/* ------------------------------------------------ loading the level */}
    {state.scene && !view && <section className="nv-panel" role="status"><p>{failed ? 'No se pudo cargar este nivel. Revisa la conexión y vuelve a intentarlo.' : 'Cargando la escena…'}</p>
      <button type="button" className="nv-secondary" onClick={close}>Volver a la plaza</button></section>}

    {/* ------------------------------------------------ conversation card */}
    {view && <section className="nv-card" aria-labelledby="nv-card-h" data-scene={view.id} data-ended={view.ended ? 'true' : 'false'} onKeyDown={onCardKey}>
      <header className="nv-card-head">
        <p><span>{sceneTime(view.id)} · {view.sector}</span><em>{view.name} · {view.role}</em></p>
        <button type="button" className="nv-close" onClick={close} aria-label="Volver a la plaza">×</button>
      </header>
      <div className="nv-card-body" ref={cardRef} tabIndex={-1} aria-live="polite">
        <h2 id="nv-card-h"><Bi t={view.title} /></h2>
        <Bi t={view.line} as="p" className="nv-line" />
        <ul className="nv-dialogue">{view.dialogue.map((d, i) => <li key={i}><b>{d.who}</b><Bi t={d.line} /></li>)}</ul>
        <Bi t={view.ask} as="p" className="nv-ask" />
        {!view.chosen ? <>
          <p className="nv-say">Elige una respuesta y dila en voz alta.</p>
          <ol className="nv-options">{view.options.map((o, i) => <li key={i}><button type="button" onClick={() => setState(s => choose(s, i))}><kbd>{LETTERS[i]}</kbd><Bi t={o.say} /></button></li>)}</ol>
        </> : <div className="nv-said">
          <p className="nv-chosen"><span>Tú</span><Bi t={view.chosen.say} /></p>
          <Bi t={view.chosen.reply} as="p" className="nv-reply" />
          <Bi t={view.chosen.end} as="p" className="nv-end" />
          {view.note && <p className="nv-wrote"><span>Cuelgas un papel en el muro de los deseos</span>{view.note.es}{a0 && <small lang="en">{view.note.en}</small>}</p>}
        </div>}
        {view.log && <section className="nv-toast" aria-labelledby="nv-log-h">
          <h3 id="nv-log-h">El muro de los deseos · lo que Maite lee antes de las uvas</h3>
          {view.log.length === 0 ? <p>El tendedero está vacío: Maite no tiene nada que leer. Juega los otros círculos y vuelve; el muro se llena con lo que haces esta noche.</p>
            : <ol>{view.log.map((n, i) => <li key={i}>{n.es}{a0 && <small lang="en">{n.en}</small>}</li>)}</ol>}
          <p className="nv-toast-end">Edificio Aurora · azotea, 23:59. Doce uvas en cada vaso.</p>
          <p className="nv-toast-tip">Léelo en voz alta, despacio, como si fueras Maite en el escenario. {logAll.length < 17 && `Faltan ${17 - logAll.length} papeles.`}</p>
        </section>}
        {view.ended && <section className="nv-talk" aria-labelledby="nv-talk-h">
          <h3 id="nv-talk-h">Ahora, conversación</h3>
          <ol>{view.talk.map((q, i) => <li key={i} className={i === talkAt ? 'is-now' : undefined}><button type="button" onClick={() => setTalkAt(i)}><Bi t={q} /></button></li>)}</ol>
          <div className="nv-row">
            <button type="button" className="nv-secondary" disabled={talkAt === 0} onClick={() => setTalkAt(t => Math.max(0, t - 1))}>← Anterior</button>
            <button type="button" className="nv-secondary" disabled={talkAt === view.talk.length - 1} onClick={() => setTalkAt(t => Math.min(view.talk.length - 1, t + 1))}>Siguiente pregunta →</button>
          </div>
        </section>}
        {vocab && <details className="nv-words" open={view.ended}>
          <summary>Palabras de la escena</summary>
          <ul>{view.words.map(w => <li key={plain(w)}><Bi t={w} /></li>)}</ul>
        </details>}
      </div>
      <footer className="nv-card-foot">
        {view.chosen && <button type="button" className="nv-secondary" onClick={() => setState(s => undo(s))}>← Otra respuesta</button>}
        <button type="button" className={view.ended ? 'nv-primary' : 'nv-secondary'} onClick={close}>{view.ended ? (view.id === FINAL ? '¡Que suenen las doce!' : 'Seguir por la noche') : 'Volver a la plaza'} <kbd>Esc</kbd></button>
        <label className="nv-toggle"><input type="checkbox" checked={vocab} onChange={e => setVocab(e.target.checked)} /> Vocabulario</label>
      </footer>
    </section>}
  </main>;
}
