// «Learn with Chunks» 2 · Para hablar de ti (ID 299, A1–A2): sentence frames with an open
// slot (Lewis's «sentence frames and heads»). Fill the slot and you have your own sentence.
export const CONTENT = {
  serie: { es: 'Learn with Chunks', en: 'Learn with Chunks' },
  numero: 2,
  titulo: { es: 'Para hablar de ti', en: 'Talking about yourself' },
  lema: { es: '12 frases-plantilla: cambias el final y cuentas tu vida.', en: '12 sentence frames: change the ending and tell your story.' },
  nivel: 'A1–A2',
  duracion: '45–60 min',
  idea: {
    es: 'Una plantilla como «Tengo ganas de ___» vale por cien frases: el principio no cambia, el final lo pones tú.',
    en: 'A frame like «Tengo ganas de ___» is worth a hundred sentences: the beginning never changes, you add the ending.',
  },
  dialogo: {
    titulo: { es: 'Primera cita en un intercambio de idiomas', en: 'First meeting at a language exchange' },
    escena: {
      es: 'Sara y Diego se conocen en un intercambio. Escucha primero sin leer. Después, otra vez, con los chunks marcados.',
      en: 'Sara and Diego meet at a language exchange. Listen first without reading. Then again, with the chunks marked.',
    },
    voces: { Sara: 'f', Diego: 'm' },
    lineas: [
      { quien: 'Sara', es: 'Bueno, Diego, ¿qué haces los fines de semana?', en: 'So, Diego, what do you do at weekends?' },
      {
        quien: 'Diego',
        es: '[[Suelo]] correr por el parque. [[Me encanta]] el aire libre.',
        en: 'I usually run in the park. I love the outdoors.',
      },
      { quien: 'Sara', es: 'Yo no. [[Me cuesta]] levantarme temprano.', en: 'Not me. I find it hard to get up early.' },
      { quien: 'Diego', es: 'Ja, ja. ¿Y de dónde eres?', en: 'Ha ha. And where are you from?' },
      {
        quien: 'Sara',
        es: 'De Lima. Vivo aquí desde marzo y [[echo de menos]] a mi familia.',
        en: 'From Lima. I have lived here since March and I miss my family.',
      },
      { quien: 'Diego', es: '¿Y vas a volver pronto?', en: 'And are you going back soon?' },
      {
        quien: 'Sara',
        es: 'Sí, [[estoy pensando en]] ir en Navidad. [[Tengo ganas de]] ver a mis sobrinos.',
        en: 'Yes, I am thinking of going at Christmas. I am looking forward to seeing my nephews.',
      },
      { quien: 'Diego', es: '¡Qué bien! Yo [[acabo de]] volver de Colombia.', en: 'How great! I have just come back from Colombia.' },
      { quien: 'Sara', es: '¿Y qué es [[lo que más te gusta]] de allí?', en: 'And what do you like most about it?' },
      {
        quien: 'Diego',
        es: '[[Lo que más me gusta es]] la música. Ah, y [[ya no]] tomo café: ¡allá lo dejé!',
        en: 'What I like most is the music. Oh, and I do not drink coffee anymore: I quit there!',
      },
      {
        quien: 'Sara',
        es: 'Uy, [[tengo que]] irme. ¿Tomamos algo el jueves o el viernes?',
        en: 'Oops, I have to go. Shall we have a drink on Thursday or Friday?',
      },
      { quien: 'Diego', es: '[[Me da igual.]] ¡Tú eliges!', en: 'I do not mind. You choose!' },
    ],
  },
  chunks: [
    {
      es: 'Tengo ganas de ___',
      en: 'I feel like … / I’m looking forward to …',
      uso: {
        es: 'Para decir lo que quieres hacer o lo que esperas con ilusión. Después va un verbo en infinitivo.',
        en: 'To say what you want to do or what you are looking forward to. An infinitive verb comes after it.',
      },
      ejemplos: [
        { es: 'Tengo ganas de ver a mi familia.', en: 'I am looking forward to seeing my family.' },
        { es: 'Hoy no tengo ganas de cocinar.', en: 'I do not feel like cooking today.' },
      ],
      ojo: {
        mal: 'Me siento como ir a la playa',
        por: {
          es: 'Es el inglés «I feel like» palabra por palabra. En español: «Tengo ganas de ir a la playa».',
          en: 'It is English «I feel like» word by word. In Spanish: «Tengo ganas de ir a la playa».',
        },
      },
      huecos: [
        { es: 'ir a la playa', en: 'I feel like going to the beach.' },
        { es: 'viajar', en: 'I feel like travelling.' },
        { es: 'comer algo rico', en: 'I feel like eating something tasty.' },
        { es: 'verte', en: 'I am looking forward to seeing you.' },
      ],
      practica: [
        {
          emoji: '🏖️',
          pista: { es: 'Hace calor y piensas en el mar.', en: 'It is hot and you think of the sea.' },
          di: { es: 'Tengo ganas de ir a la playa.', en: 'I feel like going to the beach.' },
        },
        {
          emoji: '✈️',
          pista: { es: 'Llevas un año sin vacaciones.', en: 'You haven’t had a holiday for a year.' },
          di: { es: 'Tengo ganas de viajar.', en: 'I’m dying to travel.' },
        },
        {
          emoji: '🍕',
          pista: { es: 'Tienes hambre.', en: 'You are hungry.' },
          di: { es: 'Tengo ganas de comer algo rico.', en: 'I feel like eating something tasty.' },
        },
        {
          emoji: '🤗',
          pista: { es: 'Tu amiga vuelve a la ciudad el sábado.', en: 'Your friend comes back to town on Saturday.' },
          di: { es: '¡Tengo ganas de verte!', en: 'I can’t wait to see you!' },
        },
      ],
      pregunta: {
        es: '¿Qué tienes ganas de hacer este fin de semana?',
        en: 'What do you feel like doing this weekend?',
        modelo: { es: 'Tengo ganas de dormir mucho.', en: 'I feel like sleeping a lot.' },
      },
    },
    {
      es: 'Me encanta ___',
      en: 'I love …',
      uso: {
        es: 'Más fuerte que «me gusta». Con un plural: «me encantan los perros».',
        en: 'Stronger than «me gusta». With a plural: «me encantan los perros».',
      },
      ejemplos: [
        { es: 'Me encanta bailar.', en: 'I love dancing.' },
        { es: 'Me encantan las series de misterio.', en: 'I love mystery series.' },
      ],
      ojo: {
        mal: 'Yo encanto el chocolate',
        por: {
          es: 'Funciona como «gustar»: la cosa te encanta a ti. «Me encanta el chocolate».',
          en: 'It works like «gustar»: the thing delights you. «Me encanta el chocolate».',
        },
      },
      huecos: [
        { es: 'el chocolate', en: 'I love chocolate.' },
        { es: 'cocinar para mis amigos', en: 'I love cooking for my friends.' },
        { es: 'la música en vivo', en: 'I love live music.' },
        { es: 'este barrio', en: 'I love this neighbourhood.' },
      ],
      practica: [
        {
          emoji: '🍫',
          pista: { es: 'El chocolate es tu debilidad.', en: 'Chocolate is your weakness.' },
          di: { es: 'Me encanta el chocolate.', en: 'I love chocolate.' },
        },
        {
          emoji: '👩‍🍳',
          pista: { es: 'Los sábados cocinas para tus amigos.', en: 'On Saturdays you cook for your friends.' },
          di: { es: 'Me encanta cocinar para mis amigos.', en: 'I love cooking for my friends.' },
        },
        {
          emoji: '🎸',
          pista: { es: 'Vas a muchos conciertos.', en: 'You go to lots of concerts.' },
          di: { es: 'Me encanta la música en vivo.', en: 'I love live music.' },
        },
        {
          emoji: '🏘️',
          pista: { es: 'Tu barrio es perfecto para ti.', en: 'Your neighbourhood is perfect for you.' },
          di: { es: 'Me encanta este barrio.', en: 'I love this neighbourhood.' },
        },
      ],
      pregunta: {
        es: '¿Qué te encanta de tu ciudad?',
        en: 'What do you love about your city?',
        modelo: { es: 'Me encanta la comida de la calle.', en: 'I love the street food.' },
      },
    },
    {
      es: 'Lo que más me gusta es ___',
      en: 'What I like most is …',
      uso: {
        es: 'Para destacar tu favorito. Muy útil para responder «¿Qué te gusta de…?».',
        en: 'To highlight your favourite. Very useful to answer «What do you like about…?».',
      },
      ejemplos: [
        { es: 'Lo que más me gusta es la comida.', en: 'What I like most is the food.' },
        { es: 'De mi trabajo, lo que más me gusta es la gente.', en: 'About my job, what I like most is the people.' },
      ],
      huecos: [
        { es: 'la gente', en: 'What I like most is the people.' },
        { es: 'viajar sola', en: 'What I like most is travelling alone.' },
        { es: 'el clima', en: 'What I like most is the weather.' },
      ],
      practica: [
        {
          emoji: '👥',
          pista: { es: 'De tu ciudad, prefieres la gente.', en: 'About your city, you like the people best.' },
          di: { es: 'Lo que más me gusta es la gente.', en: 'What I like most is the people.' },
        },
        {
          emoji: '☀️',
          pista: { es: 'De tu país, prefieres el clima.', en: 'About your country, you like the weather best.' },
          di: { es: 'Lo que más me gusta es el clima.', en: 'What I like most is the weather.' },
        },
        {
          emoji: '🎒',
          pista: { es: 'De los viajes, prefieres ir sola.', en: 'About trips, you like going alone best.' },
          di: { es: 'Lo que más me gusta es viajar sola.', en: 'What I like most is travelling alone.' },
        },
        {
          emoji: '🍳',
          pista: { es: 'Del hotel, prefieres el desayuno.', en: 'About the hotel, you like the breakfast best.' },
          di: { es: 'Lo que más me gusta es el desayuno.', en: 'What I like most is the breakfast.' },
        },
      ],
      pregunta: {
        es: '¿Qué es lo que más te gusta de tu trabajo?',
        en: 'What do you like most about your job?',
        modelo: { es: 'Lo que más me gusta es mi equipo.', en: 'What I like most is my team.' },
      },
    },
    {
      es: 'Estoy pensando en ___',
      en: 'I’m thinking of …',
      uso: {
        es: 'Para un plan que todavía no es seguro. Después va un infinitivo.',
        en: 'For a plan that is not certain yet. An infinitive comes after it.',
      },
      ejemplos: [
        { es: 'Estoy pensando en cambiar de trabajo.', en: 'I am thinking of changing jobs.' },
        { es: 'Estoy pensando en aprender a nadar.', en: 'I am thinking of learning to swim.' },
      ],
      huecos: [
        { es: 'mudarme', en: 'I am thinking of moving house.' },
        { es: 'adoptar un perro', en: 'I am thinking of adopting a dog.' },
        { es: 'estudiar otra cosa', en: 'I am thinking of studying something else.' },
      ],
      practica: [
        {
          emoji: '📦',
          pista: { es: 'Tu piso es pequeño.', en: 'Your flat is small.' },
          di: { es: 'Estoy pensando en mudarme.', en: 'I’m thinking of moving.' },
        },
        {
          emoji: '🐶',
          pista: { es: 'Te gustan mucho los perros.', en: 'You really like dogs.' },
          di: { es: 'Estoy pensando en adoptar un perro.', en: 'I’m thinking of adopting a dog.' },
        },
        {
          emoji: '🎓',
          pista: { es: 'Tu carrera ya no te gusta.', en: 'You don’t like your degree anymore.' },
          di: { es: 'Estoy pensando en estudiar otra cosa.', en: 'I’m thinking of studying something else.' },
        },
        {
          emoji: '🚲',
          pista: { es: 'El metro está siempre lleno.', en: 'The metro is always packed.' },
          di: { es: 'Estoy pensando en comprar una bici.', en: 'I’m thinking of buying a bike.' },
        },
      ],
      pregunta: {
        es: '¿Tienes planes para el año que viene?',
        en: 'Do you have plans for next year?',
        modelo: { es: 'Sí, estoy pensando en viajar a Perú.', en: 'Yes, I’m thinking of travelling to Peru.' },
      },
    },
    {
      es: 'Acabo de ___',
      en: 'I’ve just …',
      uso: {
        es: 'Para algo que pasó hace muy poco. Después va un infinitivo: «acabo de llegar».',
        en: 'For something that happened very recently. An infinitive comes after it: «acabo de llegar».',
      },
      ejemplos: [
        { es: 'Acabo de llegar a casa.', en: 'I have just got home.' },
        { es: 'Acabo de ver tu mensaje.', en: 'I have just seen your message.' },
      ],
      ojo: {
        mal: 'Justo he comido',
        por: {
          es: 'Para «I’ve just» el español usa un bloque propio: «Acabo de comer».',
          en: 'For «I’ve just» Spanish has its own block: «Acabo de comer».',
        },
      },
      huecos: [
        { es: 'comer', en: 'I have just eaten.' },
        { es: 'despertarme', en: 'I have just woken up.' },
        { es: 'terminar el trabajo', en: 'I have just finished work.' },
      ],
      practica: [
        {
          emoji: '🍽️',
          pista: { es: 'Terminaste de comer hace dos minutos.', en: 'You finished eating two minutes ago.' },
          di: { es: 'Acabo de comer.', en: 'I’ve just eaten.' },
        },
        {
          emoji: '😴',
          pista: { es: 'Abres los ojos ahora mismo.', en: 'You open your eyes right now.' },
          di: { es: 'Acabo de despertarme.', en: 'I’ve just woken up.' },
        },
        {
          emoji: '💻',
          pista: { es: 'Cierras el ordenador del trabajo.', en: 'You close your work computer.' },
          di: { es: 'Acabo de terminar el trabajo.', en: 'I’ve just finished work.' },
        },
        {
          emoji: '🏠',
          pista: { es: 'Abres la puerta de tu casa.', en: 'You open your front door.' },
          di: { es: 'Acabo de llegar a casa.', en: 'I’ve just got home.' },
        },
      ],
      pregunta: {
        es: '¿Quieres comer algo?',
        en: 'Do you want to eat something?',
        modelo: { es: 'No, gracias, acabo de comer.', en: 'No, thanks, I’ve just eaten.' },
      },
    },
    {
      es: 'Suelo ___',
      en: 'I usually …',
      uso: {
        es: 'Para tus costumbres. Suena mucho más natural que «usualmente».',
        en: 'For your habits. It sounds much more natural than «usualmente».',
      },
      ejemplos: [
        { es: 'Suelo desayunar en casa.', en: 'I usually have breakfast at home.' },
        { es: 'Los domingos suelo ver a mis padres.', en: 'On Sundays I usually see my parents.' },
      ],
      ojo: {
        mal: 'Usualmente como a las dos',
        por: {
          es: '«Usualmente» suena a traducción. La gente dice «Suelo comer a las dos».',
          en: '«Usualmente» sounds translated. People say «Suelo comer a las dos».',
        },
      },
      huecos: [
        { es: 'leer antes de dormir', en: 'I usually read before going to sleep.' },
        { es: 'ir al trabajo en bici', en: 'I usually cycle to work.' },
        { es: 'cenar tarde', en: 'I usually have dinner late.' },
      ],
      practica: [
        {
          emoji: '📖',
          pista: { es: 'Cada noche lees un poco.', en: 'Every night you read a bit.' },
          di: { es: 'Suelo leer antes de dormir.', en: 'I usually read before bed.' },
        },
        {
          emoji: '🚲',
          pista: { es: 'Casi siempre vas al trabajo en bici.', en: 'You almost always cycle to work.' },
          di: { es: 'Suelo ir al trabajo en bici.', en: 'I usually cycle to work.' },
        },
        {
          emoji: '🌙',
          pista: { es: 'Normalmente cenas a las diez.', en: 'You normally have dinner at ten.' },
          di: { es: 'Suelo cenar tarde.', en: 'I usually have dinner late.' },
        },
        {
          emoji: '☕',
          pista: { es: 'Cada mañana tomas café.', en: 'Every morning you have coffee.' },
          di: { es: 'Suelo tomar café por la mañana.', en: 'I usually have coffee in the morning.' },
        },
      ],
      pregunta: {
        es: '¿Qué sueles hacer los domingos?',
        en: 'What do you usually do on Sundays?',
        modelo: { es: 'Suelo comer con mi familia.', en: 'I usually have lunch with my family.' },
      },
    },
    {
      es: 'Me cuesta ___',
      en: 'I find it hard to …',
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
      practica: [
        {
          emoji: '📞',
          pista: { es: 'Prefieres escribir mensajes que llamar.', en: 'You prefer texting to calling.' },
          di: { es: 'Me cuesta hablar por teléfono.', en: 'I find it hard to talk on the phone.' },
        },
        {
          emoji: '🧠',
          pista: { es: 'Olvidas los nombres de la gente.', en: 'You forget people’s names.' },
          di: { es: 'Me cuesta recordar los nombres.', en: 'I find it hard to remember names.' },
        },
        {
          emoji: '🙅',
          pista: { es: 'Siempre dices «sí» a todo.', en: 'You always say «yes» to everything.' },
          di: { es: 'Me cuesta decir que no.', en: 'I find it hard to say no.' },
        },
        {
          emoji: '⏰',
          pista: { es: 'El despertador suena y no te levantas.', en: 'The alarm rings and you don’t get up.' },
          di: { es: 'Me cuesta levantarme temprano.', en: 'I find it hard to get up early.' },
        },
      ],
      pregunta: {
        es: '¿Qué te cuesta del español?',
        en: 'What do you find hard about Spanish?',
        modelo: { es: 'Me cuesta entender a la gente cuando habla rápido.', en: 'I find it hard to understand people when they speak fast.' },
      },
    },
    {
      es: 'Echo de menos ___',
      en: 'I miss …',
      uso: {
        es: 'Para personas, lugares o cosas que te faltan. Con personas va «a»: «echo de menos a mi madre».',
        en: 'For people, places or things you miss. With people add «a»: «echo de menos a mi madre».',
      },
      ejemplos: [
        { es: 'Echo de menos mi ciudad.', en: 'I miss my city.' },
        { es: 'Echo de menos a mis amigos.', en: 'I miss my friends.' },
      ],
      ojo: {
        mal: 'Pierdo a mi familia',
        por: {
          es: '«Perder» es no encontrar algo. Para «to miss» se dice «Echo de menos a mi familia» (en América también «Extraño a mi familia»).',
          en: '«Perder» means to lose. For «to miss» say «Echo de menos a mi familia» (in Latin America also «Extraño a mi familia»).',
        },
      },
      huecos: [
        { es: 'la comida de mi país', en: 'I miss the food from my country.' },
        { es: 'a mi abuela', en: 'I miss my grandmother.' },
        { es: 'el mar', en: 'I miss the sea.' },
      ],
      practica: [
        {
          emoji: '🍲',
          pista: { es: 'Vives fuera de tu país.', en: 'You live outside your country.' },
          di: { es: 'Echo de menos la comida de mi país.', en: 'I miss the food from my country.' },
        },
        {
          emoji: '👵',
          pista: { es: 'Tu abuela vive lejos.', en: 'Your grandmother lives far away.' },
          di: { es: 'Echo de menos a mi abuela.', en: 'I miss my grandmother.' },
        },
        {
          emoji: '🌊',
          pista: { es: 'Ahora vives en una ciudad sin mar.', en: 'Now you live in a city with no sea.' },
          di: { es: 'Echo de menos el mar.', en: 'I miss the sea.' },
        },
        {
          emoji: '🐕',
          pista: { es: 'Tu perro está en casa de tus padres.', en: 'Your dog is at your parents’ house.' },
          di: { es: 'Echo de menos a mi perro.', en: 'I miss my dog.' },
        },
      ],
      pregunta: {
        es: '¿Qué echas de menos cuando viajas?',
        en: 'What do you miss when you travel?',
        modelo: { es: 'Echo de menos mi cama y mi café.', en: 'I miss my bed and my coffee.' },
      },
    },
    {
      es: 'Tengo que ___',
      en: 'I have to …',
      uso: {
        es: 'Para obligaciones y para despedirte: «tengo que irme». Después va un infinitivo.',
        en: 'For obligations and to say goodbye: «tengo que irme». An infinitive comes after it.',
      },
      ejemplos: [
        { es: 'Tengo que irme, ¡nos vemos!', en: 'I have to go, see you!' },
        { es: 'Mañana tengo que trabajar.', en: 'I have to work tomorrow.' },
      ],
      huecos: [
        { es: 'irme', en: 'I have to go.' },
        { es: 'estudiar', en: 'I have to study.' },
        { es: 'llamar a mi madre', en: 'I have to call my mother.' },
      ],
      practica: [
        {
          emoji: '🏃',
          pista: { es: 'Es tarde y debes salir ya.', en: 'It is late and you must leave now.' },
          di: { es: 'Tengo que irme.', en: 'I have to go.' },
        },
        {
          emoji: '📚',
          pista: { es: 'Mañana tienes un examen.', en: 'Tomorrow you have an exam.' },
          di: { es: 'Tengo que estudiar.', en: 'I have to study.' },
        },
        {
          emoji: '📞',
          pista: { es: 'Es el cumpleaños de tu madre.', en: 'It is your mother’s birthday.' },
          di: { es: 'Tengo que llamar a mi madre.', en: 'I have to call my mother.' },
        },
        {
          emoji: '🛒',
          pista: { es: 'La nevera está vacía.', en: 'The fridge is empty.' },
          di: { es: 'Tengo que hacer la compra.', en: 'I have to do the shopping.' },
        },
      ],
      pregunta: {
        es: '¿Vienes al cine esta noche?',
        en: 'Are you coming to the cinema tonight?',
        modelo: { es: 'No puedo, tengo que trabajar.', en: 'I can’t, I have to work.' },
      },
    },
    {
      es: 'Estoy a punto de ___',
      en: 'I’m about to …',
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
      practica: [
        {
          emoji: '🚪',
          pista: { es: 'Tienes las llaves en la mano.', en: 'You have your keys in your hand.' },
          di: { es: 'Estoy a punto de salir de casa.', en: 'I’m about to leave home.' },
        },
        {
          emoji: '🧑‍🏫',
          pista: { es: 'Faltan dos minutos para la clase.', en: 'There are two minutes until class.' },
          di: { es: 'Estoy a punto de empezar la clase.', en: 'I’m about to start the class.' },
        },
        {
          emoji: '😪',
          pista: { es: 'Son las doce y cierras los ojos.', en: 'It is midnight and your eyes are closing.' },
          di: { es: 'Estoy a punto de dormirme.', en: 'I’m about to fall asleep.' },
        },
        {
          emoji: '✈️',
          pista: { es: 'Estás en la puerta de embarque.', en: 'You are at the boarding gate.' },
          di: { es: 'Estoy a punto de subir al avión.', en: 'I’m about to get on the plane.' },
        },
      ],
      pregunta: {
        es: '¿Podemos hablar ahora?',
        en: 'Can we talk now?',
        modelo: { es: 'Ahora no, estoy a punto de salir.', en: 'Not now, I’m about to go out.' },
      },
    },
    {
      es: 'Ya no ___',
      en: 'Not anymore / I no longer …',
      uso: {
        es: 'Para algo que hacías antes y ahora no. «Ya no» va antes del verbo.',
        en: 'For something you used to do and do not do now. «Ya no» goes before the verb.',
      },
      ejemplos: [
        { es: 'Ya no vivo con mis padres.', en: 'I do not live with my parents anymore.' },
        { es: 'Ya no fumo.', en: 'I no longer smoke.' },
      ],
      ojo: {
        mal: 'No más fumo',
        por: { es: '«No más» es inglés palabra por palabra. Se dice «Ya no fumo».', en: '«No más» is English word by word. Say «Ya no fumo».' },
      },
      huecos: [
        { es: 'como carne', en: 'I do not eat meat anymore.' },
        { es: 'trabajo allí', en: 'I do not work there anymore.' },
        { es: 'tengo miedo', en: 'I am not afraid anymore.' },
      ],
      practica: [
        {
          emoji: '🥩',
          pista: { es: 'Antes comías carne. Ahora no.', en: 'You used to eat meat. Not now.' },
          di: { es: 'Ya no como carne.', en: 'I don’t eat meat anymore.' },
        },
        {
          emoji: '🏢',
          pista: { es: 'Cambiaste de empresa.', en: 'You changed company.' },
          di: { es: 'Ya no trabajo allí.', en: 'I don’t work there anymore.' },
        },
        {
          emoji: '😌',
          pista: { es: 'Antes los aviones te daban miedo.', en: 'Planes used to scare you.' },
          di: { es: 'Ya no tengo miedo.', en: 'I’m not scared anymore.' },
        },
        {
          emoji: '🚭',
          pista: { es: 'Antes fumabas. Ahora no.', en: 'You used to smoke. Not now.' },
          di: { es: 'Ya no fumo.', en: 'I don’t smoke anymore.' },
        },
      ],
      pregunta: {
        es: '¿Sigues viviendo en el centro?',
        en: 'Do you still live downtown?',
        modelo: { es: 'No, ya no vivo allí.', en: 'No, I don’t live there anymore.' },
      },
    },
    {
      es: 'Me da igual.',
      en: 'I don’t mind. / Either is fine.',
      uso: {
        es: 'Cuando las dos opciones te parecen bien. Con tono amable no suena mal educado.',
        en: 'When both options are fine with you. With a friendly tone it does not sound rude.',
      },
      ejemplos: [
        { es: '—¿Pizza o pasta? —Me da igual.', en: '—Pizza or pasta? —I do not mind.' },
        { es: 'Me da igual el día, tú eliges.', en: 'Any day is fine, you choose.' },
      ],
      practica: [
        {
          emoji: '🍣',
          pista: { es: '¿Pizza o sushi? Te gustan las dos.', en: 'Pizza or sushi? You like both.' },
          di: { es: 'Me da igual, las dos me gustan.', en: 'I don’t mind, I like both.' },
        },
        { emoji: '🎬', pista: { es: '¿Una peli o una serie?', en: 'A film or a series?' }, di: { es: 'Me da igual.', en: 'I don’t mind.' } },
        {
          emoji: '🕗',
          pista: { es: '¿A las ocho o a las nueve?', en: 'At eight or at nine?' },
          di: { es: 'Me da igual, tú eliges.', en: 'I don’t mind, you choose.' },
        },
        {
          emoji: '🪑',
          pista: { es: '¿Dentro o en la terraza?', en: 'Inside or on the terrace?' },
          di: { es: 'Me da igual, como quieras.', en: 'I don’t mind, whatever you like.' },
        },
      ],
      pregunta: {
        es: '¿Prefieres ir en metro o en taxi?',
        en: 'Would you rather go by metro or by taxi?',
        modelo: { es: 'Me da igual. ¿Y tú?', en: 'I don’t mind. And you?' },
      },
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
    {
      situacion: { es: 'Quieres decir que todos los días tomas el autobús.', en: 'You want to say that you take the bus every day.' },
      opciones: ['Acabo de tomar el autobús.', 'Suelo tomar el autobús.', 'Ya no tomo el autobús.'],
      ok: 1,
    },
    {
      situacion: { es: 'Llegaste a casa hace dos minutos.', en: 'You got home two minutes ago.' },
      opciones: ['Acabo de llegar a casa.', 'Estoy pensando en llegar a casa.', 'Me cuesta llegar a casa.'],
      ok: 0,
    },
    {
      situacion: { es: 'Vives lejos de tu país y te falta su comida.', en: 'You live far from your country and you miss its food.' },
      opciones: ['Me da igual la comida.', 'Pierdo la comida de mi país.', 'Echo de menos la comida de mi país.'],
      ok: 2,
    },
    {
      situacion: { es: 'Antes fumabas, ahora no.', en: 'You used to smoke, now you do not.' },
      opciones: ['No más fumo.', 'Ya no fumo.', 'Suelo fumar.'],
      ok: 1,
    },
    {
      situacion: {
        es: 'Te preguntan: «¿Cine o teatro?». Las dos cosas te parecen bien.',
        en: 'Someone asks you: «Cinema or theatre?». Both are fine with you.',
      },
      opciones: ['Me da igual.', 'Me encanta.', 'Tengo que.'],
      ok: 0,
    },
    {
      situacion: { es: 'Es viernes y quieres ir a la playa.', en: 'It is Friday and you want to go to the beach.' },
      opciones: ['Me siento como ir a la playa.', 'Tengo ganas de ir a la playa.', 'Acabo de ir a la playa.'],
      ok: 1,
    },
    {
      situacion: { es: 'Para ti es difícil hablar por teléfono en español.', en: 'Talking on the phone in Spanish is hard for you.' },
      opciones: ['Me cuesta hablar por teléfono.', 'Me encanta hablar por teléfono.', 'Ya no hablo por teléfono.'],
      ok: 0,
    },
    {
      situacion: { es: 'Sales de casa en este mismo momento.', en: 'You are leaving home right this moment.' },
      opciones: ['Suelo salir de casa.', 'Estoy a punto de salir de casa.', 'Echo de menos salir de casa.'],
      ok: 1,
    },
  ],
  tareas: [
    {
      icon: '🙋',
      titulo: { es: 'Tu vida en seis frases', en: 'Your life in six sentences' },
      escena: {
        es: 'Preséntate al profe con seis plantillas distintas. Todo tiene que ser verdad.',
        en: 'Introduce yourself to the teacher with six different frames. Everything must be true.',
      },
      usa: ['Suelo ___', 'Me encanta ___', 'Me cuesta ___', 'Echo de menos ___'],
    },
    {
      icon: '🔮',
      titulo: { es: 'Planes y ganas', en: 'Plans and wishes' },
      escena: {
        es: 'Cuenta tres planes para este año: uno seguro, uno que piensas y uno que es solo un deseo.',
        en: 'Talk about three plans for this year: one certain, one you are considering and one that is just a wish.',
      },
      usa: ['Tengo que ___', 'Estoy pensando en ___', 'Tengo ganas de ___'],
    },
    {
      icon: '🕵️',
      titulo: { es: '¿Verdad o mentira?', en: 'True or false?' },
      escena: {
        es: 'Di cinco frases sobre ti con las plantillas: cuatro verdaderas y una falsa. El profe adivina cuál es la mentira. Después cambien.',
        en: 'Say five sentences about yourself with the frames: four true and one false. The teacher guesses the lie. Then swap.',
      },
      usa: ['Ya no ___', 'Acabo de ___', 'Lo que más me gusta es ___', 'Estoy a punto de ___'],
    },
  ],
  preguntas: [
    {
      es: '¿Qué comida tienes ganas de probar?',
      en: 'What food are you dying to try?',
      chunk: 'Tengo ganas de ___',
      modelo: { es: 'Tengo ganas de probar la comida peruana.', en: 'I’m dying to try Peruvian food.' },
    },
    {
      es: '¿Qué es lo que más te gusta de tu casa?',
      en: 'What do you like most about your home?',
      chunk: 'Lo que más me gusta es ___',
      modelo: { es: 'Lo que más me gusta es la cocina.', en: 'What I like most is the kitchen.' },
    },
    {
      es: '¿Qué sueles hacer antes de dormir?',
      en: 'What do you usually do before bed?',
      chunk: 'Suelo ___',
      modelo: { es: 'Suelo leer un poco.', en: 'I usually read a bit.' },
    },
    {
      es: '¿Qué acabas de hacer antes de la clase?',
      en: 'What have you just done before class?',
      chunk: 'Acabo de ___',
      modelo: { es: 'Acabo de tomar un café.', en: 'I’ve just had a coffee.' },
    },
    {
      es: '¿Qué te cuesta hacer por la mañana?',
      en: 'What do you find hard to do in the morning?',
      chunk: 'Me cuesta ___',
      modelo: { es: 'Me cuesta salir de la cama.', en: 'I find it hard to get out of bed.' },
    },
    {
      es: '¿A quién echas de menos?',
      en: 'Who do you miss?',
      chunk: 'Echo de menos ___',
      modelo: { es: 'Echo de menos a mi hermano.', en: 'I miss my brother.' },
    },
    {
      es: '¿Qué estás pensando en cambiar en tu vida?',
      en: 'What are you thinking of changing in your life?',
      chunk: 'Estoy pensando en ___',
      modelo: { es: 'Estoy pensando en hacer más deporte.', en: 'I’m thinking of doing more sport.' },
    },
    {
      es: '¿Qué tienes que hacer mañana?',
      en: 'What do you have to do tomorrow?',
      chunk: 'Tengo que ___',
      modelo: { es: 'Tengo que ir al médico.', en: 'I have to go to the doctor.' },
    },
    {
      es: '¿Qué cosa ya no haces?',
      en: 'What don’t you do anymore?',
      chunk: 'Ya no ___',
      modelo: { es: 'Ya no veo la tele.', en: 'I don’t watch TV anymore.' },
    },
    {
      es: '¿En qué cosas dices «me da igual»?',
      en: 'About what things do you say «I don’t mind»?',
      chunk: 'Me da igual.',
      modelo: { es: 'En la ropa: el color me da igual.', en: 'With clothes: I don’t mind the colour.' },
    },
  ],
  bloques: [
    {
      despues: 3,
      titulo: { es: 'Una cena con amigos', en: 'Dinner with friends' },
      escena: {
        es: 'Marta y Leo se ponen al día. Lee en parejas y toca cada frase para ver el chunk.',
        en: 'Marta and Leo catch up. Read in pairs and tap each line to see the chunk.',
      },
      voces: { Marta: 'f', Leo: 'm' },
      lineas: [
        { quien: 'Marta', es: 'Leo, ¿qué tal la vida en Barcelona?', en: 'Leo, how is life in Barcelona?' },
        {
          quien: 'Leo',
          es: '¡Genial! [[Me encanta]] el barrio. [[Lo que más me gusta es]] el mar.',
          en: 'Great! I love the neighbourhood. What I like most is the sea.',
        },
        { quien: 'Marta', es: '¡Qué bien! ¿Y el trabajo?', en: 'How great! And work?' },
        {
          quien: 'Leo',
          es: 'Bien, pero [[estoy pensando en]] cambiar. [[Tengo ganas de]] algo nuevo.',
          en: 'Fine, but I’m thinking of changing. I feel like something new.',
        },
      ],
    },
    {
      despues: 7,
      titulo: { es: 'Al teléfono', en: 'On the phone' },
      escena: { es: 'Marta llama a Leo. Lee en parejas y toca cada frase.', en: 'Marta calls Leo. Read in pairs and tap each line.' },
      voces: { Marta: 'f', Leo: 'm' },
      lineas: [
        { quien: 'Marta', es: '¿Te llamo en mal momento?', en: 'Am I calling at a bad time?' },
        { quien: 'Leo', es: 'No, no. [[Acabo de]] llegar a casa.', en: 'No, no. I’ve just got home.' },
        { quien: 'Marta', es: '¿Y qué tal en la ciudad nueva?', en: 'And how is the new city?' },
        {
          quien: 'Leo',
          es: 'Bien… pero [[me cuesta]] hacer amigos. [[Echo de menos]] a mi gente.',
          en: 'Fine… but I find it hard to make friends. I miss my people.',
        },
        { quien: 'Marta', es: 'Es normal. ¿Y qué haces por las tardes?', en: 'That’s normal. And what do you do in the afternoons?' },
        { quien: 'Leo', es: '[[Suelo]] correr en la playa.', en: 'I usually go running on the beach.' },
      ],
    },
    {
      despues: 11,
      titulo: { es: 'Planes para el viernes', en: 'Plans for Friday' },
      escena: {
        es: 'Marta y Leo quedan para cenar. Lee en parejas y toca cada frase.',
        en: 'Marta and Leo arrange dinner. Read in pairs and tap each line.',
      },
      voces: { Marta: 'f', Leo: 'm' },
      lineas: [
        { quien: 'Marta', es: '¿Cenamos el viernes? ¿Pizza o sushi?', en: 'Shall we have dinner on Friday? Pizza or sushi?' },
        { quien: 'Leo', es: '[[Me da igual.]] ¡Pero [[ya no]] como carne!', en: 'I don’t mind. But I don’t eat meat anymore!' },
        { quien: 'Marta', es: 'Vale, sushi vegetal. Uy, [[tengo que]] irme.', en: 'OK, veggie sushi. Oops, I have to go.' },
        { quien: 'Leo', es: 'Yo también: [[estoy a punto de]] entrar al cine.', en: 'Me too: I’m about to go into the cinema.' },
      ],
    },
  ],
  siguiente: {
    es: 'Próxima clase: «Chunks 3 · Combinaciones que suenan nativas», los verbos que van con cada palabra.',
    en: 'Next class: «Chunks 3 · Combinations that sound native», the verbs that go with each word.',
  },
};
