// Dormir es un lujo · A0: your bed, your night and your morning, with very short questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t('Dormir bien hoy es un lujo. Hablas de tu cama, de tu noche y de tu mañana.', 'Sleeping well is a luxury today. You talk about your bed, your night and your morning.'),
  categorias: [
    {
      icon: '🛏️', title: t('Mi cama', 'My bed'),
      questions: [
        t('¿Qué prefieres: un colchón duro o un colchón blando?', 'What do you prefer: a hard mattress or a soft mattress?'),
        t('¿Qué almohada es la mejor: alta, baja o ninguna?', 'Which pillow is the best: high, low or none?'),
        t('¿Qué hay encima de tu cama: un cojín, una manta, ropa?', 'What is on top of your bed: a cushion, a blanket, clothes?'),
        t('¿Quién duerme contigo: nadie, tu pareja, un peluche, un gato?', 'Who sleeps with you: nobody, your partner, a teddy, a cat?'),
        t('¿Duermes del lado izquierdo o del lado derecho?', 'Do you sleep on the left side or the right side?'),
      ],
      starters: [t('Prefiero un colchón…', 'I prefer a … mattress'), t('Mi almohada es…', 'My pillow is…'), t('Duermo con…', 'I sleep with…')],
    },
    {
      icon: '🌙', title: t('La hora de dormir', 'Bedtime'),
      questions: [
        t('¿A qué hora vas a la cama de lunes a viernes?', 'At what time do you go to bed from Monday to Friday?'),
        t('¿Seis, siete u ocho horas: cuál es tu número?', 'Six, seven or eight hours: what is your number?'),
        t('¿Qué haces en la cama antes de dormir: leer, mirar el teléfono?', 'What do you do in bed before sleeping: read, look at your phone?'),
        t('¿Qué bebida caliente tomas antes de ir a la cama?', 'What hot drink do you have before going to bed?'),
        t('¿Tu habitación está muy oscura o entra luz de la calle?', 'Is your bedroom very dark or does light come in from the street?'),
      ],
      starters: [t('Voy a la cama a las…', 'I go to bed at…'), t('Mi número es…', 'My number is…'), t('Antes de la cama tomo…', 'Before bed I have…')],
    },
    {
      icon: '⏰', title: t('El despertador', 'The alarm clock'),
      questions: [
        t('¿Usas un despertador de verdad o el teléfono?', 'Do you use a real alarm clock or your phone?'),
        t('¿Una alarma o cinco alarmas: qué haces tú?', 'One alarm or five alarms: what do you do?'),
        t('¿Qué música o sonido tiene tu alarma?', 'What music or sound does your alarm have?'),
        t('¿Te levantas rápido o te quedas cinco minutos más?', 'Do you get up quickly or stay five more minutes?'),
        t('¿Qué miras primero al abrir los ojos: el teléfono, la ventana?', 'What do you look at first when you open your eyes: your phone, the window?'),
      ],
      starters: [t('Uso el…', 'I use the…'), t('Pongo cinco alarmas…', 'I set five alarms…'), t('Primero miro…', 'First I look at…')],
    },
    {
      icon: '💭', title: t('Los sueños', 'Dreams'),
      questions: [
        t('¿Qué animal aparece en tus sueños?', 'What animal appears in your dreams?'),
        t('¿Sueñas en colores o en blanco y negro?', 'Do you dream in colour or in black and white?'),
        t('¿Qué persona famosa aparece en tus sueños?', 'What famous person appears in your dreams?'),
        t('¿Sueñas a veces que vuelas?', 'Do you sometimes dream that you fly?'),
        t('¿Tus sueños son bonitos, raros o feos?', 'Are your dreams nice, strange or ugly?'),
      ],
      starters: [t('Por la mañana recuerdo…', 'In the morning I remember…'), t('En mis sueños…', 'In my dreams…'), t('Sueño con…', 'I dream about…')],
    },
    {
      icon: '😴', title: t('La siesta', 'The nap'),
      questions: [
        t('¿Siesta en la cama, en el sofá o en la playa?', 'A nap in bed, on the sofa or on the beach?'),
        t('¿Cuántos minutos dura tu siesta perfecta?', 'How many minutes does your perfect nap last?'),
        t('¿Qué lugar raro es bueno para una siesta?', 'What strange place is good for a nap?'),
        t('¿Quién duerme la siesta en tu familia?', 'Who has a nap in your family?'),
        t('¿Qué día de la semana necesitas una siesta?', 'What day of the week do you need a nap?'),
      ],
      starters: [t('La mejor siesta es en…', 'The best nap is on…'), t('Un lugar raro es…', 'A strange place is…'), t('El lunes necesito…', 'On Monday I need…')],
    },
    {
      icon: '🧦', title: t('Ropa y ruidos', 'Clothes and noises'),
      questions: [
        t('¿Pijama largo, pijama corto o una camiseta vieja?', 'Long pyjamas, short pyjamas or an old T-shirt?'),
        t('¿Tienes los pies fríos o calientes en la cama?', 'Are your feet cold or warm in bed?'),
        t('¿Qué sonido entra por tu ventana a medianoche?', 'What sound comes through your window at midnight?'),
        t('¿Duermes con ventilador, con calefacción o sin nada?', 'Do you sleep with a fan, with heating or with nothing?'),
        t('¿Quién hace más ruido en tu casa por la noche?', 'Who makes the most noise in your house at night?'),
      ],
      starters: [t('Para dormir uso…', 'To sleep I use…'), t('A medianoche entra…', 'At midnight … comes in'), t('Hace más ruido…', '… makes the most noise')],
    },
  ],
};
