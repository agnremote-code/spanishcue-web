// Lo que el dinero no compra · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para discutir con matices: la riqueza y la moral, la verdad, el tiempo, la nostalgia, la libertad y los héroes. Sostienes ideas complejas con ejemplos y contraargumentos.", "Six topics to discuss with nuance: wealth and morality, truth, time, nostalgia, freedom and heroes. You hold complex ideas with examples and counterarguments."),
  categorias: [
    {
      icon: "💎", title: t("La riqueza y la moral", "Wealth and morality"),
      questions: [
        t("¿Hasta qué punto se puede acumular una gran fortuna sin perjudicar a nadie por el camino?", "To what extent can someone build a great fortune without harming anyone along the way?"),
        t("¿Qué obligaciones morales debería tener alguien que hereda una fortuna que no ganó?", "What moral obligations should someone have who inherits a fortune they didn't earn?"),
        t("¿Por qué admiramos a los millonarios y a la vez desconfiamos de ellos?", "Why do we admire millionaires and distrust them at the same time?"),
        t("¿Qué opinas de la filantropía de los multimillonarios como forma de limpiar su imagen?", "What do you think of billionaires' philanthropy as a way of cleaning up their image?"),
        t("¿Qué dice de una sociedad que el valor de una persona se mida por lo que gana?", "What does it say about a society that a person's worth is measured by what they earn?"),
      ],
      starters: [t("Dudo que se pueda…", "I doubt it's possible to…"), t("Quien hereda debería…", "Whoever inherits should…"), t("Eso revela que…", "That reveals that…")],
    },
    {
      icon: "🔍", title: t("La verdad", "Truth"),
      questions: [
        t("¿Qué verdades preferirías callar aunque alguien te las pida con insistencia?", "What truths would you rather keep quiet even if someone insistently asks you for them?"),
        t("¿Cómo distingues una verdad incómoda de una opinión disfrazada de hecho?", "How do you tell an uncomfortable truth from an opinion disguised as fact?"),
        t("¿Qué mentira piadosa sigues contando para proteger a alguien que quieres?", "What white lie do you keep telling to protect someone you love?"),
        t("¿Qué consecuencias tiene para la convivencia que cada grupo viva en su propia versión de los hechos?", "What consequences does it have for living together when each group lives in its own version of the facts?"),
        t("¿Qué papel tienen los periodistas cuando la verdad molesta a quienes los financian?", "What role do journalists have when the truth bothers those who fund them?"),
      ],
      starters: [t("Hay verdades que…", "There are truths that…"), t("Sigo diciendo que…", "I keep saying that…"), t("El periodismo debería…", "Journalism should…")],
    },
    {
      icon: "⏳", title: t("El tiempo", "Time"),
      questions: [
        t("¿Por qué el tiempo parece acelerarse a medida que envejecemos?", "Why does time seem to speed up as we get older?"),
        t("¿Cuántas horas de tu semana venderías y cuáles no venderías a ningún precio?", "How many hours of your week would you sell, and which would you not sell at any price?"),
        t("¿Qué significa para ti perder el tiempo, si es que existe tal cosa?", "What does wasting time mean to you, if there is such a thing?"),
        t("¿Qué relación ves entre el ritmo de vida actual y la sensación de vacío?", "What connection do you see between today's pace of life and the feeling of emptiness?"),
        t("¿Qué harías con un año entero libre de obligaciones económicas?", "What would you do with a whole year free of financial obligations?"),
      ],
      starters: [t("El tiempo se acelera porque…", "Time speeds up because…"), t("No vendería…", "I wouldn't sell…"), t("Perder el tiempo es…", "Wasting time is…")],
    },
    {
      icon: "📼", title: t("La nostalgia", "Nostalgia"),
      questions: [
        t("¿Por qué tendemos a embellecer el pasado y olvidar lo que dolía?", "Why do we tend to beautify the past and forget what hurt?"),
        t("¿De qué época que no viviste sientes una nostalgia extraña?", "For which era you didn't live through do you feel a strange nostalgia?"),
        t("¿Qué riesgo político ves en los discursos que prometen volver a un pasado mejor?", "What political risk do you see in speeches that promise a return to a better past?"),
        t("¿Qué objeto guardas solo por lo que te hace sentir cuando lo miras?", "What object do you keep only for what it makes you feel when you look at it?"),
        t("¿Hasta qué punto la nostalgia nos impide disfrutar del presente?", "To what extent does nostalgia stop us from enjoying the present?"),
      ],
      starters: [t("Embellecemos el pasado porque…", "We beautify the past because…"), t("Siento nostalgia de…", "I feel nostalgic for…"), t("Guardo…", "I keep…")],
    },
    {
      icon: "🦅", title: t("La libertad", "Freedom"),
      questions: [
        t("¿En qué sentido somos más libres que nuestros abuelos, más allá de tener más opciones de consumo?", "In what sense are we freer than our grandparents, beyond having more consumer choices?"),
        t("¿Qué libertad renunciarías a tener a cambio de más seguridad o estabilidad?", "What freedom would you give up in exchange for more security or stability?"),
        t("¿Qué decisión de tu vida tomaste con verdadera libertad y cuál por presión?", "Which decision in your life did you make with real freedom, and which under pressure?"),
        t("¿Dónde termina tu libertad de expresión y empieza el daño a otros?", "Where does your freedom of expression end and harm to others begin?"),
        t("¿Qué ataduras elegidas te hacen, paradójicamente, sentir más libre?", "What chosen ties paradoxically make you feel freer?"),
      ],
      starters: [t("Somos más libres porque…", "We are freer because…"), t("Renunciaría a…", "I would give up…"), t("Me siento libre cuando…", "I feel free when…")],
    },
    {
      icon: "🦸", title: t("Los héroes", "Heroes"),
      questions: [
        t("¿Qué persona anónima de tu entorno merece más reconocimiento que cualquier celebridad?", "Which anonymous person around you deserves more recognition than any celebrity?"),
        t("¿Por qué las sociedades necesitan héroes y qué pasa cuando caen del pedestal?", "Why do societies need heroes, and what happens when they fall from their pedestal?"),
        t("¿Cómo separas la obra de un artista de una vida privada que te parece reprobable?", "How do you separate an artist's work from a private life you find reprehensible?"),
        t("¿Qué acto valiente presenciaste que nadie más pareció notar?", "What brave act did you witness that nobody else seemed to notice?"),
        t("¿Qué héroe de tu infancia ya no admirarías hoy y por qué cambió tu mirada?", "Which childhood hero would you no longer admire today, and why did your view change?"),
      ],
      starters: [t("Merece reconocimiento…", "… deserves recognition."), t("Necesitamos héroes porque…", "We need heroes because…"), t("Ya no admiraría a…", "I would no longer admire…")],
    },
  ],
};
