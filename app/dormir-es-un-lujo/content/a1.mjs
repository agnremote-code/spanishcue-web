// Dormir es un lujo · A1: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Habla de muchos temas: tus noches, el trabajo, el transporte, la salud, los libros y series y la cocina del mundo. Respondes y das un ejemplo.", "Talk about many topics: your nights, work, transport, health, books and series and food from around the world. You answer and give an example."),
  categorias: [
    {
      icon: "🌙", title: t("Mis noches", "My nights"),
      questions: [
        t("¿Qué haces la última hora antes de dormir?", "What do you do in the last hour before sleeping?"),
        t("¿Qué te despierta en medio de la noche?", "What wakes you up in the middle of the night?"),
        t("¿Qué sonido te ayuda a dormir: lluvia, ventilador, nada?", "Which sound helps you sleep: rain, a fan, nothing?"),
        t("¿Qué cenas cuando quieres dormir bien?", "What do you have for dinner when you want to sleep well?"),
        t("¿Qué pesadilla tenías mucho de pequeño o pequeña?", "Which nightmare did you often have as a child?"),
      ],
      starters: [t("Antes de dormir…", "Before sleeping…"), t("Me despierta…", "… wakes me up"), t("Esta semana soñé…", "This week I dreamed…")],
    },
    {
      icon: "🏢", title: t("Trabajo y horarios", "Work and schedules"),
      questions: [
        t("¿Qué reunión del trabajo te parece inútil?", "Which work meeting seems useless to you?"),
        t("¿Qué herramienta de trabajo no puedes perder?", "Which work tool can you not lose?"),
        t("¿Qué compañero nuevo ayudas en tu equipo?", "Which new colleague do you help in your team?"),
        t("¿Qué haces en tu pausa para comer?", "What do you do in your lunch break?"),
        t("¿Qué compañero te hace reír en el trabajo?", "Which colleague makes you laugh at work?"),
      ],
      starters: [t("Termino a las…", "I finish at…"), t("Me gusta más…", "I like … most"), t("En mi pausa…", "In my break…")],
    },
    {
      icon: "🚌", title: t("Transporte", "Transport"),
      questions: [
        t("¿Qué parada o estación usas cada mañana?", "Which stop or station do you use every morning?"),
        t("¿Qué persona curiosa ves en el transporte público?", "Which curious person do you see on public transport?"),
        t("¿Qué medio de transporte de tu ciudad no usas nunca?", "Which means of transport in your city do you never use?"),
        t("¿Qué coche, moto o bicicleta tienes o quieres?", "Which car, motorbike or bicycle do you have or want?"),
        t("¿Qué medio de transporte usas en vacaciones?", "Which means of transport do you use on holiday?"),
      ],
      starters: [t("Voy en…", "I go by…"), t("En el metro…", "On the underground…"), t("Paso… minutos", "I spend… minutes")],
    },
    {
      icon: "💊", title: t("Salud", "Health"),
      questions: [
        t("¿Qué haces cuando tienes un resfriado?", "What do you do when you have a cold?"),
        t("¿Cuántos vasos de agua tomas al día?", "How many glasses of water do you drink a day?"),
        t("¿Qué vitamina o suplemento toman en tu casa?", "Which vitamin or supplement do people take in your home?"),
        t("¿Qué crema o producto usas cada noche?", "Which cream or product do you use every night?"),
        t("¿Qué verdura comes sin problema desde niño o niña?", "Which vegetable have you eaten happily since you were a child?"),
      ],
      starters: [t("Cuando estoy enfermo…", "When I am ill…"), t("Mi familia usa…", "My family uses…"), t("Me gusta comer…", "I like eating…")],
    },
    {
      icon: "📚", title: t("Libros y series", "Books and series"),
      questions: [
        t("¿Qué libro leíste en el colegio y recuerdas?", "Which book did you read at school and still remember?"),
        t("¿Qué serie recomiendas a tus amigos ahora?", "Which series do you recommend to your friends now?"),
        t("¿Qué escritor o escritora de tu país recomiendas?", "Which writer from your country do you recommend?"),
        t("¿Qué villano de película te parece interesante?", "Which film villain do you find interesting?"),
        t("¿Cuántos capítulos ves seguidos un sábado?", "How many episodes do you watch in a row on a Saturday?"),
      ],
      starters: [t("Recuerdo el libro…", "I remember the book…"), t("Recomiendo…", "I recommend…"), t("Se parece a mí…", "… is like me")],
    },
    {
      icon: "🌮", title: t("Cocina del mundo", "World food"),
      questions: [
        t("¿Qué comida mexicana, india o japonesa probaste?", "Which Mexican, Indian or Japanese food have you tried?"),
        t("¿Qué especia o salsa picante te gusta?", "Which spice or hot sauce do you like?"),
        t("¿Qué plato extranjero sabes preparar?", "Which foreign dish can you make?"),
        t("¿Qué fruta tropical quieres probar?", "Which tropical fruit do you want to try?"),
        t("¿Qué mercado o supermercado internacional conoces?", "Which international market or supermarket do you know?"),
      ],
      starters: [t("Probé…", "I tried…"), t("Sé preparar…", "I can make…"), t("Quiero probar…", "I want to try…")],
    },
  ],
};
