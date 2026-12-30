// Como pez en el agua · B1: experiences, opinions and stories, open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar y opinar: encajar en un grupo nuevo, la timidez, los consejos que nadie pidió, las vacaciones en familia, comer solo y las costumbres que copiamos de otros.", "Six topics to tell and give opinions on: fitting into a new group, shyness, advice nobody asked for, family holidays, eating alone and the habits we copy from others."),
  categorias: [
    {
      icon: "🐠", title: t("Encajar en un grupo nuevo", "Fitting into a new group"),
      questions: [
        t("¿Cuánto tiempo tardaste en sentirte como pez en el agua en tu último trabajo o grupo?", "How long did it take you to feel at home in your last job or group?"),
        t("¿Qué haces los primeros días para que la gente nueva te conozca?", "What do you do in the first days so new people get to know you?"),
        t("¿Qué broma interna de un grupo tardaste semanas en entender?", "Which group in-joke took you weeks to understand?"),
        t("¿Qué persona te abrió la puerta de un grupo donde no conocías a nadie?", "Which person opened the door for you into a group where you knew nobody?"),
        t("¿Qué parte de ti escondes un poco al principio para encajar?", "What part of yourself do you hide a little at first to fit in?"),
      ],
      starters: [t("Tardé bastante en encajar porque…", "It took me quite a while to fit in because…"), t("Los primeros días suelo…", "In the first days I usually…"), t("Al principio escondo…", "At first I hide…")],
    },
    {
      icon: "🙈", title: t("La timidez", "Shyness"),
      questions: [
        t("¿En qué situaciones sale tu lado más tímido aunque normalmente hables mucho?", "In what situations does your shyest side come out even though you usually talk a lot?"),
        t("¿Qué oportunidad dejaste pasar por vergüenza a dar el primer paso?", "What opportunity did you let slip because you were too embarrassed to take the first step?"),
        t("¿Cómo era de tímido de niño alguien que hoy es muy extrovertido en tu vida?", "How shy was someone in your life as a child who is very outgoing today?"),
        t("¿Qué truco usas para hablar con alguien que te impone?", "What trick do you use to talk to someone who intimidates you?"),
        t("¿Por qué crees que a veces confundimos timidez con antipatía?", "Why do you think we sometimes mistake shyness for unfriendliness?"),
      ],
      starters: [t("Me vuelvo tímido cuando…", "I become shy when…"), t("Dejé pasar… por vergüenza", "I let … slip out of embarrassment"), t("Mi truco es…", "My trick is…")],
    },
    {
      icon: "🗣️", title: t("Los consejos que nadie pidió", "Advice nobody asked for"),
      questions: [
        t("¿Qué consejo no pedido escuchas cada vez que ves a cierto familiar?", "What unrequested advice do you hear every time you see a certain relative?"),
        t("¿Qué consejo que no pediste terminó siendo muy útil para ti?", "What advice that you didn't ask for ended up being very useful to you?"),
        t("¿Cómo respondes con educación cuando alguien opina de tu vida sin que preguntes?", "How do you respond politely when someone comments on your life without you asking?"),
        t("¿Sobre qué tema das tú consejos aunque nadie te los pida?", "On what topic do you give advice even when nobody asks for it?"),
        t("¿Qué diferencia hay entre ayudar con un consejo y meterse en la vida de otro?", "What is the difference between helping with advice and meddling in someone else's life?"),
      ],
      starters: [t("Siempre me dicen que…", "They always tell me that…"), t("Al final me sirvió porque…", "In the end it helped me because…"), t("Yo doy consejos sobre…", "I give advice on…")],
    },
    {
      icon: "🚐", title: t("Las vacaciones en familia", "Family holidays"),
      questions: [
        t("¿Qué viaje en familia de tu infancia se cuenta todavía en las comidas?", "Which family trip from your childhood is still told about at meals?"),
        t("¿Quién organizaba las vacaciones en tu casa y cómo lo hacía?", "Who organised the holidays in your house and how did they do it?"),
        t("¿Qué discusión típica había en el coche camino a la playa o al pueblo?", "What typical argument happened in the car on the way to the beach or the village?"),
        t("¿Cómo cambian las vacaciones familiares cuando los hijos ya son adultos?", "How do family holidays change when the children are already adults?"),
        t("¿Qué tradición de verano de tu familia te gustaría mantener siempre?", "Which summer tradition in your family would you like to keep forever?"),
      ],
      starters: [t("En mi familia todavía se cuenta…", "In my family people still tell about…"), t("En el coche siempre…", "In the car we always…"), t("Me gustaría mantener…", "I would like to keep…")],
    },
    {
      icon: "🍽️", title: t("Comer solo", "Eating alone"),
      questions: [
        t("¿Cómo te sientes cuando comes solo en un restaurante lleno de gente?", "How do you feel when you eat alone in a restaurant full of people?"),
        t("¿Qué haces mientras comes solo: móvil, libro o mirar a la gente?", "What do you do while eating alone: phone, book or people-watching?"),
        t("¿Qué ventajas tiene comer sin compañía de vez en cuando?", "What are the advantages of eating without company now and then?"),
        t("¿En qué países o ciudades está mejor visto comer solo?", "In which countries or cities is eating alone more accepted?"),
        t("¿Qué plato te preparas solo para ti cuando nadie te ve?", "What dish do you make just for yourself when nobody is watching?"),
      ],
      starters: [t("Cuando como solo…", "When I eat alone…"), t("Lo bueno de comer solo es…", "The good thing about eating alone is…"), t("Solo para mí preparo…", "Just for myself I make…")],
    },
    {
      icon: "🪞", title: t("Las costumbres que copiamos", "The habits we copy"),
      questions: [
        t("¿Qué palabra o expresión copiaste de un amigo sin darte cuenta?", "What word or expression did you pick up from a friend without noticing?"),
        t("¿Qué gesto de tu padre o de tu madre repites ahora tú?", "Which gesture of your father or mother do you now repeat yourself?"),
        t("¿Qué costumbre de otro país adoptaste después de un viaje?", "What custom from another country did you adopt after a trip?"),
        t("¿Qué hábito te contagió tu pareja o tu compañero de piso?", "What habit did your partner or flatmate pass on to you?"),
        t("¿Por qué crees que acabamos pareciéndonos a la gente con la que vivimos?", "Why do you think we end up resembling the people we live with?"),
      ],
      starters: [t("Sin darme cuenta copié…", "Without realising I copied…"), t("Ahora repito el gesto de…", "Now I repeat the gesture of…"), t("Después de un viaje empecé a…", "After a trip I started to…")],
    },
  ],
};
