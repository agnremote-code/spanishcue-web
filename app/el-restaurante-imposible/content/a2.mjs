// El restaurante imposible · A2: the restaurant of memories. Every course
// brings back a moment you lived with food. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("En el restaurante imposible de hoy, el chef cocina recuerdos. Cada plato te devuelve a un momento de tu vida: una cocina, una fiesta, un viaje, un desastre. Elige un plato y cuéntalo.", "In today's impossible restaurant, the chef cooks memories. Each dish takes you back to a moment in your life: a kitchen, a party, a trip, a disaster. Choose a dish and tell the story."),
  categorias: [
    {
      icon: "🍳", title: t("La primera vez en la cocina", "The first time in the kitchen"),
      questions: [
        t("¿Qué fue lo primero que cocinaste sin ayuda y cómo salió?", "What was the first thing you cooked without help, and how did it turn out?"),
        t("¿Quién te enseñó a cocinar algo y qué te dijo mientras cocinaban?", "Who taught you to cook something, and what did they tell you while you cooked?"),
        t("¿Qué plato quemaste o arruinaste delante de otras personas?", "What dish did you burn or ruin in front of other people?"),
        t("¿Qué receta copiaste de internet que salió completamente distinta?", "What recipe did you copy from the internet that turned out completely different?"),
        t("¿Qué olor de la cocina de tus abuelos todavía tienes en la memoria?", "What smell from your grandparents' kitchen do you still remember?"),
      ],
      starters: [t("La primera vez que cociné…", "The first time I cooked…"), t("Me lo enseñó… y me dijo…", "… taught me and told me…"), t("Salió fatal porque…", "It went terribly because…")],
    },
    {
      icon: "🎒", title: t("El comedor del colegio", "The school canteen"),
      questions: [
        t("¿Qué comida del colegio odiabas y qué hacías para no comerla?", "What school food did you hate, and what did you do to avoid eating it?"),
        t("¿Qué llevabas en la mochila para el recreo?", "What did you take in your backpack for break time?"),
        t("¿Con quién cambiabas la merienda y qué le dabas?", "Who did you swap snacks with, and what did you give them?"),
        t("¿Qué golosina compraban tú y tus amigos a la salida de clase?", "What sweets did you and your friends buy after school?"),
        t("¿Qué comida de tu infancia ya no se vende o no encuentras?", "What food from your childhood is no longer sold or you can't find?"),
      ],
      starters: [t("En el colegio nos daban…", "At school they gave us…"), t("Siempre llevaba…", "I always took…"), t("Ya no encuentro…", "I can't find … anymore.")],
    },
    {
      icon: "🧳", title: t("Comidas de viaje", "Travel food"),
      questions: [
        t("¿Qué plato probaste en un viaje y ahora intentas cocinar en casa?", "What dish did you try on a trip that you now try to cook at home?"),
        t("¿Qué cosa misteriosa te sirvieron en un mercado o una casa extranjera?", "What mysterious thing were you served at a market or in a foreign home?"),
        t("¿Qué comida te trajiste de otro país en la maleta?", "What food did you bring back from another country in your suitcase?"),
        t("¿Qué restaurante de un viaje recuerdas por el camarero o por la vista?", "What restaurant from a trip do you remember because of the waiter or the view?"),
        t("¿Qué comida de tu casa echaste de menos cuando estuviste lejos?", "What food from home did you miss when you were far away?"),
      ],
      starters: [t("En ese viaje probé…", "On that trip I tried…"), t("No sabía qué era, pero…", "I didn't know what it was, but…"), t("Lo que más eché de menos fue…", "What I missed most was…")],
    },
    {
      icon: "🎉", title: t("Banquetes y celebraciones", "Feasts and celebrations"),
      questions: [
        t("¿Cuál fue la comida más larga de tu vida y por qué duró tanto?", "What was the longest meal of your life, and why did it last so long?"),
        t("¿Qué boda, bautizo o fiesta recuerdas por la comida?", "What wedding, christening or party do you remember for the food?"),
        t("¿Qué cocinaron en tu casa para la última Navidad, Año Nuevo o fiesta importante?", "What did your family cook for the last Christmas, New Year or big celebration?"),
        t("¿Qué pasó en una cena familiar que nadie olvida?", "What happened at a family dinner that nobody forgets?"),
        t("¿Qué tarta o pastel de cumpleaños fue el mejor que te regalaron?", "What was the best birthday cake anyone ever gave you?"),
      ],
      starters: [t("Duró horas porque…", "It lasted hours because…"), t("Todavía nos reímos de…", "We still laugh about…"), t("Ese año cocinamos…", "That year we cooked…")],
    },
    {
      icon: "🧾", title: t("Trabajos con comida", "Jobs with food"),
      questions: [
        t("¿Qué turno de camarero, cocinero o cajero recuerdas como el más loco?", "What shift as a waiter, cook or cashier do you remember as the craziest?"),
        t("¿Qué cliente difícil o camarero simpático recuerdas?", "What difficult customer or friendly waiter do you remember?"),
        t("¿Qué te pasó en un restaurante que te hizo reír o enfadar?", "What happened to you in a restaurant that made you laugh or get angry?"),
        t("¿Qué plato devolviste a la cocina, o qué te dio vergüenza devolver?", "What dish did you send back to the kitchen, or what were you too embarrassed to send back?"),
        t("¿Qué comida preparaste para vender, regalar o ganar algo de dinero?", "What food did you make to sell, give away or earn some money?"),
      ],
      starters: [t("Trabajé en… durante…", "I worked at … for…"), t("Una vez un cliente…", "Once a customer…"), t("Me dio vergüenza…", "I was embarrassed to…")],
    },
    {
      icon: "🌙", title: t("La última cena de la noche", "The last dinner of the night"),
      questions: [
        t("¿Qué comida te hizo sentir en casa en un momento difícil?", "What food made you feel at home during a difficult time?"),
        t("¿Con quién compartiste una comida que cambió la relación entre ustedes?", "Who did you share a meal with that changed your relationship?"),
        t("¿Qué comida dejaste de comer y qué comida empezaste a comer?", "What food did you stop eating, and what food did you start eating?"),
        t("¿Qué comida rica descubriste este año?", "What delicious food did you discover this year?"),
        t("¿Qué cena especial preparaste para alguien y qué pasó después?", "What special dinner did you make for someone, and what happened next?"),
      ],
      starters: [t("Fue como estar en casa porque…", "It felt like home because…"), t("Antes comía… y ahora…", "I used to eat … and now…"), t("Este año probé…", "This year I tried…")],
    },
  ],
};
