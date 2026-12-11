// Lo que el dinero no compra · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Lo que el dinero no compra es solo el punto de partida: cosas gratis, los colores, el desayuno, el deporte, la familia y el cine. Gira la ruleta y habla de tu vida.", "What money can't buy is only the starting point: free things, colours, breakfast, sport, family and films. Spin the wheel and talk about your life."),
  categorias: [
    {
      icon: "🎁", title: t("Cosas sin precio", "Priceless things"),
      questions: [
        t("¿Qué cosa gratis te pone feliz cada día?", "What free thing makes you happy every day?"),
        t("¿Qué amigo te ayuda sin pedir nada?", "Which friend helps you without asking for anything?"),
        t("¿Quién te hace reír sin hacer nada especial?", "Who makes you laugh without doing anything special?"),
        t("¿Dónde miras el atardecer gratis en tu ciudad?", "Where do you watch the sunset for free in your city?"),
        t("¿Qué canción te regaló una persona querida?", "Which song did a dear person give you?"),
      ],
      starters: [t("Me pone feliz…", "It makes me happy…"), t("Mi amigo me ayuda con…", "My friend helps me with…"), t("Un lugar gratis es…", "A free place is…")],
    },
    {
      icon: "🎨", title: t("Los colores", "Colours"),
      questions: [
        t("¿De qué color es tu taza preferida?", "What colour is your favourite mug?"),
        t("¿Qué color hay mucho en tu cocina?", "Which colour is everywhere in your kitchen?"),
        t("¿Qué color eliges para un coche nuevo?", "Which colour do you choose for a new car?"),
        t("¿Qué color no usas nunca en tu ropa?", "Which colour do you never wear?"),
        t("¿Qué color tiene el cielo cuando sales de casa?", "What colour is the sky when you leave home?"),
      ],
      starters: [t("Mi color es el…", "My colour is…"), t("Nunca llevo…", "I never wear…"), t("Mi coche nuevo es…", "My new car is…")],
    },
    {
      icon: "🥐", title: t("El desayuno", "Breakfast"),
      questions: [
        t("¿Qué desayunas un domingo tranquilo?", "What do you have for breakfast on a quiet Sunday?"),
        t("¿Desayunas en casa o en un bar del barrio?", "Do you have breakfast at home or in a local café?"),
        t("¿Qué desayuno típico de tu país recomiendas?", "Which typical breakfast from your country do you recommend?"),
        t("¿Qué desayuno de un hotel recuerdas?", "Which hotel breakfast do you remember?"),
        t("¿Qué bebida caliente necesitas para despertar?", "Which hot drink do you need to wake up?"),
      ],
      starters: [t("Los domingos desayuno…", "On Sundays I have…"), t("Te recomiendo…", "I recommend…"), t("Para despertar tomo…", "To wake up I drink…")],
    },
    {
      icon: "⚽", title: t("El deporte", "Sport"),
      questions: [
        t("¿Qué partido importante viste en un bar?", "Which big match did you watch in a bar?"),
        t("¿Qué deporte practicabas en la escuela?", "Which sport did you play at school?"),
        t("¿Qué equipo es importante en tu casa?", "Which team is important in your home?"),
        t("¿Qué deporte es muy popular en tu ciudad?", "Which sport is very popular in your city?"),
        t("¿Qué camiseta de un equipo tienes en casa?", "Which team shirt do you have at home?"),
      ],
      starters: [t("Vi el partido de…", "I watched the match of…"), t("En la escuela jugaba…", "At school I played…"), t("En mi ciudad juegan…", "In my city they play…")],
    },
    {
      icon: "👨‍👩‍👧", title: t("La familia", "Family"),
      questions: [
        t("¿Qué tío o tía tiene una vida muy diferente?", "Which uncle or aunt has a very different life?"),
        t("¿Qué abuelo o abuela te cuenta historias?", "Which grandparent tells you stories?"),
        t("¿Qué hace tu familia junta en las fiestas?", "What does your family do together on holidays?"),
        t("¿Quién llama primero en los cumpleaños de tu familia?", "Who calls first on birthdays in your family?"),
        t("¿Qué foto de familia tienes en tu casa?", "Which family photo do you have at home?"),
      ],
      starters: [t("Mi tía…", "My aunt…"), t("En las fiestas…", "On holidays…"), t("En casa tengo una foto de…", "At home I have a photo of…")],
    },
    {
      icon: "🎬", title: t("El cine", "Films"),
      questions: [
        t("¿Qué película miras cuando estás triste?", "Which film do you watch when you are sad?"),
        t("¿Qué película te hizo llorar en el cine?", "Which film made you cry at the cinema?"),
        t("¿Qué actor o actriz te encanta?", "Which actor or actress do you love?"),
        t("¿Qué comes cuando miras una película?", "What do you eat when you watch a film?"),
        t("¿Qué película de niño miraste muchas veces?", "Which film did you watch many times as a child?"),
      ],
      starters: [t("Cuando estoy triste miro…", "When I am sad I watch…"), t("Me encanta…", "I love…"), t("De niño miraba…", "As a child I watched…")],
    },
  ],
};
