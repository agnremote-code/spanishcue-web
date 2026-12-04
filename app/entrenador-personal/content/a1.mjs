// Entrenador personal · A1: a normal week at the gym, from the first day to the
// classes, the apps and the trainer's orders. Present tense, daily life. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t('Una semana en el gimnasio tiene clases, música, máquinas y un entrenador que da órdenes. Hablas de tu semana o de la semana que quieres tener.', 'A week at the gym has classes, music, machines and a trainer who gives orders. You talk about your week or the week you want to have.'),
  categorias: [
    {
      icon: '🚪', title: t('Mi primer día', 'My first day'),
      questions: [
        t('¿Qué máquina usas primero cuando llegas al gimnasio?', 'Which machine do you use first when you arrive at the gym?'),
        t('¿Cuánto cuesta al mes el gimnasio de tu barrio?', 'How much does the gym in your area cost per month?'),
        t('¿Qué haces si no sabes usar una máquina?', 'What do you do if you do not know how to use a machine?'),
        t('¿Dónde dejas tus cosas cuando entrenas?', 'Where do you leave your things when you train?'),
        t('¿Qué te pones el primer día para no estar incómodo?', 'What do you wear on the first day so you are not uncomfortable?'),
      ],
      starters: [t('Primero uso…', 'First I use…'), t('Cuesta unos…', 'It costs about…'), t('Le pregunto a…', 'I ask…')],
    },
    {
      icon: '🗓️', title: t('Mi semana activa', 'My active week'),
      questions: [
        t('¿Qué haces el lunes para empezar la semana con energía?', 'What do you do on Monday to start the week with energy?'),
        t('¿Cuántas horas pasas sentado en un día de trabajo?', 'How many hours do you spend sitting on a work day?'),
        t('¿Subes por la escalera o por el ascensor?', 'Do you go up by the stairs or by the lift?'),
        t('¿Qué ejercicio haces en casa cuando llueve?', 'What exercise do you do at home when it rains?'),
        t('¿Qué día de la semana te cuesta más moverte?', 'Which day of the week is hardest for you to move?'),
      ],
      starters: [t('El lunes…', 'On Monday…'), t('Paso … horas sentado', 'I spend … hours sitting'), t('Me cuesta el…', 'The hardest day is…')],
    },
    {
      icon: '🧘', title: t('Las clases del gimnasio', 'Gym classes'),
      questions: [
        t('¿Qué clase prefieres: yoga, zumba, spinning o boxeo?', 'Which class do you prefer: yoga, zumba, spinning or boxing?'),
        t('¿Dónde te pones en la clase: adelante o atrás?', 'Where do you stand in the class: at the front or at the back?'),
        t('¿Qué canción pones en una clase de baile?', 'What song do you put on in a dance class?'),
        t('¿Con quién vas a tu clase favorita del gimnasio?', 'Who do you go to your favourite gym class with?'),
        t('¿Qué clase nueva quieres probar con un amigo?', 'Which new class do you want to try with a friend?'),
      ],
      starters: [t('Prefiero…', 'I prefer…'), t('Me pongo…', 'I stand…'), t('Quiero probar…', 'I want to try…')],
    },
    {
      icon: '⌚', title: t('Relojes y apps', 'Watches and apps'),
      questions: [
        t('¿Qué app usas para contar tus pasos o tus kilómetros?', 'Which app do you use to count your steps or kilometres?'),
        t('¿Llevas un reloj inteligente cuando haces deporte?', 'Do you wear a smart watch when you do sport?'),
        t('¿Miras vídeos de ejercicios en el móvil?', 'Do you watch exercise videos on your phone?'),
        t('¿Qué número mira tu reloj todos los días?', 'Which number does your watch show you every day?'),
        t('¿Mandas a tus amigos una foto después de correr?', 'Do you send your friends a photo after running?'),
      ],
      starters: [t('Uso una app que…', 'I use an app that…'), t('Mi reloj cuenta…', 'My watch counts…'), t('Miro vídeos de…', 'I watch videos of…')],
    },
    {
      icon: '🥗', title: t('Comida sana y antojos', 'Healthy food and cravings'),
      questions: [
        t('¿Qué desayunas un día de gimnasio?', 'What do you have for breakfast on a gym day?'),
        t('¿Qué comida sana te gusta de verdad?', 'Which healthy food do you really like?'),
        t('¿Qué dulce comes aunque estás a dieta?', 'Which sweet do you eat even though you are on a diet?'),
        t('¿Cocinas tu comida para llevar al trabajo?', 'Do you cook your food to take to work?'),
        t('¿Qué bebida tomas después de una clase difícil?', 'What do you drink after a hard class?'),
      ],
      starters: [t('Un día de gimnasio desayuno…', 'On a gym day I have…'), t('Me gusta mucho…', 'I really like…'), t('Aunque estoy a dieta…', 'Even on a diet…')],
    },
    {
      icon: '📣', title: t('Las órdenes del entrenador', 'The trainer\'s orders'),
      questions: [
        t('¿Qué orden te da siempre tu entrenador o tu app?', 'What order does your trainer or app always give you?'),
        t('¿Qué dices cuando el entrenador grita «¡una más!»?', 'What do you say when the trainer shouts "one more!"?'),
        t('¿Qué ejercicio fácil enseñas tú a un amigo?', 'Which easy exercise do you teach a friend?'),
        t('¿Cuántas repeticiones pides a tu alumno imaginario?', 'How many repetitions do you ask of your imaginary student?'),
        t('¿Cómo es la música perfecta para entrenar fuerte?', 'What is the perfect music for training hard like?'),
      ],
      starters: [t('Siempre me dice…', 'They always tell me…'), t('Yo digo…', 'I say…'), t('Enseño a hacer…', 'I teach how to do…')],
    },
  ],
};
