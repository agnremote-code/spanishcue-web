// Encrucijadas · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Encrucijadas es solo el punto de partida: elegir, el arroz, los espejos, los viernes, las escaleras y la nieve. Elige un camino y habla de tu vida.", "Crossroads is only the starting point: choosing, rice, mirrors, Fridays, stairs and snow. Choose a path and talk about your life."),
  categorias: [
    {
      icon: "🪧", title: t("Elegir", "Choosing"),
      questions: [
        t("¿Qué eliges para cenar un día de mucho trabajo?", "What do you choose for dinner on a very busy day?"),
        t("¿Quién elige la película en tu casa?", "Who chooses the film in your house?"),
        t("¿Qué color eliges para una camiseta nueva?", "What colour do you choose for a new T-shirt?"),
        t("¿Cuánto tiempo tardas en elegir un plato en un menú largo?", "How long does it take you to choose a dish from a long menu?"),
        t("¿Qué asiento eliges en el cine?", "Which seat do you choose at the cinema?"),
      ],
      starters: [t("Normalmente elijo…", "I usually choose…"), t("En mi casa elige…", "In my house … chooses"), t("Tardo mucho porque…", "It takes me a long time because…")],
    },
    {
      icon: "🍚", title: t("El arroz", "Rice"),
      questions: [
        t("¿Cuántas veces por semana comes arroz?", "How many times a week do you eat rice?"),
        t("¿Con qué comes el arroz: huevo, pollo o verduras?", "What do you eat rice with: egg, chicken or vegetables?"),
        t("¿Quién hace el mejor arroz de tu familia?", "Who makes the best rice in your family?"),
        t("¿Qué arroz de tu país le das a probar a un extranjero?", "Which rice dish from your country do you give a foreigner to try?"),
        t("¿Comes el arroz con tenedor, con cuchara o con palillos?", "Do you eat rice with a fork, a spoon or chopsticks?"),
      ],
      starters: [t("Como arroz…", "I eat rice…"), t("El mejor arroz lo hace…", "The best rice is made by…"), t("Recomiendo…", "I recommend…")],
    },
    {
      icon: "🪞", title: t("Los espejos", "Mirrors"),
      questions: [
        t("¿Para qué usas un espejo además de peinarte?", "What do you use a mirror for, apart from doing your hair?"),
        t("¿Qué haces primero cuando te miras al espejo por la mañana?", "What do you do first when you look in the mirror in the morning?"),
        t("¿Te gusta tu cara en las fotos o en el espejo?", "Do you like your face better in photos or in the mirror?"),
        t("¿Qué espejo de tu casa tiene la mejor luz?", "Which mirror in your house has the best light?"),
        t("¿Cuánto tiempo pasas delante del espejo antes de salir?", "How much time do you spend in front of the mirror before going out?"),
      ],
      starters: [t("En mi casa hay…", "In my house there are…"), t("Por la mañana yo…", "In the morning I…"), t("Paso … minutos", "I spend … minutes")],
    },
    {
      icon: "🎉", title: t("Los viernes", "Fridays"),
      questions: [
        t("¿Qué haces al salir del trabajo un viernes?", "What do you do when you leave work on a Friday?"),
        t("¿Qué pides para cenar el viernes por la noche?", "What do you order for dinner on Friday night?"),
        t("¿Con qué amigos quedas al final de la semana?", "Which friends do you meet at the end of the week?"),
        t("¿Qué ropa te pones un viernes por la tarde?", "What clothes do you wear on a Friday afternoon?"),
        t("¿Qué momento del viernes esperas toda la semana?", "Which moment of Friday do you wait for all week?"),
      ],
      starters: [t("Los viernes termino a las…", "On Fridays I finish at…"), t("Los viernes ceno…", "On Fridays I have … for dinner"), t("Me gusta más…", "I like … most")],
    },
    {
      icon: "🪜", title: t("Las escaleras", "Stairs"),
      questions: [
        t("¿Cuántos escalones tiene la entrada de tu edificio?", "How many steps are there at the entrance to your building?"),
        t("¿Prefieres las escaleras o el ascensor en un edificio alto?", "Do you prefer the stairs or the lift in a tall building?"),
        t("¿Subes las escaleras de dos en dos?", "Do you go up the stairs two at a time?"),
        t("¿Qué escalera famosa de una ciudad conoces?", "Which famous staircase in a city do you know?"),
        t("¿Dónde te sientas con amigos: en un banco o en unos escalones?", "Where do you sit with friends: on a bench or on some steps?"),
      ],
      starters: [t("Vivo en el piso…", "I live on the … floor"), t("Prefiero…", "I prefer…"), t("Conozco…", "I know…")],
    },
    {
      icon: "❄️", title: t("La nieve", "Snow"),
      questions: [
        t("¿Qué edad tenías la primera vez que tocaste la nieve?", "How old were you the first time you touched snow?"),
        t("¿Qué ciudad nevada te gustaría visitar?", "Which snowy city would you like to visit?"),
        t("¿Qué te gusta hacer en la nieve: esquiar, caminar o mirar?", "What do you like doing in the snow: skiing, walking or watching?"),
        t("¿Qué te pones en los pies para caminar sobre la nieve?", "What do you put on your feet to walk on snow?"),
        t("¿Prefieres un muñeco de nieve o una guerra de bolas de nieve?", "Do you prefer a snowman or a snowball fight?"),
      ],
      starters: [t("La primera vez…", "The first time…"), t("En mi ciudad…", "In my city…"), t("Necesito…", "I need…")],
    },
  ],
};
