// Lo que nadie te enseña · A2: general adult life topics, open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar experiencias: los errores que enseñan, aprender a conducir, los profesores, los trámites, los cumplidos y pedir ayuda.", "Six topics to share experiences: mistakes that teach, learning to drive, teachers, paperwork, compliments and asking for help."),
  categorias: [
    {
      icon: "🩹", title: t("Errores que enseñan", "Mistakes that teach"),
      questions: [
        t("¿Qué error pequeño te enseñó algo importante?", "What small mistake taught you something important?"),
        t("¿Qué lección aprendiste tarde, cuando ya era un poco tarde?", "What lesson did you learn late, when it was already a bit late?"),
        t("¿Qué error repites aunque sabes que está mal?", "What mistake do you repeat even though you know it is wrong?"),
        t("¿Cómo reaccionas cuando alguien te corrige delante de otros?", "How do you react when someone corrects you in front of others?"),
        t("¿Qué error de otra persona te ayudó a no equivocarte?", "Which mistake of someone else helped you not to get it wrong?"),
      ],
      starters: [t("Un error que me enseñó mucho…", "A mistake that taught me a lot…"), t("Todavía repito…", "I still repeat…"), t("Cuando me corrigen…", "When people correct me…")],
    },
    {
      icon: "🚗", title: t("Aprender a conducir", "Learning to drive"),
      questions: [
        t("¿Quién te enseñó a conducir o a ir en bici?", "Who taught you to drive or to ride a bike?"),
        t("¿Cómo fue tu primer día detrás del volante?", "What was your first day behind the wheel like?"),
        t("¿Qué te da más nervios cuando conduces o viajas en coche?", "What makes you most nervous when you drive or travel by car?"),
        t("¿A qué edad deberían conducir los jóvenes?", "At what age should young people drive?"),
        t("¿Cómo te mueves cuando no tienes coche?", "How do you get around when you don't have a car?"),
      ],
      starters: [t("Me enseñó a conducir…", "… taught me to drive."), t("Mi primer día fue…", "My first day was…"), t("Me da nervios…", "… makes me nervous.")],
    },
    {
      icon: "🍎", title: t("Los profesores", "Teachers"),
      questions: [
        t("¿Qué profesor de la escuela te hizo reír mucho?", "Which school teacher made you laugh a lot?"),
        t("¿Qué hacía especial a tu mejor profesor?", "What made your best teacher special?"),
        t("¿Qué profesor era muy estricto en tu escuela?", "Which teacher was very strict at your school?"),
        t("¿Qué aprendiste de un profesor fuera de la clase?", "What did you learn from a teacher outside class?"),
        t("¿Qué cualidad necesita un buen profesor hoy?", "What quality does a good teacher need today?"),
      ],
      starters: [t("Recuerdo a…", "I remember…"), t("Era especial porque…", "They were special because…"), t("Un buen profesor necesita…", "A good teacher needs…")],
    },
    {
      icon: "📑", title: t("Los trámites", "Paperwork"),
      questions: [
        t("¿Qué trámite te parece el más aburrido del mundo?", "Which piece of paperwork seems the most boring in the world to you?"),
        t("¿Quién te ayuda con los papeles difíciles?", "Who helps you with difficult paperwork?"),
        t("¿Qué haces mientras esperas en una oficina pública?", "What do you do while you wait in a public office?"),
        t("¿Qué trámite hiciste por primera vez sin ayuda?", "Which paperwork did you do on your own for the first time?"),
        t("¿Qué papel importante guardas en un lugar secreto?", "Which important document do you keep in a secret place?"),
      ],
      starters: [t("El trámite más aburrido es…", "The most boring paperwork is…"), t("Me ayuda…", "… helps me."), t("Mientras espero…", "While I wait…")],
    },
    {
      icon: "🌼", title: t("Los cumplidos", "Compliments"),
      questions: [
        t("¿Qué cumplido recibiste y no olvidas?", "Which compliment did you receive that you don't forget?"),
        t("¿Cómo respondes cuando alguien te dice algo bonito?", "How do you respond when someone says something nice to you?"),
        t("¿A quién le dices cumplidos con facilidad?", "Who do you give compliments to easily?"),
        t("¿Qué cumplido te parece falso o raro?", "Which compliment seems false or strange to you?"),
        t("¿Qué parte de ti te gustaría que la gente notara más?", "Which part of you would you like people to notice more?"),
      ],
      starters: [t("Una vez me dijeron…", "Once someone told me…"), t("Cuando me dicen algo bonito…", "When someone says something nice to me…"), t("Me gustaría que notaran…", "I would like people to notice…")],
    },
    {
      icon: "🤝", title: t("Pedir ayuda", "Asking for help"),
      questions: [
        t("¿Por qué algunas personas nunca piden ayuda a nadie?", "Why do some people never ask anyone for help?"),
        t("¿Qué favor grande le pediste a un vecino?", "What big favour did you ask a neighbour?"),
        t("¿Qué ayuda pequeña de un desconocido recuerdas?", "What small help from a stranger do you remember?"),
        t("¿Qué ayuda te dieron sin que la pidieras?", "What help were you given without asking for it?"),
        t("¿Qué haces cuando un amigo no quiere aceptar tu ayuda?", "What do you do when a friend won't accept your help?"),
      ],
      starters: [t("Me cuesta pedir ayuda porque…", "I find it hard to ask for help because…"), t("Primero llamo a…", "First I call…"), t("Una vez un desconocido…", "Once a stranger…")],
    },
  ],
};
