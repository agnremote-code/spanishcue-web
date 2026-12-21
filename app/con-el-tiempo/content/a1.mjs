// Con el tiempo · A1: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para hablar de tu vida: antes y ahora, la televisión, el supermercado, los relojes, las plazas y los abrazos.", "Six topics to talk about your life: then and now, television, the supermarket, clocks, squares and hugs."),
  categorias: [
    {
      icon: "🕰️", title: t("Antes y ahora", "Then and now"),
      questions: [
        t("¿Qué hacías los sábados a los diez años y qué haces ahora?", "What did you do on Saturdays at ten and what do you do now?"),
        t("¿Qué peinado llevabas en la foto de tu primer documento?", "Which hairstyle did you have in the photo on your first ID?"),
        t("¿Qué aparato de casa ya no usas y antes usabas mucho?", "Which household device do you no longer use but used a lot before?"),
        t("¿Qué costumbre de tus padres te parecía rara y ahora tienes?", "Which habit of your parents seemed strange and you now have?"),
        t("¿Cómo llamabas por teléfono a tus amigos de pequeño?", "How did you phone your friends when you were little?"),
      ],
      starters: [t("Antes yo…, ahora…", "Before I…, now…"), t("Ya no uso…", "I no longer use…"), t("De pequeño…", "As a child…")],
    },
    {
      icon: "📺", title: t("La televisión", "Television"),
      questions: [
        t("¿Qué programa veías en la tele con tu familia por la noche?", "Which programme did you watch on TV with your family at night?"),
        t("¿En qué habitación está la tele en tu casa?", "Which room is the TV in at your home?"),
        t("¿Qué canción de un anuncio de la tele cantas todavía?", "Which song from a TV advert do you still sing?"),
        t("¿Dónde miras las noticias: en la tele o en el móvil?", "Where do you watch the news: on TV or on your phone?"),
        t("¿Qué dibujos animados mirabas antes del colegio?", "Which cartoons did you watch before school?"),
      ],
      starters: [t("Veía…", "I used to watch…"), t("La tele está en…", "The TV is in…"), t("Recuerdo el anuncio de…", "I remember the advert for…")],
    },
    {
      icon: "🛒", title: t("El supermercado", "The supermarket"),
      questions: [
        t("¿Qué día de la semana haces la compra grande?", "Which day of the week do you do the big shop?"),
        t("¿Qué pasillo del supermercado visitas primero?", "Which supermarket aisle do you visit first?"),
        t("¿Qué producto compras siempre aunque no está en la lista?", "Which product do you always buy even if it is not on the list?"),
        t("¿Qué cajero o cajera del súper conoce tu nombre?", "Which supermarket cashier knows your name?"),
        t("¿Qué producto de tu país no encuentras en el supermercado?", "Which product from your country can you not find at the supermarket?"),
      ],
      starters: [t("Hago la compra el…", "I do the shopping on…"), t("Siempre compro…", "I always buy…"), t("Pago con…", "I pay with…")],
    },
    {
      icon: "⌚", title: t("Los relojes", "Clocks and watches"),
      questions: [
        t("¿Qué reloj de una estación o una iglesia ves cada día?", "Which station or church clock do you see every day?"),
        t("¿Qué reloj había en la cocina de tu familia?", "Which clock was there in your family's kitchen?"),
        t("¿Quién te regaló tu primer reloj?", "Who gave you your first watch?"),
        t("¿Qué reloj de tu casa siempre va adelantado o atrasado?", "Which clock in your home is always fast or slow?"),
        t("¿Cuántos relojes hay en tu casa, contando el horno y el microondas?", "How many clocks are there in your home, counting the oven and the microwave?"),
      ],
      starters: [t("Llevo…", "I wear…"), t("En la cocina había…", "In the kitchen there was…"), t("Mi primer reloj…", "My first watch…")],
    },
    {
      icon: "⛲", title: t("Las plazas", "Squares"),
      questions: [
        t("¿Cómo se llama la plaza principal de tu ciudad?", "What is the main square of your town called?"),
        t("¿Qué hacen los vecinos en una plaza de tu país al atardecer?", "What do locals do in a square in your country at sunset?"),
        t("¿En qué plaza quedas con tus amigos?", "In which square do you meet your friends?"),
        t("¿Qué plaza de otro país te gustó mucho?", "Which square in another country did you like a lot?"),
        t("¿Qué hay en el centro de la plaza de tu barrio?", "What is in the middle of the square in your neighbourhood?"),
      ],
      starters: [t("La plaza se llama…", "The square is called…"), t("La gente…", "People…"), t("En el centro hay…", "In the middle there is…")],
    },
    {
      icon: "🤗", title: t("Los abrazos", "Hugs"),
      questions: [
        t("¿A quién abrazas primero cuando vuelves de un viaje?", "Who do you hug first when you come back from a trip?"),
        t("¿En tu país la gente se abraza mucho o poco?", "In your country do people hug a lot or a little?"),
        t("¿Qué abrazo de un aeropuerto o una estación recuerdas?", "Which hug at an airport or a station do you remember?"),
        t("¿Abrazas a tus compañeros de trabajo en su cumpleaños?", "Do you hug your colleagues on their birthday?"),
        t("¿Qué abrazo de despedida te costó mucho dar?", "Which goodbye hug was very hard for you to give?"),
      ],
      starters: [t("Abrazo a…", "I hug…"), t("En mi país…", "In my country…"), t("Los mejores abrazos los da…", "The best hugs come from…")],
    },
  ],
};
