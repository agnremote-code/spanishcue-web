// Lo que sembramos · A1: everyday life topics, short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida diaria: los sábados por la mañana, la radio, los regalos, la bicicleta, cocinar para otros y los nombres. Planta una semilla y cuenta.", "Six everyday topics: Saturday mornings, the radio, presents, bikes, cooking for others and names. Plant a seed and tell your story."),
  categorias: [
    {
      icon: "☀️", title: t("Los sábados por la mañana", "Saturday mornings"),
      questions: [
        t("¿Qué haces primero un sábado al abrir los ojos?", "What's the first thing you do on a Saturday when you open your eyes?"),
        t("¿Vas al mercado o al parque los sábados temprano?", "Do you go to the market or the park early on Saturdays?"),
        t("¿Qué desayuno especial preparas solo el fin de semana?", "What special breakfast do you make only at weekends?"),
        t("¿Duermes hasta tarde o madrugas el sábado?", "Do you sleep in or get up early on Saturday?"),
        t("¿Cómo eran tus sábados cuando eras niño?", "What were your Saturdays like when you were a child?"),
      ],
      starters: [t("Los sábados me levanto…", "On Saturdays I get up…"), t("Sin prisa desayuno…", "When I'm not in a hurry I have…"), t("De niño, los sábados…", "As a child, on Saturdays…")],
    },
    {
      icon: "📻", title: t("La radio", "The radio"),
      questions: [
        t("¿En qué momento del día enciendes la radio?", "At what time of day do you turn on the radio?"),
        t("¿Qué emisora ponían en tu casa de pequeño?", "Which station did they put on at home when you were little?"),
        t("¿Prefieres la música o las noticias en la radio?", "Do you prefer music or the news on the radio?"),
        t("¿Qué programa de radio te hace reír?", "Which radio programme makes you laugh?"),
        t("¿Qué locutor de radio tiene una voz bonita para ti?", "Which radio presenter has a lovely voice for you?"),
      ],
      starters: [t("En el coche escucho…", "In the car I listen to…"), t("En mi casa ponían…", "At home they used to put on…"), t("Me hace reír…", "What makes me laugh is…")],
    },
    {
      icon: "🎁", title: t("Los regalos", "Presents"),
      questions: [
        t("¿Envuelves los regalos tú mismo o en la tienda?", "Do you wrap presents yourself or at the shop?"),
        t("¿Prefieres hacer regalos o recibirlos?", "Do you prefer giving presents or getting them?"),
        t("¿Qué regalo sorpresa organizaste para alguien querido?", "What surprise present did you organise for someone you love?"),
        t("¿Guardas los papeles de regalo bonitos?", "Do you keep pretty wrapping paper?"),
        t("¿Qué regalo te gusta hacer a tu madre o a tu padre?", "What present do you like giving your mother or father?"),
      ],
      starters: [t("Una vez organicé una sorpresa para…", "Once I organised a surprise for…"), t("Los regalos los envuelvo…", "I wrap presents…"), t("A mi madre le regalo…", "I give my mother…")],
    },
    {
      icon: "🚲", title: t("La bicicleta", "Bikes"),
      questions: [
        t("¿Qué ruta en bici harías por la costa?", "Which bike route along the coast would you do?"),
        t("¿Usas casco cuando vas en bicicleta?", "Do you wear a helmet when you ride a bike?"),
        t("¿Alquilas bicis cuando viajas a otra ciudad?", "Do you rent bikes when you travel to another city?"),
        t("¿Te caíste mucho de la bici de pequeño?", "Did you fall off your bike a lot as a child?"),
        t("¿Adónde te gustaría ir en bici un domingo?", "Where would you like to go by bike on a Sunday?"),
      ],
      starters: [t("Fui en bici por primera vez a los…", "I first rode a bike at…"), t("Por la costa iría a…", "Along the coast I would go to…"), t("Un domingo iría a…", "On a Sunday I would go to…")],
    },
    {
      icon: "🍲", title: t("Cocinar para otros", "Cooking for others"),
      questions: [
        t("¿Qué plato cocinas cuando vienen amigos?", "What dish do you cook when friends come over?"),
        t("¿Cuántos invitados caben en la mesa de tu casa?", "How many guests fit around your table at home?"),
        t("¿Qué plato te salió mal delante de invitados?", "Which dish went wrong in front of guests?"),
        t("¿Qué postre llevas a una cena en casa de amigos?", "What dessert do you bring to dinner at a friend's?"),
        t("¿Quién lava los platos después de una comida con invitados?", "Who does the washing-up after a meal with guests?"),
      ],
      starters: [t("Cuando vienen amigos cocino…", "When friends come over I cook…"), t("En mi mesa caben…", "Around my table there is room for…"), t("Una vez me salió mal…", "Once … went wrong")],
    },
    {
      icon: "🏷️", title: t("Los nombres", "Names"),
      questions: [
        t("¿Estás contento con tu nombre?", "Are you happy with your name?"),
        t("¿Cómo pronuncian mal tu nombre los extranjeros?", "How do foreigners mispronounce your name?"),
        t("¿Qué nombre de abuelo o abuela te parece precioso?", "Which grandparent's name do you find beautiful?"),
        t("¿Qué nombre te pondrías si pudieras elegir?", "What name would you give yourself if you could choose?"),
        t("¿Alguien de tu familia tiene tu mismo nombre?", "Does someone in your family have the same name as you?"),
      ],
      starters: [t("Mi nombre en otro idioma suena…", "My name in another language sounds…"), t("Un nombre precioso es…", "A beautiful name is…"), t("Si pudiera elegir, me llamaría…", "If I could choose, I'd be called…")],
    },
  ],
};
