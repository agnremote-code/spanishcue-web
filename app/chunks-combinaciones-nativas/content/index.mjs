// «Learn with Chunks» 3 · Combinaciones que suenan nativas (ID 300, A2–B1): verb + noun
// collocations, where translating from English picks the wrong verb.
export const CONTENT = {
  serie: { es: 'Learn with Chunks', en: 'Learn with Chunks' },
  numero: 3,
  titulo: { es: 'Combinaciones que suenan nativas', en: 'Combinations that sound native' },
  lema: { es: '12 parejas fijas de verbo + palabra. Si traduces, eliges mal el verbo.', en: '12 fixed verb + word pairs. If you translate, you pick the wrong verb.' },
  nivel: 'A2–B1',
  duracion: '45–60 min',
  idea: { es: 'En inglés «make a decision», en español «tomar una decisión». Cada palabra tiene su verbo: aprende la pareja entera y no tendrás que pensar.', en: 'In English «make a decision», in Spanish «tomar una decisión». Every word has its own verb: learn the whole pair and you will not have to think.' },
  dialogo: {
    titulo: { es: 'Un sábado que salió al revés', en: 'A Saturday that went wrong' },
    escena: { es: 'Valeria le cuenta a su compañero Julián su fin de semana. Escucha primero sin leer. Después, otra vez, con los chunks marcados.', en: 'Valeria tells her colleague Julián about her weekend. Listen first without reading. Then again, with the chunks marked.' },
    voces: { Julián: 'm', Valeria: 'f' },
    lineas: [
      { quien: 'Julián', es: '¿Y qué tal el sábado? ¿[[Lo pasaste bien]]?', en: 'So how was Saturday? Did you have a good time?' },
      { quien: 'Valeria', es: 'Al final sí, pero empezó fatal. [[Tenía prisa]] y se me fue el autobús.', en: 'In the end yes, but it started terribly. I was in a hurry and missed the bus.' },
      { quien: 'Julián', es: '¿Adónde ibas?', en: 'Where were you going?' },
      { quien: 'Valeria', es: 'Al cumpleaños de mi prima. [[Cumplía]] treinta años. Llegué tarde y tuve que [[pedir perdón]] a todos.', en: 'To my cousin’s birthday. She was turning thirty. I arrived late and had to apologise to everyone.' },
      { quien: 'Julián', es: 'Bueno, no es grave.', en: 'Well, it is not serious.' },
      { quien: 'Valeria', es: 'Espera. Después, en el restaurante, [[hicimos cola]] una hora.', en: 'Wait. Then, at the restaurant, we stood in line for an hour.' },
      { quien: 'Julián', es: '¡Una hora!', en: 'An hour!' },
      { quien: 'Valeria', es: 'Y al pagar [[me di cuenta de]] que no tenía la cartera. Mi prima me [[echó una mano]].', en: 'And when paying I realised I did not have my wallet. My cousin gave me a hand.' },
      { quien: 'Julián', es: 'Ja, ja. ¿Y después?', en: 'Ha ha. And then?' },
      { quien: 'Valeria', es: 'Después [[dimos un paseo]] por el río y ahí [[tomé una decisión]]: ¡este año aprendo a organizarme!', en: 'Then we took a walk along the river and there I made a decision: this year I learn to get organised!' },
      { quien: 'Julián', es: '[[Tienes razón]]. Pero [[presta atención]] al autobús, ¿eh?', en: 'You are right. But pay attention to the bus, OK?' },
      { quien: 'Valeria', es: 'Ja, ja. Y tú, ¿me quieres [[hacer una pregunta]]? Ya sé cuál…', en: 'Ha ha. And you, do you want to ask me a question? I know which one…' },
    ],
  },
  chunks: [
    {
      es: 'tomar una decisión', en: 'to make a decision',
      uso: { es: 'Con «decisión» el verbo es «tomar», no «hacer».', en: 'With «decisión» the verb is «tomar», not «hacer».' },
      ejemplos: [
        { es: 'Tengo que tomar una decisión hoy.', en: 'I have to make a decision today.' },
        { es: 'Tomé la decisión de mudarme.', en: 'I made the decision to move.' },
      ],
      ojo: { mal: 'hacer una decisión', por: { es: 'Es el inglés «make» traducido. En español las decisiones se toman.', en: 'It is English «make» translated. In Spanish decisions are «taken».' } },
    },
    {
      es: 'hacer una pregunta', en: 'to ask a question',
      uso: { es: 'Las preguntas se hacen. «Preguntar» va solo, sin «una pregunta».', en: 'Questions are «made». «Preguntar» goes alone, without «una pregunta».' },
      ejemplos: [
        { es: '¿Te puedo hacer una pregunta?', en: 'Can I ask you a question?' },
        { es: 'Los alumnos hacen muchas preguntas.', en: 'The students ask a lot of questions.' },
      ],
      ojo: { mal: 'preguntar una pregunta', por: { es: 'Repite la idea dos veces. Di «hacer una pregunta» o solo «preguntar».', en: 'It says the same thing twice. Say «hacer una pregunta» or just «preguntar».' } },
    },
    {
      es: 'tener razón', en: 'to be right',
      uso: { es: 'En español la razón se tiene, no se «está».', en: 'In Spanish you «have» reason, you do not «are» it.' },
      ejemplos: [
        { es: 'Tienes razón, perdona.', en: 'You are right, sorry.' },
        { es: 'Al final, mi madre tenía razón.', en: 'In the end, my mother was right.' },
      ],
      ojo: { mal: 'estar correcto', por: { es: 'Para personas se dice «tener razón». «Correcto» es para respuestas: «la respuesta es correcta».', en: 'For people say «tener razón». «Correcto» is for answers: «la respuesta es correcta».' } },
    },
    {
      es: 'tener prisa', en: 'to be in a hurry',
      uso: { es: 'Otro «tener» donde el inglés usa «to be».', en: 'Another «tener» where English uses «to be».' },
      ejemplos: [
        { es: 'Perdona, tengo prisa.', en: 'Sorry, I am in a hurry.' },
        { es: 'No tengas prisa, hay tiempo.', en: 'Do not rush, there is time.' },
      ],
      ojo: { mal: 'estar en prisa', por: { es: 'Es «to be in a hurry» palabra por palabra. Se dice «tengo prisa» (en América también «estoy apurado»).', en: 'It is «to be in a hurry» word by word. Say «tengo prisa» (in Latin America also «estoy apurado»).' } },
    },
    {
      es: 'echar una mano', en: 'to give / lend a hand',
      uso: { es: 'Ayudar, en la charla de todos los días. Muy común con «me»: «¿me echas una mano?».', en: 'To help, in everyday talk. Very common with «me»: «¿me echas una mano?».' },
      ejemplos: [
        { es: '¿Me echas una mano con la mudanza?', en: 'Can you give me a hand with the move?' },
        { es: 'Mi vecino siempre me echa una mano.', en: 'My neighbour always gives me a hand.' },
      ],
    },
    {
      es: 'darse cuenta de ___', en: 'to realise …',
      uso: { es: 'Para cuando de repente entiendes algo. Después va «de» + algo o «de que» + frase.', en: 'For when you suddenly understand something. «de» + something or «de que» + sentence comes after it.' },
      ejemplos: [
        { es: 'Me di cuenta de que no tenía las llaves.', en: 'I realised I did not have my keys.' },
        { es: '¿Te diste cuenta del error?', en: 'Did you notice the mistake?' },
      ],
      ojo: { mal: 'realizar que', por: { es: '«Realizar» es hacer o llevar a cabo («realizar un proyecto»). Para «to realise»: «darse cuenta».', en: '«Realizar» means to carry out («realizar un proyecto»). For «to realise»: «darse cuenta».' } },
      huecos: [
        { es: 'que era tarde', en: 'I realised it was late.' },
        { es: 'mi error', en: 'I realised my mistake.' },
        { es: 'que nadie escuchaba', en: 'I realised nobody was listening.' },
      ],
    },
    {
      es: 'pasarlo bien', en: 'to have a good time',
      uso: { es: 'Para decir que te divertiste. También «pasarlo mal».', en: 'To say you enjoyed yourself. Also «pasarlo mal» for a bad time.' },
      ejemplos: [
        { es: '¡Lo pasamos genial en la fiesta!', en: 'We had a great time at the party!' },
        { es: '¡Que lo pases bien!', en: 'Have a good time!' },
      ],
      ojo: { mal: 'tener un buen tiempo', por: { es: '«Buen tiempo» en español es el clima: «hace buen tiempo». Para divertirte: «pasarlo bien».', en: '«Buen tiempo» in Spanish is the weather: «hace buen tiempo». For enjoying yourself: «pasarlo bien».' } },
    },
    {
      es: 'dar un paseo', en: 'to go for a walk',
      uso: { es: 'Los paseos se dan. Es caminar sin prisa, por placer.', en: 'Walks are «given». It means walking slowly, for pleasure.' },
      ejemplos: [
        { es: '¿Damos un paseo por el parque?', en: 'Shall we go for a walk in the park?' },
        { es: 'Después de cenar suelo dar un paseo.', en: 'After dinner I usually go for a walk.' },
      ],
      ojo: { mal: 'tomar un paseo', por: { es: 'Es el inglés «take a walk». En español: «dar un paseo».', en: 'It is English «take a walk». In Spanish: «dar un paseo».' } },
    },
    {
      es: 'hacer cola', en: 'to queue / stand in line',
      uso: { es: 'Esperar tu turno detrás de otras personas. En América también se dice «hacer fila».', en: 'To wait your turn behind other people. In Latin America people also say «hacer fila».' },
      ejemplos: [
        { es: 'Hicimos cola media hora para entrar.', en: 'We queued for half an hour to get in.' },
        { es: 'Hay que hacer fila en el banco.', en: 'You have to stand in line at the bank.' },
      ],
    },
    {
      es: 'pedir perdón', en: 'to apologise / say sorry',
      uso: { es: 'Para disculparte en serio. También «pedir disculpas».', en: 'To apologise seriously. Also «pedir disculpas».' },
      ejemplos: [
        { es: 'Te pido perdón por lo de ayer.', en: 'I apologise for yesterday.' },
        { es: 'Tienes que pedirle perdón.', en: 'You have to say sorry to her.' },
      ],
      ojo: { mal: 'apologizar', por: { es: 'Esa palabra no existe en español. Di «pedir perdón» o «disculparse».', en: 'That word does not exist in Spanish. Say «pedir perdón» or «disculparse».' } },
    },
    {
      es: 'cumplir ___ años', en: 'to turn … (years old)',
      uso: { es: 'Para el cumpleaños: los años se cumplen. Pon el número en el hueco.', en: 'For birthdays: years are «fulfilled». Put the number in the gap.' },
      ejemplos: [
        { es: 'Mañana cumplo treinta años.', en: 'I turn thirty tomorrow.' },
        { es: '¿Cuántos años cumples?', en: 'How old are you turning?' },
      ],
      ojo: { mal: 'Mañana tengo mi cumpleaños de treinta', por: { es: 'Se entiende, pero suena a traducción. Lo natural: «Mañana cumplo treinta años».', en: 'It is understood, but sounds translated. The natural way: «Mañana cumplo treinta años».' } },
      huecos: [
        { es: 'veinte', en: 'to turn twenty' },
        { es: 'cuarenta', en: 'to turn forty' },
        { es: 'cien', en: 'to turn a hundred' },
      ],
    },
    {
      es: 'prestar atención', en: 'to pay attention',
      uso: { es: 'La atención se presta. Muy usado por profes y en avisos.', en: 'Attention is «lent». Very common with teachers and in announcements.' },
      ejemplos: [
        { es: 'Presta atención, es importante.', en: 'Pay attention, it is important.' },
        { es: 'No presté atención a la hora.', en: 'I did not pay attention to the time.' },
      ],
      ojo: { mal: 'pagar atención', por: { es: '«Pagar» es solo con dinero. Para la atención: «prestar atención».', en: '«Pagar» is only for money. For attention: «prestar atención».' } },
    },
  ],
  arma: [
    { es: 'Tengo que | tomar | una decisión.', en: 'I have to make a decision.' },
    { es: '¿Te puedo | hacer | una pregunta?', en: 'Can I ask you a question?' },
    { es: 'Perdona, | tengo prisa.', en: 'Sorry, I am in a hurry.' },
    { es: '¿Me echas | una mano | con esto?', en: 'Can you give me a hand with this?' },
    { es: 'Me di cuenta | de que | era tarde.', en: 'I realised it was late.' },
    { es: '¡Lo pasamos | muy bien | en la fiesta!', en: 'We had a great time at the party!' },
  ],
  completa: [
    { situacion: { es: 'Llevas semanas dudando y por fin eliges.', en: 'You have been hesitating for weeks and you finally choose.' }, opciones: ['Hice una decisión.', 'Tomé una decisión.', 'Di una decisión.'], ok: 1 },
    { situacion: { es: 'Quieres preguntar algo al profe.', en: 'You want to ask the teacher something.' }, opciones: ['¿Puedo preguntar una pregunta?', '¿Puedo tomar una pregunta?', '¿Puedo hacer una pregunta?'], ok: 2 },
    { situacion: { es: 'Tu amigo dice algo y estás de acuerdo.', en: 'Your friend says something and you agree.' }, opciones: ['Tienes razón.', 'Estás correcto.', 'Haces razón.'], ok: 0 },
    { situacion: { es: 'Fuiste a una fiesta y te divertiste mucho.', en: 'You went to a party and had a lot of fun.' }, opciones: ['Tuve un buen tiempo.', 'Lo pasé muy bien.', 'Hice un buen tiempo.'], ok: 1 },
    { situacion: { es: 'Llegas tarde a una reunión importante.', en: 'You are late for an important meeting.' }, opciones: ['Estoy en prisa.', 'Hago prisa.', 'Tengo prisa.'], ok: 2 },
    { situacion: { es: 'Ves que olvidaste el teléfono en casa.', en: 'You notice you left your phone at home.' }, opciones: ['Me di cuenta de que no tenía el teléfono.', 'Realicé que no tenía el teléfono.', 'Presté que no tenía el teléfono.'], ok: 0 },
    { situacion: { es: 'Necesitas ayuda para mover un sofá.', en: 'You need help to move a sofa.' }, opciones: ['¿Me das un paseo?', '¿Me echas una mano?', '¿Me pides perdón?'], ok: 1 },
    { situacion: { es: 'El profe pide concentración.', en: 'The teacher asks for concentration.' }, opciones: ['Paguen atención.', 'Hagan atención.', 'Presten atención.'], ok: 2 },
  ],
  tareas: [
    { icon: '🎬', titulo: { es: 'Mi peor día', en: 'My worst day' }, escena: { es: 'Cuenta un día en que todo salió mal (real o inventado). El profe pregunta y tú respondes usando las parejas.', en: 'Tell the story of a day when everything went wrong (real or invented). The teacher asks and you answer using the pairs.' }, usa: ['tener prisa', 'hacer cola', 'darse cuenta de ___', 'pedir perdón'] },
    { icon: '🤝', titulo: { es: 'El vecino nuevo', en: 'The new neighbour' }, escena: { es: 'El profe es tu vecino nuevo y necesita ayuda. Ofrece ayuda, haz preguntas y propón un plan para el fin de semana.', en: 'The teacher is your new neighbour and needs help. Offer help, ask questions and suggest a plan for the weekend.' }, usa: ['echar una mano', 'hacer una pregunta', 'dar un paseo', 'pasarlo bien'] },
    { icon: '⚖️', titulo: { es: 'La gran decisión', en: 'The big decision' }, escena: { es: 'Tienes que elegir entre dos trabajos en dos países. Explica tus dudas; el profe opina y tú respondes.', en: 'You must choose between two jobs in two countries. Explain your doubts; the teacher gives an opinion and you respond.' }, usa: ['tomar una decisión', 'tener razón', 'prestar atención', 'cumplir ___ años'] },
  ],
  // Ale 2026-12-03 rule: deep, open, varied questions that go beyond the theme.
  preguntas: [
    { es: '¿Cuál fue la decisión más difícil que tomaste en los últimos años?', en: 'What was the hardest decision you made in the last few years?', chunk: 'tomar una decisión' },
    { es: '¿Qué pregunta te gustaría hacerle a alguien famoso, vivo o muerto?', en: 'What question would you like to ask someone famous, alive or dead?', chunk: 'hacer una pregunta' },
    { es: '¿En qué discusión reciente tenías razón, pero preferiste no decirlo?', en: 'In what recent argument were you right but chose not to say it?', chunk: 'tener razón' },
    { es: '¿Vives con prisa o sabes ir despacio? ¿Qué te gustaría cambiar?', en: 'Do you live in a hurry or do you know how to slow down? What would you like to change?', chunk: 'tener prisa' },
    { es: '¿Cuándo te diste cuenta de que ya eras adulto o adulta?', en: 'When did you realise you were already an adult?', chunk: 'darse cuenta de ___' },
    { es: '¿Con quién lo pasas mejor y por qué?', en: 'Who do you have the best time with, and why?', chunk: 'pasarlo bien' },
    { es: '¿Dónde te gusta dar un paseo cuando necesitas pensar?', en: 'Where do you like to go for a walk when you need to think?', chunk: 'dar un paseo' },
    { es: '¿A qué le prestas más atención ahora que hace unos años?', en: 'What do you pay more attention to now than a few years ago?', chunk: 'prestar atención' },
    { es: '¿Qué haces cuando un amigo te pide que le eches una mano y no tienes tiempo?', en: 'What do you do when a friend asks you for a hand and you have no time?', chunk: 'echar una mano' },
    { es: '¿Qué te parece más importante en un trabajo: el sueldo, el horario o la gente?', en: 'What seems most important to you in a job: the salary, the schedule or the people?' },
    { es: '¿Qué error te enseñó más que cualquier éxito?', en: 'Which mistake taught you more than any success?', chunk: 'pedir perdón' },
    { es: '¿Cuál es la cola más larga que hiciste en tu vida? ¿Valió la pena?', en: 'What is the longest queue you ever stood in? Was it worth it?', chunk: 'hacer cola' },
    { es: 'Si pudieras vivir un año en otra ciudad, ¿cuál elegirías y qué harías allí?', en: 'If you could live for a year in another city, which would you choose and what would you do there?' },
    { es: '¿Qué hábito pequeño mejoró tu vida más de lo que esperabas?', en: 'What small habit improved your life more than you expected?' },
  ],
  siguiente: { es: 'Repasa estos chunks mañana, en tres días y en una semana. Pronto llegan más clases de la serie.', en: 'Review these chunks tomorrow, in three days and in a week. More classes in the series are coming soon.' },
};
