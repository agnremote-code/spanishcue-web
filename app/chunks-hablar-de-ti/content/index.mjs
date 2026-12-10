// «Learn with Chunks» 2 · Para hablar de ti (ID 299, A1–A2): sentence frames with an open
// slot (Lewis's «sentence frames and heads»). Fill the slot and you have your own sentence.
export const CONTENT = {
  serie: { es: 'Learn with Chunks', en: 'Learn with Chunks' },
  numero: 2,
  titulo: { es: 'Para hablar de ti', en: 'Talking about yourself' },
  lema: { es: '12 frases-plantilla: cambias el final y cuentas tu vida.', en: '12 sentence frames: change the ending and tell your story.' },
  nivel: 'A1–A2',
  duracion: '45–60 min',
  idea: { es: 'Una plantilla como «Tengo ganas de ___» vale por cien frases: el principio no cambia, el final lo pones tú.', en: 'A frame like «Tengo ganas de ___» is worth a hundred sentences: the beginning never changes, you add the ending.' },
  dialogo: {
    titulo: { es: 'Primera cita en un intercambio de idiomas', en: 'First meeting at a language exchange' },
    escena: { es: 'Sara y Diego se conocen en un intercambio. Escucha primero sin leer. Después, otra vez, con los chunks marcados.', en: 'Sara and Diego meet at a language exchange. Listen first without reading. Then again, with the chunks marked.' },
    voces: { Sara: 'f', Diego: 'm' },
    lineas: [
      { quien: 'Sara', es: 'Bueno, Diego, ¿qué haces los fines de semana?', en: 'So, Diego, what do you do at weekends?' },
      { quien: 'Diego', es: '[[Suelo]] correr por el parque. [[Me encanta]] el aire libre.', en: 'I usually run in the park. I love the outdoors.' },
      { quien: 'Sara', es: 'Yo no. [[Me cuesta]] levantarme temprano.', en: 'Not me. I find it hard to get up early.' },
      { quien: 'Diego', es: 'Ja, ja. ¿Y de dónde eres?', en: 'Ha ha. And where are you from?' },
      { quien: 'Sara', es: 'De Lima. Vivo aquí desde marzo y [[echo de menos]] a mi familia.', en: 'From Lima. I have lived here since March and I miss my family.' },
      { quien: 'Diego', es: '¿Y vas a volver pronto?', en: 'And are you going back soon?' },
      { quien: 'Sara', es: 'Sí, [[estoy pensando en]] ir en Navidad. [[Tengo ganas de]] ver a mis sobrinos.', en: 'Yes, I am thinking of going at Christmas. I am looking forward to seeing my nephews.' },
      { quien: 'Diego', es: '¡Qué bien! Yo [[acabo de]] volver de Colombia.', en: 'How great! I have just come back from Colombia.' },
      { quien: 'Sara', es: '¿Y qué es [[lo que más te gusta]] de allí?', en: 'And what do you like most about it?' },
      { quien: 'Diego', es: '[[Lo que más me gusta es]] la música. Ah, y [[ya no]] tomo café: ¡allá lo dejé!', en: 'What I like most is the music. Oh, and I do not drink coffee anymore: I quit there!' },
      { quien: 'Sara', es: 'Uy, [[tengo que]] irme. ¿Tomamos algo el jueves o el viernes?', en: 'Oops, I have to go. Shall we have a drink on Thursday or Friday?' },
      { quien: 'Diego', es: '[[Me da igual.]] ¡Tú eliges!', en: 'I do not mind. You choose!' },
    ],
  },
  chunks: [
    {
      es: 'Tengo ganas de ___', en: 'I feel like … / I’m looking forward to …',
      uso: { es: 'Para decir lo que quieres hacer o lo que esperas con ilusión. Después va un verbo en infinitivo.', en: 'To say what you want to do or what you are looking forward to. An infinitive verb comes after it.' },
      ejemplos: [
        { es: 'Tengo ganas de ver a mi familia.', en: 'I am looking forward to seeing my family.' },
        { es: 'Hoy no tengo ganas de cocinar.', en: 'I do not feel like cooking today.' },
      ],
      ojo: { mal: 'Me siento como ir a la playa', por: { es: 'Es el inglés «I feel like» palabra por palabra. En español: «Tengo ganas de ir a la playa».', en: 'It is English «I feel like» word by word. In Spanish: «Tengo ganas de ir a la playa».' } },
      huecos: [
        { es: 'ir a la playa', en: 'I feel like going to the beach.' },
        { es: 'viajar', en: 'I feel like travelling.' },
        { es: 'comer algo rico', en: 'I feel like eating something tasty.' },
        { es: 'verte', en: 'I am looking forward to seeing you.' },
      ],
    },
    {
      es: 'Me encanta ___', en: 'I love …',
      uso: { es: 'Más fuerte que «me gusta». Con un plural: «me encantan los perros».', en: 'Stronger than «me gusta». With a plural: «me encantan los perros».' },
      ejemplos: [
        { es: 'Me encanta bailar.', en: 'I love dancing.' },
        { es: 'Me encantan las series de misterio.', en: 'I love mystery series.' },
      ],
      ojo: { mal: 'Yo encanto el chocolate', por: { es: 'Funciona como «gustar»: la cosa te encanta a ti. «Me encanta el chocolate».', en: 'It works like «gustar»: the thing delights you. «Me encanta el chocolate».' } },
      huecos: [
        { es: 'el chocolate', en: 'I love chocolate.' },
        { es: 'cocinar para mis amigos', en: 'I love cooking for my friends.' },
        { es: 'la música en vivo', en: 'I love live music.' },
        { es: 'este barrio', en: 'I love this neighbourhood.' },
      ],
    },
    {
      es: 'Lo que más me gusta es ___', en: 'What I like most is …',
      uso: { es: 'Para destacar tu favorito. Muy útil para responder «¿Qué te gusta de…?».', en: 'To highlight your favourite. Very useful to answer «What do you like about…?».' },
      ejemplos: [
        { es: 'Lo que más me gusta es la comida.', en: 'What I like most is the food.' },
        { es: 'De mi trabajo, lo que más me gusta es la gente.', en: 'About my job, what I like most is the people.' },
      ],
      huecos: [
        { es: 'la gente', en: 'What I like most is the people.' },
        { es: 'viajar sola', en: 'What I like most is travelling alone.' },
        { es: 'el clima', en: 'What I like most is the weather.' },
      ],
    },
    {
      es: 'Estoy pensando en ___', en: 'I’m thinking of …',
      uso: { es: 'Para un plan que todavía no es seguro. Después va un infinitivo.', en: 'For a plan that is not certain yet. An infinitive comes after it.' },
      ejemplos: [
        { es: 'Estoy pensando en cambiar de trabajo.', en: 'I am thinking of changing jobs.' },
        { es: 'Estoy pensando en aprender a nadar.', en: 'I am thinking of learning to swim.' },
      ],
      huecos: [
        { es: 'mudarme', en: 'I am thinking of moving house.' },
        { es: 'adoptar un perro', en: 'I am thinking of adopting a dog.' },
        { es: 'estudiar otra cosa', en: 'I am thinking of studying something else.' },
      ],
    },
    {
      es: 'Acabo de ___', en: 'I’ve just …',
      uso: { es: 'Para algo que pasó hace muy poco. Después va un infinitivo: «acabo de llegar».', en: 'For something that happened very recently. An infinitive comes after it: «acabo de llegar».' },
      ejemplos: [
        { es: 'Acabo de llegar a casa.', en: 'I have just got home.' },
        { es: 'Acabo de ver tu mensaje.', en: 'I have just seen your message.' },
      ],
      ojo: { mal: 'Justo he comido', por: { es: 'Para «I’ve just» el español usa un bloque propio: «Acabo de comer».', en: 'For «I’ve just» Spanish has its own block: «Acabo de comer».' } },
      huecos: [
        { es: 'comer', en: 'I have just eaten.' },
        { es: 'despertarme', en: 'I have just woken up.' },
        { es: 'terminar el trabajo', en: 'I have just finished work.' },
      ],
    },
    {
      es: 'Suelo ___', en: 'I usually …',
      uso: { es: 'Para tus costumbres. Suena mucho más natural que «usualmente».', en: 'For your habits. It sounds much more natural than «usualmente».' },
      ejemplos: [
        { es: 'Suelo desayunar en casa.', en: 'I usually have breakfast at home.' },
        { es: 'Los domingos suelo ver a mis padres.', en: 'On Sundays I usually see my parents.' },
      ],
      ojo: { mal: 'Usualmente como a las dos', por: { es: '«Usualmente» suena a traducción. La gente dice «Suelo comer a las dos».', en: '«Usualmente» sounds translated. People say «Suelo comer a las dos».' } },
      huecos: [
        { es: 'leer antes de dormir', en: 'I usually read before going to sleep.' },
        { es: 'ir al trabajo en bici', en: 'I usually cycle to work.' },
        { es: 'cenar tarde', en: 'I usually have dinner late.' },
      ],
    },
    {
      es: 'Me cuesta ___', en: 'I find it hard to …',
      uso: { es: 'Para lo que te resulta difícil. Después va un infinitivo.', en: 'For what you find difficult. An infinitive comes after it.' },
      ejemplos: [
        { es: 'Me cuesta entender a los nativos.', en: 'I find it hard to understand native speakers.' },
        { es: 'Me cuesta mucho levantarme temprano.', en: 'I find it really hard to get up early.' },
      ],
      huecos: [
        { es: 'hablar por teléfono', en: 'I find it hard to talk on the phone.' },
        { es: 'recordar los nombres', en: 'I find it hard to remember names.' },
        { es: 'decir que no', en: 'I find it hard to say no.' },
      ],
    },
    {
      es: 'Echo de menos ___', en: 'I miss …',
      uso: { es: 'Para personas, lugares o cosas que te faltan. Con personas va «a»: «echo de menos a mi madre».', en: 'For people, places or things you miss. With people add «a»: «echo de menos a mi madre».' },
      ejemplos: [
        { es: 'Echo de menos mi ciudad.', en: 'I miss my city.' },
        { es: 'Echo de menos a mis amigos.', en: 'I miss my friends.' },
      ],
      ojo: { mal: 'Pierdo a mi familia', por: { es: '«Perder» es no encontrar algo. Para «to miss» se dice «Echo de menos a mi familia» (en América también «Extraño a mi familia»).', en: '«Perder» means to lose. For «to miss» say «Echo de menos a mi familia» (in Latin America also «Extraño a mi familia»).' } },
      huecos: [
        { es: 'la comida de mi país', en: 'I miss the food from my country.' },
        { es: 'a mi abuela', en: 'I miss my grandmother.' },
        { es: 'el mar', en: 'I miss the sea.' },
      ],
    },
    {
      es: 'Tengo que ___', en: 'I have to …',
      uso: { es: 'Para obligaciones y para despedirte: «tengo que irme». Después va un infinitivo.', en: 'For obligations and to say goodbye: «tengo que irme». An infinitive comes after it.' },
      ejemplos: [
        { es: 'Tengo que irme, ¡nos vemos!', en: 'I have to go, see you!' },
        { es: 'Mañana tengo que trabajar.', en: 'I have to work tomorrow.' },
      ],
      huecos: [
        { es: 'irme', en: 'I have to go.' },
        { es: 'estudiar', en: 'I have to study.' },
        { es: 'llamar a mi madre', en: 'I have to call my mother.' },
      ],
    },
    {
      es: 'Estoy a punto de ___', en: 'I’m about to …',
      uso: { es: 'Para algo que va a pasar ya mismo.', en: 'For something that is going to happen right now.' },
      ejemplos: [
        { es: 'Estoy a punto de salir.', en: 'I am about to leave.' },
        { es: 'Estaba a punto de llamarte.', en: 'I was about to call you.' },
      ],
      huecos: [
        { es: 'salir de casa', en: 'I am about to leave home.' },
        { es: 'empezar la clase', en: 'I am about to start class.' },
        { es: 'dormirme', en: 'I am about to fall asleep.' },
      ],
    },
    {
      es: 'Ya no ___', en: 'Not anymore / I no longer …',
      uso: { es: 'Para algo que hacías antes y ahora no. «Ya no» va antes del verbo.', en: 'For something you used to do and do not do now. «Ya no» goes before the verb.' },
      ejemplos: [
        { es: 'Ya no vivo con mis padres.', en: 'I do not live with my parents anymore.' },
        { es: 'Ya no fumo.', en: 'I no longer smoke.' },
      ],
      ojo: { mal: 'No más fumo', por: { es: '«No más» es inglés palabra por palabra. Se dice «Ya no fumo».', en: '«No más» is English word by word. Say «Ya no fumo».' } },
      huecos: [
        { es: 'como carne', en: 'I do not eat meat anymore.' },
        { es: 'trabajo allí', en: 'I do not work there anymore.' },
        { es: 'tengo miedo', en: 'I am not afraid anymore.' },
      ],
    },
    {
      es: 'Me da igual.', en: 'I don’t mind. / Either is fine.',
      uso: { es: 'Cuando las dos opciones te parecen bien. Con tono amable no suena mal educado.', en: 'When both options are fine with you. With a friendly tone it does not sound rude.' },
      ejemplos: [
        { es: '—¿Pizza o pasta? —Me da igual.', en: '—Pizza or pasta? —I do not mind.' },
        { es: 'Me da igual el día, tú eliges.', en: 'Any day is fine, you choose.' },
      ],
    },
  ],
  arma: [
    { es: 'Tengo ganas de | ver | a mi familia.', en: 'I am looking forward to seeing my family.' },
    { es: 'Suelo | correr | por el parque.', en: 'I usually run in the park.' },
    { es: 'Me cuesta | levantarme | temprano.', en: 'I find it hard to get up early.' },
    { es: 'Echo de menos | a mis amigos.', en: 'I miss my friends.' },
    { es: 'Acabo de | volver | de Colombia.', en: 'I have just come back from Colombia.' },
    { es: 'Lo que más me gusta es | la música.', en: 'What I like most is the music.' },
  ],
  completa: [
    { situacion: { es: 'Quieres decir que todos los días tomas el autobús.', en: 'You want to say that you take the bus every day.' }, opciones: ['Acabo de tomar el autobús.', 'Suelo tomar el autobús.', 'Ya no tomo el autobús.'], ok: 1 },
    { situacion: { es: 'Llegaste a casa hace dos minutos.', en: 'You got home two minutes ago.' }, opciones: ['Acabo de llegar a casa.', 'Estoy pensando en llegar a casa.', 'Me cuesta llegar a casa.'], ok: 0 },
    { situacion: { es: 'Vives lejos de tu país y te falta su comida.', en: 'You live far from your country and you miss its food.' }, opciones: ['Me da igual la comida.', 'Pierdo la comida de mi país.', 'Echo de menos la comida de mi país.'], ok: 2 },
    { situacion: { es: 'Antes fumabas, ahora no.', en: 'You used to smoke, now you do not.' }, opciones: ['No más fumo.', 'Ya no fumo.', 'Suelo fumar.'], ok: 1 },
    { situacion: { es: 'Te preguntan: «¿Cine o teatro?». Las dos cosas te parecen bien.', en: 'Someone asks you: «Cinema or theatre?». Both are fine with you.' }, opciones: ['Me da igual.', 'Me encanta.', 'Tengo que.'], ok: 0 },
    { situacion: { es: 'Es viernes y quieres ir a la playa.', en: 'It is Friday and you want to go to the beach.' }, opciones: ['Me siento como ir a la playa.', 'Tengo ganas de ir a la playa.', 'Acabo de ir a la playa.'], ok: 1 },
    { situacion: { es: 'Para ti es difícil hablar por teléfono en español.', en: 'Talking on the phone in Spanish is hard for you.' }, opciones: ['Me cuesta hablar por teléfono.', 'Me encanta hablar por teléfono.', 'Ya no hablo por teléfono.'], ok: 0 },
    { situacion: { es: 'Sales de casa en este mismo momento.', en: 'You are leaving home right this moment.' }, opciones: ['Suelo salir de casa.', 'Estoy a punto de salir de casa.', 'Echo de menos salir de casa.'], ok: 1 },
  ],
  tareas: [
    { icon: '🙋', titulo: { es: 'Tu vida en seis frases', en: 'Your life in six sentences' }, escena: { es: 'Preséntate al profe con seis plantillas distintas. Todo tiene que ser verdad.', en: 'Introduce yourself to the teacher with six different frames. Everything must be true.' }, usa: ['Suelo ___', 'Me encanta ___', 'Me cuesta ___', 'Echo de menos ___'] },
    { icon: '🔮', titulo: { es: 'Planes y ganas', en: 'Plans and wishes' }, escena: { es: 'Cuenta tres planes para este año: uno seguro, uno que piensas y uno que es solo un deseo.', en: 'Talk about three plans for this year: one certain, one you are considering and one that is just a wish.' }, usa: ['Tengo que ___', 'Estoy pensando en ___', 'Tengo ganas de ___'] },
    { icon: '🕵️', titulo: { es: '¿Verdad o mentira?', en: 'True or false?' }, escena: { es: 'Di cinco frases sobre ti con las plantillas: cuatro verdaderas y una falsa. El profe adivina cuál es la mentira. Después cambien.', en: 'Say five sentences about yourself with the frames: four true and one false. The teacher guesses the lie. Then swap.' }, usa: ['Ya no ___', 'Acabo de ___', 'Lo que más me gusta es ___', 'Estoy a punto de ___'] },
  ],
  // Ale 2026-12-03 rule: deep, open, varied questions that go beyond the theme.
  preguntas: [
    { es: '¿Qué tienes ganas de hacer este año que nunca hiciste?', en: 'What do you feel like doing this year that you have never done?', chunk: 'Tengo ganas de ___' },
    { es: '¿Qué cosa sencilla te encanta y a otras personas les parece aburrida?', en: 'What simple thing do you love that other people find boring?', chunk: 'Me encanta ___' },
    { es: '¿Cómo suele ser tu domingo perfecto, desde que te levantas?', en: 'What is your perfect Sunday usually like, from the moment you get up?', chunk: 'Suelo ___' },
    { es: '¿Qué te cuesta más en tu día a día: levantarte temprano, decir que no o desconectar del móvil?', en: 'What is hardest for you day to day: getting up early, saying no or switching off your phone?', chunk: 'Me cuesta ___' },
    { es: '¿Qué echas de menos de cuando eras niño o niña?', en: 'What do you miss from when you were a child?', chunk: 'Echo de menos ___' },
    { es: '¿Qué acabas de descubrir hace poco: una serie, un lugar, una costumbre?', en: 'What have you just discovered recently: a show, a place, a habit?', chunk: 'Acabo de ___' },
    { es: '¿Qué cosa hacías antes y ya no haces? ¿Lo echas de menos?', en: 'What did you use to do that you no longer do? Do you miss it?', chunk: 'Ya no ___' },
    { es: '¿Qué persona te cambió la forma de ver la vida?', en: 'Which person changed the way you see life?' },
    { es: '¿Qué significa para ti tener éxito, y quién te enseñó esa idea?', en: 'What does being successful mean to you, and who taught you that idea?' },
    { es: '¿Qué trabajo harías si el dinero no importara?', en: 'What job would you do if money did not matter?', chunk: 'Tengo ganas de ___' },
    { es: '¿Qué objeto de tu casa nunca tirarías? ¿Por qué?', en: 'Which object in your home would you never throw away? Why?', chunk: 'Me encanta ___' },
    { es: '¿Cuándo fue la última vez que te sentiste muy orgulloso u orgullosa de ti?', en: 'When was the last time you felt very proud of yourself?' },
    { es: '¿Qué rutina de una persona que admiras copiarías mañana mismo?', en: 'Which routine of someone you admire would you copy starting tomorrow?', chunk: 'Suelo ___' },
    { es: '¿Qué le dirías a la persona que eras hace cinco años?', en: 'What would you say to the person you were five years ago?', chunk: 'Ya no ___' },
  ],
  siguiente: { es: 'Próxima clase: «Chunks 3 · Combinaciones que suenan nativas», los verbos que van con cada palabra.', en: 'Next class: «Chunks 3 · Combinations that sound native», the verbs that go with each word.' },
};
