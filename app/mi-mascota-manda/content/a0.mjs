// Mi mascota manda · A0: animals and you, the animal that looks like you, animals in the city,
// taking care, nature and famous animals, with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t('En muchas casas la mascota es la jefa. Hoy hablas de animales, de las personas que cuidas, de tu ciudad y de la naturaleza.', 'In many homes the pet is the boss. Today you talk about animals, the people you look after, your city and nature.'),
  categorias: [
    {
      icon: '🐾', title: t('Los animales y yo', 'Animals and me'),
      questions: [
        t('¿Qué animal te hace sonreír siempre?', 'What animal always makes you smile?'),
        t('¿Qué insecto o bicho de casa te molesta más?', 'What insect or bug at home bothers you most?'),
        t('¿Qué mascotas tienen tu familia y tus amigos?', 'What pets do your family and friends have?'),
        t('¿Perros, gatos o ninguno: qué tipo de persona eres?', 'Dogs, cats or neither: what kind of person are you?'),
        t('¿Qué mascota quieres en tu futuro y con qué nombre?', 'What pet do you want in your future and with what name?'),
      ],
      starters: [t('Me hace sonreír…', '… makes me smile'), t('Soy una persona de…', 'I am a … person'), t('En el futuro quiero…', 'In the future I want…')],
    },
    {
      icon: '🦊', title: t('Un animal como yo', 'An animal like me'),
      questions: [
        t('¿Qué animal tiene tu carácter? ¿Por qué?', 'What animal has your personality? Why?'),
        t('¿Qué animal eres tú un lunes por la mañana?', 'What animal are you on a Monday morning?'),
        t('¿Qué animal es igual que tu jefe, tu profesor o tu hermano?', 'What animal is just like your boss, your teacher or your brother?'),
        t('¿Qué animal eres cuando tienes mucha hambre?', 'What animal are you when you are very hungry?'),
        t('¿Qué animal es perfecto para tu familia?', 'What animal is perfect for your family?'),
      ],
      starters: [t('Soy como un… porque…', 'I am like a … because…'), t('Un lunes soy un…', 'On a Monday I am a…'), t('Mi familia es como…', 'My family is like…')],
    },
    {
      icon: '🏙️', title: t('Animales en mi ciudad', 'Animals in my city'),
      questions: [
        t('¿Qué animales ves en tu calle cada día?', 'What animals do you see in your street every day?'),
        t('¿Dónde pasean los perros en tu ciudad?', 'Where do dogs go for walks in your city?'),
        t('¿Qué pájaros escuchas cerca de tu casa por la mañana?', 'What birds do you hear near your home in the morning?'),
        t('¿Qué animal de tu ciudad necesita ayuda?', 'What animal in your city needs help?'),
        t('¿Qué lugar de tu ciudad es bueno para ver animales?', 'What place in your city is good for seeing animals?'),
      ],
      starters: [t('En mi calle veo…', 'In my street I see…'), t('Los perros pasean en…', 'Dogs go for walks in…'), t('Por la mañana escucho…', 'In the morning I hear…')],
    },
    {
      icon: '❤️', title: t('Cuidar', 'Taking care'),
      questions: [
        t('¿Qué persona de tu familia necesita tu ayuda ahora?', 'Which person in your family needs your help now?'),
        t('¿Qué haces para cuidar a tus amigos?', 'What do you do to look after your friends?'),
        t('¿Qué planta o animal cuidas en casa?', 'What plant or animal do you look after at home?'),
        t('¿Qué necesita un perro para ser feliz?', 'What does a dog need to be happy?'),
        t('¿Qué necesitas tú para ser feliz?', 'What do you need to be happy?'),
      ],
      starters: [t('Ayudo a…', 'I help…'), t('Para cuidar a mis amigos…', 'To look after my friends…'), t('Para ser feliz necesito…', 'To be happy I need…')],
    },
    {
      icon: '🌿', title: t('La naturaleza', 'Nature'),
      questions: [
        t('¿Mar, montaña o bosque: dónde estás más contento o contenta?', 'Sea, mountains or forest: where are you happiest?'),
        t('¿Qué animal ves en tus vacaciones favoritas?', 'What animal do you see on your favourite holidays?'),
        t('¿Qué animal vive en el campo cerca de tu ciudad?', 'What animal lives in the countryside near your city?'),
        t('¿Qué pez, tortuga o delfín te gusta ver en el mar?', 'What fish, turtle or dolphin do you like to see in the sea?'),
        t('¿Qué día del año es perfecto para un picnic en el campo?', 'What day of the year is perfect for a picnic in the countryside?'),
      ],
      starters: [t('Estoy más contento o contenta en…', 'I am happiest in…'), t('En vacaciones veo…', 'On holiday I see…'), t('Un día perfecto es…', 'A perfect day is…')],
    },
    {
      icon: '🎬', title: t('Animales famosos', 'Famous animals'),
      questions: [
        t('¿Qué animal de dibujos animados es tu favorito?', 'What cartoon animal is your favourite?'),
        t('¿Qué animal es el símbolo de tu país?', 'What animal is the symbol of your country?'),
        t('¿Qué animal de película es tu héroe?', 'What film animal is your hero?'),
        t('¿Qué gato o perro de internet te alegra el día?', 'What cat or dog from the internet brightens your day?'),
        t('¿Qué animal de un cuento infantil es tu favorito?', 'What animal from a children\'s story is your favourite?'),
      ],
      starters: [t('Mi favorito es…', 'My favourite is…'), t('El símbolo de mi país es…', 'The symbol of my country is…'), t('Me alegra el día…', '… brightens my day')],
    },
  ],
};
