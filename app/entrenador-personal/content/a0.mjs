// Entrenador personal · A0: sport, the body and the gym bag with very short
// questions. Bilingual. If you do no sport, you talk about walking, dancing or
// the sport you want to try.
const t = (es, en) => ({ es, en });
export default {
  intro: t('Hoy el gimnasio es tu clase. Hablas de tu deporte, de tu cuerpo y de tu entrenador ideal.', 'Today the gym is your classroom. You talk about your sport, your body and your ideal trainer.'),
  categorias: [
    {
      icon: '⚽', title: t('Mi deporte', 'My sport'),
      questions: [
        t('¿Con qué deporte sudas más los sábados?', 'Which sport makes you sweat most on Saturdays?'),
        t('¿Juegas al fútbol, al tenis o al pádel?', 'Do you play football, tennis or padel?'),
        t('¿Qué partido grande miras en el sofá con tu familia?', 'Which big match do you watch on the sofa with your family?'),
        t('¿Corres en la calle, en el parque o en una cinta?', 'Do you run in the street, in the park or on a treadmill?'),
        t('¿Prefieres escalar, nadar o bailar salsa?', 'Do you prefer climbing, swimming or dancing salsa?'),
      ],
      starters: [t('Los sábados sudo con…', 'On Saturdays I sweat with…'), t('Juego al…', 'I play…'), t('Prefiero…', 'I prefer…')],
    },
    {
      icon: '🎒', title: t('Mi mochila del gimnasio', 'My gym backpack'),
      questions: [
        t('¿Qué tres cosas metes siempre en la mochila del gimnasio?', 'Which three things do you always put in your gym backpack?'),
        t('¿De qué color son tus zapatillas de correr?', 'What colour are your running shoes?'),
        t('¿Tu botella de agua es grande, mediana o pequeña?', 'Is your water bottle big, medium or small?'),
        t('¿Qué cantante te da energía para entrenar?', 'Which singer gives you energy to train?'),
        t('¿Qué ropa cómoda te pones para moverte?', 'What comfortable clothes do you put on to move?'),
      ],
      starters: [t('En mi mochila meto…', 'In my backpack I put…'), t('Mis zapatillas son…', 'My trainers are…'), t('Me da energía…', '… gives me energy')],
    },
    {
      icon: '⏰', title: t('Mi horario', 'My timetable'),
      questions: [
        t('¿Te mueves más antes del trabajo o después del trabajo?', 'Do you move more before work or after work?'),
        t('¿Cuántos días a la semana te mueves mucho?', 'How many days a week do you move a lot?'),
        t('¿Qué día prefieres para no hacer nada de ejercicio?', 'Which day do you prefer for doing no exercise at all?'),
        t('¿Cuántos pasos caminas en un día normal?', 'How many steps do you walk on a normal day?'),
        t('¿A qué hora vas al gimnasio un lunes?', 'What time do you go to the gym on a Monday?'),
      ],
      starters: [t('Me muevo más…', 'I move more…'), t('No hago ejercicio el…', 'I do no exercise on…'), t('Camino unos … pasos', 'I walk about … steps')],
    },
    {
      icon: '💪', title: t('Mi cuerpo', 'My body'),
      questions: [
        t('¿Te duelen las piernas o los brazos al día siguiente?', 'Do your legs or your arms hurt the next day?'),
        t('¿Prefieres estirarte por la mañana o antes de dormir?', 'Do you prefer stretching in the morning or before bed?'),
        t('¿Cuántas sentadillas haces sin parar?', 'How many squats can you do without stopping?'),
        t('¿Qué tienes más fuerte: los brazos o las piernas?', 'What is stronger: your arms or your legs?'),
        t('¿Cuántos segundos aguantas en un pie?', 'How many seconds can you stand on one foot?'),
      ],
      starters: [t('Al día siguiente me duelen…', 'The next day my … hurt'), t('Hago … sentadillas', 'I do … squats'), t('Tengo más fuertes…', 'My … are stronger')],
    },
    {
      icon: '🍌', title: t('Comer y beber', 'Eating and drinking'),
      questions: [
        t('¿Comes algo dulce antes de un partido?', 'Do you eat something sweet before a match?'),
        t('¿Prefieres agua fría, agua con limón o zumo después de correr?', 'Do you prefer cold water, water with lemon or juice after running?'),
        t('¿Qué fruta comes después de entrenar?', 'What fruit do you eat after training?'),
        t('¿Tomas un café antes de ir al gimnasio?', 'Do you have a coffee before going to the gym?'),
        t('¿Qué comida pides cuando tienes mucha hambre después del deporte?', 'What food do you order when you are very hungry after sport?'),
      ],
      starters: [t('Antes de un partido como…', 'Before a match I eat…'), t('Después de correr bebo…', 'After running I drink…'), t('Después pido…', 'Afterwards I order…')],
    },
    {
      icon: '🧢', title: t('Mi entrenador ideal', 'My ideal trainer'),
      questions: [
        t('¿Tienes entrenador personal, una app o entrenas solo?', 'Do you have a personal trainer, an app or do you train alone?'),
        t('¿Tu entrenador ideal es simpático o muy serio?', 'Is your ideal trainer friendly or very serious?'),
        t('¿Qué ejercicio odias: saltar, correr o levantar pesas?', 'Which exercise do you hate: jumping, running or lifting weights?'),
        t('¿Qué ejercicio haces feliz con música alta?', 'Which exercise do you do happily with loud music?'),
        t('¿Con quién haces deporte: con amigos, con tu pareja o solo?', 'Who do you do sport with: friends, your partner or alone?'),
      ],
      starters: [t('Mi entrenador ideal es…', 'My ideal trainer is…'), t('Odio…', 'I hate…'), t('Hago deporte con…', 'I do sport with…')],
    },
  ],
};
