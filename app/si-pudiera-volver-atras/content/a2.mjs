// Si pudiera volver atrás · A2: stories from your own life, one different topic per category. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis historias de tu vida: una decisión que cambiarías, un logro, un examen difícil, un amigo de la infancia, una comida inolvidable y un día de mala suerte. Cuentas qué pasó y cómo te sentiste.", "Six stories from your life: a decision you would change, an achievement, a hard exam, a childhood friend, an unforgettable meal and an unlucky day. You tell what happened and how you felt."),
  categorias: [
    {
      icon: "🔙", title: t("Una decisión que cambiarías", "A decision you would change"),
      questions: [
        t("¿Qué decisión rápida tomaste y salió muy bien?", "What quick decision did you make that turned out really well?"),
        t("¿Qué oportunidad dejaste pasar y todavía recuerdas?", "What opportunity did you let pass that you still remember?"),
        t("¿Qué consejo no escuchaste y luego entendiste?", "What advice did you ignore and only understood later?"),
        t("¿Qué cosa compraste y luego quisiste devolver?", "What did you buy and then want to return?"),
        t("¿Qué consejo le darías a tu yo de quince años?", "What advice would you give your fifteen-year-old self?"),
      ],
      starters: [t("Esa decisión…", "That decision…"), t("Si pudiera volver atrás…", "If I could go back…"), t("Ahora entiendo que…", "Now I understand that…")],
    },
    {
      icon: "🏆", title: t("Un logro", "An achievement"),
      questions: [
        t("¿De qué logro tuyo nadie sabe casi nada?", "Which of your achievements does almost nobody know about?"),
        t("¿Qué cosa difícil conseguiste sin ayuda?", "What difficult thing did you achieve without help?"),
        t("¿Quién celebró contigo tu último logro?", "Who celebrated your last achievement with you?"),
        t("¿Qué meta te costó más de un año alcanzar?", "What goal took you more than a year to reach?"),
        t("¿Qué premio o diploma guardas con cariño?", "What prize or diploma do you keep with affection?"),
      ],
      starters: [t("Estoy orgulloso/a de…", "I'm proud of…"), t("Me costó mucho…", "It was really hard for me to…"), t("Lo celebramos con…", "We celebrated with…")],
    },
    {
      icon: "📝", title: t("Un examen difícil", "A hard exam"),
      questions: [
        t("¿Qué examen te puso más nervioso en tu vida?", "Which exam made you the most nervous in your life?"),
        t("¿Cómo estudiaste para tu examen más importante?", "How did you study for your most important exam?"),
        t("¿Qué examen suspendiste y luego aprobaste?", "Which exam did you fail and then pass?"),
        t("¿Qué prueba práctica, como el carné de conducir, recuerdas bien?", "What practical test, like the driving test, do you remember well?"),
        t("¿Qué truco usabas para memorizar cosas?", "What trick did you use to memorise things?"),
      ],
      starters: [t("El examen más difícil fue…", "The hardest exam was…"), t("La noche antes…", "The night before…"), t("Al final…", "In the end…")],
    },
    {
      icon: "🤝", title: t("Un amigo de la infancia", "A childhood friend"),
      questions: [
        t("¿Qué juego inventaste con un amigo de niño?", "What game did you invent with a friend as a child?"),
        t("¿Qué aventura viviste con un amigo de niño?", "What adventure did you have with a friend as a child?"),
        t("¿Qué amigo de la infancia perdiste de vista y extrañas?", "Which childhood friend did you lose touch with and miss?"),
        t("¿Por qué te peleaste con un amigo cuando eras pequeño?", "Why did you fight with a friend when you were little?"),
        t("¿Qué secreto compartiste con un amigo de la escuela?", "What secret did you share with a school friend?"),
      ],
      starters: [t("Lo/la conocí en…", "I met him/her at…"), t("Una vez nosotros…", "Once we…"), t("Todavía hablamos de…", "We still talk about…")],
    },
    {
      icon: "🍽️", title: t("Una comida inolvidable", "An unforgettable meal"),
      questions: [
        t("¿Qué plato extranjero intentaste cocinar en casa?", "What foreign dish did you try to cook at home?"),
        t("¿Qué plato te preparó alguien en un momento difícil?", "What dish did someone make for you at a hard time?"),
        t("¿Qué cena especial organizaste tú?", "What special dinner did you organise yourself?"),
        t("¿Qué plato aburrido de tu infancia hoy te parece rico?", "What boring dish from your childhood do you find tasty today?"),
        t("¿En qué comida familiar pasó algo divertido?", "At which family meal did something funny happen?"),
      ],
      starters: [t("La comida que más recuerdo es…", "The meal I remember most is…"), t("Me la preparó…", "It was made for me by…"), t("Me sorprendió porque…", "It surprised me because…")],
    },
    {
      icon: "🌧️", title: t("Un día de mala suerte", "An unlucky day"),
      questions: [
        t("¿Qué día de tu vida salió todo al revés?", "Which day of your life went completely wrong?"),
        t("¿Qué perdiste en el peor momento posible?", "What did you lose at the worst possible moment?"),
        t("¿Qué viaje tuvo un comienzo desastroso?", "Which trip had a disastrous start?"),
        t("¿Qué desconocido te salvó en un mal día?", "What stranger saved you on a bad day?"),
        t("¿Qué mala suerte se convirtió luego en buena suerte?", "What bad luck later turned into good luck?"),
      ],
      starters: [t("Ese día todo empezó cuando…", "That day it all started when…"), t("Por suerte…", "Luckily…"), t("Al final fue bueno porque…", "In the end it was good because…")],
    },
  ],
};
