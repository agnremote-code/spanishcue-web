// Gente que deja huella · B1: general adult life topics, open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar: los mentores, el trabajo de tus padres, la comida rápida, viajar en grupo, los horarios de cada uno y dejar a alguien en visto.", "Six topics to give opinions and tell stories: mentors, your parents' jobs, fast food, travelling in a group, everyone's own schedule and leaving someone on read."),
  categorias: [
    {
      icon: "🧭", title: t("Los mentores", "Mentors"),
      questions: [
        t("¿Quién te dio una oportunidad cuando nadie más confiaba en ti?", "Who gave you a chance when nobody else trusted you?"),
        t("¿Qué frase de un jefe, un entrenador o un profesor sigues repitiendo?", "Which phrase from a boss, a coach or a teacher do you still repeat?"),
        t("¿Qué hace un mentor para que crezcas sin que se note su ayuda?", "What does a mentor do to help you grow without their help being noticed?"),
        t("¿A quién te gustaría enseñarle lo que sabes antes de jubilarte?", "Who would you like to teach what you know before you retire?"),
        t("¿Qué aprendiste de alguien mucho más joven que tú?", "What have you learned from someone much younger than you?"),
      ],
      starters: [t("Me dio una oportunidad…", "… gave me a chance"), t("Todavía repito que…", "I still repeat that…"), t("Un buen mentor…", "A good mentor…")],
    },
    {
      icon: "👷", title: t("El trabajo de tus padres", "Your parents' jobs"),
      questions: [
        t("¿Qué sabías del trabajo de tus padres cuando eras niño?", "What did you know about your parents' jobs when you were a child?"),
        t("¿Qué frase sobre el trabajo se decía siempre en tu casa?", "Which saying about work was always repeated in your home?"),
        t("¿En qué se parece tu forma de trabajar a la de tu madre o tu padre?", "How is your way of working similar to your mother's or your father's?"),
        t("¿Qué profesión querían tus padres para ti y qué pasó al final?", "Which profession did your parents want for you, and what happened in the end?"),
        t("¿Cómo cambió el mundo laboral entre su generación y la tuya?", "How did the world of work change between their generation and yours?"),
      ],
      starters: [t("De niño sabía que…", "As a child I knew that…"), t("En mi casa se decía…", "At home people used to say…"), t("Se parece en que…", "It is similar in that…")],
    },
    {
      icon: "🍔", title: t("La comida rápida", "Fast food"),
      questions: [
        t("¿Cuándo terminas comiendo comida rápida aunque no quieras?", "When do you end up eating fast food even though you don't want to?"),
        t("¿Qué recuerdo de tu adolescencia está ligado a una hamburguesería o una pizzería?", "Which teenage memory is linked to a burger joint or a pizzeria?"),
        t("¿Qué comida rápida de tu país te parece mejor que las cadenas internacionales?", "Which fast food from your country seems better to you than the international chains?"),
        t("¿Qué opinas de pedir comida a domicilio casi todos los días?", "What do you think about ordering food delivery almost every day?"),
        t("¿Cómo afecta la comida rápida a la forma de comer en familia?", "How does fast food affect the way families eat together?"),
      ],
      starters: [t("Termino comiendo… cuando…", "I end up eating… when…"), t("En mi adolescencia…", "When I was a teenager…"), t("Me parece mejor…", "I think … is better")],
    },
    {
      icon: "🚐", title: t("Viajar en grupo", "Travelling in a group"),
      questions: [
        t("¿Qué viaje en grupo salió mucho mejor o mucho peor de lo esperado?", "Which group trip turned out much better or much worse than expected?"),
        t("¿Qué papel tienes siempre en un viaje con amigos?", "Which role do you always have on a trip with friends?"),
        t("¿Cómo se decide qué hacer cuando cada uno quiere algo distinto?", "How do you decide what to do when everyone wants something different?"),
        t("¿Qué tipo de compañero de viaje te pone de mal humor?", "What kind of travel companion puts you in a bad mood?"),
        t("¿Qué ventajas tiene una excursión organizada frente a un viaje libre?", "What are the advantages of an organised tour over a free trip?"),
      ],
      starters: [t("En los viajes yo soy el que…", "On trips I am the one who…"), t("Normalmente decidimos…", "We usually decide…"), t("Me pone de mal humor…", "… puts me in a bad mood")],
    },
    {
      icon: "⏰", title: t("Los horarios", "Schedules"),
      questions: [
        t("¿Te consideras una persona de madrugar o de trasnochar? ¿Desde cuándo?", "Do you see yourself as an early bird or a night owl? Since when?"),
        t("¿A qué hora del día piensas con más claridad?", "At what time of day do you think most clearly?"),
        t("¿Qué costumbre horaria de tu país desconcierta a los turistas?", "Which timing habit in your country baffles tourists?"),
        t("¿Cómo te organizas cuando vives con alguien que tiene otro horario?", "How do you organise yourself when you live with someone who has a different schedule?"),
        t("¿Qué cambiarías de los horarios de trabajo o de los comercios en tu ciudad?", "What would you change about working hours or shop hours in your city?"),
      ],
      starters: [t("Soy más de…", "I am more of…"), t("Pienso mejor…", "I think best…"), t("Cambiaría…", "I would change…")],
    },
    {
      icon: "🔕", title: t("Dejar en visto", "Leaving someone on read"),
      questions: [
        t("¿Qué sientes cuando alguien lee tu mensaje y no contesta?", "How do you feel when someone reads your message and doesn't reply?"),
        t("¿Por qué razones dejas tú un mensaje sin responder?", "For what reasons do you leave a message unanswered?"),
        t("¿Cuánto tiempo es normal tardar en contestar a un amigo?", "How long is it normal to take to reply to a friend?"),
        t("¿Qué opinas de desaparecer sin explicación después de unas citas?", "What do you think of disappearing without explanation after a few dates?"),
        t("¿Cómo cambió la mensajería instantánea la paciencia de la gente?", "How has instant messaging changed people's patience?"),
      ],
      starters: [t("Me siento… cuando…", "I feel… when…"), t("No contesto si…", "I don't reply if…"), t("Lo normal es…", "The normal thing is…")],
    },
  ],
};
