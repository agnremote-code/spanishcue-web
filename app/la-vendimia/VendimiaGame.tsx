'use client';

// La vendimia · the lesson around the 3D winery: title screen with the level
// and the mode, the HUD (where you are, the clock of the day and the storm,
// progress, map, sound), the book of the winery that your answers write, the
// conversation card (situation, dialogue, three answers with their
// consequence, five questions for the student) and the listening card shared
// with the other 3D worlds. Both modes live in the same world: switching
// never leaves it. The scenes of each level are loaded when needed. Without
// WebGL the circles open from a list.
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { ALMENDROS, ANNOUNCEMENTS, BOUNDS, CABINS, FURNITURE, HILL, KITCHEN, LAGAR, OLD_VINES, PATIO, PERGOLA, SCENES, SECTORS, SHED, TRACK, VINE_ROWS, WINERY, sceneById } from './layout.mjs';
import { LEVELS, loadLevel } from './levels.mjs';
import type { LevelContent, Text } from './levels.d.mts';
import { CAST, DAY, STORY, dayClock, sceneTime, stormPhase } from './story.mjs';
import { FINAL, STORAGE_KEY, choose, closeScene, createState, doneFor, invitadoById, logFor, normaliseLevel, openScene, progress, resetLevel, restore, sceneView, serialise, setLevel, undo } from './engine.mjs';
import { ListeningBadge, ListeningCard, ModeSwitch, useListeningDone, useListeningMode } from '../escucha-3d/Escucha';
import { createAmbience, type Ambience } from './ambience';
import { setShoutMuted } from '../escucha-3d/shout';
import type { Pose } from './World3D';
import './vendimia.css';
import MusicVolume, { useMusicVolume } from '../escucha-3d/MusicVolume';

const World3D = dynamic(() => import('./World3D'), { ssr: false, loading: () => <div className="vd-loading">Llegando a la Bodega Tres Lunas…</div> });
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
  return <Tag className={className}>{t.es}<small className="vd-en" lang="en">{t.en}</small></Tag>;
}
const plain = (t: Text) => typeof t === 'string' ? t : t.es;

// The map of the valley: the vine rows, the track, the old vines, the
// shepherd's hill, the fence of Los Almendros, the winery, the press, the
// kitchen, the long table, the shed, the pickers' cabins, the circles and you.
const SMALL = FURNITURE.filter(f => ['cabin', 'tractor', 'trailer', 'press', 'longtable'].includes(f.type));
function MiniMap({ pose, done, onOpen }: { pose: Pose | null; done: string[]; onOpen: (id: string) => void }) {
  const b = BOUNDS;
  const rect = (r: { x0: number; x1: number; z0: number; z1: number }, cls: string, key?: string | number) => <rect key={key} x={r.x0} y={r.z0} width={r.x1 - r.x0} height={r.z1 - r.z0} className={cls} />;
  return <svg className="vd-map" viewBox={`${b.minX - 1} ${b.minZ - 1} ${b.maxX - b.minX + 2} ${b.maxZ - b.minZ + 2}`} role="img" aria-label="Mapa de la bodega y las viñas">
    <rect x={b.minX - 1} y={b.minZ - 1} width={b.maxX - b.minX + 2} height={b.maxZ - b.minZ + 2} className="vd-map-field" />
    {rect(HILL, 'vd-map-hill')}
    {rect(ALMENDROS, 'vd-map-almond')}
    {rect(OLD_VINES, 'vd-map-old')}
    {VINE_ROWS.map((v, i) => <line key={i} x1={v.x} y1={v.z0} x2={v.x} y2={v.z1} className="vd-map-row" />)}
    {rect(TRACK, 'vd-map-track')}
    {rect(PATIO, 'vd-map-patio')}
    {rect(PERGOLA, 'vd-map-pergola')}
    {rect(WINERY, 'vd-map-house')}
    {rect(LAGAR, 'vd-map-room')}
    {rect(KITCHEN, 'vd-map-room')}
    {rect(SHED, 'vd-map-room')}
    {rect(CABINS, 'vd-map-patio')}
    {SMALL.map((f, i) => <rect key={i} x={f.x - f.w / 2} y={f.z - f.d / 2} width={f.w} height={f.d} rx={0.4} className="vd-map-thing" />)}
    {SCENES.map(s => <circle key={s.id} cx={s.spot.x} cy={s.spot.z} r={2.4} className={done.includes(s.id) ? 'vd-map-done' : 'vd-map-spot'} onClick={() => onOpen(s.id)}><title>{s.sector}</title></circle>)}
    {pose && <g transform={`translate(${pose.x} ${pose.z}) rotate(${-pose.heading * 180 / Math.PI}) scale(1.4)`}><path d="M0 2.6 L1.8 -1.6 L0 -0.6 L-1.8 -1.6 Z" className="vd-map-me" /></g>}
  </svg>;
}

// This year's page of the book of the winery, written by your answers.
function BookPage({ state, open, onToggle }: { state: State; open: boolean; onToggle: () => void }) {
  const lines = logFor(state);
  const a0 = state.level === 'A0';
  const last = lines.slice(-2);
  return <button type="button" className={open ? 'vd-notes is-open' : 'vd-notes'} onClick={onToggle} aria-expanded={open} aria-label={`El libro de la bodega: ${lines.length} líneas`}>
    <span className="vd-notes-title">El libro de la bodega · la página de este año</span>
    {lines.length === 0 && <em>La página de este año está en blanco. Cada cosa que haces hoy escribe una línea.</em>}
    <ul>{(open ? lines : last).map(n => <li key={n.id}>{n.line.es}{a0 && <small lang="en">{n.line.en}</small>}</li>)}</ul>
    {!open && lines.length > 2 && <small className="vd-notes-more">y {lines.length - 2} más…</small>}
  </button>;
}

export default function VendimiaGame() {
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
  const [mode, setMode] = useListeningMode('vendimia');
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
  const [heard, markHeard] = useListeningDone('vendimia', state.level);
  const sector = pose ? SECTORS.find(s => s.id === pose.sector) : null;
  const heardHere = mode === 'escucha' ? heard : done;
  // The day moves on, and the storm comes closer, with every circle of the mode you are playing.
  // While a circle is open the clock shows that circle's own time, so the HUD agrees with its text.
  const openId = mode === 'escucha' ? null : state.scene?.id;
  const clock = (openId && sceneTime(openId)) || dayClock(heardHere);
  const sky = stormPhase(heardHere);

  // Ambient sound: per sector, ducked while a card or a listening is open.
  useEffect(() => { ambience.current = createAmbience(); return () => { ambience.current?.dispose(); ambience.current = null; }; }, []);
  useEffect(() => { ambience.current?.setKind(sector?.sound ?? null); }, [sector?.sound]);
  useEffect(() => { ambience.current?.setSky(sky); }, [sky]);
  useEffect(() => { ambience.current?.setMuted(!sound); setShoutMuted(!sound); }, [sound]);
  useEffect(() => { ambience.current?.setVolume(musicVolume); }, [musicVolume]);
  const [voice, setVoice] = useState(false);
  useEffect(() => { ambience.current?.duck(voice ? 0.05 : state.scene || listenAt !== undefined ? 0.3 : 1); }, [state.scene, listenAt, voice]);
  const onAudio = useCallback((playing: boolean) => setVoice(playing), []);
  const onThunder = useCallback((k: number) => ambience.current?.thunder(k), []);
  // The valley radio and the winery megaphone: a new message about every 60 seconds.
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

  return <main className="vd" data-level={state.level} data-mode={mode} data-busy={busy || undefined}>
    {ready && has3d && <World3D level={state.level} sceneId={state.scene?.id ?? (listenAt && sceneById(listenAt) ? listenAt : null)} mood={view?.mood ?? null}
      done={heardHere} paused={!entered || list || map || listenAt !== undefined} intro={!entered}
      onSpot={open} onNear={setNear} onPose={setPose} onFail={() => setHas3d(false)} onThunder={onThunder}
      personId={personId} onPerson={meet} sky={sky} />}
    {ready && !has3d && <div className="vd-flat" aria-hidden="true" />}

    {/* ------------------------------------------------ title */}
    {!entered && <section className="vd-title" aria-labelledby="vd-title-h">
      <div className="vd-title-card">
        <p className="vd-kicker">{DAY.bodega} · {DAY.valley} · {DAY.sierra}</p>
        <h1 id="vd-title-h">La vendimia</h1>
        <p className="vd-tagline">Último día de la vendimia en la Bodega Tres Lunas. A las siete de la mañana quedan cuatro hectáreas de uva en las cepas, y la radio dice que a las ocho de la tarde llega una tormenta. Hoy vienes a echar una mano. Don Fermín tiene 84 años y no quiere jubilarse; su hija Inés tiene en la mesa un contrato para vender la bodega y debe firmarlo, o no, antes de las nueve.</p>
        <p className="vd-lede">Una bodega familiar entera bajo la sierra: el patio, las hileras en la ladera, la viña vieja, la loma del pastor, el lagar con su prensa de 1952, la nave de las barricas, la sala de catas, el despacho, la cocina de campo, la mesa larga, el cobertizo de los tractores y las casetas de los temporeros. Dieciocho círculos blancos con alguien que tiene un problema hoy (un sumiller sin olfato, un anillo perdido en una caja de uva, un niño que quiere pisar la uva, un tractor de 1974 que no arranca) y diecisiete personas más. Cada respuesta escribe una línea en el libro de la bodega.</p>
        <p className="vd-label">Elige el nivel</p>
        <div className="vd-levels" role="radiogroup" aria-label="Nivel">
          {LEVELS.map(l => <button key={l.id} type="button" role="radio" aria-checked={state.level === l.id} className={state.level === l.id ? 'is-on' : undefined} onClick={() => setState(s => setLevel(s, l.id))}>
            <b>{l.label}</b><small>{l.hint}</small>
          </button>)}
        </div>
        <ModeSwitch mode={mode} onChange={setMode} />
        <p className="vd-note">{mode === 'escucha'
          ? 'Comprensión auditiva: en cada círculo escuchas lo que pasa en la bodega (la radio del valle, la cuadrilla, la cocina, el lagar), con voces de distintos países. Escuchar, elegir, responder, completar y leer.'
          : 'Conversación: en cada círculo lees la situación, eliges qué decir, ves la consecuencia y después respondes cinco preguntas sobre tu vida.'}</p>
        <button type="button" className="vd-enter" onClick={enter}>Entrar a la bodega</button>
        <p className="vd-help">Camina con las flechas o WASD. Espacio para saltar, Shift para correr, N para el nitro. Arrastra para mirar. Párate en un círculo blanco o pulsa E. Con E también hablas con cualquier persona de la bodega.</p>
      </div>
    </section>}

    {/* ------------------------------------------------ HUD */}
    {entered && <header className="vd-hud">
      <div className="vd-where"><span>{DAY.bodega}</span><b>{sector?.name ?? 'La bodega'}</b></div>
      <div className="vd-night"><span className="vd-clock" aria-label={`Hora: ${clock}. La tormenta llega a las ${DAY.storm}.`}>{clock}</span><small className="vd-storm">{sky >= 2 ? 'Tormenta' : `Tormenta ${DAY.storm}`}</small></div>
      <div className="vd-hud-right">
        <span className="vd-progress">{mode === 'escucha' ? `${heard.length} de ${count.total} escuchas` : `${count.done} de ${count.total} escenas`} · {levelInfo.label}</span>
        <ModeSwitch mode={mode} onChange={switchMode} className="vd-mode" />
        <button type="button" onClick={() => setMap(m => !m)} aria-pressed={map}>Mapa</button>
        <button type="button" onClick={() => mode === 'escucha' ? setListenAt(null) : setList(true)}>{mode === 'escucha' ? 'Escuchas' : 'Escenas'}</button>
        <MusicVolume sound={sound} onSound={setSound} volume={musicVolume} onVolume={setMusicVolume} />
        <button type="button" onClick={() => setEntered(false)}>Nivel</button>
      </div>
    </header>}
    {entered && mode !== 'escucha' && !busy && !list && !map && <BookPage state={state} open={logOpen} onToggle={() => setLogOpen(o => !o)} />}
    {entered && !busy && !list && <aside className={map ? 'vd-mapbox is-big' : 'vd-mapbox'} onClick={() => !map && setMap(true)}>
      <MiniMap pose={pose} done={heardHere} onOpen={(id) => map && open(id)} />
      {map && <p>Toca un círculo para abrir su escena. <button type="button" className="vd-secondary" onClick={(e) => { e.stopPropagation(); setMap(false); }}>Cerrar mapa</button></p>}
    </aside>}

    {announce && <p className="vd-announce" role="status"><span aria-hidden="true">📢</span><span>{announce}</span></p>}

    {entered && mode === 'escucha' && listenAt === undefined && !state.scene && <ListeningBadge game="vendimia" done={heard} onList={() => setListenAt(null)} />}
    {listenAt !== undefined && <ListeningCard game="vendimia" level={state.level} spot={listenAt} done={heard} onDone={markHeard} onClose={() => setListenAt(undefined)} onAudio={onAudio} />}
    {entered && !busy && !list && !map && near && <div className="vd-prompt" role="status">
      {nearScene ? <button type="button" onClick={() => open(nearScene.id)}><kbd>E</kbd>{mode === 'escucha' ? `Escuchar · ${nearScene.sector}` : `Hablar con ${nearWho?.name ?? ''}`}</button>
        : nearGuest ? <button type="button" onClick={() => setPersonId(near.id)}><kbd>E</kbd>{`Hablar con ${nearGuest.name}`}</button> : null}
    </div>}
    {entered && mode !== 'escucha' && !busy && !near && !list && !map && done.length === 0 && <p className="vd-hint">Los círculos blancos son las escenas. Empieza aquí, en el patio: Inés y su padre te esperan junto al pozo.</p>}

    {/* ------------------------------------------------ anyone at the winery */}
    {guest && <section className="vd-panel vd-person" aria-labelledby="vd-person-h">
      <p className="vd-kicker">{guest.who.es}{a0 && <small lang="en"> · {guest.who.en}</small>}</p>
      <h2 id="vd-person-h">{guest.name}</h2>
      {band === 'basic' ? <>
        <p className="vd-person-say">«{guest.basic.es}»</p>
        {a0 && <p className="vd-person-en" lang="en">{guest.basic.en}</p>}
        <p className="vd-person-ask"><b>{guest.name}:</b> {guest.basicAsk.es}</p>
        {a0 && <p className="vd-person-en" lang="en">{guest.basicAsk.en}</p>}
      </> : <>
        <p className="vd-person-say">«{band === 'mid' ? guest.mid : guest.high}»</p>
        <p className="vd-person-ask"><b>{guest.name}:</b> {band === 'mid' ? guest.midAsk : guest.highAsk}</p>
      </>}
      <p className="vd-person-tip">Respóndele en voz alta.</p>
      <button type="button" className="vd-secondary" onClick={() => setPersonId(null)}>Seguir caminando <kbd>Esc</kbd></button>
    </section>}

    {/* ------------------------------------------------ scene list (teacher navigation) */}
    {(list || (ready && !has3d && entered && !state.scene && listenAt === undefined)) && <section className="vd-panel vd-list" aria-labelledby="vd-list-h">
      <h2 id="vd-list-h">Escenas · {levelInfo.label}</h2>
      <ol>{STORY.map(s => <li key={s.id}>
        <button type="button" className={heardHere.includes(s.id) ? 'is-done' : undefined} onClick={() => open(s.id)}>
          <span>{s.sector}</span><small>{CAST[s.cast[0]].full}</small>{heardHere.includes(s.id) && <i aria-label="hecha">✓</i>}
        </button>
      </li>)}</ol>
      <div className="vd-row">
        {has3d && <button type="button" className="vd-secondary" onClick={() => setList(false)}>Volver a la bodega</button>}
        <button type="button" className="vd-secondary" onClick={() => setState(s => resetLevel(s))}>Empezar el nivel de nuevo</button>
      </div>
    </section>}

    {/* ------------------------------------------------ loading the level */}
    {state.scene && !view && <section className="vd-panel" role="status"><p>{failed ? 'No se pudo cargar este nivel. Revisa la conexión y vuelve a intentarlo.' : 'Cargando la escena…'}</p>
      <button type="button" className="vd-secondary" onClick={close}>Volver a la bodega</button></section>}

    {/* ------------------------------------------------ conversation card */}
    {view && <section className="vd-card" aria-labelledby="vd-card-h" data-scene={view.id} data-ended={view.ended ? 'true' : 'false'} onKeyDown={onCardKey}>
      <header className="vd-card-head">
        <p><span>{view.sector}</span><em>{view.name} · {view.role}</em></p>
        <button type="button" className="vd-close" onClick={close} aria-label="Volver a la bodega">×</button>
      </header>
      <div className="vd-card-body" ref={cardRef} tabIndex={-1} aria-live="polite">
        <h2 id="vd-card-h"><Bi t={view.title} /></h2>
        <Bi t={view.line} as="p" className="vd-line" />
        <ul className="vd-dialogue">{view.dialogue.map((d, i) => <li key={i}><b>{d.who}</b><Bi t={d.line} /></li>)}</ul>
        <Bi t={view.ask} as="p" className="vd-ask" />
        {!view.chosen ? <>
          <p className="vd-say">Elige una respuesta y dila en voz alta.</p>
          <ol className="vd-options">{view.options.map((o, i) => <li key={i}><button type="button" onClick={() => setState(s => choose(s, i))}><kbd>{LETTERS[i]}</kbd><Bi t={o.say} /></button></li>)}</ol>
        </> : <div className="vd-said">
          <p className="vd-chosen"><span>Tú</span><Bi t={view.chosen.say} /></p>
          <Bi t={view.chosen.reply} as="p" className="vd-reply" />
          <Bi t={view.chosen.end} as="p" className="vd-end" />
          {view.note && <p className="vd-wrote"><span>Escribes en el libro de la bodega</span>{view.note.es}{a0 && <small lang="en">{view.note.en}</small>}</p>}
        </div>}
        {view.log && <section className="vd-toast" aria-labelledby="vd-log-h">
          <h3 id="vd-log-h">El libro de la bodega · la página de este año</h3>
          {view.log.length === 0 ? <p>La página está en blanco: Don Fermín cierra el libro sin leer nada. Juega los otros círculos y vuelve; la página se escribe con lo que haces hoy.</p>
            : <ol>{view.log.map((n, i) => <li key={i}>{n.es}{a0 && <small lang="en">{n.en}</small>}</li>)}</ol>}
          <p className="vd-toast-end">Bodega Tres Lunas · última caja en el lagar, 20:00. La lluvia puede llegar.</p>
          <p className="vd-toast-tip">Léela en voz alta, despacio, como si fueras Don Fermín. {logAll.length < 17 && `Faltan ${17 - logAll.length} líneas.`}</p>
        </section>}
        {view.ended && <section className="vd-talk" aria-labelledby="vd-talk-h">
          <h3 id="vd-talk-h">Ahora, conversación</h3>
          <ol>{view.talk.map((q, i) => <li key={i} className={i === talkAt ? 'is-now' : undefined}><button type="button" onClick={() => setTalkAt(i)}><Bi t={q} /></button></li>)}</ol>
          <div className="vd-row">
            <button type="button" className="vd-secondary" disabled={talkAt === 0} onClick={() => setTalkAt(t => Math.max(0, t - 1))}>← Anterior</button>
            <button type="button" className="vd-secondary" disabled={talkAt === view.talk.length - 1} onClick={() => setTalkAt(t => Math.min(view.talk.length - 1, t + 1))}>Siguiente pregunta →</button>
          </div>
        </section>}
        {vocab && <details className="vd-words" open={view.ended}>
          <summary>Palabras de la escena</summary>
          <ul>{view.words.map(w => <li key={plain(w)}><Bi t={w} /></li>)}</ul>
        </details>}
      </div>
      <footer className="vd-card-foot">
        {view.chosen && <button type="button" className="vd-secondary" onClick={() => setState(s => undo(s))}>← Otra respuesta</button>}
        <button type="button" className={view.ended ? 'vd-primary' : 'vd-secondary'} onClick={close}>{view.ended ? (view.id === FINAL ? 'Cerrar el libro' : 'Seguir por la bodega') : 'Volver a la bodega'} <kbd>Esc</kbd></button>
        <label className="vd-toggle"><input type="checkbox" checked={vocab} onChange={e => setVocab(e.target.checked)} /> Vocabulario</label>
      </footer>
    </section>}
  </main>;
}
