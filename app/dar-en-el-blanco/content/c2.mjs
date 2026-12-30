// Dar en el blanco · C2: C2: philosophy of everyday life, fine nuance and argument. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar con finura: la suerte moral, lo inútil, la autoridad del experto, la identidad a lo largo del tiempo, la ilusión de control y lo que no se puede medir.", "Six topics to think through finely: moral luck, the useless, the authority of experts, identity over time, the illusion of control and what cannot be measured."),
  categorias: [
    {
      icon: "🎯", title: t("La suerte moral", "Moral luck"),
      questions: [
        t("¿Por qué juzgamos a la gente más por dónde cae el dardo que por hacia dónde apuntaba?", "Why do we judge people more by where the dart lands than by where they were aiming?"),
        t("¿Por qué castigamos más a quien causa un daño por mala suerte que a quien arriesgó lo mismo sin consecuencias?", "Why do we punish someone who causes harm through bad luck more than someone who took the same risk without consequences?"),
        t("¿Cuánto de lo que consideras mérito tuyo dependió de circunstancias que nunca elegiste?", "How much of what you consider your own merit depended on circumstances you never chose?"),
        t("¿Qué cambiaría en nuestra idea de la culpa si aceptáramos que el azar decide casi todo?", "What would change in our idea of guilt if we accepted that chance decides almost everything?"),
        t("¿Hasta qué punto una buena intención absuelve un resultado desastroso?", "To what extent does a good intention absolve a disastrous result?"),
      ],
      starters: [t("Juzgamos por el resultado porque…", "We judge by the result because…"), t("Mi mérito dependió de…", "My merit depended on…"), t("La intención no basta cuando…", "Intention is not enough when…")],
    },
    {
      icon: "🪶", title: t("Lo inútil", "The useless"),
      questions: [
        t("¿Qué actividad perfectamente inútil defiendes como imprescindible para tu vida?", "What perfectly useless activity do you defend as essential to your life?"),
        t("¿Por qué una sociedad obsesionada con la productividad desprecia la contemplación?", "Why does a society obsessed with productivity look down on contemplation?"),
        t("¿Qué se pierde cuando justificamos el arte o la filosofía solo por su utilidad económica?", "What is lost when we justify art or philosophy only by their economic usefulness?"),
        t("¿Puede el ocio sin finalidad ser una forma de resistencia?", "Can idleness without a purpose be a form of resistance?"),
        t("¿En qué momento de tu vida lo aparentemente inútil resultó ser lo más valioso?", "At what moment in your life did the apparently useless turn out to be the most valuable?"),
      ],
      starters: [t("Defiendo… aunque no sirva para nada", "I defend… even though it's good for nothing"), t("Se pierde…", "What is lost is…"), t("Resultó valioso porque…", "It turned out to be valuable because…")],
    },
    {
      icon: "🎓", title: t("La autoridad del experto", "The authority of experts"),
      questions: [
        t("¿Cuándo es razonable creer a un experto sin entender del todo sus argumentos?", "When is it reasonable to believe an expert without fully understanding their arguments?"),
        t("¿Por qué la desconfianza hacia los especialistas crece justo cuando más los necesitamos?", "Why does distrust of specialists grow just when we need them most?"),
        t("¿Qué distingue la humildad intelectual de la simple falta de criterio?", "What distinguishes intellectual humility from simply lacking judgement?"),
        t("¿Cómo debería un científico comunicar la incertidumbre sin perder credibilidad?", "How should a scientist communicate uncertainty without losing credibility?"),
        t("¿Qué pasa con la democracia cuando las decisiones técnicas quedan fuera del alcance del ciudadano común?", "What happens to democracy when technical decisions are out of reach of the ordinary citizen?"),
      ],
      starters: [t("Es razonable cuando…", "It's reasonable when…"), t("La desconfianza crece porque…", "Distrust grows because…"), t("Debería comunicarlo…", "They should communicate it…")],
    },
    {
      icon: "🪞", title: t("La identidad en el tiempo", "Identity over time"),
      questions: [
        t("¿Qué te hace ser la misma persona que eras a los diez años si casi todo en ti ha cambiado?", "What makes you the same person you were at ten if almost everything about you has changed?"),
        t("¿Con qué derecho pedimos cuentas hoy a alguien por lo que dijo hace veinte años?", "By what right do we hold someone accountable today for what they said twenty years ago?"),
        t("¿Qué promesa hecha por tu yo del pasado ya no te sientes obligado a cumplir?", "Which promise made by your past self do you no longer feel bound to keep?"),
        t("¿Hasta qué punto la memoria construye la identidad en lugar de limitarse a guardarla?", "To what extent does memory build identity rather than simply storing it?"),
        t("¿Con qué versión antigua de ti te costaría más tomar un café?", "Which old version of yourself would you find hardest to have a coffee with?"),
      ],
      starters: [t("Sigo siendo yo porque…", "I'm still me because…"), t("Ya no me obliga…", "I'm no longer bound by…"), t("Me costaría hablar con…", "I would find it hard to talk with…")],
    },
    {
      icon: "🕹️", title: t("La ilusión de control", "The illusion of control"),
      questions: [
        t("¿Qué rituales mantienes sabiendo que no influyen en nada?", "What rituals do you keep even though you know they influence nothing?"),
        t("¿Por qué planificar nos tranquiliza aunque la vida casi nunca respete el plan?", "Why does planning reassure us even though life almost never sticks to the plan?"),
        t("¿Qué ganarías si renunciaras a controlar aquello que te quita el sueño?", "What would you gain if you gave up controlling what keeps you awake at night?"),
        t("¿Dónde termina la prudencia razonable y empieza la necesidad ansiosa de controlarlo todo?", "Where does reasonable caution end and the anxious need to control everything begin?"),
        t("¿Qué aprendiste la vez que todo se descontroló y aun así salió bien?", "What did you learn the time everything spun out of control and still turned out fine?"),
      ],
      starters: [t("Mantengo ese ritual porque…", "I keep that ritual because…"), t("Si renunciara, ganaría…", "If I gave it up, I would gain…"), t("Aquella vez me di cuenta de que…", "That time I realised that…")],
    },
    {
      icon: "📏", title: t("Lo que no se puede medir", "What cannot be measured"),
      questions: [
        t("¿Qué se distorsiona cuando una escuela, un hospital o una amistad se evalúan con números?", "What gets distorted when a school, a hospital or a friendship is assessed with numbers?"),
        t("¿Por qué confiamos más en una cifra que en un relato aunque la cifra mienta?", "Why do we trust a figure more than a story even when the figure lies?"),
        t("¿Qué parte de tu trabajo nadie mide y, sin embargo, es la que más importa?", "What part of your work does nobody measure and yet matters most?"),
        t("¿Cómo sabrías que has vivido bien si no pudieras contar nada?", "How would you know you have lived well if you couldn't count anything?"),
        t("¿Qué ocurre con lo valioso cuando solo existe lo que aparece en un indicador?", "What happens to what is valuable when only what appears in an indicator exists?"),
      ],
      starters: [t("Se distorsiona porque…", "It gets distorted because…"), t("Lo que nadie mide es…", "What nobody measures is…"), t("Sabría que he vivido bien si…", "I would know I had lived well if…")],
    },
  ],
};
