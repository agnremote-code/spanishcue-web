// Nadie es perfecto · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para argumentar a fondo: el derecho a equivocarse, el éxito, la hipocresía, las utopías, las creencias y la cultura de la cancelación.", "Six topics to argue in depth: the right to be wrong, success, hypocrisy, utopias, beliefs and cancel culture."),
  categorias: [
    {
      icon: "🩹", title: t("El derecho a equivocarse", "The right to be wrong"),
      questions: [
        t("¿Por qué perdonamos los errores de los niños con naturalidad y los de los adultos con tanta dureza?", "Why do we forgive children's mistakes naturally and adults' mistakes so harshly?"),
        t("¿Qué profesiones no pueden permitirse ningún error y cómo viven esa presión quienes las ejercen?", "Which professions can't afford any mistake, and how do the people in them live with that pressure?"),
        t("¿Qué error público de una figura conocida te pareció humano y comprensible?", "Which public mistake by a well-known figure seemed human and understandable to you?"),
        t("¿Hasta qué punto una cultura que castiga el error frena la creatividad?", "To what extent does a culture that punishes mistakes hold back creativity?"),
        t("¿Qué error tuyo defenderías hoy como una decisión necesaria en su momento?", "Which mistake of yours would you defend today as a necessary decision at the time?"),
      ],
      starters: [t("Me parece injusto que…", "It seems unfair to me that…"), t("En ese oficio, la presión…", "In that line of work, the pressure…"), t("Visto con distancia…", "Seen from a distance…")],
    },
    {
      icon: "🏆", title: t("El éxito", "Success"),
      questions: [
        t("¿Quién te transmitió tu idea de éxito y sigues estando de acuerdo con ella?", "Who passed on your idea of success to you, and do you still agree with it?"),
        t("¿Qué persona exitosa admiras sin que tenga dinero ni fama?", "Which successful person do you admire who has neither money nor fame?"),
        t("¿Qué precio personal pagan muchos por alcanzar el éxito profesional?", "What personal price do many pay to achieve professional success?"),
        t("¿Por qué el éxito ajeno despierta a veces más incomodidad que alegría?", "Why does other people's success sometimes stir more discomfort than joy?"),
        t("¿Cómo medirías el éxito de una vida al final del camino?", "How would you measure the success of a life at the end of the road?"),
      ],
      starters: [t("De chico me enseñaron que el éxito…", "As a child I was taught that success…"), t("Para mí, alguien exitoso…", "For me, a successful person…"), t("Al final, lo que cuenta…", "In the end, what counts…")],
    },
    {
      icon: "🎩", title: t("La hipocresía", "Hypocrisy"),
      questions: [
        t("¿Qué pequeña hipocresía social te parece necesaria para convivir?", "Which small social hypocrisy seems necessary to you for living together?"),
        t("¿En qué tema reconoces que no siempre actúas como predicas?", "On which issue do you admit you don't always practise what you preach?"),
        t("¿Por qué nos irrita tanto la hipocresía de los demás y tan poco la propia?", "Why does other people's hypocrisy irritate us so much and our own so little?"),
        t("¿Qué institución te parece especialmente hipócrita con sus propios valores?", "Which institution seems especially hypocritical about its own values?"),
        t("¿Qué prefieres, un hipócrita amable o una persona sincera pero cruel?", "Which do you prefer: a kind hypocrite or a sincere but cruel person?"),
      ],
      starters: [t("Sin cierta hipocresía…", "Without a certain hypocrisy…"), t("Reconozco que yo…", "I admit that I…"), t("Me quedo con…", "I'd go for…")],
    },
    {
      icon: "🌈", title: t("Las utopías", "Utopias"),
      questions: [
        t("¿Qué utopía de generaciones anteriores se hizo realidad sin que lo notáramos?", "Which utopia of earlier generations came true without us noticing?"),
        t("¿Por qué tantas utopías terminaron convirtiéndose en pesadillas?", "Why did so many utopias end up turning into nightmares?"),
        t("¿Qué rasgo tendría la sociedad ideal que imaginas para tus nietos?", "What feature would the ideal society you imagine for your grandchildren have?"),
        t("¿Sigue teniendo sentido soñar con un mundo mejor en tiempos tan cínicos?", "Does it still make sense to dream of a better world in such cynical times?"),
        t("¿Qué pequeña utopía cotidiana ya practicas en tu casa o en tu barrio?", "Which small everyday utopia do you already practise at home or in your neighbourhood?"),
      ],
      starters: [t("Hace cien años nadie imaginaba…", "A hundred years ago nobody imagined…"), t("El problema empieza cuando…", "The problem begins when…"), t("Yo soñaría con…", "I would dream of…")],
    },
    {
      icon: "🕯️", title: t("Las creencias", "Beliefs"),
      questions: [
        t("¿Qué creencia de tu infancia abandonaste y cuál conservas aunque no sepas explicarla?", "Which childhood belief did you abandon, and which do you keep even though you can't explain it?"),
        t("¿Qué papel juega la fe en las personas más resilientes que conoces?", "What role does faith play in the most resilient people you know?"),
        t("¿Cómo se convive en una familia con creencias muy distintas?", "How do people live together in a family with very different beliefs?"),
        t("¿Qué ocupa hoy el lugar que antes ocupaba la religión en la vida de mucha gente?", "What now fills the place religion used to hold in many people's lives?"),
        t("¿Qué experiencia te hizo dudar de algo que dabas por seguro?", "Which experience made you doubt something you took for granted?"),
      ],
      starters: [t("De chico creía que…", "As a child I believed that…"), t("En mi familia convivimos…", "In my family we live with…"), t("Hoy ese lugar lo ocupa…", "Today that place is taken by…")],
    },
    {
      icon: "📵", title: t("La cultura de la cancelación", "Cancel culture"),
      questions: [
        t("¿Dónde está la línea entre pedir responsabilidades a alguien y linchar a una persona en redes?", "Where is the line between holding someone to account and lynching a person online?"),
        t("¿Debería prescribir lo que alguien dijo hace quince años?", "Should what someone said fifteen years ago have an expiry date?"),
        t("¿Se puede separar la obra de un artista de su comportamiento personal?", "Can an artist's work be separated from their personal behaviour?"),
        t("¿Qué efecto tiene el miedo a ser cancelado en el debate público?", "What effect does the fear of being cancelled have on public debate?"),
        t("¿Qué haría falta para que una persona señalada pudiera rehacer su vida?", "What would it take for someone who has been called out to rebuild their life?"),
      ],
      starters: [t("La línea está en…", "The line lies in…"), t("Depende mucho de…", "It depends a lot on…"), t("Haría falta que…", "It would take…")],
    },
  ],
};
