// Cuestión de suerte · B1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar: las casualidades, recibir gente en casa, comer bien, la música en vivo, pedir un aumento y los mayores con la tecnología.", "Six topics to give opinions and tell stories: coincidences, having people over, eating well, live music, asking for a raise and older people with technology."),
  categorias: [
    {
      icon: "🍀", title: t("Las casualidades", "Coincidences"),
      questions: [
        t("¿Qué coincidencia rara con un desconocido te dejó sin palabras?", "Which strange coincidence with a stranger left you speechless?"),
        t("¿Qué encuentro por azar te cambió la vida?", "Which chance meeting changed your life?"),
        t("¿Crees que las casualidades tienen algún significado o son solo números?", "Do you think coincidences mean something or are they just numbers?"),
        t("¿Qué oportunidad apareció justo cuando ya no la esperabas?", "Which opportunity appeared just when you no longer expected it?"),
        t("¿Qué habría pasado si aquel día hubieras tomado otro camino?", "What would have happened if you had taken another route that day?"),
      ],
      starters: [t("Una vez, por casualidad…", "Once, by chance…"), t("Creo que las casualidades…", "I think coincidences…"), t("Si aquel día…", "If that day…")],
    },
    {
      icon: "🏡", title: t("Recibir gente en casa", "Having people over"),
      questions: [
        t("¿Qué haces para que una visita se sienta cómoda en tu casa?", "What do you do so a guest feels comfortable in your home?"),
        t("¿Cuántos días puede quedarse un invitado antes de ser demasiado?", "How many days can a guest stay before it is too much?"),
        t("¿Qué gesto de bienvenida de tu país sorprende a los extranjeros?", "Which welcoming gesture in your country surprises foreigners?"),
        t("¿Qué es peor como anfitrión: la casa desordenada o la comida escasa?", "What is worse as a host: a messy house or not enough food?"),
        t("¿Quién te recibió alguna vez como si fueras de la familia?", "Who once welcomed you as if you were family?"),
      ],
      starters: [t("Para que se sienta cómodo…", "To make them feel comfortable…"), t("En mi país es normal…", "In my country it's normal…"), t("Me recibió…", "… welcomed me.")],
    },
    {
      icon: "🥗", title: t("Comer bien", "Eating well"),
      questions: [
        t("¿Qué significa para ti comer bien: comer sano, rico o acompañado?", "What does eating well mean to you: eating healthily, tastily or with company?"),
        t("¿Qué hábito de comida cambiaste en los últimos años?", "Which eating habit have you changed in recent years?"),
        t("¿Por qué crees que la comida rápida gusta tanto aunque sabemos que no es sana?", "Why do you think fast food is so popular even though we know it isn't healthy?"),
        t("¿Qué plato casero te gustaría saber cocinar perfectamente?", "Which home-made dish would you like to know how to cook perfectly?"),
        t("¿Cuánto tiempo dedicas a comer en un día normal de trabajo?", "How much time do you spend eating on a normal working day?"),
      ],
      starters: [t("Para mí, comer bien es…", "For me, eating well is…"), t("Antes comía…, ahora…", "I used to eat…, now…"), t("Me gustaría saber cocinar…", "I'd like to know how to cook…")],
    },
    {
      icon: "🎸", title: t("La música en vivo", "Live music"),
      questions: [
        t("¿Qué concierto te dejó sin voz y por qué fue especial?", "Which concert left you without a voice and why was it special?"),
        t("¿Qué prefieres: un festival enorme o un bar pequeño con un músico?", "What do you prefer: a huge festival or a small bar with one musician?"),
        t("¿Qué artista te gustaría ver en directo antes de que se retire?", "Which artist would you like to see live before they retire?"),
        t("¿Qué opinas de la gente que graba todo el concierto con el móvil?", "What do you think of people who film the whole concert on their phone?"),
        t("¿Cuánto pagarías como máximo por una entrada para tu grupo favorito?", "What is the most you would pay for a ticket to your favourite band?"),
      ],
      starters: [t("El mejor concierto fue…", "The best concert was…"), t("Me gustaría ver a…", "I'd like to see…"), t("Pagaría como máximo…", "I'd pay at most…")],
    },
    {
      icon: "💼", title: t("Pedir un aumento", "Asking for a raise"),
      questions: [
        t("¿Qué le dirías a tu jefe para pedirle más sueldo?", "What would you say to your boss to ask for a higher salary?"),
        t("¿Por qué a mucha gente le da vergüenza hablar de su salario?", "Why are many people embarrassed to talk about their salary?"),
        t("¿Qué vale más para ti en un empleo además del dinero?", "What is worth more to you in a job besides money?"),
        t("¿Cómo te preparas para una conversación difícil en el trabajo?", "How do you prepare for a difficult conversation at work?"),
        t("¿Qué harías si un compañero con el mismo puesto ganara mucho más que tú?", "What would you do if a colleague in the same position earned much more than you?"),
      ],
      starters: [t("Le diría que…", "I would tell them that…"), t("Para mí vale más…", "For me … is worth more."), t("Me preparo…", "I prepare…")],
    },
    {
      icon: "👵", title: t("Los mayores y la tecnología", "Older people and technology"),
      questions: [
        t("¿Qué le enseñaste a hacer con el móvil a alguien mayor?", "What did you teach an older person to do on their phone?"),
        t("¿Qué invento te costará entender cuando tengas ochenta años?", "Which invention will be hard for you to understand when you are eighty?"),
        t("¿Qué pueden enseñarnos los mayores que no está en internet?", "What can older people teach us that isn't on the internet?"),
        t("¿Por qué algunos bancos y oficinas dejan solos a los mayores con tanta tecnología?", "Why do some banks and offices leave older people on their own with so much technology?"),
        t("¿Qué abuelo o abuela de tu entorno se defiende muy bien con internet?", "Which grandparent around you manages very well with the internet?"),
      ],
      starters: [t("Le enseñé a…", "I taught them to…"), t("De mayor me costará…", "When I'm old I'll find … hard."), t("Los mayores saben…", "Older people know…")],
    },
  ],
};
