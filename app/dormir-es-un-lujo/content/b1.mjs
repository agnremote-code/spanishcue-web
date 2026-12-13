// Dormir es un lujo · B1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida adulta: estrés, amistades a distancia, compras, idiomas, tradiciones familiares y ayudar a otros. Opinas y das ejemplos.", "Six topics of adult life: stress, long-distance friendships, shopping, languages, family traditions and helping others. You give your opinion and examples."),
  categorias: [
    {
      icon: "🔥", title: t("Estrés", "Stress"),
      questions: [
        t("¿Qué señales te avisan de que estás demasiado estresado o estresada?", "What signs tell you that you are too stressed?"),
        t("¿Qué situación cotidiana te altera más de lo que debería?", "What everyday situation upsets you more than it should?"),
        t("¿Qué estrategia anti estrés te funciona de verdad?", "What anti-stress strategy really works for you?"),
        t("¿Por qué parece que todos estamos siempre ocupados?", "Why does it seem that we are all always busy?"),
        t("¿Qué cambiarías en tu semana para vivir más tranquilo?", "What would you change in your week to live more calmly?"),
      ],
      starters: [t("Me doy cuenta cuando…", "I realise when…"), t("Me altera…", "What upsets me is…"), t("Me funciona…", "What works for me is…")],
    },
    {
      icon: "✈️", title: t("Amistades a distancia", "Long-distance friendships"),
      questions: [
        t("¿Qué amistad sobrevive a pesar de los kilómetros?", "Which friendship survives despite the distance?"),
        t("¿Cómo mantienes el contacto con quien vive lejos?", "How do you keep in touch with someone who lives far away?"),
        t("¿Qué se pierde cuando una amistad pasa a la pantalla?", "What is lost when a friendship moves to a screen?"),
        t("¿Qué amigo te gustaría tener más cerca?", "Which friend would you like to have closer?"),
        t("¿Se puede crear una amistad profunda sin verse en persona?", "Can you build a deep friendship without seeing each other in person?"),
      ],
      starters: [t("Mi amistad con… sigue porque…", "My friendship with… continues because…"), t("Nos comunicamos…", "We communicate…"), t("Se pierde…", "What is lost is…")],
    },
    {
      icon: "🛒", title: t("Compras", "Shopping"),
      questions: [
        t("¿Prefieres comprar en tiendas físicas o por internet?", "Do you prefer shopping in physical shops or online?"),
        t("¿Qué compra comparas durante semanas antes de decidir?", "What purchase do you compare for weeks before deciding?"),
        t("¿Qué publicidad te ha convencido alguna vez?", "What advert has ever convinced you?"),
        t("¿Qué tienda de tu infancia ya no existe?", "Which shop from your childhood no longer exists?"),
        t("¿Qué productor de tu región merece más clientes?", "Which producer in your region deserves more customers?"),
      ],
      starters: [t("Prefiero comprar…", "I prefer to buy…"), t("Comparo mucho cuando…", "I compare a lot when…"), t("Pagaría más por…", "I would pay more for…")],
    },
    {
      icon: "🗣️", title: t("Idiomas", "Languages"),
      questions: [
        t("¿Qué lengua estudiarías si tuvieras un año libre?", "Which language would you study if you had a year off?"),
        t("¿Qué malentendido lingüístico terminó en risas?", "What language misunderstanding ended in laughter?"),
        t("¿Cambias de personalidad cuando hablas otra lengua?", "Does your personality change when you speak another language?"),
        t("¿Qué método para aprender idiomas recomiendas?", "What method for learning languages do you recommend?"),
        t("¿Qué palabra de otra lengua no tiene traducción en la tuya?", "What word from another language has no translation in yours?"),
      ],
      starters: [t("Me gustaría hablar…", "I would like to speak…"), t("En otro idioma soy…", "In another language I am…"), t("Recomiendo…", "I recommend…")],
    },
    {
      icon: "🕯️", title: t("Tradiciones familiares", "Family traditions"),
      questions: [
        t("¿Qué ritual repite tu familia cada año?", "What ritual does your family repeat every year?"),
        t("¿Qué tradición familiar te daba vergüenza de niño?", "Which family tradition embarrassed you as a child?"),
        t("¿Qué receta o canción pasa de generación en generación?", "What recipe or song passes from generation to generation?"),
        t("¿Qué nueva tradición crearías con tu gente?", "What new tradition would you create with your people?"),
        t("¿Qué ocurre cuando alguien no quiere seguir una tradición?", "What happens when someone doesn't want to follow a tradition?"),
      ],
      starters: [t("Cada año en mi familia…", "Every year in my family…"), t("Me daba vergüenza…", "I was embarrassed by…"), t("Crearía…", "I would create…")],
    },
    {
      icon: "🙌", title: t("Ayudar a otros", "Helping others"),
      questions: [
        t("¿Qué causa social te importa de verdad?", "What social cause really matters to you?"),
        t("¿Cuántas horas al mes dedicarías a un voluntariado?", "How many hours a month would you give to volunteering?"),
        t("¿Qué ayuda de un desconocido no olvidas?", "What help from a stranger can't you forget?"),
        t("¿Por qué nos avergüenza tanto necesitar a otros?", "Why are we so ashamed of needing others?"),
        t("¿Qué habilidad tuya podría servir a tu comunidad?", "Which of your skills could serve your community?"),
      ],
      starters: [t("Me importa…", "What matters to me is…"), t("Dedicaría…", "I would give…"), t("Cuesta pedir ayuda porque…", "It's hard to ask for help because…")],
    },
  ],
};
