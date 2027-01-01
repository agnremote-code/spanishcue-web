// Página en blanco · A1: everyday life topics with simple open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida diaria: las listas, las piscinas, el ascensor, las montañas, los bolsos y la lotería. Arranca una hoja del calendario y cuenta.", "Six everyday topics: lists, swimming pools, lifts, mountains, bags and the lottery. Tear a page off the calendar and tell us."),
  categorias: [
    {
      icon: "📝", title: t("Las listas", "Lists"),
      questions: [
        t("¿Tu familia comparte una lista en la nevera?", "Does your family share a list on the fridge?"),
        t("¿Qué cosas hay en tu lista para este año?", "What is on your list for this year?"),
        t("¿Haces una lista de libros o películas pendientes?", "Do you keep a list of books or films you want to see?"),
        t("¿Qué cosa olvidas comprar aunque está en la lista?", "What do you forget to buy even when it is on the list?"),
        t("¿Usas listas en tu trabajo o en tus estudios?", "Do you use lists at work or in your studies?"),
      ],
      starters: [t("En mi lista de este año hay…", "On my list for this year there is…"), t("Siempre está en mi lista…", "Always on my list is…"), t("Cuando tacho algo, me siento…", "When I cross something off, I feel…")],
    },
    {
      icon: "🏊", title: t("Las piscinas", "Swimming pools"),
      questions: [
        t("¿Vas a nadar en invierno también?", "Do you go swimming in winter too?"),
        t("¿A qué edad aprendiste a nadar?", "At what age did you learn to swim?"),
        t("¿Prefieres nadar en una piscina o en el mar?", "Do you prefer swimming in a pool or in the sea?"),
        t("¿Qué llevas en la bolsa cuando vas a la piscina?", "What do you take in your bag when you go to the pool?"),
        t("¿Qué recuerdas de los veranos en la piscina de niño?", "What do you remember about summers at the pool as a child?"),
      ],
      starters: [t("Empecé a nadar a los…", "I started swimming at…"), t("Prefiero nadar en…", "I prefer swimming in…"), t("De niño, en la piscina…", "As a child, at the pool…")],
    },
    {
      icon: "🛗", title: t("El ascensor", "Lifts"),
      questions: [
        t("¿En qué piso vives, y usas el ascensor?", "Which floor do you live on, and do you use the lift?"),
        t("¿De qué hablas con un vecino en el ascensor?", "What do you talk about with a neighbour in the lift?"),
        t("¿Subes por la escalera para hacer ejercicio?", "Do you take the stairs to get some exercise?"),
        t("¿Te quedaste alguna vez encerrado en un ascensor?", "Have you ever been stuck in a lift?"),
        t("¿Qué haces en el ascensor cuando entra un desconocido?", "What do you do in the lift when a stranger gets in?"),
      ],
      starters: [t("En el ascensor, hablo de…", "In the lift, I talk about…"), t("Subo por la escalera cuando…", "I take the stairs when…"), t("Con un desconocido, yo…", "With a stranger, I…")],
    },
    {
      icon: "🏔️", title: t("Las montañas", "Mountains"),
      questions: [
        t("¿Te da miedo bajar una montaña con niebla?", "Are you afraid of coming down a mountain in fog?"),
        t("¿Duermes bien en un refugio o en una tienda de campaña?", "Do you sleep well in a mountain hut or a tent?"),
        t("¿Qué comes en un día de excursión por la montaña?", "What do you eat on a day hiking in the mountains?"),
        t("¿Llevas bastón cuando caminas por la montaña?", "Do you use a walking stick when you hike in the mountains?"),
        t("¿Con quién te gustaría pasar un fin de semana en la montaña?", "Who would you like to spend a weekend in the mountains with?"),
      ],
      starters: [t("Cerca de mi ciudad hay…", "Near my city there are…"), t("En la montaña duermo…", "In the mountains I sleep…"), t("En la montaña como…", "In the mountains I eat…")],
    },
    {
      icon: "👜", title: t("Los bolsos", "Bags"),
      questions: [
        t("¿Qué objeto pequeño no sacas nunca de tu mochila?", "What small object do you never take out of your backpack?"),
        t("¿Qué cosa nunca encuentras dentro de tu bolso?", "What can you never find inside your bag?"),
        t("¿Cuántos bolsos y mochilas tienes en casa?", "How many bags and backpacks do you have at home?"),
        t("¿Sales de casa a veces sin nada en las manos?", "Do you sometimes leave home with nothing in your hands?"),
        t("¿Qué bolso o mochila usas desde hace muchos años?", "Which bag or backpack have you been using for many years?"),
      ],
      starters: [t("En mi bolso siempre llevo…", "In my bag I always carry…"), t("Nunca encuentro…", "I can never find…"), t("Uso la misma mochila desde…", "I have used the same backpack since…")],
    },
    {
      icon: "🎟️", title: t("La lotería", "The lottery"),
      questions: [
        t("¿Compras lotería en alguna fecha especial?", "Do you buy lottery tickets on any special date?"),
        t("¿Qué haces primero si ganas mucho dinero mañana?", "What do you do first if you win a lot of money tomorrow?"),
        t("¿Conoces a alguien que ganó un premio de lotería?", "Do you know anyone who won a lottery prize?"),
        t("¿Juegas a la lotería con tus amigos o con tu familia?", "Do you play the lottery with friends or family?"),
        t("¿Qué regalo te compras con un premio pequeño?", "What present do you buy yourself with a small prize?"),
      ],
      starters: [t("Si gano, primero…", "If I win, first…"), t("Mi número de la suerte es…", "My lucky number is…"), t("Conozco a alguien que…", "I know someone who…")],
    },
  ],
};
