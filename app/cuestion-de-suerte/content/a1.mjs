// Cuestión de suerte · A1: general life topics with short open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida diaria: sorteos y premios, el camino al trabajo, la maleta, el teléfono, las paredes de tu casa y los postres.", "Six everyday topics: raffles and prizes, the way to work, packing, the phone, the walls of your home and desserts."),
  categorias: [
    {
      icon: "🎟️", title: t("Sorteos y premios", "Raffles and prizes"),
      questions: [
        t("¿Qué cosa ganaste sin esperarla?", "What did you win without expecting it?"),
        t("¿Compras lotería en Navidad o en otra fecha?", "Do you buy lottery tickets at Christmas or on another date?"),
        t("¿Qué harías con un premio de cien euros?", "What would you do with a prize of a hundred euros?"),
        t("¿Qué concurso del colegio ganaste de pequeño?", "Which school contest did you win when you were little?"),
        t("¿Con quién compras un boleto a medias?", "Who do you buy a ticket with, half each?"),
      ],
      starters: [t("Una vez gané…", "Once I won…"), t("Lo compro con…", "I buy it with…"), t("Lo comparto con…", "I share it with…")],
    },
    {
      icon: "🚌", title: t("Ir al trabajo", "Going to work"),
      questions: [
        t("¿Qué ves por la ventanilla camino al trabajo?", "What do you see through the window on the way to work?"),
        t("¿Qué escuchas en los auriculares por la mañana?", "What do you listen to on your headphones in the morning?"),
        t("¿Cuántos minutos tardas de la puerta a tu silla?", "How many minutes does it take from your door to your chair?"),
        t("¿Qué compras en el camino antes de empezar?", "What do you buy on the way before you start?"),
        t("¿A quién saludas siempre al llegar?", "Who do you always greet when you arrive?"),
      ],
      starters: [t("Por la ventanilla veo…", "Through the window I see…"), t("Tardo…", "It takes me…"), t("Siempre saludo a…", "I always greet…")],
    },
    {
      icon: "🧳", title: t("Hacer la maleta", "Packing"),
      questions: [
        t("¿Metes la ropa doblada o enrollada en la maleta?", "Do you put your clothes in the suitcase folded or rolled?"),
        t("¿Qué cosa compras porque la olvidaste en casa?", "What do you buy because you left it at home?"),
        t("¿Cuántos pares de zapatos metes para una semana fuera?", "How many pairs of shoes do you pack for a week away?"),
        t("¿Qué cosa rara llevaste una vez en la maleta?", "What strange thing did you once carry in your suitcase?"),
        t("¿Quién te ayuda a cerrar la maleta llena?", "Who helps you close your full suitcase?"),
      ],
      starters: [t("Hago la maleta…", "I pack…"), t("Una vez llevé…", "Once I took…"), t("Siempre llevo…", "I always take…")],
    },
    {
      icon: "☎️", title: t("El teléfono", "The phone"),
      questions: [
        t("¿Prefieres llamar o mandar un mensaje de texto?", "Do you prefer calling or sending a text message?"),
        t("¿Qué llamada larga haces cada semana?", "Which long call do you make every week?"),
        t("¿Qué cumpleaños recuerdas sin mirar el móvil?", "Which birthdays do you remember without looking at your phone?"),
        t("¿Contestas cuando llama un número desconocido?", "Do you answer when an unknown number calls?"),
        t("¿Cuánto dura tu llamada más larga?", "How long is your longest phone call?"),
      ],
      starters: [t("Prefiero…", "I prefer…"), t("Llamo a…", "I call…"), t("Cada semana llamo…", "Every week I call…")],
    },
    {
      icon: "🖼️", title: t("Las paredes de tu casa", "The walls of your home"),
      questions: [
        t("¿Qué cuadro o póster tienes en tu salón?", "Which picture or poster do you have in your living room?"),
        t("¿Qué color tienen las paredes de tu cocina?", "What colour are your kitchen walls?"),
        t("¿Qué foto de familia cuelga en una pared?", "Which family photo hangs on a wall?"),
        t("¿Qué imanes o notas pegas en la nevera?", "Which magnets or notes do you stick on the fridge?"),
        t("¿Dónde pones un reloj en una casa nueva?", "Where do you put a clock in a new home?"),
      ],
      starters: [t("En el salón tengo…", "In the living room I have…"), t("La pintaría de…", "I would paint it…"), t("En la nevera hay…", "On the fridge there is…")],
    },
    {
      icon: "🍰", title: t("Los postres", "Desserts"),
      questions: [
        t("¿Qué postre elegirías para tu cumpleaños?", "Which dessert would you choose for your birthday?"),
        t("¿Qué postre sabe hacer alguien de tu familia?", "Which dessert can someone in your family make?"),
        t("¿Comes fruta o dulce después de comer?", "Do you eat fruit or something sweet after a meal?"),
        t("¿Qué helado eliges en verano?", "Which ice cream do you choose in summer?"),
        t("¿Qué postre de tu país recomiendas a un turista?", "Which dessert from your country do you recommend to a tourist?"),
      ],
      starters: [t("Para mi cumpleaños…", "For my birthday…"), t("Mi tía hace…", "My aunt makes…"), t("Te recomiendo…", "I recommend…")],
    },
  ],
};
