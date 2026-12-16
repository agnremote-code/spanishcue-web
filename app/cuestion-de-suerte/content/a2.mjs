// Cuestión de suerte · A2: general life topics, open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar historias: un día de suerte, comprar por internet, cantar, los planes que se cancelan, comer fuera y vestirse para trabajar.", "Six topics for telling stories: a lucky day, shopping online, singing, plans that get cancelled, eating out and dressing for work."),
  categorias: [
    {
      icon: "🍀", title: t("Un día de suerte", "A lucky day"),
      questions: [
        t("¿Cuándo llegaste justo a tiempo por pura casualidad?", "When did you arrive just in time by pure chance?"),
        t("¿Qué cosa perdida apareció cuando ya no la buscabas?", "What lost thing turned up when you were no longer looking for it?"),
        t("¿Qué persona apareció en tu vida en el momento justo?", "Which person appeared in your life at just the right moment?"),
        t("¿Cómo celebraste la última vez que algo te salió genial?", "How did you celebrate the last time something went brilliantly for you?"),
        t("¿Qué pequeña suerte de esta semana nadie conoce?", "What small bit of luck from this week does nobody know about?"),
      ],
      starters: [t("Fue de casualidad: …", "It was by chance: …"), t("Justo cuando…", "Just when…"), t("Esta semana…", "This week…")],
    },
    {
      icon: "📦", title: t("Comprar por internet", "Shopping online"),
      questions: [
        t("¿Qué compra por internet salió muy diferente de la foto?", "Which online purchase turned out very different from the photo?"),
        t("¿Qué cosa nunca comprarías sin verla en una tienda?", "What would you never buy without seeing it in a shop?"),
        t("¿Cuántos paquetes recibes en un mes normal?", "How many parcels do you receive in a normal month?"),
        t("¿Qué haces con las cajas de cartón de los envíos?", "What do you do with the cardboard boxes from deliveries?"),
        t("¿Cómo eliges entre dos productos casi iguales?", "How do you choose between two almost identical products?"),
      ],
      starters: [t("En la foto parecía…", "In the photo it looked…"), t("Nunca compraría…", "I would never buy…"), t("Primero miro…", "First I look at…")],
    },
    {
      icon: "🎤", title: t("Cantar", "Singing"),
      questions: [
        t("¿En qué rincón de tu casa te pones a cantar sin pensarlo?", "In which corner of your home do you start singing without thinking?"),
        t("¿Qué letra de canción te sabes entera desde hace años?", "Which song lyrics have you known by heart for years?"),
        t("¿Qué canción te pide la gente que cantes en una fiesta?", "Which song do people ask you to sing at a party?"),
        t("¿Qué cantante imitas cuando estás de buen humor?", "Which singer do you imitate when you are in a good mood?"),
        t("¿Cómo te sientes cuando cantas delante de otros?", "How do you feel when you sing in front of others?"),
      ],
      starters: [t("Me sé entera…", "I know by heart…"), t("Me pongo a cantar cuando…", "I start singing when…"), t("Delante de otros…", "In front of others…")],
    },
    {
      icon: "🌦️", title: t("Planes que se cancelan", "Cancelled plans"),
      questions: [
        t("¿Qué plan suspendido te dejó, al final, una tarde estupenda?", "Which called-off plan left you, in the end, with a great afternoon?"),
        t("¿Qué excusa usas para cancelar sin quedar mal?", "Which excuse do you use to cancel without looking bad?"),
        t("¿Cómo reaccionas cuando un amigo cancela a última hora?", "How do you react when a friend cancels at the last minute?"),
        t("¿Qué haces con una tarde libre que no esperabas?", "What do you do with a free afternoon you didn't expect?"),
        t("¿Qué viaje no pudiste hacer y todavía quieres hacer?", "Which trip couldn't you take that you still want to take?"),
      ],
      starters: [t("Al final fue mejor porque…", "In the end it was better because…"), t("Normalmente digo que…", "I usually say that…"), t("Me molesta cuando…", "It annoys me when…")],
    },
    {
      icon: "🍽️", title: t("Comer fuera", "Eating out"),
      questions: [
        t("¿Qué bar o restaurante de tu zona merece una visita?", "Which bar or restaurant in your area is worth a visit?"),
        t("¿Qué hace tu grupo cuando alguien pide lo más caro?", "What does your group do when someone orders the most expensive thing?"),
        t("¿Qué plato pediste por error y te encantó?", "Which dish did you order by mistake and loved?"),
        t("¿Cuánto dejas de propina en tu país?", "How much do you leave as a tip in your country?"),
        t("¿Qué mesa eliges: junto a la ventana o al fondo?", "Which table do you choose: by the window or at the back?"),
      ],
      starters: [t("Siempre recomiendo…", "I always recommend…"), t("En mi grupo…", "In my group…"), t("En mi país la propina…", "In my country the tip…")],
    },
    {
      icon: "👔", title: t("Vestirse para trabajar", "Dressing for work"),
      questions: [
        t("¿Cómo se viste la gente en tu trabajo?", "How do people dress at your work?"),
        t("¿Qué ropa elegiste para tu primera entrevista?", "Which clothes did you choose for your first interview?"),
        t("¿Qué prenda cómoda usas en las videollamadas?", "Which comfortable garment do you wear on video calls?"),
        t("¿Cuánto tiempo pasas eligiendo la ropa por la mañana?", "How long do you spend choosing your clothes in the morning?"),
        t("¿Qué uniforme te parece más bonito y cuál más feo?", "Which uniform seems the nicest to you and which the ugliest?"),
      ],
      starters: [t("En mi trabajo…", "At my work…"), t("Para la entrevista…", "For the interview…"), t("Por la mañana tardo…", "In the morning it takes me…")],
    },
  ],
};
