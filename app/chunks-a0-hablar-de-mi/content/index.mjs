// «Learn with Chunks» A0 · Para hablar de mí (ID 602, A0): sentence frames to say who you are.
// The student fills every frame with his own life, always «yo» (Ale's Habla ya rule).
export const CONTENT = {
  serie: { es: 'Learn with Chunks', en: 'Learn with Chunks' },
  numero: 3,
  titulo: { es: 'Para hablar de mí', en: 'Talking about me' },
  lema: { es: '12 plantillas: cambias el final y cuentas quién eres.', en: '12 frames: you change the ending and say who you are.' },
  nivel: 'A0',
  duracion: '45–60 min',
  idea: { es: '«Vivo en ___» sirve para toda tu vida: solo cambias el final. Hoy aprendes doce plantillas y armas tu presentación.', en: '«Vivo en ___» works for your whole life: you only change the ending. Today you learn twelve frames and build your introduction.' },
  dialogo: {
    titulo: { es: 'Primer día en la clase de baile', en: 'First day at dance class' },
    escena: { es: 'Sofía y Tom se conocen en una clase de salsa. Escucha primero sin leer. Después, otra vez, con los chunks marcados.', en: 'Sofía and Tom meet at a salsa class. Listen first without reading. Then again, with the chunks marked.' },
    voces: { Sofía: 'f', Tom: 'm' },
    lineas: [
      { quien: 'Sofía', es: '¡Hola! [[Me llamo]] Sofía. ¿Y tú?', en: 'Hi! My name is Sofía. And you?' },
      { quien: 'Tom', es: 'Hola, Sofía. [[Me llamo]] Tom. [[Mucho gusto.]]', en: 'Hi, Sofía. My name is Tom. Nice to meet you.' },
      { quien: 'Sofía', es: '[[Mucho gusto.]] ¿De dónde eres?', en: 'Nice to meet you. Where are you from?' },
      { quien: 'Tom', es: '[[Soy de]] Canadá, pero [[vivo en]] Lima.', en: 'I am from Canada, but I live in Lima.' },
      { quien: 'Sofía', es: '¡Qué bien! ¿Y qué haces aquí?', en: 'How nice! And what do you do here?' },
      { quien: 'Tom', es: '[[Trabajo en]] un hotel. [[Estoy aprendiendo español.]]', en: 'I work in a hotel. I am learning Spanish.' },
      { quien: 'Sofía', es: '¡Hablas muy bien! [[Me gusta]] mucho bailar. ¿Y a ti?', en: 'You speak very well! I really like dancing. And you?' },
      { quien: 'Tom', es: 'Bueno… [[no me gusta]] mucho bailar. ¡Pero [[me encanta]] la música!', en: 'Well… I do not like dancing much. But I love the music!' },
      { quien: 'Sofía', es: 'Jaja. ¿Cuántos años tienes?', en: 'Haha. How old are you?' },
      { quien: 'Tom', es: '[[Tengo treinta años.]] [[Tengo]] dos hijos.', en: 'I am thirty. I have two children.' },
      { quien: 'Sofía', es: '¡Bueno, Tom, a bailar!', en: 'Well, Tom, let us dance!' },
      { quien: 'Tom', es: 'Ay… ¡un momento!', en: 'Oh… one moment!' },
    ],
  },
  chunks: [
    {
      es: 'Me llamo ___.', en: 'My name is …',
      uso: { es: 'La forma más natural de decir tu nombre.', en: 'The most natural way to say your name.' },
      ejemplos: [
        { es: 'Hola, me llamo Ana.', en: 'Hi, my name is Ana.' },
        { es: 'Me llamo Pedro, ¿y tú?', en: 'My name is Pedro, and you?' },
      ],
      huecos: [
        { es: 'Lucía', en: 'My name is Lucía.' },
        { es: 'Marco', en: 'My name is Marco.' },
        { es: 'Aisha', en: 'My name is Aisha.' },
      ],
      ojo: { mal: 'Mi nombre es ___', por: { es: 'No está mal, pero suena formal, como en un documento. Entre personas se dice «Me llamo…».', en: 'It is not wrong, but it sounds formal, like on a form. Between people you say «Me llamo…».' } },
    },
    {
      es: 'Mucho gusto.', en: 'Nice to meet you.',
      uso: { es: 'Después de decir los nombres. La otra persona responde igual: «Mucho gusto».', en: 'After you say your names. The other person answers the same: «Mucho gusto».' },
      ejemplos: [
        { es: 'Me llamo Tom. Mucho gusto.', en: 'My name is Tom. Nice to meet you.' },
        { es: '—Mucho gusto. —Igualmente.', en: '—Nice to meet you. —Likewise.' },
      ],
    },
    {
      es: 'Soy de ___.', en: 'I’m from …',
      uso: { es: 'Para decir tu país o tu ciudad de origen.', en: 'To say your country or home town.' },
      ejemplos: [
        { es: 'Soy de Brasil.', en: 'I am from Brazil.' },
        { es: 'Soy de Toronto, en Canadá.', en: 'I am from Toronto, in Canada.' },
      ],
      huecos: [
        { es: 'Estados Unidos', en: 'I am from the United States.' },
        { es: 'Alemania', en: 'I am from Germany.' },
        { es: 'Japón', en: 'I am from Japan.' },
      ],
    },
    {
      es: 'Vivo en ___.', en: 'I live in …',
      uso: { es: 'Para tu ciudad de ahora. Puede ser distinta de la de «Soy de…».', en: 'For the city where you live now. It can be different from «Soy de…».' },
      ejemplos: [
        { es: 'Soy de Italia, pero vivo en Madrid.', en: 'I am from Italy, but I live in Madrid.' },
        { es: 'Vivo en el centro.', en: 'I live downtown.' },
      ],
      huecos: [
        { es: 'Londres', en: 'I live in London.' },
        { es: 'una ciudad pequeña', en: 'I live in a small town.' },
        { es: 'el centro', en: 'I live downtown.' },
      ],
    },
    {
      es: 'Tengo ___ años.', en: 'I’m … years old.',
      uso: { es: 'La edad va con «tengo»: en español los años se tienen.', en: 'Age goes with «tengo»: in Spanish you «have» years.' },
      ejemplos: [
        { es: 'Tengo veinticinco años.', en: 'I am twenty-five years old.' },
        { es: 'Mi hijo tiene seis años.', en: 'My son is six years old.' },
      ],
      huecos: [
        { es: 'veinte', en: 'I am twenty.' },
        { es: 'treinta y cinco', en: 'I am thirty-five.' },
        { es: 'cincuenta', en: 'I am fifty.' },
      ],
      numero: { min: 1, max: 99, inicio: 30 },
      ojo: { mal: 'Soy 30 años', por: { es: 'En inglés es «I am»; en español la edad se dice con «tengo»: «Tengo 30 años».', en: 'In English it is «I am»; in Spanish age goes with «tengo»: «Tengo 30 años».' } },
    },
    {
      es: 'Trabajo en ___.', en: 'I work in / at …',
      uso: { es: 'Para tu lugar de trabajo. Si estudias: «Estudio ___».', en: 'For your workplace. If you study: «Estudio ___».' },
      ejemplos: [
        { es: 'Trabajo en un banco.', en: 'I work in a bank.' },
        { es: 'Trabajo en casa.', en: 'I work from home.' },
      ],
      huecos: [
        { es: 'un hospital', en: 'I work in a hospital.' },
        { es: 'una escuela', en: 'I work in a school.' },
        { es: 'casa', en: 'I work from home.' },
      ],
    },
    {
      es: 'Me gusta ___.', en: 'I like …',
      uso: { es: 'Para lo que te gusta. Después va una cosa o una acción: «me gusta el café», «me gusta leer».', en: 'For what you like. A thing or an action comes after it: «me gusta el café», «me gusta leer».' },
      ejemplos: [
        { es: 'Me gusta el fútbol.', en: 'I like football.' },
        { es: 'Me gusta cocinar.', en: 'I like cooking.' },
      ],
      huecos: [
        { es: 'viajar', en: 'I like travelling.' },
        { es: 'la música', en: 'I like music.' },
        { es: 'leer', en: 'I like reading.' },
      ],
      ojo: { mal: 'Yo gusto el café', por: { es: 'El bloque es al revés que en inglés: «Me gusta el café».', en: 'The block works the other way round from English: «Me gusta el café».' } },
    },
    {
      es: 'No me gusta ___.', en: 'I don’t like …',
      uso: { es: 'Igual que «Me gusta», con «no» al principio.', en: 'Same as «Me gusta», with «no» at the start.' },
      ejemplos: [
        { es: 'No me gusta el frío.', en: 'I do not like the cold.' },
        { es: 'No me gusta madrugar.', en: 'I do not like getting up early.' },
      ],
      huecos: [
        { es: 'el frío', en: 'I do not like the cold.' },
        { es: 'correr', en: 'I do not like running.' },
        { es: 'el tráfico', en: 'I do not like traffic.' },
      ],
    },
    {
      es: 'Me encanta ___.', en: 'I love …',
      uso: { es: 'Más fuerte que «me gusta». Para tus pasiones.', en: 'Stronger than «me gusta». For your passions.' },
      ejemplos: [
        { es: 'Me encanta el mar.', en: 'I love the sea.' },
        { es: 'Me encanta bailar.', en: 'I love dancing.' },
      ],
      huecos: [
        { es: 'el chocolate', en: 'I love chocolate.' },
        { es: 'bailar', en: 'I love dancing.' },
        { es: 'mi trabajo', en: 'I love my job.' },
      ],
    },
    {
      es: 'Tengo ___.', en: 'I have …',
      uso: { es: 'Para la familia, las mascotas y las cosas que tienes.', en: 'For family, pets and the things you have.' },
      ejemplos: [
        { es: 'Tengo un perro.', en: 'I have a dog.' },
        { es: 'Tengo dos hermanas.', en: 'I have two sisters.' },
      ],
      huecos: [
        { es: 'un gato', en: 'I have a cat.' },
        { es: 'dos hijos', en: 'I have two children.' },
        { es: 'una bici', en: 'I have a bike.' },
      ],
    },
    {
      es: 'Hablo ___.', en: 'I speak …',
      uso: { es: 'Para tus idiomas. Los idiomas van con minúscula.', en: 'For your languages. Languages are written in lower case.' },
      ejemplos: [
        { es: 'Hablo inglés y francés.', en: 'I speak English and French.' },
        { es: 'Hablo un poco de español.', en: 'I speak a little Spanish.' },
      ],
      huecos: [
        { es: 'inglés', en: 'I speak English.' },
        { es: 'alemán', en: 'I speak German.' },
        { es: 'portugués', en: 'I speak Portuguese.' },
      ],
    },
    {
      es: 'Estoy aprendiendo español.', en: 'I’m learning Spanish.',
      uso: { es: 'Un bloque que abre puertas: la gente sonríe y te ayuda.', en: 'A block that opens doors: people smile and help you.' },
      ejemplos: [
        { es: 'Perdón, estoy aprendiendo español.', en: 'Sorry, I am learning Spanish.' },
        { es: 'Estoy aprendiendo español para viajar.', en: 'I am learning Spanish to travel.' },
      ],
    },
  ],
  arma: [
    { es: 'Me llamo | Ana. | Mucho gusto.', en: 'My name is Ana. Nice to meet you.' },
    { es: 'Soy de | Canadá, | pero vivo en | Lima.', en: 'I am from Canada, but I live in Lima.' },
    { es: 'Tengo | treinta | años.', en: 'I am thirty years old.' },
    { es: 'Trabajo en | un hotel.', en: 'I work in a hotel.' },
    { es: 'Me encanta | la música.', en: 'I love music.' },
    { es: 'Estoy aprendiendo español.', en: 'I am learning Spanish.' },
  ],
  completa: [
    { situacion: { es: 'Quieres decir tu edad.', en: 'You want to say your age.' }, opciones: ['Soy 30 años.', 'Tengo 30 años.', 'Me llamo 30 años.'], ok: 1 },
    { situacion: { es: 'Te presentan a una persona nueva.', en: 'Someone introduces you to a new person.' }, opciones: ['Mucho gusto.', 'De nada.', 'Para llevar.'], ok: 0 },
    { situacion: { es: 'Quieres decir que el café te gusta.', en: 'You want to say you like coffee.' }, opciones: ['Yo gusto el café.', 'Me gusta el café.', 'Tengo el café.'], ok: 1 },
    { situacion: { es: 'Naciste en Alemania.', en: 'You were born in Germany.' }, opciones: ['Soy de Alemania.', 'Vivo de Alemania.', 'Tengo Alemania.'], ok: 0 },
    { situacion: { es: 'Tu trabajo es en una escuela.', en: 'Your job is in a school.' }, opciones: ['Trabajo en una escuela.', 'Me gusta una escuela.', 'Soy de una escuela.'], ok: 0 },
    { situacion: { es: 'Bailar es tu pasión.', en: 'Dancing is your passion.' }, opciones: ['No me gusta bailar.', 'Me encanta bailar.', 'Hablo bailar.'], ok: 1 },
  ],
  tareas: [
    { icon: '🙋', titulo: { es: 'Tu presentación', en: 'Your introduction' }, escena: { es: 'Preséntate al profe en seis frases. Todo tiene que ser verdad.', en: 'Introduce yourself to the teacher in six sentences. Everything must be true.' }, usa: ['Me llamo ___.', 'Soy de ___.', 'Vivo en ___.', 'Trabajo en ___.'] },
    { icon: '🕵️', titulo: { es: '¿Verdad o mentira?', en: 'True or false?' }, escena: { es: 'Di cuatro frases sobre ti: tres verdaderas y una falsa. El profe adivina cuál es la mentira.', en: 'Say four sentences about yourself: three true and one false. The teacher guesses the lie.' }, usa: ['Tengo ___.', 'Me encanta ___.', 'No me gusta ___.', 'Hablo ___.'] },
    { icon: '🎉', titulo: { es: 'La fiesta', en: 'The party' }, escena: { es: 'Estás en una fiesta y el profe es una persona nueva. Se presentan y buscan algo en común.', en: 'You are at a party and the teacher is a new person. You introduce yourselves and look for something in common.' }, usa: ['Mucho gusto.', 'Me gusta ___.', 'Estoy aprendiendo español.', 'Tengo ___ años.'] },
  ],
  preguntas: [
    { es: '¿Qué significa tu nombre? ¿Quién lo eligió?', en: 'What does your name mean? Who chose it?', chunk: 'Me llamo ___.' },
    { es: '¿Qué te gusta de la ciudad donde vives?', en: 'What do you like about the city where you live?', chunk: 'Vivo en ___.' },
    { es: '¿Qué cosa de tu país extrañas cuando viajas?', en: 'What do you miss about your country when you travel?', chunk: 'Soy de ___.' },
    { es: '¿Qué te encanta hacer los domingos?', en: 'What do you love doing on Sundays?', chunk: 'Me encanta ___.' },
    { es: '¿Qué no te gusta nada de tu rutina?', en: 'What do you not like at all about your routine?', chunk: 'No me gusta ___.' },
    { es: '¿Qué trabajo querías tener de niño o de niña?', en: 'What job did you want as a child?', chunk: 'Trabajo en ___.' },
    { es: '¿Qué quieres aprender a los ochenta años?', en: 'What do you want to learn when you are eighty?', chunk: 'Tengo ___ años.' },
    { es: '¿Qué persona de tu familia es más parecida a ti?', en: 'Which person in your family is most like you?', chunk: 'Tengo ___.' },
    { es: '¿Qué idioma quieres aprender después del español?', en: 'Which language do you want to learn after Spanish?', chunk: 'Hablo ___.' },
    { es: '¿Qué tres palabras te describen bien?', en: 'Which three words describe you well?' },
    { es: '¿Qué objeto llevas siempre contigo?', en: 'What object do you always carry with you?' },
    { es: '¿Qué te gustaría hacer en español en un año?', en: 'What would you like to do in Spanish in a year?', chunk: 'Estoy aprendiendo español.' },
  ],
  siguiente: { es: 'Próxima clase: «Chunks 1 · Para charlar», los bloques para empezar, seguir y cerrar una charla.', en: 'Next class: «Chunks 1 · Para charlar», the blocks to start, keep going and close a chat.' },
};
