// Vivir en la ciudad · A1: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Gira la ruleta y habla de muchos temas: vecinos, deporte, cocina, regalos, el clima y tu fin de semana. Respondes y das un ejemplo.", "Spin the wheel and talk about many topics: neighbours, sport, cooking, presents, the weather and your weekend. You answer and give an example."),
  categorias: [
    {
      icon: "🚪", title: t("Vecinos", "Neighbours"),
      questions: [
        t("¿Qué vecino te ayuda con los paquetes?", "Which neighbour helps you with parcels?"),
        t("¿Qué le pides a un vecino en un problema?", "What do you ask a neighbour for when there is a problem?"),
        t("¿Quién riega tus plantas cuando viajas?", "Who waters your plants when you travel?"),
        t("¿Qué vecino de tu edificio tiene una vida interesante?", "Which neighbour in your building has an interesting life?"),
        t("¿Qué olor sale del piso de tus vecinos?", "What smell comes from your neighbours' flat?"),
      ],
      starters: [t("Mi vecino es…", "My neighbour is…"), t("Un buen vecino…", "A good neighbour…"), t("Cuando hay ruido, yo…", "When there is noise, I…")],
    },
    {
      icon: "⚽", title: t("Deporte", "Sport"),
      questions: [
        t("¿Qué partido importante recuerdas de tu vida?", "Which important match do you remember from your life?"),
        t("¿Qué deporte de riesgo te da miedo?", "Which extreme sport scares you?"),
        t("¿Qué ejercicio haces sin ir al gimnasio?", "Which exercise do you do without going to the gym?"),
        t("¿Qué camiseta de equipo tienes en tu armario?", "Which team shirt do you have in your wardrobe?"),
        t("¿Qué deporte practicabas en el colegio?", "Which sport did you play at school?"),
      ],
      starters: [t("Miro…", "I watch…"), t("Quiero aprender…", "I want to learn…"), t("No me gusta… porque…", "I do not like… because…")],
    },
    {
      icon: "🍳", title: t("Cocinar en casa", "Cooking at home"),
      questions: [
        t("¿Qué olor de comida sale de tu cocina los lunes?", "What food smell comes from your kitchen on Mondays?"),
        t("¿Qué plato de tu madre o tu padre intentas copiar?", "Which dish of your mother's or father's do you try to copy?"),
        t("¿Qué cenas rápidas preparas en diez minutos?", "Which quick dinners do you make in ten minutes?"),
        t("¿Qué plato quieres aprender a preparar?", "Which dish do you want to learn to make?"),
        t("¿Prefieres cocinar solo o sola o con alguien?", "Do you prefer to cook alone or with someone?"),
      ],
      starters: [t("En mi casa cocina…", "In my home … cooks"), t("Cuando no tengo tiempo…", "When I have no time…"), t("Quiero preparar…", "I want to make…")],
    },
    {
      icon: "🎁", title: t("Regalos", "Presents"),
      questions: [
        t("¿Qué regalo inútil guardas por cariño?", "Which useless present do you keep out of love?"),
        t("¿Para qué persona buscas regalo durante semanas?", "For which person do you look for a present for weeks?"),
        t("¿Qué experiencia regalas en lugar de un objeto?", "Which experience do you give instead of an object?"),
        t("¿Qué tarjeta o carta recibida tienes guardada?", "Which card or letter you received do you keep?"),
        t("¿Cuánto dinero gastas en un regalo normal?", "How much money do you spend on a normal present?"),
      ],
      starters: [t("Me gusta recibir…", "I like to receive…"), t("Es difícil elegir…", "It is hard to choose…"), t("Gasto más o menos…", "I spend about…")],
    },
    {
      icon: "🌦️", title: t("El clima", "The weather"),
      questions: [
        t("¿Qué mes del año te da más energía?", "Which month of the year gives you most energy?"),
        t("¿Qué plan tienes para una tarde de tormenta?", "What plan do you have for a stormy afternoon?"),
        t("¿Cómo cambia tu humor con el frío?", "How does your mood change with the cold?"),
        t("¿Cómo duermes en las noches de verano?", "How do you sleep on summer nights?"),
        t("¿Qué nieve, playa o desierto quieres ver?", "Which snow, beach or desert do you want to see?"),
      ],
      starters: [t("Prefiero el…", "I prefer…"), t("Cuando llueve…", "When it rains…"), t("Con el frío me siento…", "In the cold I feel…")],
    },
    {
      icon: "🛋️", title: t("El fin de semana", "The weekend"),
      questions: [
        t("¿Cómo es tu sábado perfecto?", "What is your perfect Saturday like?"),
        t("¿Qué serie miras el domingo en el sofá?", "Which series do you watch on Sunday on the sofa?"),
        t("¿Qué bar o café eliges para empezar el fin de semana?", "Which bar or café do you choose to start the weekend?"),
        t("¿Qué tarea de la casa haces el fin de semana?", "Which housework do you do at the weekend?"),
        t("¿Qué excursión corta haces un sábado de sol?", "Which short trip do you take on a sunny Saturday?"),
      ],
      starters: [t("Mi sábado perfecto…", "My perfect Saturday…"), t("El domingo…", "On Sunday…"), t("Prefiero… porque…", "I prefer… because…")],
    },
  ],
};
