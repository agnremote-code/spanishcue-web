// Mi yo de 2035 · C2: time, personal identity, utopia and dystopia,
// obligations to the future and the letter you will one day read. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Esta última sesión sobre tu yo de 2035 se pregunta si ese yo existe. Hablamos del tiempo, de la identidad, de las utopías y distopías que imaginamos, y de qué le debemos al futuro.", "This last session about your 2035 self asks whether that self exists. We talk about time, identity, the utopias and dystopias we imagine, and what we owe the future."),
  categorias: [
    {
      icon: "🧭", title: t("El tiempo", "Time"),
      questions: [
        t("¿Vives más orientado u orientada hacia el pasado, el presente o el futuro, y qué precio pagas por esa orientación?", "Are you more oriented towards the past, the present or the future, and what price do you pay for that orientation?"),
        t("¿Por qué los últimos diez años se te han pasado más rápido que cualquier década de tu infancia?", "Why have the last ten years gone by faster than any decade of your childhood?"),
        t("¿Qué tiene de ilusión la idea de planificar una vida a diez años vista en un mundo tan inestable?", "What is illusory about planning a life ten years ahead in such an unstable world?"),
        t("¿Qué época de tu vida te gustaría poder dilatar, y cuál comprimir si pudieras editar el tiempo?", "What period of your life would you like to stretch, and which would you compress, if you could edit time?"),
        t("¿Hasta qué punto tu yo de 2035 te parece una persona real o una ficción que te cuentas para tomar decisiones hoy?", "To what extent does your 2035 self feel like a real person or a fiction you tell yourself to make decisions today?"),
      ],
      starters: [t("Vivo instalado o instalada en…, y eso me cuesta…", "I live settled in…, and that costs me…"), t("La aceleración se debe, quizá,…", "The acceleration is due, perhaps,…"), t("Lo considero más una ficción útil que…", "I see it more as a useful fiction than…")],
    },
    {
      icon: "🧩", title: t("Identidad y continuidad", "Identity and continuity"),
      questions: [
        t("¿Qué haría que la persona que seas en 2035 dejara de ser, en sentido estricto, tú?", "What would make the person you are in 2035 stop being, strictly speaking, you?"),
        t("¿Te sentirías responsable de una promesa que hiciste hace quince años, cuando eras alguien muy distinto?", "Would you feel bound by a promise you made fifteen years ago, when you were someone very different?"),
        t("¿Qué recuerdo tuyo está tan reelaborado que dudas de si conserva algo del hecho original?", "What memory of yours has been reworked so much that you doubt it keeps anything of the original event?"),
        t("¿Qué te parece la idea de que somos una sucesión de personas que comparten nombre y cuerpo?", "What do you think of the idea that we are a succession of people who share a name and a body?"),
        t("¿Qué parte de ti preservarías si una tecnología permitiera copiar tu mente en 2035?", "What part of you would you preserve if a technology allowed your mind to be copied in 2035?"),
      ],
      starters: [t("Dejaría de ser yo si…", "I'd stop being me if…"), t("Me sentiría vinculado o vinculada solo si…", "I'd feel bound only if…"), t("Preservaría, ante todo,…", "Above all, I'd preserve…")],
    },
    {
      icon: "🏙️", title: t("Utopías y distopías", "Utopias and dystopias"),
      questions: [
        t("¿Por qué nuestra época produce muchas más distopías que utopías, y qué dice eso de nosotros?", "Why does our era produce far more dystopias than utopias, and what does that say about us?"),
        t("¿Qué rasgo de la sociedad de 2035 que hoy se presenta como progreso te parece una distopía disfrazada?", "What feature of 2035 society presented today as progress seems to you a disguised dystopia?"),
        t("¿Cómo sería una utopía creíble para 2035, sin caer en la ingenuidad ni en la propaganda?", "What would a believable utopia for 2035 look like, without falling into naivety or propaganda?"),
        t("¿Qué novela, película o serie sobre el futuro te parece que está acertando de forma inquietante?", "What novel, film or series about the future do you think is getting things disturbingly right?"),
        t("¿Qué perderíamos en un mundo perfectamente optimizado donde nada saliera mal?", "What would we lose in a perfectly optimised world where nothing went wrong?"),
      ],
      starters: [t("Creo que dejamos de imaginar utopías cuando…", "I think we stopped imagining utopias when…"), t("Se vende como avance, pero…", "It's sold as progress, but…"), t("En un mundo así se perdería…", "In a world like that we'd lose…")],
    },
    {
      icon: "⚖️", title: t("Lo que le debemos al futuro", "What we owe the future"),
      questions: [
        t("¿Qué obligaciones morales tenemos con personas que aún no han nacido y que nunca podrán reclamarnos nada?", "What moral obligations do we have to people who haven't been born yet and can never claim anything from us?"),
        t("¿Con qué derecho endeuda una generación a la siguiente, económica o ecológicamente, para vivir mejor hoy?", "By what right does one generation put the next in debt, economically or ecologically, to live better today?"),
        t("¿Qué renuncia colectiva actual será vista en 2035 como un acto de lucidez o como un error imperdonable?", "What collective sacrifice today will be seen in 2035 as an act of clarity or an unforgivable mistake?"),
        t("¿Cómo se representa políticamente a quienes vivirán dentro de cincuenta años si no pueden votar?", "How can people who will live fifty years from now be politically represented if they can't vote?"),
        t("¿Qué te inquieta más dejar como herencia: un planeta dañado, una deuda o una cultura sin memoria?", "What worries you most about leaving behind: a damaged planet, a debt or a culture without memory?"),
      ],
      starters: [t("Les debemos, como mínimo,…", "We owe them, at the very least,…"), t("Me parece ilegítimo salvo que…", "I think it's illegitimate unless…"), t("Lo que más me inquieta dejar es…", "What worries me most about leaving behind is…")],
    },
    {
      icon: "📡", title: t("Profecías", "Prophecies"),
      questions: [
        t("¿Qué predicción sobre 2025 que se hizo hace décadas te parece hoy entrañablemente equivocada?", "What prediction about 2025 made decades ago seems endearingly wrong to you today?"),
        t("¿Por qué los futurólogos aciertan con la tecnología y fallan casi siempre con las costumbres?", "Why do futurologists get technology right and almost always get customs wrong?"),
        t("¿Qué apuesta arriesgada harías sobre 2035, sabiendo que te la recordarán si fallas?", "What risky bet would you make about 2035, knowing they'll remind you if you're wrong?"),
        t("¿Qué tendencia de hoy crees que todos sobreestimamos y cuál pasamos por alto?", "What trend today do you think we all overestimate, and which one do we overlook?"),
        t("¿Qué profecía autocumplida te parece que está moldeando el futuro solo porque mucha gente la repite?", "What self-fulfilling prophecy do you think is shaping the future just because so many people repeat it?"),
      ],
      starters: [t("Me enternece la predicción de que…", "I find the prediction that … endearing."), t("Las costumbres son más lentas porque…", "Customs are slower because…"), t("Apostaría a que…", "I'd bet that…")],
    },
    {
      icon: "💌", title: t("La carta que leerás en 2035", "The letter you'll read in 2035"),
      questions: [
        t("¿Qué le confesarías a tu yo de 2035 que hoy no te atreves a decirle a nadie?", "What would you confess to your 2035 self that you don't dare tell anyone today?"),
        t("¿Qué le pedirías que no olvidara, aunque la vida le dé motivos para olvidarlo?", "What would you ask them not to forget, even if life gives them reasons to forget it?"),
        t("¿Qué te gustaría que tu yo de 2035 te perdonara de quien eres hoy?", "What would you like your 2035 self to forgive about who you are today?"),
        t("¿Qué pregunta le harías sabiendo que la respuesta podría no gustarte?", "What question would you ask them, knowing you might not like the answer?"),
        t("¿Con qué frase firmarías una carta que solo podrás abrir dentro de diez años?", "What sentence would you sign a letter with that you can only open in ten years?"),
      ],
      starters: [t("Le confesaría que…", "I'd confess that…"), t("Le pediría que nunca…", "I'd ask them never to…"), t("La firmaría con…", "I'd sign it with…")],
    },
  ],
};
