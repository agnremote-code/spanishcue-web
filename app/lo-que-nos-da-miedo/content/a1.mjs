// Lo que nos da miedo · A1: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida para hablar con frases sencillas: volar, los parques, las canciones, el invierno, las visitas en casa y los nervios.", "Six life topics to talk about with simple sentences: flying, parks, songs, winter, guests at home and nerves."),
  categorias: [
    {
      icon: "✈️", title: t("Volar", "Flying"),
      questions: [
        t("¿Cómo te sientes cuando el avión despega?", "How do you feel when the plane takes off?"),
        t("¿Qué haces durante un vuelo largo para no aburrirte?", "What do you do on a long flight so you don't get bored?"),
        t("¿Qué paisaje miras por la ventanilla del avión?", "What landscape do you look at through the plane window?"),
        t("¿Adónde volaste por primera vez y con quién?", "Where did you fly to for the first time, and with whom?"),
        t("¿Qué momento del aeropuerto te estresa más?", "Which moment at the airport stresses you most?"),
      ],
      starters: [t("Cuando el avión despega, yo…", "When the plane takes off, I…"), t("La primera vez fui a…", "The first time I went to…"), t("En el aeropuerto me estresa…", "At the airport what stresses me is…")],
    },
    {
      icon: "🌳", title: t("Los parques", "Parks"),
      questions: [
        t("¿Qué parque de tu ciudad visitas cuando necesitas aire?", "Which park in your city do you visit when you need some air?"),
        t("¿Qué ves desde tu banco favorito de un parque?", "What do you see from your favourite park bench?"),
        t("¿Qué hacían los niños en el parque de tu infancia?", "What did children do in the park of your childhood?"),
        t("¿Qué vecino o amigo te acompaña al parque a caminar?", "Which neighbour or friend goes walking in the park with you?"),
        t("¿Qué cambiarías del parque más cercano a tu casa?", "What would you change about the park nearest your home?"),
      ],
      starters: [t("Cuando necesito aire, voy a…", "When I need some air, I go to…"), t("Desde mi banco veo…", "From my bench I see…"), t("Yo cambiaría…", "I would change…")],
    },
    {
      icon: "🎵", title: t("Las canciones", "Songs"),
      questions: [
        t("¿Qué canción pondrías para limpiar la casa con energía?", "Which song would you put on to clean the house with energy?"),
        t("¿Qué canción cantaba tu madre o tu padre en casa?", "Which song did your mother or father sing at home?"),
        t("¿Qué canción no soportas escuchar en la radio?", "Which song can't you stand hearing on the radio?"),
        t("¿Qué canción te recuerda un viaje?", "Which song reminds you of a trip?"),
        t("¿En qué idioma están las canciones que más escuchas?", "What language are the songs you listen to most in?"),
      ],
      starters: [t("Para limpiar pongo…", "To clean I put on…"), t("Mi madre cantaba…", "My mother used to sing…"), t("No soporto…", "I can't stand…")],
    },
    {
      icon: "❄️", title: t("El invierno", "Winter"),
      questions: [
        t("¿Qué abrigo o bufanda guardas desde hace años?", "Which coat or scarf have you kept for years?"),
        t("¿Qué bebida caliente pides en un día helado?", "What hot drink do you order on a freezing day?"),
        t("¿Cómo es el invierno en el lugar donde creciste?", "What is winter like in the place where you grew up?"),
        t("¿Qué costumbre tuya cambia cuando llega el frío?", "Which habit of yours changes when the cold arrives?"),
        t("¿Prefieres un invierno con nieve o un invierno suave?", "Do you prefer a winter with snow or a mild winter?"),
      ],
      starters: [t("Cuando hace frío, yo…", "When it's cold, I…"), t("Donde crecí, el invierno es…", "Where I grew up, winter is…"), t("Prefiero…", "I prefer…")],
    },
    {
      icon: "🚪", title: t("Las visitas en casa", "Guests at home"),
      questions: [
        t("¿Qué cocinas cuando llegan invitados a tu casa?", "What do you cook when guests come to your home?"),
        t("¿Quién fue la última persona que durmió en tu sofá?", "Who was the last person who slept on your sofa?"),
        t("¿Qué amigo viene a tu casa sin avisar?", "Which friend comes to your house without warning?"),
        t("¿Ordenas mucho antes de una visita o no te importa?", "Do you tidy a lot before guests come, or don't you mind?"),
        t("¿Qué detalle llevas a una casa cuando cenas con amigos?", "What little gift do you take to a house when you have dinner with friends?"),
      ],
      starters: [t("Cuando vienen amigos, cocino…", "When friends come, I cook…"), t("La última persona fue…", "The last person was…"), t("Siempre llevo…", "I always take…")],
    },
    {
      icon: "💓", title: t("Los nervios", "Nerves"),
      questions: [
        t("¿Qué te pone nervioso antes de una cita importante?", "What makes you nervous before an important appointment?"),
        t("¿Qué gesto tuyo delata que estás inquieto?", "Which gesture of yours shows that you're restless?"),
        t("¿Qué comes o bebes para calmarte?", "What do you eat or drink to calm down?"),
        t("¿Cuándo fue la última vez que te temblaron las piernas?", "When was the last time your legs were shaking?"),
        t("¿Quién te tranquiliza cuando tienes nervios?", "Who calms you down when you're nervous?"),
      ],
      starters: [t("Me pongo nervioso cuando…", "I get nervous when…"), t("Para calmarme…", "To calm down…"), t("Me tranquiliza…", "What calms me down is…")],
    },
  ],
};
