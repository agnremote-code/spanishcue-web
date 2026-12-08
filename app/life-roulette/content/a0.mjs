// La ruleta de tu vida · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Gira la ruleta: tu casa, tu infancia, tu familia, tu cuerpo, tu mundo y tus planes. Preguntas cortas para hablar de tu vida.", "Spin the wheel: your home, your childhood, your family, your body, your world and your plans. Short questions to talk about your life."),
  categorias: [
    {
      icon: "🏠", title: t("Mi casa", "My home"),
      questions: [
        t("¿Qué parte de tu casa dice mucho de ti?", "Which part of your home says a lot about you?"),
        t("¿Qué planta, foto o cuadro alegra tu casa?", "Which plant, photo or picture brightens your home?"),
        t("¿Qué ventana de tu casa tiene la mejor vista?", "Which window in your home has the best view?"),
        t("¿Quién visita tu casa con frecuencia?", "Who visits your home often?"),
        t("¿Qué casa de tu infancia recuerdas bien?", "Which childhood home do you remember well?"),
      ],
      starters: [t("En mi casa…", "In my home…"), t("Quiero tener…", "I want to have…"), t("Me visita…", "… visits me")],
    },
    {
      icon: "🧸", title: t("Cuando era pequeño", "When I was little"),
      questions: [
        t("¿A qué jugabas con tus hermanos o primos?", "What did you play with your siblings or cousins?"),
        t("¿Qué dibujo animado veías de pequeño o pequeña?", "Which cartoon did you watch as a child?"),
        t("¿Qué travesura hacías de pequeño o pequeña?", "What mischief did you get up to as a child?"),
        t("¿Qué adulto te hacía reír cuando eras niño o niña?", "Which adult made you laugh when you were a child?"),
        t("¿Qué miedo tenías a los seis años?", "What were you afraid of at six?"),
      ],
      starters: [t("Jugaba a…", "I played…"), t("Veía…", "I watched…"), t("Me contaba historias…", "… told me stories")],
    },
    {
      icon: "👪", title: t("Familia", "Family"),
      questions: [
        t("¿Qué gesto heredaste de tu mamá o de tu papá?", "Which gesture did you inherit from your mom or dad?"),
        t("¿Qué hacen juntos en tu familia los domingos?", "What does your family do together on Sundays?"),
        t("¿Qué palabra usa mucho tu mamá o tu papá?", "Which word does your mom or dad use a lot?"),
        t("¿Qué historia de tu familia cuentan siempre en las fiestas?", "Which family story do they always tell at celebrations?"),
        t("¿Qué fiesta familiar te gusta más del año?", "Which family celebration do you like most in the year?"),
      ],
      starters: [t("Me parezco a…", "I look like…"), t("Los domingos…", "On Sundays…"), t("Siempre dice…", "… always says")],
    },
    {
      icon: "💪", title: t("Mi cuerpo y mi salud", "My body and my health"),
      questions: [
        t("¿Qué haces para sentirte fuerte?", "What do you do to feel strong?"),
        t("¿Qué te enseña tu cuerpo cuando estás triste?", "What does your body teach you when you are sad?"),
        t("¿Qué bebida tomas todas las mañanas?", "What drink do you have every morning?"),
        t("¿Qué parte del cuerpo te duele cuando estás cansado?", "Which part of your body hurts when you are tired?"),
        t("¿Qué hábito sano quieres empezar este mes?", "Which healthy habit do you want to start this month?"),
      ],
      starters: [t("Para sentirme fuerte…", "To feel strong…"), t("Por la mañana tomo…", "In the morning I drink…"), t("Este mes quiero…", "This month I want…")],
    },
    {
      icon: "🌎", title: t("Mi mundo", "My world"),
      questions: [
        t("¿Qué cosa del mundo te da esperanza?", "What in the world gives you hope?"),
        t("¿Qué idioma suena a música para ti?", "Which language sounds like music to you?"),
        t("¿Qué país te gustaría entender mejor?", "Which country would you like to understand better?"),
        t("¿Qué cosa injusta ves cerca de tu casa?", "What unfair thing do you see near your home?"),
        t("¿Qué persona famosa te cae bien?", "Which famous person do you like?"),
      ],
      starters: [t("Esta semana escuché…", "This week I heard…"), t("Me parece bonita…", "I think … is beautiful"), t("En mi barrio…", "In my neighbourhood…")],
    },
    {
      icon: "🎯", title: t("Mis planes", "My plans"),
      questions: [
        t("¿Qué meta pequeña tienes para esta semana?", "What small goal do you have for this week?"),
        t("¿Qué plan tienes con un amigo o una amiga?", "What plan do you have with a friend?"),
        t("¿Qué quieres comprar con tu próximo sueldo?", "What do you want to buy with your next salary?"),
        t("¿Qué lugar nuevo quieres conocer cerca de casa?", "Which new place near home do you want to see?"),
        t("¿Qué cosa difícil quieres terminar pronto?", "Which difficult thing do you want to finish soon?"),
      ],
      starters: [t("Voy a…", "I am going to…"), t("Quiero comprar…", "I want to buy…"), t("Quiero terminar…", "I want to finish…")],
    },
  ],
};
