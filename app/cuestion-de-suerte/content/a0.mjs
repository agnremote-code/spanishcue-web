// Cuestión de suerte · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("La suerte es solo el punto de partida: tus zapatos, el cielo de noche, el almuerzo, la tele y los domingos de lluvia. Abre una galleta de la fortuna y habla de tu vida.", "Luck is only the starting point: your shoes, the night sky, lunch, TV and rainy Sundays. Open a fortune cookie and talk about your life."),
  categorias: [
    {
      icon: "🍀", title: t("La suerte", "Luck"),
      questions: [
        t("¿Qué número aparece mucho en tu vida?", "Which number appears a lot in your life?"),
        t("¿Qué cosa te trae mala suerte, según tu abuela?", "What brings you bad luck, according to your grandmother?"),
        t("¿Qué haces para tener suerte antes de un viaje?", "What do you do to have luck before a trip?"),
        t("¿Qué juego de cartas o dados te sale bien?", "Which card or dice game goes well for you?"),
        t("¿Qué ropa interior o calcetines usas para la suerte?", "Which underwear or socks do you wear for luck?"),
      ],
      starters: [t("Mi número es…", "My number is…"), t("Mi abuela dice que…", "My grandmother says that…"), t("Tengo suerte cuando…", "I'm lucky when…")],
    },
    {
      icon: "👟", title: t("Los zapatos", "Shoes"),
      questions: [
        t("¿Qué zapatos viejos no quieres tirar?", "Which old shoes don't you want to throw away?"),
        t("¿Qué zapatos te duelen pero te encantan?", "Which shoes hurt but you love them?"),
        t("¿Limpias tus zapatos o los dejas sucios?", "Do you clean your shoes or leave them dirty?"),
        t("¿Qué color de zapatos no te pones nunca?", "Which colour of shoes do you never wear?"),
        t("¿Quién de tu familia tiene los pies más grandes?", "Who in your family has the biggest feet?"),
      ],
      starters: [t("Tengo unos zapatos…", "I have some shoes…"), t("Nunca me pongo…", "I never wear…"), t("En casa yo…", "At home I…")],
    },
    {
      icon: "🌙", title: t("El cielo de noche", "The night sky"),
      questions: [
        t("¿La luna te parece bonita o te da igual?", "Do you find the moon beautiful or don't you care?"),
        t("¿Duermes con la persiana abierta o cerrada?", "Do you sleep with the blind open or closed?"),
        t("¿Qué estrella o planeta sabes encontrar?", "Which star or planet can you find?"),
        t("¿Prefieres el amanecer o la noche estrellada?", "Do you prefer sunrise or a starry night?"),
        t("¿Qué pájaro o animal oyes cuando oscurece?", "Which bird or animal do you hear when it gets dark?"),
      ],
      starters: [t("La luna…", "The moon…"), t("Prefiero…", "I prefer…"), t("De noche oigo…", "At night I hear…")],
    },
    {
      icon: "🥪", title: t("El almuerzo", "Lunch"),
      questions: [
        t("¿Qué bocadillo o sándwich te sale muy bien?", "Which sandwich do you make really well?"),
        t("¿Comes el almuerzo frente al ordenador?", "Do you eat lunch in front of the computer?"),
        t("¿Qué plato de almuerzo te recuerda a tu madre?", "Which lunch dish reminds you of your mother?"),
        t("¿Prefieres un almuerzo grande o una cena grande?", "Do you prefer a big lunch or a big dinner?"),
        t("¿Dónde almorzabas cuando ibas al colegio?", "Where did you have lunch when you went to school?"),
      ],
      starters: [t("Me sale bien…", "I'm good at making…"), t("Normalmente como…", "I usually eat…"), t("De niño almorzaba…", "As a child I had lunch…")],
    },
    {
      icon: "📺", title: t("La tele", "TV"),
      questions: [
        t("¿Qué dibujos animados veías los sábados?", "Which cartoons did you watch on Saturdays?"),
        t("¿Duermes con la tele encendida?", "Do you sleep with the TV on?"),
        t("¿Qué concurso de la tele te gusta mirar?", "Which TV game show do you like to watch?"),
        t("¿Ves las noticias en la tele o en el móvil?", "Do you watch the news on TV or on your phone?"),
        t("¿Qué serie de la tele ves con tu madre o tu padre?", "Which TV series do you watch with your mother or father?"),
      ],
      starters: [t("De niño veía…", "As a child I watched…"), t("Me gusta mirar…", "I like watching…"), t("Las noticias las veo…", "I watch the news…")],
    },
    {
      icon: "🌧️", title: t("Domingos de lluvia", "Rainy Sundays"),
      questions: [
        t("¿Qué te pones en los pies un domingo de lluvia?", "What do you put on your feet on a rainy Sunday?"),
        t("¿Qué sopa preparas cuando llueve?", "Which soup do you make when it rains?"),
        t("¿Qué película miras en el sofá cuando llueve?", "Which film do you watch on the sofa when it rains?"),
        t("¿Te mojas sin paraguas o corres?", "Do you get wet without an umbrella or do you run?"),
        t("¿Qué ruido hace la lluvia en tu ventana?", "What noise does the rain make on your window?"),
      ],
      starters: [t("Cuando llueve…", "When it rains…"), t("Preparo…", "I make…"), t("Me quedo en…", "I stay in…")],
    },
  ],
};
