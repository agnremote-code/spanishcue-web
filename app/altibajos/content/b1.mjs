// Altibajos · B1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar: tocar fondo y volver a subir, los hábitos, prestar dinero, aprender de otras culturas, estar siempre localizable y volver a casa de los padres.", "Six topics to give opinions and tell stories: hitting rock bottom and bouncing back, habits, lending money, learning from other cultures, being always reachable and moving back in with your parents."),
  categorias: [
    {
      icon: "📉", title: t("Tocar fondo y volver a subir", "Hitting rock bottom and bouncing back"),
      questions: [
        t("¿Qué aprendiste de un momento en que sentiste que no podías caer más bajo?", "What did you learn from a moment when you felt you could not sink any lower?"),
        t("¿Qué persona conoces que se levantó después de perderlo casi todo?", "Which person do you know who got back up after losing almost everything?"),
        t("¿Por qué a veces hace falta tocar fondo para cambiar algo importante?", "Why does one sometimes need to hit rock bottom to change something important?"),
        t("¿Qué señales te avisan de que estás empezando a remontar?", "Which signs tell you that you are starting to recover?"),
        t("¿Qué le dirías a un amigo que acaba de perder el trabajo y la pareja a la vez?", "What would you say to a friend who has just lost their job and partner at the same time?"),
      ],
      starters: [t("Lo que saqué de eso fue…", "What I took from it was…"), t("Conozco a alguien que…", "I know someone who…"), t("Le diría que…", "I would tell them that…")],
    },
    {
      icon: "🔁", title: t("Los hábitos", "Habits"),
      questions: [
        t("¿Qué hábito saludable empezaste con ganas y abandonaste en pocas semanas?", "Which healthy habit did you start eagerly and drop within a few weeks?"),
        t("¿Qué costumbre diaria te cambió la vida más de lo que esperabas?", "Which daily habit changed your life more than you expected?"),
        t("¿Qué truco usas para no dejar algo a medias?", "Which trick do you use so as not to leave something half done?"),
        t("¿Qué mala costumbre de un familiar copiaste sin querer?", "Which bad habit of a relative did you copy without meaning to?"),
        t("¿Cuánto tiempo crees que hace falta para que algo nuevo se vuelva automático?", "How long do you think it takes for something new to become automatic?"),
      ],
      starters: [t("Empecé a… pero lo dejé porque…", "I started to… but I gave it up because…"), t("Mi truco es…", "My trick is…"), t("Sin querer copié…", "Without meaning to, I copied…")],
    },
    {
      icon: "💸", title: t("Prestar dinero", "Lending money"),
      questions: [
        t("¿Qué haces cuando un amigo no te devuelve un dinero que le prestaste?", "What do you do when a friend does not pay back money you lent them?"),
        t("¿A quién de tu entorno le prestarías una suma importante sin dudar?", "Who around you would you lend a large sum to without hesitating?"),
        t("¿Por qué el dinero prestado estropea tantas amistades?", "Why does lent money spoil so many friendships?"),
        t("¿Qué reglas pondrías antes de prestarle dinero a un familiar?", "What rules would you set before lending money to a relative?"),
        t("¿Cómo te sentiste la última vez que tuviste que pedir un préstamo?", "How did you feel the last time you had to ask for a loan?"),
      ],
      starters: [t("Le prestaría a…", "I would lend to…"), t("Estropea amistades porque…", "It spoils friendships because…"), t("Antes de prestar pondría…", "Before lending I would set…")],
    },
    {
      icon: "🌍", title: t("Aprender de otras culturas", "Learning from other cultures"),
      questions: [
        t("¿Qué costumbre de otro país adoptaste en tu vida diaria?", "Which custom from another country have you adopted in your daily life?"),
        t("¿Qué malentendido cultural viviste con alguien de otro lugar?", "Which cultural misunderstanding did you experience with someone from somewhere else?"),
        t("¿Qué idea sobre otro pueblo cambió cuando lo conociste de cerca?", "Which idea about another people changed when you got to know them closely?"),
        t("¿Qué le enseñarías de tu cultura a un extranjero que llega a vivir a tu ciudad?", "What would you teach a foreigner who comes to live in your city about your culture?"),
        t("¿Qué gesto cotidiano significa algo muy distinto según el país?", "Which everyday gesture means something very different depending on the country?"),
      ],
      starters: [t("Adopté la costumbre de…", "I adopted the custom of…"), t("Hubo un malentendido cuando…", "There was a misunderstanding when…"), t("Le enseñaría…", "I would teach them…")],
    },
    {
      icon: "📲", title: t("Estar siempre localizable", "Being always reachable"),
      questions: [
        t("¿A qué hora apagas el teléfono del trabajo, si es que lo apagas?", "What time do you switch off your work phone, if you ever do?"),
        t("¿Qué pasó la última vez que no respondiste un mensaje durante un día entero?", "What happened the last time you did not answer a message for a whole day?"),
        t("¿Qué notificación del móvil silenciarías para siempre?", "Which phone notification would you mute forever?"),
        t("¿Por qué sentimos culpa cuando no contestamos enseguida?", "Why do we feel guilty when we do not answer straight away?"),
        t("¿Cómo sería una semana tuya sin cobertura en la montaña?", "What would a week of yours without signal in the mountains be like?"),
      ],
      starters: [t("Apago el teléfono a las…", "I switch off my phone at…"), t("Silenciaría…", "I would mute…"), t("Sentimos culpa porque…", "We feel guilty because…")],
    },
    {
      icon: "🏠", title: t("Volver a casa de los padres", "Moving back in with your parents"),
      questions: [
        t("¿Qué opinas de los adultos que vuelven a vivir con sus padres por necesidad?", "What do you think of adults who move back in with their parents out of necessity?"),
        t("¿Qué regla de la casa familiar te costaría volver a cumplir?", "Which family house rule would you find hard to follow again?"),
        t("¿Qué ventaja tiene compartir techo con varias generaciones?", "What advantage is there in sharing a roof with several generations?"),
        t("¿A qué edad se fue de casa la mayoría de tus amigos?", "At what age did most of your friends leave home?"),
        t("¿Cómo cambiaría la relación con tu madre o tu padre si vivieran juntos otra vez?", "How would your relationship with your mother or father change if you lived together again?"),
      ],
      starters: [t("Me parece que…", "I think that…"), t("Me costaría…", "I would find it hard to…"), t("La ventaja es que…", "The advantage is that…")],
    },
  ],
};
