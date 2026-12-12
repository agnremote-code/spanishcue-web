// Lo que nadie te enseña · A1: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida diaria: lo que aprendiste en casa, los mercados, las plantas, los juguetes de niño, las cartas y los dulces. Tira el dado y cuenta.", "Six everyday topics: what you learned at home, markets, plants, childhood toys, letters and sweets. Roll the dice and tell."),
  categorias: [
    {
      icon: "🏡", title: t("Lo que aprendiste en casa", "What you learned at home"),
      questions: [
        t("¿Qué cosa de la casa te enseñó tu madre?", "What household thing did your mother teach you?"),
        t("¿Qué regla de tu casa todavía respetas?", "Which rule from your home do you still follow?"),
        t("¿Qué comida aprendiste a hacer mirando a tu familia?", "Which dish did you learn to make by watching your family?"),
        t("¿Qué consejo de tu padre recuerdas?", "Which piece of advice from your father do you remember?"),
        t("¿Qué cosa no te enseñaron en casa?", "What were you not taught at home?"),
      ],
      starters: [t("Mi madre me enseñó a…", "My mother taught me to…"), t("En mi casa la regla era…", "At home the rule was…"), t("Nadie me enseñó a…", "Nobody taught me to…")],
    },
    {
      icon: "🧺", title: t("Mercados y tiendas", "Markets and shops"),
      questions: [
        t("¿Qué puesto del mercado visitas primero?", "Which market stall do you visit first?"),
        t("¿Qué vendedor del mercado te cae muy bien?", "Which market seller do you really like?"),
        t("¿Qué vendedor conoces por su nombre?", "Which shopkeeper do you know by name?"),
        t("¿Cómo es un mercado típico en tu país?", "What is a typical market like in your country?"),
        t("¿Qué día haces las compras grandes?", "Which day do you do the big shopping?"),
      ],
      starters: [t("En el mercado compro…", "At the market I buy…"), t("Me gusta la tienda de…", "I like the shop of…"), t("Conozco a…", "I know…")],
    },
    {
      icon: "🌱", title: t("Las plantas", "Plants"),
      questions: [
        t("¿Qué planta se muere siempre en tu casa?", "Which plant always dies in your home?"),
        t("¿Quién cuida las plantas en tu familia?", "Who looks after the plants in your family?"),
        t("¿Qué flor compras para un cumpleaños?", "Which flower do you buy for a birthday?"),
        t("¿Qué planta regalas a un amigo?", "Which plant do you give to a friend?"),
        t("¿Qué fruta te gustaría cultivar?", "Which fruit would you like to grow?"),
      ],
      starters: [t("En mi casa hay…", "At home there are…"), t("Las plantas las cuida…", "The plants are looked after by…"), t("Me gustaría cultivar…", "I would like to grow…")],
    },
    {
      icon: "🧸", title: t("Los juguetes de niño", "Childhood toys"),
      questions: [
        t("¿Cuál era tu juguete preferido de pequeño?", "What was your favourite toy as a child?"),
        t("¿Quién te regaló tu primer juguete importante?", "Who gave you your first important toy?"),
        t("¿Con qué jugabas en la calle?", "What did you play with in the street?"),
        t("¿Qué juguete de niño le regalas a un niño hoy?", "Which childhood toy would you give a child today?"),
        t("¿Qué juguete de hoy te parece muy raro?", "Which toy of today seems very strange to you?"),
      ],
      starters: [t("Mi juguete preferido era…", "My favourite toy was…"), t("Todavía guardo…", "I still keep…"), t("En la calle jugaba con…", "In the street I played with…")],
    },
    {
      icon: "💌", title: t("Cartas y postales", "Letters and postcards"),
      questions: [
        t("¿Qué carta de amor o de amistad recuerdas?", "Which love letter or friendship letter do you remember?"),
        t("¿Qué postal bonita recibiste alguna vez?", "What nice postcard did you ever receive?"),
        t("¿A quién le mandas una postal desde la playa?", "Who do you send a postcard to from the beach?"),
        t("¿Dónde guardas las cartas importantes?", "Where do you keep important letters?"),
        t("¿Qué tarjeta de cumpleaños no olvidas?", "Which birthday card do you not forget?"),
      ],
      starters: [t("Mi última carta fue para…", "My last letter was for…"), t("Le escribiría a…", "I would write to…"), t("Guardo las cartas en…", "I keep letters in…")],
    },
    {
      icon: "🍬", title: t("Los dulces", "Sweets"),
      questions: [
        t("¿Qué dulce te prepara tu abuela?", "Which sweet does your grandmother make for you?"),
        t("¿Qué postre prepara tu familia en Navidad?", "Which dessert does your family make at Christmas?"),
        t("¿Qué dulce de tu país lleva miel o dulce de leche?", "Which sweet from your country has honey or dulce de leche?"),
        t("¿Qué dulce de otro país quieres probar?", "Which sweet from another country do you want to try?"),
        t("¿Qué dulce te parece demasiado dulce?", "Which sweet seems too sweet to you?"),
      ],
      starters: [t("De niño comía…", "As a child I ate…"), t("Recomiendo…", "I recommend…"), t("No me gusta nada…", "I don't like … at all.")],
    },
  ],
};
