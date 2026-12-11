// «Learn with Chunks» 1 · Para charlar (ID 298, A1–A2): the fixed social phrases
// (Lewis's «institutionalised utterances») that open, keep alive and close a chat.
export const CONTENT = {
  serie: { es: 'Learn with Chunks', en: 'Learn with Chunks' },
  numero: 1,
  titulo: { es: 'Para charlar', en: 'Small talk' },
  lema: {
    es: '12 bloques para empezar, seguir y cerrar una charla como alguien de aquí.',
    en: '12 blocks to start, keep going and close a chat like a local.',
  },
  nivel: 'A1–A2',
  duracion: '45–60 min',
  idea: {
    es: 'Nadie arma «¿Qué tal todo?» palabra por palabra: sale entero. Hoy aprendes doce bloques así, y la charla deja de trabarse.',
    en: 'Nobody builds «¿Qué tal todo?» word by word: it comes out whole. Today you learn twelve blocks like that, and the chat stops getting stuck.',
  },
  dialogo: {
    titulo: { es: 'Dos amigos se encuentran en la calle', en: 'Two friends run into each other in the street' },
    escena: {
      es: 'Lucía y Andrés no se ven desde hace meses. Escucha primero sin leer. Después, otra vez, con los chunks marcados.',
      en: 'Lucía and Andrés have not seen each other for months. Listen first without reading. Then again, with the chunks marked.',
    },
    voces: { 'Lucía': 'f', 'Andrés': 'm' },
    lineas: [
      { quien: 'Lucía', es: '¡Andrés! [[¡Cuánto tiempo!]]', en: 'Andrés! Long time no see!' },
      { quien: 'Andrés', es: '¡Lucía! [[¿Qué tal todo?]]', en: 'Lucía! How is everything?' },
      { quien: 'Lucía', es: '[[Todo bien, ¿y tú?]] [[¿Qué me cuentas?]]', en: 'All good, and you? What is new with you?' },
      { quien: 'Andrés', es: 'Pues… me caso en junio.', en: 'Well… I am getting married in June.' },
      { quien: 'Lucía', es: '[[¡No me digas!]] [[¿En serio?]]', en: 'No way! Really?' },
      { quien: 'Andrés', es: 'Sí, sí. Y nos vamos de viaje a México.', en: 'Yes, yes. And we are going on a trip to Mexico.' },
      { quien: 'Lucía', es: '[[¡Qué bien!]] [[Me alegro mucho.]]', en: 'How great! I am really happy for you.' },
      { quien: 'Andrés', es: 'Gracias. ¿Y tu trabajo?', en: 'Thanks. And your job?' },
      { quien: 'Lucía', es: 'Lo dejé. Ahora estudio diseño.', en: 'I quit. Now I study design.' },
      { quien: 'Andrés', es: '[[Ya veo.]] [[Por cierto,]] ¿sigues viviendo en el centro?', en: 'I see. By the way, do you still live downtown?' },
      { quien: 'Lucía', es: 'No, me mudé. Ay, perdona, llego tarde a clase.', en: 'No, I moved. Oh, sorry, I am late for class.' },
      { quien: 'Andrés', es: '[[No pasa nada.]] [[Bueno, te dejo.]] ¡Nos vemos!', en: 'No worries. Well, I will let you go. See you!' },
    ],
  },
  chunks: [
    {
      es: '¿Qué tal todo?',
      en: 'How is everything?',
      uso: {
        es: 'Para saludar a alguien que conoces. Es más natural que «¿Cómo estás?» entre amigos.',
        en: 'To greet someone you know. Between friends it sounds more natural than «¿Cómo estás?».',
      },
      ejemplos: [
        { es: 'Hola, Marta, ¿qué tal todo?', en: 'Hi, Marta, how is everything?' },
        { es: '¿Qué tal todo por casa?', en: 'How is everything at home?' },
      ],
      practica: [
        {
          emoji: '👋',
          pista: { es: 'Ves a tu vecino en la escalera.', en: 'You see your neighbour on the stairs.' },
          di: { es: 'Hola, ¿qué tal todo?', en: 'Hi, how is everything?' },
        },
        {
          emoji: '☕',
          pista: { es: 'Saludas a una compañera el lunes.', en: 'You greet a colleague on Monday.' },
          di: { es: 'Buenos días, ¿qué tal todo?', en: 'Good morning, how is everything?' },
        },
        {
          emoji: '💬',
          pista: { es: 'Escribes a un amigo.', en: 'You text a friend.' },
          di: { es: 'Hey, ¿qué tal todo?', en: 'Hey, how is everything?' },
        },
        {
          emoji: '📞',
          pista: { es: 'Llamas a tu prima, que vive lejos.', en: 'You call your cousin, who lives far away.' },
          di: { es: '¿Qué tal todo por allí?', en: 'How is everything over there?' },
        },
      ],
      pregunta: {
        es: '¡Hola! ¡Qué sorpresa verte aquí!',
        en: 'Hi! What a surprise to see you here!',
        modelo: { es: '¡Hola! Sí, ¿qué tal todo?', en: 'Hi! Yes, how is everything?' },
      },
    },
    {
      es: 'Todo bien, ¿y tú?',
      en: 'All good, and you?',
      uso: {
        es: 'La respuesta rápida que devuelve la pregunta. Así la charla sigue.',
        en: 'The quick answer that bounces the question back. That way the chat goes on.',
      },
      ejemplos: [
        { es: '—¿Qué tal? —Todo bien, ¿y tú?', en: '—How is it going? —All good, and you?' },
        { es: 'Todo bien, ¿y tú? ¿Qué tal el trabajo?', en: 'All good, and you? How is work?' },
      ],
      practica: [
        {
          emoji: '😊',
          pista: { es: 'Te preguntan «¿Qué tal?». Estás bien.', en: 'They ask «How are you?». You are fine.' },
          di: { es: 'Todo bien, ¿y tú?', en: 'All good, and you?' },
        },
        {
          emoji: '😴',
          pista: { es: 'Estás bien, pero cansado.', en: 'You are fine, but tired.' },
          di: { es: 'Todo bien, un poco cansado. ¿Y tú?', en: 'All good, a bit tired. And you?' },
        },
        {
          emoji: '💼',
          pista: { es: 'Tienes mucho trabajo, pero bien.', en: 'You have a lot of work, but you’re fine.' },
          di: { es: 'Todo bien, con mucho trabajo. ¿Y tú?', en: 'All good, lots of work. And you?' },
        },
        {
          emoji: '🎉',
          pista: { es: 'Estás muy contenta.', en: 'You are very happy.' },
          di: { es: '¡Todo muy bien! ¿Y tú?', en: 'All really good! And you?' },
        },
      ],
      pregunta: { es: '¿Qué tal todo?', en: 'How is everything?', modelo: { es: 'Todo bien, ¿y tú?', en: 'All good, and you?' } },
    },
    {
      es: '¡Cuánto tiempo!',
      en: 'Long time no see!',
      uso: {
        es: 'Cuando ves a alguien después de mucho tiempo. Se dice con alegría, casi gritando.',
        en: 'When you see someone after a long time. You say it happily, almost shouting.',
      },
      ejemplos: [
        { es: '¡Carlos! ¡Cuánto tiempo!', en: 'Carlos! Long time no see!' },
        { es: '¡Cuánto tiempo sin verte!', en: 'It has been ages since I saw you!' },
      ],
      ojo: {
        mal: 'Largo tiempo no ver',
        por: {
          es: 'Es una traducción palabra por palabra del inglés. En español el bloque es otro: «¡Cuánto tiempo!».',
          en: 'It is a word-for-word translation from English. In Spanish the block is a different one: «¡Cuánto tiempo!».',
        },
      },
      practica: [
        {
          emoji: '🧑‍🤝‍🧑',
          pista: { es: 'Ves a una amiga del colegio.', en: 'You see a school friend.' },
          di: { es: '¡Hola! ¡Cuánto tiempo!', en: 'Hi! Long time no see!' },
        },
        {
          emoji: '📱',
          pista: { es: 'Un amigo te escribe después de un año.', en: 'A friend texts you after a year.' },
          di: { es: '¡Cuánto tiempo! ¿Qué tal todo?', en: 'Long time no see! How is everything?' },
        },
        {
          emoji: '🏫',
          pista: { es: 'Ves a tu antiguo profesor.', en: 'You see your old teacher.' },
          di: { es: '¡Profesor! ¡Cuánto tiempo!', en: 'Teacher! Long time no see!' },
        },
        {
          emoji: '🛒',
          pista: { es: 'Tu antiguo vecino en el súper.', en: 'Your old neighbour at the supermarket.' },
          di: { es: '¡Ay, cuánto tiempo!', en: 'Oh, long time no see!' },
        },
      ],
      pregunta: {
        es: '¡Hola! ¡No nos vemos desde 2019!',
        en: 'Hi! We haven’t seen each other since 2019!',
        modelo: { es: '¡Sí! ¡Cuánto tiempo! ¿Qué tal todo?', en: 'Yes! Long time no see! How is everything?' },
      },
    },
    {
      es: '¿Qué me cuentas?',
      en: 'What is new? / Tell me everything',
      uso: {
        es: 'Invita al otro a hablar de su vida. Es una pregunta abierta: espera una historia.',
        en: 'It invites the other person to talk about their life. It is an open question: it expects a story.',
      },
      ejemplos: [
        { es: 'Bueno, ¿qué me cuentas?', en: 'So, what is new?' },
        { es: '¿Qué me cuentas de tu viaje?', en: 'What can you tell me about your trip?' },
      ],
      practica: [
        {
          emoji: '☕',
          pista: { es: 'Tomas un café con una amiga.', en: 'You have coffee with a friend.' },
          di: { es: 'Bueno, ¿qué me cuentas?', en: 'So, what’s new?' },
        },
        {
          emoji: '📞',
          pista: { es: 'Llamas a tu hermano.', en: 'You call your brother.' },
          di: { es: 'Hola, ¿qué me cuentas?', en: 'Hi, what’s new?' },
        },
        {
          emoji: '🏖️',
          pista: { es: 'Tu amigo vuelve de vacaciones.', en: 'Your friend is back from holiday.' },
          di: { es: '¿Qué me cuentas de las vacaciones?', en: 'Tell me about the holiday!' },
        },
        {
          emoji: '💼',
          pista: { es: 'Tu amiga empezó un trabajo nuevo.', en: 'Your friend started a new job.' },
          di: { es: '¿Qué me cuentas del trabajo nuevo?', en: 'Tell me about the new job!' },
        },
      ],
      pregunta: { es: 'Bien, bien… ¡Tengo noticias!', en: 'Good, good… I have news!', modelo: { es: '¿Sí? ¿Qué me cuentas?', en: 'Really? What’s up?' } },
    },
    {
      es: '¡No me digas!',
      en: 'No way! / You don’t say!',
      uso: {
        es: 'Reaccionas a una noticia que te sorprende. Ojo: no es una orden, nadie te pide callar.',
        en: 'You react to news that surprises you. Careful: it is not an order, nobody is asking you to be quiet.',
      },
      ejemplos: [
        { es: '—Me voy a vivir a Chile. —¡No me digas!', en: '—I am moving to Chile. —No way!' },
        { es: '¡No me digas! ¿Y cuándo?', en: 'You don’t say! And when?' },
      ],
      practica: [
        {
          emoji: '👶',
          pista: { es: 'Tu amiga va a tener un bebé.', en: 'Your friend is going to have a baby.' },
          di: { es: '¡No me digas! ¡Qué bien!', en: 'No way! How great!' },
        },
        { emoji: '🏆', pista: { es: 'Tu amigo ganó un premio.', en: 'Your friend won a prize.' }, di: { es: '¡No me digas!', en: 'No way!' } },
        {
          emoji: '🗾',
          pista: { es: 'Tu prima se va a vivir a Japón.', en: 'Your cousin is moving to Japan.' },
          di: { es: '¡No me digas! ¿A Japón?', en: 'You don’t say! To Japan?' },
        },
        {
          emoji: '💍',
          pista: { es: 'Tu hermano se casa.', en: 'Your brother is getting married.' },
          di: { es: '¡No me digas! ¿Cuándo?', en: 'No way! When?' },
        },
      ],
      pregunta: { es: 'Me voy a vivir a Australia.', en: 'I’m moving to Australia.', modelo: { es: '¡No me digas! ¿Cuándo?', en: 'No way! When?' } },
    },
    {
      es: '¿En serio?',
      en: 'Really? / Seriously?',
      uso: {
        es: 'Para mostrar sorpresa o pedir que confirme. Sube la voz al final.',
        en: 'To show surprise or ask for confirmation. Your voice goes up at the end.',
      },
      ejemplos: [
        { es: '¿En serio? ¡No lo sabía!', en: 'Really? I did not know!' },
        { es: '—Gané la lotería. —¿En serio?', en: '—I won the lottery. —Seriously?' },
      ],
      ojo: {
        mal: '¿Realmente?',
        por: {
          es: '«¿Realmente?» suena a libro. Para reaccionar, la gente dice «¿En serio?» o «¿De verdad?».',
          en: '«¿Realmente?» sounds bookish. To react, people say «¿En serio?» or «¿De verdad?».',
        },
      },
      practica: [
        {
          emoji: '😮',
          pista: { es: 'Tu amigo habla seis idiomas.', en: 'Your friend speaks six languages.' },
          di: { es: '¿En serio?', en: 'Really?' },
        },
        {
          emoji: '🍕',
          pista: { es: 'Tu amiga come pizza todos los días.', en: 'Your friend eats pizza every day.' },
          di: { es: '¿En serio? ¿Todos los días?', en: 'Seriously? Every day?' },
        },
        {
          emoji: '💰',
          pista: { es: 'Un café cuesta diez euros.', en: 'A coffee costs ten euros.' },
          di: { es: '¿En serio? ¡Qué caro!', en: 'Really? So expensive!' },
        },
        {
          emoji: '🐍',
          pista: { es: 'Tu vecino tiene una serpiente.', en: 'Your neighbour has a snake.' },
          di: { es: '¿En serio? ¡Qué miedo!', en: 'Seriously? How scary!' },
        },
      ],
      pregunta: {
        es: 'Ayer vi a Shakira en el supermercado.',
        en: 'Yesterday I saw Shakira at the supermarket.',
        modelo: { es: '¿En serio? ¡No me digas!', en: 'Really? No way!' },
      },
    },
    {
      es: '¡Qué ___!',
      en: 'How …! / What a …!',
      uso: {
        es: 'La reacción más útil del español: «qué» más una palabra. Cambia la palabra y reaccionas a todo.',
        en: 'The most useful reaction in Spanish: «qué» plus one word. Change the word and you can react to anything.',
      },
      ejemplos: [
        { es: '—Mañana no trabajo. —¡Qué bien!', en: '—I am off tomorrow. —How great!' },
        { es: '—Se canceló mi vuelo. —¡Qué pena!', en: '—My flight was cancelled. —What a shame!' },
      ],
      huecos: [
        { es: 'bien', en: 'How great!' },
        { es: 'pena', en: 'What a shame!' },
        { es: 'suerte', en: 'How lucky!' },
        { es: 'miedo', en: 'How scary!' },
        { es: 'rico', en: 'How tasty!' },
        { es: 'raro', en: 'How strange!' },
      ],
      practica: [
        {
          emoji: '🎉',
          pista: { es: 'Tu amiga tiene trabajo nuevo.', en: 'Your friend has a new job.' },
          di: { es: '¡Qué bien!', en: 'How great!' },
        },
        {
          emoji: '😢',
          pista: { es: 'Tu amigo perdió el tren.', en: 'Your friend missed the train.' },
          di: { es: '¡Qué pena!', en: 'What a shame!' },
        },
        {
          emoji: '🍀',
          pista: { es: 'Tu hermano ganó la lotería.', en: 'Your brother won the lottery.' },
          di: { es: '¡Qué suerte!', en: 'How lucky!' },
        },
        {
          emoji: '😋',
          pista: { es: 'Pruebas una comida deliciosa.', en: 'You taste a delicious dish.' },
          di: { es: '¡Qué rico!', en: 'How tasty!' },
        },
      ],
      pregunta: {
        es: 'Mañana empiezo las vacaciones.',
        en: 'Tomorrow I start my holidays.',
        modelo: { es: '¡Qué bien! ¿Adónde vas?', en: 'How great! Where are you going?' },
      },
    },
    {
      es: 'Me alegro mucho.',
      en: 'I’m really happy for you.',
      uso: {
        es: 'Cuando alguien te cuenta algo bueno. Con «por ti» suena todavía más cálido.',
        en: 'When someone tells you good news. With «por ti» it sounds even warmer.',
      },
      ejemplos: [
        { es: '¿Tienes trabajo nuevo? Me alegro mucho.', en: 'You have a new job? I am really happy for you.' },
        { es: 'Me alegro mucho por ti.', en: 'I am really happy for you.' },
      ],
      practica: [
        {
          emoji: '🎓',
          pista: { es: 'Tu amiga terminó la universidad.', en: 'Your friend finished university.' },
          di: { es: '¡Me alegro mucho!', en: 'I’m really happy for you!' },
        },
        {
          emoji: '🏥',
          pista: { es: 'Tu abuelo ya está bien.', en: 'Your grandfather is fine now.' },
          di: { es: 'Ay, me alegro mucho.', en: 'Oh, I’m so glad.' },
        },
        {
          emoji: '💼',
          pista: { es: 'Tu amigo encontró trabajo.', en: 'Your friend found a job.' },
          di: { es: '¡Qué bien! Me alegro mucho.', en: 'Great! I’m really happy for you.' },
        },
        {
          emoji: '🏠',
          pista: { es: 'Tu prima tiene casa nueva.', en: 'Your cousin has a new home.' },
          di: { es: 'Me alegro mucho por ti.', en: 'I’m really happy for you.' },
        },
      ],
      pregunta: {
        es: '¡Por fin aprobé el examen de conducir!',
        en: 'I finally passed my driving test!',
        modelo: { es: '¡Qué bien! Me alegro mucho.', en: 'Great! I’m really happy for you.' },
      },
    },
    {
      es: 'Ya veo.',
      en: 'I see.',
      uso: {
        es: 'Muestras que entiendes y escuchas. Es corto y deja hablar al otro.',
        en: 'You show that you understand and are listening. It is short and lets the other person talk.',
      },
      ejemplos: [
        { es: '—No vine porque estaba enfermo. —Ya veo.', en: '—I did not come because I was ill. —I see.' },
        { es: 'Ya veo… ¿y ahora qué vas a hacer?', en: 'I see… and what are you going to do now?' },
      ],
      practica: [
        {
          emoji: '🤔',
          pista: { es: 'Tu amigo te explica un problema.', en: 'Your friend explains a problem.' },
          di: { es: 'Ya veo.', en: 'I see.' },
        },
        {
          emoji: '🕐',
          pista: { es: 'Te explican por qué llegan tarde.', en: 'They explain why they’re late.' },
          di: { es: 'Ah, ya veo.', en: 'Ah, I see.' },
        },
        { emoji: '📊', pista: { es: 'Tu jefa explica un plan.', en: 'Your boss explains a plan.' }, di: { es: 'Vale, ya veo.', en: 'OK, I see.' } },
        {
          emoji: '🍝',
          pista: { es: 'Te explican una receta fácil.', en: 'They explain an easy recipe.' },
          di: { es: 'Ya veo, es fácil.', en: 'I see, it’s easy.' },
        },
      ],
      pregunta: {
        es: 'Llego tarde porque el metro no funciona.',
        en: 'I’m late because the metro isn’t working.',
        modelo: { es: 'Ah, ya veo. No pasa nada.', en: 'Ah, I see. No worries.' },
      },
    },
    {
      es: 'Por cierto, ___',
      en: 'By the way, …',
      uso: {
        es: 'Para cambiar de tema sin cortar la charla. Después viene una pregunta o una noticia.',
        en: 'To change the subject without cutting the chat. A question or a piece of news comes after it.',
      },
      ejemplos: [
        { es: 'Por cierto, ¿cómo está tu hermana?', en: 'By the way, how is your sister?' },
        { es: 'Por cierto, mañana hay fiesta en casa de Ana.', en: 'By the way, there is a party at Ana’s tomorrow.' },
      ],
      huecos: [
        { es: '¿cómo está tu familia?', en: 'By the way, how is your family?' },
        { es: '¿sigues en el mismo trabajo?', en: 'By the way, are you still in the same job?' },
        { es: '¿viste el partido?', en: 'By the way, did you watch the game?' },
        { es: 'te llamé ayer.', en: 'By the way, I called you yesterday.' },
      ],
      practica: [
        {
          emoji: '👨‍👩‍👧',
          pista: { es: 'Quieres preguntar por la familia.', en: 'You want to ask about the family.' },
          di: { es: 'Por cierto, ¿cómo está tu familia?', en: 'By the way, how is your family?' },
        },
        {
          emoji: '💼',
          pista: { es: 'Quieres preguntar por el trabajo.', en: 'You want to ask about work.' },
          di: { es: 'Por cierto, ¿sigues en el mismo trabajo?', en: 'By the way, are you still in the same job?' },
        },
        {
          emoji: '⚽',
          pista: { es: 'Quieres hablar del partido.', en: 'You want to talk about the match.' },
          di: { es: 'Por cierto, ¿viste el partido?', en: 'By the way, did you see the match?' },
        },
        {
          emoji: '🎂',
          pista: { es: 'Recuerdas un cumpleaños.', en: 'You remember a birthday.' },
          di: { es: 'Por cierto, ¡feliz cumpleaños!', en: 'By the way, happy birthday!' },
        },
      ],
      pregunta: {
        es: 'Y bueno, eso es todo de mi viaje.',
        en: 'And well, that’s all about my trip.',
        modelo: { es: '¡Qué bien! Por cierto, ¿cómo está tu madre?', en: 'Great! By the way, how is your mum?' },
      },
    },
    {
      es: 'No pasa nada.',
      en: 'No worries. / It’s fine.',
      uso: {
        es: 'Cuando alguien se disculpa, o para quitarle importancia a un problema pequeño.',
        en: 'When someone apologises, or to play down a small problem.',
      },
      ejemplos: [
        { es: '—Perdona, llego tarde. —No pasa nada.', en: '—Sorry, I am late. —No worries.' },
        { es: 'No pasa nada, otro día vamos.', en: 'It is fine, we will go another day.' },
      ],
      ojo: {
        mal: 'No problema',
        por: {
          es: '«No problema» no existe en español. Di «No pasa nada» o «Sin problema».',
          en: '«No problema» does not exist in Spanish. Say «No pasa nada» or «Sin problema».',
        },
      },
      practica: [
        {
          emoji: '⏱️',
          pista: { es: 'Tu amigo llega diez minutos tarde.', en: 'Your friend arrives ten minutes late.' },
          di: { es: 'No pasa nada.', en: 'No worries.' },
        },
        {
          emoji: '🍷',
          pista: { es: 'Una persona tira tu bebida.', en: 'Someone spills your drink.' },
          di: { es: 'Tranquilo, no pasa nada.', en: 'Relax, it’s fine.' },
        },
        {
          emoji: '📅',
          pista: { es: 'Tu amiga no puede venir hoy.', en: 'Your friend can’t come today.' },
          di: { es: 'No pasa nada, otro día.', en: 'No worries, another day.' },
        },
        {
          emoji: '🙏',
          pista: { es: 'Alguien te dice «perdón».', en: 'Someone says «sorry» to you.' },
          di: { es: 'No, no pasa nada.', en: 'No, it’s fine.' },
        },
      ],
      pregunta: {
        es: 'Perdón, olvidé tu libro en casa.',
        en: 'Sorry, I forgot your book at home.',
        modelo: { es: 'No pasa nada, otro día.', en: 'No worries, another day.' },
      },
    },
    {
      es: 'Bueno, te dejo.',
      en: 'Well, I’ll let you go.',
      uso: {
        es: 'La forma amable de terminar una charla. Después viene «Nos vemos» o «Hablamos».',
        en: 'The polite way to end a chat. «Nos vemos» or «Hablamos» comes after it.',
      },
      ejemplos: [
        { es: 'Bueno, te dejo, que tengo prisa. ¡Nos vemos!', en: 'Well, I will let you go, I am in a hurry. See you!' },
        { es: 'Bueno, te dejo. ¡Hablamos!', en: 'Well, I will let you go. Talk soon!' },
      ],
      practica: [
        {
          emoji: '📞',
          pista: { es: 'Terminas una llamada.', en: 'You end a phone call.' },
          di: { es: 'Bueno, te dejo. ¡Un beso!', en: 'Well, I’ll let you go. Love!' },
        },
        {
          emoji: '⏰',
          pista: { es: 'Tienes prisa.', en: 'You are in a hurry.' },
          di: { es: 'Bueno, te dejo, que tengo prisa.', en: 'Well, I’ll let you go, I’m in a hurry.' },
        },
        {
          emoji: '🚌',
          pista: { es: 'Llega tu autobús.', en: 'Your bus arrives.' },
          di: { es: 'Bueno, te dejo. ¡Ahí viene mi bus!', en: 'Well, I’ll let you go. Here comes my bus!' },
        },
        {
          emoji: '👋',
          pista: { es: 'Terminas un café con un amigo.', en: 'You finish a coffee with a friend.' },
          di: { es: 'Bueno, te dejo. ¡Nos vemos!', en: 'Well, I’ll let you go. See you!' },
        },
      ],
      pregunta: {
        es: '…y eso, ¡qué semana tan loca!',
        en: '…so yeah, what a crazy week!',
        modelo: { es: '¡Qué fuerte! Bueno, te dejo. ¡Hablamos!', en: 'Wow! Well, I’ll let you go. Talk soon!' },
      },
    },
  ],
  arma: [
    { es: '¡Cuánto tiempo! | ¿Qué tal todo?', en: 'Long time no see! How is everything?' },
    { es: 'Todo bien, | ¿y tú?', en: 'All good, and you?' },
    { es: '¡No me digas! | ¿En serio?', en: 'No way! Really?' },
    { es: '¡Qué bien! | Me alegro | mucho.', en: 'How great! I am really happy for you.' },
    { es: 'Por cierto, | ¿qué me cuentas | de tu viaje?', en: 'By the way, what can you tell me about your trip?' },
    { es: 'Bueno, | te dejo. | ¡Nos vemos!', en: 'Well, I will let you go. See you!' },
  ],
  completa: [
    {
      situacion: { es: 'Ves a una amiga que no ves desde hace un año.', en: 'You see a friend you have not seen for a year.' },
      opciones: ['¡Cuánto tiempo!', 'Ya veo.', 'Bueno, te dejo.'],
      ok: 0,
    },
    {
      situacion: { es: 'Te preguntan: «¿Qué tal todo?»', en: 'Someone asks you: «How is everything?»' },
      opciones: ['¡No me digas!', 'Todo bien, ¿y tú?', 'No pasa nada.'],
      ok: 1,
    },
    {
      situacion: { es: 'Tu amigo dice: «¡Tengo un trabajo nuevo!»', en: 'Your friend says: «I have a new job!»' },
      opciones: ['¡Qué pena!', 'No pasa nada.', '¡Qué bien! Me alegro mucho.'],
      ok: 2,
    },
    {
      situacion: { es: 'Una persona llega tarde y te dice: «Perdona».', en: 'Someone arrives late and says: «Sorry».' },
      opciones: ['No pasa nada.', '¡Cuánto tiempo!', '¿Qué me cuentas?'],
      ok: 0,
    },
    {
      situacion: { es: 'Te cuentan algo increíble y no lo puedes creer.', en: 'You are told something incredible and you cannot believe it.' },
      opciones: ['Bueno, te dejo.', '¿En serio?', 'Todo bien, ¿y tú?'],
      ok: 1,
    },
    {
      situacion: { es: 'Quieres cambiar de tema y preguntar por su hermano.', en: 'You want to change the subject and ask about their brother.' },
      opciones: ['Por cierto, ¿cómo está tu hermano?', 'Ya veo, tu hermano.', '¡Qué hermano!'],
      ok: 0,
    },
    {
      situacion: { es: 'Tu amiga dice: «Me cancelaron el vuelo».', en: 'Your friend says: «My flight was cancelled».' },
      opciones: ['¡Qué suerte!', '¡Qué pena!', '¡Qué rico!'],
      ok: 1,
    },
    {
      situacion: { es: 'Tienes que irte y quieres terminar la charla con amabilidad.', en: 'You have to leave and want to end the chat politely.' },
      opciones: ['¿Qué me cuentas?', '¡No me digas!', 'Bueno, te dejo. ¡Nos vemos!'],
      ok: 2,
    },
  ],
  tareas: [
    {
      icon: '☕',
      titulo: { es: 'El café sorpresa', en: 'The surprise coffee' },
      escena: {
        es: 'Te encuentras con el profe en un café después de meses. Saluda, pregunta por su vida y reacciona a cada noticia.',
        en: 'You run into the teacher in a café after months. Say hello, ask about their life and react to every piece of news.',
      },
      usa: ['¡Cuánto tiempo!', '¿Qué me cuentas?', '¡No me digas!', 'Me alegro mucho.'],
    },
    {
      icon: '📰',
      titulo: { es: 'Noticias locas', en: 'Crazy news' },
      escena: {
        es: 'El profe te cuenta cinco noticias (buenas, malas y raras). Reacciona a cada una con un chunk distinto, sin repetir.',
        en: 'The teacher tells you five pieces of news (good, bad and strange). React to each one with a different chunk, without repeating.',
      },
      usa: ['¿En serio?', '¡Qué ___!', 'Ya veo.', 'No pasa nada.'],
    },
    {
      icon: '🚪',
      titulo: { es: 'Me tengo que ir', en: 'I have to go' },
      escena: {
        es: 'Están charlando y tienes prisa. Cambia de tema una vez y después cierra la charla con amabilidad.',
        en: 'You are chatting and you are in a hurry. Change the subject once and then close the chat politely.',
      },
      usa: ['Por cierto, ___', 'Bueno, te dejo.', 'Todo bien, ¿y tú?'],
    },
  ],
  preguntas: [
    {
      es: '¿Qué dices cuando ves a un amigo después de mucho tiempo?',
      en: 'What do you say when you see a friend after a long time?',
      chunk: '¡Cuánto tiempo!',
      modelo: { es: '¡Cuánto tiempo! ¿Qué tal todo?', en: 'Long time no see! How is everything?' },
    },
    {
      es: '¿Qué tal tu semana?',
      en: 'How is your week going?',
      chunk: 'Todo bien, ¿y tú?',
      modelo: { es: 'Todo bien, con mucho trabajo. ¿Y tú?', en: 'All good, lots of work. And you?' },
    },
    {
      es: 'Tu amigo dice: «Tengo un perro nuevo». ¿Qué le dices?',
      en: 'Your friend says: «I have a new dog». What do you say?',
      chunk: '¿En serio?',
      modelo: { es: '¿En serio? ¡Qué bien!', en: 'Really? How great!' },
    },
    {
      es: 'Tu amiga dice: «Perdí el móvil». ¿Qué le dices?',
      en: 'Your friend says: «I lost my phone». What do you say?',
      chunk: '¡Qué ___!',
      modelo: { es: '¡Qué pena! ¿Dónde?', en: 'What a shame! Where?' },
    },
    {
      es: 'Cuenta algo sorprendente de tu vida. Tu compañero responde con un chunk.',
      en: 'Tell something surprising about your life. Your partner answers with a chunk.',
      chunk: '¡No me digas!',
      modelo: { es: '—Corrí una maratón. —¡No me digas!', en: '—I ran a marathon. —No way!' },
    },
    {
      es: '¿Cuál fue tu última buena noticia?',
      en: 'What was your last piece of good news?',
      chunk: 'Me alegro mucho.',
      modelo: { es: '—Tengo un trabajo nuevo. —¡Me alegro mucho!', en: '—I have a new job. —I’m really happy for you!' },
    },
    {
      es: 'Una persona llega tarde y dice «perdón». ¿Qué respondes?',
      en: 'Someone arrives late and says «sorry». What do you answer?',
      chunk: 'No pasa nada.',
      modelo: { es: 'No pasa nada, tranquilo.', en: 'No worries, relax.' },
    },
    {
      es: 'Tu amigo explica por qué no vino. ¿Qué dices mientras escuchas?',
      en: 'Your friend explains why they didn’t come. What do you say while you listen?',
      chunk: 'Ya veo.',
      modelo: { es: 'Ah, ya veo.', en: 'Ah, I see.' },
    },
    {
      es: '¿Cómo cambias de tema en una charla?',
      en: 'How do you change the subject in a chat?',
      chunk: 'Por cierto, ___',
      modelo: { es: 'Por cierto, ¿viste la película nueva?', en: 'By the way, did you see the new film?' },
    },
    {
      es: '¿Cómo terminas una llamada con un amigo?',
      en: 'How do you end a call with a friend?',
      chunk: 'Bueno, te dejo.',
      modelo: { es: 'Bueno, te dejo. ¡Un beso!', en: 'Well, I’ll let you go. Love!' },
    },
  ],
  bloques: [
    {
      despues: 3,
      titulo: { es: 'En la calle', en: 'In the street' },
      escena: {
        es: 'Laura y Diego se encuentran. Lee en parejas y toca cada frase para ver el chunk.',
        en: 'Laura and Diego bump into each other. Read in pairs and tap each line to see the chunk.',
      },
      voces: { Laura: 'f', Diego: 'm' },
      lineas: [
        { quien: 'Laura', es: '¡Diego! [[¡Cuánto tiempo!]]', en: 'Diego! Long time no see!' },
        { quien: 'Diego', es: '¡Laura! [[¿Qué tal todo?]]', en: 'Laura! How is everything?' },
        { quien: 'Laura', es: '[[Todo bien, ¿y tú?]]', en: 'All good, and you?' },
        { quien: 'Diego', es: 'Muy bien. Bueno, [[¿qué me cuentas?]]', en: 'Very good. So, what’s new?' },
        { quien: 'Laura', es: 'Pues… ¡tengo trabajo nuevo!', en: 'Well… I have a new job!' },
      ],
    },
    {
      despues: 7,
      titulo: { es: 'Una noticia', en: 'Some news' },
      escena: { es: 'Laura cuenta una noticia. Lee en parejas y toca cada frase.', en: 'Laura shares some news. Read in pairs and tap each line.' },
      voces: { Laura: 'f', Diego: 'm' },
      lineas: [
        { quien: 'Diego', es: 'Y aparte del trabajo, ¿qué tal?', en: 'And apart from work, how are things?' },
        { quien: 'Laura', es: 'Me caso en marzo.', en: 'I’m getting married in March.' },
        { quien: 'Diego', es: '[[¡No me digas!]] [[¿En serio?]]', en: 'No way! Seriously?' },
        { quien: 'Laura', es: 'Sí, ¡en la playa!', en: 'Yes, on the beach!' },
        { quien: 'Diego', es: '[[¡Qué]] bonito! [[Me alegro mucho.]]', en: 'How lovely! I’m really happy for you.' },
      ],
    },
    {
      despues: 11,
      titulo: { es: 'La despedida', en: 'Saying goodbye' },
      escena: {
        es: 'Laura y Diego terminan la charla. Lee en parejas y toca cada frase.',
        en: 'Laura and Diego wrap up the chat. Read in pairs and tap each line.',
      },
      voces: { Laura: 'f', Diego: 'm' },
      lineas: [
        { quien: 'Laura', es: 'Perdón, no fui a tu cumpleaños.', en: 'Sorry, I didn’t go to your birthday.' },
        { quien: 'Diego', es: '[[No pasa nada.]] Tenías mucho trabajo.', en: 'No worries. You had a lot of work.' },
        { quien: 'Laura', es: 'Sí, fue una semana horrible.', en: 'Yes, it was a horrible week.' },
        { quien: 'Diego', es: '[[Ya veo.]] [[Por cierto,]] ¿cómo está tu madre?', en: 'I see. By the way, how is your mum?' },
        { quien: 'Laura', es: 'Muy bien, gracias. [[Bueno, te dejo.]] ¡Un beso!', en: 'Very well, thanks. Well, I’ll let you go. Love!' },
      ],
    },
  ],
  siguiente: {
    es: 'Próxima clase: «Chunks 2 · Para hablar de ti», frases-plantilla para contar tu vida.',
    en: 'Next class: «Chunks 2 · Talking about yourself», sentence frames to tell your story.',
  },
};
