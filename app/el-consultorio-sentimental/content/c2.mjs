// El consultorio sentimental de la radio · C2: the language of love, intimacy
// in the digital age, love and power, chance, and the host’s final monologue. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Última emisión del consultorio. La locutora ya no lee cartas: lanza preguntas al aire sobre el amor como lenguaje, como poder, como azar y como elección. Tú respondes con la lucidez y la ironía que haga falta.", "The show's last broadcast. The presenter no longer reads letters: she throws questions into the air about love as language, as power, as chance and as choice. You answer with all the clarity and irony it takes."),
  categorias: [
    {
      icon: "🗣️", title: t("El lenguaje del amor", "The language of love"),
      questions: [
        t("¿Qué expresión de cariño de tu idioma no tiene equivalente exacto en otro, y qué matiz se perdería al traducirla?", "Which term of endearment in your language has no exact equivalent in another, and what nuance would be lost in translation?"),
        t("¿Por qué nos resulta más fácil decir «te quiero» en una lengua extranjera que en la nuestra, o al revés?", "Why do we find it easier to say \"I love you\" in a foreign language than in our own, or the other way round?"),
        t("¿Qué palabra usas para referirte a la persona que amas y qué revela del tipo de relación que buscas?", "What word do you use for the person you love, and what does it reveal about the kind of relationship you're looking for?"),
        t("¿Hasta qué punto el vocabulario de la posesión, como «mi» pareja, condiciona nuestra manera de amar?", "To what extent does the vocabulary of possession, like \"my\" partner, shape the way we love?"),
        t("¿Qué carta de amor, literaria o real, te parece un ejemplo insuperable de cómo nombrar un sentimiento?", "Which love letter, literary or real, seems to you an unbeatable example of how to name a feeling?"),
      ],
      starters: [t("Al traducirla se perdería…", "In translation, what would be lost is…"), t("Me resulta más fácil en… porque…", "I find it easier in… because…"), t("Ese posesivo arrastra…", "That possessive carries…")],
    },
    {
      icon: "💻", title: t("Intimidad digital", "Digital intimacy"),
      questions: [
        t("¿Qué forma de intimidad ha hecho posible la tecnología que antes ni siquiera podía imaginarse?", "What form of intimacy has technology made possible that couldn't even be imagined before?"),
        t("¿Qué queda de la intimidad cuando cada gesto de una relación puede quedar registrado, capturado y exhibido?", "What is left of intimacy when every gesture in a relationship can be recorded, captured and displayed?"),
        t("¿Qué opinas de quienes aseguran haberse enamorado de una inteligencia artificial?", "What do you think of people who say they have fallen in love with an artificial intelligence?"),
        t("¿Cómo cambia el duelo de una ruptura cuando la otra persona sigue apareciendo en tus pantallas?", "How does grieving a break-up change when the other person keeps appearing on your screens?"),
        t("¿Qué parte de tu vida sentimental te negarías siempre a convertir en contenido?", "What part of your love life would you always refuse to turn into content?"),
      ],
      starters: [t("La tecnología ha abierto la puerta a…", "Technology has opened the door to…"), t("Me parece síntoma de…", "It seems a symptom of…"), t("Jamás expondría…", "I would never expose…")],
    },
    {
      icon: "👑", title: t("Amor y poder", "Love and power"),
      questions: [
        t("¿Qué relación de poder, a veces sutil, se esconde en casi todas las parejas que conoces?", "What power relationship, sometimes subtle, is hidden in almost every couple you know?"),
        t("¿Puede haber un amor verdaderamente igualitario entre dos personas con poder económico muy distinto?", "Can there be a truly equal love between two people with very different economic power?"),
        t("¿Qué manipulación emocional se hace pasar con más frecuencia por amor o preocupación?", "What emotional manipulation is most often passed off as love or concern?"),
        t("¿Qué papel juegan los celos en la cultura de tu país, y cuándo dejan de ser folclore para ser control?", "What role does jealousy play in the culture of your country, and when does it stop being folklore and become control?"),
        t("¿Quién tiene más poder en una relación: quien más quiere o quien menos necesita?", "Who has more power in a relationship: the one who loves more or the one who needs less?"),
      ],
      starters: [t("Casi siempre hay alguien que…", "There is almost always someone who…"), t("Lo dudo, a menos que…", "I doubt it, unless…"), t("Se disfraza de cuidado cuando…", "It disguises itself as care when…")],
    },
    {
      icon: "🎲", title: t("Azar y elección", "Chance and choice"),
      questions: [
        t("¿Qué parte de tus relaciones más importantes se debe al azar puro, y cuánto te inquieta pensarlo?", "How much of your most important relationships is down to pure chance, and how much does it unsettle you to think about it?"),
        t("¿Cuánto tiene el amor de sentimiento que nos sucede y cuánto de decisión que renovamos cada día?", "How much of love is a feeling that happens to us, and how much a decision we renew every day?"),
        t("¿Qué encuentro casual de tu vida se convirtió en algo que nunca habrías podido planificar?", "Which chance encounter in your life became something you could never have planned?"),
        t("¿Qué perderíamos si un algoritmo pudiera garantizarnos la pareja perfecta con una precisión absoluta?", "What would we lose if an algorithm could guarantee us the perfect partner with absolute precision?"),
        t("¿Qué relación elegiste conscientemente a pesar de que todo parecía desaconsejarla?", "Which relationship did you consciously choose even though everything seemed to advise against it?"),
      ],
      starters: [t("Me da vértigo pensar que…", "It makes me dizzy to think that…"), t("Me inclino a pensar que es más bien…", "I'm inclined to think it's rather…"), t("Perderíamos, sobre todo,…", "Above all, we would lose…")],
    },
    {
      icon: "🧓", title: t("El amor a lo largo de la vida", "Love throughout life"),
      questions: [
        t("¿Qué te enseña sobre el amor una pareja que lleva cincuenta años junta y que no te enseña ninguna película?", "What does a couple who have been together fifty years teach you about love that no film does?"),
        t("¿Cómo cambia la manera de amar cuando el cuerpo envejece y el tiempo empieza a escasear?", "How does the way we love change when the body ages and time starts to run short?"),
        t("¿Qué amor de juventud idealizas, y qué pasaría si volvieras a encontrarte hoy con esa persona?", "Which youthful love do you idealise, and what would happen if you met that person again today?"),
        t("¿Qué te parece la gente que se enamora a los setenta o los ochenta, y por qué nos sorprende tanto?", "What do you think of people who fall in love at seventy or eighty, and why does it surprise us so much?"),
        t("¿Qué tipo de amor esperas, o temes, vivir en la última etapa de tu vida?", "What kind of love do you hope, or fear, to live in the last stage of your life?"),
      ],
      starters: [t("Me enseña que…", "It teaches me that…"), t("Con los años, el amor se vuelve…", "Over the years, love becomes…"), t("Nos sorprende porque…", "It surprises us because…")],
    },
    {
      icon: "🌌", title: t("El monólogo final", "The final monologue"),
      questions: [
        t("¿Qué le dirías por la radio, sin dar su nombre, a alguien a quien nunca le dijiste lo que sentías?", "What would you say on the radio, without giving their name, to someone you never told how you felt?"),
        t("¿Qué has aprendido del amor que contradice todo lo que creías saber a los veinte años?", "What have you learned about love that contradicts everything you thought you knew at twenty?"),
        t("¿Qué pregunta sobre el amor te sigue pareciendo imposible de responder?", "What question about love still seems impossible to answer?"),
        t("¿Qué canción pondrías para cerrar el último programa de tu vida sentimental, y por qué esa?", "What song would you play to close the last show of your love life, and why that one?"),
        t("¿Qué consejo darías a quien te escuche esta noche desde una cocina vacía o una cama demasiado grande?", "What advice would you give to whoever is listening tonight from an empty kitchen or a bed that's too big?"),
      ],
      starters: [t("Le diría, sin rodeos,…", "I would tell them, straight out,…"), t("Contra todo lo que creía,…", "Against everything I believed,…"), t("Pondría… porque…", "I would play… because…")],
    },
  ],
};
