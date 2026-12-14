// Lo que de verdad importa · A2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Personas, trabajo, dinero, miedos y decisiones: hoy cuentas qué cosas de tu vida valen la pena y cuáles cambiaron con los años.", "People, work, money, fears and decisions: today you tell which things in your life are worth it and which changed over the years."),
  categorias: [
    {
      icon: "⌛", title: t("El tiempo que pasa", "Time going by"),
      questions: [
        t("¿Qué época de tu vida pasó demasiado rápido?", "Which period of your life went by too fast?"),
        t("¿En qué perdías el tiempo antes que ahora te parece absurdo?", "What did you use to waste time on that now seems absurd?"),
        t("¿Qué hacías con tus horas libres cuando tenías quince años?", "What did you do with your free hours when you were fifteen?"),
        t("¿Qué momento de tu vida te gustaría poner en pausa?", "Which moment of your life would you like to put on pause?"),
        t("¿Qué cosa aprendiste tarde y te habría servido antes?", "What did you learn late that would have helped you earlier?"),
      ],
      starters: [t("Pasó muy rápido…", "… went by very fast."), t("Antes perdía el tiempo en…", "I used to waste time on…"), t("Me habría servido antes…", "It would have helped me earlier…")],
    },
    {
      icon: "👣", title: t("Personas que me marcaron", "People who left a mark on me"),
      questions: [
        t("¿Qué persona cambió tu manera de ver el mundo?", "Which person changed the way you see the world?"),
        t("¿Qué amistad perdida te dejó una lección?", "Which lost friendship left you a lesson?"),
        t("¿Qué gesto de un desconocido nunca olvidaste?", "What gesture from a stranger have you never forgotten?"),
        t("¿De qué persona heredaste tu sentido del humor?", "Who did you inherit your sense of humour from?"),
        t("¿A quién le debes una visita desde hace mucho?", "Who have you owed a visit to for a long time?"),
      ],
      starters: [t("Gracias a esa persona…", "Thanks to that person…"), t("Me dejó…", "They left me…"), t("Le debo…", "I owe…")],
    },
    {
      icon: "🧭", title: t("Trabajo y vocación", "Work and vocation"),
      questions: [
        t("¿Qué sueño de infancia sigue vivo en algún rincón de tu vida?", "Which childhood dream is still alive in some corner of your life?"),
        t("¿Qué trabajo te enseñó más sobre las personas?", "Which job taught you the most about people?"),
        t("¿Qué persona te enseñó a trabajar bien?", "Who taught you to work well?"),
        t("¿Qué día de trabajo o de estudio recuerdas con orgullo?", "Which day of work or study do you remember with pride?"),
        t("¿Qué harías para ganarte la vida si empezaras de cero?", "What would you do for a living if you started from scratch?"),
      ],
      starters: [t("De pequeño o pequeña quería…", "As a child I wanted…"), t("Ese trabajo me enseñó…", "That job taught me…"), t("Si empezara de cero…", "If I started from scratch…")],
    },
    {
      icon: "💰", title: t("Dinero y alegría", "Money and joy"),
      questions: [
        t("¿Cuál fue la compra más feliz de tu vida?", "What was the happiest purchase of your life?"),
        t("¿Qué época con poco dinero recuerdas con cariño?", "Which time with little money do you remember fondly?"),
        t("¿Qué cosa barata te dio una alegría enorme?", "What cheap thing gave you enormous joy?"),
        t("¿En qué gastaba dinero tu familia cuando eras niño o niña?", "What did your family spend money on when you were a child?"),
        t("¿Qué te gustaría poder regalarle a alguien que quieres?", "What would you like to be able to give someone you love?"),
      ],
      starters: [t("La compra más feliz fue…", "The happiest purchase was…"), t("Teníamos poco dinero, pero…", "We had little money, but…"), t("Me gustaría regalarle…", "I would like to give them…")],
    },
    {
      icon: "🌊", title: t("Miedos superados", "Fears overcome"),
      questions: [
        t("¿Qué miedo superaste y cómo lo hiciste?", "What fear did you overcome, and how did you do it?"),
        t("¿Qué situación te daba vergüenza antes y ahora no?", "What situation used to embarrass you but doesn't now?"),
        t("¿Qué hiciste por primera vez con las piernas temblando?", "What did you do for the first time with your legs shaking?"),
        t("¿Quién te acompañó en un momento de miedo?", "Who was with you at a frightening moment?"),
        t("¿Qué miedo tienes todavía que te gustaría perder?", "What fear do you still have that you would like to lose?"),
      ],
      starters: [t("Antes me daba miedo…", "I used to be afraid of…"), t("Lo superé cuando…", "I overcame it when…"), t("Todavía tengo miedo de…", "I'm still afraid of…")],
    },
    {
      icon: "🔀", title: t("Decisiones", "Decisions"),
      questions: [
        t("¿Qué sí casual terminó cambiando tu rumbo?", "What casual yes ended up changing your direction?"),
        t("¿Qué camino no elegiste y a veces imaginas?", "Which path did you not choose that you sometimes imagine?"),
        t("¿Cómo decidiste dónde vivir o qué estudiar?", "How did you decide where to live or what to study?"),
        t("¿Qué decisión de otra persona te afectó mucho?", "Which decision of someone else's affected you a lot?"),
        t("¿Qué decisión de este año te hace sentir orgulloso u orgullosa?", "Which decision this year makes you feel proud?"),
      ],
      starters: [t("Tomé la decisión de… y entonces…", "I decided to… and then…"), t("A veces imagino que…", "Sometimes I imagine that…"), t("Estoy orgulloso u orgullosa de…", "I'm proud of…")],
    },
  ],
};
