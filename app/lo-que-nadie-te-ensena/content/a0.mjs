// Lo que nadie te enseña · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Lo que nadie te enseña es solo el punto de partida: aprender solo, las plantas, la comida de la calle, las ventanas, los mapas y la radio. Tira el dado y habla de tu vida.", "What nobody teaches you is only the starting point: learning on your own, plants, street food, windows, maps and the radio. Roll the dice and talk about your life."),
  categorias: [
    {
      icon: "🧩", title: t("Aprender solo", "Learning on your own"),
      questions: [
        t("¿Qué canal de internet te enseña cosas útiles?", "Which internet channel teaches you useful things?"),
        t("¿Qué mueble de tu casa montaste tú solo?", "Which piece of furniture in your home did you put together yourself?"),
        t("¿Qué receta aprendes sin libro?", "Which recipe do you learn without a book?"),
        t("¿Qué palabra en inglés aprendes en la calle?", "Which English word do you learn in the street?"),
        t("¿Qué juego aprendes mirando a otras personas?", "Which game do you learn by watching other people?"),
      ],
      starters: [t("Aprendo solo a…", "I learn on my own to…"), t("Sin ayuda arreglo…", "Without help I fix…"), t("Miro videos de…", "I watch videos about…")],
    },
    {
      icon: "🌱", title: t("Las plantas", "Plants"),
      questions: [
        t("¿Qué planta tienes cerca de tu cama?", "Which plant do you have near your bed?"),
        t("¿Qué árbol grande hay en tu calle?", "Which big tree is there in your street?"),
        t("¿Qué flor compras para una persona querida?", "Which flower do you buy for someone dear?"),
        t("¿Quién riega las plantas en tu familia?", "Who waters the plants in your family?"),
        t("¿Qué fruta crece en el jardín de tus abuelos?", "Which fruit grows in your grandparents' garden?"),
      ],
      starters: [t("Cerca de mi cama hay…", "Near my bed there is…"), t("En mi calle hay un…", "In my street there is a…"), t("Compro…", "I buy…")],
    },
    {
      icon: "🌮", title: t("La comida de la calle", "Street food"),
      questions: [
        t("¿Qué merienda barata compras en la estación?", "Which cheap snack do you buy at the station?"),
        t("¿Dónde venden el mejor helado de tu barrio?", "Where do they sell the best ice cream in your neighbourhood?"),
        t("¿Qué snack salado venden en los partidos de tu equipo?", "Which salty snack do they sell at your team's matches?"),
        t("¿Qué puesto de comida visitas los sábados?", "Which food stall do you visit on Saturdays?"),
        t("¿Qué mercado de comida famoso del mundo quieres visitar?", "Which famous food market in the world do you want to visit?"),
      ],
      starters: [t("Después del trabajo compro…", "After work I buy…"), t("El mejor helado está en…", "The best ice cream is at…"), t("Quiero probar…", "I want to try…")],
    },
    {
      icon: "🪟", title: t("Las ventanas", "Windows"),
      questions: [
        t("¿Qué ventana de tu casa tiene la mejor luz por la tarde?", "Which window in your home has the best light in the afternoon?"),
        t("¿Qué ruido entra por tu ventana de noche?", "What noise comes in through your window at night?"),
        t("¿Qué ventana de tu casa abres primero?", "Which window in your home do you open first?"),
        t("¿Qué hay en la ventana de tu vecino?", "What is there in your neighbour's window?"),
        t("¿Qué vista de una ventana recuerdas de un viaje?", "Which window view do you remember from a trip?"),
      ],
      starters: [t("Por mi ventana veo…", "Through my window I see…"), t("De noche oigo…", "At night I hear…"), t("En un viaje vi…", "On a trip I saw…")],
    },
    {
      icon: "🗺️", title: t("Los mapas", "Maps"),
      questions: [
        t("¿Usas un mapa de papel o el mapa del móvil?", "Do you use a paper map or the map on your phone?"),
        t("¿Qué calle de tu ciudad no encuentras nunca?", "Which street in your city do you never find?"),
        t("¿Qué tienda usas como punto de encuentro con amigos?", "Which shop do you use as a meeting point with friends?"),
        t("¿Qué país grande del mapa quieres conocer?", "Which big country on the map do you want to visit?"),
        t("¿Qué lugar cerca de tu casa no conoces todavía?", "Which place near your home do you not know yet?"),
      ],
      starters: [t("Uso el mapa de…", "I use the map on…"), t("Pregunto a…", "I ask…"), t("Quiero conocer…", "I want to visit…")],
    },
    {
      icon: "📻", title: t("La radio", "The radio"),
      questions: [
        t("¿Qué escuchas en el coche por la mañana?", "What do you listen to in the car in the morning?"),
        t("¿Qué programa de radio escuchaban tus padres?", "Which radio programme did your parents listen to?"),
        t("¿Qué voz de la radio te gusta mucho?", "Which radio voice do you like a lot?"),
        t("¿Qué podcast escuchas mientras cocinas?", "Which podcast do you listen to while you cook?"),
        t("¿Qué canción suena mucho en la radio ahora?", "Which song is on the radio a lot now?"),
      ],
      starters: [t("En el coche escucho…", "In the car I listen to…"), t("Mis padres escuchaban…", "My parents listened to…"), t("Ahora suena…", "Now they play…")],
    },
  ],
};
