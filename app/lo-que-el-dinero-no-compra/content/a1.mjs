// Lo que el dinero no compra · A1: general life topics, personal open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida: los buenos momentos gratis, los vecinos, los viajes, los juegos, el mar o la montaña y la noche. Gira la ruleta y cuenta.", "Six life topics: good free moments, neighbours, trips, games, the sea or the mountains and the night. Spin the wheel and tell."),
  categorias: [
    {
      icon: "🌞", title: t("Momentos gratis", "Free moments"),
      questions: [
        t("¿Cuál fue el mejor momento gratis de tu semana?", "What was the best free moment of your week?"),
        t("¿Qué haces un sábado cuando no quieres gastar nada?", "What do you do on a Saturday when you don't want to spend anything?"),
        t("¿Qué favor pequeño te hizo feliz hace poco?", "Which small favour made you happy recently?"),
        t("¿Qué parque o plaza visitas para descansar?", "Which park or square do you visit to rest?"),
        t("¿Qué cosa sencilla te recuerda a tu infancia?", "Which simple thing reminds you of your childhood?"),
      ],
      starters: [t("El mejor momento fue…", "The best moment was…"), t("Cuando no quiero gastar…", "When I don't want to spend…"), t("Me recuerda a…", "It reminds me of…")],
    },
    {
      icon: "🏘️", title: t("Los vecinos", "Neighbours"),
      questions: [
        t("¿Qué sabes de la vida de tu vecino de al lado?", "What do you know about your next-door neighbour's life?"),
        t("¿Qué vecino te regaló comida alguna vez?", "Which neighbour once gave you food?"),
        t("¿Qué le pedirías prestado a un vecino?", "What would you borrow from a neighbour?"),
        t("¿Cómo saludas a la gente de tu edificio?", "How do you greet the people in your building?"),
        t("¿Qué vecino de tu infancia era muy especial?", "Which neighbour from your childhood was very special?"),
      ],
      starters: [t("Mi vecino es…", "My neighbour is…"), t("Me regaló…", "He or she gave me…"), t("Le pediría…", "I would ask for…")],
    },
    {
      icon: "🧳", title: t("Los viajes", "Trips"),
      questions: [
        t("¿Qué ciudad te sorprendió en tu último viaje?", "Which city surprised you on your last trip?"),
        t("¿Qué estación de tren o aeropuerto conoces bien?", "Which train station or airport do you know well?"),
        t("¿Qué viaje en autobús nocturno recuerdas?", "Which night bus trip do you remember?"),
        t("¿Con quién te gusta hacer viajes largos?", "Who do you like to go on long trips with?"),
        t("¿Qué país quieres conocer antes de los sesenta?", "Which country do you want to visit before sixty?"),
      ],
      starters: [t("Me sorprendió…", "I was surprised by…"), t("Conozco bien…", "I know … well"), t("Quiero conocer…", "I want to visit…")],
    },
    {
      icon: "🎲", title: t("Los juegos", "Games"),
      questions: [
        t("¿Qué juego de pelota jugabas en el recreo?", "Which ball game did you play at break time?"),
        t("¿Qué juego de la calle jugabas con tus amigos?", "Which street game did you play with your friends?"),
        t("¿Cómo reaccionas cuando pierdes a las cartas?", "How do you react when you lose at cards?"),
        t("¿Qué juego del móvil te quita mucho tiempo?", "Which phone game takes a lot of your time?"),
        t("¿Qué juego te gustaría enseñar a un niño?", "Which game would you like to teach a child?"),
      ],
      starters: [t("En el recreo jugaba…", "At break time I played…"), t("En la calle jugábamos a…", "In the street we played…"), t("Cuando pierdo…", "When I lose…")],
    },
    {
      icon: "🏔️", title: t("El mar o la montaña", "The sea or the mountains"),
      questions: [
        t("¿Qué río o lago de tu país te parece precioso?", "Which river or lake in your country do you find beautiful?"),
        t("¿Qué montaña subiste con tus amigos?", "Which mountain did you climb with your friends?"),
        t("¿Qué comida llevas a una excursión al campo?", "What food do you take on a trip to the countryside?"),
        t("¿Dónde viviste tus mejores vacaciones de verano?", "Where did you spend your best summer holidays?"),
        t("¿Qué ropa necesitas para un día en la nieve?", "What clothes do you need for a day in the snow?"),
      ],
      starters: [t("Recuerdo…", "I remember…"), t("Subimos…", "We climbed…"), t("Llevo…", "I take…")],
    },
    {
      icon: "🌙", title: t("La noche", "The night"),
      questions: [
        t("¿Qué bar o restaurante abierto de noche te gusta?", "Which late-night bar or restaurant do you like?"),
        t("¿Qué ciudad es más bonita de noche que de día?", "Which city is prettier at night than during the day?"),
        t("¿Qué ruidos de la noche te gustan?", "Which night sounds do you like?"),
        t("¿Qué fiesta de tu ciudad dura toda la noche?", "Which festival in your city lasts all night?"),
        t("¿Qué noche especial de tu vida no olvidas?", "Which special night of your life do you not forget?"),
      ],
      starters: [t("Me gusta un bar…", "I like a bar…"), t("De noche me gusta…", "At night I like…"), t("No olvido la noche de…", "I don't forget the night of…")],
    },
  ],
};
