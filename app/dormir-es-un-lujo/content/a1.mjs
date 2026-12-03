// Dormir es un lujo · A1: free time, home, switching off, plans for the future, the city at night
// and looking after yourself. Present tense, daily life. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t('Trabajamos, corremos y miramos pantallas todo el día. ¿Cuándo descansas de verdad? Hoy hablas de tu tiempo, de tu casa, de tus planes y de lo que te hace bien.', 'We work, rush and look at screens all day. When do you really rest? Today you talk about your time, your home, your plans and what is good for you.'),
  categorias: [
    {
      icon: '⏳', title: t('Mi tiempo libre', 'My free time'),
      questions: [
        t('¿Cuántas horas libres tienes de verdad en un día normal?', 'How many really free hours do you have on a normal day?'),
        t('¿Qué haces cuando tienes una tarde entera para ti?', 'What do you do when you have a whole afternoon for yourself?'),
        t('¿Qué afición nueva te gustaría probar este año?', 'What new hobby would you like to try this year?'),
        t('¿Con quién pasas tu tiempo libre normalmente?', 'Who do you usually spend your free time with?'),
        t('¿Qué cosa haces siempre aunque estés muy ocupado o ocupada?', 'What do you always do even when you are very busy?'),
      ],
      starters: [t('En un día normal tengo…', 'On a normal day I have…'), t('Una tarde para mí es…', 'An afternoon for me is…'), t('Este año quiero empezar…', 'This year I want to start…')],
    },
    {
      icon: '🏠', title: t('Mi casa, mi refugio', 'My home, my refuge'),
      questions: [
        t('¿Qué rincón de tu barrio sientes como tu segunda casa?', 'What corner of your neighbourhood feels like your second home?'),
        t('¿Qué objeto de tu cuarto cuenta algo de tu vida?', 'What object in your room tells something about your life?'),
        t('¿Qué cambias en tu casa para sentirte mejor?', 'What do you change in your home to feel better?'),
        t('¿Con quién vives y cómo os organizáis?', 'Who do you live with and how do you organise yourselves?'),
        t('¿Qué le falta a tu casa para ser perfecta?', 'What does your home need to be perfect?'),
      ],
      starters: [t('Mi segunda casa es…', 'My second home is…'), t('Este objeto cuenta que…', 'This object tells that…'), t('A mi casa le falta…', 'My home needs…')],
    },
    {
      icon: '📵', title: t('Desconectar', 'Switching off'),
      questions: [
        t('¿Qué red social o aplicación te quita más horas?', 'What social network or app takes the most hours from you?'),
        t('¿Qué haces sin pantallas para descansar la cabeza?', 'What do you do without screens to rest your head?'),
        t('¿En qué momento del día apagas las pantallas?', 'At what moment of the day do you switch off screens?'),
        t('¿Qué notas en ti después de un día sin redes?', 'What do you notice in yourself after a day without social media?'),
        t('¿Qué te ayuda a dejar el trabajo en la oficina?', 'What helps you leave work at the office?'),
      ],
      starters: [t('Me quita más horas…', '… takes the most hours from me'), t('Sin pantallas, yo…', 'Without screens, I…'), t('Para dejar el trabajo en la oficina…', 'To leave work at the office…')],
    },
    {
      icon: '🌟', title: t('Mis planes', 'My plans'),
      questions: [
        t('¿Qué cosa importante quieres hacer en los próximos cinco años?', 'What important thing do you want to do in the next five years?'),
        t('¿En qué ciudad o país quieres vivir algún día?', 'In what city or country do you want to live one day?'),
        t('¿Qué instrumento, idioma o deporte está en tu lista para el futuro?', 'What instrument, language or sport is on your list for the future?'),
        t('¿Quién de tu familia cree más en tus planes?', 'Who in your family believes in your plans the most?'),
        t('¿Qué cosa pequeña puedes hacer hoy por tu gran sueño?', 'What small thing can you do today for your big dream?'),
      ],
      starters: [t('En cinco años quiero…', 'In five years I want…'), t('Algún día quiero vivir en…', 'One day I want to live in…'), t('Hoy puedo…', 'Today I can…')],
    },
    {
      icon: '🌃', title: t('La noche en mi ciudad', 'Night in my city'),
      questions: [
        t('¿Qué ambiente tiene tu ciudad un sábado a medianoche?', 'What atmosphere does your city have on a Saturday at midnight?'),
        t('¿Qué barrio de tu ciudad tiene más vida de noche?', 'Which neighbourhood in your city has the most nightlife?'),
        t('¿Cómo llegas a casa después de una cena con amigos?', 'How do you get home after a dinner with friends?'),
        t('¿Qué ruidos de tu calle escuchas por la noche?', 'What noises from your street do you hear at night?'),
        t('¿Qué plan de noche recomiendas a un turista en tu ciudad?', 'What night plan do you recommend to a tourist in your city?'),
      ],
      starters: [t('A medianoche mi ciudad…', 'At midnight my city…'), t('Vuelvo a casa en…', 'I get home by…'), t('Le recomiendo…', 'I recommend him or her…')],
    },
    {
      icon: '💆', title: t('Cuidarme', 'Looking after myself'),
      questions: [
        t('¿Qué haces cuando te sientes estresado o estresada?', 'What do you do when you feel stressed?'),
        t('¿Qué comida te hace sentir bien por dentro?', 'What food makes you feel good inside?'),
        t('¿Qué deporte o actividad te ayuda a estar tranquilo o tranquila?', 'What sport or activity helps you stay calm?'),
        t('¿Qué hábito sano tienes ya y cuál es difícil para ti?', 'What healthy habit do you already have and which one is difficult for you?'),
        t('¿Con quién hablas cuando necesitas un consejo?', 'Who do you talk to when you need advice?'),
      ],
      starters: [t('Cuando estoy estresado o estresada…', 'When I am stressed…'), t('Un hábito sano que tengo es…', 'A healthy habit I have is…'), t('Cuando necesito un consejo, hablo con…', 'When I need advice, I talk to…')],
    },
  ],
};
