'use client';

// Sábado en el mercado · the lesson around the 3D market: title screen with
// the level and the mode, the HUD (where you are, the clock of the morning
// until the shutter comes down at two, progress, map, sound), the counter
// notebook that your answers write, the
// conversation card (situation, dialogue, three answers with their
// consequence, five questions for the student) and the listening card shared
// with the other 3D worlds. Both modes live in the same world: switching
// never leaves it. The scenes of each level are loaded when needed. Without
// WebGL the circles open from a list.
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { ANNOUNCEMENTS, BAR, BOUNDS, CALLE, FURNITURE, MUELLE, NAVE, OFICINA, PATIO, SCENES, SECTORS, WALLS, sceneById } from './layout.mjs';
import { LEVELS, loadLevel } from './levels.mjs';
import type { LevelContent, Text } from './levels.d.mts';
import { CAST, DAY, STORY, crowdLevel, dayClock, dayPhase, sceneTime } from './story.mjs';
import { FINAL, STORAGE_KEY, choose, closeScene, createState, doneFor, invitadoById, logFor, normaliseLevel, openScene, progress, resetLevel, restore, sceneView, serialise, setLevel, undo } from './engine.mjs';
import { ListeningBadge, ListeningCard, ModeSwitch, useListeningDone, useListeningMode } from '../escucha-3d/Escucha';
import { createAmbience, type Ambience } from './ambience';
import { setShoutMuted } from '../escucha-3d/shout';
import type { Pose } from './World3D';
import './mercado.css';
import MusicVolume, { useMusicVolume } from '../escucha-3d/MusicVolume';
import Portada3D, { Controles3D } from '../escucha-3d/Portada3D';

const World3D = dynamic(() => import('./World3D'), { ssr: false, loading: () => <div className="mc-loading">Subiendo las persianas del Mercado Central…</div> });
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
  return <Tag className={className}>{t.es}<small className="mc-en" lang="en">{t.en}</small></Tag>;
}
const plain = (t: Text) => typeof t === 'string' ? t : t.es;

// The map of the market: the street, the hall with its stalls, the bar in
// the middle, the loading dock, the office, the circles and you.
const SMALL = FURNITURE.filter(f => ['stall', 'bar', 'coldroom', 'car', 'truck'].includes(f.type));
const INNER = (WALLS as [number, number, number, number, string][]).filter(w => w[4] === 'glass');
function MiniMap({ pose, done, onOpen }: { pose: Pose | null; done: string[]; onOpen: (id: string) => void }) {
  const b = BOUNDS;
  const rect = (r: { x0: number; x1: number; z0: number; z1: number }, cls: string, key?: string | number) => <rect key={key} x={r.x0} y={r.z0} width={r.x1 - r.x0} height={r.z1 - r.z0} className={cls} />;
  return <svg className="mc-map" viewBox={`${b.minX - 1} ${b.minZ - 1} ${b.maxX - b.minX + 2} ${b.maxZ - b.minZ + 2}`} role="img" aria-label="Mapa del mercado y de la calle">
    <rect x={b.minX - 1} y={b.minZ - 1} width={b.maxX - b.minX + 2} height={b.maxZ - b.minZ + 2} className="mc-map-field" />
    {rect(CALLE, 'mc-map-plaza')}
    {rect(PATIO, 'mc-map-queue')}
    {rect(NAVE, 'mc-map-palace')}
    {rect(BAR, 'mc-map-court')}
    {rect(MUELLE, 'mc-map-roof')}
    {rect(OFICINA, 'mc-map-room')}
    {INNER.map((w, i) => <line key={i} x1={w[0]} y1={w[1]} x2={w[2]} y2={w[3]} className="mc-map-wall" />)}
    {SMALL.map((f, i) => <rect key={i} x={f.x - f.w / 2} y={f.z - f.d / 2} width={f.w} height={f.d} rx={0.3} className="mc-map-thing" />)}
    {SCENES.map(s => <circle key={s.id} cx={s.spot.x} cy={s.spot.z} r={2.2} className={done.includes(s.id) ? 'mc-map-done' : 'mc-map-spot'} onClick={() => onOpen(s.id)}><title>{s.sector}</title></circle>)}
    {pose && <g transform={`translate(${pose.x} ${pose.z}) rotate(${-pose.heading * 180 / Math.PI}) scale(1.4)`}><path d="M0 2.6 L1.8 -1.6 L0 -0.6 L-1.8 -1.6 Z" className="mc-map-me" /></g>}
  </svg>;
}

// Today's page of the counter notebook, written by your answers.
function BookPage({ state, open, onToggle }: { state: State; open: boolean; onToggle: () => void }) {
  const lines = logFor(state);
  const a0 = state.level === 'A0';
  const last = lines.slice(-2);
  return <button type="button" className={open ? 'mc-notes is-open' : 'mc-notes'} onClick={onToggle} aria-expanded={open} aria-label={`El cuaderno del mostrador: ${lines.length} líneas`}>
    <span className="mc-notes-title">El cuaderno del mostrador · la página de hoy</span>
    {lines.length === 0 && <em>La página de hoy está en blanco. Cada cosa que haces esta mañana escribe una línea.</em>}
    <ul>{(open ? lines : last).map(n => <li key={n.id}>{n.line.es}{a0 && <small lang="en">{n.line.en}</small>}</li>)}</ul>
    {!open && lines.length > 2 && <small className="mc-notes-more">y {lines.length - 2} más…</small>}
  </button>;
}

export default function MercadoGame() {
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
  const [mode, setMode] = useListeningMode('mercado');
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
  const [heard, markHeard] = useListeningDone('mercado', state.level);
  const sector = pose ? SECTORS.find(s => s.id === pose.sector) : null;
  const heardHere = mode === 'escucha' ? heard : done;
  // The morning moves on towards closing time with every circle of the mode you are playing.
  // While a circle is open the clock shows that circle's own time, so the HUD agrees with its text.
  const openId = mode === 'escucha' ? null : state.scene?.id;
  const clock = (openId && sceneTime(openId)) || dayClock(heardHere);
  const sky = dayPhase(heardHere);
  const crowd = crowdLevel(heardHere);

  // Ambient sound: per sector, ducked while a card or a listening is open.
  useEffect(() => { ambience.current = createAmbience(); return () => { ambience.current?.dispose(); ambience.current = null; }; }, []);
  useEffect(() => { ambience.current?.setKind(sector?.sound ?? null); }, [sector?.sound]);
  useEffect(() => { ambience.current?.setSky(sky, crowd); }, [sky, crowd]);
  useEffect(() => { ambience.current?.setMuted(!sound); setShoutMuted(!sound); }, [sound]);
  useEffect(() => { ambience.current?.setVolume(musicVolume); }, [musicVolume]);
  const [voice, setVoice] = useState(false);
  useEffect(() => { ambience.current?.duck(voice ? 0.05 : state.scene || listenAt !== undefined ? 0.3 : 1); }, [state.scene, listenAt, voice]);
  const onAudio = useCallback((playing: boolean) => setVoice(playing), []);
  // The public address of the market: a new announcement about every 60 seconds.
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

  return <main className="mc" data-level={state.level} data-mode={mode} data-busy={busy || undefined}>
    {ready && has3d && <World3D level={state.level} sceneId={state.scene?.id ?? (listenAt && sceneById(listenAt) ? listenAt : null)} mood={view?.mood ?? null}
      done={heardHere} paused={!entered || list || map || listenAt !== undefined} intro={!entered}
      onSpot={open} onNear={setNear} onPose={setPose} onFail={() => setHas3d(false)}
      personId={personId} onPerson={meet} sky={sky} crowd={crowd} />}
    {ready && !has3d && <div className="mc-flat" style={{ backgroundImage: 'linear-gradient(rgba(5,7,15,.55), rgba(5,7,15,.85)), url("/sabado-en-el-mercado/portada.webp")', backgroundSize: 'cover', backgroundPosition: 'center' }}><p style={{ position: 'absolute', left: 0, right: 0, bottom: 14, margin: 0, padding: '0 1rem', textAlign: 'center', color: '#eef2f3', fontSize: '.85rem', opacity: .85 }}>Modo 2D: tu navegador no tiene el 3D activo. La clase funciona igual: elige una escena. Para ver el 3D, activa la aceleración por hardware (en Chrome: chrome://settings/system) y reinicia el navegador.</p></div>}

    {/* ------------------------------------------------ title */}
    {!entered && <Portada3D cover="/sabado-en-el-mercado/portada.webp" kicker={`${DAY.mercado} · 06:30–14:00`} title="Sábado en el mercado"
      hook="El mercado cumple ciento veinte años: sesenta puestos, dieciocho historias y tú ayudando a la administradora."
      levels={LEVELS} level={state.level} onLevel={id => setState(s => setLevel(s, id as typeof s.level))}
      mode={<ModeSwitch mode={mode} onChange={setMode} />} enterLabel="Entrar al mercado" onEnter={enter}
      help={<><p>{mode === 'escucha' ? 'En cada círculo blanco escuchas lo que pasa en el mercado y respondes.' : 'En cada círculo blanco alguien tiene un problema: eliges qué decir, ves la consecuencia y hablas de tu vida.'}</p><Controles3D /></>} />}

    {/* ------------------------------------------------ HUD */}
    {entered && <header className="mc-hud">
      <div className="mc-where"><span>{DAY.mercado}</span><b>{sector?.name ?? 'La calle del mercado'}</b></div>
      <div className="mc-day"><span className="mc-clock" aria-label={`Hora: ${clock}. La persiana baja a las ${DAY.close}.`}>{clock}</span><small className="mc-storm">{sky >= 2 ? 'Cerrado' : `Cierre ${DAY.close}`}</small></div>
      <div className="mc-hud-right">
        <span className="mc-progress">{mode === 'escucha' ? `${heard.length} de ${count.total} escuchas` : `${count.done} de ${count.total} escenas`} · {levelInfo.label}</span>
        <ModeSwitch mode={mode} onChange={switchMode} className="mc-mode" />
        <button type="button" onClick={() => setMap(m => !m)} aria-pressed={map}>Mapa</button>
        <button type="button" onClick={() => mode === 'escucha' ? setListenAt(null) : setList(true)}>{mode === 'escucha' ? 'Escuchas' : 'Escenas'}</button>
        <MusicVolume sound={sound} onSound={setSound} volume={musicVolume} onVolume={setMusicVolume} />
        <button type="button" onClick={() => setEntered(false)}>Nivel</button>
      </div>
    </header>}
    {entered && mode !== 'escucha' && !busy && !list && !map && <BookPage state={state} open={logOpen} onToggle={() => setLogOpen(o => !o)} />}
    {entered && !busy && !list && <aside className={map ? 'mc-mapbox is-big' : 'mc-mapbox'} onClick={() => !map && setMap(true)}>
      <MiniMap pose={pose} done={heardHere} onOpen={(id) => map && open(id)} />
      {map && <p>Toca un círculo para abrir su escena. <button type="button" className="mc-secondary" onClick={(e) => { e.stopPropagation(); setMap(false); }}>Cerrar mapa</button></p>}
    </aside>}

    {announce && <p className="mc-announce" role="status"><span aria-hidden="true">📢</span><span>{announce}</span></p>}

    {entered && mode === 'escucha' && listenAt === undefined && !state.scene && <ListeningBadge game="mercado" done={heard} onList={() => setListenAt(null)} />}
    {listenAt !== undefined && <ListeningCard game="mercado" level={state.level} spot={listenAt} done={heard} onDone={markHeard} onClose={() => setListenAt(undefined)} onAudio={onAudio} />}
    {entered && !busy && !list && !map && near && <div className="mc-prompt" role="status">
      {nearScene ? <button type="button" onClick={() => open(nearScene.id)}><kbd>E</kbd>{mode === 'escucha' ? `Escuchar · ${nearScene.sector}` : `Hablar con ${nearWho?.name ?? ''}`}</button>
        : nearGuest ? <button type="button" onClick={() => setPersonId(near.id)}><kbd>E</kbd>{`Hablar con ${nearGuest.name}`}</button> : null}
    </div>}
    {entered && mode !== 'escucha' && !busy && !near && !list && !map && done.length === 0 && <p className="mc-hint">Los círculos blancos son las escenas. Empieza en la entrada: Rosario te espera bajo el reloj.</p>}

    {/* ------------------------------------------------ anyone at the market */}
    {guest && <section className="mc-panel mc-person" aria-labelledby="mc-person-h">
      <p className="mc-kicker">{guest.who.es}{a0 && <small lang="en"> · {guest.who.en}</small>}</p>
      <h2 id="mc-person-h">{guest.name}</h2>
      {band === 'basic' ? <>
        <p className="mc-person-say">«{guest.basic.es}»</p>
        {a0 && <p className="mc-person-en" lang="en">{guest.basic.en}</p>}
        <p className="mc-person-ask"><b>{guest.name}:</b> {guest.basicAsk.es}</p>
        {a0 && <p className="mc-person-en" lang="en">{guest.basicAsk.en}</p>}
      </> : <>
        <p className="mc-person-say">«{band === 'mid' ? guest.mid : guest.high}»</p>
        <p className="mc-person-ask"><b>{guest.name}:</b> {band === 'mid' ? guest.midAsk : guest.highAsk}</p>
      </>}
      <p className="mc-person-tip">Respóndele en voz alta.</p>
      <button type="button" className="mc-secondary" onClick={() => setPersonId(null)}>Seguir caminando <kbd>Esc</kbd></button>
    </section>}

    {/* ------------------------------------------------ scene list (teacher navigation) */}
    {(list || (ready && !has3d && entered && !state.scene && listenAt === undefined)) && <section className="mc-panel mc-list" aria-labelledby="mc-list-h">
      <h2 id="mc-list-h">Escenas · {levelInfo.label}</h2>
      <ol>{STORY.map(s => <li key={s.id}>
        <button type="button" className={heardHere.includes(s.id) ? 'is-done' : undefined} onClick={() => open(s.id)}>
          <span>{s.sector}</span><small>{CAST[s.cast[0]].full}</small>{heardHere.includes(s.id) && <i aria-label="hecha">✓</i>}
        </button>
      </li>)}</ol>
      <div className="mc-row">
        {has3d && <button type="button" className="mc-secondary" onClick={() => setList(false)}>Volver al mercado</button>}
        <button type="button" className="mc-secondary" onClick={() => setState(s => resetLevel(s))}>Empezar el nivel de nuevo</button>
      </div>
    </section>}

    {/* ------------------------------------------------ loading the level */}
    {state.scene && !view && <section className="mc-panel" role="status"><p>{failed ? 'No se pudo cargar este nivel. Revisa la conexión y vuelve a intentarlo.' : 'Cargando la escena…'}</p>
      <button type="button" className="mc-secondary" onClick={close}>Volver al mercado</button></section>}

    {/* ------------------------------------------------ conversation card */}
    {view && <section className="mc-card" aria-labelledby="mc-card-h" data-scene={view.id} data-ended={view.ended ? 'true' : 'false'} onKeyDown={onCardKey}>
      <header className="mc-card-head">
        <p><span>{view.sector}</span><em>{view.name} · {view.role}</em></p>
        <button type="button" className="mc-close" onClick={close} aria-label="Volver al mercado">×</button>
      </header>
      <div className="mc-card-body" ref={cardRef} tabIndex={-1} aria-live="polite">
        <h2 id="mc-card-h"><Bi t={view.title} /></h2>
        <Bi t={view.line} as="p" className="mc-line" />
        <ul className="mc-dialogue">{view.dialogue.map((d, i) => <li key={i}><b>{d.who}</b><Bi t={d.line} /></li>)}</ul>
        <Bi t={view.ask} as="p" className="mc-ask" />
        {!view.chosen ? <>
          <p className="mc-say">Elige una respuesta y dila en voz alta.</p>
          <ol className="mc-options">{view.options.map((o, i) => <li key={i}><button type="button" onClick={() => setState(s => choose(s, i))}><kbd>{LETTERS[i]}</kbd><Bi t={o.say} /></button></li>)}</ol>
        </> : <div className="mc-said">
          <p className="mc-chosen"><span>Tú</span><Bi t={view.chosen.say} /></p>
          <Bi t={view.chosen.reply} as="p" className="mc-reply" />
          <Bi t={view.chosen.end} as="p" className="mc-end" />
          {view.note && <p className="mc-wrote"><span>Escribes en el cuaderno del mostrador</span>{view.note.es}{a0 && <small lang="en">{view.note.en}</small>}</p>}
        </div>}
        {view.log && <section className="mc-toast" aria-labelledby="mc-log-h">
          <h3 id="mc-log-h">El cuaderno del mostrador · la página de hoy</h3>
          {view.log.length === 0 ? <p>La página está en blanco: Rosario cierra el cuaderno sin leer nada. Juega los otros círculos y vuelve; la página se escribe con lo que haces esta mañana.</p>
            : <ol>{view.log.map((n, i) => <li key={i}>{n.es}{a0 && <small lang="en">{n.en}</small>}</li>)}</ol>}
          <p className="mc-toast-end">Mercado Central de Almadena · 14:00. Ciento veinte años, sesenta puestos y una persiana que baja.</p>
          <p className="mc-toast-tip">Léela en voz alta, despacio, como lo hace Rosario cada sábado. {logAll.length < 17 && `Faltan ${17 - logAll.length} líneas.`}</p>
        </section>}
        {view.ended && <section className="mc-talk" aria-labelledby="mc-talk-h">
          <h3 id="mc-talk-h">Ahora, conversación</h3>
          <ol>{view.talk.map((q, i) => <li key={i} className={i === talkAt ? 'is-now' : undefined}><button type="button" onClick={() => setTalkAt(i)}><Bi t={q} /></button></li>)}</ol>
          <div className="mc-row">
            <button type="button" className="mc-secondary" disabled={talkAt === 0} onClick={() => setTalkAt(t => Math.max(0, t - 1))}>← Anterior</button>
            <button type="button" className="mc-secondary" disabled={talkAt === view.talk.length - 1} onClick={() => setTalkAt(t => Math.min(view.talk.length - 1, t + 1))}>Siguiente pregunta →</button>
          </div>
        </section>}
        {vocab && <details className="mc-words" open={view.ended}>
          <summary>Palabras de la escena</summary>
          <ul>{view.words.map(w => <li key={plain(w)}><Bi t={w} /></li>)}</ul>
        </details>}
      </div>
      <footer className="mc-card-foot">
        {view.chosen && <button type="button" className="mc-secondary" onClick={() => setState(s => undo(s))}>← Otra respuesta</button>}
        <button type="button" className={view.ended ? 'mc-primary' : 'mc-secondary'} onClick={close}>{view.ended ? (view.id === FINAL ? 'Cerrar el cuaderno' : 'Seguir por el mercado') : 'Volver al mercado'} <kbd>Esc</kbd></button>
        <label className="mc-toggle"><input type="checkbox" checked={vocab} onChange={e => setVocab(e.target.checked)} /> Vocabulario</label>
      </footer>
    </section>}
  </main>;
}
