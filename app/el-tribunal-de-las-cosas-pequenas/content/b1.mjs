// El tribunal de las cosas pequeñas · B1: etiquette dilemmas of everyday
// life. You argue for the prosecution or the defence. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("El tribunal de hoy juzga los grandes dilemas pequeños: reclinar el asiento del avión, reservar sitio en la playa con una toalla, contar el final de una serie. Tú argumentas, defiendes o acusas.", "Today's court judges the big little dilemmas: reclining your plane seat, saving a spot on the beach with a towel, revealing the ending of a series. You argue, defend or accuse."),
  categorias: [
    {
      icon: "✈️", title: t("El asiento del avión", "The plane seat"),
      questions: [
        t("¿Reclinar el asiento en un avión es un derecho o una falta de respeto? ¿Por qué?", "Is reclining your seat on a plane a right or a lack of respect? Why?"),
        t("¿Quién tiene derecho a los dos reposabrazos del asiento del medio?", "Who has the right to both armrests of the middle seat?"),
        t("¿Qué harías si el niño de atrás pateara tu asiento durante todo el vuelo?", "What would you do if the child behind kicked your seat for the whole flight?"),
        t("¿Qué opinas de quienes aplauden cuando el avión aterriza?", "What do you think of people who clap when the plane lands?"),
        t("¿Qué comportamiento de los pasajeros castigarías con una multa?", "What passenger behaviour would you punish with a fine?"),
      ],
      starters: [t("Me parece un derecho siempre que…", "I think it's a right as long as…"), t("Para mí, los reposabrazos…", "For me, the armrests…"), t("Multaría a quien…", "I would fine anyone who…")],
    },
    {
      icon: "🏖️", title: t("La toalla en la playa", "The towel on the beach"),
      questions: [
        t("¿Qué opinas de quienes reservan sitio en la playa o la piscina a las siete de la mañana?", "What do you think of people who save a spot on the beach or at the pool at seven in the morning?"),
        t("¿Qué música es aceptable en un altavoz en la playa, si es que alguna lo es?", "What music is acceptable on a speaker at the beach, if any?"),
        t("¿Qué harías si alguien pusiera su toalla pegada a la tuya con media playa vacía?", "What would you do if someone put their towel right next to yours with half the beach empty?"),
        t("¿Qué pequeño crimen veraniego cometes tú cada año?", "What small summer crime do you commit every year?"),
        t("¿Qué norma pondrías en una playa llena de gente?", "What rule would you set on a crowded beach?"),
      ],
      starters: [t("Me parece egoísta porque…", "It seems selfish to me because…"), t("Le diría con educación que…", "I would politely tell them that…"), t("Confieso que…", "I confess that…")],
    },
    {
      icon: "📺", title: t("Los spoilers", "Spoilers"),
      questions: [
        t("¿Cuánto tiempo hay que esperar para poder hablar del final de una serie?", "How long do you have to wait before you can talk about the ending of a series?"),
        t("¿Qué castigo merece alguien que te cuenta el final de una película?", "What punishment does someone deserve who tells you the ending of a film?"),
        t("¿Qué serie o película te arruinaron y quién fue el culpable?", "Which series or film was ruined for you, and who was to blame?"),
        t("¿Qué opinas de quienes ven las series al doble de velocidad?", "What do you think of people who watch series at double speed?"),
        t("¿Qué haces si alguien te habla durante una película en el cine?", "What do you do if someone talks to you during a film at the cinema?"),
      ],
      starters: [t("Hay que esperar al menos…", "You have to wait at least…"), t("Me la arruinó…", "It was ruined for me by…"), t("Le pediría que…", "I would ask them to…")],
    },
    {
      icon: "🎁", title: t("La verdad sobre el regalo", "The truth about the present"),
      questions: [
        t("¿Qué dices cuando recibes un regalo horrible de alguien que quieres?", "What do you say when you get a horrible present from someone you love?"),
        t("¿Qué opinas de regalar algo que te regalaron a ti?", "What do you think of giving away something you were given?"),
        t("¿Qué harías si descubrieras que alguien vendió en internet tu regalo?", "What would you do if you found out someone sold your present online?"),
        t("¿Qué piensas de pedir el tique para cambiar un regalo?", "What do you think of asking for the receipt to exchange a present?"),
        t("¿Qué mentira piadosa te parece aceptable y cuál ya no?", "Which white lie seems acceptable to you, and which no longer does?"),
      ],
      starters: [t("Normalmente digo…", "I usually say…"), t("Me parece aceptable si…", "It seems acceptable to me if…"), t("Me sentiría…", "I would feel…")],
    },
    {
      icon: "📞", title: t("¿Llamada o mensaje?", "Call or message?"),
      questions: [
        t("¿Qué opinas de las personas que llaman por teléfono sin avisar antes?", "What do you think of people who phone without warning first?"),
        t("¿Cuánto tiempo puede tardar alguien en contestar un mensaje sin que sea de mala educación?", "How long can someone take to answer a message without it being rude?"),
        t("¿Qué te parece cancelar un plan por mensaje cinco minutos antes?", "What do you think of cancelling a plan by message five minutes before?"),
        t("¿Qué haces cuando alguien te deja en visto en un tema importante?", "What do you do when someone leaves you on read about something important?"),
        t("¿Qué norma de los mensajes debería conocer todo el mundo?", "What texting rule should everyone know?"),
      ],
      starters: [t("Me molesta que…", "It bothers me that…"), t("Como mucho…", "At most…"), t("Todo el mundo debería saber que…", "Everyone should know that…")],
    },
    {
      icon: "🧑‍⚖️", title: t("Tu sentencia", "Your sentence"),
      questions: [
        t("¿Qué pequeño comportamiento de los demás te molesta tanto que lo prohibirías por ley?", "What small behaviour of other people bothers you so much that you would ban it by law?"),
        t("¿Qué manía tuya podría llevarte ante este tribunal?", "Which of your quirks could bring you before this court?"),
        t("¿Qué falta ajena disculpas con facilidad porque también es la tuya?", "What fault in others do you easily excuse because it's yours too?"),
        t("¿Qué castigo creativo inventarías para los maleducados del día a día?", "What creative punishment would you invent for everyday rude people?"),
        t("¿Qué gesto pequeño de amabilidad premiarías con una medalla?", "What small gesture of kindness would you reward with a medal?"),
      ],
      starters: [t("Prohibiría…", "I would ban…"), t("Me podrían acusar de…", "They could accuse me of…"), t("Le daría una medalla a quien…", "I would give a medal to anyone who…")],
    },
  ],
};
