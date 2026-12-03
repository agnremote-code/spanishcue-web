// Mi mascota manda · A0: the animals in your life, with very short questions. Bilingual.
// If you have no pet, you talk about the animal of a friend, a neighbour or the one you want.
const t = (es, en) => ({ es, en });
export default {
  intro: t('En esta casa manda la mascota. Hablas de tus animales, de los animales de tus amigos o del animal que quieres tener.', 'In this house the pet is the boss. You talk about your animals, your friends\' animals or the animal you want to have.'),
  categorias: [
    {
      icon: '🐾', title: t('¿Quién vive en tu casa?', 'Who lives in your house?'),
      questions: [
        t('¿Qué animal duerme en tu casa o en casa de tu amigo?', 'What animal sleeps in your house or your friend\'s house?'),
        t('¿Tu mascota tiene pelo largo, pelo corto o plumas?', 'Does your pet have long hair, short hair or feathers?'),
        t('¿Qué edad tiene el perro o el gato más viejo que conoces?', 'How old is the oldest dog or cat you know?'),
        t('¿Qué prefieres: un perro enorme o un perro mini?', 'What do you prefer: a huge dog or a mini dog?'),
        t('¿Qué animal quieres en tu casa: perro, gato, pez o pájaro?', 'Which animal do you want at home: dog, cat, fish or bird?'),
      ],
      starters: [t('En mi casa vive…', 'In my house lives…'), t('Tiene pelo…', 'It has … hair'), t('Quiero un…', 'I want a…')],
    },
    {
      icon: '🏷️', title: t('El nombre', 'The name'),
      questions: [
        t('¿Qué nombre lleva en el collar tu mascota ideal?', 'What name does your ideal pet wear on its collar?'),
        t('¿Qué nombre bonito pones a un gato blanco?', 'What nice name do you give a white cat?'),
        t('¿Qué nombre de persona es divertido para un perro?', 'What person\'s name is funny for a dog?'),
        t('¿Qué nombre de comida es bueno para un animal?', 'What food name is good for an animal?'),
        t('¿Tu mascota responde a su nombre o no?', 'Does your pet answer to its name or not?'),
      ],
      starters: [t('Su nombre es…', 'Its name is…'), t('Para un gato blanco…', 'For a white cat…'), t('Un nombre divertido es…', 'A funny name is…')],
    },
    {
      icon: '🥣', title: t('La comida del animal', 'The animal\'s food'),
      questions: [
        t('¿Qué come tu mascota por la mañana?', 'What does your pet eat in the morning?'),
        t('¿Tu perro o tu gato come comida de persona?', 'Does your dog or cat eat people food?'),
        t('¿Qué fruta come un perro, en tu opinión?', 'What fruit does a dog eat, in your opinion?'),
        t('¿Tu gato o tu perro pide comida en la cocina?', 'Does your cat or dog ask for food in the kitchen?'),
        t('¿Quién llena el plato del perro o del gato?', 'Who fills the dog\'s or the cat\'s bowl?'),
      ],
      starters: [t('Por la mañana come…', 'In the morning it eats…'), t('Come dos veces…', 'It eats twice…'), t('En mi casa, mi…', 'In my house, my…')],
    },
    {
      icon: '🛋️', title: t('El jefe de la casa', 'The boss of the house'),
      questions: [
        t('¿Dónde duerme tu mascota: en tu cama o en su cama?', 'Where does your pet sleep: in your bed or in its bed?'),
        t('¿Qué sillón o sofá es de tu gato?', 'Which armchair or sofa belongs to your cat?'),
        t('¿Qué cosa rompe tu mascota en casa?', 'What thing does your pet break at home?'),
        t('¿Tu gato salta a tu cama a las seis de la mañana?', 'Does your cat jump onto your bed at six in the morning?'),
        t('¿Qué decide tu mascota en casa: la cama, el sofá, la hora?', 'What does your pet decide at home: the bed, the sofa, the time?'),
      ],
      starters: [t('Duerme en…', 'It sleeps in…'), t('Rompe…', 'It breaks…'), t('Mi mascota decide…', 'My pet decides…')],
    },
    {
      icon: '🌳', title: t('En el parque', 'In the park'),
      questions: [
        t('¿Qué animales ves en el parque de tu barrio?', 'What animals do you see in the park in your neighbourhood?'),
        t('¿Con quién pasea tu perro o el perro de tu vecino?', 'Who walks your dog or your neighbour\'s dog?'),
        t('¿Qué juego le gusta a un perro en el parque?', 'What game does a dog like in the park?'),
        t('¿Hay gatos en tu calle? ¿Cómo son?', 'Are there cats in your street? What are they like?'),
        t('¿Qué pájaros cantan cerca de tu ventana?', 'What birds sing near your window?'),
      ],
      starters: [t('En el parque hay…', 'In the park there are…'), t('En mi calle veo…', 'In my street I see…'), t('Le gusta jugar con…', 'It likes to play with…')],
    },
    {
      icon: '🦜', title: t('Mi animal favorito', 'My favourite animal'),
      questions: [
        t('¿Qué animal raro quieres en casa: una tortuga, una serpiente, un conejo?', 'What unusual animal do you want at home: a tortoise, a snake, a rabbit?'),
        t('¿Qué animal pequeño te da mucho miedo: una araña, un ratón?', 'What small animal scares you a lot: a spider, a mouse?'),
        t('¿Eres más perro, más gato o más pez?', 'Are you more dog, more cat or more fish?'),
        t('¿Qué animal es el símbolo de tu país?', 'What animal is the symbol of your country?'),
        t('¿Qué perro o gato de una película es tu favorito?', 'Which dog or cat from a film is your favourite?'),
      ],
      starters: [t('Quiero una…', 'I want a…'), t('Me da miedo…', '… scares me'), t('Soy más…', 'I am more…')],
    },
  ],
};
