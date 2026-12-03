// Dormir es un lujo · A1: routines of the night and the weekend, sleeping away
// from home, breakfast and tired days. Present tense, daily life. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t('Algunas personas duermen como un tronco y otras cuentan ovejas toda la noche. Hoy hablas de tus noches, de tus fines de semana y de tus mañanas.', 'Some people sleep like a log and others count sheep all night. Today you talk about your nights, your weekends and your mornings.'),
  categorias: [
    {
      icon: '🪥', title: t('Mi rutina de noche', 'My night routine'),
      questions: [
        t('¿Qué haces en la última hora antes de dormir?', 'What do you do in the last hour before sleeping?'),
        t('¿Qué cenas cuando quieres dormir bien?', 'What do you have for dinner when you want to sleep well?'),
        t('¿Tu teléfono duerme en tu mesita o en otra habitación?', 'Does your phone sleep on your bedside table or in another room?'),
        t('¿Qué cosa preparas por la noche para el día siguiente?', 'What do you prepare at night for the next day?'),
        t('¿Qué serie o pódcast escuchas para dormir?', 'What series or podcast do you listen to for sleeping?'),
      ],
      starters: [t('Antes de dormir…', 'Before sleeping…'), t('Para dormir bien ceno…', 'To sleep well I have…'), t('Mi teléfono duerme en…', 'My phone sleeps on…')],
    },
    {
      icon: '🥱', title: t('Los días de cansancio', 'Tired days'),
      questions: [
        t('¿Cómo te sientes después de dormir solo cinco horas?', 'How do you feel after sleeping only five hours?'),
        t('¿Cuántos cafés tomas cuando duermes poco?', 'How many coffees do you drink when you sleep little?'),
        t('¿Qué parte del día te da más sueño?', 'What part of the day makes you most sleepy?'),
        t('¿Dónde te duermes sin querer?', 'Where do you fall asleep without wanting to?'),
        t('¿Qué haces en el trabajo o en clase para no dormirte?', 'What do you do at work or in class so you do not fall asleep?'),
      ],
      starters: [t('Cuando duermo poco…', 'When I sleep little…'), t('Tengo más sueño a las…', 'I am sleepiest at…'), t('Para no dormirme…', 'So as not to fall asleep…')],
    },
    {
      icon: '☀️', title: t('Dormir el fin de semana', 'Sleeping at the weekend'),
      questions: [
        t('¿Hasta qué hora duermes el domingo?', 'Until what time do you sleep on Sunday?'),
        t('¿Qué haces un sábado por la mañana en la cama?', 'What do you do on a Saturday morning in bed?'),
        t('¿Desayunas en la cama algún día? ¿Qué comes?', 'Do you have breakfast in bed some days? What do you eat?'),
        t('¿Duermes más o menos en vacaciones?', 'Do you sleep more or less on holiday?'),
        t('¿Qué día de la semana te acuestas después de medianoche?', 'Which day of the week do you go to bed after midnight?'),
      ],
      starters: [t('El domingo duermo hasta…', 'On Sunday I sleep until…'), t('En la cama…', 'In bed…'), t('En vacaciones…', 'On holiday…')],
    },
    {
      icon: '🏨', title: t('Dormir fuera de casa', 'Sleeping away from home'),
      questions: [
        t('¿Qué cama de fuera de casa es incómoda para ti?', 'Which bed away from home is uncomfortable for you?'),
        t('¿Viajas con tu almohada, un antifaz o tapones?', 'Do you travel with your pillow, an eye mask or earplugs?'),
        t('¿Puedes dormir en un avión o en un autobús largo?', 'Can you sleep on a plane or a long bus ride?'),
        t('¿En casa de quién duermes cuando visitas a tu familia?', 'At whose house do you sleep when you visit your family?'),
        t('¿Qué cama de hotel o de casa rural recuerdas?', 'What hotel or country-house bed do you remember?'),
      ],
      starters: [t('Es incómoda la cama de…', 'The bed at … is uncomfortable'), t('Viajo con…', 'I travel with…'), t('Duermo en casa de…', 'I sleep at … house')],
    },
    {
      icon: '🐑', title: t('Trucos para dormir', 'Tricks for sleeping'),
      questions: [
        t('¿Te levantas o te quedas en la cama cuando no hay sueño?', 'Do you get up or stay in bed when you are not sleepy?'),
        t('¿Cuentas ovejas o tienes otro truco?', 'Do you count sheep or do you have another trick?'),
        t('¿Lluvia, mar o silencio total para dormir?', 'Rain, sea or total silence for sleeping?'),
        t('¿Qué comida o bebida te quita el sueño?', 'What food or drink keeps you awake?'),
        t('¿Usas una aplicación para dormir o para despertarte?', 'Do you use an app for sleeping or for waking up?'),
      ],
      starters: [t('Cuando no hay sueño…', 'When I am not sleepy…'), t('Mi truco es…', 'My trick is…'), t('Me quita el sueño…', '… keeps me awake')],
    },
    {
      icon: '🍳', title: t('Buenos días', 'Good morning'),
      questions: [
        t('¿Cómo estás de humor cuando te levantas?', 'What kind of mood are you in when you get up?'),
        t('¿Qué desayunas los días de mucho sueño?', 'What do you have for breakfast on very sleepy days?'),
        t('¿Hablas con alguien antes de tomar el café?', 'Do you talk to anyone before having coffee?'),
        t('¿Cuánto tiempo necesitas para estar despierto o despierta de verdad?', 'How long do you need to be really awake?'),
        t('¿Qué música pones por la mañana para tener energía?', 'What music do you play in the morning to have energy?'),
      ],
      starters: [t('Por la mañana estoy…', 'In the morning I am…'), t('Desayuno…', 'I have … for breakfast'), t('Necesito media hora…', 'I need half an hour…')],
    },
  ],
};
