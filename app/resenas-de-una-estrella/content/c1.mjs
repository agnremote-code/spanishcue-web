// Reseñas de una estrella · C1: the culture of evaluation: social scores,
// experts against crowds, the art of the funny review, judging with empathy. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Las reseñas ya no son solo de hoteles: evaluamos personas, ciudades, gobiernos y hasta nuestra propia vida. Hoy reflexionas sobre qué ganamos y qué perdemos cuando todo se convierte en una nota.", "Reviews are no longer just for hotels: we rate people, cities, governments and even our own lives. Today you reflect on what we gain and what we lose when everything becomes a score."),
  categorias: [
    {
      icon: "📊", title: t("La sociedad puntuada", "The rated society"),
      questions: [
        t("¿Qué te inquieta de un futuro en el que cada ciudadano tenga una puntuación pública según su comportamiento?", "What unsettles you about a future in which every citizen has a public score based on their behaviour?"),
        t("¿Qué parte de esa sociedad puntuada existe ya, sin que la llamemos así, en tu vida cotidiana?", "What part of that rated society already exists, without us calling it that, in your daily life?"),
        t("¿Hasta qué punto el miedo a una mala valoración está volviendo más amable, o más falso, el trato entre personas?", "To what extent is the fear of a bad rating making the way people treat each other kinder, or more fake?"),
        t("¿Qué te parecería que los alquileres, los créditos o los empleos dependieran de tu reputación digital?", "What would you think if rentals, loans or jobs depended on your digital reputation?"),
        t("¿Qué valoración de ti, que circula por algún sitio, te gustaría poder discutir?", "What rating of you, circulating somewhere, would you like to be able to dispute?"),
      ],
      starters: [t("Me inquieta sobre todo que…", "What unsettles me above all is that…"), t("Ya está aquí, aunque no lo llamemos así:…", "It's already here, even if we don't call it that:…"), t("La cortesía forzada termina…", "Forced politeness ends up…")],
    },
    {
      icon: "🎓", title: t("El experto y la multitud", "The expert and the crowd"),
      questions: [
        t("¿En qué ámbitos te fías más de la sabiduría colectiva y en cuáles solo de un experto?", "In which areas do you trust collective wisdom more, and in which only an expert?"),
        t("¿Qué ocurre con la autoridad del conocimiento cuando cualquier opinión pesa lo mismo en una plataforma?", "What happens to the authority of knowledge when any opinion weighs the same on a platform?"),
        t("¿Qué ejemplo conoces de una multitud que acertó donde los especialistas se equivocaron, o al revés?", "What example do you know of a crowd that got it right where specialists got it wrong, or the other way round?"),
        t("¿Cómo debería una persona joven aprender a distinguir una opinión informada de un simple desahogo?", "How should a young person learn to tell an informed opinion from a simple rant?"),
        t("¿Qué criterio personal usas para decidir a quién escuchar antes de formarte una opinión?", "What personal criterion do you use to decide who to listen to before forming an opinion?"),
      ],
      starters: [t("Me fío del colectivo cuando…", "I trust the group when…"), t("Cuando todo pesa lo mismo,…", "When everything weighs the same,…"), t("Mi criterio es…", "My criterion is…")],
    },
    {
      icon: "🖋️", title: t("El arte de la reseña", "The art of the review"),
      questions: [
        t("¿Qué hace que una reseña negativa sea divertida en lugar de simplemente cruel?", "What makes a negative review funny instead of simply cruel?"),
        t("¿Qué reseña célebre, de un crítico o de un usuario anónimo, recuerdas por su ingenio?", "Which famous review, by a critic or an anonymous user, do you remember for its wit?"),
        t("¿Qué figura retórica usarías para destrozar un restaurante con elegancia?", "What figure of speech would you use to tear a restaurant apart elegantly?"),
        t("¿Por qué disfrutamos tanto leyendo críticas demoledoras de cosas que nunca vamos a probar?", "Why do we enjoy reading devastating reviews of things we'll never try so much?"),
        t("¿Qué obra, lugar o producto merecería una reseña épica y por qué?", "Which work, place or product would deserve an epic review, and why?"),
      ],
      starters: [t("La diferencia está en…", "The difference lies in…"), t("La recuerdo porque…", "I remember it because…"), t("Recurriría a la ironía:…", "I would use irony:…")],
    },
    {
      icon: "🤝", title: t("Juzgar con empatía", "Judging with empathy"),
      questions: [
        t("¿Qué cambia en tu forma de juzgar un servicio cuando conoces las condiciones de quien lo presta?", "What changes in the way you judge a service when you know the conditions of the person providing it?"),
        t("¿Alguna vez retiraste o suavizaste una crítica al ponerte en el lugar de la otra persona?", "Have you ever withdrawn or softened a criticism by putting yourself in the other person's shoes?"),
        t("¿Qué responsabilidad moral tiene quien escribe una reseña que puede hundir un negocio?", "What moral responsibility does someone have who writes a review that could sink a business?"),
        t("¿Qué diferencia hay entre exigir calidad y descargar tu frustración sobre alguien que no tiene la culpa?", "What is the difference between demanding quality and taking your frustration out on someone who isn't to blame?"),
        t("¿Qué juicio precipitado sobre un lugar o una persona tuviste que rectificar?", "What hasty judgement about a place or a person did you have to correct?"),
      ],
      starters: [t("Cuando conoces el contexto,…", "When you know the context,…"), t("Me pareció injusto seguir adelante porque…", "It seemed unfair to go ahead because…"), t("Tuve que rectificar cuando…", "I had to correct it when…")],
    },
    {
      icon: "🏛️", title: t("Reseñar lo intocable", "Reviewing the untouchable"),
      questions: [
        t("¿Qué institución de tu país recibiría hoy una estrella en una reseña honesta, y cuál cinco?", "Which institution in your country would get one star today in an honest review, and which five?"),
        t("¿Qué pasaría si los ciudadanos pudieran valorar públicamente a cada político cada mes?", "What would happen if citizens could publicly rate every politician every month?"),
        t("¿Qué reseña le escribirías a la ciudad en la que vives dirigida a quien piense mudarse?", "What review would you write of the city you live in, aimed at someone thinking of moving there?"),
        t("¿Qué te dice de un país la manera en que sus habitantes hablan de él ante los extranjeros?", "What does the way a country's inhabitants talk about it to foreigners tell you about it?"),
        t("¿Qué tradición, costumbre o símbolo nacional recibiría de ti una crítica dura?", "Which tradition, custom or national symbol would get a harsh review from you?"),
      ],
      starters: [t("Le pondría una estrella a…, y cinco a…", "I would give one star to…, and five to…"), t("Se convertiría en un concurso de popularidad…", "It would become a popularity contest…"), t("Le advertiría de que…", "I would warn them that…")],
    },
    {
      icon: "🪞", title: t("La reseña de tu vida", "The review of your life"),
      questions: [
        t("¿Qué estrellas le darías a tu última década, y qué tendría que pasar para subir la nota?", "How many stars would you give your last decade, and what would have to happen to raise the score?"),
        t("¿Qué aspecto de ti mismo o de ti misma recibiría la reseña más dura de tu familia?", "Which aspect of yourself would get the harshest review from your family?"),
        t("¿Qué crítica que te hicieron hace años terminó teniendo razón?", "What criticism made of you years ago ended up being right?"),
        t("¿Por qué somos tan exigentes con los demás y tan indulgentes con nosotros, o justo al contrario?", "Why are we so demanding of others and so lenient with ourselves, or exactly the opposite?"),
        t("¿Qué escribirías en una reseña de ti como amigo o amiga, sin falsa modestia?", "What would you write in a review of yourself as a friend, without false modesty?"),
      ],
      starters: [t("Le daría… estrellas, aunque…", "I would give it… stars, although…"), t("La reseña más dura sería sobre…", "The harshest review would be about…"), t("Escribiría que…", "I would write that…")],
    },
  ],
};
