'use client';

// Roleplays del mundo hispano: the shared engine of the twenty country roleplay
// classes (A1–A2). Each scene has three moments: the model dialogue (read both
// parts aloud), «Tu turno» (the local asks, the student answers with the help
// the teacher chooses: choose a model answer, complete a frame, or speak freely)
// and «Cambio de roles» (the student asks the local's questions).
import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { ClassicTopBar } from '../clasicas-ui/TopBar';
import { useAccessibleModal } from '../useAccessibleModal';
import { LOADERS } from './loaders';
import { paisBySlug } from './paises';
import type { CountryContent, Expression, Pair, Scene, Zona } from './types';
import '../clasicas-ui/clasicas.css';
import './roleplays.css';

type Tab = 'dialogo' | 'turno' | 'roles';
type Help = 'mucha' | 'poca' | 'nada';

const HELP: { id: Help; label: string; labelEn: string; hint: string; hintEn: string }[] = [
  { id: 'mucha', label: 'Mucha ayuda', labelEn: 'A lot of help', hint: 'Elige una respuesta modelo y dila.', hintEn: 'Choose a model answer and say it.' },
  { id: 'poca', label: 'Poca ayuda', labelEn: 'A little help', hint: 'Completa la frase con una pieza.', hintEn: 'Complete the sentence with one piece.' },
  { id: 'nada', label: 'Sin ayuda', labelEn: 'No help', hint: 'Responde con tus palabras.', hintEn: 'Answer in your own words.' },
];

const HELP_PHRASES: { title: Pair; items: Pair[] }[] = [
  { title: ['Si no entiendes', 'If you do not understand'], items: [['¿Puedes repetir, por favor?', 'Can you repeat, please?'], ['Más despacio, por favor.', 'Slower, please.'], ['No entiendo esta palabra.', 'I do not understand this word.'], ['¿Qué significa…?', 'What does… mean?']] },
  { title: ['Si te falta una palabra', 'If you are missing a word'], items: [['¿Cómo se dice… en español?', 'How do you say… in Spanish?'], ['Es como…', 'It is like…'], ['No sé la palabra, pero…', 'I do not know the word, but…'], ['Un momento, por favor.', 'One moment, please.']] },
  { title: ['Para ganar tiempo', 'To buy time'], items: [['Mmm, a ver…', 'Hmm, let me see…'], ['Bueno…', 'Well…'], ['Es una buena pregunta.', 'That is a good question.'], ['Déjame pensar.', 'Let me think.']] },
  { title: ['Para seguir la conversación', 'To keep the conversation going'], items: [['¿Y tú?', 'And you?'], ['¿Y usted?', 'And you? (formal)'], ['¡Qué bien!', 'How nice!'], ['¿De verdad?', 'Really?']] },
];

const clean = (term: string) => term.replace(/[¡!¿?…]/g, '').trim();
const isLetter = (ch: string | undefined) => Boolean(ch && /\p{L}/u.test(ch));

/** Splits a line so the country's expressions can be highlighted. */
function makeHighlighter(expresiones: Expression[]) {
  {
    const variants = expresiones.flatMap((item) => item.t.split(/\s*\/\s*/).map((v) => ({ v: clean(v), item }))).filter((x) => x.v.length > 1);
    variants.sort((a, b) => b.v.length - a.v.length);
    if (!variants.length) return (text: string): { parts: ReactNode[]; found: Expression[] } => ({ parts: [text], found: [] });
    const pattern = new RegExp(variants.map((x) => x.v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'giu');
    return (text: string) => {
      const parts: ReactNode[] = [];
      const found: Expression[] = [];
      let last = 0;
      for (const match of text.matchAll(pattern)) {
        const start = match.index ?? 0;
        const end = start + match[0].length;
        if (isLetter(text[start - 1]) || isLetter(text[end])) continue;
        const hit = variants.find((x) => x.v.toLocaleLowerCase('es') === match[0].toLocaleLowerCase('es'));
        if (!hit) continue;
        if (start > last) parts.push(text.slice(last, start));
        parts.push(<mark key={`${start}-${match[0]}`} className="rph-mark" title={hit.item.en}>{match[0]}</mark>);
        if (!found.includes(hit.item)) found.push(hit.item);
        last = end;
      }
      if (last < text.length) parts.push(text.slice(last));
      return { parts, found };
    };
  }
}

function Gloss({ pair, english, className = '' }: { pair: Pair; english: boolean; className?: string }) {
  return <span className={`rph-gloss ${className}`}><b>{pair[0]}</b>{english && <small lang="en">{pair[1]}</small>}</span>;
}

/** English line for interface copy, shown only while the EN toggle is on. */
function En({ on, children }: { on: boolean; children: ReactNode }) {
  return on ? <small lang="en" className="rph-ui-en">{children}</small> : null;
}

function scrollTop() {
  const smooth = !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
}

export default function Roleplays({ slug }: { slug: string }) {
  const pais = paisBySlug(slug);
  const [content, setContent] = useState<CountryContent | null>(null);
  const [failed, setFailed] = useState(false);
  const [current, setCurrent] = useState<number | null>(null);
  const [tab, setTab] = useState<Tab>('dialogo');
  const [help, setHelp] = useState<Help>('mucha');
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [filled, setFilled] = useState<number | null>(null);
  const [idea, setIdea] = useState(false);
  const [english, setEnglish] = useState(false);
  const [zona, setZona] = useState<string | null>(null);
  const [drawer, setDrawer] = useState<'expresiones' | 'ayuda' | null>(null);
  const closeDrawer = () => setDrawer(null);
  const drawerRef = useAccessibleModal(Boolean(drawer), closeDrawer);

  useEffect(() => {
    let alive = true;
    LOADERS[slug]?.().then((mod) => { if (alive) setContent(mod.default); }, () => { if (alive) setFailed(true); });
    return () => { alive = false; };
  }, [slug]);

  const highlight = useMemo(() => makeHighlighter(content?.expresiones ?? []), [content]);
  const scenes = content?.escenas ?? [];
  const zonas = content?.zonas ?? [];
  const zonaOf = (id?: string) => zonas.find((z) => z.id === id);
  const showZona = (id: string | null) => {
    setZona(id);
    const smooth = !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('rph-situaciones')?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  };
  const scene: Scene | null = current === null ? null : scenes[current] ?? null;
  const resetStep = () => { setChosen(null); setFilled(null); setIdea(false); };
  const open = (index: number) => { setCurrent(index); setTab('dialogo'); setStep(0); resetStep(); scrollTop(); };
  const go = (dir: number) => { if (current !== null && scenes.length) open((current + dir + scenes.length) % scenes.length); };
  const toStep = (next: number) => { setStep(next); resetStep(); };
  const style = { '--cx-accent': pais.accent, '--rph-accent': pais.accent, '--rph-accent-2': pais.accent2 } as CSSProperties;
  const flag = `/roleplays-hispanos/banderas/${pais.flag}.svg`;
  const title = `Roleplays de ${pais.name}`;

  const englishToggle = <button type="button" className={`cx-chip rph-en-toggle${english ? ' is-accent' : ''}`} aria-pressed={english} onClick={() => setEnglish((v) => !v)}>EN</button>;

  return <main className="cx rph" style={style}>
    <ClassicTopBar title={title} context="Conversación · A1–A2">{englishToggle}</ClassicTopBar>

    {scene === null ? <>
      <header className="rph-hero">
        <div className="rph-hero-copy cx-rise">
          <span className="cx-kicker">Roleplays · A1–A2 · {pais.variedad}</span>
          <h1>Roleplays de <em>{pais.name}</em></h1>
          <p className="rph-lead">Situaciones de la vida real con el español de {pais.name}: lee el diálogo, responde con la ayuda que necesites y después cambia de papel.</p>
          {english && <p className="rph-lead-en" lang="en">Real-life situations in the Spanish of {pais.name}: read the dialogue, answer with as much help as you need, then swap roles.</p>}
          <div className="rph-trato"><b>¿Tú, vos o usted?<En on={english}>Which “you” do people use?</En></b><Gloss pair={pais.trato} english={english} /></div>
          <ol className="rph-steps">
            <li><b>1 · Diálogo<En on={english}>Dialogue</En></b><span>Lean los dos papeles en voz alta.<En on={english}>Read both parts aloud.</En></span></li>
            <li><b>2 · Tu turno<En on={english}>Your turn</En></b><span>Responde paso a paso, con mucha, poca o ninguna ayuda.<En on={english}>Answer step by step, with a lot of help, a little or none.</En></span></li>
            <li><b>3 · Cambio de roles<En on={english}>Role swap</En></b><span>Ahora el alumno hace las preguntas.<En on={english}>Now the student asks the questions.</En></span></li>
          </ol>
          <button type="button" className="cx-btn is-accent" onClick={() => setDrawer('expresiones')}>Expresiones de {pais.name}<En on={english}>Expressions from {pais.name}</En></button>
        </div>
        <div className="rph-hero-art" aria-hidden="true">
          <img className="rph-flag" src={flag} alt="" width="640" height="480" />
          {pais.hero.map((word, i) => <span key={word} className={`rph-bubble b${i}`}>{word}</span>)}
        </div>
      </header>

      {zonas.some((z) => z.voz) && <Voces pais={pais.name} zonas={zonas} charla={content?.zonasCharla ?? []} english={english} onZona={showZona} />}

      <section className="rph-menu" id="rph-situaciones">
        <header><h2>Elige una situación</h2>{english && <p lang="en">Choose a situation</p>}</header>
        {zonas.length > 0 && <div className="rph-zonas" role="group" aria-label="Regiones">
          <button type="button" className={`cx-chip${zona === null ? ' is-accent' : ''}`} aria-pressed={zona === null} onClick={() => setZona(null)}>Todas · {scenes.length}{english && <small lang="en"> · All</small>}</button>
          {zonas.map((z) => <button type="button" key={z.id} className={`cx-chip${zona === z.id ? ' is-accent' : ''}`} aria-pressed={zona === z.id} onClick={() => setZona(z.id)}>{z.emoji} {z.name} · {scenes.filter((item) => item.zona === z.id).length}{english && <small lang="en"> · {z.en}</small>}</button>)}
        </div>}
        {failed && <p className="cx-teacher">No se pudieron cargar las escenas. Recarga la página.</p>}
        {!content && !failed && <p className="rph-loading">Cargando escenas…</p>}
        <div className="rph-grid">
          {scenes.map((item, index) => (zona === null || item.zona === zona) && <button type="button" key={item.title} className="rph-card cx-card" onClick={() => open(index)}>
            <span className="rph-card-top"><i aria-hidden="true">{item.emoji}</i><small>{zonaOf(item.zona) && <b className="rph-card-zona">{zonaOf(item.zona)!.name}</b>}{String(index + 1).padStart(2, '0')}</small></span>
            <h3>{item.title}</h3>
            {english && <em lang="en">{item.en}</em>}
            <Gloss pair={item.c} english={english} />
            <span className="rph-card-who">Con: {item.who[0]}<En on={english}>With: {item.who[1]}</En></span>
          </button>)}
        </div>
      </section>
    </> : <section className="rph-class">
      <header className="rph-class-head">
        <button type="button" className="cx-btn" onClick={() => { setCurrent(null); scrollTop(); }}>← Todas las situaciones<En on={english}>All situations</En></button>
        <span className="cx-chip">Situación {current! + 1} de {scenes.length}{english && <small lang="en"> · Situation {current! + 1} of {scenes.length}</small>}</span>
      </header>
      <section className="rph-scene-title cx-rise">
        <i aria-hidden="true">{scene.emoji}</i>
        <div>
          <h1>{scene.title}</h1>
          {english && <span className="rph-scene-en" lang="en">{scene.en}</span>}
          <Gloss pair={scene.c} english={english} />
          <span className="rph-scene-who"><img src={flag} alt="" width="28" height="21" /> Hablas con: <b>{scene.who[0]}</b>{english && <small lang="en"> · {scene.who[1]}</small>}{zonaOf(scene.zona) && <span className="cx-chip">{zonaOf(scene.zona)!.emoji} {zonaOf(scene.zona)!.name}</span>}</span>
        </div>
      </section>

      <div className="cx-seg rph-tabs" role="tablist" aria-label="Momento de la escena">
        {([['dialogo', '1 · Diálogo', 'Dialogue'], ['turno', '2 · Tu turno', 'Your turn'], ['roles', '3 · Cambio de roles', 'Role swap']] as [Tab, string, string][]).map(([id, label, labelEn]) => <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'is-on' : undefined} onClick={() => setTab(id)}>{label}<En on={english}>{labelEn}</En></button>)}
      </div>

      {tab === 'dialogo' && <DialogueView scene={scene} english={english} highlight={highlight} onNext={() => { setTab('turno'); toStep(0); }} />}

      {tab === 'turno' && <section className="rph-panel" role="tabpanel">
        <div className="rph-help-row">
          <div className="cx-seg" role="radiogroup" aria-label="Cuánta ayuda">
            {HELP.map((h) => <button key={h.id} type="button" role="radio" aria-checked={help === h.id} className={help === h.id ? 'is-on' : undefined} onClick={() => { setHelp(h.id); resetStep(); }}>{h.label}<En on={english}>{h.labelEn}</En></button>)}
          </div>
          <p>{HELP.find((h) => h.id === help)!.hint}<En on={english}>{HELP.find((h) => h.id === help)!.hintEn}</En></p>
        </div>
        <ol className="rph-dots" aria-label="Pasos">
          {scene.s.map((_, i) => <li key={i}><button type="button" aria-current={i === step ? 'step' : undefined} className={i === step ? 'is-on' : i < step ? 'is-done' : undefined} onClick={() => toStep(i)}>{i + 1}</button></li>)}
        </ol>
        <StepView key={`${current}-${step}-${help}`} pais={pais.name} scene={scene} index={step} help={help} english={english} chosen={chosen} setChosen={setChosen} filled={filled} setFilled={setFilled} idea={idea} setIdea={setIdea} />
        <footer className="rph-step-nav">
          <button type="button" className="cx-btn" disabled={step === 0} onClick={() => toStep(step - 1)}>← Paso anterior<En on={english}>Previous step</En></button>
          {step < scene.s.length - 1
            ? <button type="button" className="cx-btn is-primary" onClick={() => toStep(step + 1)}>Siguiente paso →<En on={english}>Next step</En></button>
            : <button type="button" className="cx-btn is-accent" onClick={() => { setTab('roles'); scrollTop(); }}>Cambio de roles →<En on={english}>Role swap</En></button>}
        </footer>
      </section>}

      {tab === 'roles' && <section className="rph-panel" role="tabpanel">
        <div className="rph-roles-intro cx-card">
          <h2>Ahora tú eres: {scene.who[0]}</h2>
          {english && <p lang="en">Now you are: {scene.who[1]}</p>}
          <p>Haz estas preguntas a tu profe. Tu profe responde como alumno, y a veces con una sorpresa.<En on={english}>Ask your teacher these questions. Your teacher answers as the student, sometimes with a surprise.</En></p>
        </div>
        <ol className="rph-roles">
          {scene.s.map((item, i) => <li key={item.q[0]} className="cx-card"><span className="rph-letter">{i + 1}</span><Gloss pair={item.q} english={english} /></li>)}
        </ol>
        {scene.charla && scene.charla.length > 0 && <aside className="rph-charla cx-card">
          <h3>Para conversar más<En on={english}>To keep talking</En></h3>
          <p>Preguntas abiertas, más allá de la escena. No hay respuestas correctas.<En on={english}>Open questions that go beyond the scene. There are no right answers.</En></p>
          <ol>{scene.charla.map((pair) => <li key={pair[0]}><Gloss pair={pair} english={english} /></li>)}</ol>
        </aside>}
        <p className="cx-teacher"><b>Para el profe</b>Responde con una sorpresa pequeña (no hay, es muy caro, cambias de idea) para que el alumno reaccione con las expresiones de la escena.<En on={english}>Answer with a small surprise (there is none, it is very expensive, you change your mind) so that the student reacts with the expressions from the scene.</En></p>
      </section>}

      <footer className="rph-scene-nav">
        <button type="button" className="cx-btn" onClick={() => go(-1)}>← Anterior<En on={english}>Previous</En></button>
        <span>{current! + 1} / {scenes.length}</span>
        <button type="button" className="cx-btn" onClick={() => go(1)}>Siguiente →<En on={english}>Next</En></button>
      </footer>
    </section>}

    <div className="rph-floating">
      <button type="button" className="cx-btn is-accent" onClick={() => setDrawer('expresiones')}><img src={flag} alt="" width="24" height="18" /> Expresiones<En on={english}>Expressions</En></button>
      <button type="button" className="cx-btn" onClick={() => setDrawer('ayuda')}>Ayuda para hablar<En on={english}>Speaking help</En></button>
    </div>

    {drawer && <aside ref={drawerRef} tabIndex={-1} className="rph-drawer" role="dialog" aria-modal="true" aria-label={drawer === 'expresiones' ? `Expresiones de ${pais.name}` : 'Ayuda para hablar'} onMouseDown={(event) => { if (event.target === event.currentTarget) closeDrawer(); }}>
      <div className="rph-drawer-box">
        <header>
          <div>{drawer === 'expresiones' && <img src={flag} alt="" width="48" height="36" />}<h2>{drawer === 'expresiones' ? `Expresiones de ${pais.name}` : 'Ayuda para hablar'}<En on={english}>{drawer === 'expresiones' ? `Expressions from ${pais.name}` : 'Speaking help'}</En></h2></div>
          <button type="button" className="cx-btn" onClick={closeDrawer}>Cerrar ×<En on={english}>Close</En></button>
        </header>
        {drawer === 'expresiones'
          ? <div className="rph-expr">{(content?.expresiones ?? []).map((item) => <article key={item.t} className="cx-card">
            <header><h3>{item.t}</h3><span lang="en">{item.en}</span></header>
            <Gloss pair={item.uso} english={english} />
            <p className="rph-expr-ej"><Gloss pair={item.ej} english={english} /></p>
            {item.ojo && <p className="rph-ojo"><Gloss pair={item.ojo} english={english} /></p>}
          </article>)}</div>
          : <div className="rph-helpers">{HELP_PHRASES.map((group) => <section key={group.title[0]}><h3>{group.title[0]}{english && <small lang="en"> · {group.title[1]}</small>}</h3><ul>{group.items.map((pair) => <li key={pair[0]}><Gloss pair={pair} english={english} /></li>)}</ul></section>)}</div>}
      </div>
    </aside>}
  </main>;
}

/** The regions of the country and their voices: who speaks, how, and one sentence to read aloud. */
function Voces({ pais, zonas, charla, english, onZona }: { pais: string; zonas: Zona[]; charla: Pair[]; english: boolean; onZona: (id: string) => void }) {
  return <section className="rph-voces">
    <header>
      <h2>No todos hablan igual<En on={english}>Not everyone speaks the same way</En></h2>
      <p>Tres voces de {pais}. El profe lee cada frase con su acento; el alumno dice cómo se escribe y de qué región es.<En on={english}>Three voices from {pais}. The teacher reads each sentence with its accent; the student says how it is written and which region it comes from.</En></p>
    </header>
    <div className="rph-voces-grid">
      {zonas.map((z) => z.voz && <article key={z.id} className="rph-voz cx-card">
        <header><i aria-hidden="true">{z.emoji}</i><div><h3>{z.name}</h3>{english && <small lang="en">{z.en}</small>}</div></header>
        <Gloss pair={z.donde} english={english} />
        <p className="rph-voz-quien">{z.voz.quien[0]}<En on={english}>{z.voz.quien[1]}</En></p>
        <p className="rph-acento-dice">«{z.voz.dice}»</p>
        {z.voz.dice !== z.voz.estandar[0] ? <p className="rph-acento-std">En el libro: <b>{z.voz.estandar[0]}</b><En on={english}>{z.voz.estandar[1]}</En></p> : english && <small lang="en" className="rph-ui-en">{z.voz.estandar[1]}</small>}
        <ul>{z.voz.rasgos.map((pair) => <li key={pair[0]}><Gloss pair={pair} english={english} /></li>)}</ul>
        <button type="button" className="cx-btn" onClick={() => onZona(z.id)}>Ver sus situaciones →<En on={english}>See its situations</En></button>
      </article>)}
    </div>
    {charla.length > 0 && <aside className="rph-charla cx-card">
      <h3>Para conversar<En on={english}>Let’s talk</En></h3>
      <ol>{charla.map((pair) => <li key={pair[0]}><Gloss pair={pair} english={english} /></li>)}</ol>
    </aside>}
  </section>;
}

function DialogueView({ scene, english, highlight, onNext }: { scene: Scene; english: boolean; highlight: (text: string) => { parts: ReactNode[]; found: Expression[] }; onNext: () => void }) {
  const lines = scene.d.map(([who, pair]) => ({ who, pair, ...highlight(pair[0]) }));
  const found = [...new Set(lines.flatMap((line) => line.found))];
  return <section className="rph-panel" role="tabpanel">
    <p className="cx-teacher"><b>Para el profe</b>Lean el diálogo dos veces: primero el profe es {scene.who[0].toLocaleLowerCase('es')} y el alumno es «Tú»; después, al revés.<En on={english}>Read the dialogue twice: first the teacher is {scene.who[1].toLocaleLowerCase('en')} and the student is “Tú”; then the other way round.</En></p>
    {scene.acento && <aside className="rph-acento cx-card">
      <h3>Así suena de verdad<En on={english}>How it really sounds</En></h3>
      <p className="rph-acento-dice">«{scene.acento.dice}»</p>
      <p className="rph-acento-std">En el libro: <b>{scene.acento.estandar[0]}</b><En on={english}>{scene.acento.estandar[1]}</En></p>
      <p className="rph-acento-tip">El profe lo lee primero con el acento y después «como en el libro». ¿Qué cambia?<En on={english}>The teacher reads it first with the accent, then «as in the book». What changes?</En></p>
    </aside>}
    <div className="rph-dialogue">
      {lines.map((line, i) => <article key={i} className={line.who === 'L' ? 'is-local' : 'is-tu'}>
        <span className="rph-who">{line.who === 'L' ? scene.who[0] : 'Tú'}</span>
        <p>{line.parts}</p>
        {english && <small lang="en">{line.pair[1]}</small>}
      </article>)}
    </div>
    {found.length > 0 && <aside className="rph-found cx-card">
      <h3>Expresiones de esta escena<En on={english}>Expressions in this scene</En></h3>
      <ul>{found.map((item) => <li key={item.t}><b>{item.t}</b> <span lang="en">{item.en}</span></li>)}</ul>
    </aside>}
    <div className="rph-next"><button type="button" className="cx-btn is-primary" onClick={onNext}>Ir a Tu turno →<En on={english}>Go to Your turn</En></button></div>
  </section>;
}

function StepView({ pais, scene, index, help, english, chosen, setChosen, filled, setFilled, idea, setIdea }: {
  pais: string; scene: Scene; index: number; help: Help; english: boolean;
  chosen: number | null; setChosen: (n: number) => void; filled: number | null; setFilled: (n: number) => void; idea: boolean; setIdea: (v: boolean) => void;
}) {
  const item = scene.s[index];
  const [before, after = ''] = item.f[0].split('___');
  const [beforeEn, afterEn = ''] = item.f[1].split('___');
  const piece = filled === null ? null : item.w[filled];
  return <article className="rph-step cx-rise">
    <div className="rph-ask">
      <span className="rph-who">{scene.who[0]}</span>
      <p>{item.q[0]}</p>
      {english && <small lang="en">{item.q[1]}</small>}
    </div>

    {help === 'mucha' && <div className="rph-choose">
      <h3>Elige una respuesta y dila en voz alta<En on={english}>Choose an answer and say it aloud</En></h3>
      <div className="rph-options">
        {item.a.map((answer, i) => <button type="button" key={answer[0]} className={`rph-option${chosen === i ? ' is-on' : ''}`} aria-pressed={chosen === i} onClick={() => setChosen(i)}>
          <span className="rph-letter">{String.fromCharCode(65 + i)}</span><Gloss pair={answer} english={english} />
        </button>)}
      </div>
      <p className="rph-or">¿Otra idea? Usa la frase: <b>{before}<u>…</u>{after}</b><En on={english}>Another idea? Use the sentence: {beforeEn}…{afterEn}</En></p>
    </div>}

    {help === 'poca' && <div className="rph-frame">
      <h3>Completa la frase y dila<En on={english}>Complete the sentence and say it</En></h3>
      <p className="rph-frame-line"><b>{before}</b><span className={`rph-gap${piece ? ' is-full' : ''}`}>{piece ? piece[0] : '…'}</span><b>{after}</b></p>
      {english && <small lang="en" className="rph-frame-en">{beforeEn}{piece ? piece[1] : '…'}{afterEn}</small>}
      <div className="rph-chips">
        {item.w.map((pieceItem, i) => <button type="button" key={pieceItem[0]} className={`rph-chip${filled === i ? ' is-on' : ''}`} aria-pressed={filled === i} onClick={() => setFilled(i)}>
          {pieceItem[0]}{english && <small lang="en">{pieceItem[1]}</small>}
        </button>)}
      </div>
      <p className="rph-or">También puedes decir otra cosa.<En on={english}>You can also say something else.</En></p>
    </div>}

    {help === 'nada' && <div className="rph-free">
      <h3>Responde con tus palabras<En on={english}>Answer in your own words</En></h3>
      <p>Una o dos frases son suficientes. Si puedes, usa una expresión de {pais}.<En on={english}>One or two sentences are enough. If you can, use an expression from {pais}.</En></p>
      {idea ? <p className="rph-idea"><Gloss pair={item.a[0]} english={english} /></p> : <button type="button" className="cx-btn" onClick={() => setIdea(true)}>Ver una idea<En on={english}>See an idea</En></button>}
    </div>}
  </article>;
}
