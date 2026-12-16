// Cuestión de suerte · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta con precisión: la suerte moral, los rituales, las fronteras, la historia oficial, la autenticidad y los límites de la empatía.", "Six topics for thinking aloud with precision: moral luck, rituals, borders, official history, authenticity and the limits of empathy."),
  categorias: [
    {
      icon: "🎲", title: t("La suerte moral", "Moral luck"),
      questions: [
        t("¿Merece el mismo juicio quien conduce distraído y no pasa nada que quien, con la misma distracción, provoca una tragedia?", "Does the person who drives distracted and nothing happens deserve the same judgement as the one who, equally distracted, causes a tragedy?"),
        t("¿Hasta qué punto somos buenas personas solo porque la vida nunca nos puso a prueba de verdad?", "To what extent are we good people only because life never truly put us to the test?"),
        t("¿Cómo juzgarías tu propia conducta si hubieras nacido en otro siglo o en el bando equivocado de una guerra?", "How would you judge your own conduct if you had been born in another century or on the wrong side of a war?"),
        t("¿Qué lugar le darías al azar en un sistema penal que pretende ser justo?", "What place would you give to chance in a penal system that aims to be fair?"),
        t("¿Qué mérito le concedes a una virtud que nunca tuvo ocasión de flaquear?", "What merit do you grant a virtue that never had the chance to falter?"),
      ],
      starters: [t("Intuitivamente diría que…, pero…", "Intuitively I'd say…, but…"), t("Me inquieta pensar que…", "It unsettles me to think that…"), t("En rigor, …", "Strictly speaking, …")],
    },
    {
      icon: "🕯️", title: t("Los rituales", "Rituals"),
      questions: [
        t("¿Qué ritual laico de tu vida cotidiana cumple la función que antes tenían los ritos religiosos?", "Which secular ritual in your daily life fulfils the role that religious rites used to have?"),
        t("¿Por qué una sociedad que se dice racional sigue necesitando ceremonias para despedir, casar o celebrar?", "Why does a society that calls itself rational still need ceremonies to say goodbye, marry or celebrate?"),
        t("¿Qué se pierde cuando un ritual colectivo se vacía de sentido y solo queda la forma?", "What is lost when a collective ritual is emptied of meaning and only the form remains?"),
        t("¿Qué ritual inventarías para marcar una etapa de la vida que hoy pasa sin ceremonia?", "Which ritual would you invent to mark a stage of life that today passes without ceremony?"),
        t("¿En qué momento una costumbre heredada se convierte en una carga que conviene soltar?", "At what point does an inherited custom become a burden worth letting go of?"),
      ],
      starters: [t("En cierto modo, …", "In a way, …"), t("La necesidad de…", "The need for…"), t("Yo marcaría…", "I would mark…")],
    },
    {
      icon: "🗺️", title: t("Las fronteras", "Borders"),
      questions: [
        t("¿Qué legitimidad tiene una línea trazada en un mapa para decidir el destino de quien nace a cada lado?", "What legitimacy does a line drawn on a map have to decide the fate of those born on either side of it?"),
        t("¿Qué fronteras invisibles, de clase, de lengua o de barrio, pesan más que las que marcan los pasaportes?", "Which invisible borders, of class, language or neighbourhood, weigh more than those marked by passports?"),
        t("¿Cómo sería un mundo sin fronteras nacionales y quién saldría perdiendo en él?", "What would a world without national borders be like, and who would lose out in it?"),
        t("¿Qué experiencia de cruzar una frontera te reveló algo incómodo sobre el lugar de donde vienes?", "Which experience of crossing a border revealed something uncomfortable about where you come from?"),
        t("¿Por qué el pasaporte que nos tocó al nacer sigue siendo uno de los mayores golpes de suerte posibles?", "Why is the passport we got at birth still one of the greatest strokes of luck possible?"),
      ],
      starters: [t("Desde un punto de vista histórico, …", "From a historical point of view, …"), t("Lo paradójico es que…", "The paradox is that…"), t("Saldrían perdiendo…", "The losers would be…")],
    },
    {
      icon: "📜", title: t("La historia oficial", "Official history"),
      questions: [
        t("¿Qué episodio del pasado de tu país se cuenta en las escuelas de forma demasiado cómoda?", "Which episode of your country's past is told in schools in too comfortable a way?"),
        t("¿Quién debería tener la última palabra sobre cómo se recuerda un hecho doloroso: historiadores, víctimas o Estado?", "Who should have the last word on how a painful event is remembered: historians, victims or the state?"),
        t("¿Qué ganamos y qué perdemos cuando se retiran estatuas o se cambian los nombres de las calles?", "What do we gain and lose when statues are removed or street names are changed?"),
        t("¿Qué versión de la historia familiar se repite en tu casa aunque sepas que está embellecida?", "Which version of family history is repeated in your home even though you know it has been embellished?"),
        t("¿Cómo distingues un relato histórico riguroso de una narración diseñada para unir a un pueblo?", "How do you tell a rigorous historical account from a narrative designed to unite a people?"),
      ],
      starters: [t("Se suele omitir que…", "What tends to be left out is…"), t("La última palabra…", "The last word…"), t("En mi familia se cuenta que…", "In my family the story goes that…")],
    },
    {
      icon: "🎭", title: t("La autenticidad", "Authenticity"),
      questions: [
        t("¿Qué significa ser auténtico en una época en la que hasta la espontaneidad se planifica para las redes?", "What does it mean to be authentic in an age when even spontaneity is planned for social media?"),
        t("¿Qué resulta más honesto: mostrarse tal como uno es o cuidar a los demás guardándose ciertas verdades?", "What is more honest: showing yourself as you are or looking after others by keeping certain truths to yourself?"),
        t("¿Qué parte de tu identidad sientes como una construcción y cuál como algo que simplemente eres?", "Which part of your identity do you feel is a construction and which part is simply what you are?"),
        t("¿Por qué valoramos tanto lo artesanal y lo original en un mundo hecho de copias?", "Why do we value the handmade and the original so much in a world made of copies?"),
        t("¿En qué situación descubriste que tu versión más sincera no era necesariamente la mejor?", "In which situation did you discover that your most sincere self was not necessarily your best?"),
      ],
      starters: [t("Para mí, ser auténtico…", "For me, being authentic…"), t("No es tan sencillo, porque…", "It isn't that simple, because…"), t("Me di cuenta cuando…", "I realised it when…")],
    },
    {
      icon: "🫂", title: t("Los límites de la empatía", "The limits of empathy"),
      questions: [
        t("¿Qué nos lleva a donar ante la foto de un solo niño y a pasar de largo ante un informe sobre millones?", "What leads us to donate when we see the photo of a single child and to walk past a report about millions?"),
        t("¿Puede la empatía volverse injusta cuando solo se dirige a quienes se nos parecen?", "Can empathy become unfair when it is directed only at those who resemble us?"),
        t("¿Qué riesgos corre quien absorbe el sufrimiento ajeno sin poner ningún límite?", "What risks does someone run who absorbs other people's suffering without setting any limits?"),
        t("¿Con qué persona o grupo te cuesta de verdad ponerte en su lugar y a qué lo atribuyes?", "With which person or group do you genuinely struggle to put yourself in their shoes, and why do you think that is?"),
        t("¿Bastaría la razón para actuar con justicia si un día dejáramos de sentir compasión?", "Would reason be enough to act justly if one day we stopped feeling compassion?"),
      ],
      starters: [t("Probablemente porque…", "Probably because…"), t("El riesgo es que…", "The risk is that…"), t("Me cuesta con…, quizá porque…", "I struggle with…, perhaps because…")],
    },
  ],
};
