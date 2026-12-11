// El consultorio sentimental de la radio · A2: listeners tell the stories of
// their hearts in the past, and so do you. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Esta noche el programa se llama «Historias del corazón». Los oyentes llaman para contar cómo se enamoraron, cómo perdieron a un amigo, cómo hicieron las paces. Ahora te toca a ti.", "Tonight the show is called \"Stories of the heart\". Listeners call in to tell how they fell in love, how they lost a friend, how they made up. Now it's your turn."),
  categorias: [
    {
      icon: "💗", title: t("El primer amor", "First love"),
      questions: [
        t("¿De quién te enamoraste por primera vez y qué edad tenías?", "Who did you fall in love with for the first time, and how old were you?"),
        t("¿Qué hiciste para llamar la atención de esa persona?", "What did you do to get that person's attention?"),
        t("¿Qué canción te recuerda a tu primer amor?", "What song reminds you of your first love?"),
        t("¿Qué te dijeron tus padres o tus amigos de aquella historia?", "What did your parents or friends say about that story?"),
        t("¿Cómo terminó tu primer amor y qué aprendiste?", "How did your first love end, and what did you learn?"),
      ],
      starters: [t("Tenía… años y…", "I was… years old and…"), t("Para llamar su atención…", "To get their attention…"), t("Terminó cuando…", "It ended when…")],
    },
    {
      icon: "🫂", title: t("Amistades que terminaron", "Friendships that ended"),
      questions: [
        t("¿Qué amistad importante se terminó sin una pelea, poco a poco?", "Which important friendship ended without a fight, little by little?"),
        t("¿Qué sabes hoy de tu inseparable del colegio?", "What do you know today about your inseparable friend from school?"),
        t("¿Por qué discutiste con un amigo y cuánto tiempo estuvieron sin hablar?", "Why did you argue with a friend, and how long did you go without talking?"),
        t("¿Qué amigo o amiga se fue a vivir lejos y cómo cambió su relación?", "Which friend moved far away, and how did your relationship change?"),
        t("¿Qué amistad recuperaste después de muchos años?", "Which friendship did you get back after many years?"),
      ],
      starters: [t("Poco a poco dejamos de…", "Little by little we stopped…"), t("Discutimos porque…", "We argued because…"), t("Después de… años, volvimos a…", "After… years, we…")],
    },
    {
      icon: "🤦", title: t("Malentendidos", "Misunderstandings"),
      questions: [
        t("¿Qué mensaje tuyo alguien entendió mal y qué problema causó?", "Which of your messages did someone misunderstand, and what problem did it cause?"),
        t("¿Qué broma tuya molestó a alguien sin querer?", "Which of your jokes upset someone without you meaning it?"),
        t("¿Qué pensaste de una persona que después resultó falso?", "What did you think about a person that later turned out to be false?"),
        t("¿Qué regalo o detalle tuyo no salió como esperabas?", "Which present or gesture of yours didn't turn out as you expected?"),
        t("¿Qué malentendido con una pareja o un amigo hoy te hace reír?", "What misunderstanding with a partner or a friend makes you laugh today?"),
      ],
      starters: [t("Yo quería decir… y entendió…", "I meant… and they understood…"), t("No quería molestar, pero…", "I didn't mean to upset anyone, but…"), t("Hoy nos reímos porque…", "Today we laugh because…")],
    },
    {
      icon: "🕊️", title: t("Hacer las paces", "Making up"),
      questions: [
        t("¿Cómo hiciste las paces después de la última pelea fuerte que tuviste?", "How did you make up after the last big fight you had?"),
        t("¿Quién dio el primer paso en una reconciliación de tu vida?", "Who took the first step in a reconciliation in your life?"),
        t("¿Qué perdón te costó mucho dar?", "Which apology was very hard for you to accept?"),
        t("¿Qué hizo alguien por ti para pedirte disculpas?", "What did someone do for you to say sorry?"),
        t("¿Qué pariente volvió a hablarte después de un enfado largo?", "Which relative started talking to you again after a long falling-out?"),
      ],
      starters: [t("Hicimos las paces cuando…", "We made up when…"), t("El primer paso lo dio…", "The first step was taken by…"), t("Me costó perdonar porque…", "It was hard to forgive because…")],
    },
    {
      icon: "📝", title: t("Consejos que te dieron", "Advice you were given"),
      questions: [
        t("¿Qué consejo de amor te dio tu abuela, tu madre o tu padre?", "What advice about love did your grandmother, mother or father give you?"),
        t("¿Qué consejo de un amigo no seguiste y después te arrepentiste?", "Which friend's advice did you not follow and later regret?"),
        t("¿Qué consejo te dieron que fue completamente equivocado?", "What advice were you given that was completely wrong?"),
        t("¿Quién te ayudó cuando tuviste el corazón roto?", "Who helped you when you had a broken heart?"),
        t("¿Qué libro, serie o canción te ayudó en un mal momento sentimental?", "What book, series or song helped you through a bad time in love?"),
      ],
      starters: [t("Mi abuela siempre decía…", "My grandmother always said…"), t("No le hice caso y…", "I didn't listen and…"), t("Me ayudó mucho…", "What helped me a lot was…")],
    },
    {
      icon: "📞", title: t("Tu historia en la radio", "Your story on the radio"),
      questions: [
        t("¿Qué historia de amor de tu familia contarías en la radio?", "Which love story from your family would you tell on the radio?"),
        t("¿Qué pareja mayor que admiras te contó su primer encuentro?", "Which older couple you admire told you about their first meeting?"),
        t("¿Qué gesto romántico viste en la calle o en un viaje que no olvidas?", "What romantic gesture did you see in the street or on a trip that you can't forget?"),
        t("¿Qué carta o mensaje de amor guardaste durante años?", "What love letter or message did you keep for years?"),
        t("¿A quién le dedicarías hoy una canción en la radio y por qué?", "Who would you dedicate a song to on the radio today, and why?"),
      ],
      starters: [t("En mi familia hay una historia…", "In my family there's a story…"), t("Se conocieron en…", "They met in…"), t("Se la dedicaría a…", "I would dedicate it to…")],
    },
  ],
};
