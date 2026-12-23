// Volver a casa · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Volver a casa es solo el punto de partida: tu casa, la luz, el picante, el viento, los primos y el chocolate. Elige un destino y habla de tu vida.", "Coming home is only the starting point: your home, light, spicy food, wind, cousins and chocolate. Choose a destination and talk about your life."),
  categorias: [
    {
      icon: "🏡", title: t("Volver a casa", "Coming home"),
      questions: [
        t("¿Dónde dejas las llaves y el abrigo al entrar?", "Where do you leave your keys and coat when you come in?"),
        t("¿Quién te abre la puerta cuando vuelves de viaje?", "Who opens the door for you when you come back from a trip?"),
        t("¿Qué zapatillas o pantuflas usas dentro de tu piso?", "Which slippers do you wear inside your flat?"),
        t("¿Qué canción pones en el camino de vuelta del trabajo?", "Which song do you play on the way back from work?"),
        t("¿Qué comida te espera en casa de tu madre?", "What food waits for you at your mother's house?"),
      ],
      starters: [t("Cuando llego, yo…", "When I arrive, I…"), t("En casa me pongo…", "At home I put on…"), t("Me espera…", "… is waiting for me")],
    },
    {
      icon: "💡", title: t("La luz", "Light"),
      questions: [
        t("¿Te gusta trabajar con luz natural o con lámpara?", "Do you like working with natural light or with a lamp?"),
        t("¿Por qué ventana entra el sol de la tarde en tu piso?", "Through which window does the afternoon sun come into your flat?"),
        t("¿Qué color de bombilla prefieres para tu salón?", "What colour of light bulb do you prefer for your living room?"),
        t("¿Qué haces cuando se va la luz en tu barrio?", "What do you do when the power goes out in your neighbourhood?"),
        t("¿A qué hora enciendes las luces en invierno?", "What time do you turn the lights on in winter?"),
      ],
      starters: [t("Prefiero la luz…", "I prefer … light"), t("Mi habitación tiene…", "My room has…"), t("Cuando no hay luz…", "When there is no power…")],
    },
    {
      icon: "🌶️", title: t("El picante", "Spicy food"),
      questions: [
        t("¿Cuánto picante puedes comer sin llorar?", "How much spicy food can you eat without crying?"),
        t("¿Qué frasco de salsa roja nunca falta en tu nevera?", "Which jar of red sauce is never missing from your fridge?"),
        t("¿Quién de tu familia come más picante?", "Who in your family eats the most spicy food?"),
        t("¿Qué bebes cuando la comida pica demasiado?", "What do you drink when the food is too spicy?"),
        t("¿Con qué platos de tu país usan chile o ají?", "Which dishes from your country use chilli?"),
      ],
      starters: [t("Para mí, el picante…", "For me, spicy food…"), t("Siempre tengo…", "I always have…"), t("Cuando pica, bebo…", "When it's spicy, I drink…")],
    },
    {
      icon: "🌬️", title: t("El viento", "Wind"),
      questions: [
        t("¿Te gustan los días de mucho viento?", "Do you like very windy days?"),
        t("¿Qué ruido hace el viento en tu ventana?", "What noise does the wind make at your window?"),
        t("¿Qué se vuela cuando hay viento en tu balcón?", "What blows away when it's windy on your balcony?"),
        t("¿Tu ciudad es ventosa en primavera?", "Is your city windy in spring?"),
        t("¿Volabas cometas con el viento de niño?", "Did you fly kites in the wind as a child?"),
      ],
      starters: [t("El viento me…", "The wind makes me…"), t("En mi ciudad…", "In my city…"), t("De niño…", "As a child…")],
    },
    {
      icon: "👫", title: t("Los primos", "Cousins"),
      questions: [
        t("¿Qué primo vive más lejos de ti?", "Which cousin lives furthest from you?"),
        t("¿Con qué primo jugabas más de pequeño?", "Which cousin did you play with most when you were little?"),
        t("¿Dónde viven tus primos ahora?", "Where do your cousins live now?"),
        t("¿Qué primo te enseñó un juego o una palabrota?", "Which cousin taught you a game or a swear word?"),
        t("¿Cuándo ves a tus primos durante el año?", "When do you see your cousins during the year?"),
      ],
      starters: [t("Tengo … primos", "I have … cousins"), t("Mi primo favorito…", "My favourite cousin…"), t("Los veo en…", "I see them at…")],
    },
    {
      icon: "🍫", title: t("El chocolate", "Chocolate"),
      questions: [
        t("¿Qué marca de tabletas de chocolate compras en el súper?", "Which brand of chocolate bars do you buy at the supermarket?"),
        t("¿Con churros, galletas o pan acompañas una taza de chocolate?", "Do you have a cup of hot chocolate with churros, biscuits or bread?"),
        t("¿Dónde escondes el chocolate en tu casa?", "Where do you hide the chocolate in your home?"),
        t("¿A quién le regalas chocolate?", "Who do you give chocolate to?"),
        t("¿Cuánto chocolate comes en una semana normal?", "How much chocolate do you eat in a normal week?"),
      ],
      starters: [t("Me gusta el chocolate…", "I like … chocolate"), t("Lo escondo en…", "I hide it in…"), t("Regalo chocolate a…", "I give chocolate to…")],
    },
  ],
};
