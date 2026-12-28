// Un año más · B1: opinions and experiences, giving reasons. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar: cumplir años, el reciclaje, los turnos de noche, las compras por impulso, las manías y pedir favores.", "Six topics to give opinions and tell stories: getting older, recycling, night shifts, impulse buys, quirks and asking for favours."),
  categorias: [
    {
      icon: "🎂", title: t("Cumplir años", "Turning a year older"),
      questions: [
        t("¿Qué edad te pareció enorme de niño y ahora te parece joven?", "What age seemed huge when you were a child and now seems young?"),
        t("¿Qué parte de cumplir años te da un poco de miedo?", "What part of having a birthday scares you a little?"),
        t("¿Qué cosa haces mejor ahora que hace diez años?", "What do you do better now than ten years ago?"),
        t("¿Cómo te gustaría celebrar un cumpleaños redondo, como los cuarenta o los sesenta?", "How would you like to celebrate a milestone birthday, like forty or sixty?"),
        t("¿Qué consejo le darías a la persona que eras el día de tu último cumpleaños?", "What advice would you give the person you were on your last birthday?"),
      ],
      starters: [t("De niño pensaba que… era muy mayor", "As a child I thought … was very old"), t("Ahora hago mejor…", "Now I'm better at…"), t("Para un cumpleaños redondo…", "For a milestone birthday…")],
    },
    {
      icon: "♻️", title: t("El reciclaje", "Recycling"),
      questions: [
        t("¿Cuántos cubos de basura distintos tienes en tu cocina?", "How many different bins do you have in your kitchen?"),
        t("¿Crees que reciclar en casa cambia algo de verdad o es solo un gesto?", "Do you think recycling at home really changes anything or is it just a gesture?"),
        t("¿Qué cosa que antes tirabas ahora reutilizas?", "What thing that you used to throw away do you now reuse?"),
        t("¿Qué harías con una persona que nunca separa la basura en tu edificio?", "What would you do about someone in your building who never sorts their rubbish?"),
        t("¿Quién debería pagar más por los envases: las empresas o los consumidores?", "Who should pay more for packaging: companies or consumers?"),
      ],
      starters: [t("En mi cocina hay…", "In my kitchen there are…"), t("Creo que reciclar…", "I think recycling…"), t("Las que deberían pagar son…", "The ones who should pay are…")],
    },
    {
      icon: "🌙", title: t("Los turnos de noche", "Night shifts"),
      questions: [
        t("¿Qué trabajos de noche te parecen más duros y cuáles más interesantes?", "Which night jobs seem hardest to you and which seem most interesting?"),
        t("¿Cómo te sentiste al día siguiente de pasar una noche entera trabajando o estudiando?", "How did you feel the day after spending a whole night working or studying?"),
        t("¿Qué cambia en una ciudad entre las dos y las cinco de la mañana?", "What changes in a city between two and five in the morning?"),
        t("¿Aceptarías un turno de noche si te pagaran el doble?", "Would you accept a night shift if they paid you double?"),
        t("¿Cómo afecta trabajar de noche a la vida de pareja o de familia?", "How does working nights affect family life or a relationship?"),
      ],
      starters: [t("Me parece muy duro…", "I find it really hard…"), t("A esas horas la ciudad…", "At that time the city…"), t("Lo aceptaría si…", "I'd accept it if…")],
    },
    {
      icon: "🛍️", title: t("Las compras por impulso", "Impulse buys"),
      questions: [
        t("¿Qué objeto comprado a las tres de la mañana sigue en su caja?", "Which thing bought at three in the morning is still in its box?"),
        t("¿En qué momentos del día o del mes compras más por impulso?", "At what times of the day or month do you buy most on impulse?"),
        t("¿Qué compra impulsiva resultó ser una de las mejores de tu vida?", "Which impulse buy turned out to be one of the best of your life?"),
        t("¿Qué truco usas para no gastar cuando entras en una tienda?", "What trick do you use to avoid spending when you walk into a shop?"),
        t("¿Por qué crees que las tiendas ponen los dulces al lado de la caja?", "Why do you think shops put sweets next to the till?"),
      ],
      starters: [t("Sigue en su caja…", "Still in its box…"), t("Compro más cuando…", "I buy more when…"), t("Mi truco es…", "My trick is…")],
    },
    {
      icon: "🌀", title: t("Las manías", "Quirks"),
      questions: [
        t("¿Qué manía tuya les parece rara a las personas con las que vives?", "Which of your quirks seems strange to the people you live with?"),
        t("¿Qué costumbre rara de un compañero de piso o de trabajo aguantas en silencio?", "Which odd habit of a flatmate or colleague do you put up with in silence?"),
        t("¿Qué manía heredaste de tu padre o de tu madre sin darte cuenta?", "Which quirk did you inherit from your father or mother without realising?"),
        t("¿Cuándo una manía deja de ser graciosa y se convierte en un problema?", "When does a quirk stop being funny and become a problem?"),
        t("¿Qué manía nueva te salió en los últimos años?", "What new quirk have you picked up in recent years?"),
      ],
      starters: [t("Tengo la manía de…", "I have a habit of…"), t("Me pone nervioso cuando…", "It gets on my nerves when…"), t("Sin darme cuenta heredé…", "Without realising I inherited…")],
    },
    {
      icon: "🙏", title: t("Pedir favores", "Asking for favours"),
      questions: [
        t("¿A quién le pides un favor sin sentir vergüenza?", "Who can you ask a favour of without feeling embarrassed?"),
        t("¿Qué favor grande te hizo alguien y todavía no le devolviste?", "What big favour did someone do for you that you still haven't returned?"),
        t("¿Llevas la cuenta de los favores que haces o prefieres no pensar en eso?", "Do you keep track of the favours you do or prefer not to think about it?"),
        t("¿Qué favor nunca le harías a un amigo, aunque te lo pidiera llorando?", "What favour would you never do for a friend, even if they begged you in tears?"),
        t("¿Cómo se pide bien un favor sin que el otro se sienta obligado?", "How do you ask a favour properly without the other person feeling obliged?"),
      ],
      starters: [t("Le pido favores a…", "I ask favours of…"), t("Todavía le debo a…", "I still owe…"), t("Nunca haría…", "I would never…")],
    },
  ],
};
