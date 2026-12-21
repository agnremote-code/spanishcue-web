// Cuestión de suerte · A2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("La suerte es solo la excusa: premios y sorteos, trabajos de verano, hoteles, sobremesas, primeras citas y reencuentros. Parte una galleta y cuenta tu historia.", "Luck is only the excuse: prizes and raffles, summer jobs, hotels, long chats after meals, first dates and reunions. Crack a cookie and tell your story."),
  categorias: [
    {
      icon: "🎟️", title: t("Premios y sorteos", "Prizes and raffles"),
      questions: [
        t("¿Qué harías primero si ganaras un premio pequeño mañana?", "What would you do first if you won a small prize tomorrow?"),
        t("¿Qué sorteo de tu país compra todo el mundo en diciembre?", "Which raffle in your country does everybody buy in December?"),
        t("¿Qué concurso de la tele o de la radio veías de pequeño?", "Which TV or radio contest did you watch as a child?"),
        t("¿A quién le regalarías la mitad de un premio inesperado?", "Who would you give half of an unexpected prize to?"),
        t("¿Qué premio te dieron en el colegio y todavía recuerdas?", "Which prize did you get at school that you still remember?"),
      ],
      starters: [t("Primero yo…", "First I would…"), t("En mi país todos compran…", "In my country everybody buys…"), t("Le regalaría…", "I would give…")],
    },
    {
      icon: "☀️", title: t("Trabajos de verano", "Summer jobs"),
      questions: [
        t("¿Qué oficio de verano probaste siendo estudiante?", "Which summer job did you try as a student?"),
        t("¿Qué capricho te diste con el dinero de tu primer empleo temporal?", "Which treat did you buy yourself with the money from your first temporary job?"),
        t("¿Qué empleo de temporada te parece más alegre?", "Which seasonal job seems the most cheerful to you?"),
        t("¿Qué aprendiste de un jefe o una jefa de tu primer empleo?", "What did you learn from a boss in your first job?"),
        t("¿Qué trabajo de temporada harías hoy por pura curiosidad?", "Which seasonal job would you do today out of pure curiosity?"),
      ],
      starters: [t("Mi primer trabajo fue…", "My first job was…"), t("Con ese dinero…", "With that money…"), t("He aprendido que…", "I learnt that…")],
    },
    {
      icon: "🏨", title: t("Hoteles y alojamientos", "Hotels and places to stay"),
      questions: [
        t("¿Cuál es el sitio más raro donde dormiste de viaje?", "What is the strangest place you slept on a trip?"),
        t("¿Qué prefieres de viaje: hotel, apartamento o casa de amigos?", "What do you prefer when travelling: a hotel, a flat or a friend's house?"),
        t("¿Qué detalle de una habitación de hotel te hace feliz?", "Which detail of a hotel room makes you happy?"),
        t("¿Qué alojamiento barato te dio una sorpresa buena?", "Which cheap place to stay gave you a nice surprise?"),
        t("¿Qué te llevas de un hotel como recuerdo?", "What do you take from a hotel as a souvenir?"),
      ],
      starters: [t("Una vez pasé la noche en…", "Once I slept in…"), t("Prefiero…", "I prefer…"), t("Me hace feliz…", "… makes me happy.")],
    },
    {
      icon: "🍷", title: t("La sobremesa", "Lingering at the table"),
      questions: [
        t("¿Cuánto dura la sobremesa en tu familia?", "How long does the after-meal chat last in your family?"),
        t("¿De qué temas se habla en una buena sobremesa?", "Which topics do people talk about in a good after-meal chat?"),
        t("¿Qué sobremesa larga recuerdas con cariño?", "Which long after-meal chat do you remember fondly?"),
        t("¿Quién cuenta las mejores historias cuando se termina de comer?", "Who tells the best stories when the meal is over?"),
        t("¿Qué juego o costumbre aparece en tus sobremesas?", "Which game or habit shows up in your after-meal chats?"),
      ],
      starters: [t("En mi familia…", "In my family…"), t("Recuerdo una vez que…", "I remember once when…"), t("Siempre aparece…", "… always shows up.")],
    },
    {
      icon: "💌", title: t("Las primeras citas", "First dates"),
      questions: [
        t("¿Qué plan te parece perfecto para una primera cita?", "Which plan seems perfect to you for a first date?"),
        t("¿Qué tema de conversación prohibirías en la primera salida con alguien?", "Which topic of conversation would you ban on a first date with someone?"),
        t("¿Qué detalle de otra persona te enamora en cinco minutos?", "Which detail of another person makes you fall for them in five minutes?"),
        t("¿Quién debería pagar la primera cita en tu opinión?", "Who should pay for the first date in your opinion?"),
        t("¿Qué cita desastrosa de una película o de un amigo te hace reír?", "Which disastrous date from a film or a friend makes you laugh?"),
      ],
      starters: [t("Para mí, el plan perfecto…", "For me, the perfect plan…"), t("Prefiero no hablar de…", "I'd rather not talk about…"), t("Creo que debería pagar…", "I think … should pay.")],
    },
    {
      icon: "🎓", title: t("Los reencuentros", "Reunions"),
      questions: [
        t("¿Fuiste alguna vez a una reunión de antiguos compañeros de clase?", "Have you ever been to a reunion of old classmates?"),
        t("¿A qué compañero del colegio te gustaría volver a ver?", "Which school classmate would you like to see again?"),
        t("¿Qué cambia más en la gente con los años: la cara o el carácter?", "What changes most in people over the years: the face or the personality?"),
        t("¿Qué contarías de tu vida en un reencuentro con tu clase?", "What would you tell about your life at a reunion with your class?"),
        t("¿Con qué amigo perdido te reencontraste por casualidad?", "Which lost friend did you meet again by chance?"),
      ],
      starters: [t("Me gustaría ver a…", "I'd like to see…"), t("Con los años cambia…", "Over the years … changes."), t("Contaría que…", "I would tell them that…")],
    },
  ],
};
