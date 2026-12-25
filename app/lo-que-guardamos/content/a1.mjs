// Lo que guardamos · A1: everyday life topics, personal and simple. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de todos los días: el desayuno del fin de semana, los cumpleaños, tu barrio, los regalos, la radio y las plantas.", "Six everyday topics: weekend breakfast, birthdays, your neighbourhood, presents, the radio and plants."),
  categorias: [
    {
      icon: "🍳", title: t("El desayuno del fin de semana", "Weekend breakfast"),
      questions: [
        t("¿Qué desayunas el sábado cuando no tienes prisa?", "What do you have for breakfast on Saturday when you're not in a hurry?"),
        t("¿Desayunas en la cama, en la cocina o en un café?", "Do you have breakfast in bed, in the kitchen or in a café?"),
        t("¿Quién hace las tostadas en tu casa el fin de semana?", "Who makes the toast in your house at the weekend?"),
        t("¿Cuál es el mejor desayuno que comiste en un viaje?", "What is the best breakfast you had on a trip?"),
        t("¿Qué comías de niño en el desayuno del domingo?", "What did you eat for Sunday breakfast as a child?"),
      ],
      starters: [t("El sábado desayuno…", "On Saturday I have…"), t("Lo prepara…", "It is made by…"), t("De niño desayunaba…", "As a child I had…")],
    },
    {
      icon: "🎂", title: t("Los cumpleaños", "Birthdays"),
      questions: [
        t("¿Prefieres celebrar tu cumpleaños en casa o fuera?", "Do you prefer celebrating your birthday at home or out?"),
        t("¿Qué cumpleaños de tu vida recuerdas más?", "Which birthday of your life do you remember most?"),
        t("¿Qué amigo nunca se olvida de felicitarte?", "Which friend never forgets to wish you happy birthday?"),
        t("¿Cuántas velas soplaste en tu último cumpleaños, o es un secreto?", "How many candles did you blow out on your last birthday, or is it a secret?"),
        t("¿Te acuerdas de los cumpleaños de tus amigos sin mirar el móvil?", "Do you remember your friends' birthdays without looking at your phone?"),
      ],
      starters: [t("Prefiero celebrarlo…", "I prefer to celebrate it…"), t("Recuerdo el cumpleaños de…", "I remember the birthday when…"), t("Nunca se olvida…", "… never forgets")],
    },
    {
      icon: "🏘️", title: t("Tu barrio", "Your neighbourhood"),
      questions: [
        t("¿Qué es lo mejor de tu barrio?", "What is the best thing about your neighbourhood?"),
        t("¿En qué tienda de tu barrio te conocen por tu nombre?", "In which shop in your neighbourhood do they know you by name?"),
        t("¿Conoces a la gente que vive en tu calle?", "Do you know the people who live on your street?"),
        t("¿Qué abrirías en tu barrio si tuvieras dinero?", "What would you open in your neighbourhood if you had the money?"),
        t("¿Qué ruido se oye en tu barrio por la mañana?", "What noise can you hear in your neighbourhood in the morning?"),
      ],
      starters: [t("Lo mejor es…", "The best thing is…"), t("Me conocen en…", "They know me at…"), t("Yo abriría…", "I would open…")],
    },
    {
      icon: "🎁", title: t("Los regalos", "Presents"),
      questions: [
        t("¿Qué regalo te hizo muy feliz este año?", "What present made you very happy this year?"),
        t("¿Haces regalos a mano alguna vez?", "Do you ever make presents by hand?"),
        t("¿Abres los regalos delante de la persona o después?", "Do you open presents in front of the person or later?"),
        t("¿Qué regalo guardas todavía aunque no lo usas?", "What present do you still keep even though you don't use it?"),
        t("¿A quién es difícil hacerle un regalo en tu familia?", "Who is difficult to buy a present for in your family?"),
      ],
      starters: [t("Me regalaron…", "I was given…"), t("Todavía guardo…", "I still keep…"), t("Es difícil regalarle a…", "It's hard to buy for…")],
    },
    {
      icon: "📻", title: t("La radio", "The radio"),
      questions: [
        t("¿En qué momento del día pones música o la radio?", "At what time of day do you put on music or the radio?"),
        t("¿Qué programa de radio escuchaba tu familia?", "What radio show did your family use to listen to?"),
        t("¿Prefieres escuchar música o personas que hablan?", "Do you prefer listening to music or to people talking?"),
        t("¿Llamarías a un programa de radio en directo?", "Would you call a live radio show?"),
        t("¿Qué canción pondrías tú si fueras locutor por un día?", "What song would you play if you were a radio host for a day?"),
      ],
      starters: [t("Pongo la radio cuando…", "I put the radio on when…"), t("Mi familia escuchaba…", "My family used to listen to…"), t("Yo pondría…", "I would play…")],
    },
    {
      icon: "🪴", title: t("Las plantas", "Plants"),
      questions: [
        t("¿Qué planta sobrevive en tu casa y cuál se murió?", "Which plant survives in your house and which one died?"),
        t("¿Quién riega las plantas cuando te vas de viaje?", "Who waters the plants when you go away?"),
        t("¿Le pones nombre a tus plantas?", "Do you give your plants names?"),
        t("¿Qué flor te gusta regalar o recibir?", "Which flower do you like giving or receiving?"),
        t("¿Prefieres un jardín grande o un balcón con plantas?", "Do you prefer a big garden or a balcony with plants?"),
      ],
      starters: [t("Sobrevive…, pero se murió…", "… survives, but … died"), t("Las riega…", "They are watered by…"), t("Prefiero…", "I prefer…")],
    },
  ],
};
