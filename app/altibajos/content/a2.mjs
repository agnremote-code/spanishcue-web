// Altibajos · A2: general life topics, open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar y comparar: una mala racha, ponerse enfermo, los videojuegos, hacer las paces, los viajes en coche y el fin de año.", "Six topics to tell and compare: a bad patch, getting ill, video games, making up, car trips and the end of the year."),
  categorias: [
    {
      icon: "🎢", title: t("Una mala racha", "A bad patch"),
      questions: [
        t("¿Qué semana de este año salió todo al revés?", "Which week this year did everything go wrong?"),
        t("¿Qué pequeña cosa te ayudó a salir de una mala época?", "Which small thing helped you get out of a bad time?"),
        t("¿Quién estuvo a tu lado la última vez que lo pasaste mal?", "Who was by your side the last time you had a hard time?"),
        t("¿Qué haces para no quedarte en la cama cuando estás desanimado?", "What do you do so as not to stay in bed when you feel down?"),
        t("¿Cómo te das cuenta de que una mala racha ya terminó?", "How do you realise that a bad patch is over?"),
      ],
      starters: [t("Esa semana todo salió…", "That week everything went…"), t("Me ayudó mucho…", "What helped me a lot was…"), t("Me doy cuenta porque…", "I realise because…")],
    },
    {
      icon: "🤒", title: t("Ponerse enfermo", "Getting ill"),
      questions: [
        t("¿Qué remedio casero usaba tu familia contra el resfriado?", "Which home remedy did your family use against colds?"),
        t("¿Cómo te cuidas cuando vives solo y te enfermas?", "How do you look after yourself when you live alone and get ill?"),
        t("¿Qué series o películas miras cuando estás en cama con fiebre?", "Which series or films do you watch when you are in bed with a fever?"),
        t("¿Vas a trabajar con gripe o te quedas en casa?", "Do you go to work with flu or stay at home?"),
        t("¿Qué comida te preparaban de niño cuando estabas enfermo?", "What food did they make you as a child when you were ill?"),
      ],
      starters: [t("En mi familia usaban…", "In my family they used…"), t("Cuando tengo fiebre miro…", "When I have a fever I watch…"), t("De niño me preparaban…", "As a child they made me…")],
    },
    {
      icon: "🎮", title: t("Los videojuegos", "Video games"),
      questions: [
        t("¿A qué videojuego jugabas durante horas de adolescente?", "Which video game did you play for hours as a teenager?"),
        t("¿Qué aplicación de juegos abres en el metro o el autobús?", "Which game app do you open on the metro or the bus?"),
        t("¿Con qué hermano o primo jugabas a videojuegos?", "Which brother, sister or cousin did you play video games with?"),
        t("¿Qué personaje de videojuego te gustaría ser por un día?", "Which video game character would you like to be for a day?"),
        t("¿Qué piensas de los adultos que juegan todas las noches?", "What do you think of adults who play every night?"),
      ],
      starters: [t("De adolescente jugaba a…", "As a teenager I played…"), t("Ahora juego a…", "Now I play…"), t("Me gustaría ser…", "I would like to be…")],
    },
    {
      icon: "🤝", title: t("Hacer las paces", "Making up"),
      questions: [
        t("¿Cuánto tiempo tardas en hablar otra vez con alguien después de una pelea?", "How long does it take you to talk to someone again after a fight?"),
        t("¿Quién suele dar el primer paso para reconciliarse en tu familia?", "Who usually takes the first step to make up in your family?"),
        t("¿Qué gesto usas para hacer las paces sin palabras?", "Which gesture do you use to make up without words?"),
        t("¿A quién llamaste para hacer las paces la última vez?", "Who did you call to make up the last time?"),
        t("¿Qué frase te cuesta decir cuando te equivocas con alguien?", "Which phrase is hard for you to say when you are wrong with someone?"),
      ],
      starters: [t("Normalmente tardo…", "I usually take…"), t("El primer paso lo da…", "The first step is taken by…"), t("Me cuesta decir…", "I find it hard to say…")],
    },
    {
      icon: "🚗", title: t("Los viajes en coche", "Car trips"),
      questions: [
        t("¿Qué viaje en coche con tu familia terminó en pelea?", "Which car trip with your family ended in an argument?"),
        t("¿Quién elige la música cuando viajan en coche con amigos?", "Who chooses the music when you travel by car with friends?"),
        t("¿Qué comida llevas para un viaje de cinco horas por carretera?", "What food do you take for a five-hour road trip?"),
        t("¿Qué juego hacían en el coche para no aburrirse?", "Which game did you play in the car so as not to get bored?"),
        t("¿Qué ruta por carretera te gustaría hacer algún día?", "Which road trip route would you like to do one day?"),
      ],
      starters: [t("Recuerdo un viaje a…", "I remember a trip to…"), t("La música la elige…", "The music is chosen by…"), t("Me gustaría recorrer…", "I would like to drive along…")],
    },
    {
      icon: "🎆", title: t("El fin de año", "The end of the year"),
      questions: [
        t("¿Qué costumbre para recibir el año nuevo hay en tu país?", "Which custom for welcoming the new year is there in your country?"),
        t("¿Qué cenan en tu país la última noche del año?", "What do people in your country eat on the last night of the year?"),
        t("¿Qué cambio importante te trajo este año?", "Which important change did this year bring you?"),
        t("¿Qué recuerdo de este año guardarías en una caja?", "Which memory from this year would you keep in a box?"),
        t("¿Qué te gustaría dejar atrás antes de que empiece el año próximo?", "What would you like to leave behind before next year begins?"),
      ],
      starters: [t("En mi país se suele…", "In my country people usually…"), t("Este año me trajo…", "This year brought me…"), t("Quiero dejar atrás…", "I want to leave behind…")],
    },
  ],
};
