// El día que todo salió mal · B1: the worst days and what they teach: mistakes,
// blackouts, apologies, strangers who help, Murphy’s law. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Si algo puede salir mal, saldrá mal: eso dice la ley de Murphy. Hoy hablamos de los días en que se cumplió, de cómo reaccionaste y de lo que harías diferente.", "If something can go wrong, it will: that's what Murphy's law says. Today we talk about the days when it came true, how you reacted and what you would do differently."),
  categorias: [
    {
      icon: "📉", title: t("El error en el trabajo o en los estudios", "Mistakes at work or in your studies"),
      questions: [
        t("¿Qué error cometiste en un trabajo o en un examen que todavía te da vergüenza?", "What mistake did you make at work or in an exam that still embarrasses you?"),
        t("¿Cómo reaccionó tu jefe, tu profesor o tu equipo cuando se enteró?", "How did your boss, teacher or team react when they found out?"),
        t("¿Qué paso concreto cambiarías si pudieras rebobinar aquella jornada?", "What specific step would you change if you could rewind that day?"),
        t("¿Qué opinas de los jefes que castigan cada error en lugar de enseñar?", "What do you think of bosses who punish every mistake instead of teaching?"),
        t("¿Qué error ajeno te tocó arreglar a ti sin que nadie te lo agradeciera?", "Whose mistake did you have to fix without anyone thanking you?"),
      ],
      starters: [t("Me equivoqué cuando…", "I made a mistake when…"), t("Si volviera a ese día,…", "If I went back to that day,…"), t("Me parece injusto que…", "It seems unfair to me that…")],
    },
    {
      icon: "🔌", title: t("Cuando la tecnología te abandona", "When technology lets you down"),
      questions: [
        t("¿Qué hiciste la última vez que se cortó la luz o internet durante horas?", "What did you do the last time the power or the internet went off for hours?"),
        t("¿Qué archivo, foto o trabajo perdiste por no hacer una copia de seguridad?", "What file, photo or piece of work did you lose by not making a backup?"),
        t("¿Cómo te las arreglarías un día entero si dejaran de funcionar todas las tarjetas y aplicaciones?", "How would you manage for a whole day if all cards and apps stopped working?"),
        t("¿Qué te pasó por culpa del corrector automático o de una aplicación que falló?", "What happened to you because of autocorrect or an app that failed?"),
        t("¿Qué aprendiste de los grandes apagones de estos últimos años en distintos países?", "What did you learn from the big blackouts of recent years in different countries?"),
      ],
      starters: [t("Cuando se fue la luz,…", "When the power went off,…"), t("Se me borró… y desde entonces…", "I lost… and since then…"), t("Me las arreglaría…", "I would manage…")],
    },
    {
      icon: "😤", title: t("Cómo reaccionas", "How you react"),
      questions: [
        t("¿Qué señal te avisa de que estás a punto de perder la paciencia?", "What sign tells you that you're about to lose your patience?"),
        t("¿Qué haces para calmarte cuando todo sale mal al mismo tiempo?", "What do you do to calm down when everything goes wrong at the same time?"),
        t("¿Qué persona de tu entorno mantiene la calma en las crisis y cómo lo hace?", "Who around you keeps calm in a crisis, and how do they do it?"),
        t("¿Qué frase te dijo alguien en un mal momento que te ayudó de verdad?", "What did someone say to you at a bad moment that really helped?"),
        t("¿Qué tontería cotidiana te saca de quicio aunque sabes que no tiene importancia?", "What everyday silliness drives you mad even though you know it doesn't matter?"),
      ],
      starters: [t("Me doy cuenta porque…", "I realise because…"), t("Lo que me funciona es…", "What works for me is…"), t("Admiro cómo…", "I admire how…")],
    },
    {
      icon: "🙏", title: t("Pedir perdón", "Saying sorry"),
      questions: [
        t("¿Qué disculpa te costó mucho pedir y cómo te sentiste después?", "Which apology was very hard for you to make, and how did you feel afterwards?"),
        t("¿Qué perdón esperas todavía de alguien?", "What apology are you still waiting for from someone?"),
        t("¿Qué diferencia hay para ti entre una disculpa sincera y una disculpa de compromiso?", "What is the difference for you between a sincere apology and a token one?"),
        t("¿Qué haces cuando la otra persona no acepta tus disculpas?", "What do you do when the other person doesn't accept your apology?"),
        t("¿Qué opinas de las empresas y los famosos que piden perdón en las redes con un comunicado?", "What do you think of companies and celebrities who apologise on social media with a statement?"),
      ],
      starters: [t("Me costó porque…", "It was hard for me because…"), t("Una disculpa sincera es…", "A sincere apology is…"), t("Me parece poco creíble cuando…", "It seems hardly believable when…")],
    },
    {
      icon: "🤝", title: t("Desconocidos que te salvan", "Strangers who save you"),
      questions: [
        t("¿Qué desconocido te ayudó en un día horrible y qué hizo exactamente?", "What stranger helped you on a horrible day, and what exactly did they do?"),
        t("¿Qué hiciste tú por alguien que no conocías y que estaba en apuros?", "What did you do for someone you didn't know who was in trouble?"),
        t("¿Por qué crees que a veces nadie ayuda cuando hay mucha gente alrededor?", "Why do you think nobody sometimes helps when there are lots of people around?"),
        t("¿En qué lugar del mundo sentiste que la gente era especialmente amable?", "In which place in the world did you feel people were especially kind?"),
        t("¿Qué le dirías hoy a esa persona que te ayudó si pudieras encontrarla?", "What would you say today to the person who helped you if you could find them?"),
      ],
      starters: [t("Una persona que no conocía…", "A person I didn't know…"), t("Le ayudé porque…", "I helped them because…"), t("Creo que nadie ayuda porque…", "I think nobody helps because…")],
    },
    {
      icon: "🍀", title: t("La ley de Murphy", "Murphy's law"),
      questions: [
        t("¿Qué día se cumplió la ley de Murphy en tu vida de principio a fin?", "On which day did Murphy's law come true in your life from start to finish?"),
        t("¿Qué superstición o amuleto usas para que no salgan mal las cosas?", "What superstition or lucky charm do you use so that things don't go wrong?"),
        t("¿Cuánto de tus desastres atribuyes al azar y cuánto a tu falta de previsión?", "How much of your disasters do you put down to chance, and how much to your lack of planning?"),
        t("¿Qué desastre se convirtió con el tiempo en una de tus mejores anécdotas?", "Which disaster became, over time, one of your best anecdotes?"),
        t("¿Qué consejo le darías a alguien que está teniendo el peor día de su año?", "What advice would you give someone who is having the worst day of their year?"),
      ],
      starters: [t("Ese día, todo lo que podía fallar…", "That day, everything that could go wrong…"), t("No soy supersticioso o supersticiosa, pero…", "I'm not superstitious, but…"), t("Le diría que…", "I would tell them that…")],
    },
  ],
};
