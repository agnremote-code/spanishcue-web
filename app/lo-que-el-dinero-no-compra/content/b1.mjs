// Lo que el dinero no compra · B1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar experiencias: el dinero y la felicidad, la amistad a distancia, los miedos, las sorpresas, el trabajo en equipo y el humor.", "Six topics to give opinions and share experiences: money and happiness, long-distance friendship, fears, surprises, teamwork and humour."),
  categorias: [
    {
      icon: "⚖️", title: t("El dinero y la felicidad", "Money and happiness"),
      questions: [
        t("¿Cuánto dinero crees que hace falta para vivir tranquilo?", "How much money do you think you need to live without worries?"),
        t("¿Qué cosa que no se puede comprar te importa más que un buen sueldo?", "What thing that can't be bought matters more to you than a good salary?"),
        t("¿Qué harías distinto si de repente ganaras el doble?", "What would you do differently if you suddenly earned twice as much?"),
        t("¿Cómo cambia una amistad cuando aparece el dinero de por medio?", "How does a friendship change when money gets involved?"),
        t("¿Qué persona conoces que vive con poco y parece muy feliz?", "Who do you know who lives on little and seems very happy?"),
      ],
      starters: [t("Para vivir tranquilo hace falta…", "To live without worries you need…"), t("Me importa más…", "What matters more to me is…"), t("Conozco a alguien que…", "I know someone who…")],
    },
    {
      icon: "✈️", title: t("La amistad a distancia", "Long-distance friendship"),
      questions: [
        t("¿Qué amigo vive lejos y sigue siendo importante para ti?", "Which friend lives far away and is still important to you?"),
        t("¿Cómo mantienes el contacto con la gente que se fue a otro país?", "How do you keep in touch with people who moved to another country?"),
        t("¿Qué se pierde en una amistad cuando ya no se ven en persona?", "What is lost in a friendship when you no longer see each other in person?"),
        t("¿Qué reencuentro con un amigo lejano recuerdas con emoción?", "Which reunion with a distant friend do you remember with emotion?"),
        t("¿Qué amistad se apagó con la distancia y te da pena?", "Which friendship faded with distance, and does it make you sad?"),
      ],
      starters: [t("Mi amigo vive en…", "My friend lives in…"), t("Nos escribimos…", "We write to each other…"), t("Me da pena que…", "It's a shame that…")],
    },
    {
      icon: "😨", title: t("Los miedos", "Fears"),
      questions: [
        t("¿Qué miedo absurdo tienes que te da vergüenza contar?", "What silly fear do you have that you're embarrassed to tell?"),
        t("¿Qué miedo de adulto no tenías cuando eras joven?", "What adult fear did you not have when you were young?"),
        t("¿Qué entrevista, examen o viaje te puso más nervioso de lo normal?", "Which interview, exam or trip made you more nervous than usual?"),
        t("¿Cómo reaccionas cuando alguien se burla de tus miedos?", "How do you react when someone makes fun of your fears?"),
        t("¿Qué miedo te impide hacer algo que de verdad quieres?", "What fear stops you from doing something you really want?"),
      ],
      starters: [t("Me da vergüenza decir que…", "I'm embarrassed to say that…"), t("Ahora me da miedo…", "Now I'm afraid of…"), t("Estaba muy nervioso porque…", "I was very nervous because…")],
    },
    {
      icon: "🎉", title: t("Las sorpresas", "Surprises"),
      questions: [
        t("¿Cuál fue la mejor sorpresa que alguien preparó para ti?", "What was the best surprise someone prepared for you?"),
        t("¿Qué sorpresa salió mal y terminó siendo una anécdota divertida?", "Which surprise went wrong and ended up as a funny story?"),
        t("¿Por qué a algunas personas no les gustan nada las sorpresas?", "Why do some people not like surprises at all?"),
        t("¿Qué noticia inesperada cambió tus planes de un día para otro?", "What unexpected news changed your plans overnight?"),
        t("¿Cómo organizarías una sorpresa para la persona que más quieres?", "How would you organise a surprise for the person you love most?"),
      ],
      starters: [t("La mejor sorpresa fue…", "The best surprise was…"), t("Salió mal porque…", "It went wrong because…"), t("Organizaría…", "I would organise…")],
    },
    {
      icon: "🧩", title: t("El trabajo en equipo", "Teamwork"),
      questions: [
        t("¿En qué equipo te sentiste más a gusto y por qué funcionaba?", "In which team did you feel most comfortable, and why did it work?"),
        t("¿Qué papel tomas normalmente cuando trabajas en grupo?", "What role do you usually take when you work in a group?"),
        t("¿Cómo resuelves un conflicto con un compañero que no colabora?", "How do you solve a conflict with a co-worker who doesn't cooperate?"),
        t("¿Qué proyecto salió bien gracias a la ayuda de otros?", "Which project went well thanks to other people's help?"),
        t("¿Qué aprendiste de un compañero que pensaba muy distinto a ti?", "What did you learn from a co-worker who thought very differently from you?"),
      ],
      starters: [t("En ese equipo…", "In that team…"), t("Normalmente yo…", "I usually…"), t("Me di cuenta de que…", "I realised that…")],
    },
    {
      icon: "😂", title: t("El humor", "Humour"),
      questions: [
        t("¿De qué cosas te ríes que a otros no les hacen gracia?", "What do you laugh at that others don't find funny?"),
        t("¿Qué persona de tu vida tiene el humor más rápido?", "Who in your life has the quickest sense of humour?"),
        t("¿Sobre qué temas crees que no se deberían hacer chistes?", "What topics do you think people shouldn't joke about?"),
        t("¿Qué chiste o broma salvó una situación tensa en tu trabajo?", "What joke saved a tense situation at your work?"),
        t("¿Qué humor de tu país no entienden los extranjeros?", "What humour from your country don't foreigners understand?"),
      ],
      starters: [t("Me río de…", "I laugh at…"), t("No haría chistes sobre…", "I wouldn't joke about…"), t("La broma funcionó porque…", "The joke worked because…")],
    },
  ],
};
