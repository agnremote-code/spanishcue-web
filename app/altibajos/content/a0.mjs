// Altibajos · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Altibajos es solo el punto de partida: días buenos y malos, caminar, los postres, el mar, tu bolso y los lunes. Elige un piso y hablas de tu vida.", "Ups and downs is only the starting point: good and bad days, walking, desserts, the sea, your bag and Mondays. Choose a floor and talk about your life."),
  categorias: [
    {
      icon: "🎢", title: t("Días buenos y malos", "Good days and bad days"),
      questions: [
        t("¿Qué comida te sube el ánimo en un día gris?", "Which food lifts your mood on a grey day?"),
        t("¿Qué amigo te escribe cuando ve una buena noticia tuya?", "Which friend writes to you when they see good news of yours?"),
        t("¿Qué disco o cantante te acompaña en los días tristes?", "Which album or singer keeps you company on sad days?"),
        t("¿Qué palabra bonita te dice alguien en un día malo?", "Which kind word does someone say to you on a bad day?"),
        t("¿Qué haces en casa después de un día muy malo?", "What do you do at home after a very bad day?"),
      ],
      starters: [t("En un día gris escucho…", "On a grey day I listen to…"), t("Me escribe…", "… writes to me"), t("Después de un día malo…", "After a bad day…")],
    },
    {
      icon: "🚶", title: t("Caminar", "Walking"),
      questions: [
        t("¿Qué parque de tu ciudad es bueno para caminar?", "Which park in your city is good for walking?"),
        t("¿Cuántos minutos caminas para comprar pan o leche?", "How many minutes do you walk to buy bread or milk?"),
        t("¿Qué ves en tu camino a la panadería?", "What do you see on your way to the bakery?"),
        t("¿Con quién sales a caminar los domingos?", "Who do you go for a walk with on Sundays?"),
        t("¿Qué escuchas mientras caminas al trabajo o a clase?", "What do you listen to while you walk to work or class?"),
      ],
      starters: [t("Me gusta caminar por…", "I like walking along…"), t("En mi camino veo…", "On my way I see…"), t("Escucho…", "I listen to…")],
    },
    {
      icon: "🍰", title: t("Los postres", "Desserts"),
      questions: [
        t("¿Qué postre de tu país es el más rico?", "Which dessert from your country is the tastiest?"),
        t("¿Qué dulce hace tu abuela o tu madre en ocasiones especiales?", "Which sweet does your grandmother or mother make on special occasions?"),
        t("¿Prefieres un postre frío o caliente después de comer?", "Do you prefer a cold or a hot dessert after a meal?"),
        t("¿Qué postre de tu infancia no encuentras ahora?", "Which dessert from your childhood can you not find now?"),
        t("¿Qué postre compras en la panadería de tu barrio?", "Which dessert do you buy at your local bakery?"),
      ],
      starters: [t("El postre más rico es…", "The tastiest dessert is…"), t("Compro…", "I buy…"), t("Prefiero…", "I prefer…")],
    },
    {
      icon: "🌊", title: t("El mar", "The sea"),
      questions: [
        t("¿Qué playa tranquila de tu país recomiendas?", "Which quiet beach in your country do you recommend?"),
        t("¿A qué edad viste el mar por primera vez?", "At what age did you see the sea for the first time?"),
        t("¿Qué haces en la playa: nadar, leer o dormir?", "What do you do at the beach: swim, read or sleep?"),
        t("¿Qué pescado o marisco te gusta comer cerca del mar?", "Which fish or seafood do you like eating near the sea?"),
        t("¿Cuántas horas hay desde tu casa hasta el mar?", "How many hours is it from your home to the sea?"),
      ],
      starters: [t("Mi playa favorita es…", "My favourite beach is…"), t("En la playa yo…", "At the beach I…"), t("Desde mi casa hay…", "From my home it is…")],
    },
    {
      icon: "👜", title: t("Tu bolso", "Your bag"),
      questions: [
        t("¿Cuántas llaves, tarjetas y papeles llevas encima ahora?", "How many keys, cards and papers are you carrying right now?"),
        t("¿De qué color es el bolso que más usas?", "What colour is the bag you use most?"),
        t("¿Qué cosa de tu bolso no usas nunca?", "Which thing in your bag do you never use?"),
        t("¿Quién te regaló tu bolso o tu cartera?", "Who gave you your bag or your wallet?"),
        t("¿Qué olvidas en casa casi todos los días?", "What do you forget at home almost every day?"),
      ],
      starters: [t("En mi bolso hay…", "In my bag there is…"), t("Llevo… por si acaso", "I carry… just in case"), t("Siempre olvido…", "I always forget…")],
    },
    {
      icon: "🗓️", title: t("Los lunes", "Mondays"),
      questions: [
        t("¿Qué música necesitas para despertarte un lunes?", "Which music do you need to wake up on a Monday?"),
        t("¿Qué desayunas el lunes para empezar bien la semana?", "What do you have for breakfast on Monday to start the week well?"),
        t("¿Qué plan pequeño te alegra los lunes?", "Which small plan cheers up your Mondays?"),
        t("¿Qué ropa vieja te pones en casa los lunes?", "Which old clothes do you wear at home on Mondays?"),
        t("¿Qué cenas los lunes cuando llegas cansado?", "What do you have for dinner on Mondays when you get home tired?"),
      ],
      starters: [t("Los lunes escucho…", "On Mondays I listen to…"), t("Lo bueno del lunes es…", "The good thing about Monday is…"), t("El lunes por la noche…", "On Monday night…")],
    },
  ],
};
