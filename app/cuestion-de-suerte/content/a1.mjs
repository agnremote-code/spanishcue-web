// Cuestión de suerte · A1: everyday life topics, short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para hablar de tu vida: un día con suerte, tu primer móvil, la bicicleta, las cenas en familia, las tiendas del barrio y la peluquería.", "Six topics to talk about your life: a lucky day, your first mobile phone, bikes, family dinners, neighbourhood shops and the hairdresser's."),
  categorias: [
    {
      icon: "🍀", title: t("Un día con suerte", "A lucky day"),
      questions: [
        t("¿Qué te salió bien esta semana sin esperarlo?", "What went well for you this week without expecting it?"),
        t("¿Qué objeto bonito encontraste por casualidad?", "Which nice object did you find by chance?"),
        t("¿Qué regalo de un sorteo de la oficina te tocó?", "Which gift did you win in an office raffle?"),
        t("¿Qué haces para celebrar un día con suerte?", "What do you do to celebrate a lucky day?"),
        t("¿Qué moneda de la suerte guardas en la cartera?", "Which lucky coin do you keep in your wallet?"),
      ],
      starters: [t("Esta semana…", "This week…"), t("Una vez encontré…", "Once I found…"), t("Me pone de buen humor…", "It puts me in a good mood…")],
    },
    {
      icon: "📱", title: t("Tu primer móvil", "Your first mobile phone"),
      questions: [
        t("¿Cuántos números de móvil de tu familia recuerdas sin mirar?", "How many of your family's mobile numbers do you remember without looking?"),
        t("¿Qué tono de llamada tenía tu primer teléfono?", "What ringtone did your first phone have?"),
        t("¿A quién llamabas más con aquel móvil?", "Who did you call most with that phone?"),
        t("¿Qué juego tenía tu primer móvil?", "Which game did your first phone have?"),
        t("¿Qué mensaje del móvil guardas desde hace años?", "Which phone message have you kept for years?"),
      ],
      starters: [t("Tenía … años.", "I was … years old."), t("Era de color…", "It was…"), t("Primero abro…", "First I open…")],
    },
    {
      icon: "🚲", title: t("La bicicleta", "Bikes"),
      questions: [
        t("¿Qué amigo te ayudó a montar en bici sin ruedas de apoyo?", "Which friend helped you ride a bike without stabilisers?"),
        t("¿Tu ciudad es buena para ir en bici?", "Is your city good for cycling?"),
        t("¿Adónde irías en bicicleta un domingo tranquilo?", "Where would you cycle on a quiet Sunday?"),
        t("¿Qué recuerdas de tu primera bicicleta?", "What do you remember about your first bike?"),
        t("¿Qué prefieres para ir al trabajo: bici, coche o andar?", "What do you prefer for getting to work: bike, car or walking?"),
      ],
      starters: [t("Me enseñó…", "… taught me."), t("En mi ciudad…", "In my city…"), t("Prefiero ir…", "I prefer to go…")],
    },
    {
      icon: "🍲", title: t("Las cenas en familia", "Family dinners"),
      questions: [
        t("¿Qué cena de los viernes es típica en tu casa?", "Which Friday dinner is typical at your home?"),
        t("¿Quién friega los platos después de cenar en tu casa?", "Who does the dishes after dinner at your home?"),
        t("¿Quién lleva la conversación en las cenas de tu familia?", "Who leads the conversation at your family dinners?"),
        t("¿Qué cena especial pides el día de tu cumpleaños?", "Which special dinner do you ask for on your birthday?"),
        t("¿Miras la tele mientras cenas o no?", "Do you watch TV while you have dinner or not?"),
      ],
      starters: [t("En mi casa cenamos…", "At home we have dinner…"), t("Cocina…", "… cooks."), t("En la mesa hablamos de…", "At the table we talk about…")],
    },
    {
      icon: "🏪", title: t("Las tiendas del barrio", "Neighbourhood shops"),
      questions: [
        t("¿Qué gesto de un vendedor te hizo volver a una tienda?", "Which gesture from a shopkeeper made you go back to a shop?"),
        t("¿Conoces el nombre del dueño de alguna tienda cercana?", "Do you know the name of the owner of a nearby shop?"),
        t("¿Qué tienda vieja de tu barrio cerró?", "Which old shop in your neighbourhood has closed?"),
        t("¿Prefieres comprar en una tienda pequeña o en un supermercado?", "Do you prefer to shop in a small shop or a supermarket?"),
        t("¿Qué tienda nueva le falta a tu calle?", "Which new shop does your street need?"),
      ],
      starters: [t("Cada semana voy a…", "Every week I go to…"), t("Cerca de mi casa…", "Near my home…"), t("Le falta…", "It needs…")],
    },
    {
      icon: "💇", title: t("La peluquería", "The hairdresser's"),
      questions: [
        t("¿Qué le cuentas al peluquero mientras te corta el pelo?", "What do you tell the hairdresser while they cut your hair?"),
        t("¿Quién te cortaba el pelo cuando eras niño?", "Who used to cut your hair when you were a child?"),
        t("¿Qué peinado tenías de adolescente?", "What hairstyle did you have as a teenager?"),
        t("¿Cuál fue el peor corte de pelo de tu vida?", "What was the worst haircut of your life?"),
        t("¿Qué cambio de look te gustaría probar algún día?", "Which new look would you like to try one day?"),
      ],
      starters: [t("Voy cada…", "I go every…"), t("De adolescente tenía…", "As a teenager I had…"), t("Me gustaría probar…", "I'd like to try…")],
    },
  ],
};
