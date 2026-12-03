// Dormir es un lujo · A0: rest, calm, nights, mornings and wishes, with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t('Descansar bien hoy es un lujo. Hablas de lo que te da calma, de tus noches, de tus mañanas y de tus sueños.', 'Resting well is a luxury today. You talk about what gives you calm, your nights, your mornings and your dreams.'),
  categorias: [
    {
      icon: '🛋️', title: t('Mi lugar de calma', 'My calm place'),
      questions: [
        t('¿En qué rincón de tu casa te olvidas del mundo?', 'In which corner of your home do you forget about the world?'),
        t('¿Al lado de qué persona te sientes en paz?', 'Next to which person do you feel at peace?'),
        t('¿Qué olor te recuerda a un momento tranquilo?', 'What smell reminds you of a calm moment?'),
        t('¿Qué parque, calle o café de tu ciudad te calma?', 'What park, street or café in your city calms you?'),
        t('¿Qué paseo o lugar al aire libre te limpia la mente?', 'What walk or outdoor place clears your mind?'),
      ],
      starters: [t('Me olvido del mundo en…', 'I forget about the world in…'), t('Estoy tranquilo o tranquila con…', 'I feel calm with…'), t('Me relaja…', '… relaxes me')],
    },
    {
      icon: '🌙', title: t('Mis noches', 'My nights'),
      questions: [
        t('¿Qué prefieres los viernes: cena en casa o salir con amigos?', 'What do you prefer on Fridays: dinner at home or going out with friends?'),
        t('¿Qué conversación de noche es tu favorita, y con quién?', 'What night-time conversation is your favourite, and with whom?'),
        t('¿Qué cosas buenas del día recuerdas al acostarte?', 'What good things from the day do you remember when you go to bed?'),
        t('¿Qué plan nocturno barato hay en tu ciudad?', 'What cheap night plan is there in your city?'),
        t('¿Qué ingredientes tiene una noche perfecta para ti?', 'What ingredients does a perfect night have for you?'),
      ],
      starters: [t('Los viernes prefiero…', 'On Fridays I prefer…'), t('Al acostarme recuerdo…', 'When I go to bed I remember…'), t('Mi noche perfecta es…', 'My perfect night is…')],
    },
    {
      icon: '☀️', title: t('Mis mañanas', 'My mornings'),
      questions: [
        t('¿Qué primer café, té o desayuno no cambias por nada?', 'What first coffee, tea or breakfast would you not change for anything?'),
        t('¿Qué mañana de la semana es tu favorita? ¿Por qué?', 'Which morning of the week is your favourite? Why?'),
        t('¿Con quién desayunas los domingos?', 'Who do you have breakfast with on Sundays?'),
        t('¿Qué rutina tienes para empezar con fuerza el lunes?', 'What routine do you have to start Monday with energy?'),
        t('¿Qué ves por la calle cuando sales temprano?', 'What do you see in the street when you go out early?'),
      ],
      starters: [t('No cambio por nada mi…', 'I would not change my … for anything'), t('Mi mañana favorita es…', 'My favourite morning is…'), t('Los lunes empiezo con…', 'On Mondays I start with…')],
    },
    {
      icon: '💭', title: t('Sueños y deseos', 'Dreams and wishes'),
      questions: [
        t('¿Qué sueño tienes para este año?', 'What dream do you have for this year?'),
        t('¿Qué viaje largo hay en tu lista de sueños?', 'What long trip is on your list of dreams?'),
        t('¿Qué profesión eliges si mañana empiezas otra vida?', 'What profession do you choose if you start another life tomorrow?'),
        t('¿Qué cosa quieres aprender antes de los cincuenta años?', 'What do you want to learn before you are fifty?'),
        t('¿Qué sorpresa quieres recibir en tu próximo cumpleaños?', 'What surprise do you want to get on your next birthday?'),
      ],
      starters: [t('Este año quiero…', 'This year I want…'), t('Mi gran sueño es…', 'My big dream is…'), t('En mi cumpleaños pido…', 'On my birthday I wish for…')],
    },
    {
      icon: '🔋', title: t('Cansancio y energía', 'Tiredness and energy'),
      questions: [
        t('¿Qué momento de tu semana te deja sin pilas?', 'What moment of your week leaves you with no batteries?'),
        t('¿Qué actividad te da mucha energía?', 'What activity gives you a lot of energy?'),
        t('¿Qué te hace sonreír en un día difícil?', 'What makes you smile on a difficult day?'),
        t('¿Qué haces cuando estás sin ganas de nada?', 'What do you do when you do not feel like doing anything?'),
        t('¿Qué persona de tu vida te llena de energía?', 'Which person in your life fills you with energy?'),
      ],
      starters: [t('Me deja sin pilas…', '… leaves me with no batteries'), t('Sonrío cuando…', 'I smile when…'), t('Mi pequeño lujo es…', 'My small luxury is…')],
    },
    {
      icon: '🎶', title: t('Cosas que me relajan', 'Things that relax me'),
      questions: [
        t('¿Qué canción pones para relajarte?', 'What song do you play to relax?'),
        t('¿Cocinar, caminar o leer: qué te relaja más?', 'Cooking, walking or reading: what relaxes you most?'),
        t('¿Qué película ves cuando estás triste?', 'What film do you watch when you are sad?'),
        t('¿Qué haces un domingo para descansar de verdad?', 'What do you do on a Sunday to really rest?'),
        t('¿Qué pequeño lujo te regalas cuando trabajas mucho?', 'What small luxury do you treat yourself to when you work a lot?'),
      ],
      starters: [t('Para relajarme pongo…', 'To relax I play…'), t('Lo que más me relaja es…', 'What relaxes me most is…'), t('Un pequeño placer es…', 'A small pleasure is…')],
    },
  ],
};
