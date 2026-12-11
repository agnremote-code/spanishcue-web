// El consultorio sentimental de la radio · C1: romantic myths, vulnerability,
// dependence, loyalty and the hardest kinds of forgiveness. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("A esta hora de la madrugada el consultorio se pone serio. Los oyentes ya no piden trucos para ligar: preguntan por la dependencia, la lealtad, los mitos del amor romántico y lo que no se perdona.", "At this time of the night the show gets serious. Listeners no longer ask for dating tricks: they ask about dependence, loyalty, the myths of romantic love and what can't be forgiven."),
  categorias: [
    {
      icon: "🎬", title: t("Los mitos del amor romántico", "The myths of romantic love"),
      questions: [
        t("¿Qué mito del amor romántico que aprendiste en películas y canciones te ha hecho más daño en la vida real?", "Which myth of romantic love you learned from films and songs has hurt you most in real life?"),
        t("¿Hasta qué punto la idea de la media naranja nos condena a sentirnos incompletos sin pareja?", "To what extent does the idea of \"the other half\" condemn us to feel incomplete without a partner?"),
        t("¿Qué película o canción romántica te parece hoy la apología de una relación tóxica?", "Which romantic film or song seems today like a glorification of a toxic relationship?"),
        t("¿Qué entiende tu generación por amor que la generación de tus abuelos jamás habría entendido?", "What does your generation understand by love that your grandparents' generation would never have understood?"),
        t("¿Qué versión del amor te parece más madura que la que te enseñaron de pequeño o pequeña?", "Which version of love seems more mature to you than the one you were taught as a child?"),
      ],
      starters: [t("Me hizo creer que…", "It made me believe that…"), t("Si lo miras con frialdad, esa canción…", "If you look at it coldly, that song…"), t("Hoy entiendo el amor más como…", "Today I understand love more as…")],
    },
    {
      icon: "🫀", title: t("Vulnerabilidad", "Vulnerability"),
      questions: [
        t("¿Qué te cuesta más mostrar a la persona que quieres: tu miedo, tu necesidad o tu fragilidad?", "What is hardest for you to show the person you love: your fear, your need or your fragility?"),
        t("¿En qué momento sentiste que mostrarte vulnerable te hizo más fuerte en lugar de más débil?", "At what moment did you feel that showing vulnerability made you stronger instead of weaker?"),
        t("¿Qué mecanismo de defensa usas para no sufrir y qué precio pagas por él?", "What defence mechanism do you use to avoid suffering, and what price do you pay for it?"),
        t("¿Por qué crees que a muchos hombres todavía les cuesta tanto hablar de lo que sienten?", "Why do you think many men still find it so hard to talk about what they feel?"),
        t("¿Qué te gustaría que alguien supiera de ti sin que tuvieras que decírselo?", "What would you like someone to know about you without you having to tell them?"),
      ],
      starters: [t("Lo que más me cuesta mostrar es…", "What I find hardest to show is…"), t("Paradójicamente, al abrirme…", "Paradoxically, by opening up…"), t("Me protejo con…, aunque…", "I protect myself with…, although…")],
    },
    {
      icon: "🔗", title: t("Dependencia y libertad", "Dependence and freedom"),
      questions: [
        t("¿Dónde está la frontera entre necesitar a alguien y depender de esa persona de forma poco sana?", "Where is the line between needing someone and depending on them in an unhealthy way?"),
        t("¿Qué espacio propio defiendes dentro de una relación, aunque a la otra persona le duela?", "What personal space do you defend within a relationship, even if it hurts the other person?"),
        t("¿Qué amistad o relación te absorbió tanto que dejaste de reconocerte?", "Which friendship or relationship absorbed you so much that you stopped recognising yourself?"),
        t("¿Por qué hay personas que encadenan una relación tras otra sin pasar nunca tiempo solas?", "Why do some people go from one relationship to the next without ever spending time alone?"),
        t("¿Qué significa para ti querer bien a alguien sin intentar cambiarlo?", "What does loving someone well without trying to change them mean to you?"),
      ],
      starters: [t("La frontera está, para mí, en…", "For me, the line lies in…"), t("No renuncio a…", "I won't give up…"), t("Querer bien es…", "Loving well is…")],
    },
    {
      icon: "🤝", title: t("Lealtad", "Loyalty"),
      questions: [
        t("¿Qué harías si descubrieras que la pareja de tu mejor amigo o amiga le está mintiendo?", "What would you do if you found out your best friend's partner was lying to them?"),
        t("¿Hasta dónde llega tu lealtad con un amigo que ha hecho algo que te parece moralmente reprobable?", "How far does your loyalty go with a friend who has done something you find morally reprehensible?"),
        t("¿Qué vale más para ti en una amistad: que te digan siempre la verdad o que te protejan de ella?", "What is worth more to you in a friendship: always being told the truth or being protected from it?"),
        t("¿Qué deslealtad pequeña has cometido por comodidad y todavía te pesa?", "What small disloyalty have you committed out of convenience that still weighs on you?"),
        t("¿Qué le debes a una persona que estuvo a tu lado cuando nadie más estaba?", "What do you owe someone who was by your side when nobody else was?"),
      ],
      starters: [t("Me debatiría entre…", "I would be torn between…"), t("Mi lealtad tiene un límite:…", "My loyalty has a limit:…"), t("Le debo…", "I owe them…")],
    },
    {
      icon: "💔", title: t("Lo que no se perdona", "What can't be forgiven"),
      questions: [
        t("¿Perdonarías una infidelidad? ¿Qué distinguiría para ti una infidelidad perdonable de una imperdonable?", "Would you forgive infidelity? What would distinguish a forgivable infidelity from an unforgivable one for you?"),
        t("¿Qué traición de una amistad te dolió más que cualquier ruptura amorosa?", "Which betrayal by a friend hurt you more than any romantic break-up?"),
        t("¿Qué hace falta para reconstruir la confianza una vez rota, o solo se aprende a convivir con la grieta?", "What does it take to rebuild trust once it's broken, or do you only learn to live with the crack?"),
        t("¿Qué perdón te has negado a dar, y te arrepientes o te reafirmas?", "Which forgiveness have you refused to give, and do you regret it or stand by it?"),
        t("¿Qué te diría de una persona la forma en que habla de sus exparejas?", "What would the way a person talks about their exes tell you about them?"),
      ],
      starters: [t("Dependería de…", "It would depend on…"), t("Me dolió más porque…", "It hurt more because…"), t("Creo que la confianza…", "I think trust…")],
    },
    {
      icon: "🎙️", title: t("Si tú fueras la voz de la radio", "If you were the voice on the radio"),
      questions: [
        t("¿Qué consejo sentimental repetirías a todos los oyentes, aunque sepas que casi nadie lo sigue?", "What love advice would you repeat to every listener, even knowing almost nobody follows it?"),
        t("¿Qué pregunta de un oyente te resultaría imposible de responder con honestidad?", "Which listener's question would be impossible for you to answer honestly?"),
        t("¿Qué responsabilidad tiene alguien que da consejos sentimentales a miles de desconocidos?", "What responsibility does someone who gives love advice to thousands of strangers have?"),
        t("¿Qué opinas de los gurús del amor y las relaciones que triunfan hoy en redes?", "What do you think of the love and relationship gurus who are successful on social media today?"),
        t("¿Qué carta escribirías tú al consultorio si nadie supiera que eres tú?", "What letter would you write to the show if nobody knew it was you?"),
      ],
      starters: [t("Repetiría una y otra vez que…", "I would repeat again and again that…"), t("Me costaría responder a…", "I would find it hard to answer…"), t("Escribiría sobre…", "I would write about…")],
    },
  ],
};
