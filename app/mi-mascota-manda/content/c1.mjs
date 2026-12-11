// Lo que de verdad importa · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Lo urgente y lo importante, la soledad, la ambición, la ética de cada día, la vulnerabilidad y el paso de los años: preguntas para reflexionar en voz alta.", "The urgent and the important, loneliness, ambition, everyday ethics, vulnerability and the passing of the years: questions to reflect on out loud."),
  categorias: [
    {
      icon: "🗂️", title: t("Urgente o importante", "Urgent or important"),
      questions: [
        t("¿Por qué lo urgente acaba casi siempre desplazando a lo importante?", "Why does the urgent almost always end up pushing aside the important?"),
        t("¿Qué asunto importante de tu vida llevas años postergando sin admitirlo?", "What important matter in your life have you been putting off for years without admitting it?"),
        t("¿Qué revela tu agenda sobre lo que de verdad valoras?", "What does your diary reveal about what you truly value?"),
        t("¿Cómo distingues una prioridad propia de una impuesta por los demás?", "How do you tell your own priority from one imposed by others?"),
        t("¿Qué dejarías de hacer mañana si nadie fuera a reprochártelo?", "What would you stop doing tomorrow if nobody was going to reproach you for it?"),
      ],
      starters: [t("Lo urgente gana porque…", "The urgent wins because…"), t("Si soy honesto u honesta…", "If I'm honest…"), t("Mi agenda delata que…", "My diary gives away that…")],
    },
    {
      icon: "🌘", title: t("La soledad elegida", "Chosen solitude"),
      questions: [
        t("¿Dónde está la frontera entre disfrutar de la soledad y aislarse?", "Where is the line between enjoying solitude and isolating yourself?"),
        t("¿Por qué la soledad sigue teniendo tan mala reputación?", "Why does solitude still have such a bad reputation?"),
        t("¿Qué descubriste de ti en una temporada en la que estuviste solo o sola?", "What did you discover about yourself during a period when you were alone?"),
        t("¿Cómo afecta la hiperconexión a nuestra capacidad de estar con nosotros mismos?", "How does hyperconnection affect our ability to be with ourselves?"),
        t("¿Qué tipo de compañía resulta más solitaria que la soledad misma?", "What kind of company is lonelier than loneliness itself?"),
      ],
      starters: [t("La frontera está en…", "The line lies in…"), t("Aquella temporada me mostró…", "That period showed me…"), t("Hay compañías que…", "There is company that…")],
    },
    {
      icon: "📈", title: t("Ambición", "Ambition"),
      questions: [
        t("¿En qué momento la ambición pasa de motor a jaula?", "At what point does ambition go from engine to cage?"),
        t("¿Qué ambición de tu juventud abandonaste y con qué sensación?", "Which ambition from your youth did you abandon, and how did it feel?"),
        t("¿Por qué se mira con recelo a quien reconoce abiertamente que quiere más?", "Why do we look with suspicion at someone who openly admits they want more?"),
        t("¿Cómo cambiaría tu ambición si tuvieras la vida económicamente resuelta?", "How would your ambition change if you were financially set for life?"),
        t("¿Qué cosas solo se consiguen renunciando a otras igual de valiosas?", "What things can only be achieved by giving up others that are just as valuable?"),
      ],
      starters: [t("La ambición se vuelve jaula cuando…", "Ambition becomes a cage when…"), t("Abandoné aquello con…", "I gave that up with…"), t("Si tuviera la vida resuelta…", "If I were set for life…")],
    },
    {
      icon: "🧾", title: t("Ética de cada día", "Everyday ethics"),
      questions: [
        t("¿Qué pequeña trampa cotidiana justifica casi todo el mundo?", "What small everyday cheating does almost everyone justify?"),
        t("¿Qué harías si descubrieras que un amigo engaña en su trabajo?", "What would you do if you found out a friend was cheating at work?"),
        t("¿Hasta dónde llega nuestra responsabilidad por lo que compramos?", "How far does our responsibility for what we buy go?"),
        t("¿Qué decisión correcta tomaste aunque te perjudicó?", "What right decision did you make even though it harmed you?"),
        t("¿Cuándo una mentira protege y cuándo empieza a corroer una relación?", "When does a lie protect, and when does it start to corrode a relationship?"),
      ],
      starters: [t("Casi todos justificamos…", "Almost all of us justify…"), t("Me costaría, pero…", "It would be hard for me, but…"), t("Una mentira corroe cuando…", "A lie corrodes when…")],
    },
    {
      icon: "🫧", title: t("Vulnerabilidad", "Vulnerability"),
      questions: [
        t("¿Por qué nos cuesta tanto pedir ayuda incluso a quienes nos quieren?", "Why is it so hard for us to ask for help even from those who love us?"),
        t("¿Qué ganaste la vez que te mostraste vulnerable ante alguien?", "What did you gain the time you showed yourself vulnerable to someone?"),
        t("¿Qué emociones se consideran todavía impropias en tu entorno?", "What emotions are still considered inappropriate around you?"),
        t("¿Cómo se construye la confianza necesaria para hablar de lo que duele?", "How do you build the trust needed to talk about what hurts?"),
        t("¿Qué diferencia hay entre mostrarse vulnerable y exponerse sin filtro?", "What is the difference between showing vulnerability and exposing yourself without a filter?"),
      ],
      starters: [t("Nos cuesta pedir ayuda porque…", "We find it hard to ask for help because…"), t("Al mostrarme vulnerable…", "When I showed myself vulnerable…"), t("La confianza se construye…", "Trust is built…")],
    },
    {
      icon: "🍂", title: t("Envejecer", "Growing old"),
      questions: [
        t("¿Qué te ilusiona y qué te inquieta de envejecer?", "What excites you and what worries you about growing old?"),
        t("¿Qué persona mayor de tu entorno envejece de una manera que te inspira?", "Which older person around you is ageing in a way that inspires you?"),
        t("¿Por qué nuestra cultura teme tanto las arrugas y tan poco la rigidez mental?", "Why does our culture fear wrinkles so much and mental rigidity so little?"),
        t("¿Qué opinión firme de tu juventud se ha ido suavizando con los años?", "Which firm opinion from your youth has softened over the years?"),
        t("¿Cómo te gustaría pasar los últimos veinte años de tu vida?", "How would you like to spend the last twenty years of your life?"),
      ],
      starters: [t("Me ilusiona…, aunque me inquieta…", "I'm excited about…, although I'm worried about…"), t("Me inspira porque…", "They inspire me because…"), t("Con los años he suavizado…", "Over the years I have softened…")],
    },
  ],
};
