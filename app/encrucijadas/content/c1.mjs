// Encrucijadas · C1: general adult life topics, nuanced debate. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis caminos para matizar: el arrepentimiento, la neutralidad, la coherencia, la provocación en el arte, la austeridad y la pereza.", "Six paths for nuance: regret, neutrality, consistency, provocation in art, austerity and laziness."),
  categorias: [
    {
      icon: "🔙", title: t("El arrepentimiento", "Regret"),
      questions: [
        t("¿Nos arrepentimos más de lo que hicimos o de lo que no nos atrevimos a hacer?", "Do we regret more what we did or what we didn't dare to do?"),
        t("¿Qué utilidad tiene el arrepentimiento si no se puede cambiar el pasado?", "What use is regret if the past can't be changed?"),
        t("¿Cómo distingues un arrepentimiento sano de una culpa que te paraliza?", "How do you tell healthy regret from guilt that paralyses you?"),
        t("¿Qué opinas de quienes presumen de no arrepentirse de nada?", "What do you think of people who boast about regretting nothing?"),
        t("¿Hasta qué punto la sociedad exige que un culpable muestre arrepentimiento en público?", "To what extent does society demand that a guilty person show remorse in public?"),
      ],
      starters: [t("Pesa más lo que no hicimos porque…", "What we didn't do weighs more because…"), t("Sirve para…", "It's useful for…"), t("Presumir de eso me parece…", "Boasting about that seems to me…")],
    },
    {
      icon: "⚖️", title: t("La neutralidad", "Neutrality"),
      questions: [
        t("¿Se puede ser neutral ante una injusticia sin ponerse, en el fondo, de un lado?", "Can you be neutral in the face of injustice without, deep down, taking a side?"),
        t("¿Qué profesiones exigen una neutralidad que quizá nadie puede cumplir del todo?", "Which professions demand a neutrality that perhaps nobody can fully achieve?"),
        t("¿Cuándo callar en una discusión familiar es prudencia y cuándo es cobardía?", "When is keeping quiet in a family argument prudence and when is it cowardice?"),
        t("¿Qué opinas de las empresas que toman posición sobre debates políticos?", "What do you think of companies that take a stand on political debates?"),
        t("¿Cómo influye el algoritmo de las redes en nuestra capacidad de escuchar al otro bando?", "How does the social media algorithm affect our ability to listen to the other side?"),
      ],
      starters: [t("Ser neutral ya es…", "Being neutral is already…"), t("Callar es prudencia cuando…", "Keeping quiet is prudence when…"), t("Las empresas deberían…", "Companies should…")],
    },
    {
      icon: "🧭", title: t("La coherencia", "Consistency"),
      questions: [
        t("¿Qué contradicción entre lo que piensas y lo que haces te cuesta más reconocer?", "Which contradiction between what you think and what you do is hardest for you to admit?"),
        t("¿Exigimos a los demás una coherencia que no nos exigimos a nosotros mismos?", "Do we demand from others a consistency we don't demand from ourselves?"),
        t("¿Cambiar de ideas con los años es madurar o traicionarse?", "Is changing your ideas over the years maturing or betraying yourself?"),
        t("¿Qué valor tiene un consejo de alguien que no lo sigue?", "What is advice worth from someone who doesn't follow it?"),
        t("¿Por qué castigamos tanto la incoherencia de los famosos?", "Why do we punish celebrities' inconsistency so harshly?"),
      ],
      starters: [t("Me cuesta reconocer que…", "I find it hard to admit that…"), t("Cambiar de idea es madurar si…", "Changing your mind is maturing if…"), t("Los castigamos porque…", "We punish them because…")],
    },
    {
      icon: "🎭", title: t("La provocación en el arte", "Provocation in art"),
      questions: [
        t("¿Necesita el arte incomodar para tener valor?", "Does art need to make people uncomfortable to have value?"),
        t("¿Qué obra, película o canción te escandalizó y luego entendiste?", "Which work, film or song shocked you and later made sense to you?"),
        t("¿Dónde termina la provocación artística y empieza la búsqueda de publicidad?", "Where does artistic provocation end and the search for publicity begin?"),
        t("¿Quién debería decidir qué arte se expone en un museo público?", "Who should decide what art is shown in a public museum?"),
        t("¿Qué temas siguen siendo un tabú para el cine o la literatura de hoy?", "Which topics are still taboo for today's cinema or literature?"),
      ],
      starters: [t("El arte necesita…", "Art needs…"), t("Al principio me escandalizó, pero…", "At first it shocked me, but…"), t("Debería decidir…", "… should decide")],
    },
    {
      icon: "🪵", title: t("La austeridad", "Austerity"),
      questions: [
        t("¿Vivir con poco es una elección admirable o un privilegio de quien podría tener más?", "Is living with little an admirable choice or a privilege of those who could have more?"),
        t("¿Qué aprendiste de una época en la que tuviste que recortar gastos?", "What did you learn from a time when you had to cut back on spending?"),
        t("¿Qué opinas de los gobiernos que recortan en salud o educación para cuadrar las cuentas?", "What do you think of governments that cut health or education to balance the books?"),
        t("¿Por qué el minimalismo se ha convertido en una estética que se vende cara?", "Why has minimalism become an aesthetic that sells at a high price?"),
        t("¿A qué gasto renunciarías sin pensarlo y a cuál nunca?", "Which expense would you give up without thinking, and which never?"),
      ],
      starters: [t("Vivir con poco es…", "Living with little is…"), t("Me quedó claro que…", "It became clear to me that…"), t("Nunca renunciaría a…", "I would never give up…")],
    },
    {
      icon: "🛋️", title: t("La pereza", "Laziness"),
      questions: [
        t("¿La pereza es un defecto o una señal de que algo no tiene sentido para ti?", "Is laziness a flaw or a sign that something doesn't make sense to you?"),
        t("¿Qué inventos nacieron, según tú, de las ganas de esforzarse menos?", "Which inventions, in your view, were born from the wish to make less effort?"),
        t("¿Por qué nos sentimos culpables cuando no hacemos nada un domingo?", "Why do we feel guilty when we do nothing on a Sunday?"),
        t("¿Qué tarea postergas desde hace meses y qué te frena de verdad?", "Which task have you been putting off for months, and what is really stopping you?"),
        t("¿Cómo se distingue la pereza del agotamiento o de la tristeza?", "How do you tell laziness from exhaustion or sadness?"),
      ],
      starters: [t("Para mí la pereza es…", "For me laziness is…"), t("Nos sentimos culpables porque…", "We feel guilty because…"), t("Lo que me frena es…", "What stops me is…")],
    },
  ],
};
