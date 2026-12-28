// Lo que guardamos · B1: opinions and experiences on everyday adult life. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar: ahorrar, las fiestas de diciembre, trabajar en equipo, las recetas de familia, las mentiras piadosas y aprender de mayor.", "Six topics for giving opinions and telling stories: saving money, December holidays, teamwork, family recipes, white lies and learning as an adult."),
  categorias: [
    {
      icon: "🐷", title: t("Ahorrar", "Saving money"),
      questions: [
        t("¿Quién te enseñó a ahorrar, o tuviste que aprender solo?", "Who taught you to save, or did you have to learn on your own?"),
        t("¿Para qué ahorraste durante mucho tiempo y valió la pena?", "What did you save for a long time and was it worth it?"),
        t("¿En qué gastas sin culpa aunque intentes ahorrar?", "What do you spend on without guilt even when you're trying to save?"),
        t("¿Crees que hoy es más difícil ahorrar que para tus padres?", "Do you think it's harder to save today than it was for your parents?"),
        t("¿Qué truco para ahorrar te funcionó de verdad?", "What saving trick really worked for you?"),
      ],
      starters: [t("Empecé a ahorrar…", "I started saving…"), t("No me da culpa gastar en…", "I don't feel guilty spending on…"), t("Me funcionó…", "What worked for me was…")],
    },
    {
      icon: "🎄", title: t("Las fiestas de diciembre", "December holidays"),
      questions: [
        t("¿Qué parte de las fiestas de fin de año disfrutas y cuál solo soportas?", "Which part of the end-of-year holidays do you enjoy and which do you just put up with?"),
        t("¿Cómo cambiaron tus fiestas desde que eras niño?", "How have your holidays changed since you were a child?"),
        t("¿Qué costumbre de tu familia en estas fechas te gustaría cambiar?", "What family custom at this time of year would you like to change?"),
        t("¿Pasarías alguna vez las fiestas solo, de viaje o sin celebrar?", "Would you ever spend the holidays alone, travelling or without celebrating?"),
        t("¿Qué plato no puede faltar en tu mesa en diciembre?", "Which dish can never be missing from your table in December?"),
      ],
      starters: [t("Disfruto de…, pero…", "I enjoy…, but…"), t("Antes … y ahora…", "Before … and now…"), t("No puede faltar…", "There must always be…")],
    },
    {
      icon: "🤝", title: t("Trabajar en equipo", "Teamwork"),
      questions: [
        t("¿Qué papel tomas normalmente en un grupo: líder, mediador o el que hace el trabajo?", "What role do you usually take in a group: leader, mediator or the one who does the work?"),
        t("¿Cuál fue el mejor equipo en el que estuviste y qué lo hacía funcionar?", "What was the best team you were in and what made it work?"),
        t("¿Cómo reaccionas cuando alguien del equipo no cumple con su parte?", "How do you react when someone on the team doesn't do their share?"),
        t("¿Qué tareas prefieres hacer solo y cuáles con otras personas?", "Which tasks do you prefer doing alone and which with other people?"),
        t("¿Qué aprendiste de un trabajo en grupo que salió mal?", "What did you learn from a group project that went wrong?"),
      ],
      starters: [t("En un grupo suelo…", "In a group I usually…"), t("Funcionaba porque…", "It worked because…"), t("Prefiero hacer solo…", "I prefer doing … alone")],
    },
    {
      icon: "📖", title: t("Las recetas de familia", "Family recipes"),
      questions: [
        t("¿Qué receta de tu familia te gustaría que no se perdiera nunca?", "Which family recipe would you like never to be lost?"),
        t("¿Qué ingrediente secreto tiene algún plato de tu familia?", "What secret ingredient does a dish in your family have?"),
        t("¿Aprendiste a cocinar mirando, con un libro o con vídeos?", "Did you learn to cook by watching, from a book or from videos?"),
        t("¿Qué olor de cocina te transporta a otra época?", "What kitchen smell takes you back to another time?"),
        t("¿Cambiarías una receta tradicional para hacerla más sana o más moderna?", "Would you change a traditional recipe to make it healthier or more modern?"),
      ],
      starters: [t("No quiero que se pierda…", "I don't want … to be lost"), t("El ingrediente secreto es…", "The secret ingredient is…"), t("Ese olor me lleva a…", "That smell takes me back to…")],
    },
    {
      icon: "🙊", title: t("Las mentiras piadosas", "White lies"),
      questions: [
        t("¿Qué mentira piadosa dices más a menudo?", "What white lie do you tell most often?"),
        t("¿Qué verdad incómoda te agradeció alguien que le dijeras?", "What uncomfortable truth did someone thank you for telling them?"),
        t("¿Te descubrieron alguna vez en una mentira pequeña? ¿Qué pasó?", "Were you ever caught in a small lie? What happened?"),
        t("¿Está bien mentir para no herir a un amigo?", "Is it okay to lie so as not to hurt a friend?"),
        t("¿Les dirías a tus amigos que no te gusta su pareja?", "Would you tell your friends you don't like their partner?"),
      ],
      starters: [t("Suelo decir que…", "I often say that…"), t("Una vez le dije a alguien que…", "Once I told someone that…"), t("Depende de…", "It depends on…")],
    },
    {
      icon: "🎓", title: t("Aprender de mayor", "Learning as an adult"),
      questions: [
        t("¿Qué aprendiste de adulto que te hubiera gustado aprender de niño?", "What did you learn as an adult that you wish you had learnt as a child?"),
        t("¿Qué ventaja tiene aprender algo nuevo a tu edad comparado con los quince años?", "What advantage is there in learning something new at your age compared with fifteen?"),
        t("¿Qué te da vergüenza no saber hacer todavía?", "What are you embarrassed not to know how to do yet?"),
        t("¿Volverías a estudiar algo formal, con exámenes y notas?", "Would you go back to formal study, with exams and grades?"),
        t("¿Qué te enseñó una persona mucho más joven que tú?", "What did someone much younger than you teach you?"),
      ],
      starters: [t("Me hubiera gustado aprender…", "I wish I had learnt…"), t("La ventaja es que…", "The advantage is that…"), t("Todavía no sé…", "I still don't know how to…")],
    },
  ],
};
