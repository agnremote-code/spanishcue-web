// Cambiar de vida · A2: general life topics, open questions with a story. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida: vivir en otro país, tu primer trabajo, series y películas, descansar, los abuelos y los regalos. Da vuelta una carta, cuenta una historia y da detalles.", "Six life topics: living in another country, your first job, series and films, resting, grandparents and presents. Turn over a card, tell a story and give details."),
  categorias: [
    {
      icon: "✈️", title: t("Vivir en otro país", "Living in another country"),
      questions: [
        t("¿En qué país empezarías una vida nueva desde cero?", "In which country would you start a new life from scratch?"),
        t("¿Qué costumbre de tu país extrañarías mucho lejos de casa?", "Which custom from your country would you really miss far from home?"),
        t("¿Qué persona conoces que se fue a vivir lejos? ¿Cómo le va?", "Who do you know who went to live far away? How are they doing?"),
        t("¿Qué miedo tendrías el primer mes en un país nuevo?", "What would you be afraid of in your first month in a new country?"),
        t("¿Qué aprendiste de una persona que llegó de otro país?", "What did you learn from someone who came from another country?"),
      ],
      starters: [t("Empezaría en…", "I would start in…"), t("Extrañaría…", "I would miss…"), t("Al principio tendría miedo de…", "At first I would be afraid of…")],
    },
    {
      icon: "💼", title: t("Mi primer trabajo", "My first job"),
      questions: [
        t("¿Cómo conseguiste tu primer trabajo o tu primer dinero?", "How did you get your first job or your first money?"),
        t("¿Qué persona de tu primer empleo te cuidó como a un hijo?", "Who at your first job looked after you like their own child?"),
        t("¿Qué capricho te diste cuando cobraste por primera vez?", "What treat did you buy yourself when you got paid for the first time?"),
        t("¿Qué error cometiste en tu primer día de trabajo?", "What mistake did you make on your first day at work?"),
        t("¿Qué trabajo hacías de joven que hoy te parece raro?", "What job did you do when you were young that seems strange today?"),
      ],
      starters: [t("Mi primer trabajo fue…", "My first job was…"), t("Cuando cobré por primera vez…", "When I got paid for the first time…"), t("El primer día…", "On the first day…")],
    },
    {
      icon: "📺", title: t("Series y películas", "Series and films"),
      questions: [
        t("¿Qué película de tu infancia te gustaría ver con tus hijos o sobrinos?", "Which film from your childhood would you like to watch with your children or nieces and nephews?"),
        t("¿Qué personaje de una serie se parece a ti?", "Which character from a series is like you?"),
        t("¿Qué serie empezaste y dejaste a la mitad? ¿Qué pasó?", "Which series did you start and leave halfway? What happened?"),
        t("¿Con quién ves películas y quién elige?", "Who do you watch films with, and who chooses?"),
        t("¿Qué película te hizo llorar o cambiar de idea?", "Which film made you cry or change your mind?"),
      ],
      starters: [t("De niño veía…", "As a child I used to watch…"), t("Me parezco a…", "I'm like…"), t("Me hizo llorar…", "What made me cry was…")],
    },
    {
      icon: "🧘", title: t("Descansar", "Resting"),
      questions: [
        t("¿Qué te ayuda a dormir después de una semana de mucho estrés?", "What helps you sleep after a very stressful week?"),
        t("¿Dónde pasaste las vacaciones más tranquilas de tu vida?", "Where did you spend the most peaceful holiday of your life?"),
        t("¿Qué actividad te relaja aunque a otros les parezca aburrida?", "What activity relaxes you even though others find it boring?"),
        t("¿Cuándo fue la última vez que no hiciste nada durante un día entero?", "When was the last time you did nothing for a whole day?"),
        t("¿Qué te impide descansar bien últimamente?", "What stops you from resting well lately?"),
      ],
      starters: [t("Para dormir bien…", "To sleep well…"), t("Me relaja…", "What relaxes me is…"), t("Últimamente no descanso porque…", "Lately I don't rest because…")],
    },
    {
      icon: "👵", title: t("Los abuelos", "Grandparents"),
      questions: [
        t("¿Qué frase repetían siempre tus abuelos?", "What phrase did your grandparents always repeat?"),
        t("¿Qué receta o costumbre te dejó tu familia mayor?", "What recipe or custom did the older people in your family leave you?"),
        t("¿Qué les preguntarías hoy a tus abuelos si pudieras?", "What would you ask your grandparents today if you could?"),
        t("¿Qué gesto o manía heredaste de tus abuelos?", "What gesture or quirk did you inherit from your grandparents?"),
        t("¿Qué herramienta o máquina usaban tus abuelos en su trabajo?", "What tool or machine did your grandparents use in their work?"),
      ],
      starters: [t("Mi abuela siempre decía…", "My grandmother always said…"), t("De mi abuelo heredé…", "From my grandfather I inherited…"), t("Ellos trabajaban con…", "They worked with…")],
    },
    {
      icon: "🎁", title: t("Los regalos", "Presents"),
      questions: [
        t("¿Qué regalo recibiste que todavía guardas con cariño?", "What present did you receive that you still keep with affection?"),
        t("¿Qué regalo te costó mucho elegir para otra persona?", "What present was really hard to choose for someone else?"),
        t("¿Prefieres regalar cosas o experiencias?", "Do you prefer giving things or experiences?"),
        t("¿Qué regalo devolviste o regalaste a otra persona?", "Which present did you return or give to someone else?"),
        t("¿Qué carta o tarjeta escrita a mano guardas todavía?", "What handwritten letter or card do you still keep?"),
      ],
      starters: [t("Todavía guardo…", "I still keep…"), t("Prefiero regalar…", "I prefer to give…"), t("Guardo una carta de…", "I keep a letter from…")],
    },
  ],
};
