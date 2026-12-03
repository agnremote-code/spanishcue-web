// Mi mascota manda · A1: a normal day with an animal at home, from the morning walk
// to the vet and the holidays. Present tense, daily life. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t('Un día normal con una mascota tiene paseos, comida, juegos y alguna sorpresa. Hablas de tu animal, del animal de alguien que conoces o del animal de tus sueños.', 'A normal day with a pet has walks, food, games and the odd surprise. You talk about your animal, the animal of someone you know or the animal of your dreams.'),
  categorias: [
    {
      icon: '⏰', title: t('La mañana con mi mascota', 'The morning with my pet'),
      questions: [
        t('¿Qué hace tu mascota cuando te levantas?', 'What does your pet do when you get up?'),
        t('¿A qué hora sales a pasear con el perro?', 'At what time do you go out to walk the dog?'),
        t('¿Qué hace tu gato mientras desayunas?', 'What does your cat do while you have breakfast?'),
        t('¿Quién limpia la arena del gato o la jaula del pájaro?', 'Who cleans the cat litter or the bird cage?'),
        t('¿Cómo se despide tu mascota cuando sales de casa?', 'How does your pet say goodbye when you leave home?'),
      ],
      starters: [t('Cuando me levanto, mi…', 'When I get up, my…'), t('Salgo a pasear a las…', 'I go for a walk at…'), t('Normalmente limpia…', 'Normally … cleans')],
    },
    {
      icon: '🎾', title: t('Juegos y manías', 'Games and habits'),
      questions: [
        t('¿Cuál es el juguete favorito de tu mascota?', 'What is your pet\'s favourite toy?'),
        t('¿Qué cosa extraña hace tu animal todos los días?', 'What strange thing does your animal do every day?'),
        t('¿Qué ruido de la casa no soporta tu mascota?', 'What household noise can your pet not stand?'),
        t('¿Qué sabe hacer tu perro cuando le das una orden?', 'What can your dog do when you give it a command?'),
        t('¿Dónde se esconde tu gato cuando llega una visita?', 'Where does your cat hide when a visitor arrives?'),
      ],
      starters: [t('Su juguete favorito es…', 'Its favourite toy is…'), t('Todos los días…', 'Every day…'), t('Cuando llega alguien, se esconde…', 'When someone arrives, it hides…')],
    },
    {
      icon: '📱', title: t('Fotos y videos', 'Photos and videos'),
      questions: [
        t('¿Qué animal sale más en las fotos de tu galería?', 'Which animal appears most in the photos in your gallery?'),
        t('¿Qué video de animales miras para reír?', 'What animal video do you watch to laugh?'),
        t('¿Tu mascota tiene cuenta en redes sociales?', 'Does your pet have a social media account?'),
        t('¿Qué foto de mascota mandas cuando alguien está triste?', 'What pet photo do you send when someone is sad?'),
        t('¿Envías fotos de tu mascota a tu familia? ¿Por qué?', 'Do you send photos of your pet to your family? Why?'),
      ],
      starters: [t('En mi teléfono tengo…', 'On my phone I have…'), t('Miro videos de…', 'I watch videos of…'), t('Cuando alguien está triste, mando…', 'When someone is sad, I send…')],
    },
    {
      icon: '💰', title: t('Cuánto cuesta una mascota', 'How much a pet costs'),
      questions: [
        t('¿Cuánto cuesta la comida de tu mascota cada mes?', 'How much does your pet\'s food cost every month?'),
        t('¿Qué cosa para perros o gatos compras sin necesitarla?', 'What dog or cat item do you buy without needing it?'),
        t('¿Tu perro lleva ropa cuando hace frío?', 'Does your dog wear clothes when it is cold?'),
        t('¿Qué regalo compras a un animal en su cumpleaños?', 'What present do you buy an animal on its birthday?'),
        t('¿Qué mascota cuesta poco dinero y cuál cuesta mucho?', 'Which pet costs little money and which costs a lot?'),
      ],
      starters: [t('Cada mes gasto…', 'Every month I spend…'), t('En la tienda compro…', 'At the shop I buy…'), t('Un animal caro es…', 'An expensive animal is…')],
    },
    {
      icon: '🩺', title: t('El veterinario', 'The vet'),
      questions: [
        t('¿Qué hace tu mascota cuando va al veterinario?', 'What does your pet do when it goes to the vet?'),
        t('¿Cómo llevas a tu gato al veterinario?', 'How do you take your cat to the vet?'),
        t('¿Cómo sabes que tu perro o tu gato no se siente bien?', 'How do you know that your dog or cat does not feel well?'),
        t('¿Cuántas veces al año va tu mascota al médico de animales?', 'How many times a year does your pet go to the animal doctor?'),
        t('¿Qué hace tu mascota cuando tú pasas el día en la cama?', 'What does your pet do when you spend the day in bed?'),
      ],
      starters: [t('En el veterinario, mi…', 'At the vet, my…'), t('Lo llevo en…', 'I take it in…'), t('Cuando está enfermo…', 'When it is ill…')],
    },
    {
      icon: '🧳', title: t('Las vacaciones', 'The holidays'),
      questions: [
        t('¿A qué amigo o familiar dejas tus animales en vacaciones?', 'Which friend or relative do you leave your animals with on holiday?'),
        t('¿Qué transporte es mejor para viajar con un gato?', 'What transport is best for travelling with a cat?'),
        t('¿Qué hotel o casa acepta animales en tu ciudad?', 'Which hotel or house accepts animals in your city?'),
        t('¿Qué cosas de tu perro van en tu mochila de viaje?', 'Which of your dog\'s things go in your travel backpack?'),
        t('¿Qué hace tu animal cuando vuelves a casa después del viaje?', 'What does your animal do when you come home after a trip?'),
      ],
      starters: [t('Cuando viajo, mi mascota…', 'When I travel, my pet…'), t('Lo mejor es el…', 'The best is the…'), t('Cuando vuelvo…', 'When I come back…')],
    },
  ],
};
