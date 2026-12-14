// Lo que de verdad importa · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("El tiempo, el amor, el éxito, el consumo, el coraje y lo que heredamos: preguntas para contrastar experiencias y argumentar con matices.", "Time, love, success, consumption, courage and what we inherit: questions to compare experiences and argue with nuance."),
  categorias: [
    {
      icon: "⏳", title: t("El precio del tiempo", "The price of time"),
      questions: [
        t("¿Qué estarías dispuesto o dispuesta a pagar por recuperar una hora al día?", "What would you be willing to pay to get back one hour a day?"),
        t("¿Por qué solemos regalar nuestro tiempo con más facilidad que nuestro dinero?", "Why do we usually give away our time more easily than our money?"),
        t("¿Qué actividad que parece una pérdida de tiempo defiendes con convicción?", "Which activity that seems a waste of time do you defend with conviction?"),
        t("¿Cómo cambia la percepción del tiempo cuando alguien cercano enferma?", "How does the perception of time change when someone close falls ill?"),
        t("¿Qué hábito te roba horas sin que lo notes?", "What habit steals hours from you without you noticing?"),
      ],
      starters: [t("Pagaría por…", "I would pay for…"), t("Lo curioso es que…", "The curious thing is that…"), t("Defiendo… porque…", "I defend… because…")],
    },
    {
      icon: "💞", title: t("Amor y compromiso", "Love and commitment"),
      questions: [
        t("¿Qué hace que una pareja dure más allá del enamoramiento?", "What makes a couple last beyond the infatuation?"),
        t("¿Qué renuncias son razonables en una relación y cuáles no?", "What sacrifices are reasonable in a relationship, and which aren't?"),
        t("¿Cómo ha cambiado la idea del compromiso entre tu generación y la de tus padres?", "How has the idea of commitment changed between your generation and your parents'?"),
        t("¿Qué relación pasada te enseñó a quererte mejor?", "Which past relationship taught you to love yourself better?"),
        t("¿Qué lugar debería tener la independencia dentro de una pareja?", "What place should independence have within a couple?"),
      ],
      starters: [t("Lo que mantiene a una pareja es…", "What keeps a couple together is…"), t("No renunciaría a…", "I wouldn't give up…"), t("Mis padres veían el compromiso como…", "My parents saw commitment as…")],
    },
    {
      icon: "🏆", title: t("Éxito", "Success"),
      questions: [
        t("¿Cómo definirías el éxito sin mencionar el dinero ni la fama?", "How would you define success without mentioning money or fame?"),
        t("¿Qué persona exitosa admiras menos al conocer su vida privada?", "Which successful person do you admire less once you know their private life?"),
        t("¿Qué precio personal pagan muchas personas por triunfar?", "What personal price do many people pay to succeed?"),
        t("¿Qué logro tuyo nadie celebró y para ti fue enorme?", "Which of your achievements did nobody celebrate though it was huge for you?"),
        t("¿Cuándo la ambición deja de ser sana?", "When does ambition stop being healthy?"),
      ],
      starters: [t("Para mí el éxito es…", "For me success is…"), t("El precio suele ser…", "The price is usually…"), t("Nadie lo celebró, pero…", "Nobody celebrated it, but…")],
    },
    {
      icon: "🛍️", title: t("Consumo y felicidad", "Consumption and happiness"),
      questions: [
        t("¿Por qué la emoción de comprar algo nuevo dura tan poco?", "Why does the thrill of buying something new last so little?"),
        t("¿Qué cosa dejaste de comprar y no echas de menos?", "What did you stop buying and not miss?"),
        t("¿Qué experiencia valió cada centavo que pagaste?", "Which experience was worth every penny you paid?"),
        t("¿Cómo influyen las redes en lo que creemos necesitar?", "How does social media influence what we think we need?"),
        t("¿Qué significaría para ti vivir con menos?", "What would living with less mean to you?"),
      ],
      starters: [t("La emoción dura poco porque…", "The thrill doesn't last because…"), t("Dejé de comprar…", "I stopped buying…"), t("Vivir con menos sería…", "Living with less would be…")],
    },
    {
      icon: "🔥", title: t("Coraje", "Courage"),
      questions: [
        t("¿Qué acto de valentía cotidiana pasa desapercibido?", "What act of everyday bravery goes unnoticed?"),
        t("¿Cuándo hace falta más coraje para quedarse que para irse?", "When does it take more courage to stay than to leave?"),
        t("¿Qué opinión defendiste aunque sabías que te iba a costar caro?", "What opinion did you defend even though you knew it would cost you dearly?"),
        t("¿Qué diferencia hay entre ser valiente y ser imprudente?", "What is the difference between being brave and being reckless?"),
        t("¿Qué persona de tu entorno te enseñó a enfrentar los problemas?", "Who around you taught you to face problems?"),
      ],
      starters: [t("Hace falta coraje para…", "It takes courage to…"), t("La diferencia está en…", "The difference lies in…"), t("Me enseñó a…", "They taught me to…")],
    },
    {
      icon: "🧬", title: t("Lo que heredamos", "What we inherit"),
      questions: [
        t("¿Qué rasgo de tu carácter reconoces en tus padres o abuelos?", "Which of your character traits do you recognise in your parents or grandparents?"),
        t("¿Qué costumbre familiar decidiste no repetir?", "Which family custom did you decide not to repeat?"),
        t("¿Qué valores te transmitieron sin necesidad de explicártelos?", "What values were passed on to you without needing to be explained?"),
        t("¿Qué te gustaría heredar a quienes vienen detrás de ti?", "What would you like to leave to those who come after you?"),
        t("¿Hasta qué punto somos libres de elegir quiénes somos?", "To what extent are we free to choose who we are?"),
      ],
      starters: [t("Me reconozco en…", "I recognise myself in…"), t("No quiero repetir…", "I don't want to repeat…"), t("Me gustaría dejar…", "I would like to leave…")],
    },
  ],
};
