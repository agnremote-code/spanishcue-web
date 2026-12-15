"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import topicsData from './topics.json';
import {
  CLASS_TYPES, FEELS, FREQUENCIES, GOALS, GRAMMAR_CATEGORIES, HIGHLIGHTS, IMPROVE, IMPROVE_SCALE, LEVELS,
  LEVEL_LABELS, MOODS, SKILLS, STYLE, TIME_WITH_ALE, WANTS, type Bi, type Level,
} from './questions';

type Topic = { code: string; level: Level; category: string; title: string; intro: string; titleEn: string; introEn: string };
const topics = topicsData as Topic[];
type Lang = 'es' | 'en';
type Review = {
  name: string; email: string; level: string; time: string; mood: number; word: string; progress: number;
  skills: Record<string, number>; highlights: string[]; proud: string; hardest: string;
  classes: Record<string, { feel?: string; want?: string }>; style: Record<string, string>;
  grammar: Record<string, number>; goals: string[]; goalText: string; targetLevel: string; frequency: string;
  improve: Record<string, string>; improveText: string; message: string; recommend: number;
};
const EMPTY: Review = {
  name: '', email: '', level: '', time: '', mood: 0, word: '', progress: -1, skills: {}, highlights: [], proud: '', hardest: '',
  classes: {}, style: {}, grammar: {}, goals: [], goalText: '', targetLevel: '', frequency: '', improve: {}, improveText: '', message: '', recommend: -1,
};
const DRAFT = 'spanishcue-balance-2026';

const STEPS: { key: string; icon: string; label: Bi }[] = [
  { key: 'welcome', icon: '✨', label: { es: 'Bienvenida', en: 'Welcome' } },
  { key: 'you', icon: '👋', label: { es: 'Tú', en: 'You' } },
  { key: 'year', icon: '🌟', label: { es: 'Tu año', en: 'Your year' } },
  { key: 'skills', icon: '📊', label: { es: 'Habilidades', en: 'Skills' } },
  { key: 'classes', icon: '🎮', label: { es: 'Las clases', en: 'Classes' } },
  { key: 'style', icon: '🧭', label: { es: 'Tu estilo', en: 'Your style' } },
  { key: 'grammar', icon: '🧩', label: { es: 'Gramática', en: 'Grammar' } },
  { key: 'goals', icon: '🎯', label: { es: 'Objetivos', en: 'Goals' } },
  { key: 'improve', icon: '🔧', label: { es: 'Mejoras', en: 'Improve' } },
  { key: 'message', icon: '💌', label: { es: 'Mensaje', en: 'Message' } },
];

const FEEL_BANDS: { max: number; emoji: string; label: Bi; hue: number }[] = [
  { max: 19, emoji: '😰', label: { es: 'Me pierdo', en: "I'm lost" }, hue: 350 },
  { max: 39, emoji: '😕', label: { es: 'Me cuesta', en: "It's hard" }, hue: 20 },
  { max: 59, emoji: '🙂', label: { es: 'Más o menos', en: 'So-so' }, hue: 45 },
  { max: 79, emoji: '😊', label: { es: 'Bastante bien', en: 'Pretty good' }, hue: 150 },
  { max: 94, emoji: '😎', label: { es: 'Lo domino', en: 'I master it' }, hue: 185 },
  { max: 100, emoji: '🏆', label: { es: '¡Lo podría enseñar!', en: 'I could teach it!' }, hue: 265 },
];
const band = (value: number) => FEEL_BANDS.find(item => value <= item.max)!;

function newKey() {
  try { return crypto.randomUUID(); } catch { return `k${Date.now().toString(36)}${Math.random().toString(36).slice(2, 14)}`; }
}

export default function BalanceForm() {
  const [lang, setLang] = useState<Lang>('es');
  const [step, setStep] = useState(0);
  const [review, setReview] = useState<Review>(EMPTY);
  const [requestKey, setRequestKey] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const [grammarLevel, setGrammarLevel] = useState<Level>('A1');
  const [loaded, setLoaded] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const t = (value: Bi) => value[lang];

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(DRAFT) || 'null');
      // Restoring the browser draft after hydration: localStorage does not exist on the server.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved?.review) { setReview({ ...EMPTY, ...saved.review }); setRequestKey(saved.key || newKey()); setLang(saved.lang === 'en' ? 'en' : 'es'); }
      else setRequestKey(newKey());
      if (saved?.review?.level && LEVELS.includes(saved.review.level)) setGrammarLevel(saved.review.level === 'A0' ? 'A1' : saved.review.level);
    } catch { setRequestKey(newKey()); }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded || status === 'sent') return;
    try { localStorage.setItem(DRAFT, JSON.stringify({ key: requestKey, review, lang })); } catch { /* private mode */ }
  }, [review, requestKey, lang, loaded, status]);

  const set = <K extends keyof Review>(key: K, value: Review[K]) => setReview(current => ({ ...current, [key]: value }));
  const toggle = (key: 'highlights' | 'goals', value: string) =>
    setReview(current => ({ ...current, [key]: current[key].includes(value) ? current[key].filter(item => item !== value) : [...current[key], value] }));
  const setIn = (key: 'skills' | 'grammar' | 'style' | 'improve', field: string, value: string | number | undefined) =>
    setReview(current => {
      const next = { ...current[key] } as Record<string, string | number>;
      if (value === undefined) delete next[field]; else next[field] = value;
      return { ...current, [key]: next };
    });
  const setClass = (type: string, field: 'feel' | 'want', value: string) =>
    setReview(current => ({ ...current, classes: { ...current.classes, [type]: { ...current.classes[type], [field]: current.classes[type]?.[field] === value ? undefined : value } } }));

  const go = (next: number) => {
    if (next > 1 && !review.name.trim()) { setStep(1); setError(t({ es: 'Primero dime tu nombre 🙂', en: 'First tell me your name 🙂' })); return; }
    setError('');
    setStep(Math.max(0, Math.min(STEPS.length - 1, next)));
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  async function send() {
    if (!review.name.trim()) { go(1); return; }
    setStatus('sending'); setError('');
    try {
      const response = await fetch('/api/balance-2026', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ requestKey, review }) });
      const body = await response.json().catch(() => ({})) as { error?: string };
      if (!response.ok) throw new Error(body.error || 'error');
      setStatus('sent');
      try { localStorage.removeItem(DRAFT); } catch { /* ignore */ }
      requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } catch (failure) {
      setStatus('error');
      setError(failure instanceof Error && failure.message !== 'error' ? failure.message : t({ es: 'No se pudo enviar. Prueba de nuevo en un momento.', en: "Couldn't send it. Please try again in a moment." }));
    }
  }

  const rated = Object.keys(review.grammar).length;
  const first = review.name.trim().split(/\s+/)[0] || '';
  const percentDone = Math.round(step / (STEPS.length - 1) * 100);

  return <div className="bal" ref={top}>
    <div className="bal-aurora" aria-hidden="true"><i /><i /><i /><i /></div>
    <div className="bal-stars" aria-hidden="true" />
    <header className="bal-top">
      <div className="bal-brand"><span className="bal-logo">SC</span><span>Teacher Ale · <b>{lang === 'es' ? 'Balance 2026 → Tu curso 2027' : '2026 review → Your 2027 course'}</b></span></div>
      <div className="bal-lang" role="group" aria-label="Language">
        <button type="button" className={lang === 'es' ? 'is-on' : ''} onClick={() => setLang('es')}>ES</button>
        <button type="button" className={lang === 'en' ? 'is-on' : ''} onClick={() => setLang('en')}>EN</button>
      </div>
    </header>

    {status === 'sent' ? <Thanks review={review} lang={lang} /> : <>
      {step > 0 && <nav className="bal-progress" aria-label={t({ es: 'Progreso', en: 'Progress' })}>
        <div className="bal-bar"><span style={{ width: `${percentDone}%` }} /></div>
        <ol>{STEPS.slice(1).map((item, index) => <li key={item.key} className={index + 1 === step ? 'is-now' : index + 1 < step ? 'is-done' : ''}>
          <button type="button" onClick={() => go(index + 1)} title={t(item.label)}><span>{item.icon}</span><em>{t(item.label)}</em></button>
        </li>)}</ol>
      </nav>}

      <main className="bal-stage" key={step}>
        {step === 0 && <Welcome lang={lang} onStart={() => go(1)} />}

        {step === 1 && <Card kicker="01" title={{ es: '¡Hola! Empecemos por ti', en: "Hi! Let's start with you" }} lang={lang}>
          <label className="bal-field"><span>{t({ es: 'Tu nombre', en: 'Your name' })} *</span>
            <input autoFocus value={review.name} maxLength={80} onChange={event => set('name', event.target.value)} placeholder={t({ es: 'Como te llamo en clase', en: 'What I call you in class' })} /></label>
          <label className="bal-field"><span>{t({ es: 'Tu email (opcional)', en: 'Your email (optional)' })}</span>
            <input type="email" value={review.email} maxLength={254} onChange={event => set('email', event.target.value)} placeholder="nombre@email.com" /></label>
          <Question lang={lang} label={{ es: '¿En qué nivel sientes que estás hoy?', en: 'What level do you feel you are at today?' }}>
            <div className="bal-levels">{LEVELS.map(level => <button type="button" key={level} className={review.level === level ? 'is-on' : ''}
              onClick={() => { set('level', level); setGrammarLevel(level === 'A0' ? 'A1' : level); }}><b>{level}</b><small>{t(LEVEL_LABELS[level])}</small></button>)}</div>
          </Question>
          <Question lang={lang} label={{ es: '¿Desde cuándo tomas clases conmigo?', en: 'How long have you been taking classes with me?' }}>
            <Chips lang={lang} options={TIME_WITH_ALE} value={review.time} onPick={value => set('time', review.time === value ? '' : value)} />
          </Question>
        </Card>}

        {step === 2 && <Card kicker="02" title={{ es: '¿Cómo fue tu 2026 en español?', en: 'How was your 2026 in Spanish?' }} lang={lang}>
          <Question lang={lang} label={{ es: 'En general, este año me sentí…', en: 'Overall, this year I felt…' }}>
            <div className="bal-moods">{MOODS.map(mood => <button type="button" key={mood.value} className={review.mood === mood.value ? 'is-on' : ''} onClick={() => set('mood', mood.value)}>
              <span>{mood.emoji}</span><small>{t(mood.label)}</small></button>)}</div>
          </Question>
          <Question lang={lang} label={{ es: '¿Cuánto sientes que avanzaste este año?', en: 'How much do you feel you progressed this year?' }}>
            <BigSlider lang={lang} value={review.progress} onChange={value => set('progress', value)} scale={[{ es: 'Poco', en: 'A little' }, { es: '¡Muchísimo!', en: 'A huge amount!' }]} />
          </Question>
          <Question lang={lang} label={{ es: 'Tu año en una sola palabra', en: 'Your year in one word' }}>
            <input className="bal-word" value={review.word} maxLength={40} onChange={event => set('word', event.target.value)} placeholder={t({ es: 'Ej.: crecimiento, aventura, desafío…', en: 'E.g.: growth, adventure, challenge…' })} />
          </Question>
          <Question lang={lang} label={{ es: 'Los mejores momentos (elige todos los que quieras)', en: 'Best moments (pick as many as you like)' }}>
            <div className="bal-chips is-multi">{HIGHLIGHTS.map(item => <button type="button" key={item.key} className={review.highlights.includes(item.key) ? 'is-on' : ''} onClick={() => toggle('highlights', item.key)}>
              <span>{item.emoji}</span>{t(item.label)}</button>)}</div>
          </Question>
          <div className="bal-two">
            <label className="bal-field"><span>{t({ es: '🏅 ¿De qué estás orgulloso/a?', en: '🏅 What are you proud of?' })}</span>
              <textarea rows={3} maxLength={1500} value={review.proud} onChange={event => set('proud', event.target.value)} placeholder={t({ es: 'Ese logro que nadie vio pero tú sí…', en: 'That win nobody saw but you did…' })} /></label>
            <label className="bal-field"><span>{t({ es: '🧗 ¿Qué fue lo más difícil?', en: '🧗 What was the hardest part?' })}</span>
              <textarea rows={3} maxLength={1500} value={review.hardest} onChange={event => set('hardest', event.target.value)} placeholder={t({ es: 'Sin filtro: me ayuda muchísimo', en: 'No filter: it helps me a lot' })} /></label>
          </div>
        </Card>}

        {step === 3 && <Card kicker="03" title={{ es: '¿Cómo te sientes con cada habilidad?', en: 'How do you feel about each skill?' }} lang={lang}
          lead={{ es: 'Arrastra cada barra de 0 a 100 %. No hay respuestas incorrectas: es cómo te sientes HOY. Así sé desde dónde arranca tu curso 2027.', en: "Drag each bar from 0 to 100%. There are no wrong answers: it's how you feel TODAY. This tells me where your 2027 course starts." }}>
          <div className="bal-skill-grid">{SKILLS.map(skill => <div className="bal-skill" key={skill.key}>
            <p><span>{skill.emoji}</span>{t(skill.label)}</p>
            <MiniSlider lang={lang} value={review.skills[skill.key]} onChange={value => setIn('skills', skill.key, value)} />
          </div>)}</div>
        </Card>}

        {step === 4 && <Card kicker="04" title={{ es: 'Las clases: ¿qué te gustó y qué quieres en tu curso 2027?', en: 'Classes: what did you like and what do you want in your 2027 course?' }} lang={lang}
          lead={{ es: 'Cada alumno es un mundo: lo que a uno le encanta, a otro no le sirve. Cuéntame lo tuyo y armo tu curso 2027 a tu medida.', en: 'Every student is a world of their own: what one loves, another doesn’t need. Tell me about you and I’ll tailor your 2027 course.' }}>
          <div className="bal-class-grid">{CLASS_TYPES.map(type => {
            const answer = review.classes[type.key] ?? {};
            return <article key={type.key} className={`bal-class${answer.feel === 'love' ? ' is-love' : ''}`}>
              <header><span className="bal-class-emoji">{type.emoji}</span><div><h3>{t(type.label)}</h3><p>{t(type.hint)}</p></div></header>
              <div className="bal-seg" role="group" aria-label={t({ es: 'Este año', en: 'This year' })}>
                {FEELS.map(feel => <button type="button" key={feel.key} className={answer.feel === feel.key ? 'is-on' : ''} onClick={() => setClass(type.key, 'feel', feel.key)} title={t(feel.label)}>
                  <span>{feel.emoji}</span><small>{t(feel.label)}</small></button>)}
              </div>
              <div className="bal-seg is-want" role="group" aria-label="2027">
                <em>2027</em>
                {WANTS.map(want => <button type="button" key={want.key} className={answer.want === want.key ? 'is-on' : ''} onClick={() => setClass(type.key, 'want', want.key)}>
                  {want.emoji} {t(want.label)}</button>)}
              </div>
            </article>;
          })}</div>
        </Card>}

        {step === 5 && <Card kicker="05" title={{ es: '¿Cómo aprendes mejor?', en: 'How do you learn best?' }} lang={lang}>
          <div className="bal-style">{STYLE.map(row => <Question key={row.key} lang={lang} label={row.label}>
            <Chips lang={lang} options={row.options} value={review.style[row.key] ?? ''} onPick={value => setIn('style', row.key, review.style[row.key] === value ? undefined : value)} />
          </Question>)}</div>
        </Card>}

        {step === 6 && <Grammar lang={lang} review={review} level={grammarLevel} setLevel={setGrammarLevel}
          onRate={(code, value) => setIn('grammar', code, value)} rated={rated} />}

        {step === 7 && <Card kicker="07" title={{ es: 'Las metas de tu curso 2027', en: 'Your 2027 course goals' }} lang={lang}>
          <Question lang={lang} label={{ es: '¿Para qué quieres tu español? (elige todos)', en: 'What do you want your Spanish for? (pick all)' }}>
            <div className="bal-chips is-multi">{GOALS.map(goal => <button type="button" key={goal.key} className={review.goals.includes(goal.key) ? 'is-on' : ''} onClick={() => toggle('goals', goal.key)}>
              <span>{goal.emoji}</span>{t(goal.label)}</button>)}</div>
          </Question>
          <Question lang={lang} label={{ es: '¿A qué nivel te gustaría llegar a fin de 2027?', en: 'What level would you like to reach by the end of 2027?' }}>
            <div className="bal-levels is-target">{LEVELS.filter(level => level !== 'A0').map(level => <button type="button" key={level} className={review.targetLevel === level ? 'is-on' : ''}
              onClick={() => set('targetLevel', review.targetLevel === level ? '' : level)}><b>{level}</b><small>{t(LEVEL_LABELS[level])}</small></button>)}</div>
          </Question>
          <Question lang={lang} label={{ es: '¿Cuántas clases te gustaría tomar?', en: 'How many classes would you like to take?' }}>
            <Chips lang={lang} options={FREQUENCIES} value={review.frequency} onPick={value => set('frequency', review.frequency === value ? '' : value)} />
          </Question>
          <label className="bal-field"><span>{t({ es: '✨ Tu sueño con el español, en tus palabras', en: '✨ Your dream with Spanish, in your own words' })}</span>
            <textarea rows={3} maxLength={1500} value={review.goalText} onChange={event => set('goalText', event.target.value)}
              placeholder={t({ es: 'Ej.: quiero pedir un café en Madrid sin pensar, o entender a mi suegra…', en: 'E.g.: I want to order coffee in Madrid without thinking, or understand my mother-in-law…' })} /></label>
        </Card>}

        {step === 8 && <Card kicker="08" title={{ es: '¿Qué puedo mejorar yo como profe?', en: 'What can I improve as your teacher?' }} lang={lang}
          lead={{ es: 'Sé 100 % sincero/a: intento adaptarme a cada alumno, y tu respuesta cambia de verdad cómo doy mis clases.', en: 'Be 100% honest: I try to adapt to every student, and your answer really changes how I teach.' }}>
          <div className="bal-improve">{IMPROVE.map(item => <div key={item.key} className={`bal-improve-row is-${review.improve[item.key] || 'none'}`}>
            <p><span>{item.emoji}</span>{t(item.label)}</p>
            <div className="bal-seg is-small">{IMPROVE_SCALE.map(scale => <button type="button" key={scale.key} className={review.improve[item.key] === scale.key ? 'is-on' : ''}
              onClick={() => setIn('improve', item.key, review.improve[item.key] === scale.key ? undefined : scale.key)}>{scale.emoji} {t(scale.label)}</button>)}</div>
          </div>)}</div>
          <label className="bal-field"><span>{t({ es: '🪄 Si fueras yo, ¿qué cambiarías?', en: '🪄 If you were me, what would you change?' })}</span>
            <textarea rows={3} maxLength={2000} value={review.improveText} onChange={event => set('improveText', event.target.value)} placeholder={t({ es: 'Todo suma, aunque sea un detalle', en: 'Everything helps, even a small detail' })} /></label>
          <Question lang={lang} label={{ es: '¿Qué tan probable es que me recomendés a un amigo?', en: 'How likely are you to recommend me to a friend?' }}>
            <div className="bal-nps">{Array.from({ length: 11 }, (_, value) => <button type="button" key={value} className={review.recommend === value ? 'is-on' : ''} style={{ ['--h' as string]: `${value * 12}` }}
              onClick={() => set('recommend', value)}>{value}</button>)}</div>
            <div className="bal-nps-legend"><span>{t({ es: 'Nada probable', en: 'Not likely' })}</span><span>{t({ es: '¡Seguro!', en: 'Definitely!' })}</span></div>
          </Question>
        </Card>}

        {step === 9 && <Card kicker="09" title={{ es: 'Un mensaje para mí 💌', en: 'A message for me 💌' }} lang={lang}>
          <label className="bal-field"><span>{t({ es: 'Lo que quieras decirme: un deseo, una idea, un gracias, una crítica…', en: 'Anything you want to tell me: a wish, an idea, a thank-you, a critique…' })}</span>
            <textarea rows={5} maxLength={2000} value={review.message} onChange={event => set('message', event.target.value)} placeholder={t({ es: 'Lo leo con muchísimo cariño ❤️', en: 'I’ll read it with lots of love ❤️' })} /></label>
          <CoursePreview review={review} lang={lang} />
          <button type="button" className="bal-send" disabled={status === 'sending'} onClick={send}>
            {status === 'sending' ? t({ es: 'Enviando…', en: 'Sending…' }) : t({ es: 'Enviar y crear mi curso 2027 🚀', en: 'Send and create my 2027 course 🚀' })}
          </button>
        </Card>}

        {error && <p className="bal-error" role="alert">{error}</p>}
        {step > 0 && <div className="bal-nav">
          <button type="button" className="bal-back" onClick={() => go(step - 1)}>← {t({ es: 'Atrás', en: 'Back' })}</button>
          {step < STEPS.length - 1 && <button type="button" className="bal-next" onClick={() => go(step + 1)}>
            {step === 1 && first ? t({ es: `¡Vamos, ${first}!`, en: `Let's go, ${first}!` }) : t({ es: 'Siguiente', en: 'Next' })} →</button>}
        </div>}
      </main>
    </>}
    <footer className="bal-foot">With love, <b>Teacher Ale</b> ❤️ · <a href="/" target="_blank" rel="noopener">SpanishCue</a></footer>
  </div>;
}

function Welcome({ lang, onStart }: { lang: Lang; onStart: () => void }) {
  const t = (value: Bi) => value[lang];
  const plan: { icon: string; title: Bi; text: Bi }[] = [
    { icon: '🎯', title: { es: 'Tu plan, solo tuyo', en: 'Your plan, only yours' }, text: { es: 'Con tus respuestas armo un camino a tu medida para 2027.', en: 'With your answers I’ll build a path made for you in 2027.' } },
    { icon: '🎮', title: { es: 'Clases que sorprenden', en: 'Classes that surprise' }, text: { es: 'Mundos 3D, conversaciones profundas y acentos de todo el mundo hispano.', en: '3D worlds, deep conversations and accents from all over the Spanish-speaking world.' } },
    { icon: '🧩', title: { es: 'Gramática sin miedo', en: 'Grammar without fear' }, text: { es: 'Repasamos justo lo que te cuesta, no lo que ya sabes.', en: 'We review exactly what’s hard for you, not what you already know.' } },
    { icon: '📈', title: { es: 'Progreso que se ve', en: 'Progress you can see' }, text: { es: 'Metas claras para que sientas cuánto avanzás.', en: 'Clear goals so you can feel how far you’re going.' } },
  ];
  return <section className="bal-welcome">
    <div className="bal-hero">
      <div className="bal-hero-copy">
        <p className="bal-kicker">✨ {t({ es: 'Balance 2026 · Preparamos tu curso 2027', en: '2026 review · Building your 2027 course' })}</p>
        <h1>{t({ es: '¡Qué año hicimos juntos!', en: 'What a year we had together!' })}</h1>
        <div className="bal-letter">
          <p>{t({ es: 'Este año hiciste algo que mucha gente nunca se anima a hacer: hablar en otro idioma, equivocarte, reírte y volver a intentarlo. Cada clase contigo fue un regalo para mí.', en: 'This year you did something many people never dare to do: speak another language, make mistakes, laugh and try again. Every class with you was a gift for me.' })}</p>
          <p>{t({ es: 'Ahora quiero escucharte, porque vamos a preparar juntos tu curso 2027. Cada alumno es un mundo: lo que a uno le encanta, a otro no le sirve. Por eso intento adaptarme a ti, y con tus respuestas voy a diseñar un curso hecho solo para ti.', en: 'Now I want to hear from you, because we’re going to build your 2027 course together. Every student is a world of their own: what one loves, another doesn’t need. That’s why I try to adapt to you, and with your answers I’ll design a course made just for you.' })}</p>
          <p className="bal-sign">With love, <b>Teacher Ale</b> ❤️</p>
        </div>
        <button type="button" className="bal-start" onClick={onStart}>{t({ es: 'Diseñar mi curso 2027', en: 'Design my 2027 course' })} <span>→</span></button>
        <p className="bal-time">⏱️ {t({ es: '8–10 minutos · se guarda solo mientras respondes', en: '8–10 minutes · it saves itself as you go' })}</p>
      </div>
      <div className="bal-hero-art" aria-hidden="true">
        <div className="bal-orb" />
        <img src="/brand/mascot/speaking.webp" alt="" width={360} height={360} />
        <span className="bal-float f1">¡Olé! 💃</span><span className="bal-float f2">2027 🚀</span><span className="bal-float f3">¿Vamos? 🔥</span>
      </div>
    </div>
    <h2 className="bal-plan-title">{t({ es: 'Así va a ser tu curso 2027', en: 'What your 2027 course will look like' })}</h2>
    <div className="bal-plan">{plan.map(item => <article key={item.icon}><span>{item.icon}</span><h3>{t(item.title)}</h3><p>{t(item.text)}</p></article>)}</div>
  </section>;
}

function Card({ kicker, title, lead, lang, children }: { kicker: string; title: Bi; lead?: Bi; lang: Lang; children: React.ReactNode }) {
  return <section className="bal-card">
    <p className="bal-step-num">{kicker}</p>
    <h2>{title[lang]}</h2>
    {lead && <p className="bal-lead">{lead[lang]}</p>}
    {children}
  </section>;
}

function Question({ label, lang, children }: { label: Bi; lang: Lang; children: React.ReactNode }) {
  return <div className="bal-q"><p className="bal-q-label">{label[lang]}</p>{children}</div>;
}

function Chips({ options, value, onPick, lang }: { options: { key: string; label: Bi }[]; value: string; onPick: (value: string) => void; lang: Lang }) {
  return <div className="bal-chips">{options.map(option => <button type="button" key={option.key} className={value === option.key ? 'is-on' : ''} onClick={() => onPick(option.key)}>{option.label[lang]}</button>)}</div>;
}

function BigSlider({ value, onChange, scale, lang }: { value: number; onChange: (value: number) => void; scale: [Bi, Bi]; lang: Lang }) {
  const set = value >= 0;
  const shown = set ? value : 50;
  const b = band(shown);
  return <div className={`bal-big${set ? '' : ' is-unset'}`} style={{ ['--v' as string]: `${shown}%`, ['--h' as string]: b.hue }}>
    <div className="bal-big-read"><span className="bal-big-emoji">{set ? b.emoji : '👆'}</span><b>{set ? `${value}%` : '—'}</b></div>
    <input type="range" min={0} max={100} value={shown} onChange={event => onChange(Number(event.target.value))} onPointerDown={() => !set && onChange(shown)} aria-label="%" />
    <div className="bal-scale"><span>{scale[0][lang]}</span><span>{scale[1][lang]}</span></div>
  </div>;
}

function MiniSlider({ value, onChange, lang }: { value: number | undefined; onChange: (value: number | undefined) => void; lang: Lang }) {
  const set = value !== undefined;
  const shown = set ? value : 50;
  const b = band(shown);
  return <div className={`bal-mini${set ? '' : ' is-unset'}`} style={{ ['--v' as string]: `${shown}%`, ['--h' as string]: b.hue }}>
    <input type="range" min={0} max={100} step={5} value={shown} onChange={event => onChange(Number(event.target.value))} onPointerDown={() => !set && onChange(shown)} aria-label="%" />
    <span className="bal-mini-read">{set ? <>{b.emoji} <b>{value}%</b> <small>{b.label[lang]}</small></> : <small>{lang === 'es' ? 'Toca la barra' : 'Tap the bar'}</small>}</span>
  </div>;
}

function Grammar({ lang, review, level, setLevel, onRate, rated }: { lang: Lang; review: Review; level: Level; setLevel: (level: Level) => void; onRate: (code: string, value: number | undefined) => void; rated: number }) {
  const t = (value: Bi) => value[lang];
  const levels = LEVELS.filter(item => topics.some(topic => topic.level === item));
  const groups = useMemo(() => {
    const map = new Map<string, Topic[]>();
    for (const topic of topics.filter(item => item.level === level || (level === 'A1' && item.level === 'A0'))) map.set(topic.category, [...(map.get(topic.category) ?? []), topic]);
    return [...map];
  }, [level]);
  const inLevel = (item: Level) => topics.filter(topic => topic.level === item || (item === 'A1' && topic.level === 'A0'));
  const visible: Level[] = levels.filter(item => item !== 'A0');
  return <section className="bal-card is-wide">
    <p className="bal-step-num">06</p>
    <h2>{t({ es: 'Todos los temas de gramática', en: 'Every grammar topic' })}</h2>
    <p className="bal-lead">{t({ es: `Aquí están los ${topics.length} temas de gramática del español, del A1 al C2, cada uno con una mini intro. Marca los que vimos o conoces: arrastra de 0 a 100 % según cómo te sientes. Los que no vimos, déjalos sin marcar. Con esto elijo qué repasamos y qué temas nuevos entran en tu curso 2027. No hace falta hacer todos los niveles.`, en: `Here are all ${topics.length} Spanish grammar topics, from A1 to C2, each with a short intro. Rate the ones we covered or you know: drag from 0 to 100% depending on how you feel. Leave the ones we haven’t seen unmarked. This is how I pick what we review and which new topics go into your 2027 course. You don’t need to do every level.` })}</p>
    <div className="bal-g-legend">{FEEL_BANDS.map(item => <span key={item.max} style={{ ['--h' as string]: item.hue }}>{item.emoji} {t(item.label)}</span>)}</div>
    <div className="bal-g-tabs" role="tablist">{visible.map(item => {
      const count = inLevel(item).filter(topic => review.grammar[topic.code] !== undefined).length;
      return <button type="button" role="tab" aria-selected={item === level} key={item} className={item === level ? 'is-on' : ''} onClick={() => setLevel(item)}>
        <b>{item}</b><small>{count ? `${count}/${inLevel(item).length} ✓` : `${inLevel(item).length} ${t({ es: 'temas', en: 'topics' })}`}</small></button>;
    })}</div>
    <p className="bal-g-count">🧩 {rated} {t({ es: 'temas marcados en total', en: 'topics rated in total' })}</p>
    {groups.map(([category, list]) => <details key={`${level}-${category}`} className="bal-g-group" open>
      <summary><span>{GRAMMAR_CATEGORIES[category]?.[lang] ?? category}</span><small>{list.filter(topic => review.grammar[topic.code] !== undefined).length}/{list.length}</small></summary>
      <ul>{list.map(topic => {
        const value = review.grammar[topic.code];
        return <li key={topic.code} className={value === undefined ? '' : 'is-rated'}>
          <div className="bal-g-text"><h4>{lang === 'en' ? topic.titleEn : topic.title}</h4><p>{lang === 'en' ? topic.introEn : topic.intro}</p>{lang === 'en' && <small className="bal-g-es">{topic.title}</small>}</div>
          <div className="bal-g-rate">
            <MiniSlider lang={lang} value={value} onChange={next => onRate(topic.code, next)} />
            {value !== undefined && <button type="button" className="bal-g-clear" onClick={() => onRate(topic.code, undefined)}>{t({ es: 'No lo vimos', en: 'Not covered' })}</button>}
          </div>
        </li>;
      })}</ul>
    </details>)}
    {level !== 'C2' && <button type="button" className="bal-g-next" onClick={() => setLevel(visible[visible.indexOf(level) + 1])}>
      {t({ es: `Ver temas de ${visible[visible.indexOf(level) + 1]}`, en: `See ${visible[visible.indexOf(level) + 1]} topics` })} →</button>}
  </section>;
}

function Recap({ review, lang, rated }: { review: Review; lang: Lang; rated: number }) {
  const t = (value: Bi) => value[lang];
  const mood = MOODS.find(item => item.value === review.mood);
  const skills = SKILLS.filter(skill => review.skills[skill.key] !== undefined).sort((a, b) => review.skills[b.key] - review.skills[a.key]);
  const loved = CLASS_TYPES.filter(type => review.classes[type.key]?.feel === 'love');
  return <div className="bal-recap">
    <div><span>{mood?.emoji ?? '🙂'}</span><b>{mood ? t(mood.label) : '—'}</b><small>{t({ es: 'tu año', en: 'your year' })}</small></div>
    <div><span>📈</span><b>{review.progress >= 0 ? `${review.progress}%` : '—'}</b><small>{t({ es: 'progreso', en: 'progress' })}</small></div>
    <div><span>{skills[0]?.emoji ?? '💪'}</span><b>{skills[0] ? t(skills[0].label) : '—'}</b><small>{t({ es: 'tu fuerte', en: 'your strength' })}</small></div>
    <div><span>🧩</span><b>{rated}</b><small>{t({ es: 'temas marcados', en: 'topics rated' })}</small></div>
    <div><span>😍</span><b>{loved.length ? loved.map(type => type.emoji).join(' ') : '—'}</b><small>{t({ es: 'te encanta', en: 'you love' })}</small></div>
  </div>;
}

function CoursePreview({ review, lang }: { review: Review; lang: Lang }) {
  const t = (value: Bi) => value[lang];
  const more = CLASS_TYPES.filter(type => review.classes[type.key]?.want === 'more' || (review.classes[type.key]?.feel === 'love' && review.classes[type.key]?.want !== 'less'));
  const focus = Object.entries(review.grammar).filter(([, score]) => score < 70).sort((a, b) => a[1] - b[1]).slice(0, 3)
    .map(([code]) => topics.find(topic => topic.code === code)).filter((topic): topic is Topic => Boolean(topic));
  const goals = GOALS.filter(goal => review.goals.includes(goal.key));
  const skills = SKILLS.filter(skill => review.skills[skill.key] !== undefined).sort((a, b) => review.skills[b.key] - review.skills[a.key]);
  const frequency = FREQUENCIES.find(item => item.key === review.frequency);
  const rows: { icon: string; label: Bi; value: string }[] = [
    { icon: '🎯', label: { es: 'Meta', en: 'Goal' }, value: [review.targetLevel ? `${review.level ? `${review.level} → ` : ''}${review.targetLevel}` : '', ...goals.map(goal => `${goal.emoji} ${t(goal.label)}`)].filter(Boolean).join(' · ') },
    { icon: '🎮', label: { es: 'Más de', en: 'More of' }, value: more.map(type => `${type.emoji} ${t(type.label)}`).join(' · ') },
    { icon: '🧩', label: { es: 'Primeros temas a reforzar', en: 'First topics to strengthen' }, value: focus.map(topic => lang === 'en' ? topic.titleEn : topic.title).join(' · ') },
    { icon: '💪', label: { es: 'Tu punto fuerte', en: 'Your strength' }, value: skills[0] ? `${skills[0].emoji} ${t(skills[0].label)}` : '' },
    { icon: '🗓️', label: { es: 'Ritmo', en: 'Pace' }, value: frequency ? t(frequency.label) : '' },
  ].filter(row => row.value);
  return <div className="bal-course">
    <p className="bal-course-kicker">✨ {t({ es: 'Vista previa de tu curso 2027', en: 'Preview of your 2027 course' })}</p>
    <h3>{t({ es: `Curso 2027 de ${review.name.trim().split(/\s+/)[0] || '…'}`, en: `${review.name.trim().split(/\s+/)[0] || '…'}'s 2027 course` })}</h3>
    {rows.length ? <ul>{rows.map(row => <li key={row.icon}><span>{row.icon}</span><div><small>{t(row.label)}</small><b>{row.value}</b></div></li>)}</ul>
      : <p>{t({ es: 'Responde las preguntas y tu curso se va armando aquí.', en: 'Answer the questions and your course takes shape here.' })}</p>}
    <p className="bal-course-note">{t({ es: 'Teacher Ale lo termina de diseñar con tus respuestas.', en: 'Teacher Ale finishes designing it with your answers.' })}</p>
  </div>;
}

function Thanks({ review, lang }: { review: Review; lang: Lang }) {
  const t = (value: Bi) => value[lang];
  const first = review.name.trim().split(/\s+/)[0];
  // Rendered only after the student sends (never on the server), so random confetti cannot mismatch hydration.
  const [pieces] = useState(() => Array.from({ length: 90 }, () => ({ left: Math.random() * 100, delay: Math.random() * 2.5, duration: 3 + Math.random() * 3, hue: Math.floor(Math.random() * 360), size: 6 + Math.random() * 8, rotate: Math.random() * 360 })));
  const rated = Object.keys(review.grammar).length;
  return <main className="bal-stage">
    <div className="bal-confetti" aria-hidden="true">{pieces.map((piece, index) => <i key={index} style={{ left: `${piece.left}%`, animationDelay: `${piece.delay}s`, animationDuration: `${piece.duration}s`, background: `hsl(${piece.hue} 90% 62%)`, width: piece.size, height: piece.size * 0.45, transform: `rotate(${piece.rotate}deg)` }} />)}</div>
    <section className="bal-card bal-thanks">
      <img src="/brand/mascot/standing.webp" alt="" width={180} height={180} />
      <h2>{t({ es: `¡Gracias, ${first}! 🎉`, en: `Thank you, ${first}! 🎉` })}</h2>
      <p className="bal-lead">{t({ es: 'Tu balance ya me llegó y tu curso 2027 ya está en marcha. Lo voy a preparar con calma y vas a notar los cambios desde nuestra primera clase de enero.', en: 'Your review has reached me and your 2027 course is already under way. I’ll prepare it carefully, and you’ll notice the changes from our very first class in January.' })}</p>
      <Recap review={review} lang={lang} rated={rated} />
      <CoursePreview review={review} lang={lang} />
      <p className="bal-sign is-big">{t({ es: '¡Nos vemos en 2027!', en: 'See you in 2027!' })}<br />With love, <b>Teacher Ale</b> ❤️</p>
    </section>
  </main>;
}
