// Cambiar de vida · A1: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Da vuelta una carta y habla de muchos temas: mudarte, ir de compras, el transporte, cocinar, las fiestas y el clima. Respondes y das un ejemplo.", "Turn over a card and talk about many topics: moving house, shopping, transport, cooking, parties and the weather. You answer and give an example."),
  categorias: [
    {
      icon: "🧳", title: t("Mudarse", "Moving house"),
      questions: [
        t("¿Qué es lo más difícil de una mudanza?", "What is the hardest part of moving house?"),
        t("¿Qué llevas siempre contigo a una casa nueva?", "What do you always take with you to a new home?"),
        t("¿Qué objeto viejo no tiras en una mudanza?", "Which old object do you never throw away when you move?"),
        t("¿Qué ciudad elegirías para vivir un año entero?", "Which city would you choose to live in for a whole year?"),
        t("¿Qué ventana de una casa antigua recuerdas?", "Which window of an old home do you remember?"),
      ],
      starters: [t("Lo más difícil es…", "The hardest part is…"), t("Siempre llevo…", "I always take…"), t("Elegiría…", "I would choose…")],
    },
    {
      icon: "🛒", title: t("Ir de compras", "Shopping"),
      questions: [
        t("¿Qué producto barato te parece un pequeño lujo?", "Which cheap product feels like a small luxury to you?"),
        t("¿Qué cosa pequeña compraste con mucha ilusión?", "Which small thing did you buy with great excitement?"),
        t("¿Qué tienda pequeña de tu zona no quieres que cierre?", "Which small shop in your area do you not want to close?"),
        t("¿Qué cosa compras solo en rebajas?", "What do you only buy in the sales?"),
        t("¿Qué olor de una panadería o un mercado te encanta?", "Which smell from a bakery or a market do you love?"),
      ],
      starters: [t("Un pequeño lujo es…", "A small luxury is…"), t("Compré con ilusión…", "I was excited to buy…"), t("Solo en rebajas compro…", "I only buy … in the sales")],
    },
    {
      icon: "🚌", title: t("El transporte", "Transport"),
      questions: [
        t("¿Qué ves por la ventana del autobús o del tren?", "What do you see from the bus or train window?"),
        t("¿Qué viaje en coche con amigos recuerdas bien?", "Which car trip with friends do you remember well?"),
        t("¿Qué transporte prefieres para un viaje de mil kilómetros?", "Which transport do you prefer for a thousand-kilometre trip?"),
        t("¿Te gusta conducir? ¿Adónde vas en coche?", "Do you like driving? Where do you go by car?"),
        t("¿Qué medio de transporte te da miedo?", "Which means of transport scares you?"),
      ],
      starters: [t("Por la ventana veo…", "From the window I see…"), t("Prefiero ir en…", "I prefer to go by…"), t("Me da miedo…", "I am scared of…")],
    },
    {
      icon: "🍳", title: t("Cocinar", "Cooking"),
      questions: [
        t("¿Qué sabes cocinar con solo tres ingredientes?", "What can you cook with only three ingredients?"),
        t("¿Qué cocinas para cuidar a alguien que está en cama?", "What do you cook to look after someone who is in bed?"),
        t("¿Qué comida quemaste alguna vez?", "Which food have you ever burnt?"),
        t("¿Qué condimento echas en casi todos tus platos?", "Which seasoning do you put in almost all your dishes?"),
        t("¿Qué cocina tu familia en una fecha especial?", "What does your family cook on a special date?"),
      ],
      starters: [t("Con tres ingredientes hago…", "With three ingredients I make…"), t("Una vez quemé…", "Once I burnt…"), t("En mi familia cocinamos…", "In my family we cook…")],
    },
    {
      icon: "🎉", title: t("Las fiestas", "Parties"),
      questions: [
        t("¿Prefieres fiestas grandes o cenas con pocos amigos?", "Do you prefer big parties or dinners with a few friends?"),
        t("¿Qué baile te da vergüenza bailar en público?", "Which dance are you embarrassed to dance in public?"),
        t("¿Qué disfraz llevaste a una fiesta?", "Which costume did you wear to a party?"),
        t("¿Quién es la persona más divertida en tus fiestas?", "Who is the funniest person at your parties?"),
        t("¿A qué hora te vas normalmente de una fiesta?", "What time do you usually leave a party?"),
      ],
      starters: [t("Prefiero…", "I prefer…"), t("Me da vergüenza bailar…", "I am embarrassed to dance…"), t("Normalmente me voy…", "I usually leave…")],
    },
    {
      icon: "🌧️", title: t("El clima", "The weather"),
      questions: [
        t("¿En qué clima te gustaría vivir siempre?", "In which climate would you like to live forever?"),
        t("¿Dónde te refugias cuando el sol quema mucho?", "Where do you take shelter when the sun is very strong?"),
        t("¿Qué ruido de la lluvia o del viento te gusta?", "Which sound of the rain or the wind do you like?"),
        t("¿Cómo te cambia el humor un cielo gris?", "How does a grey sky change your mood?"),
        t("¿Qué haces primero cuando llega el frío del invierno?", "What do you do first when the winter cold arrives?"),
      ],
      starters: [t("Me gustaría vivir…", "I would like to live…"), t("Con el cielo gris…", "With a grey sky…"), t("En invierno…", "In winter…")],
    },
  ],
};
