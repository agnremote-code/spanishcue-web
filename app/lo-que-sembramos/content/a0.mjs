// Lo que sembramos · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Lo que sembramos es solo el punto de partida: las plantas, el pan, los zapatos, la lluvia, las fotos y los vecinos. Planta una semilla y habla de tu vida.", "What we sow is only the starting point: plants, bread, shoes, rain, photos and neighbours. Plant a seed and talk about your life."),
  categorias: [
    {
      icon: "🌱", title: t("Las plantas", "Plants"),
      questions: [
        t("¿Qué planta crece rápido en tu salón?", "Which plant grows fast in your living room?"),
        t("¿Tu planta favorita está en la ventana o en el balcón?", "Is your favourite plant by the window or on the balcony?"),
        t("¿Qué planta se te murió por falta de agua?", "Which plant of yours died from lack of water?"),
        t("¿Prefieres los cactus o las plantas con flores?", "Do you prefer cacti or flowering plants?"),
        t("¿Qué planta tenía tu madre en la cocina?", "What plant did your mother have in the kitchen?"),
      ],
      starters: [t("En mi salón crece…", "In my living room there grows…"), t("Prefiero las plantas…", "I prefer plants…"), t("Se me murió…", "… died on me")],
    },
    {
      icon: "🥖", title: t("El pan", "Bread"),
      questions: [
        t("¿Comes pan con semillas de girasol?", "Do you eat bread with sunflower seeds?"),
        t("¿Qué haces con el pan duro de ayer?", "What do you do with yesterday's stale bread?"),
        t("¿Comes pan con todas las comidas?", "Do you eat bread with every meal?"),
        t("¿Con qué untas el pan por la mañana?", "What do you spread on your bread in the morning?"),
        t("¿Te comes la punta del pan camino a casa?", "Do you eat the end of the loaf on the way home?"),
      ],
      starters: [t("El pan duro lo uso para…", "I use stale bread for…"), t("Por la mañana unto el pan con…", "In the morning I spread my bread with…"), t("Hago pan en casa…", "I make bread at home…")],
    },
    {
      icon: "👟", title: t("Los zapatos", "Shoes"),
      questions: [
        t("¿Qué zapatos te hacen daño después de una boda?", "Which shoes hurt you after a wedding?"),
        t("¿Quién de tu familia tiene los pies más grandes?", "Who in your family has the biggest feet?"),
        t("¿Cuánto tiempo te duran unas zapatillas?", "How long does a pair of trainers last you?"),
        t("¿Limpias tus zapatos a menudo?", "Do you clean your shoes often?"),
        t("¿Andas descalzo en la playa o en el césped?", "Do you walk barefoot on the beach or on the grass?"),
      ],
      starters: [t("Me hacen daño…", "… hurt me"), t("En la playa ando…", "On the beach I walk…"), t("Los pies más grandes los tiene…", "The one with the biggest feet is…")],
    },
    {
      icon: "🌧️", title: t("La lluvia", "Rain"),
      questions: [
        t("¿Compartes paraguas con desconocidos en la parada del autobús?", "Do you share your umbrella with strangers at the bus stop?"),
        t("¿Qué mes llueve más donde vives?", "Which month does it rain most where you live?"),
        t("¿Sales a caminar cuando llueve?", "Do you go out for a walk when it rains?"),
        t("¿Duermes mejor cuando llueve fuera?", "Do you sleep better when it's raining outside?"),
        t("¿Saltabas en los charcos de pequeño?", "Did you jump in puddles when you were little?"),
      ],
      starters: [t("En la parada del autobús…", "At the bus stop…"), t("Llueve más en…", "It rains most in…"), t("Con lluvia duermo…", "When it rains I sleep…")],
    },
    {
      icon: "📸", title: t("Las fotos", "Photos"),
      questions: [
        t("¿Borras fotos del móvil cada mes?", "Do you delete photos from your phone every month?"),
        t("¿Con quién sales abrazado en una foto antigua?", "Who are you hugging in an old photo?"),
        t("¿Qué foto tienes en la pared de tu casa?", "What photo do you have on the wall at home?"),
        t("¿Qué cara pones en las fotos de grupo?", "What face do you make in group photos?"),
        t("¿Imprimes fotos en papel?", "Do you print photos on paper?"),
      ],
      starters: [t("En las fotos de grupo pongo…", "In group photos I make…"), t("En una foto antigua salgo con…", "In an old photo I am with…"), t("En la pared tengo…", "On the wall I have…")],
    },
    {
      icon: "🏠", title: t("Los vecinos", "Neighbours"),
      questions: [
        t("¿Riegas las plantas de un vecino en vacaciones?", "Do you water a neighbour's plants during the holidays?"),
        t("¿Pides sal o azúcar a tus vecinos?", "Do you ask your neighbours for salt or sugar?"),
        t("¿Qué vecino tuyo es muy simpático?", "Which of your neighbours is very friendly?"),
        t("¿Tus vecinos tienen perro o gato?", "Do your neighbours have a dog or a cat?"),
        t("¿Charlas con tus vecinos en la escalera?", "Do you chat with your neighbours on the stairs?"),
      ],
      starters: [t("Mi vecino más simpático es…", "My friendliest neighbour is…"), t("A mis vecinos les pido…", "I ask my neighbours for…"), t("Mis vecinos tienen…", "My neighbours have…")],
    },
  ],
};
