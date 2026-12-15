import type { YearReview } from './review';

/** Fictional answers for the «Ver ejemplo» mode of /admin/balance (never stored, clearly labelled). */
const base: YearReview = {
  name: '', email: '', level: '', time: '', mood: 0, word: '', progress: -1, skills: {}, highlights: [], proud: '', hardest: '',
  classes: {}, style: {}, grammar: {}, goals: [], goalText: '', targetLevel: '', frequency: '', improve: {}, improveText: '', message: '', recommend: -1,
};
export const sampleReviews: YearReview[] = [
  { ...base, name: 'Emma (ejemplo)', level: 'B1', time: 'year', mood: 5, word: 'confianza', progress: 80,
    skills: { speaking: 70, listening: 45, reading: 85, writing: 60, vocabulary: 65, pronunciation: 75, grammar: 55, confidence: 80 },
    highlights: ['first-conversation', '3d-worlds', 'laughs'], proud: 'Hablé con mi vecina colombiana 20 minutos.', hardest: 'Entender cuando hablan rápido.',
    classes: { conversation: { feel: 'love', want: 'more' }, worlds3d: { feel: 'love', want: 'more' }, grammar: { feel: 'like', want: 'same' }, listening: { feel: 'never', want: 'more' }, homework: { feel: 'meh', want: 'less' } },
    style: { corrections: 'end', pace: 'perfect', english: 'less', homework: 'light', structure: 'mixed' },
    grammar: { G050: 40, G048: 55, G101: 30, G102: 35, G046: 90, G047: 88, G071: 62 },
    goals: ['fluency', 'travel', 'media'], goalText: 'Viajar por Sudamérica tres meses en 2027.', targetLevel: 'B2', frequency: '2',
    improve: { 'speak-time': 'key', accents: 'better', corrections: 'ok', explanations: 'ok' }, improveText: 'Más audios con acentos distintos.', message: '¡Gracias por este año, eres el mejor profe!', recommend: 10 },
  { ...base, name: 'Daniel (ejemplo)', level: 'A2', time: 'half', mood: 2, word: 'difícil', progress: 35,
    skills: { speaking: 30, listening: 40, reading: 60, writing: 50, vocabulary: 45, pronunciation: 55, grammar: 35, confidence: 25 },
    highlights: ['grammar-click'], hardest: 'Los verbos irregulares y hablar sin miedo.',
    classes: { grammar: { feel: 'like', want: 'more' }, verbs: { feel: 'never', want: 'more' }, conversation: { feel: 'meh', want: 'same' }, worlds3d: { feel: 'like', want: 'same' } },
    style: { corrections: 'written', pace: 'slower', english: 'more', homework: 'lots', structure: 'planned' },
    grammar: { G030: 25, G031: 30, G033: 45, G020: 70, G021: 60, G048: 20 },
    goals: ['exam', 'grammar', 'work'], targetLevel: 'B1', frequency: '2',
    improve: { review: 'key', progress: 'key', explanations: 'better', 'homework-feedback': 'better' }, improveText: 'Repasar más antes de pasar a otro tema.', recommend: 6 },
  { ...base, name: 'Sophie (ejemplo)', level: 'C1', time: 'long', mood: 4, word: 'matices', progress: 65,
    skills: { speaking: 85, listening: 80, reading: 90, writing: 70, vocabulary: 75, pronunciation: 80, grammar: 70, confidence: 85 },
    highlights: ['work', 'culture'], proud: 'Di una presentación en español en el trabajo.',
    classes: { conversation: { feel: 'love', want: 'more' }, culture: { feel: 'love', want: 'more' }, games: { feel: 'meh', want: 'less' }, grammar: { feel: 'like', want: 'same' } },
    style: { corrections: 'instant', pace: 'faster', english: 'less', homework: 'none', structure: 'free' },
    grammar: { G180: 50, G181: 45, G176: 65, G170: 88 },
    goals: ['work', 'move'], targetLevel: 'C2', frequency: '1',
    improve: { challenge: 'key', variety: 'better', organization: 'ok' }, message: 'Quiero más desafío, ¡pero me encantan las clases!', recommend: 9 },
];
