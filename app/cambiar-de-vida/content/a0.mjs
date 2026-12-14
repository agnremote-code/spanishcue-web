// Cambiar de vida · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Cambiar de vida es solo el punto de partida: pequeños cambios, la comida, la ropa, la música, el teléfono y los fines de semana. Da vuelta una carta y habla de tu vida.", "Changing your life is only the starting point: small changes, food, clothes, music, your phone and weekends. Turn over a card and talk about your life."),
  categorias: [
    {
      icon: "🌅", title: t("Un cambio pequeño", "A small change"),
      questions: [
        t("¿Qué cosa nueva quieres hacer cada mañana?", "What new thing do you want to do every morning?"),
        t("¿Qué costumbre tuya quieres cambiar antes del verano?", "Which habit of yours do you want to change before summer?"),
        t("¿A qué hora te gustaría levantarte?", "What time would you like to get up?"),
        t("¿Qué cambiarías de tu habitación mañana mismo?", "What would you change in your bedroom tomorrow?"),
        t("¿Qué miedo pequeño quieres perder este año?", "Which small fear do you want to lose this year?"),
      ],
      starters: [t("Quiero empezar a…", "I want to start…"), t("Quiero cambiar…", "I want to change…"), t("Este año quiero…", "This year I want…")],
    },
    {
      icon: "🍲", title: t("La comida", "Food"),
      questions: [
        t("¿Qué plato cocina muy bien alguien de tu familia?", "Which dish does someone in your family cook really well?"),
        t("¿Qué sopa o guiso te cura cuando estás enfermo?", "Which soup or stew cures you when you are ill?"),
        t("¿Qué fruta de otro país quieres probar algún día?", "Which fruit from another country do you want to try one day?"),
        t("¿Con quién te gusta cenar los viernes?", "Who do you like to have dinner with on Fridays?"),
        t("¿Qué comida te daba asco de niño y ahora te gusta?", "Which food did you hate as a child and like now?"),
      ],
      starters: [t("Mi plato favorito es…", "My favourite dish is…"), t("Cuando estoy enfermo como…", "When I am ill I eat…"), t("De niño no comía…", "As a child I didn't eat…")],
    },
    {
      icon: "👕", title: t("La ropa", "Clothes"),
      questions: [
        t("¿Qué ropa te pones para estar cómodo en casa?", "What clothes do you wear to be comfortable at home?"),
        t("¿Qué camiseta vieja tiene un recuerdo para ti?", "Which old T-shirt holds a memory for you?"),
        t("¿Qué te pones para una fiesta importante?", "What do you wear for an important party?"),
        t("¿Quién elige tu ropa por la mañana?", "Who chooses your clothes in the morning?"),
        t("¿Qué zapatos usas más en la semana?", "Which shoes do you wear most during the week?"),
      ],
      starters: [t("En casa llevo…", "At home I wear…"), t("Esa camiseta es de…", "That T-shirt is from…"), t("Para una fiesta me pongo…", "For a party I wear…")],
    },
    {
      icon: "🎵", title: t("La música", "Music"),
      questions: [
        t("¿Qué canción suena en tu cabeza hoy?", "Which song is playing in your head today?"),
        t("¿Qué canción te hace bailar mientras cocinas?", "Which song makes you dance while you cook?"),
        t("¿Qué sonido de un instrumento te tranquiliza?", "Which instrument sound calms you down?"),
        t("¿Qué cantante de tu país escuchaban tus padres?", "Which singer from your country did your parents listen to?"),
        t("¿Qué villancico o canción de cuna recuerdas de tu familia?", "Which carol or lullaby do you remember from your family?"),
      ],
      starters: [t("Hoy tengo en la cabeza…", "Today I have in my head…"), t("Mis padres escuchaban…", "My parents listened to…"), t("Me tranquiliza…", "… calms me down")],
    },
    {
      icon: "📱", title: t("Mi teléfono", "My phone"),
      questions: [
        t("¿Qué aplicación abres primero cada día?", "Which app do you open first every day?"),
        t("¿Qué video corto miras muchas veces?", "Which short video do you watch many times?"),
        t("¿Qué notificación del teléfono silencias siempre?", "Which phone notification do you always mute?"),
        t("¿Qué persona aparece más en las fotos de tu teléfono?", "Who appears most in the photos on your phone?"),
        t("¿Qué sientes cuando dejas el teléfono en otra habitación?", "How do you feel when you leave your phone in another room?"),
      ],
      starters: [t("Primero abro…", "First I open…"), t("En mis fotos sale mucho…", "… appears a lot in my photos"), t("Sin teléfono me siento…", "Without my phone I feel…")],
    },
    {
      icon: "☕", title: t("El fin de semana", "The weekend"),
      questions: [
        t("¿Qué desayunas los sábados sin prisa?", "What do you have for breakfast on slow Saturdays?"),
        t("¿Qué te pone triste los domingos por la noche?", "What makes you sad on Sunday nights?"),
        t("¿Quién te llama siempre los fines de semana?", "Who always calls you at weekends?"),
        t("¿Qué plan barato te encanta para un sábado?", "Which cheap plan do you love for a Saturday?"),
        t("¿Qué hacías con tus primos durante las vacaciones?", "What did you do with your cousins during the holidays?"),
      ],
      starters: [t("El sábado desayuno…", "On Saturday I have…"), t("El domingo por la noche…", "On Sunday night…"), t("Un plan barato es…", "A cheap plan is…")],
    },
  ],
};
