// Reseñas de una estrella · B1: the culture of reviews: trusting them, fake
// reviews, complaining well, rating people, small businesses. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Hoy todo se puntúa: restaurantes, conductores, médicos, profesores. Antes de comprar leemos reseñas y después escribimos las nuestras. Hoy opinas sobre este mundo de estrellas y cuentas cómo lo vives tú.", "Today everything gets rated: restaurants, drivers, doctors, teachers. Before buying we read reviews, and afterwards we write our own. Today you give your opinion about this world of stars and tell how you experience it."),
  categorias: [
    {
      icon: "🔍", title: t("¿Te fías de las reseñas?", "Do you trust reviews?"),
      questions: [
        t("¿Cuántas reseñas lees antes de elegir un restaurante o un hotel?", "How many reviews do you read before choosing a restaurant or a hotel?"),
        t("¿Qué detalle de una reseña te hace pensar que es falsa?", "What detail in a review makes you think it's fake?"),
        t("¿Qué lugar elegiste por sus buenas reseñas y te decepcionó?", "Which place did you choose for its good reviews that disappointed you?"),
        t("¿Te fías más de las opiniones de desconocidos o de las recomendaciones de tus amigos?", "Do you trust strangers' opinions or your friends' recommendations more?"),
        t("¿Qué tipo de reseña te parece más útil: la larga y detallada o la corta y directa?", "What kind of review seems most useful to you: long and detailed or short and direct?"),
      ],
      starters: [t("Normalmente leo…", "Usually I read…"), t("Sospecho cuando…", "I get suspicious when…"), t("Me fío más de…", "I trust … more.")],
    },
    {
      icon: "🤥", title: t("Reseñas falsas", "Fake reviews"),
      questions: [
        t("¿Qué opinas de los negocios que pagan por reseñas positivas?", "What do you think of businesses that pay for positive reviews?"),
        t("¿Qué harías si un amigo te pidiera una reseña de cinco estrellas para su negocio?", "What would you do if a friend asked you for a five-star review for their business?"),
        t("¿Qué castigo merecería una empresa que publica reseñas falsas?", "What punishment would a company that publishes fake reviews deserve?"),
        t("¿Cómo cambiará la confianza en las reseñas ahora que una IA puede escribir miles en segundos?", "How will trust in reviews change now that an AI can write thousands in seconds?"),
        t("¿Qué otras opiniones de internet te parecen poco fiables?", "What other opinions online seem unreliable to you?"),
      ],
      starters: [t("Me parece una trampa porque…", "It seems like cheating to me because…"), t("Le diría que…", "I would tell them that…"), t("Ahora será más difícil…", "Now it will be harder…")],
    },
    {
      icon: "📣", title: t("Saber quejarse", "Knowing how to complain"),
      questions: [
        t("¿Qué es para ti una queja justa y qué es una queja exagerada?", "What is a fair complaint for you, and what is an exaggerated one?"),
        t("¿Cómo reaccionas cuando alguien grita a un camarero o a un cajero?", "How do you react when someone shouts at a waiter or a cashier?"),
        t("¿Qué estrategia usas para conseguir lo que quieres sin enfadarte?", "What strategy do you use to get what you want without getting angry?"),
        t("¿Te quejas en persona, por escrito o en las redes? ¿Por qué?", "Do you complain in person, in writing or on social media? Why?"),
        t("¿Qué derecho como cliente te parece que mucha gente no conoce?", "Which consumer right do you think many people don't know about?"),
      ],
      starters: [t("Una queja es justa cuando…", "A complaint is fair when…"), t("Me da mucha vergüenza ajena que…", "I find it really cringeworthy when…"), t("Mi estrategia es…", "My strategy is…")],
    },
    {
      icon: "🚗", title: t("Puntuar a personas", "Rating people"),
      questions: [
        t("¿Qué opinas de poner estrellas a conductores, repartidores o cuidadores?", "What do you think of giving stars to drivers, delivery people or carers?"),
        t("¿Qué nota le pusiste al último conductor o repartidor y por qué?", "What rating did you give the last driver or delivery person, and why?"),
        t("¿Cómo te sentirías si tus clientes o tus alumnos te pusieran una nota pública cada día?", "How would you feel if your clients or students gave you a public rating every day?"),
        t("¿Qué te parece que los conductores también puedan puntuar a los pasajeros?", "What do you think of drivers also being able to rate passengers?"),
        t("¿Qué estrellas te pondría tu familia como compañero o compañera de casa?", "How many stars would your family give you as a housemate?"),
      ],
      starters: [t("Me parece injusto que…", "It seems unfair to me that…"), t("Le puse… porque…", "I gave them… because…"), t("Me pondrían… porque…", "They would give me… because…")],
    },
    {
      icon: "🏪", title: t("Los negocios pequeños", "Small businesses"),
      questions: [
        t("¿Qué efecto puede tener una sola reseña horrible en un negocio familiar?", "What effect can a single horrible review have on a family business?"),
        t("¿Qué harías si el dueño de un bar te respondiera de mala manera a una reseña?", "What would you do if the owner of a bar answered a review rudely?"),
        t("¿Qué negocio pequeño de tu barrio defenderías en internet aunque no sea perfecto?", "Which small business in your neighbourhood would you defend online even though it isn't perfect?"),
        t("¿Cuándo prefieres hablar con el dueño antes de escribir una mala reseña?", "When do you prefer to talk to the owner before writing a bad review?"),
        t("¿Qué pequeño negocio abrirías tú y qué reseña te daría miedo recibir?", "What small business would you open, and what review would you be afraid of getting?"),
      ],
      starters: [t("Una sola reseña puede…", "A single review can…"), t("Lo defendería porque…", "I would defend it because…"), t("Abriría…, y me daría miedo…", "I would open…, and I would be afraid of…")],
    },
    {
      icon: "😂", title: t("Reseñas absurdas", "Absurd reviews"),
      questions: [
        t("¿Qué reseña absurda o divertida leíste alguna vez en internet?", "What absurd or funny review have you ever read online?"),
        t("¿Qué lugar famoso tiene reseñas muy malas por motivos ridículos?", "Which famous place has very bad reviews for ridiculous reasons?"),
        t("¿Qué reseña de una estrella le escribirías a un día de lluvia, a un lunes o a una mosca?", "What one-star review would you write for a rainy day, a Monday or a fly?"),
        t("¿Qué escribirías en una reseña de tu propia casa para turistas?", "What would you write in a review of your own home for tourists?"),
        t("¿Qué reseña de tu vida escribirías con humor si tuvieras que publicarla hoy?", "What review of your life would you write with humour if you had to publish it today?"),
      ],
      starters: [t("La más divertida decía que…", "The funniest one said that…"), t("Una estrella para… porque…", "One star for… because…"), t("Mi vida: … estrellas.", "My life: … stars.")],
    },
  ],
};
