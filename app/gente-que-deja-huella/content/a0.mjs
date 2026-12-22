// Gente que deja huella · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Gente que deja huella es solo el punto de partida: personas importantes, el helado, el sol, tu escritorio, la ducha y los saludos. Abre un sello y habla de tu vida.", "People who leave a mark is only the starting point: important people, ice cream, the sun, your desk, the shower and greetings. Open a stamp and talk about your life."),
  categorias: [
    {
      icon: "🫶", title: t("Personas importantes", "Important people"),
      questions: [
        t("¿Quién te enseña a cocinar tu primer plato?", "Who teaches you to cook your first dish?"),
        t("¿Qué vecino mayor te ayudaba de pequeño?", "Which older neighbour helped you when you were little?"),
        t("¿Qué persona te regaló tu primer libro?", "Which person gave you your first book?"),
        t("¿Quién te llevaba de la mano al colegio?", "Who used to walk you to school holding your hand?"),
        t("¿Qué persona de tu barrio saluda a todo el mundo?", "Which person in your neighbourhood says hello to everyone?"),
      ],
      starters: [t("Una persona importante es…", "An important person is…"), t("Llamo a…", "I call…"), t("Recuerdo a…", "I remember…")],
    },
    {
      icon: "🍦", title: t("El helado", "Ice cream"),
      questions: [
        t("¿Quién te compraba helado los veranos de niño?", "Who bought you ice cream in the summers when you were a child?"),
        t("¿Prefieres el helado en cono o en vaso?", "Do you prefer ice cream in a cone or in a cup?"),
        t("¿Con quién tomas helado en el parque?", "Who do you have ice cream with in the park?"),
        t("¿Qué helado de colores pedías de pequeño?", "Which colourful ice cream did you order as a child?"),
        t("¿Qué sabor de helado raro quieres probar?", "Which strange ice cream flavour do you want to try?"),
      ],
      starters: [t("Mi sabor favorito es…", "My favourite flavour is…"), t("Prefiero…", "I prefer…"), t("Quiero probar…", "I want to try…")],
    },
    {
      icon: "☀️", title: t("El sol", "The sun"),
      questions: [
        t("¿Qué haces en un día de mucho sol?", "What do you do on a very sunny day?"),
        t("¿Dónde tomas el sol los domingos?", "Where do you sit in the sun on Sundays?"),
        t("¿Tu habitación tiene sol por la mañana o por la tarde?", "Does your bedroom get sun in the morning or in the afternoon?"),
        t("¿Qué calle de tu ciudad tiene sol todo el día?", "Which street in your city gets sun all day?"),
        t("¿Prefieres un día de sol o un día nublado?", "Do you prefer a sunny day or a cloudy day?"),
      ],
      starters: [t("Con sol, yo…", "When it is sunny, I…"), t("Mi habitación tiene sol…", "My bedroom gets sun…"), t("Prefiero…", "I prefer…")],
    },
    {
      icon: "🗂️", title: t("Tu escritorio", "Your desk"),
      questions: [
        t("¿Qué cosas hay ahora en tu escritorio?", "What things are on your desk now?"),
        t("¿Tu mesa de trabajo está ordenada o desordenada?", "Is your work table tidy or messy?"),
        t("¿Qué foto o dibujo tienes cerca de tu mesa?", "Which photo or drawing do you have near your table?"),
        t("¿Dónde estudias mejor: en la cocina, la cama o una mesa?", "Where do you study best: in the kitchen, in bed or at a table?"),
        t("¿Qué planta o taza tienes al lado del ordenador?", "Which plant or mug do you have next to your computer?"),
      ],
      starters: [t("En mi escritorio hay…", "On my desk there is…"), t("Trabajo en…", "I work at…"), t("Cerca de mi mesa tengo…", "Near my table I have…")],
    },
    {
      icon: "🚿", title: t("La ducha", "The shower"),
      questions: [
        t("¿Piensas en tu día mientras te duchas?", "Do you think about your day while you shower?"),
        t("¿Quién usa más tiempo el baño en tu casa?", "Who spends the most time in the bathroom at your home?"),
        t("¿Ducha rápida de dos minutos o ducha larga de veinte?", "A quick two-minute shower or a long twenty-minute one?"),
        t("¿Prefieres agua muy caliente o agua tibia?", "Do you prefer very hot water or warm water?"),
        t("¿Qué ideas buenas tienes en la ducha?", "What good ideas do you have in the shower?"),
      ],
      starters: [t("Me ducho…", "I shower…"), t("En la ducha canto…", "In the shower I sing…"), t("Prefiero el agua…", "I prefer the water…")],
    },
    {
      icon: "👋", title: t("Los saludos", "Greetings"),
      questions: [
        t("¿Abrazas a tus amigos cuando los ves en la calle?", "Do you hug your friends when you see them in the street?"),
        t("¿Cuántos besos dan para saludar en tu país?", "How many kisses do people give to say hello in your country?"),
        t("¿Qué dices al entrar en una tienda?", "What do you say when you walk into a shop?"),
        t("¿Qué palabra usas para decir hola por mensaje?", "Which word do you use to say hello in a message?"),
        t("¿Qué saludo de otro país te parece simpático?", "Which greeting from another country seems nice to you?"),
      ],
      starters: [t("Saludo con…", "I say hello with…"), t("En mi país damos…", "In my country we give…"), t("Al entrar digo…", "When I walk in I say…")],
    },
  ],
};
