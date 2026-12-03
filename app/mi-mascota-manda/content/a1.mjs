// Mi mascota manda · A1: daily life with animals, four-legged friends, responsibilities,
// feelings, animals in culture and escapes to nature. Present tense. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t('Los animales nos acompañan, nos hacen reír y nos dan trabajo. Hoy hablas de animales, de amistad, de responsabilidades y de naturaleza.', 'Animals keep us company, make us laugh and give us work. Today you talk about animals, friendship, responsibilities and nature.'),
  categorias: [
    {
      icon: '⏰', title: t('Un día con animales', 'A day with animals'),
      questions: [
        t('¿Qué hace tu mascota, o la de un amigo, mientras trabajas?', 'What does your pet, or a friend\'s pet, do while you work?'),
        t('¿Qué rutina diaria tienes con un animal o con una planta?', 'What daily routine do you have with an animal or a plant?'),
        t('¿Cómo cambia el ambiente de una casa con un perro?', 'How does the atmosphere of a home change with a dog?'),
        t('¿Qué animal de tu familia o tus amigos visitas a menudo?', 'Which animal in your family or among your friends do you visit often?'),
        t('¿Qué animal de tu barrio conoce todo el mundo?', 'Which animal in your neighbourhood does everybody know?'),
      ],
      starters: [t('Mientras trabajo…', 'While I work…'), t('Todos los días…', 'Every day…'), t('Con un perro, la casa…', 'With a dog, the home…')],
    },
    {
      icon: '🤝', title: t('Amigos de cuatro patas', 'Four-legged friends'),
      questions: [
        t('¿Por qué un perro es un buen amigo, en tu opinión?', 'Why is a dog a good friend, in your opinion?'),
        t('¿Qué hace un animal cuando su dueño está triste?', 'What does an animal do when its owner is sad?'),
        t('¿Qué animal es buena compañía para una persona mayor?', 'What animal is good company for an older person?'),
        t('¿Gato en el sofá o amigo en un café: qué prefieres?', 'A cat on the sofa or a friend at a café: what do you prefer?'),
        t('¿Qué amigo tuyo es fiel como un perro?', 'Which friend of yours is loyal like a dog?'),
      ],
      starters: [t('Un perro es buen amigo porque…', 'A dog is a good friend because…'), t('Para una persona mayor…', 'For an older person…'), t('Mi amigo más fiel es…', 'My most loyal friend is…')],
    },
    {
      icon: '📋', title: t('Responsabilidades', 'Responsibilities'),
      questions: [
        t('¿Qué tareas de casa haces tú y cuáles odias?', 'What housework do you do and which do you hate?'),
        t('¿Qué necesita saber un niño antes de tener una mascota?', 'What does a child need to know before having a pet?'),
        t('¿Qué cuesta más de una mascota: el dinero o el tiempo?', 'What costs more with a pet: money or time?'),
        t('¿Quién riega tus plantas o cuida a tus animales cuando viajas?', 'Who waters your plants or looks after your animals when you travel?'),
        t('¿Qué planta, animal o persona depende de ti?', 'What plant, animal or person depends on you?'),
      ],
      starters: [t('En casa yo…', 'At home I…'), t('Un niño necesita saber que…', 'A child needs to know that…'), t('Depende de mí…', '… depends on me')],
    },
    {
      icon: '😊', title: t('Animales y emociones', 'Animals and feelings'),
      questions: [
        t('¿Qué animal te da calma cuando lo miras?', 'What animal calms you when you look at it?'),
        t('¿Qué te pone contento o contenta al llegar a casa?', 'What makes you happy when you get home?'),
        t('¿Cómo te saluda tu familia cuando vuelves de un viaje?', 'How does your family greet you when you come back from a trip?'),
        t('¿Cómo animas a un amigo después de una semana horrible?', 'How do you cheer up a friend after a horrible week?'),
        t('¿Qué animal te da pena en el zoo o en la calle?', 'What animal makes you sad at the zoo or in the street?'),
      ],
      starters: [t('Me da calma…', '… calms me'), t('Al llegar a casa…', 'When I get home…'), t('Para animar a un amigo…', 'To cheer up a friend…')],
    },
    {
      icon: '📚', title: t('Animales y cultura', 'Animals and culture'),
      questions: [
        t('¿Qué expresión con animales hay en tu idioma?', 'What expression with animals is there in your language?'),
        t('¿Qué animal trae buena suerte en tu país?', 'What animal brings good luck in your country?'),
        t('¿Qué animal se come en tu país y en otros países no?', 'What animal is eaten in your country but not in other countries?'),
        t('¿Qué película de animales recomiendas a un niño?', 'What animal film do you recommend to a child?'),
        t('¿Qué animal aparece en el escudo de tu ciudad o tu equipo?', 'What animal appears on the badge of your city or your team?'),
      ],
      starters: [t('En mi idioma decimos…', 'In my language we say…'), t('En mi país trae suerte…', 'In my country … brings luck'), t('Le recomiendo…', 'I recommend…')],
    },
    {
      icon: '🏕️', title: t('Escapadas a la naturaleza', 'Escapes to nature'),
      questions: [
        t('¿Qué escapada a la naturaleza haces cuando necesitas aire?', 'What escape to nature do you take when you need air?'),
        t('¿Qué animal salvaje quieres ver alguna vez en tu vida?', 'What wild animal do you want to see at some point in your life?'),
        t('¿Qué animal del bosque o del río te emociona encontrar?', 'What forest or river animal are you excited to come across?'),
        t('¿Qué compañero de excursión es perfecto para ti, y por qué?', 'What hiking companion is perfect for you, and why?'),
        t('¿Qué lugar natural de tu país recomiendas a un turista?', 'What natural place in your country do you recommend to a tourist?'),
      ],
      starters: [t('Cuando necesito aire, voy a…', 'When I need air, I go to…'), t('Quiero ver…', 'I want to see…'), t('Recomiendo…', 'I recommend…')],
    },
  ],
};
