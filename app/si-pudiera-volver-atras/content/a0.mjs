// Si pudiera volver atrás · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Volver atrás es solo el punto de partida: tu cumpleaños, tu casa, la naturaleza, tu infancia, las estaciones y tus cosas favoritas. Preguntas cortas sobre tu vida.", "Going back is only the starting point: your birthday, your home, nature, your childhood, the seasons and your favourite things. Short questions about your life."),
  categorias: [
    {
      icon: "🎂", title: t("Mi cumpleaños", "My birthday"),
      questions: [
        t("¿Quién te gustaría que estuviera en tu próximo cumpleaños?", "Who would you like to be at your next birthday?"),
        t("¿Qué sabor de tarta pides para tu día especial?", "Which cake flavour do you ask for on your special day?"),
        t("¿Qué haces la mañana de tu cumpleaños?", "What do you do on the morning of your birthday?"),
        t("¿Cómo celebran los cumpleaños en tu familia?", "How does your family celebrate birthdays?"),
        t("¿A qué edad quieres volver por un día?", "Which age do you want to go back to for one day?"),
      ],
      starters: [t("Mi cumpleaños es en…", "My birthday is in…"), t("Para mi cumpleaños quiero…", "For my birthday I want…"), t("La mejor edad es…", "The best age is…")],
    },
    {
      icon: "🏠", title: t("Mi casa", "My home"),
      questions: [
        t("¿En qué rincón de tu casa lees o descansas?", "In which corner of your home do you read or rest?"),
        t("¿Qué mueble de tu casa tiene una historia?", "Which piece of furniture in your home has a story?"),
        t("¿Qué sonido escuchas desde tu cama por la mañana?", "What sound do you hear from your bed in the morning?"),
        t("¿Qué cambias primero en una casa nueva?", "What do you change first in a new home?"),
        t("¿Cuántas personas viven contigo ahora?", "How many people live with you now?"),
      ],
      starters: [t("Mi habitación favorita es…", "My favourite room is…"), t("En mi casa hay…", "In my home there is…"), t("Por la ventana veo…", "From the window I see…")],
    },
    {
      icon: "🌳", title: t("Naturaleza", "Nature"),
      questions: [
        t("¿Qué lugar verde de tu ciudad te da paz?", "Which green place in your city gives you peace?"),
        t("¿Qué haces primero cuando llegas al mar?", "What do you do first when you get to the sea?"),
        t("¿Qué animal salvaje quieres ver algún día?", "Which wild animal do you want to see one day?"),
        t("¿Qué flor o fruta te recuerda a tu familia?", "Which flower or fruit reminds you of your family?"),
        t("¿Qué paisaje quieres ver con tus propios ojos?", "Which landscape do you want to see with your own eyes?"),
      ],
      starters: [t("Un lugar especial es…", "A special place is…"), t("Quiero ver…", "I want to see…"), t("Me recuerda a…", "It reminds me of…")],
    },
    {
      icon: "🧒", title: t("De niño", "As a child"),
      questions: [
        t("¿Qué juguete quieres tener otra vez?", "Which toy do you want to have again?"),
        t("¿Qué sabor de tu infancia buscas todavía?", "Which taste from your childhood do you still look for?"),
        t("¿Qué dibujos animados te encantan de pequeño?", "Which cartoons did you love when you were little?"),
        t("¿Qué profesión quieres de niño?", "Which job did you want as a child?"),
        t("¿A qué amigo de la escuela quieres llamar?", "Which school friend do you want to call?"),
      ],
      starters: [t("De niño me gusta…", "As a child I like…"), t("Quiero comer otra vez…", "I want to eat … again"), t("Mi amigo de la escuela es…", "My school friend is…")],
    },
    {
      icon: "🍂", title: t("Estaciones del año", "Seasons"),
      questions: [
        t("¿Qué mes del año es largo para ti?", "Which month of the year feels long to you?"),
        t("¿Qué ropa te pones en otoño?", "What clothes do you wear in autumn?"),
        t("¿Qué haces un domingo de invierno en casa?", "What do you do on a winter Sunday at home?"),
        t("¿Qué te gusta hacer cuando llega la primavera?", "What do you like doing when spring arrives?"),
        t("¿Qué estación del año asocias con tu familia?", "Which season do you associate with your family?"),
      ],
      starters: [t("Mi mes favorito es…", "My favourite month is…"), t("En invierno yo…", "In winter I…"), t("No me gusta…", "I don't like…")],
    },
    {
      icon: "⭐", title: t("Mis favoritos", "My favourites"),
      questions: [
        t("¿Qué color pintas en tu habitación ideal?", "Which colour do you paint your ideal bedroom?"),
        t("¿Qué taza o vaso usas siempre?", "Which mug or glass do you always use?"),
        t("¿Qué palabra de tu idioma no tiene traducción?", "Which word in your language has no translation?"),
        t("¿Qué prenda de ropa no tiras nunca?", "Which piece of clothing do you never throw away?"),
        t("¿Qué perfume o crema te recuerda a alguien?", "Which perfume or cream reminds you of someone?"),
      ],
      starters: [t("Mi color favorito es…", "My favourite colour is…"), t("Siempre llevo…", "I always carry…"), t("Me gusta la palabra…", "I like the word…")],
    },
  ],
};
