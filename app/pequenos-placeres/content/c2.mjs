// Pequeños placeres · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta: el derecho al placer, ser recordado, la fe, las fronteras, la propiedad y la sinceridad radical.", "Six topics to think aloud about: the right to pleasure, being remembered, faith, borders, property and radical honesty."),
  categorias: [
    {
      icon: "🍬", title: t("El derecho al placer", "The right to pleasure"),
      questions: [
        t("¿Por qué tantas tradiciones morales han desconfiado del placer como si fuera un enemigo del bien?", "Why have so many moral traditions distrusted pleasure as if it were an enemy of the good?"),
        t("¿Debería el Estado proteger el ocio y el disfrute con la misma seriedad que la salud?", "Should the state protect leisure and enjoyment as seriously as health?"),
        t("¿Qué placeres siguen reservados a quienes pueden pagarlos y cuáles se han democratizado?", "Which pleasures are still reserved for those who can pay and which have become democratic?"),
        t("¿Dónde termina la libertad de disfrutar y empieza la responsabilidad con los demás?", "Where does the freedom to enjoy end and responsibility to others begin?"),
        t("¿Qué fiesta popular de tu país revela mejor su relación con el exceso y la alegría?", "Which popular festival in your country best reveals its relationship with excess and joy?"),
      ],
      starters: [t("Se ha desconfiado del placer porque…", "Pleasure has been distrusted because…"), t("El Estado debería…", "The state should…"), t("La libertad termina donde…", "Freedom ends where…")],
    },
    {
      icon: "🕯️", title: t("Ser recordado", "Being remembered"),
      questions: [
        t("¿Por qué tanta gente necesita dejar huella y a otros les basta con vivir bien?", "Why do so many people need to leave a mark while others are content just to live well?"),
        t("¿Cómo te gustaría que te describieran en una frase cuando ya no estés?", "How would you like to be described in one sentence when you are gone?"),
        t("¿Qué persona anónima merecería una calle con su nombre en tu ciudad?", "Which anonymous person would deserve a street named after them in your city?"),
        t("¿Qué cambia en la memoria familiar ahora que todo queda en fotos y mensajes digitales?", "What changes in family memory now that everything is kept in digital photos and messages?"),
        t("¿Hasta qué punto seguimos vivos en los gestos y las frases que heredan otros?", "To what extent do we live on in the gestures and phrases others inherit?"),
      ],
      starters: [t("Me gustaría que dijeran que…", "I'd like them to say that…"), t("Merecería una calle…", "… would deserve a street."), t("Seguimos vivos en…", "We live on in…")],
    },
    {
      icon: "🙏", title: t("La fe", "Faith"),
      questions: [
        t("¿En qué crees firmemente sin poder demostrarlo?", "What do you firmly believe without being able to prove it?"),
        t("¿Qué creencias compartidas mantienen unida a una comunidad cuando las iglesias se vacían?", "Which shared beliefs hold a community together when churches empty?"),
        t("¿Puede convivir la duda permanente con una fe sincera?", "Can permanent doubt coexist with sincere faith?"),
        t("¿Qué ritual religioso o laico de tu infancia sigues respetando aunque ya no creas en él?", "Which religious or secular ritual from your childhood do you still respect even though you no longer believe in it?"),
        t("¿Por qué la fe en las personas resulta a veces más difícil que la fe en un dios?", "Why is faith in people sometimes harder than faith in a god?"),
      ],
      starters: [t("Creo firmemente que…", "I firmly believe that…"), t("Lo que nos une es…", "What unites us is…"), t("Sigo respetando…", "I still respect…")],
    },
    {
      icon: "🗺️", title: t("Las fronteras", "Borders"),
      questions: [
        t("¿Qué frontera invisible, de clase, idioma o barrio, cruzaste en tu vida?", "Which invisible border, of class, language or neighbourhood, have you crossed in your life?"),
        t("¿Por qué el lugar donde nacemos sigue decidiendo tanto sobre lo que podemos llegar a ser?", "Why does the place where we are born still decide so much about what we can become?"),
        t("¿Imaginas un mundo sin pasaportes y qué problemas traería?", "Can you imagine a world without passports and what problems it would bring?"),
        t("¿Qué te enseñó vivir o trabajar entre dos culturas, si lo has hecho?", "What did living or working between two cultures teach you, if you have done so?"),
        t("¿Hasta qué punto las fronteras protegen y hasta qué punto excluyen?", "To what extent do borders protect and to what extent do they exclude?"),
      ],
      starters: [t("Crucé una frontera cuando…", "I crossed a border when…"), t("El lugar donde nacemos decide…", "Where we are born decides…"), t("Un mundo sin pasaportes…", "A world without passports…")],
    },
    {
      icon: "🔑", title: t("La propiedad", "Property"),
      questions: [
        t("¿Qué cosa no deberían poder comprarse ni venderse nunca?", "Which thing should never be able to be bought or sold?"),
        t("¿Por qué en algunos países tener casa propia es casi una obsesión y en otros no?", "Why is owning a home almost an obsession in some countries and not in others?"),
        t("¿Qué cambia en nosotros cuando dejamos de poseer y pasamos a alquilar o suscribirnos?", "What changes in us when we stop owning and start renting or subscribing?"),
        t("¿Qué objeto heredado te pesa más como responsabilidad que como regalo?", "Which inherited object weighs on you more as a responsibility than as a gift?"),
        t("¿Hasta dónde llega el derecho a la propiedad cuando choca con el bien común?", "How far does the right to property go when it clashes with the common good?"),
      ],
      starters: [t("Nunca debería venderse…", "… should never be sold."), t("En mi país, tener casa…", "In my country, owning a home…"), t("Cuando alquilamos todo…", "When we rent everything…")],
    },
    {
      icon: "🗣️", title: t("La sinceridad radical", "Radical honesty"),
      questions: [
        t("¿Qué pasaría en tu vida si durante una semana dijeras exactamente lo que piensas?", "What would happen in your life if for a week you said exactly what you think?"),
        t("¿Cuándo la franqueza es una forma de respeto y cuándo una excusa para herir?", "When is frankness a form of respect and when is it an excuse to hurt?"),
        t("¿Qué mentira piadosa sostiene la paz en muchas familias?", "Which white lie keeps the peace in many families?"),
        t("¿Por qué valoramos tanto la sinceridad en teoría y la castigamos tanto en la práctica?", "Why do we value honesty so much in theory and punish it so much in practice?"),
        t("¿Qué verdad incómoda agradeces que alguien te dijera a tiempo?", "Which uncomfortable truth are you grateful someone told you in time?"),
      ],
      starters: [t("Si dijera todo lo que pienso…", "If I said everything I think…"), t("La franqueza hiere cuando…", "Frankness hurts when…"), t("Agradezco que me dijeran…", "I'm grateful they told me…")],
    },
  ],
};
