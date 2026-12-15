import topicsData from './topics.json';
import {
  CLASS_TYPES, FEELS, GOALS, GRAMMAR_CATEGORIES, HIGHLIGHTS, IMPROVE, IMPROVE_SCALE, LEVEL_LABELS, MOODS,
  SKILLS, STYLE, TIME_WITH_ALE, WANTS, FREQUENCIES, type Level,
} from './questions';
import type { YearReview } from './review';

/**
 * Teacher-facing feedback for Ale, computed from each student's answers (no AI call, no data leaves
 * the Worker): how to approach that student's 2027 classes, which grammar to review first, what
 * he could improve, plus the summary across every student. Spanish only: only Ale reads it.
 */
export type Topic = { code: string; id: number; level: Level; category: string; title: string; path: string; intro: string };
export const topics = topicsData as Topic[];
const topicByCode = new Map(topics.map(topic => [topic.code, topic]));

export type Item = { text: string; href?: string; tone?: 'good' | 'warn' | 'alert' | 'idea' };
export type Section = { icon: string; title: string; items: Item[] };
export type Plan = { headline: string; alerts: Item[]; mix: { key: string; label: string; emoji: string; share: number }[]; firstClass: Item | null; sections: Section[] };

const es = (list: { key: string; label: { es: string } }[], key: string) => list.find(item => item.key === key)?.label.es ?? key;

/** Ready-to-teach SpanishCue classes Ale can open for each kind of class. */
export const CLASS_LINKS: Record<string, { title: string; href: string }[]> = {
  conversation: [
    { title: 'Dormir es un lujo', href: '/dormir-es-un-lujo' }, { title: 'Si pudiera volver atrás', href: '/si-pudiera-volver-atras' },
    { title: 'Cambiar de vida', href: '/cambiar-de-vida' }, { title: 'Nadie es perfecto', href: '/nadie-es-perfecto' },
  ],
  worlds3d: [
    { title: 'Noche abierta', href: '/noche-abierta' }, { title: 'Gimnasio La Estación', href: '/gimnasio-la-estacion' },
    { title: 'Vuelo cancelado', href: '/vuelo-cancelado' }, { title: 'Refugio de montaña', href: '/refugio-de-montana' },
  ],
  listening: [
    { title: 'Latinoamérica al oído', href: '/latinoamerica-al-oido' }, { title: 'Radio después de medianoche', href: '/radio-despues-de-medianoche' },
  ],
  roleplays: [{ title: 'Roleplays de México', href: '/roleplays-mexico' }, { title: 'La boda', href: '/la-boda' }],
  culture: [{ title: 'México', href: '/mexico' }, { title: 'España', href: '/espana' }, { title: 'Tradiciones que nadie entiende', href: '/tradiciones-que-nadie-entiende' }],
  games: [{ title: 'Red flag o no', href: '/red-flag-o-no-a2' }, { title: 'La ruleta de la vida', href: '/life-roulette' }, { title: 'Uno o el otro', href: '/modo-play-uno-o-el-otro' }],
  homework: [{ title: 'Autoestudio (tarea online)', href: '/autoestudio' }],
  verbs: [{ title: 'Entrenador de verbos', href: '/practicar-conjugacion' }],
  vocab: [{ title: 'Chunks para charlar', href: '/chunks-para-charlar' }, { title: 'Banco de palabras', href: '/banco-de-palabras' }],
};

const FEEL_SCORE: Record<string, number> = { love: 3, like: 2, never: 1, meh: 0 };
const WANT_SCORE: Record<string, number> = { more: 2, same: 0, less: -2 };

/** How much of a class each kind deserves for this student: liking + wanting more. */
export function classMix(review: YearReview) {
  const scored = CLASS_TYPES.map(type => {
    const answer = review.classes[type.key] ?? {};
    const score = (answer.feel ? FEEL_SCORE[answer.feel] : 1) + (answer.want ? WANT_SCORE[answer.want] : 0);
    return { key: type.key, label: type.label.es, emoji: type.emoji, score, answered: Boolean(answer.feel || answer.want) };
  }).filter(item => item.answered && item.score > 1).sort((a, b) => b.score - a.score).slice(0, 4);
  const total = scored.reduce((sum, item) => sum + item.score, 0);
  if (!total) return [];
  const mix = scored.map(item => ({ key: item.key, label: item.label, emoji: item.emoji, share: Math.max(10, Math.round(item.score / total * 20) * 5) }));
  const drift = 100 - mix.reduce((sum, item) => sum + item.share, 0);
  mix[0].share += drift;
  return mix;
}

const STYLE_ADVICE: Record<string, Record<string, string>> = {
  corrections: {
    instant: 'Corrígele en el momento: lo pide. Corrección breve y que repita la frase bien.',
    end: 'No lo cortes mientras habla: anota los errores y dedica los últimos 5 minutos a repasarlos.',
    written: 'Mándale las correcciones por escrito después de cada clase (lista corta de 3–5 errores).',
  },
  pace: {
    slower: 'Baja el ritmo: menos contenido por clase, más repetición y chequeos de comprensión.',
    perfect: 'El ritmo le resulta perfecto: mantenlo.',
    faster: 'Puedes acelerar: más contenido por clase y menos repaso de lo que ya domina.',
  },
  english: {
    more: 'Necesita un poco más de inglés de apoyo (sobre todo para explicar gramática).',
    same: 'El equilibrio español/inglés está bien así.',
    less: 'Quiere solo español: evita el inglés, explica con ejemplos y gestos.',
  },
  homework: {
    none: 'Sin tarea: todo el trabajo pasa en clase.',
    light: 'Tarea liviana: un ejercicio corto de Autoestudio por semana.',
    lots: 'Quiere mucha tarea: asígnale Autoestudio semanal y revísalo en clase.',
  },
  structure: {
    planned: 'Prefiere clases planificadas con un tema claro: anúnciale el plan al empezar.',
    mixed: 'Mitad plan, mitad charla espontánea.',
    free: 'Prefiere clases espontáneas: parte de lo que le pasó en la semana.',
  },
};

const SKILL_ACTIVITY: Record<string, { text: string; href?: string }> = {
  speaking: { text: 'Más tiempo de habla: conversación con preguntas abiertas y mundos 3D', href: '/noche-abierta' },
  listening: { text: 'Comprensión auditiva con acentos distintos', href: '/latinoamerica-al-oido' },
  reading: { text: 'Lecturas cortas al inicio de la clase de gramática' },
  writing: { text: 'Escritura breve como tarea (Autoestudio) con devolución', href: '/autoestudio' },
  vocabulary: { text: 'Chunks y frases útiles de su vida real', href: '/chunks-para-charlar' },
  pronunciation: { text: 'Pronunciación: sonidos y entonación', href: '/the-sound-map' },
  grammar: { text: 'Gramática de su nivel, un tema por clase, con práctica oral' },
  confidence: { text: 'Baja la presión: roleplays y juegos donde equivocarse no importa', href: '/red-flag-o-no-a2' },
};

const GOAL_ACTION: Record<string, { text: string; href?: string }> = {
  fluency: { text: 'Fluidez: 60 % de cada clase hablando, corrección al final', href: '/dormir-es-un-lujo' },
  travel: { text: 'Viajes: roleplays de situaciones reales (aeropuerto, hotel, restaurante)', href: '/vuelo-cancelado' },
  work: { text: 'Trabajo: vocabulario de su profesión, reuniones, emails y entrevistas' },
  exam: { text: 'Examen: gramática completa de su nivel + simulacros cronometrados' },
  move: { text: 'Mudanza: trámites, alquiler, médico, banco y acentos del país elegido', href: '/hospital-san-casi-vivo' },
  family: { text: 'Familia y amigos: español coloquial, anécdotas y emociones' },
  media: { text: 'Series y música: escucha con acentos variados y español coloquial', href: '/radio-despues-de-medianoche' },
  grammar: { text: 'Dominar la gramática: recorrer los temas que marcó más bajos, en orden' },
  brain: { text: 'Mente activa: desafíos, dilemas y juegos de palabras', href: '/modo-play-uno-o-el-otro' },
  fun: { text: 'Diversión: mundos 3D y juegos, la clase tiene que ser un plan', href: '/gimnasio-la-estacion' },
};

export function weakTopics(review: YearReview) {
  return Object.entries(review.grammar)
    .map(([code, score]) => ({ topic: topicByCode.get(code), score }))
    .filter((row): row is { topic: Topic; score: number } => Boolean(row.topic))
    .sort((a, b) => a.score - b.score || a.topic.code.localeCompare(b.topic.code));
}

function categoryAverages(review: YearReview) {
  const sums = new Map<string, { sum: number; n: number }>();
  for (const { topic, score } of weakTopics(review)) {
    const entry = sums.get(topic.category) ?? { sum: 0, n: 0 };
    entry.sum += score; entry.n += 1; sums.set(topic.category, entry);
  }
  return [...sums].map(([category, { sum, n }]) => ({ category, label: GRAMMAR_CATEGORIES[category]?.es ?? category, avg: Math.round(sum / n), n }))
    .sort((a, b) => a.avg - b.avg);
}

export function studentPlan(review: YearReview): Plan {
  const first = review.name.split(' ')[0];
  const mood = MOODS.find(item => item.value === review.mood);
  const parts = [
    review.level ? `${review.level} (${LEVEL_LABELS[review.level as Level].es})` : 'nivel sin marcar',
    mood ? `año ${mood.emoji} ${mood.label.es.toLowerCase()}` : null,
    review.targetLevel ? `meta 2027: ${review.targetLevel}` : null,
    review.recommend >= 0 ? `te recomienda ${review.recommend}/10` : null,
  ].filter(Boolean);
  const headline = `${first}: ${parts.join(' · ')}`;

  const alerts: Item[] = [];
  if (review.mood && review.mood <= 2) alerts.push({ tone: 'alert', text: `Su año fue ${mood?.label.es.toLowerCase()}: háblalo en privado al empezar la próxima clase.` });
  if (review.recommend >= 0 && review.recommend <= 6) alerts.push({ tone: 'alert', text: `Te recomendaría ${review.recommend}/10: riesgo de que deje. Lee sus mejoras 🔥 y aplica al menos una ya.` });
  if (review.progress >= 0 && review.progress < 40) alerts.push({ tone: 'warn', text: `Siente poco progreso (${review.progress} %): muéstrale avances concretos (antes/después) en enero.` });
  if (review.style.pace === 'slower') alerts.push({ tone: 'warn', text: 'Siente que vas muy rápido.' });

  const mix = classMix(review);
  const sections: Section[] = [];

  const approach: Item[] = [];
  if (mix.length) approach.push({ tone: 'good', text: `Base de sus clases: ${mix.map(item => `${item.emoji} ${item.label} ${item.share} %`).join(' · ')}` });
  for (const type of CLASS_TYPES) {
    const answer = review.classes[type.key];
    if (!answer) continue;
    const link = CLASS_LINKS[type.key]?.[0];
    if (answer.want === 'more' && answer.feel === 'never') approach.push({ tone: 'idea', text: `Quiere probar ${type.label.es}: estrénalo en enero${link ? ` (ej.: ${link.title})` : ''}.`, href: link?.href });
    else if (answer.want === 'more') approach.push({ tone: 'good', text: `Más ${type.label.es}${link ? ` · ej.: ${link.title}` : ''}`, href: link?.href });
    else if (answer.want === 'less' || answer.feel === 'meh') approach.push({ tone: 'warn', text: `Menos ${type.label.es}${answer.feel === 'love' ? ' (aunque le encanta: quizás por tiempo)' : ''}.` });
  }
  for (const row of STYLE) {
    const choice = review.style[row.key];
    if (choice && STYLE_ADVICE[row.key]?.[choice]) approach.push({ text: STYLE_ADVICE[row.key][choice] });
  }
  if (review.frequency) approach.push({ text: `Frecuencia deseada: ${es(FREQUENCIES, review.frequency)}.` });
  if (approach.length) sections.push({ icon: '🧭', title: 'Cómo encarar sus clases en 2027', items: approach });

  const rated = weakTopics(review);
  if (rated.length) {
    const grammar: Item[] = [];
    const weak = rated.filter(row => row.score < 50).slice(0, 8);
    const middle = rated.filter(row => row.score >= 50 && row.score < 70).slice(0, 5);
    const strong = rated.filter(row => row.score >= 85);
    for (const { topic, score } of weak) grammar.push({ tone: 'alert', text: `${score} % · ${topic.title} (${topic.level})`, href: topic.path });
    for (const { topic, score } of middle) grammar.push({ tone: 'warn', text: `${score} % · ${topic.title} (${topic.level}): repaso corto`, href: topic.path });
    const cats = categoryAverages(review).filter(cat => cat.avg < 70).slice(0, 3);
    if (cats.length) grammar.push({ tone: 'idea', text: `Áreas más flojas: ${cats.map(cat => `${cat.label} (${cat.avg} %)`).join(', ')}` });
    if (strong.length) grammar.push({ tone: 'good', text: `${strong.length} temas que siente dominados (≥ 85 %): no hace falta repetirlos, úsalos en conversación.` });
    const avg = Math.round(rated.reduce((sum, row) => sum + row.score, 0) / rated.length);
    grammar.unshift({ text: `Marcó ${rated.length} temas · promedio de confianza ${avg} %.` });
    sections.push({ icon: '🧩', title: 'Gramática: por dónde empezar', items: grammar });
  }

  const skills = SKILLS.filter(skill => review.skills[skill.key] !== undefined)
    .map(skill => ({ skill, score: review.skills[skill.key] })).sort((a, b) => a.score - b.score);
  if (skills.length) {
    const items: Item[] = skills.slice(0, 3).filter(row => row.score < 70).map(({ skill, score }) => ({
      tone: 'warn' as const, text: `${skill.emoji} ${skill.label.es} ${score} % → ${SKILL_ACTIVITY[skill.key].text}`, href: SKILL_ACTIVITY[skill.key].href,
    }));
    const best = skills[skills.length - 1];
    items.push({ tone: 'good', text: `Su fuerte: ${best.skill.emoji} ${best.skill.label.es} (${best.score} %). Apóyate en eso para motivarlo.` });
    sections.push({ icon: '📊', title: 'Habilidades', items });
  }

  const goals: Item[] = review.goals.map(key => ({ tone: 'idea' as const, text: `${GOALS.find(goal => goal.key === key)?.emoji ?? ''} ${GOAL_ACTION[key]?.text ?? es(GOALS, key)}`, href: GOAL_ACTION[key]?.href }));
  if (review.goalText) goals.push({ text: `En sus palabras: «${review.goalText}»` });
  if (review.targetLevel && review.level && review.targetLevel > review.level) goals.push({ tone: 'good', text: `Quiere pasar de ${review.level} a ${review.targetLevel}: ármale un mapa de temas por mes.` });
  if (goals.length) sections.push({ icon: '🎯', title: 'Sus objetivos y qué hacer', items: goals });

  const keyItems = IMPROVE.filter(item => review.improve[item.key] === 'key');
  const betterItems = IMPROVE.filter(item => review.improve[item.key] === 'better');
  const okItems = IMPROVE.filter(item => review.improve[item.key] === 'ok');
  const improve: Item[] = [
    ...keyItems.map(item => ({ tone: 'alert' as const, text: `🔥 ${item.label.es}` })),
    ...betterItems.map(item => ({ tone: 'warn' as const, text: `🔧 ${item.label.es}` })),
  ];
  if (okItems.length) improve.push({ tone: 'good', text: `✨ Perfecto así: ${okItems.map(item => item.label.es.toLowerCase()).join(', ')}` });
  if (review.improveText) improve.push({ text: `En sus palabras: «${review.improveText}»` });
  if (improve.length) sections.push({ icon: '🔧', title: 'Qué puedes mejorar tú con este alumno', items: improve });

  const year: Item[] = [];
  if (review.word) year.push({ text: `Su año en una palabra: «${review.word}»` });
  if (review.highlights.length) year.push({ tone: 'good', text: `Lo mejor: ${review.highlights.map(key => es(HIGHLIGHTS, key).toLowerCase()).join(' · ')}` });
  if (review.proud) year.push({ tone: 'good', text: `Orgulloso/a de: «${review.proud}»` });
  if (review.hardest) year.push({ tone: 'warn', text: `Lo más difícil: «${review.hardest}»` });
  if (review.time) year.push({ text: `Tiempo contigo: ${es(TIME_WITH_ALE, review.time)}.` });
  if (review.message) year.push({ tone: 'idea', text: `Mensaje para ti: «${review.message}»` });
  if (year.length) sections.push({ icon: '💛', title: 'Su año', items: year });

  return { headline, alerts, mix, firstClass: firstClass(review, mix, rated), sections };
}

function firstClass(review: YearReview, mix: ReturnType<typeof classMix>, rated: ReturnType<typeof weakTopics>): Item | null {
  const grammarOk = review.classes.grammar?.want !== 'less';
  const weakest = rated.find(row => row.score < 60);
  if (weakest && grammarOk && (mix[0]?.key === 'grammar' || review.goals.includes('grammar') || review.goals.includes('exam'))) {
    return { tone: 'good', text: `Primera clase de enero: «${weakest.topic.title}» (${weakest.score} %), el tema que más le cuesta.`, href: weakest.topic.path };
  }
  const top = mix.find(item => item.key !== 'grammar' && CLASS_LINKS[item.key]);
  if (top) {
    const link = CLASS_LINKS[top.key][0];
    const extra = weakest && grammarOk ? ` y cierra con 10 min de «${weakest.topic.title}»` : '';
    return { tone: 'good', text: `Primera clase de enero: ${top.emoji} ${link.title} (${top.label.toLowerCase()}, lo que más disfruta)${extra}.`, href: link.href };
  }
  if (weakest) return { tone: 'good', text: `Primera clase de enero: «${weakest.topic.title}» (${weakest.score} %).`, href: weakest.topic.path };
  return null;
}

/** Everything across students for the top of /admin/balance. */
export function summarize(reviews: YearReview[]) {
  const n = reviews.length;
  const avg = (values: number[]) => values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length * 10) / 10 : null;
  const moods = reviews.map(r => r.mood).filter(Boolean);
  const progress = reviews.map(r => r.progress).filter(v => v >= 0);
  const recommend = reviews.map(r => r.recommend).filter(v => v >= 0);
  const classes = CLASS_TYPES.map(type => {
    const counts = Object.fromEntries([...FEELS, ...WANTS].map(item => [item.key, 0])) as Record<string, number>;
    for (const review of reviews) {
      const answer = review.classes[type.key];
      if (answer?.feel) counts[answer.feel] += 1;
      if (answer?.want) counts[answer.want] += 1;
    }
    return { key: type.key, label: type.label.es, emoji: type.emoji, counts, net: counts.more - counts.less, liked: counts.love + counts.like };
  }).sort((a, b) => b.net - a.net || b.liked - a.liked);
  const skills = SKILLS.map(skill => ({ ...skill, avg: avg(reviews.map(r => r.skills[skill.key]).filter((v): v is number => v !== undefined)) }))
    .filter(skill => skill.avg !== null).sort((a, b) => (a.avg ?? 0) - (b.avg ?? 0));
  const grammarRows = new Map<string, number[]>();
  for (const review of reviews) for (const [code, score] of Object.entries(review.grammar)) grammarRows.set(code, [...(grammarRows.get(code) ?? []), score]);
  const grammar = [...grammarRows].map(([code, scores]) => ({ topic: topicByCode.get(code)!, avg: avg(scores)!, n: scores.length }))
    .filter(row => row.topic).sort((a, b) => a.avg - b.avg || b.n - a.n);
  const improve = IMPROVE.map(item => {
    const counts = Object.fromEntries(IMPROVE_SCALE.map(scale => [scale.key, 0])) as Record<string, number>;
    for (const review of reviews) if (review.improve[item.key]) counts[review.improve[item.key]] += 1;
    return { ...item, counts, weight: counts.key * 2 + counts.better };
  }).sort((a, b) => b.weight - a.weight);
  const count = <T extends { key: string }>(list: T[], pickKeys: (review: YearReview) => string[]) =>
    list.map(item => ({ ...item, n: reviews.filter(review => pickKeys(review).includes(item.key)).length })).filter(item => item.n).sort((a, b) => b.n - a.n);
  const goals = count(GOALS, review => review.goals);
  const highlights = count(HIGHLIGHTS, review => review.highlights);
  const styles = STYLE.map(row => ({ ...row, options: row.options.map(option => ({ ...option, n: reviews.filter(r => r.style[row.key] === option.key).length })) }));

  const plan: Item[] = [];
  if (n) {
    const loved = classes.filter(c => c.net > 0).slice(0, 3);
    if (loved.length) plan.push({ tone: 'good', text: `Más de: ${loved.map(c => `${c.emoji} ${c.label} (+${c.net})`).join(', ')}.` });
    const less = classes.filter(c => c.net < 0);
    if (less.length) plan.push({ tone: 'warn', text: `Menos de: ${less.map(c => `${c.emoji} ${c.label} (${c.net})`).join(', ')}.` });
    const hot = improve.filter(i => i.weight > 0).slice(0, 3);
    if (hot.length) plan.push({ tone: 'alert', text: `Tus 3 mejoras prioritarias: ${hot.map(i => `${i.emoji} ${i.label.es.toLowerCase()}`).join(' · ')}.` });
    const weakG = grammar.filter(g => g.avg < 60).slice(0, 3);
    if (weakG.length) plan.push({ tone: 'idea', text: `Temas de gramática para clases grupales o material de repaso: ${weakG.map(g => g.topic.title).join(' · ')}.` });
    if (skills[0]) plan.push({ tone: 'idea', text: `Habilidad más floja del grupo: ${skills[0].emoji} ${skills[0].label.es} (${skills[0].avg} %) → ${SKILL_ACTIVITY[skills[0].key].text}.` });
    const risk = reviews.filter(r => (r.recommend >= 0 && r.recommend <= 6) || (r.mood && r.mood <= 2));
    if (risk.length) plan.push({ tone: 'alert', text: `Atención personal en enero: ${risk.map(r => r.name).join(', ')}.` });
  }
  return { n, mood: avg(moods), progress: avg(progress), recommend: avg(recommend), classes, skills, grammar, improve, goals, highlights, styles, plan };
}
