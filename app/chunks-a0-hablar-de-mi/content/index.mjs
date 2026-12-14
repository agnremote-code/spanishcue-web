// «Learn with Chunks» A0 · Para hablar de mí (ID 602, A0): sentence frames to say who you are.
// The student fills every frame with his own life, always «yo» (Ale's Habla ya rule).
export const CONTENT = {
  serie: { es: 'Learn with Chunks', en: 'Learn with Chunks' },
  numero: 3,
  titulo: { es: 'Para hablar de mí', en: 'Talking about me' },
  lema: { es: '12 plantillas: cambias el final y cuentas quién eres.', en: '12 frames: you change the ending and say who you are.' },
  nivel: 'A0',
  duracion: '45–60 min',
  idea: {
    es: '«Vivo en ___» sirve para toda tu vida: solo cambias el final. Hoy aprendes doce plantillas y armas tu presentación.',
    en: '«Vivo en ___» works for your whole life: you only change the ending. Today you learn twelve frames and build your introduction.',
  },
  dialogo: {
    titulo: { es: 'Primer día en la clase de baile', en: 'First day at dance class' },
    escena: {
      es: 'Sofía y Tom se conocen en una clase de salsa. Escucha primero sin leer. Después, otra vez, con los chunks marcados.',
      en: 'Sofía and Tom meet at a salsa class. Listen first without reading. Then again, with the chunks marked.',
    },
    voces: { 'Sofía': 'f', Tom: 'm' },
    lineas: [
      { quien: 'Sofía', es: '¡Hola! [[Me llamo]] Sofía. ¿Y tú?', en: 'Hi! My name is Sofía. And you?' },
      { quien: 'Tom', es: 'Hola, Sofía. [[Me llamo]] Tom. [[Mucho gusto.]]', en: 'Hi, Sofía. My name is Tom. Nice to meet you.' },
      { quien: 'Sofía', es: '[[Mucho gusto.]] ¿De dónde eres?', en: 'Nice to meet you. Where are you from?' },
      { quien: 'Tom', es: '[[Soy de]] Canadá, pero [[vivo en]] Lima.', en: 'I am from Canada, but I live in Lima.' },
      { quien: 'Sofía', es: '¡Qué bien! ¿Y qué haces aquí?', en: 'How nice! And what do you do here?' },
      { quien: 'Tom', es: '[[Trabajo en]] un hotel. [[Estoy aprendiendo español.]]', en: 'I work in a hotel. I am learning Spanish.' },
      { quien: 'Sofía', es: '¡Hablas muy bien! [[Me gusta]] mucho bailar. ¿Y a ti?', en: 'You speak very well! I really like dancing. And you?' },
      {
        quien: 'Tom',
        es: 'Bueno… [[no me gusta]] mucho bailar. ¡Pero [[me encanta]] la música!',
        en: 'Well… I do not like dancing much. But I love the music!',
      },
      { quien: 'Sofía', es: 'Jaja. ¿Cuántos años tienes?', en: 'Haha. How old are you?' },
      { quien: 'Tom', es: '[[Tengo treinta años.]] [[Tengo]] dos hijos.', en: 'I am thirty. I have two children.' },
      { quien: 'Sofía', es: '¡Bueno, Tom, a bailar!', en: 'Well, Tom, let us dance!' },
      { quien: 'Tom', es: 'Ay… ¡un momento!', en: 'Oh… one moment!' },
    ],
  },
  chunks: [
    {
      es: 'Me llamo ___.',
      en: 'My name is …',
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
      ojo: {
        mal: 'Mi nombre es ___',
        por: {
          es: 'No está mal, pero suena formal, como en un documento. Entre personas se dice «Me llamo…».',
          en: 'It is not wrong, but it sounds formal, like on a form. Between people you say «Me llamo…».',
        },
      },
      practica: [
        { emoji: '👩', pista: { es: 'Eres Ana.', en: 'You are Ana.' }, di: { es: 'Me llamo Ana.', en: 'My name is Ana.' } },
        { emoji: '👨', pista: { es: 'Eres Pedro.', en: 'You are Pedro.' }, di: { es: 'Me llamo Pedro.', en: 'My name is Pedro.' } },
        {
          emoji: '👵',
          pista: { es: 'Eres Rosa. Saluda.', en: 'You are Rosa. Say hello.' },
          di: { es: 'Hola, me llamo Rosa.', en: 'Hi, my name is Rosa.' },
        },
        {
          emoji: '🧔',
          pista: { es: 'Eres Diego. Pregunta el nombre del otro.', en: 'You are Diego. Ask the other person’s name.' },
          di: { es: 'Me llamo Diego, ¿y tú?', en: 'My name is Diego, and you?' },
        },
      ],
      pregunta: { es: '¿Cómo te llamas?', en: 'What is your name?', modelo: { es: 'Me llamo Laura.', en: 'My name is Laura.' } },
    },
    {
      es: 'Mucho gusto.',
      en: 'Nice to meet you.',
      uso: {
        es: 'Después de decir los nombres. La otra persona responde igual: «Mucho gusto».',
        en: 'After you say your names. The other person answers the same: «Mucho gusto».',
      },
      ejemplos: [
        { es: 'Me llamo Tom. Mucho gusto.', en: 'My name is Tom. Nice to meet you.' },
        { es: '—Mucho gusto. —Igualmente.', en: '—Nice to meet you. —Likewise.' },
      ],
      practica: [
        {
          emoji: '🤝',
          pista: { es: 'Conoces a Carlos.', en: 'You meet Carlos.' },
          di: { es: 'Mucho gusto, Carlos.', en: 'Nice to meet you, Carlos.' },
        },
        {
          emoji: '👋',
          pista: { es: 'Alguien dice: «Me llamo Eva».', en: 'Someone says: «My name is Eva».' },
          di: { es: 'Mucho gusto, Eva.', en: 'Nice to meet you, Eva.' },
        },
        {
          emoji: '🎉',
          pista: { es: 'En una fiesta conoces a Julia.', en: 'At a party you meet Julia.' },
          di: { es: 'Hola, Julia. Mucho gusto.', en: 'Hi, Julia. Nice to meet you.' },
        },
        {
          emoji: '💼',
          pista: { es: 'Conoces a la señora Pérez.', en: 'You meet Mrs Pérez.' },
          di: { es: 'Mucho gusto, señora Pérez.', en: 'Nice to meet you, Mrs Pérez.' },
        },
      ],
      pregunta: {
        es: 'Hola, me llamo Marta.',
        en: 'Hi, my name is Marta.',
        modelo: { es: 'Mucho gusto, Marta. Me llamo Ben.', en: 'Nice to meet you, Marta. My name is Ben.' },
      },
    },
    {
      es: 'Soy de ___.',
      en: 'I’m from …',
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
      practica: [
        {
          emoji: '🇺🇸',
          pista: { es: 'Eres de Estados Unidos.', en: 'You are from the United States.' },
          di: { es: 'Soy de Estados Unidos.', en: 'I’m from the United States.' },
        },
        { emoji: '🇩🇪', pista: { es: 'Eres de Alemania.', en: 'You are from Germany.' }, di: { es: 'Soy de Alemania.', en: 'I’m from Germany.' } },
        { emoji: '🇯🇵', pista: { es: 'Eres de Japón.', en: 'You are from Japan.' }, di: { es: 'Soy de Japón.', en: 'I’m from Japan.' } },
        { emoji: '🇧🇷', pista: { es: 'Eres de Brasil.', en: 'You are from Brazil.' }, di: { es: 'Soy de Brasil.', en: 'I’m from Brazil.' } },
      ],
      pregunta: { es: '¿De dónde eres?', en: 'Where are you from?', modelo: { es: 'Soy de Canadá.', en: 'I’m from Canada.' } },
    },
    {
      es: 'Vivo en ___.',
      en: 'I live in …',
      uso: {
        es: 'Para tu ciudad de ahora. Puede ser distinta de la de «Soy de…».',
        en: 'For the city where you live now. It can be different from «Soy de…».',
      },
      ejemplos: [
        { es: 'Soy de Italia, pero vivo en Madrid.', en: 'I am from Italy, but I live in Madrid.' },
        { es: 'Vivo en el centro.', en: 'I live downtown.' },
      ],
      huecos: [
        { es: 'Londres', en: 'I live in London.' },
        { es: 'una ciudad pequeña', en: 'I live in a small town.' },
        { es: 'el centro', en: 'I live downtown.' },
      ],
      practica: [
        { emoji: '🇬🇧', pista: { es: 'Vives en Londres.', en: 'You live in London.' }, di: { es: 'Vivo en Londres.', en: 'I live in London.' } },
        {
          emoji: '🏙️',
          pista: { es: 'Vives en el centro de la ciudad.', en: 'You live in the city centre.' },
          di: { es: 'Vivo en el centro.', en: 'I live downtown.' },
        },
        {
          emoji: '🏡',
          pista: { es: 'Vives en una ciudad pequeña.', en: 'You live in a small town.' },
          di: { es: 'Vivo en una ciudad pequeña.', en: 'I live in a small town.' },
        },
        {
          emoji: '✈️',
          pista: { es: 'Eres de Italia, pero vives en Madrid.', en: 'You are from Italy, but you live in Madrid.' },
          di: { es: 'Soy de Italia, pero vivo en Madrid.', en: 'I’m from Italy, but I live in Madrid.' },
        },
      ],
      pregunta: { es: '¿Dónde vives?', en: 'Where do you live?', modelo: { es: 'Vivo en Chicago.', en: 'I live in Chicago.' } },
    },
    {
      es: 'Tengo ___ años.',
      en: 'I’m … years old.',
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
      ojo: {
        mal: 'Soy 30 años',
        por: {
          es: 'En inglés es «I am»; en español la edad se dice con «tengo»: «Tengo 30 años».',
          en: 'In English it is «I am»; in Spanish age goes with «tengo»: «Tengo 30 años».',
        },
      },
      practica: [
        { emoji: '🎂', pista: { es: 'Tienes 20 años.', en: 'You are 20.' }, di: { es: 'Tengo veinte años.', en: 'I’m twenty years old.' } },
        {
          emoji: '🎈',
          pista: { es: 'Tienes 35 años.', en: 'You are 35.' },
          di: { es: 'Tengo treinta y cinco años.', en: 'I’m thirty-five years old.' },
        },
        { emoji: '👴', pista: { es: 'Tienes 70 años.', en: 'You are 70.' }, di: { es: 'Tengo setenta años.', en: 'I’m seventy years old.' } },
        {
          emoji: '👶',
          pista: { es: 'Tu hijo tiene 6 años.', en: 'Your son is 6.' },
          di: { es: 'Mi hijo tiene seis años.', en: 'My son is six years old.' },
        },
      ],
      pregunta: { es: '¿Cuántos años tienes?', en: 'How old are you?', modelo: { es: 'Tengo cuarenta años.', en: 'I’m forty years old.' } },
    },
    {
      es: 'Trabajo en ___.',
      en: 'I work in / at …',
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
      practica: [
        {
          emoji: '🏥',
          pista: { es: 'Trabajas en un hospital.', en: 'You work in a hospital.' },
          di: { es: 'Trabajo en un hospital.', en: 'I work in a hospital.' },
        },
        {
          emoji: '🏫',
          pista: { es: 'Trabajas en una escuela.', en: 'You work in a school.' },
          di: { es: 'Trabajo en una escuela.', en: 'I work in a school.' },
        },
        { emoji: '🏠', pista: { es: 'Trabajas en casa.', en: 'You work from home.' }, di: { es: 'Trabajo en casa.', en: 'I work from home.' } },
        {
          emoji: '🏦',
          pista: { es: 'Trabajas en un banco.', en: 'You work in a bank.' },
          di: { es: 'Trabajo en un banco.', en: 'I work in a bank.' },
        },
      ],
      pregunta: { es: '¿Dónde trabajas?', en: 'Where do you work?', modelo: { es: 'Trabajo en una oficina.', en: 'I work in an office.' } },
    },
    {
      es: 'Me gusta ___.',
      en: 'I like …',
      uso: {
        es: 'Para lo que te gusta. Después va una cosa o una acción: «me gusta el café», «me gusta leer».',
        en: 'For what you like. A thing or an action comes after it: «me gusta el café», «me gusta leer».',
      },
      ejemplos: [{ es: 'Me gusta el fútbol.', en: 'I like football.' }, { es: 'Me gusta cocinar.', en: 'I like cooking.' }],
      huecos: [
        { es: 'viajar', en: 'I like travelling.' },
        { es: 'la música', en: 'I like music.' },
        { es: 'leer', en: 'I like reading.' },
      ],
      ojo: {
        mal: 'Yo gusto el café',
        por: {
          es: 'El bloque es al revés que en inglés: «Me gusta el café».',
          en: 'The block works the other way round from English: «Me gusta el café».',
        },
      },
      practica: [
        { emoji: '✈️', pista: { es: 'Te gusta viajar.', en: 'You like travelling.' }, di: { es: 'Me gusta viajar.', en: 'I like travelling.' } },
        { emoji: '🎵', pista: { es: 'Te gusta la música.', en: 'You like music.' }, di: { es: 'Me gusta la música.', en: 'I like music.' } },
        { emoji: '📚', pista: { es: 'Te gusta leer.', en: 'You like reading.' }, di: { es: 'Me gusta leer.', en: 'I like reading.' } },
        { emoji: '⚽', pista: { es: 'Te gusta el fútbol.', en: 'You like football.' }, di: { es: 'Me gusta el fútbol.', en: 'I like football.' } },
      ],
      pregunta: { es: '¿Qué te gusta hacer?', en: 'What do you like doing?', modelo: { es: 'Me gusta cocinar.', en: 'I like cooking.' } },
    },
    {
      es: 'No me gusta ___.',
      en: 'I don’t like …',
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
      practica: [
        {
          emoji: '🥶',
          pista: { es: 'No te gusta el frío.', en: 'You don’t like the cold.' },
          di: { es: 'No me gusta el frío.', en: 'I don’t like the cold.' },
        },
        {
          emoji: '🏃',
          pista: { es: 'No te gusta correr.', en: 'You don’t like running.' },
          di: { es: 'No me gusta correr.', en: 'I don’t like running.' },
        },
        {
          emoji: '🚗',
          pista: { es: 'No te gusta el tráfico.', en: 'You don’t like traffic.' },
          di: { es: 'No me gusta el tráfico.', en: 'I don’t like traffic.' },
        },
        {
          emoji: '🌧️',
          pista: { es: 'No te gusta la lluvia.', en: 'You don’t like rain.' },
          di: { es: 'No me gusta la lluvia.', en: 'I don’t like rain.' },
        },
      ],
      pregunta: { es: '¿Qué no te gusta?', en: 'What don’t you like?', modelo: { es: 'No me gusta el café.', en: 'I don’t like coffee.' } },
    },
    {
      es: 'Me encanta ___.',
      en: 'I love …',
      uso: { es: 'Más fuerte que «me gusta». Para tus pasiones.', en: 'Stronger than «me gusta». For your passions.' },
      ejemplos: [{ es: 'Me encanta el mar.', en: 'I love the sea.' }, { es: 'Me encanta bailar.', en: 'I love dancing.' }],
      huecos: [
        { es: 'el chocolate', en: 'I love chocolate.' },
        { es: 'bailar', en: 'I love dancing.' },
        { es: 'mi trabajo', en: 'I love my job.' },
      ],
      practica: [
        {
          emoji: '🍫',
          pista: { es: 'Te encanta el chocolate.', en: 'You love chocolate.' },
          di: { es: 'Me encanta el chocolate.', en: 'I love chocolate.' },
        },
        { emoji: '💃', pista: { es: 'Te encanta bailar.', en: 'You love dancing.' }, di: { es: 'Me encanta bailar.', en: 'I love dancing.' } },
        {
          emoji: '💼',
          pista: { es: 'Te encanta tu trabajo.', en: 'You love your job.' },
          di: { es: 'Me encanta mi trabajo.', en: 'I love my job.' },
        },
        {
          emoji: '🏖️',
          pista: { es: 'Te encanta la playa.', en: 'You love the beach.' },
          di: { es: 'Me encanta la playa.', en: 'I love the beach.' },
        },
      ],
      pregunta: { es: '¿Qué te encanta?', en: 'What do you love?', modelo: { es: 'Me encanta la pizza.', en: 'I love pizza.' } },
    },
    {
      es: 'Tengo ___.',
      en: 'I have …',
      uso: { es: 'Para la familia, las mascotas y las cosas que tienes.', en: 'For family, pets and the things you have.' },
      ejemplos: [{ es: 'Tengo un perro.', en: 'I have a dog.' }, { es: 'Tengo dos hermanas.', en: 'I have two sisters.' }],
      huecos: [
        { es: 'un gato', en: 'I have a cat.' },
        { es: 'dos hijos', en: 'I have two children.' },
        { es: 'una bici', en: 'I have a bike.' },
      ],
      practica: [
        { emoji: '🐱', pista: { es: 'Tienes un gato.', en: 'You have a cat.' }, di: { es: 'Tengo un gato.', en: 'I have a cat.' } },
        {
          emoji: '👧',
          pista: { es: 'Tienes dos hijos.', en: 'You have two children.' },
          di: { es: 'Tengo dos hijos.', en: 'I have two children.' },
        },
        { emoji: '🚲', pista: { es: 'Tienes una bici.', en: 'You have a bike.' }, di: { es: 'Tengo una bici.', en: 'I have a bike.' } },
        {
          emoji: '👩‍👦',
          pista: { es: 'Tienes una hermana.', en: 'You have a sister.' },
          di: { es: 'Tengo una hermana.', en: 'I have a sister.' },
        },
      ],
      pregunta: { es: '¿Tienes hermanos?', en: 'Do you have brothers and sisters?', modelo: { es: 'Sí, tengo un hermano.', en: 'Yes, I have a brother.' } },
    },
    {
      es: 'Hablo ___.',
      en: 'I speak …',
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
      practica: [
        { emoji: '🇬🇧', pista: { es: 'Hablas inglés.', en: 'You speak English.' }, di: { es: 'Hablo inglés.', en: 'I speak English.' } },
        { emoji: '🇩🇪', pista: { es: 'Hablas alemán.', en: 'You speak German.' }, di: { es: 'Hablo alemán.', en: 'I speak German.' } },
        {
          emoji: '🇧🇷',
          pista: { es: 'Hablas portugués.', en: 'You speak Portuguese.' },
          di: { es: 'Hablo portugués.', en: 'I speak Portuguese.' },
        },
        {
          emoji: '🇫🇷',
          pista: { es: 'Hablas francés e inglés.', en: 'You speak French and English.' },
          di: { es: 'Hablo francés e inglés.', en: 'I speak French and English.' },
        },
      ],
      pregunta: {
        es: '¿Qué idiomas hablas?',
        en: 'What languages do you speak?',
        modelo: { es: 'Hablo inglés y un poco de español.', en: 'I speak English and a little Spanish.' },
      },
    },
    {
      es: 'Estoy aprendiendo español.',
      en: 'I’m learning Spanish.',
      uso: { es: 'Un bloque que abre puertas: la gente sonríe y te ayuda.', en: 'A block that opens doors: people smile and help you.' },
      ejemplos: [
        { es: 'Perdón, estoy aprendiendo español.', en: 'Sorry, I am learning Spanish.' },
        { es: 'Estoy aprendiendo español para viajar.', en: 'I am learning Spanish to travel.' },
      ],
      practica: [
        {
          emoji: '📚',
          pista: { es: 'Estás en clase.', en: 'You are in class.' },
          di: { es: 'Estoy aprendiendo español.', en: 'I’m learning Spanish.' },
        },
        {
          emoji: '🐢',
          pista: { es: 'Hablas despacio y pides paciencia.', en: 'You speak slowly and ask for patience.' },
          di: { es: 'Perdón, estoy aprendiendo español.', en: 'Sorry, I’m learning Spanish.' },
        },
        {
          emoji: '📱',
          pista: { es: 'Usas una app.', en: 'You use an app.' },
          di: { es: 'Estoy aprendiendo español con una app.', en: 'I’m learning Spanish with an app.' },
        },
        {
          emoji: '🌎',
          pista: { es: 'Vas a viajar a México.', en: 'You are going to travel to Mexico.' },
          di: { es: 'Estoy aprendiendo español para viajar.', en: 'I’m learning Spanish to travel.' },
        },
      ],
      pregunta: {
        es: '¡Qué bien hablas! ¿Vives aquí?',
        en: 'You speak so well! Do you live here?',
        modelo: { es: 'No, pero estoy aprendiendo español.', en: 'No, but I’m learning Spanish.' },
      },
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
    {
      situacion: { es: 'Quieres decir tu edad.', en: 'You want to say your age.' },
      opciones: ['Soy 30 años.', 'Tengo 30 años.', 'Me llamo 30 años.'],
      ok: 1,
    },
    {
      situacion: { es: 'Te presentan a una persona nueva.', en: 'Someone introduces you to a new person.' },
      opciones: ['Mucho gusto.', 'De nada.', 'Para llevar.'],
      ok: 0,
    },
    {
      situacion: { es: 'Quieres decir que el café te gusta.', en: 'You want to say you like coffee.' },
      opciones: ['Yo gusto el café.', 'Me gusta el café.', 'Tengo el café.'],
      ok: 1,
    },
    {
      situacion: { es: 'Naciste en Alemania.', en: 'You were born in Germany.' },
      opciones: ['Soy de Alemania.', 'Vivo de Alemania.', 'Tengo Alemania.'],
      ok: 0,
    },
    {
      situacion: { es: 'Tu trabajo es en una escuela.', en: 'Your job is in a school.' },
      opciones: ['Trabajo en una escuela.', 'Me gusta una escuela.', 'Soy de una escuela.'],
      ok: 0,
    },
    {
      situacion: { es: 'Bailar es tu pasión.', en: 'Dancing is your passion.' },
      opciones: ['No me gusta bailar.', 'Me encanta bailar.', 'Hablo bailar.'],
      ok: 1,
    },
  ],
  tareas: [
    {
      icon: '🙋',
      titulo: { es: 'Tu presentación', en: 'Your introduction' },
      escena: {
        es: 'Preséntate al profe en seis frases. Todo tiene que ser verdad.',
        en: 'Introduce yourself to the teacher in six sentences. Everything must be true.',
      },
      usa: ['Me llamo ___.', 'Soy de ___.', 'Vivo en ___.', 'Trabajo en ___.'],
    },
    {
      icon: '🕵️',
      titulo: { es: '¿Verdad o mentira?', en: 'True or false?' },
      escena: {
        es: 'Di cuatro frases sobre ti: tres verdaderas y una falsa. El profe adivina cuál es la mentira.',
        en: 'Say four sentences about yourself: three true and one false. The teacher guesses the lie.',
      },
      usa: ['Tengo ___.', 'Me encanta ___.', 'No me gusta ___.', 'Hablo ___.'],
    },
    {
      icon: '🎉',
      titulo: { es: 'La fiesta', en: 'The party' },
      escena: {
        es: 'Estás en una fiesta y el profe es una persona nueva. Se presentan y buscan algo en común.',
        en: 'You are at a party and the teacher is a new person. You introduce yourselves and look for something in common.',
      },
      usa: ['Mucho gusto.', 'Me gusta ___.', 'Estoy aprendiendo español.', 'Tengo ___ años.'],
    },
  ],
  preguntas: [
    {
      es: '¿Cómo te llamas y de dónde eres?',
      en: 'What is your name and where are you from?',
      chunk: 'Soy de ___.',
      modelo: { es: 'Me llamo Ana y soy de Brasil.', en: 'My name is Ana and I’m from Brazil.' },
    },
    {
      es: '¿En qué parte de tu ciudad vives?',
      en: 'Which part of your city do you live in?',
      chunk: 'Vivo en ___.',
      modelo: { es: 'Vivo en el centro.', en: 'I live downtown.' },
    },
    {
      es: '¿Cuántos años tiene tu mejor amigo?',
      en: 'How old is your best friend?',
      chunk: 'Tengo ___ años.',
      modelo: { es: 'Mi mejor amigo tiene treinta años. Yo tengo treinta y dos.', en: 'My best friend is thirty. I’m thirty-two.' },
    },
    {
      es: '¿Dónde trabajas o qué estudias?',
      en: 'Where do you work or what do you study?',
      chunk: 'Trabajo en ___.',
      modelo: { es: 'Trabajo en un restaurante.', en: 'I work in a restaurant.' },
    },
    {
      es: '¿Qué te gusta hacer el fin de semana?',
      en: 'What do you like doing at the weekend?',
      chunk: 'Me gusta ___.',
      modelo: { es: 'Me gusta ir al cine.', en: 'I like going to the cinema.' },
    },
    {
      es: '¿Qué comida no te gusta?',
      en: 'What food don’t you like?',
      chunk: 'No me gusta ___.',
      modelo: { es: 'No me gusta el pescado.', en: 'I don’t like fish.' },
    },
    {
      es: '¿Qué música te encanta?',
      en: 'What music do you love?',
      chunk: 'Me encanta ___.',
      modelo: { es: 'Me encanta la salsa.', en: 'I love salsa.' },
    },
    {
      es: '¿Tienes hijos, hermanos o mascotas?',
      en: 'Do you have children, siblings or pets?',
      chunk: 'Tengo ___.',
      modelo: { es: 'Tengo dos hermanos y un gato.', en: 'I have two brothers and a cat.' },
    },
    {
      es: '¿Qué idiomas habla tu familia?',
      en: 'What languages does your family speak?',
      chunk: 'Hablo ___.',
      modelo: {
        es: 'Mi familia habla inglés. Yo hablo inglés y un poco de español.',
        en: 'My family speaks English. I speak English and a little Spanish.',
      },
    },
    {
      es: '¿Por qué estás aprendiendo español?',
      en: 'Why are you learning Spanish?',
      chunk: 'Estoy aprendiendo español.',
      modelo: { es: 'Estoy aprendiendo español para viajar.', en: 'I’m learning Spanish to travel.' },
    },
  ],
  bloques: [
    {
      despues: 3,
      titulo: { es: 'En una fiesta', en: 'At a party' },
      escena: {
        es: 'Sofía y Tom se conocen. Lee en parejas y toca cada frase para ver el chunk.',
        en: 'Sofía and Tom meet. Read in pairs and tap each line to see the chunk.',
      },
      voces: { 'Sofía': 'f', Tom: 'm' },
      lineas: [
        { quien: 'Sofía', es: 'Hola, [[me llamo]] Sofía.', en: 'Hi, my name is Sofía.' },
        { quien: 'Tom', es: 'Hola, Sofía. Me llamo Tom. [[Mucho gusto.]]', en: 'Hi, Sofía. My name is Tom. Nice to meet you.' },
        { quien: 'Sofía', es: 'Mucho gusto. ¿De dónde eres?', en: 'Nice to meet you. Where are you from?' },
        { quien: 'Tom', es: '[[Soy de]] Irlanda. ¿Y tú?', en: 'I’m from Ireland. And you?' },
        { quien: 'Sofía', es: 'Soy de Chile, pero [[vivo en]] Madrid.', en: 'I’m from Chile, but I live in Madrid.' },
        { quien: 'Tom', es: '¡Yo también vivo en Madrid!', en: 'I live in Madrid too!' },
      ],
    },
    {
      despues: 7,
      titulo: { es: 'En el gimnasio', en: 'At the gym' },
      escena: {
        es: 'Sofía y Tom hablan un poco más. Lee en parejas y toca cada frase.',
        en: 'Sofía and Tom talk a bit more. Read in pairs and tap each line.',
      },
      voces: { 'Sofía': 'f', Tom: 'm' },
      lineas: [
        { quien: 'Sofía', es: 'Tom, ¿dónde trabajas?', en: 'Tom, where do you work?' },
        { quien: 'Tom', es: '[[Trabajo en]] un hotel. ¿Y tú?', en: 'I work in a hotel. And you?' },
        { quien: 'Sofía', es: 'En una escuela. ¿Cuántos años tienes?', en: 'In a school. How old are you?' },
        { quien: 'Tom', es: '[[Tengo]] treinta y dos [[años]].', en: 'I’m thirty-two years old.' },
        { quien: 'Sofía', es: '¿Te gusta el gimnasio?', en: 'Do you like the gym?' },
        { quien: 'Tom', es: '[[Me gusta]] nadar, pero [[no me gusta]] correr.', en: 'I like swimming, but I don’t like running.' },
        { quien: 'Sofía', es: '¡Yo tampoco!', en: 'Me neither!' },
      ],
    },
    {
      despues: 11,
      titulo: { es: 'En un café', en: 'At a café' },
      escena: { es: 'Ahora son amigos. Lee en parejas y toca cada frase.', en: 'Now they are friends. Read in pairs and tap each line.' },
      voces: { 'Sofía': 'f', Tom: 'm' },
      lineas: [
        { quien: 'Sofía', es: '¿Qué te gusta hacer los domingos?', en: 'What do you like doing on Sundays?' },
        {
          quien: 'Tom',
          es: '[[Me encanta]] cocinar. Y [[tengo]] un perro: paseamos mucho.',
          en: 'I love cooking. And I have a dog: we go for lots of walks.',
        },
        { quien: 'Sofía', es: '¡Qué bien! ¿Y qué idiomas hablas?', en: 'How nice! And what languages do you speak?' },
        {
          quien: 'Tom',
          es: '[[Hablo]] inglés y un poco de francés. Y [[estoy aprendiendo español]].',
          en: 'I speak English and a little French. And I’m learning Spanish.',
        },
        { quien: 'Sofía', es: '¡Hablas muy bien!', en: 'You speak very well!' },
        { quien: 'Tom', es: '¡Gracias!', en: 'Thanks!' },
      ],
    },
  ],
  siguiente: {
    es: 'Próxima clase: «Chunks 1 · Para charlar», los bloques para empezar, seguir y cerrar una charla.',
    en: 'Next class: «Chunks 1 · Para charlar», the blocks to start, keep going and close a chat.',
  },
};
