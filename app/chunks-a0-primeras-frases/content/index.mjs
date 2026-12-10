// «Learn with Chunks» A0 · Primeras frases (ID 600, A0): the survival blocks a total beginner
// needs on day one (Ale 2026-12-10: same lexical method, from the very first level, huge and simple).
export const CONTENT = {
  serie: { es: 'Learn with Chunks', en: 'Learn with Chunks' },
  numero: 1,
  titulo: { es: 'Primeras frases', en: 'First phrases' },
  lema: { es: '12 bloques para sobrevivir en español desde el primer día.', en: '12 blocks to get by in Spanish from day one.' },
  nivel: 'A0',
  duracion: '45–60 min',
  idea: { es: 'No necesitas gramática para decir «No entiendo»: es un bloque. Hoy aprendes doce y ya puedes pedir ayuda en español.', en: 'You do not need grammar to say «No entiendo»: it is one block. Today you learn twelve and you can already ask for help in Spanish.' },
  dialogo: {
    titulo: { es: 'En la calle, con un mapa', en: 'In the street, with a map' },
    escena: { es: 'Emma acaba de llegar a México y le pregunta algo a un señor. Escucha primero sin leer. Después, otra vez, con los chunks marcados.', en: 'Emma has just arrived in Mexico and asks a man something. Listen first without reading. Then again, with the chunks marked.' },
    voces: { Emma: 'f', Señor: 'm' },
    lineas: [
      { quien: 'Emma', es: '[[Perdón.]] [[¿Habla inglés?]]', en: 'Excuse me. Do you speak English?' },
      { quien: 'Señor', es: 'No, lo siento. Solo español.', en: 'No, sorry. Only Spanish.' },
      { quien: 'Emma', es: 'Ah, [[un momento.]] ¿El metro?', en: 'Oh, one moment. The metro?' },
      { quien: 'Señor', es: 'Siga todo derecho y en la segunda calle doble a la izquierda.', en: 'Go straight on and turn left at the second street.' },
      { quien: 'Emma', es: '[[No entiendo.]] [[Más despacio, por favor.]]', en: 'I do not understand. More slowly, please.' },
      { quien: 'Señor', es: 'Todo derecho… y a la izquierda.', en: 'Straight on… and to the left.' },
      { quien: 'Emma', es: '[[¿Puede repetir?]]', en: 'Can you repeat?' },
      { quien: 'Señor', es: 'Derecho. Izquierda.', en: 'Straight. Left.' },
      { quien: 'Emma', es: '¡Ah, sí! [[¿Cómo se dice]] «map»?', en: 'Oh, yes! How do you say «map»?' },
      { quien: 'Señor', es: 'Mapa. Se dice «mapa».', en: 'Mapa. You say «mapa».' },
      { quien: 'Emma', es: '[[Muchas gracias.]]', en: 'Thank you very much.' },
      { quien: 'Señor', es: '[[De nada.]] ¡Bienvenida!', en: 'You are welcome. Welcome!' },
    ],
  },
  chunks: [
    {
      es: 'Perdón.', en: 'Excuse me. / Sorry.',
      uso: { es: 'Para llamar la atención de alguien antes de preguntar, o para pedir disculpas.', en: 'To get someone’s attention before you ask, or to say sorry.' },
      ejemplos: [
        { es: 'Perdón, ¿el baño?', en: 'Excuse me, the bathroom?' },
        { es: '¡Ay, perdón!', en: 'Oops, sorry!' },
      ],
    },
    {
      es: 'No entiendo.', en: 'I don’t understand.',
      uso: { es: 'El bloque más útil del primer día. Dilo tranquilo: la gente te ayuda.', en: 'The most useful block of day one. Say it calmly: people help you.' },
      ejemplos: [
        { es: 'Perdón, no entiendo.', en: 'Sorry, I do not understand.' },
        { es: 'No entiendo bien.', en: 'I do not understand well.' },
      ],
      ojo: { mal: 'Yo no comprendo nada de esto', por: { es: 'No está mal, pero es largo. El bloque corto y natural es «No entiendo».', en: 'It is not wrong, but it is long. The short, natural block is «No entiendo».' } },
    },
    {
      es: '¿Puede repetir?', en: 'Can you repeat?',
      uso: { es: 'Cuando no oíste bien. Es educado: va con «usted».', en: 'When you did not hear well. It is polite: it uses «usted».' },
      ejemplos: [
        { es: 'Perdón, ¿puede repetir?', en: 'Sorry, can you repeat?' },
        { es: '¿Puede repetir, por favor?', en: 'Can you repeat, please?' },
      ],
    },
    {
      es: 'Más despacio, por favor.', en: 'More slowly, please.',
      uso: { es: 'Cuando hablan muy rápido. Funciona en todos los países.', en: 'When people speak very fast. It works in every country.' },
      ejemplos: [
        { es: 'Más despacio, por favor. Soy principiante.', en: 'More slowly, please. I am a beginner.' },
        { es: 'Un poco más despacio, por favor.', en: 'A little more slowly, please.' },
      ],
    },
    {
      es: '¿Cómo se dice ___?', en: 'How do you say …?',
      uso: { es: 'Para preguntar una palabra que no sabes. Pon la palabra en tu idioma al final.', en: 'To ask for a word you do not know. Put the word in your language at the end.' },
      ejemplos: [
        { es: '¿Cómo se dice «car» en español?', en: 'How do you say «car» in Spanish?' },
        { es: '¿Cómo se dice esto?', en: 'How do you say this?' },
      ],
      huecos: [
        { es: 'esto', en: 'How do you say this?' },
        { es: '«key»', en: 'How do you say «key»?' },
        { es: '«bill»', en: 'How do you say «bill»?' },
      ],
      ojo: { mal: '¿Cómo dices ___?', por: { es: 'Así parece que preguntas cómo lo dice la otra persona. El bloque es «¿Cómo se dice…?».', en: 'That sounds like you are asking how the other person says it. The block is «¿Cómo se dice…?».' } },
    },
    {
      es: '¿Qué significa ___?', en: 'What does … mean?',
      uso: { es: 'Para preguntar el significado de una palabra que oyes o lees.', en: 'To ask the meaning of a word you hear or read.' },
      ejemplos: [
        { es: '¿Qué significa «derecho»?', en: 'What does «derecho» mean?' },
        { es: 'Perdón, ¿qué significa eso?', en: 'Sorry, what does that mean?' },
      ],
      huecos: [
        { es: 'eso', en: 'What does that mean?' },
        { es: '«salida»', en: 'What does «salida» mean?' },
        { es: '«ahorita»', en: 'What does «ahorita» mean?' },
      ],
    },
    {
      es: '¿Habla inglés?', en: 'Do you speak English?',
      uso: { es: 'Para una emergencia o un trámite difícil. Si la respuesta es no, sigue en español: ¡puedes!', en: 'For an emergency or a hard errand. If the answer is no, carry on in Spanish: you can!' },
      ejemplos: [
        { es: 'Perdón, ¿habla inglés?', en: 'Excuse me, do you speak English?' },
        { es: '¿Alguien habla inglés?', en: 'Does anyone speak English?' },
      ],
    },
    {
      es: 'Hablo un poco de español.', en: 'I speak a little Spanish.',
      uso: { es: 'Para avisar que eres principiante. La gente habla más despacio y con paciencia.', en: 'To let people know you are a beginner. People speak more slowly and patiently.' },
      ejemplos: [
        { es: 'Hola. Hablo un poco de español.', en: 'Hi. I speak a little Spanish.' },
        { es: 'Solo hablo un poco de español.', en: 'I only speak a little Spanish.' },
      ],
      ojo: { mal: 'Hablo un pequeño español', por: { es: 'Es una traducción palabra por palabra. En español es «un poco de español».', en: 'It is a word-for-word translation. In Spanish it is «un poco de español».' } },
    },
    {
      es: 'Un momento.', en: 'One moment.',
      uso: { es: 'Para pedir tiempo mientras piensas, buscas algo o miras el teléfono.', en: 'To ask for time while you think, look for something or check your phone.' },
      ejemplos: [
        { es: 'Un momento, por favor.', en: 'One moment, please.' },
        { es: 'Un momento… ¡ya está!', en: 'One moment… done!' },
      ],
    },
    {
      es: 'Muchas gracias.', en: 'Thank you very much.',
      uso: { es: 'Más cálido que «gracias» solo. Úsalo mucho.', en: 'Warmer than just «gracias». Use it a lot.' },
      ejemplos: [
        { es: '¡Muchas gracias por la ayuda!', en: 'Thank you very much for the help!' },
        { es: 'Muchas gracias, muy amable.', en: 'Thank you very much, very kind.' },
      ],
    },
    {
      es: 'De nada.', en: 'You’re welcome.',
      uso: { es: 'La respuesta a «gracias». Sale sola, como un reflejo.', en: 'The answer to «gracias». It comes out on its own, like a reflex.' },
      ejemplos: [
        { es: '—Gracias. —De nada.', en: '—Thanks. —You are welcome.' },
        { es: 'De nada, ¡que te vaya bien!', en: 'You are welcome, all the best!' },
      ],
    },
    {
      es: '¿Dónde está ___?', en: 'Where is …?',
      uso: { es: 'Para buscar un lugar. Pon el lugar al final.', en: 'To look for a place. Put the place at the end.' },
      ejemplos: [
        { es: '¿Dónde está el baño?', en: 'Where is the bathroom?' },
        { es: 'Perdón, ¿dónde está el metro?', en: 'Excuse me, where is the metro?' },
      ],
      huecos: [
        { es: 'el baño', en: 'Where is the bathroom?' },
        { es: 'el metro', en: 'Where is the metro?' },
        { es: 'la farmacia', en: 'Where is the pharmacy?' },
      ],
    },
  ],
  arma: [
    { es: 'Perdón, | no entiendo.', en: 'Sorry, I do not understand.' },
    { es: 'Más despacio, por favor.', en: 'More slowly, please.' },
    { es: '¿Cómo se dice | «key»?', en: 'How do you say «key»?' },
    { es: 'Hablo un poco de español.', en: 'I speak a little Spanish.' },
    { es: 'Perdón, | ¿dónde está | el baño?', en: 'Excuse me, where is the bathroom?' },
    { es: 'Un momento, | por favor.', en: 'One moment, please.' },
  ],
  completa: [
    { situacion: { es: 'Una persona habla muy rápido.', en: 'Someone is speaking very fast.' }, opciones: ['Más despacio, por favor.', 'De nada.', '¿Dónde está?'], ok: 0 },
    { situacion: { es: 'Alguien te dice «gracias».', en: 'Someone says «gracias» to you.' }, opciones: ['Perdón.', 'De nada.', 'No entiendo.'], ok: 1 },
    { situacion: { es: 'No sabes la palabra «key» en español.', en: 'You do not know the word «key» in Spanish.' }, opciones: ['¿Qué significa «key»?', '¿Cómo dices «key»?', '¿Cómo se dice «key»?'], ok: 2 },
    { situacion: { es: 'Necesitas el baño en un restaurante.', en: 'You need the bathroom in a restaurant.' }, opciones: ['¿Dónde está el baño?', '¿Habla inglés?', 'Un momento.'], ok: 0 },
    { situacion: { es: 'No oíste bien la respuesta.', en: 'You did not hear the answer well.' }, opciones: ['Muchas gracias.', '¿Puede repetir?', 'Hablo un poco de español.'], ok: 1 },
    { situacion: { es: 'Quieres avisar que eres principiante.', en: 'You want to say that you are a beginner.' }, opciones: ['Hablo un pequeño español.', 'Hablo un poco de español.', 'Un momento.'], ok: 1 },
  ],
  tareas: [
    { icon: '🗺️', titulo: { es: 'Perdido en la ciudad', en: 'Lost in the city' }, escena: { es: 'El profe es una persona en la calle que habla rápido. Tú buscas un lugar y no entiendes todo.', en: 'The teacher is a person in the street who talks fast. You are looking for a place and do not understand everything.' }, usa: ['Perdón.', '¿Dónde está ___?', 'Más despacio, por favor.', 'Muchas gracias.'] },
    { icon: '📖', titulo: { es: 'El diccionario humano', en: 'The human dictionary' }, escena: { es: 'Pregúntale al profe cinco palabras que quieres saber. Te responde solo en español.', en: 'Ask the teacher five words you want to know. They answer only in Spanish.' }, usa: ['¿Cómo se dice ___?', '¿Qué significa ___?', '¿Puede repetir?', 'No entiendo.'] },
    { icon: '☎️', titulo: { es: 'La llamada difícil', en: 'The hard phone call' }, escena: { es: 'El profe te llama por teléfono por un paquete. Tú eres principiante y pides tiempo y ayuda.', en: 'The teacher calls you about a parcel. You are a beginner and ask for time and help.' }, usa: ['Hablo un poco de español.', 'Un momento.', '¿Habla inglés?', 'De nada.'] },
  ],
  preguntas: [
    { es: '¿Por qué quieres aprender español?', en: 'Why do you want to learn Spanish?' },
    { es: '¿Qué país hispano quieres visitar primero?', en: 'Which Spanish-speaking country do you want to visit first?' },
    { es: '¿Qué palabra en español te gusta mucho?', en: 'Which Spanish word do you really like?', chunk: '¿Qué significa ___?' },
    { es: '¿Qué te da miedo cuando hablas otro idioma?', en: 'What scares you when you speak another language?', chunk: 'No entiendo.' },
    { es: '¿Qué haces cuando no entiendes a alguien?', en: 'What do you do when you do not understand someone?', chunk: 'Más despacio, por favor.' },
    { es: '¿Cuál es tu lugar favorito de tu ciudad?', en: 'What is your favourite place in your city?', chunk: '¿Dónde está ___?' },
    { es: '¿Quién te ayuda mucho en tu vida?', en: 'Who helps you a lot in your life?', chunk: 'Muchas gracias.' },
    { es: '¿Qué música escuchas por la mañana?', en: 'What music do you listen to in the morning?' },
    { es: '¿Qué comida de otro país te encanta?', en: 'Which food from another country do you love?' },
    { es: '¿Qué idiomas hablas? ¿Cuál es el más difícil?', en: 'What languages do you speak? Which is the hardest?', chunk: 'Hablo un poco de español.' },
    { es: '¿Qué palabra de tu idioma es imposible de traducir?', en: 'Which word in your language is impossible to translate?', chunk: '¿Cómo se dice ___?' },
    { es: '¿Qué te hace feliz un día normal?', en: 'What makes you happy on a normal day?' },
  ],
  siguiente: { es: 'Próxima clase: «Chunks A0 · Para pedir», los bloques para pedir en un café, una tienda o un restaurante.', en: 'Next class: «Chunks A0 · Para pedir», the blocks to order in a café, a shop or a restaurant.' },
};
