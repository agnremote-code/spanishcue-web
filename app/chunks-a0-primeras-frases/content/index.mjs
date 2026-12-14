// «Learn with Chunks» A0 · Primeras frases (ID 600, A0): the survival blocks a total beginner
// needs on day one (Ale 2026-12-10: same lexical method, from the very first level, huge and simple).
export const CONTENT = {
  serie: { es: 'Learn with Chunks', en: 'Learn with Chunks' },
  numero: 1,
  titulo: { es: 'Primeras frases', en: 'First phrases' },
  lema: { es: '12 bloques para sobrevivir en español desde el primer día.', en: '12 blocks to get by in Spanish from day one.' },
  nivel: 'A0',
  duracion: '45–60 min',
  idea: {
    es: 'No necesitas gramática para decir «No entiendo»: es un bloque. Hoy aprendes doce y ya puedes pedir ayuda en español.',
    en: 'You do not need grammar to say «No entiendo»: it is one block. Today you learn twelve and you can already ask for help in Spanish.',
  },
  dialogo: {
    titulo: { es: 'En la calle, con un mapa', en: 'In the street, with a map' },
    escena: {
      es: 'Emma acaba de llegar a México y le pregunta algo a un señor. Escucha primero sin leer. Después, otra vez, con los chunks marcados.',
      en: 'Emma has just arrived in Mexico and asks a man something. Listen first without reading. Then again, with the chunks marked.',
    },
    voces: { Emma: 'f', 'Señor': 'm' },
    lineas: [
      { quien: 'Emma', es: '[[Perdón.]] [[¿Habla inglés?]]', en: 'Excuse me. Do you speak English?' },
      { quien: 'Señor', es: 'No, lo siento. Solo español.', en: 'No, sorry. Only Spanish.' },
      { quien: 'Emma', es: 'Ah, [[un momento.]] ¿El metro?', en: 'Oh, one moment. The metro?' },
      {
        quien: 'Señor',
        es: 'Siga todo derecho y en la segunda calle doble a la izquierda.',
        en: 'Go straight on and turn left at the second street.',
      },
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
      es: 'Perdón.',
      en: 'Excuse me. / Sorry.',
      uso: {
        es: 'Para llamar la atención de alguien antes de preguntar, o para pedir disculpas.',
        en: 'To get someone’s attention before you ask, or to say sorry.',
      },
      ejemplos: [{ es: 'Perdón, ¿el baño?', en: 'Excuse me, the bathroom?' }, { es: '¡Ay, perdón!', en: 'Oops, sorry!' }],
      practica: [
        {
          emoji: '🚶',
          pista: { es: 'Chocas con una persona en la calle.', en: 'You bump into someone in the street.' },
          di: { es: 'Perdón.', en: 'Sorry.' },
        },
        {
          emoji: '🚇',
          pista: { es: 'Quieres pasar en el metro.', en: 'You want to get by on the metro.' },
          di: { es: 'Perdón, perdón.', en: 'Excuse me, excuse me.' },
        },
        {
          emoji: '🙋',
          pista: { es: 'Quieres llamar al camarero.', en: 'You want to call the waiter.' },
          di: { es: 'Perdón, señor.', en: 'Excuse me, sir.' },
        },
        {
          emoji: '🗺️',
          pista: { es: 'Necesitas ayuda en la calle.', en: 'You need help in the street.' },
          di: { es: 'Perdón, una pregunta.', en: 'Excuse me, a question.' },
        },
      ],
      pregunta: { es: '¡Ay! ¡Mi pie!', en: 'Ouch! My foot!', modelo: { es: '¡Ay, perdón!', en: 'Oh, sorry!' } },
    },
    {
      es: 'No entiendo.',
      en: 'I don’t understand.',
      uso: {
        es: 'El bloque más útil del primer día. Dilo tranquilo: la gente te ayuda.',
        en: 'The most useful block of day one. Say it calmly: people help you.',
      },
      ejemplos: [
        { es: 'Perdón, no entiendo.', en: 'Sorry, I do not understand.' },
        { es: 'No entiendo bien.', en: 'I do not understand well.' },
      ],
      ojo: {
        mal: 'Yo no comprendo nada de esto',
        por: {
          es: 'No está mal, pero es largo. El bloque corto y natural es «No entiendo».',
          en: 'It is not wrong, but it is long. The short, natural block is «No entiendo».',
        },
      },
      practica: [
        {
          emoji: '🗣️',
          pista: { es: 'Una persona habla muy rápido.', en: 'Someone speaks very fast.' },
          di: { es: 'No entiendo.', en: 'I don’t understand.' },
        },
        {
          emoji: '🤷',
          pista: { es: 'El camarero dice una palabra nueva.', en: 'The waiter says a new word.' },
          di: { es: 'Perdón, no entiendo.', en: 'Sorry, I don’t understand.' },
        },
        {
          emoji: '📄',
          pista: { es: 'Lees un papel muy difícil.', en: 'You read a very hard paper.' },
          di: { es: 'No entiendo nada.', en: 'I don’t understand anything.' },
        },
        {
          emoji: '📞',
          pista: { es: 'Una llamada en español, muy rápido.', en: 'A phone call in Spanish, very fast.' },
          di: { es: 'No entiendo, perdón.', en: 'I don’t understand, sorry.' },
        },
      ],
      pregunta: { es: '¿Me entiendes?', en: 'Do you understand me?', modelo: { es: 'No, perdón. No entiendo.', en: 'No, sorry. I don’t understand.' } },
    },
    {
      es: '¿Puede repetir?',
      en: 'Can you repeat?',
      uso: { es: 'Cuando no oíste bien. Es educado: va con «usted».', en: 'When you did not hear well. It is polite: it uses «usted».' },
      ejemplos: [
        { es: 'Perdón, ¿puede repetir?', en: 'Sorry, can you repeat?' },
        { es: '¿Puede repetir, por favor?', en: 'Can you repeat, please?' },
      ],
      practica: [
        {
          emoji: '🔢',
          pista: { es: 'No escuchas bien un número.', en: 'You don’t hear a number well.' },
          di: { es: '¿Puede repetir?', en: 'Can you repeat?' },
        },
        {
          emoji: '🏷️',
          pista: { es: 'No escuchas el precio.', en: 'You don’t hear the price.' },
          di: { es: 'Perdón, ¿puede repetir?', en: 'Sorry, can you repeat?' },
        },
        {
          emoji: '📍',
          pista: { es: 'No escuchas la dirección.', en: 'You don’t hear the address.' },
          di: { es: '¿Puede repetir, por favor?', en: 'Can you repeat, please?' },
        },
        {
          emoji: '🧑‍🏫',
          pista: { es: 'El profe dice una palabra nueva.', en: 'The teacher says a new word.' },
          di: { es: '¿Puede repetir la palabra?', en: 'Can you repeat the word?' },
        },
      ],
      pregunta: {
        es: 'Son cuarenta y siete euros.',
        en: 'That is forty-seven euros.',
        modelo: { es: 'Perdón, ¿puede repetir?', en: 'Sorry, can you repeat?' },
      },
    },
    {
      es: 'Más despacio, por favor.',
      en: 'More slowly, please.',
      uso: { es: 'Cuando hablan muy rápido. Funciona en todos los países.', en: 'When people speak very fast. It works in every country.' },
      ejemplos: [
        { es: 'Más despacio, por favor. Soy principiante.', en: 'More slowly, please. I am a beginner.' },
        { es: 'Un poco más despacio, por favor.', en: 'A little more slowly, please.' },
      ],
      practica: [
        {
          emoji: '🐇',
          pista: { es: 'Una persona habla muy rápido.', en: 'Someone speaks very fast.' },
          di: { es: 'Más despacio, por favor.', en: 'More slowly, please.' },
        },
        {
          emoji: '📞',
          pista: { es: 'Te hablan rápido por teléfono.', en: 'They speak fast on the phone.' },
          di: { es: 'Perdón, más despacio, por favor.', en: 'Sorry, more slowly, please.' },
        },
        {
          emoji: '🧭',
          pista: { es: 'Te explican el camino muy rápido.', en: 'They explain the way very fast.' },
          di: { es: 'No entiendo. Más despacio, por favor.', en: 'I don’t understand. More slowly, please.' },
        },
        {
          emoji: '☎️',
          pista: { es: 'Te dicen un número de teléfono rápido.', en: 'They say a phone number fast.' },
          di: { es: '¿Puede repetir? Más despacio, por favor.', en: 'Can you repeat? More slowly, please.' },
        },
      ],
      pregunta: {
        es: 'Entonces vas derecho, después a la izquierda y luego todo recto hasta la plaza.',
        en: 'Then you go straight, then left and then straight on to the square.',
        modelo: { es: 'Perdón… más despacio, por favor.', en: 'Sorry… more slowly, please.' },
      },
    },
    {
      es: '¿Cómo se dice ___?',
      en: 'How do you say …?',
      uso: {
        es: 'Para preguntar una palabra que no sabes. Pon la palabra en tu idioma al final.',
        en: 'To ask for a word you do not know. Put the word in your language at the end.',
      },
      ejemplos: [
        { es: '¿Cómo se dice «car» en español?', en: 'How do you say «car» in Spanish?' },
        { es: '¿Cómo se dice esto?', en: 'How do you say this?' },
      ],
      huecos: [
        { es: 'esto', en: 'How do you say this?' },
        { es: '«key»', en: 'How do you say «key»?' },
        { es: '«bill»', en: 'How do you say «bill»?' },
      ],
      ojo: {
        mal: '¿Cómo dices ___?',
        por: {
          es: 'Así parece que preguntas cómo lo dice la otra persona. El bloque es «¿Cómo se dice…?».',
          en: 'That sounds like you are asking how the other person says it. The block is «¿Cómo se dice…?».',
        },
      },
      practica: [
        {
          emoji: '🔑',
          pista: { es: 'No sabes «key» en español.', en: 'You don’t know «key» in Spanish.' },
          di: { es: '¿Cómo se dice «key»?', en: 'How do you say «key»?' },
        },
        {
          emoji: '🧾',
          pista: { es: 'No sabes «bill» en español.', en: 'You don’t know «bill» in Spanish.' },
          di: { es: '¿Cómo se dice «bill»?', en: 'How do you say «bill»?' },
        },
        {
          emoji: '🍴',
          pista: { es: 'Señalas un tenedor.', en: 'You point at a fork.' },
          di: { es: '¿Cómo se dice esto?', en: 'How do you say this?' },
        },
        {
          emoji: '☂️',
          pista: { es: 'No sabes «umbrella» en español.', en: 'You don’t know «umbrella» in Spanish.' },
          di: { es: '¿Cómo se dice «umbrella»?', en: 'How do you say «umbrella»?' },
        },
      ],
      pregunta: {
        es: 'Dime, ¿qué necesitas?',
        en: 'Tell me, what do you need?',
        modelo: { es: 'Perdón, ¿cómo se dice «towel»?', en: 'Sorry, how do you say «towel»?' },
      },
    },
    {
      es: '¿Qué significa ___?',
      en: 'What does … mean?',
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
      practica: [
        {
          emoji: '🚪',
          pista: { es: 'Lees «salida» en una puerta.', en: 'You read «salida» on a door.' },
          di: { es: '¿Qué significa «salida»?', en: 'What does «salida» mean?' },
        },
        {
          emoji: '🇲🇽',
          pista: { es: 'Un mexicano dice «ahorita».', en: 'A Mexican says «ahorita».' },
          di: { es: '¿Qué significa «ahorita»?', en: 'What does «ahorita» mean?' },
        },
        {
          emoji: '🍰',
          pista: { es: 'Lees «postre» en la carta.', en: 'You read «postre» on the menu.' },
          di: { es: '¿Qué significa «postre»?', en: 'What does «postre» mean?' },
        },
        {
          emoji: '🤔',
          pista: { es: 'No entiendes una palabra.', en: 'You don’t understand a word.' },
          di: { es: 'Perdón, ¿qué significa eso?', en: 'Sorry, what does that mean?' },
        },
      ],
      pregunta: {
        es: 'El baño está al fondo.',
        en: 'The bathroom is at the back.',
        modelo: { es: 'Perdón, ¿qué significa «al fondo»?', en: 'Sorry, what does «al fondo» mean?' },
      },
    },
    {
      es: '¿Habla inglés?',
      en: 'Do you speak English?',
      uso: {
        es: 'Para una emergencia o un trámite difícil. Si la respuesta es no, sigue en español: ¡puedes!',
        en: 'For an emergency or a hard errand. If the answer is no, carry on in Spanish: you can!',
      },
      ejemplos: [
        { es: 'Perdón, ¿habla inglés?', en: 'Excuse me, do you speak English?' },
        { es: '¿Alguien habla inglés?', en: 'Does anyone speak English?' },
      ],
      practica: [
        {
          emoji: '🏨',
          pista: { es: 'En un hotel, necesitas ayuda.', en: 'In a hotel, you need help.' },
          di: { es: 'Perdón, ¿habla inglés?', en: 'Excuse me, do you speak English?' },
        },
        {
          emoji: '💊',
          pista: { es: 'En la farmacia, no sabes una palabra.', en: 'At the pharmacy, you don’t know a word.' },
          di: { es: '¿Habla inglés, por favor?', en: 'Do you speak English, please?' },
        },
        {
          emoji: '🚕',
          pista: { es: 'Subes a un taxi.', en: 'You get into a taxi.' },
          di: { es: 'Hola. ¿Habla inglés?', en: 'Hi. Do you speak English?' },
        },
        {
          emoji: '👮',
          pista: { es: 'Hablas con un policía.', en: 'You talk to a police officer.' },
          di: { es: 'Perdón, señor, ¿habla inglés?', en: 'Excuse me, sir, do you speak English?' },
        },
      ],
      pregunta: {
        es: 'Hola, ¿en qué le puedo ayudar?',
        en: 'Hello, how can I help you?',
        modelo: { es: 'Hola. Perdón, ¿habla inglés?', en: 'Hello. Excuse me, do you speak English?' },
      },
    },
    {
      es: 'Hablo un poco de español.',
      en: 'I speak a little Spanish.',
      uso: {
        es: 'Para avisar que eres principiante. La gente habla más despacio y con paciencia.',
        en: 'To let people know you are a beginner. People speak more slowly and patiently.',
      },
      ejemplos: [
        { es: 'Hola. Hablo un poco de español.', en: 'Hi. I speak a little Spanish.' },
        { es: 'Solo hablo un poco de español.', en: 'I only speak a little Spanish.' },
      ],
      ojo: {
        mal: 'Hablo un pequeño español',
        por: {
          es: 'Es una traducción palabra por palabra. En español es «un poco de español».',
          en: 'It is a word-for-word translation. In Spanish it is «un poco de español».',
        },
      },
      practica: [
        {
          emoji: '🤝',
          pista: { es: 'Conoces a una persona nueva.', en: 'You meet someone new.' },
          di: { es: 'Hola. Hablo un poco de español.', en: 'Hi. I speak a little Spanish.' },
        },
        {
          emoji: '💬',
          pista: { es: 'Te dicen: «¡Hablas muy bien!».', en: 'They tell you: «You speak very well!».' },
          di: { es: 'Gracias, hablo un poco de español.', en: 'Thanks, I speak a little Spanish.' },
        },
        {
          emoji: '🐢',
          pista: { es: 'Necesitas que hablen despacio.', en: 'You need them to speak slowly.' },
          di: { es: 'Hablo un poco de español. Más despacio, por favor.', en: 'I speak a little Spanish. More slowly, please.' },
        },
        {
          emoji: '🇪🇸',
          pista: { es: 'Te hablan en español en la tienda.', en: 'They speak Spanish to you in the shop.' },
          di: { es: 'Hablo un poco de español.', en: 'I speak a little Spanish.' },
        },
      ],
      pregunta: {
        es: '¿Hablas español?',
        en: 'Do you speak Spanish?',
        modelo: { es: 'Sí, hablo un poco de español.', en: 'Yes, I speak a little Spanish.' },
      },
    },
    {
      es: 'Un momento.',
      en: 'One moment.',
      uso: {
        es: 'Para pedir tiempo mientras piensas, buscas algo o miras el teléfono.',
        en: 'To ask for time while you think, look for something or check your phone.',
      },
      ejemplos: [
        { es: 'Un momento, por favor.', en: 'One moment, please.' },
        { es: 'Un momento… ¡ya está!', en: 'One moment… done!' },
      ],
      practica: [
        {
          emoji: '📱',
          pista: { es: 'Buscas algo en el teléfono.', en: 'You look for something on your phone.' },
          di: { es: 'Un momento.', en: 'One moment.' },
        },
        {
          emoji: '💳',
          pista: { es: 'Buscas la tarjeta.', en: 'You look for your card.' },
          di: { es: 'Un momento, por favor.', en: 'One moment, please.' },
        },
        { emoji: '🤔', pista: { es: 'Piensas una palabra.', en: 'You think of a word.' }, di: { es: 'Mmm… un momento.', en: 'Hmm… one moment.' } },
        { emoji: '📞', pista: { es: 'Suena tu teléfono.', en: 'Your phone rings.' }, di: { es: 'Perdón, un momento.', en: 'Sorry, one moment.' } },
      ],
      pregunta: { es: '¿Su pasaporte, por favor?', en: 'Your passport, please?', modelo: { es: 'Sí, un momento.', en: 'Yes, one moment.' } },
    },
    {
      es: 'Muchas gracias.',
      en: 'Thank you very much.',
      uso: { es: 'Más cálido que «gracias» solo. Úsalo mucho.', en: 'Warmer than just «gracias». Use it a lot.' },
      ejemplos: [
        { es: '¡Muchas gracias por la ayuda!', en: 'Thank you very much for the help!' },
        { es: 'Muchas gracias, muy amable.', en: 'Thank you very much, very kind.' },
      ],
      practica: [
        {
          emoji: '🎁',
          pista: { es: 'Te dan un regalo.', en: 'They give you a present.' },
          di: { es: '¡Muchas gracias!', en: 'Thank you very much!' },
        },
        {
          emoji: '🧭',
          pista: { es: 'Una señora te explica el camino.', en: 'A lady explains the way to you.' },
          di: { es: 'Muchas gracias, señora.', en: 'Thank you very much, madam.' },
        },
        {
          emoji: '🚪',
          pista: { es: 'Alguien te abre la puerta.', en: 'Someone opens the door for you.' },
          di: { es: 'Muchas gracias.', en: 'Thank you very much.' },
        },
        {
          emoji: '☕',
          pista: { es: 'El camarero te trae el café.', en: 'The waiter brings your coffee.' },
          di: { es: 'Muchas gracias, muy rico.', en: 'Thank you very much, very good.' },
        },
      ],
      pregunta: { es: 'Aquí tiene su café.', en: 'Here is your coffee.', modelo: { es: 'Muchas gracias.', en: 'Thank you very much.' } },
    },
    {
      es: 'De nada.',
      en: 'You’re welcome.',
      uso: { es: 'La respuesta a «gracias». Sale sola, como un reflejo.', en: 'The answer to «gracias». It comes out on its own, like a reflex.' },
      ejemplos: [
        { es: '—Gracias. —De nada.', en: '—Thanks. —You are welcome.' },
        { es: 'De nada, ¡que te vaya bien!', en: 'You are welcome, all the best!' },
      ],
      practica: [
        { emoji: '🙏', pista: { es: 'Te dicen «gracias».', en: 'They say «thank you» to you.' }, di: { es: 'De nada.', en: 'You’re welcome.' } },
        {
          emoji: '🧳',
          pista: { es: 'Ayudas con una maleta. «¡Muchas gracias!»', en: 'You help with a suitcase. «Thanks a lot!»' },
          di: { es: '¡De nada!', en: 'You’re welcome!' },
        },
        {
          emoji: '🗺️',
          pista: { es: 'Explicas el camino. «Gracias.»', en: 'You explain the way. «Thanks.»' },
          di: { es: 'De nada, adiós.', en: 'You’re welcome, bye.' },
        },
        {
          emoji: '🖊️',
          pista: { es: 'Das un bolígrafo. «Gracias.»', en: 'You give someone a pen. «Thanks.»' },
          di: { es: '¡De nada! Hasta luego.', en: 'You’re welcome! See you.' },
        },
      ],
      pregunta: { es: '¡Muchas gracias por la ayuda!', en: 'Thanks a lot for the help!', modelo: { es: '¡De nada!', en: 'You’re welcome!' } },
    },
    {
      es: '¿Dónde está ___?',
      en: 'Where is …?',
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
      practica: [
        {
          emoji: '🚻',
          pista: { es: 'Buscas el baño.', en: 'You are looking for the bathroom.' },
          di: { es: '¿Dónde está el baño?', en: 'Where is the bathroom?' },
        },
        {
          emoji: '🚇',
          pista: { es: 'Buscas el metro.', en: 'You are looking for the metro.' },
          di: { es: '¿Dónde está el metro?', en: 'Where is the metro?' },
        },
        {
          emoji: '💊',
          pista: { es: 'Buscas la farmacia.', en: 'You are looking for the pharmacy.' },
          di: { es: '¿Dónde está la farmacia?', en: 'Where is the pharmacy?' },
        },
        {
          emoji: '🏨',
          pista: { es: 'Buscas tu hotel.', en: 'You are looking for your hotel.' },
          di: { es: 'Perdón, ¿dónde está el hotel?', en: 'Excuse me, where is the hotel?' },
        },
      ],
      pregunta: {
        es: '¿Necesita algo?',
        en: 'Do you need anything?',
        modelo: { es: 'Sí. Perdón, ¿dónde está el baño?', en: 'Yes. Excuse me, where is the bathroom?' },
      },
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
    {
      situacion: { es: 'Una persona habla muy rápido.', en: 'Someone is speaking very fast.' },
      opciones: ['Más despacio, por favor.', 'De nada.', '¿Dónde está?'],
      ok: 0,
    },
    {
      situacion: { es: 'Alguien te dice «gracias».', en: 'Someone says «gracias» to you.' },
      opciones: ['Perdón.', 'De nada.', 'No entiendo.'],
      ok: 1,
    },
    {
      situacion: { es: 'No sabes la palabra «key» en español.', en: 'You do not know the word «key» in Spanish.' },
      opciones: ['¿Qué significa «key»?', '¿Cómo dices «key»?', '¿Cómo se dice «key»?'],
      ok: 2,
    },
    {
      situacion: { es: 'Necesitas el baño en un restaurante.', en: 'You need the bathroom in a restaurant.' },
      opciones: ['¿Dónde está el baño?', '¿Habla inglés?', 'Un momento.'],
      ok: 0,
    },
    {
      situacion: { es: 'No oíste bien la respuesta.', en: 'You did not hear the answer well.' },
      opciones: ['Muchas gracias.', '¿Puede repetir?', 'Hablo un poco de español.'],
      ok: 1,
    },
    {
      situacion: { es: 'Quieres avisar que eres principiante.', en: 'You want to say that you are a beginner.' },
      opciones: ['Hablo un pequeño español.', 'Hablo un poco de español.', 'Un momento.'],
      ok: 1,
    },
  ],
  tareas: [
    {
      icon: '🗺️',
      titulo: { es: 'Perdido en la ciudad', en: 'Lost in the city' },
      escena: {
        es: 'El profe es una persona en la calle que habla rápido. Tú buscas un lugar y no entiendes todo.',
        en: 'The teacher is a person in the street who talks fast. You are looking for a place and do not understand everything.',
      },
      usa: ['Perdón.', '¿Dónde está ___?', 'Más despacio, por favor.', 'Muchas gracias.'],
    },
    {
      icon: '📖',
      titulo: { es: 'El diccionario humano', en: 'The human dictionary' },
      escena: {
        es: 'Pregúntale al profe cinco palabras que quieres saber. Te responde solo en español.',
        en: 'Ask the teacher five words you want to know. They answer only in Spanish.',
      },
      usa: ['¿Cómo se dice ___?', '¿Qué significa ___?', '¿Puede repetir?', 'No entiendo.'],
    },
    {
      icon: '☎️',
      titulo: { es: 'La llamada difícil', en: 'The hard phone call' },
      escena: {
        es: 'El profe te llama por teléfono por un paquete. Tú eres principiante y pides tiempo y ayuda.',
        en: 'The teacher calls you about a parcel. You are a beginner and ask for time and help.',
      },
      usa: ['Hablo un poco de español.', 'Un momento.', '¿Habla inglés?', 'De nada.'],
    },
  ],
  preguntas: [
    {
      es: 'Una persona te habla en español. ¿Qué le dices?',
      en: 'Someone speaks Spanish to you. What do you say?',
      chunk: 'Hablo un poco de español.',
      modelo: { es: 'Hola. Hablo un poco de español.', en: 'Hi. I speak a little Spanish.' },
    },
    {
      es: '¿Qué dices cuando no entiendes?',
      en: 'What do you say when you don’t understand?',
      chunk: 'No entiendo.',
      modelo: { es: 'Perdón, no entiendo.', en: 'Sorry, I don’t understand.' },
    },
    {
      es: '¿Qué dices si alguien habla muy rápido?',
      en: 'What do you say if someone speaks very fast?',
      chunk: 'Más despacio, por favor.',
      modelo: { es: 'Más despacio, por favor.', en: 'More slowly, please.' },
    },
    {
      es: '¿Qué palabra en español quieres saber hoy?',
      en: 'Which Spanish word do you want to know today?',
      chunk: '¿Cómo se dice ___?',
      modelo: { es: '¿Cómo se dice «weekend»?', en: 'How do you say «weekend»?' },
    },
    {
      es: '¿Qué palabra de la calle no entiendes?',
      en: 'Which word from the street don’t you understand?',
      chunk: '¿Qué significa ___?',
      modelo: { es: '¿Qué significa «salida»?', en: 'What does «salida» mean?' },
    },
    {
      es: '¿Qué lugar buscas en una ciudad nueva?',
      en: 'Which place do you look for in a new city?',
      chunk: '¿Dónde está ___?',
      modelo: { es: '¿Dónde está el metro?', en: 'Where is the metro?' },
    },
    {
      es: '¿Qué dices si no escuchas un número?',
      en: 'What do you say if you don’t hear a number?',
      chunk: '¿Puede repetir?',
      modelo: { es: '¿Puede repetir, por favor?', en: 'Can you repeat, please?' },
    },
    {
      es: '¿Qué dices cuando buscas tu tarjeta?',
      en: 'What do you say when you look for your card?',
      chunk: 'Un momento.',
      modelo: { es: 'Un momento, por favor.', en: 'One moment, please.' },
    },
    {
      es: '¿Qué dices cuando te dan un regalo?',
      en: 'What do you say when they give you a present?',
      chunk: 'Muchas gracias.',
      modelo: { es: '¡Muchas gracias!', en: 'Thank you very much!' },
    },
    {
      es: '¿Y cuando alguien te dice «gracias»?',
      en: 'And when someone says «thank you» to you?',
      chunk: 'De nada.',
      modelo: { es: '¡De nada!', en: 'You’re welcome!' },
    },
  ],
  bloques: [
    {
      despues: 3,
      titulo: { es: 'En la estación', en: 'At the station' },
      escena: { es: 'Lee en parejas. Toca cada frase para ver el chunk que falta.', en: 'Read in pairs. Tap each line to see the missing chunk.' },
      voces: { Turista: 'f', 'Señor': 'm' },
      lineas: [
        { quien: 'Turista', es: '[[Perdón.]] Una pregunta.', en: 'Excuse me. A question.' },
        {
          quien: 'Señor',
          es: 'Sí, claro. El tren sale del andén siete a las tres y cuarto.',
          en: 'Yes, of course. The train leaves from platform seven at a quarter past three.',
        },
        { quien: 'Turista', es: '[[No entiendo.]] [[Más despacio, por favor.]]', en: 'I don’t understand. More slowly, please.' },
        { quien: 'Señor', es: 'El tren… sale… del andén siete.', en: 'The train… leaves… from platform seven.' },
        { quien: 'Turista', es: '[[¿Puede repetir?]]', en: 'Can you repeat?' },
        { quien: 'Señor', es: 'Andén siete. A las tres y cuarto.', en: 'Platform seven. At a quarter past three.' },
        { quien: 'Turista', es: '¡Ah, vale! Gracias.', en: 'Ah, OK! Thanks.' },
      ],
    },
    {
      despues: 7,
      titulo: { es: 'En la calle', en: 'In the street' },
      escena: { es: 'Una turista pide ayuda. Lee en parejas y toca cada frase.', en: 'A tourist asks for help. Read in pairs and tap each line.' },
      voces: { Turista: 'f', 'Señora': 'f' },
      lineas: [
        { quien: 'Turista', es: 'Perdón. [[¿Habla inglés?]]', en: 'Excuse me. Do you speak English?' },
        { quien: 'Señora', es: 'No, lo siento. Solo español.', en: 'No, sorry. Only Spanish.' },
        { quien: 'Turista', es: 'Vale. [[Hablo un poco de español.]]', en: 'OK. I speak a little Spanish.' },
        { quien: 'Señora', es: '¡Muy bien! ¿Qué necesita?', en: 'Very good! What do you need?' },
        { quien: 'Turista', es: '[[¿Cómo se dice]] «charger»?', en: 'How do you say «charger»?' },
        { quien: 'Señora', es: 'Cargador. Un cargador.', en: 'Cargador. A charger.' },
        { quien: 'Turista', es: 'Gracias. ¿Y [[qué significa]] «ahorita»?', en: 'Thanks. And what does «ahorita» mean?' },
        { quien: 'Señora', es: 'Significa «ahora» o «pronto».', en: 'It means «now» or «soon».' },
      ],
    },
    {
      despues: 11,
      titulo: { es: 'En el hotel', en: 'At the hotel' },
      escena: { es: 'Llegas al hotel. Lee en parejas y toca cada frase.', en: 'You arrive at the hotel. Read in pairs and tap each line.' },
      voces: { Turista: 'f', Recepcionista: 'm' },
      lineas: [
        { quien: 'Turista', es: 'Hola. Perdón, [[¿dónde está]] el baño?', en: 'Hi. Excuse me, where is the bathroom?' },
        { quien: 'Recepcionista', es: 'Al fondo, a la derecha.', en: 'At the back, on the right.' },
        { quien: 'Turista', es: '[[Muchas gracias.]]', en: 'Thank you very much.' },
        { quien: 'Recepcionista', es: '[[De nada.]] ¿Su pasaporte, por favor?', en: 'You’re welcome. Your passport, please?' },
        { quien: 'Turista', es: '[[Un momento.]] Aquí está.', en: 'One moment. Here it is.' },
        { quien: 'Recepcionista', es: 'Perfecto. Habitación doce.', en: 'Perfect. Room twelve.' },
      ],
    },
  ],
  siguiente: {
    es: 'Próxima clase: «Chunks A0 · Para pedir», los bloques para pedir en un café, una tienda o un restaurante.',
    en: 'Next class: «Chunks A0 · Para pedir», the blocks to order in a café, a shop or a restaurant.',
  },
};
