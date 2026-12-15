// Lo que nos da miedo · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir con matices: el miedo al fracaso, el compromiso en pareja, la inteligencia artificial, la inmigración, jubilarse y los rumores.", "Six topics to debate with nuance: fear of failure, commitment in a relationship, artificial intelligence, immigration, retiring and rumours."),
  categorias: [
    {
      icon: "🎯", title: t("El miedo al fracaso", "Fear of failure"),
      questions: [
        t("¿Qué proyecto dejaste de intentar por miedo a fracasar?", "Which project did you stop trying because you were afraid of failing?"),
        t("¿Cómo se habla del fracaso en tu cultura: como una vergüenza o como un aprendizaje?", "How is failure talked about in your culture: as a shame or as a lesson?"),
        t("¿Qué fracaso ajeno te inspiró más que muchos éxitos?", "Whose failure inspired you more than many successes?"),
        t("¿Hasta qué punto el miedo a fallar te ha protegido de errores graves?", "To what extent has the fear of failing protected you from serious mistakes?"),
        t("¿Qué le dirías a tu yo de hace diez años sobre equivocarse?", "What would you tell yourself ten years ago about making mistakes?"),
      ],
      starters: [t("Lo dejé porque…", "I gave it up because…"), t("En mi cultura, fracasar…", "In my culture, failing…"), t("Le diría que…", "I'd tell myself that…")],
    },
    {
      icon: "💍", title: t("El compromiso en pareja", "Commitment in a relationship"),
      questions: [
        t("¿Qué significa para ti comprometerse de verdad con otra persona?", "What does truly committing to another person mean to you?"),
        t("¿Por qué crees que hoy a tantas parejas les cuesta dar el paso de vivir juntas?", "Why do you think so many couples today find it hard to take the step of living together?"),
        t("¿Qué renuncia te parece razonable en una relación y cuál no aceptarías nunca?", "Which sacrifice seems reasonable in a relationship and which would you never accept?"),
        t("¿Qué pareja que conoces te parece un buen modelo de convivencia?", "Which couple you know seems a good model of living together?"),
        t("¿Qué papel debería tener la familia en las decisiones de una pareja?", "What role should family play in a couple's decisions?"),
      ],
      starters: [t("Para mí, comprometerse es…", "For me, committing means…"), t("Creo que les cuesta porque…", "I think they find it hard because…"), t("Nunca aceptaría…", "I would never accept…")],
    },
    {
      icon: "🤖", title: t("La inteligencia artificial", "Artificial intelligence"),
      questions: [
        t("¿Qué tarea de tu trabajo dejarías sin dudar en manos de una inteligencia artificial?", "Which task at work would you hand over to an artificial intelligence without hesitation?"),
        t("¿Qué te preocupa de que las máquinas escriban, dibujen o hablen como personas?", "What worries you about machines writing, drawing or talking like people?"),
        t("¿Qué habilidad humana crees que ninguna inteligencia artificial podrá imitar?", "Which human skill do you think no artificial intelligence will be able to imitate?"),
        t("¿Cómo cambió tu manera de buscar información desde que existen los asistentes virtuales?", "How has the way you look for information changed since virtual assistants appeared?"),
        t("¿Quién debería asumir la culpa cuando un algoritmo se equivoca gravemente?", "Who should take the blame when an algorithm gets something seriously wrong?"),
      ],
      starters: [t("Dejaría sin dudar…", "I'd happily hand over…"), t("Me preocupa que…", "It worries me that…"), t("Ninguna máquina podrá…", "No machine will be able to…")],
    },
    {
      icon: "🧳", title: t("La inmigración", "Immigration"),
      questions: [
        t("¿Qué responsabilidad tiene una sociedad con las personas que llegan buscando una vida mejor?", "What responsibility does a society have towards people who arrive looking for a better life?"),
        t("¿Qué historia de migración hay en tu familia o en tu círculo cercano?", "What migration story is there in your family or close circle?"),
        t("¿Qué hace que alguien recién llegado se sienta parte de un lugar?", "What makes a newcomer feel part of a place?"),
        t("¿Cómo rebatirías un prejuicio sobre los inmigrantes que escuchas a menudo?", "How would you challenge a prejudice about immigrants that you often hear?"),
        t("¿Qué aporta la llegada de gente de otros países a una ciudad?", "What do people from other countries bring to a city?"),
      ],
      starters: [t("En mi familia, …", "In my family, …"), t("Alguien se siente parte cuando…", "Someone feels they belong when…"), t("Yo respondería que…", "I would answer that…")],
    },
    {
      icon: "🏖️", title: t("Jubilarse", "Retiring"),
      questions: [
        t("¿Cómo te imaginas tu vida el día después de jubilarte?", "How do you imagine your life the day after you retire?"),
        t("¿Qué miedo tiene mucha gente ante la jubilación, además del económico?", "What fear do many people have about retirement, apart from money?"),
        t("¿Qué persona jubilada que conoces vive esa etapa con más energía que nunca?", "Which retired person you know is living that stage with more energy than ever?"),
        t("¿A qué edad debería poder retirarse una persona, según tu criterio?", "At what age should a person be able to retire, in your view?"),
        t("¿Qué harías con tu tiempo si mañana no tuvieras que trabajar nunca más?", "What would you do with your time if tomorrow you never had to work again?"),
      ],
      starters: [t("Me imagino…", "I imagine…"), t("Mucha gente teme…", "Many people fear…"), t("Si no tuviera que trabajar…", "If I didn't have to work…")],
    },
    {
      icon: "🗣️", title: t("Los rumores", "Rumours"),
      questions: [
        t("¿Qué rumor sobre ti o sobre alguien cercano se extendió sin ser verdad?", "What rumour about you or someone close to you spread without being true?"),
        t("¿Por qué crees que nos atraen tanto los chismes sobre otras personas?", "Why do you think gossip about other people attracts us so much?"),
        t("¿Qué haces cuando alguien te cuenta un rumor sobre un compañero?", "What do you do when someone tells you a rumour about a colleague?"),
        t("¿Qué daño real puede hacer un comentario que corre de boca en boca?", "What real harm can a comment do when it spreads by word of mouth?"),
        t("¿Qué diferencia ves entre compartir una información y difundir un rumor?", "What difference do you see between sharing information and spreading a rumour?"),
      ],
      starters: [t("Una vez se dijo que…", "Once people said that…"), t("Nos atraen porque…", "They attract us because…"), t("Normalmente yo…", "Usually I…")],
    },
  ],
};
