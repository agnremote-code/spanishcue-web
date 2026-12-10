// «Learn with Chunks» 1 · Para charlar (ID 298, A1–A2): the fixed social phrases
// (Lewis's «institutionalised utterances») that open, keep alive and close a chat.
export const CONTENT = {
  serie: { es: 'Learn with Chunks', en: 'Learn with Chunks' },
  numero: 1,
  titulo: { es: 'Para charlar', en: 'Small talk' },
  lema: { es: '12 bloques para empezar, seguir y cerrar una charla como alguien de aquí.', en: '12 blocks to start, keep going and close a chat like a local.' },
  nivel: 'A1–A2',
  duracion: '45–60 min',
  idea: { es: 'Nadie arma «¿Qué tal todo?» palabra por palabra: sale entero. Hoy aprendes doce bloques así, y la charla deja de trabarse.', en: 'Nobody builds «¿Qué tal todo?» word by word: it comes out whole. Today you learn twelve blocks like that, and the chat stops getting stuck.' },
  dialogo: {
    titulo: { es: 'Dos amigos se encuentran en la calle', en: 'Two friends run into each other in the street' },
    escena: { es: 'Lucía y Andrés no se ven desde hace meses. Escucha primero sin leer. Después, otra vez, con los chunks marcados.', en: 'Lucía and Andrés have not seen each other for months. Listen first without reading. Then again, with the chunks marked.' },
    voces: { Lucía: 'f', Andrés: 'm' },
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
      es: '¿Qué tal todo?', en: 'How is everything?',
      uso: { es: 'Para saludar a alguien que conoces. Es más natural que «¿Cómo estás?» entre amigos.', en: 'To greet someone you know. Between friends it sounds more natural than «¿Cómo estás?».' },
      ejemplos: [
        { es: 'Hola, Marta, ¿qué tal todo?', en: 'Hi, Marta, how is everything?' },
        { es: '¿Qué tal todo por casa?', en: 'How is everything at home?' },
      ],
    },
    {
      es: 'Todo bien, ¿y tú?', en: 'All good, and you?',
      uso: { es: 'La respuesta rápida que devuelve la pregunta. Así la charla sigue.', en: 'The quick answer that bounces the question back. That way the chat goes on.' },
      ejemplos: [
        { es: '—¿Qué tal? —Todo bien, ¿y tú?', en: '—How is it going? —All good, and you?' },
        { es: 'Todo bien, ¿y tú? ¿Qué tal el trabajo?', en: 'All good, and you? How is work?' },
      ],
    },
    {
      es: '¡Cuánto tiempo!', en: 'Long time no see!',
      uso: { es: 'Cuando ves a alguien después de mucho tiempo. Se dice con alegría, casi gritando.', en: 'When you see someone after a long time. You say it happily, almost shouting.' },
      ejemplos: [
        { es: '¡Carlos! ¡Cuánto tiempo!', en: 'Carlos! Long time no see!' },
        { es: '¡Cuánto tiempo sin verte!', en: 'It has been ages since I saw you!' },
      ],
      ojo: { mal: 'Largo tiempo no ver', por: { es: 'Es una traducción palabra por palabra del inglés. En español el bloque es otro: «¡Cuánto tiempo!».', en: 'It is a word-for-word translation from English. In Spanish the block is a different one: «¡Cuánto tiempo!».' } },
    },
    {
      es: '¿Qué me cuentas?', en: 'What is new? / Tell me everything',
      uso: { es: 'Invita al otro a hablar de su vida. Es una pregunta abierta: espera una historia.', en: 'It invites the other person to talk about their life. It is an open question: it expects a story.' },
      ejemplos: [
        { es: 'Bueno, ¿qué me cuentas?', en: 'So, what is new?' },
        { es: '¿Qué me cuentas de tu viaje?', en: 'What can you tell me about your trip?' },
      ],
    },
    {
      es: '¡No me digas!', en: 'No way! / You don’t say!',
      uso: { es: 'Reaccionas a una noticia que te sorprende. Ojo: no es una orden, nadie te pide callar.', en: 'You react to news that surprises you. Careful: it is not an order, nobody is asking you to be quiet.' },
      ejemplos: [
        { es: '—Me voy a vivir a Chile. —¡No me digas!', en: '—I am moving to Chile. —No way!' },
        { es: '¡No me digas! ¿Y cuándo?', en: 'You don’t say! And when?' },
      ],
    },
    {
      es: '¿En serio?', en: 'Really? / Seriously?',
      uso: { es: 'Para mostrar sorpresa o pedir que confirme. Sube la voz al final.', en: 'To show surprise or ask for confirmation. Your voice goes up at the end.' },
      ejemplos: [
        { es: '¿En serio? ¡No lo sabía!', en: 'Really? I did not know!' },
        { es: '—Gané la lotería. —¿En serio?', en: '—I won the lottery. —Seriously?' },
      ],
      ojo: { mal: '¿Realmente?', por: { es: '«¿Realmente?» suena a libro. Para reaccionar, la gente dice «¿En serio?» o «¿De verdad?».', en: '«¿Realmente?» sounds bookish. To react, people say «¿En serio?» or «¿De verdad?».' } },
    },
    {
      es: '¡Qué ___!', en: 'How …! / What a …!',
      uso: { es: 'La reacción más útil del español: «qué» más una palabra. Cambia la palabra y reaccionas a todo.', en: 'The most useful reaction in Spanish: «qué» plus one word. Change the word and you can react to anything.' },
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
    },
    {
      es: 'Me alegro mucho.', en: 'I’m really happy for you.',
      uso: { es: 'Cuando alguien te cuenta algo bueno. Con «por ti» suena todavía más cálido.', en: 'When someone tells you good news. With «por ti» it sounds even warmer.' },
      ejemplos: [
        { es: '¿Tienes trabajo nuevo? Me alegro mucho.', en: 'You have a new job? I am really happy for you.' },
        { es: 'Me alegro mucho por ti.', en: 'I am really happy for you.' },
      ],
    },
    {
      es: 'Ya veo.', en: 'I see.',
      uso: { es: 'Muestras que entiendes y escuchas. Es corto y deja hablar al otro.', en: 'You show that you understand and are listening. It is short and lets the other person talk.' },
      ejemplos: [
        { es: '—No vine porque estaba enfermo. —Ya veo.', en: '—I did not come because I was ill. —I see.' },
        { es: 'Ya veo… ¿y ahora qué vas a hacer?', en: 'I see… and what are you going to do now?' },
      ],
    },
    {
      es: 'Por cierto, ___', en: 'By the way, …',
      uso: { es: 'Para cambiar de tema sin cortar la charla. Después viene una pregunta o una noticia.', en: 'To change the subject without cutting the chat. A question or a piece of news comes after it.' },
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
    },
    {
      es: 'No pasa nada.', en: 'No worries. / It’s fine.',
      uso: { es: 'Cuando alguien se disculpa, o para quitarle importancia a un problema pequeño.', en: 'When someone apologises, or to play down a small problem.' },
      ejemplos: [
        { es: '—Perdona, llego tarde. —No pasa nada.', en: '—Sorry, I am late. —No worries.' },
        { es: 'No pasa nada, otro día vamos.', en: 'It is fine, we will go another day.' },
      ],
      ojo: { mal: 'No problema', por: { es: '«No problema» no existe en español. Di «No pasa nada» o «Sin problema».', en: '«No problema» does not exist in Spanish. Say «No pasa nada» or «Sin problema».' } },
    },
    {
      es: 'Bueno, te dejo.', en: 'Well, I’ll let you go.',
      uso: { es: 'La forma amable de terminar una charla. Después viene «Nos vemos» o «Hablamos».', en: 'The polite way to end a chat. «Nos vemos» or «Hablamos» comes after it.' },
      ejemplos: [
        { es: 'Bueno, te dejo, que tengo prisa. ¡Nos vemos!', en: 'Well, I will let you go, I am in a hurry. See you!' },
        { es: 'Bueno, te dejo. ¡Hablamos!', en: 'Well, I will let you go. Talk soon!' },
      ],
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
    { situacion: { es: 'Ves a una amiga que no ves desde hace un año.', en: 'You see a friend you have not seen for a year.' }, opciones: ['¡Cuánto tiempo!', 'Ya veo.', 'Bueno, te dejo.'], ok: 0 },
    { situacion: { es: 'Te preguntan: «¿Qué tal todo?»', en: 'Someone asks you: «How is everything?»' }, opciones: ['¡No me digas!', 'Todo bien, ¿y tú?', 'No pasa nada.'], ok: 1 },
    { situacion: { es: 'Tu amigo dice: «¡Tengo un trabajo nuevo!»', en: 'Your friend says: «I have a new job!»' }, opciones: ['¡Qué pena!', 'No pasa nada.', '¡Qué bien! Me alegro mucho.'], ok: 2 },
    { situacion: { es: 'Una persona llega tarde y te dice: «Perdona».', en: 'Someone arrives late and says: «Sorry».' }, opciones: ['No pasa nada.', '¡Cuánto tiempo!', '¿Qué me cuentas?'], ok: 0 },
    { situacion: { es: 'Te cuentan algo increíble y no lo puedes creer.', en: 'You are told something incredible and you cannot believe it.' }, opciones: ['Bueno, te dejo.', '¿En serio?', 'Todo bien, ¿y tú?'], ok: 1 },
    { situacion: { es: 'Quieres cambiar de tema y preguntar por su hermano.', en: 'You want to change the subject and ask about their brother.' }, opciones: ['Por cierto, ¿cómo está tu hermano?', 'Ya veo, tu hermano.', '¡Qué hermano!'], ok: 0 },
    { situacion: { es: 'Tu amiga dice: «Me cancelaron el vuelo».', en: 'Your friend says: «My flight was cancelled».' }, opciones: ['¡Qué suerte!', '¡Qué pena!', '¡Qué rico!'], ok: 1 },
    { situacion: { es: 'Tienes que irte y quieres terminar la charla con amabilidad.', en: 'You have to leave and want to end the chat politely.' }, opciones: ['¿Qué me cuentas?', '¡No me digas!', 'Bueno, te dejo. ¡Nos vemos!'], ok: 2 },
  ],
  tareas: [
    { icon: '☕', titulo: { es: 'El café sorpresa', en: 'The surprise coffee' }, escena: { es: 'Te encuentras con el profe en un café después de meses. Saluda, pregunta por su vida y reacciona a cada noticia.', en: 'You run into the teacher in a café after months. Say hello, ask about their life and react to every piece of news.' }, usa: ['¡Cuánto tiempo!', '¿Qué me cuentas?', '¡No me digas!', 'Me alegro mucho.'] },
    { icon: '📰', titulo: { es: 'Noticias locas', en: 'Crazy news' }, escena: { es: 'El profe te cuenta cinco noticias (buenas, malas y raras). Reacciona a cada una con un chunk distinto, sin repetir.', en: 'The teacher tells you five pieces of news (good, bad and strange). React to each one with a different chunk, without repeating.' }, usa: ['¿En serio?', '¡Qué ___!', 'Ya veo.', 'No pasa nada.'] },
    { icon: '🚪', titulo: { es: 'Me tengo que ir', en: 'I have to go' }, escena: { es: 'Están charlando y tienes prisa. Cambia de tema una vez y después cierra la charla con amabilidad.', en: 'You are chatting and you are in a hurry. Change the subject once and then close the chat politely.' }, usa: ['Por cierto, ___', 'Bueno, te dejo.', 'Todo bien, ¿y tú?'] },
  ],
  // Ale 2026-12-03 rule: deep, open, varied questions that go beyond the theme.
  preguntas: [
    { es: '¿Con quién te gustaría tomar un café hoy, aunque hace años que no lo ves?', en: 'Who would you like to have a coffee with today, even if you have not seen them for years?', chunk: '¡Cuánto tiempo!' },
    { es: '¿Qué noticia de tu vida le contarías primero a un amigo que no ves desde hace un año?', en: 'What news from your life would you tell first to a friend you have not seen for a year?', chunk: '¿Qué me cuentas?' },
    { es: '¿Qué cosa pequeña te pone de buen humor un lunes por la mañana?', en: 'What small thing puts you in a good mood on a Monday morning?', chunk: '¡Qué ___!' },
    { es: '¿Qué te parece más difícil: empezar una conversación con un desconocido o terminarla?', en: 'What seems harder to you: starting a conversation with a stranger or ending it?', chunk: 'Bueno, te dejo.' },
    { es: '¿Cuál fue la última noticia que te sorprendió de verdad?', en: 'What was the last piece of news that really surprised you?', chunk: '¡No me digas!' },
    { es: 'Si mañana no tuvieras que trabajar ni estudiar, ¿qué harías?', en: 'If tomorrow you did not have to work or study, what would you do?', chunk: '¿En serio?' },
    { es: '¿Qué haces cuando alguien llega muy tarde a una cita contigo?', en: 'What do you do when someone arrives very late to meet you?', chunk: 'No pasa nada.' },
    { es: '¿Qué comida de tu infancia te gustaría volver a probar?', en: 'What food from your childhood would you like to taste again?', chunk: 'Por cierto, ___' },
    { es: '¿Hay algún lugar de tu ciudad al que siempre llevas a las visitas? ¿Por qué ese?', en: 'Is there a place in your city you always take visitors to? Why that one?' },
    { es: '¿Qué es para ti un buen fin de semana?', en: 'What is a good weekend for you?', chunk: 'Todo bien, ¿y tú?' },
    { es: '¿Qué conversación de esta semana te hizo pensar?', en: 'What conversation this week made you think?', chunk: 'Ya veo.' },
    { es: '¿Prefieres los mensajes de voz, los de texto o las llamadas? ¿Por qué?', en: 'Do you prefer voice messages, text messages or calls? Why?' },
    { es: '¿Qué te gustaría aprender este año que no tiene nada que ver con tu trabajo?', en: 'What would you like to learn this year that has nothing to do with your job?', chunk: 'Me alegro mucho.' },
    { es: '¿Qué consejo le darías a alguien que llega por primera vez a tu país?', en: 'What advice would you give someone arriving in your country for the first time?' },
  ],
  siguiente: { es: 'Próxima clase: «Chunks 2 · Para hablar de ti», frases-plantilla para contar tu vida.', en: 'Next class: «Chunks 2 · Talking about yourself», sentence frames to tell your story.' },
};
