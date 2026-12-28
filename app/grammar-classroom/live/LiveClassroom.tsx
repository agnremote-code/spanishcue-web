'use client';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { SpanishCueBrand } from '../../SpanishCueBrand';
import { LiveBlock } from './Blocks';
import { LiveContext, UI_EN, type Mode } from './Rich';
import { blockId, LessonStoreProvider, progressOf, usePreference, useStore, useStored, type Position } from './store';
import { RestartClass } from './RestartClass';
import { StudentBar } from './StudentBar';
import type { CoursePosition } from '../curriculum';
import type { LiveLesson, StepLevel, VisualKey } from './types';
import { LEVEL_LABEL, stepLevel } from './levels';
import { FREE_WALL_ACCOUNT_LABEL, FREE_WALL_CONSENT, FREE_WALL_LOCKED_LABEL, FREE_WALL_PASS_LABEL, FREE_WALL_PLANS_LABEL, FREE_WALL_TEXT, type FreeWall } from './free-wall';
import CheckoutButton from '../../acceso/CheckoutButton';
import { trackMarketingEvent } from '../../marketing/analytics';
import { CONTINUE_CLASS_KEY, OPEN_REGISTRATION_EVENT } from '../../marketing/free-lesson-gate.mjs';
import PdfButton from './PdfButton';
import './live.css';

/** Lo difícil que es un paso de la práctica. */
function LevelTag({ level }: { level?: StepLevel }) {
  return level ? <span className="gl-step-level" data-level={level}>{LEVEL_LABEL[level]}</span> : null;
}

/** Poses the mascot uses to react to a checked answer. */
const cheer = { ok: { pose: '/brand/mascot/kneeling.webp', line: '¡Bien! Eso es.' }, retry: { pose: '/autoestudio/mascot/noting.webp', line: 'Casi. Lee la pista y prueba otra vez.' } };
const courseNumber = (sequence: number) => `Clase ${String(sequence).padStart(3, '0')}`;
const levelColors: Record<string, string> = { A0: '#2e9ed9', A1: '#30bda2', A2: '#77b94a', B1: '#f4a52d', B2: '#f1754d', C1: '#9d70d4', C2: '#374f76' };

/** One class for a live lesson and for self-study: same content, the mode only changes guidance. */
/** A Homework topic: the same class, always in self-study, with the way back to the student's Homework. */
export type HomeworkFrame = { returnTo: string; alias?: string };

export default function LiveClassroom({ lesson: served, scenes, course, homework, freeWall, pdf }: { lesson: LiveLesson; scenes?: Partial<Record<VisualKey, ReactNode>>; course?: CoursePosition; homework?: HomeworkFrame; freeWall?: FreeWall; pdf?: boolean }) {
  // A free class arrives cut at 60 % (free-wall.ts); anyone with an account, free or PRO, gets the rest
  // from the server (owner, 2026-12-21). The request repeats when the account is created on this page.
  // `at` is where the class was when the rest arrived: the whole class takes over at the same step, not back at the start.
  const [full, setFull] = useState<{ lesson: LiveLesson; at: Position } | null>(null);
  const position = useRef<Position>({ stage: 0, step: 0 });
  const keepPosition = useCallback((next: Position) => { position.current = next; }, []);
  useEffect(() => {
    if (!freeWall) return;
    let live = true;
    const load = () => {
      fetch(`/api/grammar/clase-completa?id=${freeWall.lessonId}`, { credentials: 'same-origin' })
        .then(response => response.ok ? response.json() as Promise<LiveLesson> : null)
        .then(body => { if (live && body && Array.isArray(body.stages) && body.id === freeWall.lessonId) setFull({ lesson: body, at: position.current }); })
        .catch(() => undefined);
    };
    load();
    window.addEventListener('spanishcue:session-ready', load);
    return () => { live = false; window.removeEventListener('spanishcue:session-ready', load); };
  }, [freeWall]);
  const lesson = full?.lesson ?? served;
  const wall = full ? undefined : freeWall;
  // The mode and the chosen student are this browser's preferences, outside any student's saved class.
  const [preferred, setMode] = usePreference<Mode>('mode', 'teacher');
  const mode: Mode = homework ? 'self' : preferred;
  const [student, setStudent] = usePreference<string>(`student:${lesson.id}`, '');
  const studentId = mode === 'teacher' && student ? student : null;
  return <LessonStoreProvider lessonId={lesson.id} stageIds={lesson.stages.map(s => s.id)} studentId={studentId}>
    <Classroom key={full ? 'full' : 'served'} lesson={lesson} scenes={scenes} course={course} mode={mode} setMode={setMode} studentId={studentId} setStudent={setStudent} homework={homework} wall={wall} pdf={pdf} startAt={full?.at} onMove={keepPosition} />
  </LessonStoreProvider>;
}

type ClassroomProps = { lesson: LiveLesson; scenes?: Partial<Record<VisualKey, ReactNode>>; course?: CoursePosition; mode: Mode; setMode: (mode: Mode) => void; studentId: string | null; setStudent: (id: string) => void; homework?: HomeworkFrame; wall?: FreeWall; pdf?: boolean; startAt?: Position; onMove?: (position: Position) => void };

function Classroom({ lesson, scenes, course, mode, setMode, studentId, setStudent, homework, wall, pdf, startAt, onMove }: ClassroomProps) {
  const store = useStore();
  // The whole free class takes over from the cut one at the step the visitor was on (same stages, same order).
  const [at, setAt] = useState<Position>(() => startAt && lesson.stages[startAt.stage]?.steps[startAt.step] ? startAt : { stage: 0, step: 0 });
  // At A0 the English help opens by default: the learner starts from zero.
  const [english, setEnglish] = useStored('english', lesson.level === 'A0');
  const [large, setLarge] = useStored('large', false);
  // Oculta el personaje y sus comentarios. Es de este navegador, así que vale para todas las clases.
  const [focus, setFocus] = usePreference<'on' | 'off'>('focus', 'off');
  const [menu, setMenu] = useState(false);
  const [reaction, setReaction] = useState<{ ok: boolean } | null>(null);
  const stageRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const stages = lesson.stages;
  const stage = stages[at.stage];
  const step = stage.steps[at.step];

  // A class always opens on «Entender», at the top: no remembered scroll, no URL fragments.
  const continued = useRef(Boolean(startAt && (startAt.stage > 0 || startAt.step > 0)));
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    if (window.location.hash) window.history.replaceState(null, '', window.location.pathname + window.location.search);
    // Except when the whole class has just replaced the cut one in the middle of it: the visitor stays put.
    if (!continued.current) window.scrollTo(0, 0);
  }, []);

  const go = useCallback((stageIndex: number, stepIndex = 0) => {
    const s = Math.max(0, Math.min(stages.length - 1, stageIndex));
    const p = { stage: s, step: Math.max(0, Math.min(stages[s].steps.length - 1, stepIndex)) };
    moved.current = true;
    setAt(p);
    setMenu(false);
    store.savePosition(p);
    onMove?.(p);
    document.querySelectorAll<HTMLMediaElement>('[data-live-class] audio').forEach(media => media.pause());
  }, [stages, store, onMove]);

  const forward = useCallback(() => {
    if (at.step < stage.steps.length - 1) go(at.stage, at.step + 1);
    else if (at.stage < stages.length - 1) go(at.stage + 1, 0);
  }, [at, go, stage.steps.length, stages.length]);
  const back = useCallback(() => {
    if (at.step > 0) go(at.stage, at.step - 1);
    else if (at.stage > 0) go(at.stage - 1, stages[at.stage - 1].steps.length - 1);
  }, [at, go, stages]);

  // After moving, bring the top of the step into view below the sticky bars; never jump on first load.
  useEffect(() => {
    if (!moved.current) return;
    headRef.current?.focus({ preventScroll: true });
    const panel = stageRef.current;
    if (!panel) return;
    const offset = (document.querySelector('.gl-topbar')?.getBoundingClientRect().height ?? 0) + (window.matchMedia?.('(max-width: 1020px)').matches ? (document.querySelector('.gl-nav-bar')?.getBoundingClientRect().height ?? 0) : 0) + 12;
    const top = panel.getBoundingClientRect().top;
    if (top < offset || top > window.innerHeight * 0.6) window.scrollTo({ top: window.scrollY + top - offset, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [at]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest?.('input, textarea, select, audio, [contenteditable="true"], [role="tablist"]')) return;
      if (event.key === 'ArrowRight') { event.preventDefault(); forward(); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); back(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [forward, back]);

  // The mascot answers a checked exercise for a moment, then goes back to its line.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onReact = (event: Event) => {
      setReaction({ ok: Boolean((event as CustomEvent<{ ok: boolean }>).detail?.ok) });
      clearTimeout(timer);
      timer = setTimeout(() => setReaction(null), 2600);
    };
    window.addEventListener('gl-react', onReact);
    return () => { window.removeEventListener('gl-react', onReact); clearTimeout(timer); };
  }, []);

  const progress = useMemo(() => stages.map(s => progressOf(s, store.results)), [stages, store.results]);
  const isFirst = at.stage === 0 && at.step === 0;
  const isLast = at.stage === stages.length - 1 && at.step === stage.steps.length - 1;
  const nextLabel = at.step < stage.steps.length - 1 ? stage.steps[at.step + 1].title : stages[at.stage + 1]?.label;
  const mood = reaction ? (reaction.ok ? cheer.ok : cheer.retry) : null;
  const coach = { pose: mood?.pose ?? step.mascot ?? stage.mascot, line: mood?.line ?? step.coach ?? stage.coach, mood: reaction ? (reaction.ok ? 'ok' : 'retry') : 'idle' };
  const style = { '--gl-level': levelColors[lesson.level] || '#075de7' } as CSSProperties;
  const settings = useMemo(() => ({ english, dict: lesson.english, mode, legend: lesson.legend, optionNotes: lesson.optionNotes ?? {}, go, scenes }), [english, lesson.english, mode, lesson.legend, lesson.optionNotes, go, scenes]);
  const hasEnglish = useMemo(() => Boolean(lesson.english) || JSON.stringify(lesson).includes('"en":'), [lesson]);
  /** English under the shell's own lines when EN is on (the lesson dictionary, then the interface words). */
  const en = (spanish?: string, tight = true) => { const line = english && spanish ? lesson.english?.[spanish] ?? UI_EN[spanish] : undefined; return line ? <small className={tight ? 'gl-en gl-en-tight' : 'gl-en'} lang="en">{line}</small> : null; };
  // Self-study offers to continue; a teacher's class opens for that student where they left off.
  const resume = mode === 'self' && store.resume && (store.resume.stage !== at.stage || store.resume.step !== at.step) ? store.resume : undefined;
  // Back from creating the account in the registration gate (the page reloads once the server has the
  // session): the class continues at the saved step, as the gate promises, and only that once.
  useEffect(() => {
    const target = store.resume;
    if (!store.loaded || !target || !stages[target.stage]?.steps[target.step]) return;
    try {
      if (window.sessionStorage.getItem(CONTINUE_CLASS_KEY) !== String(lesson.id)) return;
      window.sessionStorage.removeItem(CONTINUE_CLASS_KEY);
    } catch { return; }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one jump, after the saved class has loaded
    go(target.stage, target.step);
  }, [store.loaded, store.resume, stages, lesson.id, go]);
  // The wall's way on: the registration gate opens over the class when it is on the page (layout,
  // signed-out visitors); otherwise the sign-up page, and back to this class.
  const openAccount = useCallback((event: MouseEvent<HTMLAnchorElement>, placement: string) => {
    event.preventDefault();
    trackMarketingEvent('cta_click', { placement, cta_type: 'signup', destination: '/ingresar' });
    if (window.dispatchEvent(new window.CustomEvent(OPEN_REGISTRATION_EVENT, { cancelable: true }))) window.location.assign(`/ingresar?modo=registro&returnTo=${encodeURIComponent(window.location.pathname)}`);
  }, []);
  const [where, setWhere] = useState<string>();
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWhere(undefined);
    if (!studentId) return;
    moved.current = false;
    setAt({ stage: 0, step: 0 });
  }, [studentId]);
  useEffect(() => {
    if (!studentId || !store.loaded || !store.resume) return;
    const target = store.resume;
    if (!stages[target.stage]) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWhere(`${stages[target.stage].label}${stages[target.stage].steps.length > 1 ? ` · ${stages[target.stage].steps[target.step]?.title ?? ''}` : ''}`);
    go(target.stage, target.step);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [studentId, store.loaded]);
  const restart = useCallback(() => {
    void store.reset();
    moved.current = false;
    setWhere(undefined);
    setAt({ stage: 0, step: 0 });
    window.scrollTo(0, 0);
  }, [store]);

  // Without a chosen student the answers live in this browser: whoever teaches or studies here can clear them.
  // A learner on a teacher's link keeps everything, as in the weeks.
  const canRestart = !studentId && !homework?.alias && (Boolean(resume) || at.stage > 0 || at.step > 0 || Object.keys(store.results).length > 0);

  const nav = <nav className={`gl-stages ${menu ? 'is-open' : ''}`} id="gl-stages" aria-label="Secciones de la clase">
    <ol>{stages.map((s, i) => {
      const p = progress[i];
      const complete = p.total > 0 && p.done === p.total;
      return <li key={s.id} className={i === at.stage ? 'is-current' : ''}>
        <button type="button" data-stage={s.id} aria-current={i === at.stage ? 'step' : undefined} onClick={() => go(i, 0)}>
          <i className={complete ? 'is-complete' : ''}>{complete ? '✓' : String(i + 1).padStart(2, '0')}</i>
          <span>{s.label}{en(s.label)}</span>
          {p.total > 0 && <small data-progress={`${p.done}/${p.total}`} aria-label={`${p.done} de ${p.total} actividades`}>{p.done}/{p.total}</small>}
        </button>
        {p.total > 0 && <span className="gl-stage-meter" aria-hidden="true"><span style={{ width: `${(p.done / p.total) * 100}%` }} /></span>}
        {i === at.stage && s.steps.length > 1 && <ol className="gl-substeps">{s.steps.map((st, j) => <li key={j}>
          <button type="button" data-step={j} aria-current={j === at.step ? 'true' : undefined} onClick={() => go(i, j)}>{st.title}{en(st.title)}<LevelTag level={stepLevel(s, st)} /></button>
        </li>)}</ol>}
      </li>;
    })}{wall?.lockedStages.map(s => <li key={s.id} className="gl-locked-stage" data-locked-stage={s.id}>
        <button type="button" onClick={() => go(stages.length - 1, stages[stages.length - 1].steps.length - 1)}><i aria-hidden="true">🔒</i><span>{s.label}</span><small>{FREE_WALL_LOCKED_LABEL}</small></button>
      </li>)}</ol>
    <figure className="gl-side-mascot" aria-hidden="true"><img src="/autoestudio/mascot/writing.webp" alt="" width="600" height="1350" /></figure>
  </nav>;

  return <LiveContext.Provider value={settings}>
    <div className="gl-shell" style={style} data-live-class={lesson.id} data-mode={mode} data-large-text={large} data-focus={focus}>
      <header className="gl-topbar">
        {homework
          ? <Link href={homework.returnTo} className="gl-brand" aria-label="SPANISHCUE, volver a Homework"><SpanishCueBrand variant="compact" context="HOMEWORK" /></Link>
          : <Link href="/" className="gl-brand" aria-label="SPANISHCUE, volver a la biblioteca"><SpanishCueBrand variant="compact" context="GRAMÁTICA" /></Link>}
        <div className="gl-tools">
          {!homework && <div className="gl-mode" role="radiogroup" aria-label="Cómo usas la clase">
            {([['teacher', 'Con profesor'], ['self', 'Por mi cuenta']] as const).map(([value, label]) => <button type="button" role="radio" key={value} data-mode-option={value} aria-checked={mode === value} onClick={() => setMode(value)}>{label}{en(label)}</button>)}
          </div>}
          {pdf && !homework && <PdfButton lessonId={lesson.id} />}
          {hasEnglish && <button type="button" data-tool="english" aria-pressed={english} onClick={() => setEnglish(!english)} title="Mostrar u ocultar la ayuda en inglés">EN</button>}
          <button type="button" data-tool="focus" aria-pressed={focus === 'on'} onClick={() => setFocus(focus === 'on' ? 'off' : 'on')} aria-label="Modo sin distracciones" title="Ocultar el personaje y sus comentarios">◎<span className="gl-tool-label"> Enfoque</span></button>
          <button type="button" data-tool="large" aria-pressed={large} onClick={() => setLarge(!large)} title="Texto más grande">A+</button>
        </div>
      </header>

      <section className="gl-hero">
        <p className="gl-kicker"><span className="gl-level-pill">{lesson.level}</span> {homework ? 'Homework · Tema' : 'Gramática'}</p>
        <h1>{lesson.title}{en(lesson.title)}</h1>
        <p className="gl-hero-sub">{lesson.subtitle}{lesson.now && <> <span className="gl-now">En esta clase, hoy es {lesson.now}.</span></>}{en(lesson.subtitle, false)}</p>
        {homework && <nav className="gl-course" aria-label="Homework" data-homework-topic={lesson.id}>
          {homework.alias && <b>✓ {homework.alias} <small>· Acceso de tu profe</small></b>}
          <Link href={homework.returnTo}>← Volver a Homework</Link>
        </nav>}
        {course && !homework && <nav className="gl-course" aria-label="Curso de gramática" data-course-position={course.code}>
          <b>{courseNumber(course.sequence)} <small>de {course.total} · {course.code}</small></b>
          {course.prev && <Link href={course.prev.href} data-course-prev={course.prev.code} title={course.prev.title}>← {courseNumber(course.prev.sequence)}</Link>}
          {course.next && <Link href={course.next.href} data-course-next={course.next.code} title={course.next.title}>{courseNumber(course.next.sequence)} →</Link>}
          <Link href="/spanish-grammar-lessons#course">Ver el curso en orden</Link>
        </nav>}
      </section>

      <div className="gl-layout">
        <div className="gl-nav">
          <div className="gl-nav-bar">
            <button type="button" className="gl-nav-toggle" aria-expanded={menu} aria-controls="gl-stages" onClick={() => setMenu(v => !v)}>
              <i>{String(at.stage + 1).padStart(2, '0')}</i><span><b>{stage.label}</b>{stage.steps.length > 1 && <small>{step.title}</small>}</span><em aria-hidden="true">{menu ? '▴' : '▾'}</em>
            </button>
          </div>
          {nav}
        </div>

        <main className="gl-stage" id="gl-stage" ref={stageRef} tabIndex={-1}>
          {mode === 'teacher' && <StudentBar lessonId={lesson.id} level={lesson.level} studentId={studentId} onSelect={id => setStudent(id ?? '')} onReset={restart} sync={store.sync} where={where} />}
          {canRestart && <RestartClass onRestart={restart} />}
          {resume && <div className="gl-resume" role="status">
            <span>Ya empezaste esta clase. ¿Quieres continuar en <b>{stages[resume.stage].label}</b>{stages[resume.stage].steps.length > 1 ? ` · ${stages[resume.stage].steps[resume.step]?.title}` : ''}?</span>
            <button type="button" className="gl-chip-button" data-resume onClick={() => go(resume.stage, resume.step)}>Continuar donde quedé</button>
          </div>}
          <header className="gl-stage-head">
            <span className="gl-stage-icon" aria-hidden="true">{stage.icon}</span>
            <div>
              <small>{String(at.stage + 1).padStart(2, '0')} · {stage.label}{stage.steps.length > 1 ? ` · ${at.step + 1}/${stage.steps.length}` : ''}<LevelTag level={stepLevel(stage, step)} /></small>
              <h2 ref={headRef} tabIndex={-1}>{stage.steps.length > 1 ? step.title : stage.title}{en(stage.steps.length > 1 ? step.title : stage.title)}</h2>
            </div>
            <figure className="gl-coach" data-mood={coach.mood} aria-hidden="true"><figcaption>{coach.line}{en(coach.line)}</figcaption><img key={coach.pose} src={coach.pose} alt="" width="600" height="1350" /></figure>
          </header>

          <div className="gl-stage-body">
            {stages.map((s, si) => <section key={s.id} hidden={si !== at.stage} data-stage-panel={s.id}>
              {s.steps.map((st, i) => <div key={i} className="gl-step" hidden={i !== at.step || si !== at.stage} data-step-panel={i}>
                {st.blocks.map((block, bi) => <LiveBlock key={bi} block={block} where={{ id: blockId(s, i, bi), stage: si, step: i }} />)}
              </div>)}
            </section>)}
            {wall && isLast && <aside className="gl-free-wall" role="region" aria-label="El resto de la clase se abre gratis con tu cuenta" data-free-wall={lesson.id}>
              <p>{FREE_WALL_TEXT}</p>
              <div>
                <a className="gl-primary" href="/ingresar?modo=registro" data-free-wall-account onClick={event => openAccount(event, 'free_class_wall')}>{FREE_WALL_ACCOUNT_LABEL}</a>
                {/* Free class pages stay static (no request headers): after paying, /pro/claim binds the pass to the account. */}
                <CheckoutButton signedIn={false} returnTo="/pase/gracias" only="daypass" inlineConsent placement="free_class_wall" label={FREE_WALL_PASS_LABEL} />
                <Link className="gl-ghost" href="/pricing" onClick={() => trackMarketingEvent('cta_click', { placement: 'free_class_wall', cta_type: 'view', destination: '/pricing' })}>{FREE_WALL_PLANS_LABEL}</Link>
              </div>
              <small className="gl-free-wall-consent">{FREE_WALL_CONSENT}</small>
            </aside>}
          </div>

          <footer className="gl-stage-foot">
            <button type="button" className="gl-ghost" data-prev disabled={isFirst} onClick={back} aria-label="Anterior">←<span className="gl-long"> Anterior</span></button>
            {isLast && wall ? <a className="gl-primary" href="/ingresar?modo=registro" data-free-wall-next onClick={event => openAccount(event, 'free_class_wall_next')}>{FREE_WALL_ACCOUNT_LABEL} →</a> : isLast ? (homework ? <Link className="gl-primary" href={homework.returnTo} data-homework-return>Volver a Homework</Link> : course?.next ? <Link className="gl-primary" href={course.next.href} data-course-continue>Siguiente: {courseNumber(course.next.sequence)} →</Link> : <Link className="gl-primary" href="/">Volver a la biblioteca</Link>) : <button type="button" className="gl-primary" data-next onClick={forward}><span className="gl-long">{nextLabel}</span><span className="gl-short">Siguiente</span> →</button>}
          </footer>
        </main>

        <aside className="gl-rail" data-mood={coach.mood} aria-hidden="true">
          <p className="gl-rail-bubble" key={coach.line}>{coach.line}{en(coach.line)}</p>
          <img key={coach.pose} src={coach.pose} alt="" width="600" height="1350" />
        </aside>
      </div>
    </div>
  </LiveContext.Provider>;
}
