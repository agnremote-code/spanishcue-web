// Página en blanco · C1: abstract themes and argument on varied topics. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para argumentar con matices: los finales, el consenso, la incertidumbre, el asombro, las palabras de moda y el vértigo.", "Six topics to argue with nuance: endings, consensus, uncertainty, wonder, buzzwords and vertigo."),
  categorias: [
    {
      icon: "🎬", title: t("Los finales", "Endings"),
      questions: [
        t("¿Qué despedida de una etapa te obligó a redefinirte?", "Which farewell to a stage of life forced you to redefine yourself?"),
        t("¿Por qué nos incomodan tanto los finales abiertos?", "Why do open endings make us so uncomfortable?"),
        t("¿Qué relación terminó bien gracias a la manera en que se cerró?", "Which relationship ended well thanks to the way it was closed?"),
        t("¿Qué final de una novela o una película te cambió la mirada sobre algo?", "Which ending of a novel or film changed the way you see something?"),
        t("¿Hasta qué punto podemos decidir cuándo termina algo?", "To what extent can we decide when something ends?"),
      ],
      starters: [t("Fue un alivio cuando…", "It was a relief when…"), t("Un final abierto me…", "An open ending makes me…"), t("Se cerró bien porque…", "It ended well because…")],
    },
    {
      icon: "🤝", title: t("El consenso", "Consensus"),
      questions: [
        t("¿Qué se pierde cuando un grupo busca el consenso a toda costa?", "What is lost when a group seeks consensus at all costs?"),
        t("¿En qué tema todo tu entorno piensa igual y eso te inquieta?", "On which topic does everyone around you think alike, and that worries you?"),
        t("¿Qué mecanismo de decisión colectiva te parece más justo que votar?", "Which method of collective decision-making seems fairer to you than voting?"),
        t("¿Qué consenso social de hace veinte años hoy nos parece absurdo?", "Which social consensus from twenty years ago seems absurd to us today?"),
        t("¿Qué haces cuando eres la única voz que discrepa en una reunión?", "What do you do when you are the only dissenting voice in a meeting?"),
      ],
      starters: [t("Cuando todos están de acuerdo, se pierde…", "When everyone agrees, what is lost is…"), t("En mi familia, las decisiones…", "In my family, decisions…"), t("Cuando discrepo, suelo…", "When I disagree, I tend to…")],
    },
    {
      icon: "🌫️", title: t("La incertidumbre", "Uncertainty"),
      questions: [
        t("¿Cómo llevas no saber qué pasará el año que viene?", "How do you cope with not knowing what will happen next year?"),
        t("¿Qué forma de incertidumbre has aprendido a disfrutar con los años?", "What kind of uncertainty have you learnt to enjoy over the years?"),
        t("¿Por qué algunas personas prefieren una mala noticia a no saber nada?", "Why do some people prefer bad news to knowing nothing?"),
        t("¿Qué planes haces sabiendo que probablemente cambiarán?", "What plans do you make knowing they will probably change?"),
        t("¿Qué te enseñó una época en la que todo estaba en el aire?", "What did a time when everything was up in the air teach you?"),
      ],
      starters: [t("No saber me…", "Not knowing makes me…"), t("Con los años disfruto…", "Over the years I enjoy…"), t("Aquella época me enseñó…", "That time taught me…")],
    },
    {
      icon: "✨", title: t("El asombro", "Wonder"),
      questions: [
        t("¿Qué fue lo último que te dejó sin palabras?", "What was the last thing that left you speechless?"),
        t("¿Se pierde la capacidad de asombro con la edad?", "Do we lose our capacity for wonder with age?"),
        t("¿Qué paisaje te hizo sentir diminuto?", "Which landscape made you feel tiny?"),
        t("¿Qué descubrimiento científico te sigue pareciendo casi mágico?", "Which scientific discovery still seems almost magical to you?"),
        t("¿Cómo se cultiva el asombro en una vida llena de obligaciones?", "How do you cultivate wonder in a life full of obligations?"),
      ],
      starters: [t("Me dejó sin palabras…", "What left me speechless was…"), t("Con la edad, el asombro…", "With age, wonder…"), t("Me vi diminuto delante de…", "I felt tiny in front of…")],
    },
    {
      icon: "🗣️", title: t("Las palabras de moda", "Buzzwords"),
      questions: [
        t("¿Qué palabra de moda te irrita especialmente?", "Which buzzword particularly irritates you?"),
        t("¿Qué expresión de tu familia solo entienden ustedes?", "Which expression in your family only you understand?"),
        t("¿Qué forma de hablar delata enseguida la edad de alguien?", "Which way of speaking immediately gives away someone's age?"),
        t("¿Qué jerga profesional sirve sobre todo para excluir a los demás?", "Which professional jargon mainly serves to exclude others?"),
        t("¿Qué palabra de moda de hace diez años ya suena ridícula?", "Which buzzword from ten years ago already sounds ridiculous?"),
      ],
      starters: [t("Me irrita la palabra…", "The word that irritates me is…"), t("En mi familia decimos…", "In my family we say…"), t("Las palabras moldean…", "Words shape…")],
    },
    {
      icon: "🧗", title: t("El vértigo", "Vertigo"),
      questions: [
        t("¿Qué decisión te dio vértigo antes de tomarla?", "Which decision gave you vertigo before you made it?"),
        t("¿Qué atractivo tiene el vértigo para quienes practican deportes de riesgo?", "What is the appeal of vertigo for those who do extreme sports?"),
        t("¿Por qué el éxito también puede dar vértigo?", "Why can success also give you vertigo?"),
        t("¿Cuándo sentiste que tu vida iba demasiado deprisa?", "When did you feel your life was going too fast?"),
        t("¿Qué cambio social de estos años te produce vértigo?", "Which social change of these years gives you vertigo?"),
      ],
      starters: [t("Me dio vértigo…", "What gave me vertigo was…"), t("El éxito da vértigo porque…", "Success gives vertigo because…"), t("Mi vida iba deprisa cuando…", "My life was going fast when…")],
    },
  ],
};
