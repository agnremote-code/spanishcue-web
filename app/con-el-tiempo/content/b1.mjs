// Con el tiempo · B1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar: improvisar, la curiosidad, los rituales, vivir el presente, las amistades largas y el hogar.", "Six topics to give opinions and tell stories: improvising, curiosity, rituals, living in the present, long friendships and home."),
  categorias: [
    {
      icon: "🎲", title: t("Improvisar", "Improvising"),
      questions: [
        t("¿Qué día improvisado terminó siendo uno de los mejores de tu vida?", "Which improvised day ended up being one of the best of your life?"),
        t("¿En qué situaciones te pone nervioso no tener un plan?", "In which situations does not having a plan make you nervous?"),
        t("¿Qué receta inventaste con lo poco que había en la nevera?", "Which recipe did you invent with the little there was in the fridge?"),
        t("¿Por qué algunas personas viajan sin reservar nada?", "Why do some people travel without booking anything?"),
        t("¿Qué parte de tu trabajo o tus estudios exige improvisar?", "Which part of your work or studies requires improvising?"),
      ],
      starters: [t("Un día, sin planearlo…", "One day, without planning it…"), t("Me pone nervioso cuando…", "It makes me nervous when…"), t("En mi trabajo tengo que…", "At work I have to…")],
    },
    {
      icon: "🔍", title: t("La curiosidad", "Curiosity"),
      questions: [
        t("¿Qué tema te tuvo enganchado buscando información hasta tarde?", "Which subject kept you hooked looking things up until late?"),
        t("¿Qué preguntas hacías de niño que molestaban a los adultos?", "What questions did you ask as a child that annoyed adults?"),
        t("¿Cómo se mantiene viva la curiosidad cuando uno trabaja todo el día?", "How do you keep curiosity alive when you work all day?"),
        t("¿Qué misterio de tu barrio o tu ciudad te gustaría resolver?", "Which mystery of your neighbourhood or city would you like to solve?"),
        t("¿Dónde está el límite entre la curiosidad y meterse en la vida de otros?", "Where is the line between curiosity and getting into other people's lives?"),
      ],
      starters: [t("Me enganché con…", "I got hooked on…"), t("De niño preguntaba…", "As a child I used to ask…"), t("Le preguntaría…", "I would ask them…")],
    },
    {
      icon: "🕯️", title: t("Los rituales", "Rituals"),
      questions: [
        t("¿Qué pequeño ritual repites cada mañana sin pensarlo?", "Which small ritual do you repeat every morning without thinking?"),
        t("¿Qué ritual de tu familia te gustaría pasar a la próxima generación?", "Which family ritual would you like to pass on to the next generation?"),
        t("¿Qué haces antes de un examen, una entrevista o un partido importante?", "What do you do before an exam, an interview or an important match?"),
        t("¿Por qué los rituales nos dan tranquilidad en momentos difíciles?", "Why do rituals give us calm in difficult moments?"),
        t("¿Qué ritual de otra cultura te sorprendió cuando lo conociste?", "Which ritual from another culture surprised you when you learnt about it?"),
      ],
      starters: [t("Cada mañana yo…", "Every morning I…"), t("En mi familia siempre…", "In my family we always…"), t("Me sorprendió que…", "It surprised me that…")],
    },
    {
      icon: "🕰️", title: t("Vivir el presente", "Living in the present"),
      questions: [
        t("¿En qué momentos del día te das cuenta de que estás pensando en el futuro?", "At what moments of the day do you notice you are thinking about the future?"),
        t("¿Qué conversación reciente se te pasó volando sin mirar el reloj?", "Which recent conversation flew by without you looking at the clock?"),
        t("¿Qué momento de este año te gustaría haber disfrutado más?", "Which moment this year would you like to have enjoyed more?"),
        t("¿Por qué nos cuesta tanto disfrutar algo sin sacarle una foto?", "Why is it so hard for us to enjoy something without taking a photo?"),
        t("¿Qué consejo te dio alguien sobre el paso del tiempo que no olvidas?", "What advice about the passing of time did someone give you that you do not forget?"),
      ],
      starters: [t("Pierdo la noción del tiempo cuando…", "I lose track of time when…"), t("Me gustaría haber disfrutado…", "I would like to have enjoyed…"), t("Alguien me dijo que…", "Someone told me that…")],
    },
    {
      icon: "👯", title: t("Las amistades largas", "Long friendships"),
      questions: [
        t("¿Qué amistad tuya sobrevivió a una mudanza o a muchos años sin verse?", "Which friendship of yours survived a move or many years apart?"),
        t("¿Qué cosas solo te puede decir un amigo de hace mucho tiempo?", "What things can only an old friend tell you?"),
        t("¿Qué hace que una amistad dure veinte años?", "What makes a friendship last twenty years?"),
        t("¿Cómo cambia una amistad cuando uno de los dos tiene hijos?", "How does a friendship change when one of the two has children?"),
        t("¿Qué tradición tienes con tus amigos de siempre?", "Which tradition do you have with your oldest friends?"),
      ],
      starters: [t("Mi amiga… y yo…", "My friend … and I…"), t("Solo un amigo de siempre…", "Only a lifelong friend…"), t("Cada año nosotros…", "Every year we…")],
    },
    {
      icon: "🏡", title: t("El hogar", "Home"),
      questions: [
        t("¿Qué necesita un lugar para que lo sientas como tu hogar?", "What does a place need for you to feel it is your home?"),
        t("¿Qué objeto llevas a cada casa nueva para sentirte bien?", "Which object do you take to every new home to feel good?"),
        t("¿Dónde te sientes en casa aparte de tu casa?", "Where do you feel at home apart from your own home?"),
        t("¿Qué ruido o costumbre de tu hogar echas de menos cuando viajas?", "Which sound or habit of your home do you miss when you travel?"),
        t("¿En qué sentido una persona puede ser tu hogar más que un lugar?", "In what sense can a person be your home more than a place?"),
      ],
      starters: [t("Para mí el hogar es…", "For me home is…"), t("Siempre llevo…", "I always take…"), t("Echo de menos…", "I miss…")],
    },
  ],
};
