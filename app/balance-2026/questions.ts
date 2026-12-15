/**
 * «Balance 2026»: the questions of Teacher Ale's end-of-year form, shared by the student form
 * (/balance-2026), the API validation and the owner summary (/admin/balance). Every label is
 * bilingual: the form shows Spanish and an EN switch. Keys are stable: saved answers use them.
 */
export type Bi = { es: string; en: string };
export const BALANCE_YEAR = 2026;
export const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type Level = typeof LEVELS[number];

export const LEVEL_LABELS: Record<Level, Bi> = {
  A0: { es: 'Empecé de cero', en: 'Total beginner' },
  A1: { es: 'Básico', en: 'Beginner' },
  A2: { es: 'Básico alto', en: 'Elementary' },
  B1: { es: 'Intermedio', en: 'Intermediate' },
  B2: { es: 'Intermedio alto', en: 'Upper intermediate' },
  C1: { es: 'Avanzado', en: 'Advanced' },
  C2: { es: 'Maestría', en: 'Mastery' },
};

export const TIME_WITH_ALE: { key: string; label: Bi }[] = [
  { key: 'new', label: { es: 'Menos de 3 meses', en: 'Less than 3 months' } },
  { key: 'half', label: { es: '3 a 6 meses', en: '3 to 6 months' } },
  { key: 'year', label: { es: '6 a 12 meses', en: '6 to 12 months' } },
  { key: 'long', label: { es: 'Más de un año', en: 'More than a year' } },
];

export const MOODS: { value: number; emoji: string; label: Bi }[] = [
  { value: 1, emoji: '😩', label: { es: 'Difícil', en: 'Tough' } },
  { value: 2, emoji: '😕', label: { es: 'Regular', en: 'So-so' } },
  { value: 3, emoji: '🙂', label: { es: 'Bien', en: 'Good' } },
  { value: 4, emoji: '😄', label: { es: 'Muy bien', en: 'Great' } },
  { value: 5, emoji: '🤩', label: { es: '¡Increíble!', en: 'Amazing!' } },
];

export const SKILLS: { key: string; emoji: string; label: Bi }[] = [
  { key: 'speaking', emoji: '🗣️', label: { es: 'Hablar', en: 'Speaking' } },
  { key: 'listening', emoji: '🎧', label: { es: 'Entender cuando escucho', en: 'Listening' } },
  { key: 'reading', emoji: '📖', label: { es: 'Leer', en: 'Reading' } },
  { key: 'writing', emoji: '✍️', label: { es: 'Escribir', en: 'Writing' } },
  { key: 'vocabulary', emoji: '🧠', label: { es: 'Vocabulario', en: 'Vocabulary' } },
  { key: 'pronunciation', emoji: '👄', label: { es: 'Pronunciación', en: 'Pronunciation' } },
  { key: 'grammar', emoji: '🧩', label: { es: 'Gramática en general', en: 'Grammar overall' } },
  { key: 'confidence', emoji: '💪', label: { es: 'Confianza para hablar sin miedo', en: 'Confidence to speak without fear' } },
];

export const HIGHLIGHTS: { key: string; emoji: string; label: Bi }[] = [
  { key: 'first-conversation', emoji: '💬', label: { es: 'Mi primera conversación larga en español', en: 'My first long conversation in Spanish' } },
  { key: 'understood-native', emoji: '👂', label: { es: 'Entendí a un nativo (o una serie)', en: 'I understood a native speaker (or a show)' } },
  { key: 'grammar-click', emoji: '💡', label: { es: 'Un tema de gramática que por fin entendí', en: 'A grammar topic that finally clicked' } },
  { key: 'trip', emoji: '✈️', label: { es: 'Usé mi español en un viaje', en: 'I used my Spanish on a trip' } },
  { key: 'work', emoji: '💼', label: { es: 'Usé mi español en el trabajo', en: 'I used my Spanish at work' } },
  { key: '3d-worlds', emoji: '🎮', label: { es: 'Las clases en mundos 3D', en: 'The classes in 3D worlds' } },
  { key: 'laughs', emoji: '😂', label: { es: 'Las risas y charlas en clase', en: 'The laughs and chats in class' } },
  { key: 'culture', emoji: '🌎', label: { es: 'Aprender sobre países y cultura', en: 'Learning about countries and culture' } },
  { key: 'family', emoji: '❤️', label: { es: 'Hablar con familia, pareja o amigos', en: 'Talking with family, partner or friends' } },
  { key: 'confidence', emoji: '🚀', label: { es: 'Perdí el miedo a hablar', en: 'I lost my fear of speaking' } },
];

/** Kinds of class Teacher Ale gives. `feel`: how it went this year. `want`: more, same or less in 2027. */
export const CLASS_TYPES: { key: string; emoji: string; label: Bi; hint: Bi }[] = [
  { key: 'grammar', emoji: '🧩', label: { es: 'Gramática', en: 'Grammar' }, hint: { es: 'Explicación + práctica de un tema', en: 'Explanation + practice of one topic' } },
  { key: 'conversation', emoji: '💬', label: { es: 'Conversación libre', en: 'Free conversation' }, hint: { es: 'Charlar de la vida, opiniones, preguntas profundas', en: 'Talking about life, opinions, deep questions' } },
  { key: 'worlds3d', emoji: '🎮', label: { es: 'Clases en mundos 3D', en: 'Classes in 3D worlds' }, hint: { es: 'Noche abierta, el gimnasio, el vuelo cancelado…', en: 'Night city, the gym, the cancelled flight…' } },
  { key: 'listening', emoji: '🎧', label: { es: 'Comprensión auditiva', en: 'Listening practice' }, hint: { es: 'Audios, acentos, radio, diálogos', en: 'Audio, accents, radio, dialogues' } },
  { key: 'roleplays', emoji: '🎭', label: { es: 'Roleplays', en: 'Role-plays' }, hint: { es: 'Situaciones reales: restaurante, médico, trabajo', en: 'Real situations: restaurant, doctor, work' } },
  { key: 'culture', emoji: '🌎', label: { es: 'Países y cultura', en: 'Countries and culture' }, hint: { es: 'México, España, Argentina y más', en: 'Mexico, Spain, Argentina and more' } },
  { key: 'games', emoji: '🎲', label: { es: 'Juegos y dinámicas', en: 'Games and activities' }, hint: { es: 'Red flag o no, dilemas, ruletas', en: 'Red flag or not, dilemmas, roulettes' } },
  { key: 'homework', emoji: '🏠', label: { es: 'Tarea entre clases', en: 'Homework between classes' }, hint: { es: 'Autoestudio y ejercicios online', en: 'Self-study and online exercises' } },
  { key: 'verbs', emoji: '⚡', label: { es: 'Práctica de verbos', en: 'Verb practice' }, hint: { es: 'Conjugación rápida, el entrenador de verbos', en: 'Quick conjugation, the verb trainer' } },
  { key: 'vocab', emoji: '🗂️', label: { es: 'Vocabulario y frases útiles', en: 'Vocabulary and useful phrases' }, hint: { es: 'Chunks, expresiones, palabras de tu vida', en: 'Chunks, expressions, words for your life' } },
];
export const FEELS: { key: string; emoji: string; label: Bi }[] = [
  { key: 'love', emoji: '😍', label: { es: 'Me encanta', en: 'Love it' } },
  { key: 'like', emoji: '👍', label: { es: 'Me gusta', en: 'Like it' } },
  { key: 'meh', emoji: '😐', label: { es: 'No mucho', en: 'Not much' } },
  { key: 'never', emoji: '🤷', label: { es: 'No lo probé', en: "Haven't tried" } },
];
export const WANTS: { key: string; emoji: string; label: Bi }[] = [
  { key: 'more', emoji: '⬆️', label: { es: 'Más', en: 'More' } },
  { key: 'same', emoji: '↔️', label: { es: 'Igual', en: 'Same' } },
  { key: 'less', emoji: '⬇️', label: { es: 'Menos', en: 'Less' } },
];

/** How each student likes to learn: one choice per row. */
export const STYLE: { key: string; label: Bi; options: { key: string; label: Bi }[] }[] = [
  { key: 'corrections', label: { es: '¿Cómo prefieres que te corrija?', en: 'How do you prefer to be corrected?' }, options: [
    { key: 'instant', label: { es: 'En el momento', en: 'Right away' } },
    { key: 'end', label: { es: 'Al final, sin cortarme', en: "At the end, don't interrupt me" } },
    { key: 'written', label: { es: 'Por escrito después', en: 'In writing afterwards' } },
  ] },
  { key: 'pace', label: { es: 'El ritmo de las clases fue…', en: 'The pace of the classes was…' }, options: [
    { key: 'slower', label: { es: 'Muy rápido, más despacio', en: 'Too fast, slow down' } },
    { key: 'perfect', label: { es: 'Perfecto', en: 'Perfect' } },
    { key: 'faster', label: { es: 'Puede ir más rápido', en: 'Could go faster' } },
  ] },
  { key: 'english', label: { es: 'El inglés en clase…', en: 'English in class…' }, options: [
    { key: 'more', label: { es: 'Necesito un poco más', en: 'I need a bit more' } },
    { key: 'same', label: { es: 'Está bien así', en: "It's fine as it is" } },
    { key: 'less', label: { es: '¡Solo español!', en: 'Spanish only!' } },
  ] },
  { key: 'homework', label: { es: 'La tarea para 2027…', en: 'Homework in 2027…' }, options: [
    { key: 'none', label: { es: 'Nada, no tengo tiempo', en: "None, I don't have time" } },
    { key: 'light', label: { es: 'Un poquito', en: 'A little' } },
    { key: 'lots', label: { es: '¡Dame mucha!', en: 'Give me lots!' } },
  ] },
  { key: 'structure', label: { es: 'Prefiero clases…', en: 'I prefer classes that are…' }, options: [
    { key: 'planned', label: { es: 'Planificadas, con un tema claro', en: 'Planned, with a clear topic' } },
    { key: 'mixed', label: { es: 'Mitad y mitad', en: 'Half and half' } },
    { key: 'free', label: { es: 'Espontáneas, según el día', en: 'Spontaneous, depending on the day' } },
  ] },
];

export const GOALS: { key: string; emoji: string; label: Bi }[] = [
  { key: 'fluency', emoji: '🗣️', label: { es: 'Hablar con fluidez', en: 'Speak fluently' } },
  { key: 'travel', emoji: '✈️', label: { es: 'Viajar', en: 'Travel' } },
  { key: 'work', emoji: '💼', label: { es: 'Trabajo y carrera', en: 'Work and career' } },
  { key: 'exam', emoji: '🎓', label: { es: 'Examen (DELE, SIELE, escuela)', en: 'Exam (DELE, SIELE, school)' } },
  { key: 'move', emoji: '🏡', label: { es: 'Mudarme a un país hispano', en: 'Move to a Spanish-speaking country' } },
  { key: 'family', emoji: '❤️', label: { es: 'Familia, pareja, amigos', en: 'Family, partner, friends' } },
  { key: 'media', emoji: '🎬', label: { es: 'Series, música y libros sin subtítulos', en: 'Shows, music and books without subtitles' } },
  { key: 'grammar', emoji: '🧩', label: { es: 'Dominar la gramática', en: 'Master grammar' } },
  { key: 'brain', emoji: '🧠', label: { es: 'Mantener la mente activa', en: 'Keep my mind active' } },
  { key: 'fun', emoji: '🎉', label: { es: 'Disfrutar y divertirme', en: 'Enjoy it and have fun' } },
];

export const FREQUENCIES: { key: string; label: Bi }[] = [
  { key: '1', label: { es: '1 clase por semana', en: '1 class a week' } },
  { key: '2', label: { es: '2 por semana', en: '2 a week' } },
  { key: '3', label: { es: '3 o más', en: '3 or more' } },
  { key: 'flex', label: { es: 'Flexible', en: 'Flexible' } },
];

/** What Teacher Ale could improve. Each one: «perfect», «could improve» or «very important to me». */
export const IMPROVE: { key: string; emoji: string; label: Bi }[] = [
  { key: 'speak-time', emoji: '⏱️', label: { es: 'Que yo hable más tiempo en clase', en: 'Me talking more during class' } },
  { key: 'corrections', emoji: '✏️', label: { es: 'Más correcciones de mis errores', en: 'More corrections of my mistakes' } },
  { key: 'explanations', emoji: '💡', label: { es: 'Explicaciones más claras', en: 'Clearer explanations' } },
  { key: 'review', emoji: '🔁', label: { es: 'Repasar más lo que ya vimos', en: 'Reviewing what we already covered' } },
  { key: 'real-life', emoji: '🛒', label: { es: 'Más español para mi vida real', en: 'More Spanish for my real life' } },
  { key: 'progress', emoji: '📈', label: { es: 'Ver mejor mi progreso', en: 'Seeing my progress more clearly' } },
  { key: 'materials', emoji: '🎨', label: { es: 'Materiales más visuales e interactivos', en: 'More visual, interactive materials' } },
  { key: 'variety', emoji: '🌈', label: { es: 'Más variedad entre clase y clase', en: 'More variety from class to class' } },
  { key: 'accents', emoji: '🌎', label: { es: 'Más acentos de distintos países', en: 'More accents from different countries' } },
  { key: 'homework-feedback', emoji: '📝', label: { es: 'Más devolución de mis tareas', en: 'More feedback on my homework' } },
  { key: 'organization', emoji: '🗓️', label: { es: 'Organización y puntualidad', en: 'Organization and punctuality' } },
  { key: 'challenge', emoji: '🔥', label: { es: 'Que me desafíe más', en: 'Challenge me more' } },
];
export const IMPROVE_SCALE: { key: string; emoji: string; label: Bi }[] = [
  { key: 'ok', emoji: '✨', label: { es: 'Está perfecto', en: "It's perfect" } },
  { key: 'better', emoji: '🔧', label: { es: 'Podría mejorar', en: 'Could improve' } },
  { key: 'key', emoji: '🔥', label: { es: '¡Muy importante para mí!', en: 'Very important to me!' } },
];

export const GRAMMAR_CATEGORIES: Record<string, Bi> = {
  'ser-estar': { es: 'Ser, estar y haber', en: 'Ser, estar and haber' },
  concordancia: { es: 'Sustantivos y concordancia', en: 'Nouns and agreement' },
  determinantes: { es: 'Artículos y determinantes', en: 'Articles and determiners' },
  oraciones: { es: 'Oraciones y conectores', en: 'Sentences and connectors' },
  tiempos: { es: 'Tiempos verbales', en: 'Verb tenses' },
  pronombres: { es: 'Pronombres y relativos', en: 'Pronouns and relatives' },
  adverbios: { es: 'Lugar y tiempo', en: 'Place and time' },
  cantidad: { es: 'Comparación y cantidad', en: 'Comparison and quantity' },
  perifrasis: { es: 'Perífrasis verbales', en: 'Verb phrases' },
  preposiciones: { es: 'Preposiciones', en: 'Prepositions' },
  imperativo: { es: 'Imperativo', en: 'Imperative' },
  condicionales: { es: 'Condicionales', en: 'Conditionals' },
  voz: { es: 'Voz pasiva e impersonal', en: 'Passive and impersonal' },
  subjuntivo: { es: 'Subjuntivo', en: 'Subjunctive' },
  discurso: { es: 'Estilo indirecto y discurso', en: 'Reported speech and discourse' },
};

export const keysOf = (list: { key: string }[]) => new Set(list.map(item => item.key));
