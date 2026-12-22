// Gente que deja huella · A2: general life topics, open personal questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar tu vida: un amigo que te cambió, los campamentos, la ropa de segunda mano, los pódcasts, las vacaciones sin tus padres y las cicatrices.", "Six topics to tell your life: a friend who changed you, summer camps, second-hand clothes, podcasts, holidays without your parents and scars."),
  categorias: [
    {
      icon: "🤝", title: t("Un amigo que te cambió", "A friend who changed you"),
      questions: [
        t("¿Qué amigo te abrió los ojos sobre algo importante?", "Which friend opened your eyes about something important?"),
        t("¿Qué amistad de hace más de diez años sigue viva en tu vida?", "Which friendship from over ten years ago is still alive in your life?"),
        t("¿Qué costumbre tuya empezó gracias a un amigo?", "Which habit of yours started thanks to a friend?"),
        t("¿Qué amigo apareció en tu puerta justo cuando lo necesitabas?", "Which friend turned up at your door just when you needed them?"),
        t("¿Qué música o qué comida descubriste por un amigo?", "Which music or food did you discover through a friend?"),
      ],
      starters: [t("Gracias a mi amigo…", "Thanks to my friend…"), t("Nos conocimos en…", "We met in…"), t("Me ayudó cuando…", "He helped me when…")],
    },
    {
      icon: "⛺", title: t("Los campamentos", "Summer camps"),
      questions: [
        t("¿Qué canción de fogón o de campamento sabes todavía de memoria?", "Which campfire or camp song do you still know by heart?"),
        t("¿Qué juego de campamento o de excursión te encantaba de niño?", "Which camp or school-trip game did you love as a child?"),
        t("¿Cómo te sentías al dormir en una tienda de campaña?", "How did you feel sleeping in a tent?"),
        t("¿Qué amistad nació en un viaje con el colegio?", "Which friendship began on a trip with your school?"),
        t("¿Qué harías hoy en un campamento para adultos?", "What would you do today at a camp for adults?"),
      ],
      starters: [t("Mi primer campamento fue…", "My first camp was…"), t("De niño me encantaba…", "As a child I loved…"), t("Hoy haría…", "Today I would…")],
    },
    {
      icon: "♻️", title: t("La segunda mano", "Second hand"),
      questions: [
        t("¿Qué mueble o prenda usada tiene para ti una historia especial?", "Which used piece of furniture or clothing has a special story for you?"),
        t("¿Qué ropa o qué objeto heredaste de un hermano o un primo?", "Which clothes or object did you inherit from a brother, sister or cousin?"),
        t("¿Dónde vendes las cosas que ya no usas?", "Where do you sell the things you no longer use?"),
        t("¿Qué cosa nunca comprarías usada, aunque fuera muy barata?", "What would you never buy used, even if it were very cheap?"),
        t("¿Cómo cambió tu forma de ver los mercadillos con los años?", "How has your view of flea markets changed over the years?"),
      ],
      starters: [t("Compré de segunda mano…", "I bought second hand…"), t("Nunca compraría…", "I would never buy…"), t("Antes pensaba que…", "I used to think that…")],
    },
    {
      icon: "🎙️", title: t("Los pódcasts", "Podcasts"),
      questions: [
        t("¿Qué pódcast escuchas mientras cocinas, caminas o conduces?", "Which podcast do you listen to while you cook, walk or drive?"),
        t("¿Qué tema de pódcast te engancha durante horas?", "Which podcast topic hooks you for hours?"),
        t("¿Qué presentador de pódcast sientes casi como un amigo?", "Which podcast host feels almost like a friend to you?"),
        t("¿Qué aprendiste de verdad gracias a un pódcast o a un programa de radio?", "What did you really learn thanks to a podcast or a radio programme?"),
        t("¿Sobre qué tema harías tu propio pódcast y con quién?", "What topic would you make your own podcast about, and with whom?"),
      ],
      starters: [t("Escucho… cuando…", "I listen to… when…"), t("Me engancha…", "… hooks me"), t("Mi pódcast sería sobre…", "My podcast would be about…")],
    },
    {
      icon: "🧳", title: t("Vacaciones sin tus padres", "Holidays without your parents"),
      questions: [
        t("¿Qué libertad nueva probaste en unas vacaciones sin adultos?", "Which new freedom did you try on a holiday without adults?"),
        t("¿Qué error de principiante cometiste en ese viaje?", "Which beginner's mistake did you make on that trip?"),
        t("¿Con quién organizaste aquellas primeras vacaciones y cómo salió todo?", "Who did you organise those first holidays with, and how did it all go?"),
        t("¿Qué llamada a casa recuerdas de aquel viaje?", "Which phone call home do you remember from that trip?"),
        t("¿Qué consejo le das a un joven que viaja solo por primera vez?", "What advice do you give a young person travelling alone for the first time?"),
      ],
      starters: [t("Mi primer viaje solo fue a…", "My first trip alone was to…"), t("Me equivoqué cuando…", "I made a mistake when…"), t("Mi consejo es…", "My advice is…")],
    },
    {
      icon: "🩹", title: t("Las cicatrices", "Scars"),
      questions: [
        t("¿Qué historia hay detrás de una cicatriz tuya o de alguien que conoces?", "What story is behind a scar of yours or of someone you know?"),
        t("¿Qué caída de niño recuerdas todavía con risa?", "Which childhood fall do you still remember with a laugh?"),
        t("¿Quién te curaba las rodillas cuando te caías?", "Who used to treat your knees when you fell?"),
        t("¿Qué piensas de las personas que esconden sus cicatrices?", "What do you think of people who hide their scars?"),
        t("¿Qué experiencia dura te dejó una marca por dentro, aunque no se vea?", "Which hard experience left a mark on you inside, even if it doesn't show?"),
      ],
      starters: [t("Esta cicatriz es de…", "This scar is from…"), t("Fue una vez que…", "It was one time when…"), t("Por dentro me quedó…", "Inside, I was left with…")],
    },
  ],
};
