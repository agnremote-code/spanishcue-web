// Preguntas que dan ganas de hablar · A1: costumbres, amigos, compras, viajes y planes. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Hablas de tus costumbres, de las personas importantes, de tu tiempo libre y de lo que te gustaría hacer.", "You talk about your habits, important people, your free time and what you would like to do."),
  categorias: [
    {
      icon: "🗓️", title: t("Mis costumbres", "My habits"),
      questions: [
        t("¿Qué pequeño lujo te das los fines de semana?", "What small luxury do you allow yourself at weekends?"),
        t("¿Qué haces en los últimos diez minutos antes de dormir?", "What do you do in the last ten minutes before sleeping?"),
        t("¿Qué hábito pequeño te cambió la semana?", "What small habit changed your week?"),
        t("¿Qué ves por la ventana en tu camino diario?", "What do you see from the window on your daily route?"),
        t("¿Qué haces siempre cuando llueve?", "What do you always do when it rains?"),
      ],
      starters: [t("Los domingos normalmente…", "On Sundays I usually…"), t("Antes de dormir…", "Before sleeping…"), t("Quiero empezar a…", "I want to start…")],
    },
    {
      icon: "🤝", title: t("Amigos y vecinos", "Friends and neighbors"),
      questions: [
        t("¿Quién sabe tus secretos sin ser de tu familia?", "Who knows your secrets without being family?"),
        t("¿Qué plan sencillo con amigos te hace muy feliz?", "What simple plan with friends makes you very happy?"),
        t("¿Qué sabes de tus vecinos y qué saben ellos de ti?", "What do you know about your neighbours, and what do they know about you?"),
        t("¿Qué amigo vive lejos y cómo hablan?", "Which friend lives far away, and how do you talk?"),
        t("¿Qué regalo pequeño te hizo llorar de emoción?", "What small gift made you cry with emotion?"),
      ],
      starters: [t("Lo o la conocí en…", "I met him or her at…"), t("Con mis vecinos…", "With my neighbors…"), t("Me regalaron…", "They gave me…")],
    },
    {
      icon: "🛍️", title: t("Compras y dinero", "Shopping and money"),
      questions: [
        t("¿Qué compra pequeña te alegra toda la semana?", "What small purchase makes your whole week happier?"),
        t("¿Qué producto de tu país buscas cuando estás lejos?", "What product from your country do you look for when you are far away?"),
        t("¿Qué tienda de tu barrio te gustaría salvar?", "What shop in your neighbourhood would you like to save?"),
        t("¿Qué compra fue un error y cuál fue un acierto?", "Which purchase was a mistake, and which one was a great choice?"),
        t("¿Para qué ahorras ahora, aunque sea poco?", "What are you saving for now, even if it is a little?"),
      ],
      starters: [t("Gasto dinero en…", "I spend money on…"), t("Prefiero… porque…", "I prefer… because…"), t("Para ahorrar…", "To save…")],
    },
    {
      icon: "🌍", title: t("Viajes cortos", "Short trips"),
      questions: [
        t("¿Qué lugar cerca de tu ciudad visitas para descansar?", "What place near your city do you visit to rest?"),
        t("¿Qué objeto extraño metes en la maleta por costumbre?", "What strange object do you pack out of habit?"),
        t("¿Qué paisaje te da más energía: mar, montaña o ciudad?", "Which landscape gives you more energy: sea, mountains or city?"),
        t("¿Con qué persona famosa harías un viaje en coche?", "Which famous person would you take a road trip with?"),
        t("¿Qué guardas de cada viaje: fotos, objetos o historias?", "What do you keep from each trip: photos, objects or stories?"),
      ],
      starters: [t("Para descansar voy a…", "To rest I go to…"), t("Siempre llevo…", "I always carry…"), t("Prefiero… porque…", "I prefer… because…")],
    },
    {
      icon: "📱", title: t("Pantallas y tiempo libre", "Screens and free time"),
      questions: [
        t("¿En qué momento del día dejas el teléfono lejos?", "At what moment of the day do you put your phone away?"),
        t("¿Qué aplicación borrarías para tener más tiempo?", "Which app would you delete to have more time?"),
        t("¿Qué descubres cuando se corta internet en casa?", "What do you discover when the internet goes off at home?"),
        t("¿Qué deporte o actividad haces para moverte?", "What sport or activity do you do to move?"),
        t("¿Qué actividad de tu infancia quieres retomar?", "What childhood activity do you want to take up again?"),
      ],
      starters: [t("Uso el teléfono…", "I use my phone…"), t("Sin internet…", "Without internet…"), t("Quiero empezar…", "I want to start…")],
    },
    {
      icon: "⭐", title: t("Planes y deseos", "Plans and wishes"),
      questions: [
        t("¿Qué pequeño plan tienes para darte un gusto esta semana?", "What little plan do you have to treat yourself this week?"),
        t("¿Qué parte de tu rutina cambiarías por algo más divertido?", "Which part of your routine would you swap for something more fun?"),
        t("¿En qué tipo de lugar te imaginas a los setenta años?", "In what kind of place do you imagine yourself at seventy?"),
        t("¿Qué celebración especial estás esperando?", "What special celebration are you waiting for?"),
        t("¿Qué promesa de este año todavía puedes cumplir?", "What promise from this year can you still keep?"),
      ],
      starters: [t("Voy a…", "I am going to…"), t("Me gustaría…", "I would like…"), t("Antes de fin de año…", "Before the end of the year…")],
    },
  ],
};
