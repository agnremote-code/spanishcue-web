// Como pez en el agua · A2: experiences and routines, past and present, open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida: sentirse fuera de lugar, dormir fuera de casa, hacer la maleta, pedir comida a domicilio, los videojuegos y las llamadas de teléfono.", "Six life topics: feeling out of place, sleeping away from home, packing a suitcase, ordering food delivery, video games and phone calls."),
  categorias: [
    {
      icon: "🐡", title: t("Fuera de lugar", "Out of place"),
      questions: [
        t("¿En qué fiesta te sentiste como un pez fuera del agua?", "At what party did you feel like a fish out of water?"),
        t("¿Qué haces con las manos cuando no conoces a nadie en una reunión?", "What do you do with your hands when you don't know anyone at a gathering?"),
        t("¿Qué ropa llevaste una vez que no tenía nada que ver con el lugar?", "What clothes did you once wear that had nothing to do with the place?"),
        t("¿Con qué grupo de gente nunca sabes de qué hablar?", "With what group of people do you never know what to talk about?"),
        t("¿Qué gesto amable de un desconocido te hizo sentir bienvenido?", "What kind gesture from a stranger made you feel welcome?"),
      ],
      starters: [t("Una vez estuve fuera de lugar en…", "Once I was out of place at…"), t("En una reunión sin conocidos yo…", "At a gathering with no one I know, I…"), t("Me ayudó a sentirme parte…", "The one who helped me feel part of it was…")],
    },
    {
      icon: "🛏️", title: t("Dormir fuera de casa", "Sleeping away from home"),
      questions: [
        t("¿Cómo duermes la primera noche en una cama que no es la tuya?", "How do you sleep the first night in a bed that isn't yours?"),
        t("¿En casa de qué amigo te quedaste a dormir de niño?", "At which friend's house did you sleep over as a child?"),
        t("¿Qué llevas siempre para dormir bien en un hotel?", "What do you always take to sleep well in a hotel?"),
        t("¿Cuál fue el lugar más raro donde pasaste una noche?", "What was the strangest place where you spent a night?"),
        t("¿Qué echas de menos de tu casa cuando duermes fuera varios días?", "What do you miss about home when you sleep away for several days?"),
      ],
      starters: [t("La primera noche fuera yo…", "The first night away I…"), t("De niño me quedaba en casa de…", "As a child I stayed over at…"), t("Lo más raro fue dormir en…", "The strangest thing was sleeping in…")],
    },
    {
      icon: "🧳", title: t("La maleta", "The suitcase"),
      questions: [
        t("¿Haces la maleta una semana antes o la noche anterior?", "Do you pack a week before or the night before?"),
        t("¿Qué cosa metiste en la maleta y nunca usaste en el viaje?", "What did you put in your suitcase and never use on the trip?"),
        t("¿Qué olvidaste en un viaje y tuviste que comprar allí?", "What did you forget on a trip and have to buy there?"),
        t("¿Quién de tu familia lleva siempre demasiado equipaje?", "Who in your family always takes too much luggage?"),
        t("¿Qué recuerdo traes siempre de vuelta en la maleta?", "What souvenir do you always bring back in your suitcase?"),
      ],
      starters: [t("Hago la maleta…", "I pack…"), t("Una vez olvidé…", "Once I forgot…"), t("Siempre traigo de vuelta…", "I always bring back…")],
    },
    {
      icon: "🛵", title: t("Comida a domicilio", "Food delivery"),
      questions: [
        t("¿Qué restaurante del barrio te trae la cena cuando estás cansado?", "Which local restaurant brings you dinner when you're tired?"),
        t("¿Qué plato pides cuando no tienes ganas de cocinar nada?", "What dish do you order when you don't feel like cooking at all?"),
        t("¿Cuánto tiempo esperas antes de llamar si el pedido no llega?", "How long do you wait before calling if the order doesn't arrive?"),
        t("¿Qué pedido llegó una vez completamente equivocado?", "What order once arrived completely wrong?"),
        t("¿Cuánta propina dejas al repartidor un día de lluvia?", "How much do you tip the delivery person on a rainy day?"),
      ],
      starters: [t("Pido comida los…", "I order food on…"), t("Cuando no quiero cocinar pido…", "When I don't want to cook I order…"), t("Una vez me llegó…", "Once I got…")],
    },
    {
      icon: "🎮", title: t("Los videojuegos", "Video games"),
      questions: [
        t("¿Qué videojuego te quitó horas de sueño alguna vez?", "What video game once cost you hours of sleep?"),
        t("¿Con quién jugabas a la consola los fines de semana?", "Who did you play on the console with at weekends?"),
        t("¿Qué juego del móvil abres cuando esperas en una cola?", "What phone game do you open when you're waiting in a queue?"),
        t("¿Qué personaje de videojuego te parece un buen amigo?", "Which video game character seems like a good friend to you?"),
        t("¿Qué opina tu familia de los videojuegos?", "What does your family think about video games?"),
      ],
      starters: [t("De adolescente jugaba a…", "As a teenager I played…"), t("En una cola abro…", "In a queue I open…"), t("En mi familia piensan que…", "In my family they think that…")],
    },
    {
      icon: "☎️", title: t("Las llamadas", "Phone calls"),
      questions: [
        t("¿A quién llamas por teléfono en vez de escribirle?", "Who do you phone instead of texting?"),
        t("¿Cuánto duró la llamada más larga de tu vida?", "How long did the longest call of your life last?"),
        t("¿Qué haces cuando suena el teléfono con un número desconocido?", "What do you do when the phone rings with an unknown number?"),
        t("¿Qué llamada importante esperaste con nervios?", "What important call did you wait for nervously?"),
        t("¿Cómo eran las llamadas a tu familia cuando vivías lejos?", "What were calls to your family like when you lived far away?"),
      ],
      starters: [t("Prefiero llamar a…", "I prefer to call…"), t("Con un número desconocido yo…", "With an unknown number I…"), t("Esperé con nervios la llamada de…", "I nervously waited for the call from…")],
    },
  ],
};
