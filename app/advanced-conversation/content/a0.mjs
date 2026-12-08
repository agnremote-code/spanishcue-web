// Preguntas que dan ganas de hablar · A0: tu día, tu gente, tu ciudad y tus sueños. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Preguntas cortas para hablar de tu vida: tu día, tu gente, tu ciudad, lo que te gusta y lo que sueñas.", "Short questions to talk about your life: your day, your people, your city, what you like and what you dream about."),
  categorias: [
    {
      icon: "☀️", title: t("Mi día", "My day"),
      questions: [
        t("¿En qué hora del día te sientes más tú?", "At what hour of the day do you feel most like yourself?"),
        t("¿Qué te quitas primero al volver a casa: zapatos, reloj o preocupaciones?", "What do you take off first when you get home: shoes, watch or worries?"),
        t("¿Qué día de la semana tiene un color especial para ti?", "Which day of the week has a special colour for you?"),
        t("¿Qué voz te alegra escuchar casi todos los días?", "Whose voice are you happy to hear almost every day?"),
        t("¿Qué cosa pequeña te pone contento hoy?", "What small thing makes you happy today?"),
      ],
      starters: [t("Mi momento favorito es…", "My favorite moment is…"), t("Todos los días…", "Every day…"), t("Me pone contento…", "It makes me happy…")],
    },
    {
      icon: "👨‍👩‍👧", title: t("Mi gente", "My people"),
      questions: [
        t("¿Qué persona de tu familia te hace llorar de risa?", "Who in your family makes you cry with laughter?"),
        t("¿Qué amistad tuya es más vieja que tu teléfono?", "Which of your friendships is older than your phone?"),
        t("¿Quién se entera primero de tus buenas noticias?", "Who finds out about your good news first?"),
        t("¿Qué abuelo, abuela o vecino mayor te enseña algo importante?", "Which grandparent or older neighbour teaches you something important?"),
        t("¿Qué plato de tu familia nadie cocina igual?", "What family dish does nobody else cook the same way?"),
      ],
      starters: [t("Mi … es muy…", "My … is very…"), t("Conozco a … desde…", "I have known … since…"), t("Admiro a … porque…", "I admire … because…")],
    },
    {
      icon: "🍲", title: t("Comida y sabores", "Food and flavors"),
      questions: [
        t("¿Qué sabor es, para ti, el sabor de casa?", "What flavour is, for you, the taste of home?"),
        t("¿Qué sabes cocinar sin mirar una receta?", "What can you cook without looking at a recipe?"),
        t("¿Qué comida es tu abrazo en un día gris?", "What food is your hug on a grey day?"),
        t("¿Qué sabor nuevo descubriste este año?", "What new flavour did you discover this year?"),
        t("¿Qué plato extranjero te da curiosidad y miedo a la vez?", "What foreign dish makes you curious and scared at the same time?"),
      ],
      starters: [t("Me recuerda a…", "It reminds me of…"), t("Cuando estoy triste como…", "When I am sad I eat…"), t("Quiero probar…", "I want to try…")],
    },
    {
      icon: "🏙️", title: t("Mi ciudad", "My city"),
      questions: [
        t("¿Dónde te sientas en tu ciudad para mirar a la gente?", "Where do you sit in your city to watch people?"),
        t("¿Qué sonidos de tu calle conoces de memoria?", "What sounds of your street do you know by heart?"),
        t("¿Por qué calle caminas cuando quieres pensar?", "Which street do you walk down when you want to think?"),
        t("¿Qué cambiarías en tu barrio?", "What would you change in your neighborhood?"),
        t("¿Qué lugar de tu ciudad no aparece en las guías y debería?", "What place in your city is not in the guidebooks but should be?"),
      ],
      starters: [t("Me gusta mucho…", "I really like…"), t("Desde mi ventana escucho…", "From my window I hear…"), t("Recomiendo…", "I recommend…")],
    },
    {
      icon: "🎧", title: t("Cosas que me gustan", "Things I like"),
      questions: [
        t("¿Qué música suena en tu casa los sábados?", "What music plays in your home on Saturdays?"),
        t("¿Cómo es un domingo perfecto, sin reloj, para ti?", "What is a perfect Sunday, with no clock, like for you?"),
        t("¿Qué objeto viejo de tu casa nunca vas a tirar?", "What old object in your home will you never throw away?"),
        t("¿Qué color te representa hoy?", "What colour represents you today?"),
        t("¿Qué serie o película ves muchas veces?", "What series or movie do you watch many times?"),
      ],
      starters: [t("Canto…", "I sing…"), t("En mi día libre…", "On my day off…"), t("Es especial porque…", "It is special because…")],
    },
    {
      icon: "🌈", title: t("Mis sueños", "My dreams"),
      questions: [
        t("¿Qué país te llama aunque no lo conoces?", "What country calls you even though you do not know it?"),
        t("¿Qué idioma quieres hablar muy bien?", "What language do you want to speak very well?"),
        t("¿Cómo es la casa de tus sueños?", "What is your dream house like?"),
        t("¿Qué cosa nueva quieres saber hacer antes de diciembre?", "What new thing do you want to be able to do before December?"),
        t("¿Qué trabajo es tu sueño?", "What job is your dream?"),
      ],
      starters: [t("Quiero visitar…", "I want to visit…"), t("Mi casa ideal tiene…", "My ideal house has…"), t("Este año quiero…", "This year I want…")],
    },
  ],
};
