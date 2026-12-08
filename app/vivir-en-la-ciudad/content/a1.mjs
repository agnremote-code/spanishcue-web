// Vivir en la ciudad · A1: your day in the city, places with a story, neighbours, moving house,
// free time and city versus countryside. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t('Vivir en una ciudad es una aventura de todos los días. Hablas de tu rutina, tus vecinos, tus mudanzas y tus lugares favoritos.', 'Living in a city is an everyday adventure. You talk about your routine, your neighbours, your moves and your favourite places.'),
  categorias: [
    {
      icon: '🚶', title: t('Mi día en la ciudad', 'My day in the city'),
      questions: [
        t('¿Qué ves en el camino de tu casa al trabajo?', 'What do you see on the way from home to work?'),
        t('¿Qué parte de tu camino diario te gusta más?', 'Which part of your daily route do you like most?'),
        t('¿Dónde almuerzas los días de trabajo?', 'Where do you have lunch on work days?'),
        t('¿Qué haces mientras esperas el autobús o el metro?', 'What do you do while you wait for the bus or the metro?'),
        t('¿A qué hora duerme tu barrio?', 'At what time does your neighbourhood sleep?'),
      ],
      starters: [t('En el camino veo…', 'On the way I see…'), t('Almuerzo en…', 'I have lunch at…'), t('Mientras espero…', 'While I wait…')],
    },
    {
      icon: '📍', title: t('Lugares con historia', 'Places with a story'),
      questions: [
        t('¿Qué plaza o calle tiene un recuerdo tuyo?', 'Which square or street holds a memory of yours?'),
        t('¿En qué calle pasó algo importante en tu vida?', 'On which street did something important happen in your life?'),
        t('¿Qué edificio de tu ciudad quieres dibujar?', 'Which building in your city do you want to draw?'),
        t('¿Qué tienda de tu infancia cerró para siempre?', 'Which shop from your childhood closed forever?'),
        t('¿Qué rincón secreto recomiendas a un turista?', 'Which secret corner do you recommend to a tourist?'),
      ],
      starters: [t('En esa plaza…', 'In that square…'), t('Quiero dibujar…', 'I want to draw…'), t('Te recomiendo…', 'I recommend…')],
    },
    {
      icon: '🏢', title: t('Mis vecinos', 'My neighbours'),
      questions: [
        t('¿Cómo son las personas que viven al lado?', 'What are the people who live next door like?'),
        t('¿Qué le prestaste a un vecino alguna vez?', 'What did you once lend a neighbour?'),
        t('¿Qué música o voces llegan desde las otras casas?', 'What music or voices come from the other homes?'),
        t('¿Qué fiesta o celebración hay en tu barrio?', 'What party or celebration is there in your neighbourhood?'),
        t('¿Qué persona de tu barrio de niño o niña recuerdas?', 'Which person from your childhood neighbourhood do you remember?'),
      ],
      starters: [t('Mis vecinos son…', 'My neighbours are…'), t('Le presté…', 'I lent him or her…'), t('En mi barrio celebramos…', 'In my neighbourhood we celebrate…')],
    },
    {
      icon: '📦', title: t('Cambiar de casa', 'Moving house'),
      questions: [
        t('¿En cuántas casas viviste hasta hoy?', 'How many homes have you lived in until today?'),
        t('¿Qué caja de tu mudanza nunca abriste?', 'Which box from your move did you never open?'),
        t('¿Qué objeto llevas siempre a una casa nueva?', 'Which object do you always take to a new home?'),
        t('¿Qué buscas primero en un barrio nuevo?', 'What do you look for first in a new neighbourhood?'),
        t('¿Qué casa de antes aparece en tus sueños?', 'Which home from the past appears in your dreams?'),
      ],
      starters: [t('Mis casas fueron…', 'My homes were…'), t('Esa caja guarda…', 'That box holds…'), t('Siempre llevo…', 'I always take…')],
    },
    {
      icon: '🎭', title: t('Tiempo libre', 'Free time'),
      questions: [
        t('¿Adónde vas en tu ciudad los días grises?', 'Where do you go in your city on grey days?'),
        t('¿Dónde caminas cuando necesitas pensar?', 'Where do you walk when you need to think?'),
        t('¿Qué museo, cine o teatro visitas a veces?', 'Which museum, cinema or theatre do you sometimes visit?'),
        t('¿Qué evento de tu ciudad esperas todo el año?', 'Which event in your city do you wait for all year?'),
        t('¿Qué plaza usas para descansar un rato?', 'Which square do you use to rest for a while?'),
      ],
      starters: [t('Los días grises voy a…', 'On grey days I go to…'), t('Camino por…', 'I walk through…'), t('Espero…', 'I wait for…')],
    },
    {
      icon: '🌾', title: t('Ciudad y campo', 'City and countryside'),
      questions: [
        t('¿Qué extrañas de la naturaleza cuando estás en la ciudad?', 'What do you miss about nature when you are in the city?'),
        t('¿Qué ruido de la ciudad buscas cuando hay demasiado silencio?', 'Which city noise do you look for when there is too much silence?'),
        t('¿En qué ciudad o pueblo nacieron tus abuelos?', 'In which city or town were your grandparents born?'),
        t('¿Qué animales ves en tu ciudad?', 'What animals do you see in your city?'),
        t('¿En qué lugar quieres vivir a los ochenta años?', 'Where do you want to live at eighty?'),
      ],
      starters: [t('Extraño…', 'I miss…'), t('Mis abuelos nacieron en…', 'My grandparents were born in…'), t('Me gustaría vivir en…', 'I would like to live in…')],
    },
  ],
};
