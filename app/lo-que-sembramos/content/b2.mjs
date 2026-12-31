// Lo que sembramos · B2: argued opinions on varied life topics. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para argumentar: cosechar lo que sembraste, criar hijos, el teletrabajo, la confianza, las segundas oportunidades y comprar en el barrio.", "Six topics to argue about: reaping what you sow, raising children, remote work, trust, second chances and buying locally."),
  categorias: [
    {
      icon: "🌾", title: t("Cosechar lo que sembraste", "Reaping what you sow"),
      questions: [
        t("¿Qué esfuerzo de tu pasado te está dando frutos ahora, aunque entonces no lo parecía?", "Which effort from your past is bearing fruit now, even though it didn't seem like it then?"),
        t("¿Por qué nos consuela tanto pensar que la vida acaba devolviendo a cada uno lo que hace?", "Why are we so comforted by the idea that life ends up giving back to each of us what we do?"),
        t("¿Qué decisión pequeña tuvo consecuencias enormes en tu vida?", "Which small decision had huge consequences in your life?"),
        t("¿Qué estás sembrando hoy que esperas recoger dentro de diez años?", "What are you sowing today that you hope to harvest in ten years?"),
        t("¿Qué ocurre cuando alguien recoge los frutos de algo que sembró otra persona?", "What happens when someone reaps the rewards of something another person sowed?"),
      ],
      starters: [t("Hoy recojo los frutos de…", "Today I'm reaping the rewards of…"), t("No sé si la vida devuelve…", "I'm not sure life gives back…"), t("Dentro de diez años espero…", "In ten years I hope…")],
    },
    {
      icon: "👶", title: t("Criar hijos", "Raising children"),
      questions: [
        t("¿Qué valor de tu educación te gustaría transmitir a la siguiente generación?", "Which value from your upbringing would you like to pass on to the next generation?"),
        t("¿Qué norma de tu casa de la infancia entiendes ahora que eres adulto?", "Which rule from your childhood home do you understand now that you're an adult?"),
        t("¿Hasta qué punto es la sociedad responsable de cómo crecen los niños?", "To what extent is society responsible for how children grow up?"),
        t("¿Por qué crees que cada vez más gente decide no tener hijos?", "Why do you think more and more people decide not to have children?"),
        t("¿Qué aprende un adulto al cuidar de un niño, aunque no sea suyo?", "What does an adult learn by caring for a child, even one who isn't theirs?"),
      ],
      starters: [t("Me gustaría transmitir…", "I'd like to pass on…"), t("Yo lo haría de otra manera porque…", "I'd do it differently because…"), t("La sociedad tiene un papel en…", "Society plays a role in…")],
    },
    {
      icon: "💻", title: t("El teletrabajo", "Remote work"),
      questions: [
        t("¿Qué cambió en tu manera de trabajar el día que dejaste de ir a la oficina?", "What changed in the way you work on the day you stopped going to the office?"),
        t("¿Qué se pierde del trato humano cuando las reuniones son siempre por videollamada?", "What is lost in human contact when meetings are always by video call?"),
        t("¿Qué efecto tiene el teletrabajo en las ciudades y en los pueblos?", "What effect does remote work have on cities and on villages?"),
        t("¿Qué límites pones para que el trabajo no invada tu vida personal?", "What limits do you set so that work doesn't invade your personal life?"),
        t("¿Por qué crees que algunas empresas desconfían del trabajo a distancia?", "Why do you think some companies distrust remote work?"),
      ],
      starters: [t("Desde casa gané…", "From home I gained…"), t("Para separar el trabajo, yo…", "To keep work separate, I…"), t("Las empresas desconfían porque…", "Companies are distrustful because…")],
    },
    {
      icon: "🔐", title: t("La confianza", "Trust"),
      questions: [
        t("¿Qué tiene que hacer alguien para ganarse tu confianza?", "What does someone have to do to earn your trust?"),
        t("¿Cómo se recupera la confianza después de una traición?", "How do you rebuild trust after a betrayal?"),
        t("¿En qué instituciones confías menos que hace unos años?", "Which institutions do you trust less than a few years ago?"),
        t("¿Qué señales te hacen sospechar que alguien no está siendo sincero contigo?", "What signs make you suspect someone isn't being honest with you?"),
        t("¿Qué ganas y qué arriesgas cuando confías en alguien desde el primer día?", "What do you gain and what do you risk when you trust someone from day one?"),
      ],
      starters: [t("Para ganarse mi confianza…", "To earn my trust…"), t("Después de una traición…", "After a betrayal…"), t("Confío menos en…", "I trust … less")],
    },
    {
      icon: "🔄", title: t("Las segundas oportunidades", "Second chances"),
      questions: [
        t("¿Qué relación salvaste gracias a que alguien decidió perdonarte?", "Which relationship did you save because someone decided to forgive you?"),
        t("¿Dónde pones el límite entre perdonar un error y permitir un abuso?", "Where do you draw the line between forgiving a mistake and allowing abuse?"),
        t("¿Qué fracaso tuyo terminó siendo el principio de algo mejor?", "Which failure of yours turned out to be the beginning of something better?"),
        t("¿Debería la sociedad dar más oportunidades a quien ha salido de la cárcel?", "Should society give more opportunities to people who have left prison?"),
        t("¿Qué relación del pasado retomarías si pudieras empezar de cero?", "Which relationship from the past would you pick up again if you could start from scratch?"),
      ],
      starters: [t("Le di otra oportunidad a…", "I gave another chance to…"), t("Un error que no perdono es…", "A mistake I don't forgive is…"), t("La vida me dio otra oportunidad cuando…", "Life gave me another chance when…")],
    },
    {
      icon: "🧺", title: t("Comprar en el barrio", "Buying locally"),
      questions: [
        t("¿Qué tienda de tu barrio te daría pena que cerrara?", "Which shop in your neighbourhood would you be sad to see close?"),
        t("¿Qué se pierde cuando todo lo compramos por internet?", "What is lost when we buy everything online?"),
        t("¿Estarías dispuesto a pagar más por un producto hecho cerca de casa?", "Would you be willing to pay more for a product made close to home?"),
        t("¿Qué relación tienes con los comerciantes de tu calle?", "What relationship do you have with the shopkeepers on your street?"),
        t("¿Cómo ha cambiado el comercio de tu ciudad en los últimos diez años?", "How has the retail in your city changed over the last ten years?"),
      ],
      starters: [t("Me daría pena que cerrara…", "I'd be sad if … closed"), t("Comprando por internet perdemos…", "Buying online we lose…"), t("Pagaría más por…", "I'd pay more for…")],
    },
  ],
};
