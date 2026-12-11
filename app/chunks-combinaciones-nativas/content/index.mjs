// «Learn with Chunks» 3 · Combinaciones que suenan nativas (ID 300, A2–B1): verb + noun
// collocations, where translating from English picks the wrong verb.
export const CONTENT = {
  serie: { es: 'Learn with Chunks', en: 'Learn with Chunks' },
  numero: 3,
  titulo: { es: 'Combinaciones que suenan nativas', en: 'Combinations that sound native' },
  lema: {
    es: '12 parejas fijas de verbo + palabra. Si traduces, eliges mal el verbo.',
    en: '12 fixed verb + word pairs. If you translate, you pick the wrong verb.',
  },
  nivel: 'A2–B1',
  duracion: '45–60 min',
  idea: {
    es: 'En inglés «make a decision», en español «tomar una decisión». Cada palabra tiene su verbo: aprende la pareja entera y no tendrás que pensar.',
    en: 'In English «make a decision», in Spanish «tomar una decisión». Every word has its own verb: learn the whole pair and you will not have to think.',
  },
  dialogo: {
    titulo: { es: 'Un sábado que salió al revés', en: 'A Saturday that went wrong' },
    escena: {
      es: 'Valeria le cuenta a su compañero Julián su fin de semana. Escucha primero sin leer. Después, otra vez, con los chunks marcados.',
      en: 'Valeria tells her colleague Julián about her weekend. Listen first without reading. Then again, with the chunks marked.',
    },
    voces: { 'Julián': 'm', Valeria: 'f' },
    lineas: [
      { quien: 'Julián', es: '¿Y qué tal el sábado? ¿[[Lo pasaste bien]]?', en: 'So how was Saturday? Did you have a good time?' },
      {
        quien: 'Valeria',
        es: 'Al final sí, pero empezó fatal. [[Tenía prisa]] y se me fue el autobús.',
        en: 'In the end yes, but it started terribly. I was in a hurry and missed the bus.',
      },
      { quien: 'Julián', es: '¿Adónde ibas?', en: 'Where were you going?' },
      {
        quien: 'Valeria',
        es: 'Al cumpleaños de mi prima. [[Cumplía]] treinta años. Llegué tarde y tuve que [[pedir perdón]] a todos.',
        en: 'To my cousin’s birthday. She was turning thirty. I arrived late and had to apologise to everyone.',
      },
      { quien: 'Julián', es: 'Bueno, no es grave.', en: 'Well, it is not serious.' },
      {
        quien: 'Valeria',
        es: 'Espera. Después, en el restaurante, [[hicimos cola]] una hora.',
        en: 'Wait. Then, at the restaurant, we stood in line for an hour.',
      },
      { quien: 'Julián', es: '¡Una hora!', en: 'An hour!' },
      {
        quien: 'Valeria',
        es: 'Y al pagar [[me di cuenta de]] que no tenía la cartera. Mi prima me [[echó una mano]].',
        en: 'And when paying I realised I did not have my wallet. My cousin gave me a hand.',
      },
      { quien: 'Julián', es: 'Ja, ja. ¿Y después?', en: 'Ha ha. And then?' },
      {
        quien: 'Valeria',
        es: 'Después [[dimos un paseo]] por el río y ahí [[tomé una decisión]]: ¡este año aprendo a organizarme!',
        en: 'Then we took a walk along the river and there I made a decision: this year I learn to get organised!',
      },
      {
        quien: 'Julián',
        es: '[[Tienes razón]]. Pero [[presta atención]] al autobús, ¿eh?',
        en: 'You are right. But pay attention to the bus, OK?',
      },
      {
        quien: 'Valeria',
        es: 'Ja, ja. Y tú, ¿me quieres [[hacer una pregunta]]? Ya sé cuál…',
        en: 'Ha ha. And you, do you want to ask me a question? I know which one…',
      },
    ],
  },
  chunks: [
    {
      es: 'tomar una decisión',
      en: 'to make a decision',
      uso: { es: 'Con «decisión» el verbo es «tomar», no «hacer».', en: 'With «decisión» the verb is «tomar», not «hacer».' },
      ejemplos: [
        { es: 'Tengo que tomar una decisión hoy.', en: 'I have to make a decision today.' },
        { es: 'Tomé la decisión de mudarme.', en: 'I made the decision to move.' },
      ],
      ojo: {
        mal: 'hacer una decisión',
        por: {
          es: 'Es el inglés «make» traducido. En español las decisiones se toman.',
          en: 'It is English «make» translated. In Spanish decisions are «taken».',
        },
      },
      practica: [
        {
          emoji: '🤔',
          pista: { es: 'Dudas entre dos trabajos.', en: 'You can’t choose between two jobs.' },
          di: { es: 'Tengo que tomar una decisión.', en: 'I have to make a decision.' },
        },
        {
          emoji: '✅',
          pista: { es: 'Ya elegiste.', en: 'You have already chosen.' },
          di: { es: 'Ya tomé una decisión.', en: 'I’ve made a decision.' },
        },
        {
          emoji: '👔',
          pista: { es: 'Tu jefe decide mañana.', en: 'Your boss decides tomorrow.' },
          di: { es: 'Mi jefe va a tomar una decisión mañana.', en: 'My boss is going to make a decision tomorrow.' },
        },
        {
          emoji: '😰',
          pista: { es: 'Decidir te parece muy difícil.', en: 'Deciding seems very hard to you.' },
          di: { es: 'Me cuesta tomar decisiones.', en: 'I find it hard to make decisions.' },
        },
      ],
      pregunta: {
        es: '¿Te mudas o te quedas?',
        en: 'Are you moving or staying?',
        modelo: { es: 'Todavía no sé. Tengo que tomar una decisión.', en: 'I don’t know yet. I have to make a decision.' },
      },
    },
    {
      es: 'hacer una pregunta',
      en: 'to ask a question',
      uso: {
        es: 'Las preguntas se hacen. «Preguntar» va solo, sin «una pregunta».',
        en: 'Questions are «made». «Preguntar» goes alone, without «una pregunta».',
      },
      ejemplos: [
        { es: '¿Te puedo hacer una pregunta?', en: 'Can I ask you a question?' },
        { es: 'Los alumnos hacen muchas preguntas.', en: 'The students ask a lot of questions.' },
      ],
      ojo: {
        mal: 'preguntar una pregunta',
        por: {
          es: 'Repite la idea dos veces. Di «hacer una pregunta» o solo «preguntar».',
          en: 'It says the same thing twice. Say «hacer una pregunta» or just «preguntar».',
        },
      },
      practica: [
        {
          emoji: '🙋',
          pista: { es: 'En clase, levantas la mano.', en: 'In class, you raise your hand.' },
          di: { es: '¿Puedo hacer una pregunta?', en: 'Can I ask a question?' },
        },
        {
          emoji: '📞',
          pista: { es: 'Llamas al banco.', en: 'You call the bank.' },
          di: { es: 'Hola, quería hacer una pregunta.', en: 'Hello, I wanted to ask a question.' },
        },
        {
          emoji: '🧑‍🏫',
          pista: { es: 'Tus alumnos preguntan mucho.', en: 'Your students ask a lot.' },
          di: { es: 'Mis alumnos hacen muchas preguntas.', en: 'My students ask lots of questions.' },
        },
        {
          emoji: '🎤',
          pista: { es: 'En la entrevista te preguntaron algo difícil.', en: 'In the interview they asked you something hard.' },
          di: { es: 'Me hicieron una pregunta difícil.', en: 'They asked me a difficult question.' },
        },
      ],
      pregunta: { es: '¿Alguna duda?', en: 'Any questions?', modelo: { es: 'Sí, ¿puedo hacer una pregunta?', en: 'Yes, can I ask a question?' } },
    },
    {
      es: 'tener razón',
      en: 'to be right',
      uso: { es: 'En español la razón se tiene, no se «está».', en: 'In Spanish you «have» reason, you do not «are» it.' },
      ejemplos: [
        { es: 'Tienes razón, perdona.', en: 'You are right, sorry.' },
        { es: 'Al final, mi madre tenía razón.', en: 'In the end, my mother was right.' },
      ],
      ojo: {
        mal: 'estar correcto',
        por: {
          es: 'Para personas se dice «tener razón». «Correcto» es para respuestas: «la respuesta es correcta».',
          en: 'For people say «tener razón». «Correcto» is for answers: «la respuesta es correcta».',
        },
      },
      practica: [
        {
          emoji: '👍',
          pista: { es: 'Tu amiga dice algo correcto.', en: 'Your friend says something correct.' },
          di: { es: 'Tienes razón.', en: 'You’re right.' },
        },
        { emoji: '😅', pista: { es: 'Tú estabas equivocado.', en: 'You were wrong.' }, di: { es: 'Vale, tienes razón.', en: 'OK, you’re right.' } },
        {
          emoji: '👩',
          pista: { es: 'Tu madre siempre acierta.', en: 'Your mother is always right.' },
          di: { es: 'Mi madre siempre tiene razón.', en: 'My mother is always right.' },
        },
        {
          emoji: '🤝',
          pista: { es: 'Los dos aciertan un poco.', en: 'You are both a little right.' },
          di: { es: 'Los dos tenemos razón.', en: 'We’re both right.' },
        },
      ],
      pregunta: {
        es: 'Hace frío. Lleva una chaqueta.',
        en: 'It’s cold. Take a jacket.',
        modelo: { es: 'Tienes razón, gracias.', en: 'You’re right, thanks.' },
      },
    },
    {
      es: 'tener prisa',
      en: 'to be in a hurry',
      uso: { es: 'Otro «tener» donde el inglés usa «to be».', en: 'Another «tener» where English uses «to be».' },
      ejemplos: [
        { es: 'Perdona, tengo prisa.', en: 'Sorry, I am in a hurry.' },
        { es: 'No tengas prisa, hay tiempo.', en: 'Do not rush, there is time.' },
      ],
      ojo: {
        mal: 'estar en prisa',
        por: {
          es: 'Es «to be in a hurry» palabra por palabra. Se dice «tengo prisa» (en América también «estoy apurado»).',
          en: 'It is «to be in a hurry» word by word. Say «tengo prisa» (in Latin America also «estoy apurado»).',
        },
      },
      practica: [
        {
          emoji: '🏃',
          pista: { es: 'Llegas tarde al trabajo.', en: 'You are late for work.' },
          di: { es: 'Perdón, tengo prisa.', en: 'Sorry, I’m in a hurry.' },
        },
        {
          emoji: '🚕',
          pista: { es: 'Hablas con el taxista.', en: 'You talk to the taxi driver.' },
          di: { es: 'Tengo un poco de prisa.', en: 'I’m in a bit of a hurry.' },
        },
        {
          emoji: '🐢',
          pista: { es: 'Tu amigo camina muy lento.', en: 'Your friend walks very slowly.' },
          di: { es: 'Vamos, que tengo prisa.', en: 'Come on, I’m in a hurry.' },
        },
        {
          emoji: '😌',
          pista: { es: 'Hoy tienes mucho tiempo.', en: 'Today you have lots of time.' },
          di: { es: 'Tranquilo, no tengo prisa.', en: 'Relax, I’m not in a hurry.' },
        },
      ],
      pregunta: {
        es: '¿Tomamos un café?',
        en: 'Shall we have a coffee?',
        modelo: { es: 'Hoy no puedo, tengo prisa.', en: 'I can’t today, I’m in a hurry.' },
      },
    },
    {
      es: 'echar una mano',
      en: 'to give / lend a hand',
      uso: {
        es: 'Ayudar, en la charla de todos los días. Muy común con «me»: «¿me echas una mano?».',
        en: 'To help, in everyday talk. Very common with «me»: «¿me echas una mano?».',
      },
      ejemplos: [
        { es: '¿Me echas una mano con la mudanza?', en: 'Can you give me a hand with the move?' },
        { es: 'Mi vecino siempre me echa una mano.', en: 'My neighbour always gives me a hand.' },
      ],
      practica: [
        {
          emoji: '📦',
          pista: { es: 'Tu vecino lleva muchas cajas.', en: 'Your neighbour is carrying lots of boxes.' },
          di: { es: '¿Te echo una mano?', en: 'Shall I give you a hand?' },
        },
        {
          emoji: '🍳',
          pista: { es: 'Cocinas para veinte personas.', en: 'You are cooking for twenty people.' },
          di: { es: '¿Me echas una mano?', en: 'Can you give me a hand?' },
        },
        {
          emoji: '🧳',
          pista: { es: 'Tu amiga se muda el sábado.', en: 'Your friend is moving on Saturday.' },
          di: { es: 'Te echo una mano con la mudanza.', en: 'I’ll give you a hand with the move.' },
        },
        {
          emoji: '🙏',
          pista: { es: 'Alguien te ayudó mucho.', en: 'Someone helped you a lot.' },
          di: { es: 'Gracias por echarme una mano.', en: 'Thanks for giving me a hand.' },
        },
      ],
      pregunta: {
        es: 'Uf, esta maleta pesa mucho.',
        en: 'Ugh, this suitcase is really heavy.',
        modelo: { es: '¿Te echo una mano?', en: 'Shall I give you a hand?' },
      },
    },
    {
      es: 'darse cuenta de ___',
      en: 'to realise …',
      uso: {
        es: 'Para cuando de repente entiendes algo. Después va «de» + algo o «de que» + frase.',
        en: 'For when you suddenly understand something. «de» + something or «de que» + sentence comes after it.',
      },
      ejemplos: [
        { es: 'Me di cuenta de que no tenía las llaves.', en: 'I realised I did not have my keys.' },
        { es: '¿Te diste cuenta del error?', en: 'Did you notice the mistake?' },
      ],
      ojo: {
        mal: 'realizar que',
        por: {
          es: '«Realizar» es hacer o llevar a cabo («realizar un proyecto»). Para «to realise»: «darse cuenta».',
          en: '«Realizar» means to carry out («realizar un proyecto»). For «to realise»: «darse cuenta».',
        },
      },
      huecos: [
        { es: 'que era tarde', en: 'I realised it was late.' },
        { es: 'mi error', en: 'I realised my mistake.' },
        { es: 'que nadie escuchaba', en: 'I realised nobody was listening.' },
      ],
      practica: [
        {
          emoji: '⏰',
          pista: { es: 'Miras la hora: es tardísimo.', en: 'You check the time: it’s really late.' },
          di: { es: 'Me di cuenta de que era tarde.', en: 'I realised it was late.' },
        },
        {
          emoji: '❌',
          pista: { es: 'Ves tu error en el correo.', en: 'You see your mistake in the email.' },
          di: { es: 'Me di cuenta de mi error.', en: 'I realised my mistake.' },
        },
        {
          emoji: '🔑',
          pista: { es: 'En la puerta, no tienes las llaves.', en: 'At the door, you don’t have your keys.' },
          di: { es: 'Me di cuenta de que no tenía las llaves.', en: 'I realised I didn’t have my keys.' },
        },
        {
          emoji: '🙉',
          pista: { es: 'Hablas y nadie escucha.', en: 'You talk and nobody listens.' },
          di: { es: 'Me di cuenta de que nadie escuchaba.', en: 'I realised nobody was listening.' },
        },
      ],
      pregunta: {
        es: '¿Por qué volviste a casa?',
        en: 'Why did you go back home?',
        modelo: { es: 'Porque me di cuenta de que no tenía el móvil.', en: 'Because I realised I didn’t have my phone.' },
      },
    },
    {
      es: 'pasarlo bien',
      en: 'to have a good time',
      uso: { es: 'Para decir que te divertiste. También «pasarlo mal».', en: 'To say you enjoyed yourself. Also «pasarlo mal» for a bad time.' },
      ejemplos: [
        { es: '¡Lo pasamos genial en la fiesta!', en: 'We had a great time at the party!' },
        { es: '¡Que lo pases bien!', en: 'Have a good time!' },
      ],
      ojo: {
        mal: 'tener un buen tiempo',
        por: {
          es: '«Buen tiempo» en español es el clima: «hace buen tiempo». Para divertirte: «pasarlo bien».',
          en: '«Buen tiempo» in Spanish is the weather: «hace buen tiempo». For enjoying yourself: «pasarlo bien».',
        },
      },
      practica: [
        {
          emoji: '🎉',
          pista: { es: 'La fiesta fue genial.', en: 'The party was great.' },
          di: { es: 'Lo pasamos muy bien.', en: 'We had a great time.' },
        },
        {
          emoji: '👋',
          pista: { es: 'Tu amiga va a un concierto.', en: 'Your friend is going to a concert.' },
          di: { es: '¡Que lo pases bien!', en: 'Have a good time!' },
        },
        {
          emoji: '🏖️',
          pista: { es: 'Tus vacaciones fueron increíbles.', en: 'Your holiday was amazing.' },
          di: { es: 'Lo pasé genial.', en: 'I had a brilliant time.' },
        },
        {
          emoji: '😐',
          pista: { es: 'La cena fue aburrida.', en: 'The dinner was boring.' },
          di: { es: 'No lo pasé muy bien.', en: 'I didn’t have a very good time.' },
        },
      ],
      pregunta: {
        es: '¿Qué tal la boda de tu prima?',
        en: 'How was your cousin’s wedding?',
        modelo: { es: '¡Lo pasamos muy bien! Bailamos toda la noche.', en: 'We had a great time! We danced all night.' },
      },
    },
    {
      es: 'dar un paseo',
      en: 'to go for a walk',
      uso: { es: 'Los paseos se dan. Es caminar sin prisa, por placer.', en: 'Walks are «given». It means walking slowly, for pleasure.' },
      ejemplos: [
        { es: '¿Damos un paseo por el parque?', en: 'Shall we go for a walk in the park?' },
        { es: 'Después de cenar suelo dar un paseo.', en: 'After dinner I usually go for a walk.' },
      ],
      ojo: {
        mal: 'tomar un paseo',
        por: { es: 'Es el inglés «take a walk». En español: «dar un paseo».', en: 'It is English «take a walk». In Spanish: «dar un paseo».' },
      },
      practica: [
        {
          emoji: '🌳',
          pista: { es: 'Domingo y hace buen tiempo.', en: 'Sunday and the weather is nice.' },
          di: { es: '¿Damos un paseo?', en: 'Shall we go for a walk?' },
        },
        {
          emoji: '🐕',
          pista: { es: 'Sales con tu perro cada tarde.', en: 'You go out with your dog every afternoon.' },
          di: { es: 'Doy un paseo con mi perro.', en: 'I go for a walk with my dog.' },
        },
        {
          emoji: '🌙',
          pista: { es: 'Después de cenar, salen un rato.', en: 'After dinner, you go out for a while.' },
          di: { es: 'Después de cenar, damos un paseo.', en: 'After dinner, we go for a walk.' },
        },
        {
          emoji: '🏖️',
          pista: { es: 'Ayer caminaste por la playa.', en: 'Yesterday you walked along the beach.' },
          di: { es: 'Ayer di un paseo por la playa.', en: 'Yesterday I went for a walk on the beach.' },
        },
      ],
      pregunta: {
        es: '¿Qué haces después de comer?',
        en: 'What do you do after lunch?',
        modelo: { es: 'Suelo dar un paseo corto.', en: 'I usually go for a short walk.' },
      },
    },
    {
      es: 'hacer cola',
      en: 'to queue / stand in line',
      uso: {
        es: 'Esperar tu turno detrás de otras personas. En América también se dice «hacer fila».',
        en: 'To wait your turn behind other people. In Latin America people also say «hacer fila».',
      },
      ejemplos: [
        { es: 'Hicimos cola media hora para entrar.', en: 'We queued for half an hour to get in.' },
        { es: 'Hay que hacer fila en el banco.', en: 'You have to stand in line at the bank.' },
      ],
      practica: [
        {
          emoji: '🏦',
          pista: { es: 'En el banco hay mucha gente.', en: 'There are lots of people at the bank.' },
          di: { es: 'Hay que hacer cola.', en: 'You have to queue.' },
        },
        {
          emoji: '🎟️',
          pista: { es: 'Para el concierto esperaron una hora.', en: 'You waited an hour for the concert.' },
          di: { es: 'Hicimos cola una hora.', en: 'We queued for an hour.' },
        },
        {
          emoji: '🙄',
          pista: { es: 'Alguien no espera su turno.', en: 'Someone doesn’t wait their turn.' },
          di: { es: 'Oiga, aquí se hace cola.', en: 'Excuse me, there’s a queue here.' },
        },
        {
          emoji: '🍦',
          pista: { es: 'Una heladería muy famosa.', en: 'A very famous ice-cream shop.' },
          di: { es: 'Allí siempre hay que hacer cola.', en: 'There you always have to queue.' },
        },
      ],
      pregunta: {
        es: '¿Por qué llegas tan tarde?',
        en: 'Why are you so late?',
        modelo: { es: 'Tuve que hacer cola en el súper.', en: 'I had to queue at the supermarket.' },
      },
    },
    {
      es: 'pedir perdón',
      en: 'to apologise / say sorry',
      uso: { es: 'Para disculparte en serio. También «pedir disculpas».', en: 'To apologise seriously. Also «pedir disculpas».' },
      ejemplos: [
        { es: 'Te pido perdón por lo de ayer.', en: 'I apologise for yesterday.' },
        { es: 'Tienes que pedirle perdón.', en: 'You have to say sorry to her.' },
      ],
      ojo: {
        mal: 'apologizar',
        por: {
          es: 'Esa palabra no existe en español. Di «pedir perdón» o «disculparse».',
          en: 'That word does not exist in Spanish. Say «pedir perdón» or «disculparse».',
        },
      },
      practica: [
        {
          emoji: '😔',
          pista: { es: 'Hiciste algo mal a tu amigo.', en: 'You did something wrong to your friend.' },
          di: { es: 'Te pido perdón.', en: 'I’m sorry.' },
        },
        {
          emoji: '🧒',
          pista: { es: 'Tu hijo empujó a su hermana.', en: 'Your son pushed his sister.' },
          di: { es: 'Pide perdón a tu hermana.', en: 'Say sorry to your sister.' },
        },
        {
          emoji: '🙅',
          pista: { es: 'Una persona nunca dice «perdón».', en: 'Someone never says «sorry».' },
          di: { es: 'Nunca pide perdón.', en: 'He never apologises.' },
        },
        {
          emoji: '📩',
          pista: { es: 'Escribes un mensaje después de una pelea.', en: 'You write a message after a fight.' },
          di: { es: 'Te escribo para pedirte perdón.', en: 'I’m writing to say sorry.' },
        },
      ],
      pregunta: {
        es: 'Ayer no viniste a mi fiesta.',
        en: 'You didn’t come to my party yesterday.',
        modelo: { es: 'Lo sé, te pido perdón.', en: 'I know, I’m sorry.' },
      },
    },
    {
      es: 'cumplir ___ años',
      en: 'to turn … (years old)',
      uso: {
        es: 'Para el cumpleaños: los años se cumplen. Pon el número en el hueco.',
        en: 'For birthdays: years are «fulfilled». Put the number in the gap.',
      },
      ejemplos: [
        { es: 'Mañana cumplo treinta años.', en: 'I turn thirty tomorrow.' },
        { es: '¿Cuántos años cumples?', en: 'How old are you turning?' },
      ],
      ojo: {
        mal: 'Mañana tengo mi cumpleaños de treinta',
        por: {
          es: 'Se entiende, pero suena a traducción. Lo natural: «Mañana cumplo treinta años».',
          en: 'It is understood, but sounds translated. The natural way: «Mañana cumplo treinta años».',
        },
      },
      huecos: [
        { es: 'veinte', en: 'to turn twenty' },
        { es: 'cuarenta', en: 'to turn forty' },
        { es: 'cien', en: 'to turn a hundred' },
      ],
      practica: [
        {
          emoji: '🎂',
          pista: { es: 'Mañana es tu cumpleaños: 30.', en: 'Tomorrow is your birthday: 30.' },
          di: { es: 'Mañana cumplo treinta años.', en: 'Tomorrow I turn thirty.' },
        },
        {
          emoji: '👵',
          pista: { es: 'Tu abuela llega a los 90.', en: 'Your grandmother reaches 90.' },
          di: { es: 'Mi abuela cumple noventa años.', en: 'My grandmother is turning ninety.' },
        },
        {
          emoji: '🎈',
          pista: { es: 'Tu hijo tiene fiesta: 5 años el sábado.', en: 'Your son has a party: 5 on Saturday.' },
          di: { es: 'Mi hijo cumple cinco años el sábado.', en: 'My son turns five on Saturday.' },
        },
        {
          emoji: '🥳',
          pista: { es: 'El año pasado tu hermano llegó a los 40.', en: 'Last year your brother reached 40.' },
          di: { es: 'El año pasado mi hermano cumplió cuarenta.', en: 'Last year my brother turned forty.' },
        },
      ],
      pregunta: {
        es: '¿Cuándo es tu cumpleaños?',
        en: 'When is your birthday?',
        modelo: { es: 'En mayo. Voy a cumplir treinta y cinco años.', en: 'In May. I’m going to turn thirty-five.' },
      },
    },
    {
      es: 'prestar atención',
      en: 'to pay attention',
      uso: {
        es: 'La atención se presta. Muy usado por profes y en avisos.',
        en: 'Attention is «lent». Very common with teachers and in announcements.',
      },
      ejemplos: [
        { es: 'Presta atención, es importante.', en: 'Pay attention, it is important.' },
        { es: 'No presté atención a la hora.', en: 'I did not pay attention to the time.' },
      ],
      ojo: {
        mal: 'pagar atención',
        por: {
          es: '«Pagar» es solo con dinero. Para la atención: «prestar atención».',
          en: '«Pagar» is only for money. For attention: «prestar atención».',
        },
      },
      practica: [
        {
          emoji: '👂',
          pista: { es: 'El profesor explica algo importante.', en: 'The teacher explains something important.' },
          di: { es: 'Presta atención, por favor.', en: 'Pay attention, please.' },
        },
        {
          emoji: '📱',
          pista: { es: 'Tu amigo mira el móvil mientras hablas.', en: 'Your friend looks at their phone while you talk.' },
          di: { es: 'No me prestas atención.', en: 'You’re not paying attention to me.' },
        },
        {
          emoji: '🚦',
          pista: { es: 'Conduces por una calle con niños.', en: 'You drive down a street with children.' },
          di: { es: 'Hay que prestar atención.', en: 'You have to pay attention.' },
        },
        {
          emoji: '📝',
          pista: { es: 'Ayer en clase escuchaste todo.', en: 'Yesterday in class you listened to everything.' },
          di: { es: 'Presté mucha atención en clase.', en: 'I paid a lot of attention in class.' },
        },
      ],
      pregunta: {
        es: '¿Por qué no entiendes la película?',
        en: 'Why don’t you understand the film?',
        modelo: { es: 'Porque no presté atención al principio.', en: 'Because I didn’t pay attention at the beginning.' },
      },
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
    {
      situacion: { es: 'Llevas semanas dudando y por fin eliges.', en: 'You have been hesitating for weeks and you finally choose.' },
      opciones: ['Hice una decisión.', 'Tomé una decisión.', 'Di una decisión.'],
      ok: 1,
    },
    {
      situacion: { es: 'Quieres preguntar algo al profe.', en: 'You want to ask the teacher something.' },
      opciones: ['¿Puedo preguntar una pregunta?', '¿Puedo tomar una pregunta?', '¿Puedo hacer una pregunta?'],
      ok: 2,
    },
    {
      situacion: { es: 'Tu amigo dice algo y estás de acuerdo.', en: 'Your friend says something and you agree.' },
      opciones: ['Tienes razón.', 'Estás correcto.', 'Haces razón.'],
      ok: 0,
    },
    {
      situacion: { es: 'Fuiste a una fiesta y te divertiste mucho.', en: 'You went to a party and had a lot of fun.' },
      opciones: ['Tuve un buen tiempo.', 'Lo pasé muy bien.', 'Hice un buen tiempo.'],
      ok: 1,
    },
    {
      situacion: { es: 'Llegas tarde a una reunión importante.', en: 'You are late for an important meeting.' },
      opciones: ['Estoy en prisa.', 'Hago prisa.', 'Tengo prisa.'],
      ok: 2,
    },
    {
      situacion: { es: 'Ves que olvidaste el teléfono en casa.', en: 'You notice you left your phone at home.' },
      opciones: [
        'Me di cuenta de que no tenía el teléfono.',
        'Realicé que no tenía el teléfono.',
        'Presté que no tenía el teléfono.',
      ],
      ok: 0,
    },
    {
      situacion: { es: 'Necesitas ayuda para mover un sofá.', en: 'You need help to move a sofa.' },
      opciones: ['¿Me das un paseo?', '¿Me echas una mano?', '¿Me pides perdón?'],
      ok: 1,
    },
    {
      situacion: { es: 'El profe pide concentración.', en: 'The teacher asks for concentration.' },
      opciones: ['Paguen atención.', 'Hagan atención.', 'Presten atención.'],
      ok: 2,
    },
  ],
  tareas: [
    {
      icon: '🎬',
      titulo: { es: 'Mi peor día', en: 'My worst day' },
      escena: {
        es: 'Cuenta un día en que todo salió mal (real o inventado). El profe pregunta y tú respondes usando las parejas.',
        en: 'Tell the story of a day when everything went wrong (real or invented). The teacher asks and you answer using the pairs.',
      },
      usa: ['tener prisa', 'hacer cola', 'darse cuenta de ___', 'pedir perdón'],
    },
    {
      icon: '🤝',
      titulo: { es: 'El vecino nuevo', en: 'The new neighbour' },
      escena: {
        es: 'El profe es tu vecino nuevo y necesita ayuda. Ofrece ayuda, haz preguntas y propón un plan para el fin de semana.',
        en: 'The teacher is your new neighbour and needs help. Offer help, ask questions and suggest a plan for the weekend.',
      },
      usa: ['echar una mano', 'hacer una pregunta', 'dar un paseo', 'pasarlo bien'],
    },
    {
      icon: '⚖️',
      titulo: { es: 'La gran decisión', en: 'The big decision' },
      escena: {
        es: 'Tienes que elegir entre dos trabajos en dos países. Explica tus dudas; el profe opina y tú respondes.',
        en: 'You must choose between two jobs in two countries. Explain your doubts; the teacher gives an opinion and you respond.',
      },
      usa: ['tomar una decisión', 'tener razón', 'prestar atención', 'cumplir ___ años'],
    },
  ],
  preguntas: [
    {
      es: '¿Qué decisión importante tomaste este año?',
      en: 'What important decision did you make this year?',
      chunk: 'tomar una decisión',
      modelo: { es: 'Tomé la decisión de cambiar de trabajo.', en: 'I made the decision to change jobs.' },
    },
    {
      es: '¿En qué momento del día siempre tienes prisa?',
      en: 'At what time of day are you always in a hurry?',
      chunk: 'tener prisa',
      modelo: { es: 'Por la mañana siempre tengo prisa.', en: 'In the morning I’m always in a hurry.' },
    },
    {
      es: '¿Quién te echa una mano cuando la necesitas?',
      en: 'Who gives you a hand when you need it?',
      chunk: 'echar una mano',
      modelo: { es: 'Mi hermana siempre me echa una mano.', en: 'My sister always gives me a hand.' },
    },
    {
      es: '¿Dónde lo pasaste muy bien el año pasado?',
      en: 'Where did you have a great time last year?',
      chunk: 'pasarlo bien',
      modelo: { es: 'Lo pasé muy bien en un festival de música.', en: 'I had a great time at a music festival.' },
    },
    {
      es: '¿Por dónde te gusta dar un paseo?',
      en: 'Where do you like going for a walk?',
      chunk: 'dar un paseo',
      modelo: { es: 'Me gusta dar un paseo por el parque.', en: 'I like going for a walk in the park.' },
    },
    {
      es: '¿Dónde haces cola más tiempo en tu ciudad?',
      en: 'Where do you queue the longest in your city?',
      chunk: 'hacer cola',
      modelo: { es: 'En el médico siempre hago cola.', en: 'At the doctor’s I always have to queue.' },
    },
    {
      es: '¿Te cuesta pedir perdón?',
      en: 'Do you find it hard to apologise?',
      chunk: 'pedir perdón',
      modelo: { es: 'Sí, me cuesta pedir perdón, pero lo hago.', en: 'Yes, I find it hard to apologise, but I do it.' },
    },
    {
      es: '¿Cuántos años vas a cumplir este año?',
      en: 'How old are you turning this year?',
      chunk: 'cumplir ___ años',
      modelo: { es: 'Voy a cumplir treinta y ocho.', en: 'I’m turning thirty-eight.' },
    },
    {
      es: '¿Cuándo te diste cuenta de que te gustaba el español?',
      en: 'When did you realise you liked Spanish?',
      chunk: 'darse cuenta de ___',
      modelo: { es: 'Me di cuenta en un viaje a México.', en: 'I realised on a trip to Mexico.' },
    },
    {
      es: '¿En qué momento del día te cuesta prestar atención?',
      en: 'At what time of day do you find it hard to pay attention?',
      chunk: 'prestar atención',
      modelo: { es: 'Después de comer me cuesta prestar atención.', en: 'After lunch I find it hard to pay attention.' },
    },
  ],
  bloques: [
    {
      despues: 3,
      titulo: { es: 'En la oficina', en: 'At the office' },
      escena: {
        es: 'Clara pide consejo a Andrés. Lee en parejas y toca cada frase para ver el chunk.',
        en: 'Clara asks Andrés for advice. Read in pairs and tap each line to see the chunk.',
      },
      voces: { Clara: 'f', 'Andrés': 'm' },
      lineas: [
        { quien: 'Clara', es: 'Andrés, ¿puedo [[hacer una pregunta]]?', en: 'Andrés, can I ask a question?' },
        { quien: 'Andrés', es: 'Claro, pero rápido: [[tengo prisa]].', en: 'Sure, but quickly: I’m in a hurry.' },
        { quien: 'Clara', es: '¿Acepto el trabajo en Lima o no?', en: 'Should I take the job in Lima or not?' },
        { quien: 'Andrés', es: 'Es difícil. Tienes que [[tomar una decisión]] tú.', en: 'It’s hard. You have to make the decision yourself.' },
        { quien: 'Clara', es: '[[Tienes razón.]]', en: 'You’re right.' },
      ],
    },
    {
      despues: 7,
      titulo: { es: 'La mudanza', en: 'The move' },
      escena: {
        es: 'Clara se muda y Andrés la ayuda. Lee en parejas y toca cada frase.',
        en: 'Clara is moving and Andrés helps her. Read in pairs and tap each line.',
      },
      voces: { Clara: 'f', 'Andrés': 'm' },
      lineas: [
        { quien: 'Andrés', es: '¿Te [[echo una mano]] con las cajas?', en: 'Shall I give you a hand with the boxes?' },
        {
          quien: 'Clara',
          es: '¡Sí, gracias! Uy, [[me di cuenta de]] que no tengo cinta.',
          en: 'Yes, thanks! Oops, I’ve realised I don’t have any tape.',
        },
        { quien: 'Andrés', es: 'No pasa nada. Después, ¿[[damos un paseo]]?', en: 'No worries. Afterwards, shall we go for a walk?' },
        { quien: 'Clara', es: 'Vale. Y por la noche, ¡a [[pasarlo bien]]!', en: 'OK. And tonight, let’s have a good time!' },
      ],
    },
    {
      despues: 11,
      titulo: { es: 'El cumpleaños', en: 'The birthday' },
      escena: { es: 'Clara prepara su fiesta. Lee en parejas y toca cada frase.', en: 'Clara is planning her party. Read in pairs and tap each line.' },
      voces: { Clara: 'f', 'Andrés': 'm' },
      lineas: [
        { quien: 'Clara', es: 'El sábado [[cumplo]] cuarenta [[años]].', en: 'On Saturday I turn forty.' },
        { quien: 'Andrés', es: '¿Qué? Perdón, estaba mirando el móvil.', en: 'What? Sorry, I was looking at my phone.' },
        { quien: 'Clara', es: 'Nunca me [[prestas atención]]…', en: 'You never pay attention to me…' },
        { quien: 'Andrés', es: 'Tienes razón. Te [[pido perdón]].', en: 'You’re right. I’m sorry.' },
        {
          quien: 'Clara',
          es: 'Vale. La cena es en un sitio famoso: hay que [[hacer cola]].',
          en: 'OK. Dinner is at a famous place: we’ll have to queue.',
        },
      ],
    },
  ],
  siguiente: {
    es: 'Repasa estos chunks mañana, en tres días y en una semana. Pronto llegan más clases de la serie.',
    en: 'Review these chunks tomorrow, in three days and in a week. More classes in the series are coming soon.',
  },
};
