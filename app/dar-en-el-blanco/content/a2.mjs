// Dar en el blanco · A2: A2: experiences and routines, past and present, open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida: acertar con un regalo, los consejos de los amigos, las fiestas sorpresa, viajar barato, el plato que te sale bien y los pueblos pequeños.", "Six life topics: getting a present right, friends' advice, surprise parties, travelling cheaply, the dish you're good at and small villages."),
  categorias: [
    {
      icon: "🎁", title: t("Acertar con un regalo", "Getting a present right"),
      questions: [
        t("¿Qué regalo acertaste tanto que la otra persona lloró de alegría?", "What present did you get so right that the other person cried with joy?"),
        t("¿Cómo descubres qué quiere alguien sin preguntárselo?", "How do you find out what someone wants without asking them?"),
        t("¿Qué regalo recibiste que no entendiste hasta años después?", "What present did you receive that you didn't understand until years later?"),
        t("¿Cómo pones cara de alegría con un regalo feo?", "How do you look happy with an ugly present?"),
        t("¿Quién de tus amigos regala mejor y por qué?", "Which of your friends gives the best presents, and why?"),
      ],
      starters: [t("Acerté cuando regalé…", "I got it right when I gave…"), t("Para descubrirlo, yo…", "To find out, I…"), t("Mi amigo que mejor regala…", "My friend who gives the best presents…")],
    },
    {
      icon: "🗣️", title: t("Los consejos de los amigos", "Friends' advice"),
      questions: [
        t("¿Qué consejo de un amigo te ahorró un problema grande?", "What piece of advice from a friend saved you from a big problem?"),
        t("¿A qué amigo llamas cuando necesitas oír la verdad?", "Which friend do you call when you need to hear the truth?"),
        t("¿Qué consejo diste que al final fue un error?", "What advice did you give that turned out to be a mistake?"),
        t("¿Por qué a veces pedimos consejo y después hacemos lo contrario?", "Why do we sometimes ask for advice and then do the opposite?"),
        t("¿Qué consejo repites a todo el mundo?", "What advice do you repeat to everyone?"),
      ],
      starters: [t("Un amigo me dijo que…", "A friend told me that…"), t("Cuando necesito la verdad, llamo a…", "When I need the truth, I call…"), t("Siempre le digo a la gente que…", "I always tell people that…")],
    },
    {
      icon: "🥳", title: t("Las fiestas sorpresa", "Surprise parties"),
      questions: [
        t("¿Qué invitado casi arruinó una fiesta secreta que organizaste?", "Which guest almost ruined a secret party you organised?"),
        t("¿Cómo reaccionas cuando la sorpresa es para ti?", "How do you react when the surprise is for you?"),
        t("¿Quién de tu grupo nunca sabe guardar un secreto?", "Who in your group can never keep a secret?"),
        t("¿Qué sorpresa pequeña te cambió un día malo?", "What small surprise changed a bad day for you?"),
        t("¿Qué sorpresa de cumpleaños te pareció demasiado?", "What birthday surprise seemed like too much to you?"),
      ],
      starters: [t("Casi lo arruina…", "It was almost ruined by…"), t("Cuando la sorpresa es para mí…", "When the surprise is for me…"), t("Un día malo cambió cuando…", "A bad day changed when…")],
    },
    {
      icon: "🎒", title: t("Viajar barato", "Travelling cheaply"),
      questions: [
        t("¿Cuál fue tu viaje más barato y más divertido?", "What was your cheapest and most fun trip?"),
        t("¿Dónde dormiste en un viaje con muy poco dinero?", "Where did you sleep on a trip with very little money?"),
        t("¿Qué truco usas para gastar menos cuando viajas?", "What trick do you use to spend less when you travel?"),
        t("¿En qué cosa nunca ahorras durante un viaje?", "What do you never save money on during a trip?"),
        t("¿Qué lugar cercano a tu casa todavía no conoces?", "Which place near your home have you still not visited?"),
      ],
      starters: [t("Mi viaje más barato fue…", "My cheapest trip was…"), t("Para gastar menos, yo…", "To spend less, I…"), t("En un viaje nunca ahorro en…", "On a trip I never save on…")],
    },
    {
      icon: "🧑‍🍳", title: t("El plato que te sale bien", "The dish you're good at"),
      questions: [
        t("¿Qué plato te sale tan bien que te lo piden siempre?", "What dish do you make so well that people always ask for it?"),
        t("¿Quién te enseñó a preparar tu mejor receta?", "Who taught you how to make your best recipe?"),
        t("¿Qué cambiaste de la receta original para hacerla tuya?", "What did you change in the original recipe to make it yours?"),
        t("¿Qué plato intentaste muchas veces y nunca te salió?", "What dish did you try many times and never get right?"),
        t("¿Para quién cocinas cuando quieres quedar muy bien?", "Who do you cook for when you want to make a great impression?"),
      ],
      starters: [t("Siempre me piden…", "People always ask me for…"), t("Para hacerla mía, cambié…", "To make it mine, I changed…"), t("Nunca me sale…", "I never get … right")],
    },
    {
      icon: "🏘️", title: t("Los pueblos pequeños", "Small villages"),
      questions: [
        t("¿Qué pueblo pequeño visitaste y no olvidas?", "Which small village did you visit and never forget?"),
        t("¿Qué ventajas tiene vivir donde todos se conocen?", "What are the advantages of living where everyone knows each other?"),
        t("¿Qué comodidad urbana perderías con gusto por la calma?", "Which city comfort would you gladly lose for some calm?"),
        t("¿Qué haría falta para que los jóvenes vuelvan al campo?", "What would it take for young people to return to the countryside?"),
        t("¿Qué fiesta de pueblo te gustaría conocer?", "Which village festival would you like to see?"),
      ],
      starters: [t("Nunca olvido el pueblo de…", "I never forget the village of…"), t("Por la calma dejaría…", "For some calm I would give up…"), t("Para que vuelvan, haría falta…", "For them to come back, it would take…")],
    },
  ],
};
