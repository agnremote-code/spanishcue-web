// Dormir es un lujo · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Descanso y rendimiento, silencio, individuo y comunidad, envidia, herencia cultural y humor: preguntas para pensar en voz alta.", "Rest and performance, silence, the individual and the community, envy, cultural heritage and humour: questions to think aloud."),
  categorias: [
    {
      icon: "⏳", title: t("Descanso y rendimiento", "Rest and performance"),
      questions: [
        t("¿Por qué hemos convertido el descanso en una herramienta para producir más?", "Why have we turned rest into a tool to produce more?"),
        t("¿Qué valor tiene el tiempo que no sirve para nada?", "What is the value of time that serves no purpose?"),
        t("¿Qué dice de nuestra época el culto a la productividad?", "What does the cult of productivity say about our times?"),
        t("¿Qué ideas te han nacido en momentos de puro aburrimiento?", "What ideas have come to you in moments of pure boredom?"),
        t("¿Cómo medirías una vida bien vivida sin hablar de logros?", "How would you measure a life well lived without talking about achievements?"),
      ],
      starters: [t("Lo hemos convertido porque…", "We have turned it into that because…"), t("El tiempo inútil…", "Useless time…"), t("La mediría por…", "I would measure it by…")],
    },
    {
      icon: "🤫", title: t("El silencio", "Silence"),
      questions: [
        t("¿Por qué nos incomoda tanto el silencio en una conversación?", "Why does silence in a conversation make us so uncomfortable?"),
        t("¿Qué silencio dijo más que cualquier palabra en tu vida?", "What silence said more than any words in your life?"),
        t("¿Se ha vuelto el silencio un lujo urbano?", "Has silence become an urban luxury?"),
        t("¿Cuándo callar es una forma de complicidad?", "When is keeping quiet a form of complicity?"),
        t("¿Qué escucharías si pasaras una semana sin hablar?", "What would you hear if you spent a week without speaking?"),
      ],
      starters: [t("Nos incomoda porque…", "It makes us uncomfortable because…"), t("Callar es cómplice cuando…", "Keeping quiet is complicity when…"), t("Escucharía…", "I would hear…")],
    },
    {
      icon: "🧩", title: t("Individuo y comunidad", "The individual and the community"),
      questions: [
        t("¿Dónde termina la libertad individual y empieza la obligación con los demás?", "Where does individual freedom end and the obligation to others begin?"),
        t("¿Nos ha vuelto la vida moderna más libres o más solos?", "Has modern life made us freer or lonelier?"),
        t("¿Qué comunidad te define más que tu nacionalidad?", "What community defines you more than your nationality?"),
        t("¿Puede alguien realizarse plenamente sin pertenecer a nada?", "Can someone fully fulfil themselves without belonging to anything?"),
        t("¿Qué deberíamos exigir a quien se beneficia de lo común?", "What should we demand of those who benefit from what is shared?"),
      ],
      starters: [t("Termina donde…", "It ends where…"), t("Más libres pero…", "Freer, but…"), t("Me define…", "What defines me is…")],
    },
    {
      icon: "🐍", title: t("La envidia", "Envy"),
      questions: [
        t("¿Puede la envidia ser motor de mejora?", "Can envy be a driver of improvement?"),
        t("¿Qué envidia personal te cuesta confesar en voz alta?", "What personal envy do you find hard to confess out loud?"),
        t("¿Fomentan las redes una envidia permanente?", "Does social media encourage permanent envy?"),
        t("¿Por qué envidiamos más a quienes tenemos cerca?", "Why do we envy the people close to us more?"),
        t("¿Qué diferencia hay entre admiración y envidia?", "What is the difference between admiration and envy?"),
      ],
      starters: [t("Puede impulsar si…", "It can push you if…"), t("Me cuesta confesar…", "I find it hard to confess…"), t("La diferencia está en…", "The difference lies in…")],
    },
    {
      icon: "🏺", title: t("Herencia cultural", "Cultural heritage"),
      questions: [
        t("¿Qué tradición de tu cultura defenderías aunque parezca anticuada?", "Which tradition of your culture would you defend even if it seems old-fashioned?"),
        t("¿Quién tiene derecho a reinterpretar una cultura ajena?", "Who has the right to reinterpret someone else's culture?"),
        t("¿Qué se pierde cuando muere una lengua?", "What is lost when a language dies?"),
        t("¿Hasta qué punto somos prisioneros de nuestra herencia?", "To what extent are we prisoners of our heritage?"),
        t("¿Qué deberían devolver los museos a sus lugares de origen?", "What should museums return to their places of origin?"),
      ],
      starters: [t("Defendería…", "I would defend…"), t("Se pierde…", "What is lost is…"), t("Somos prisioneros en la medida en que…", "We are prisoners to the extent that…")],
    },
    {
      icon: "🃏", title: t("El humor", "Humour"),
      questions: [
        t("¿Qué revela de una persona aquello que le hace reír?", "What does what makes someone laugh reveal about them?"),
        t("¿Puede la ironía ser una forma de resistencia?", "Can irony be a form of resistance?"),
        t("¿Por qué el humor envejece peor que otras formas de arte?", "Why does humour age worse than other art forms?"),
        t("¿Quién tiene derecho a reírse de quién?", "Who has the right to laugh at whom?"),
        t("¿Qué tragedia personal acabaste contando con humor?", "What personal tragedy did you end up telling with humour?"),
      ],
      starters: [t("Revela…", "It reveals…"), t("La ironía resiste cuando…", "Irony resists when…"), t("Acabé riéndome de…", "I ended up laughing at…")],
    },
  ],
};
