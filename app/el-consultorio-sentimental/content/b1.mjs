// El consultorio sentimental de la radio · B1: listeners’ dilemmas. What would
// you do? What did you do when it happened to you? English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Llegan al programa dilemas de verdad: un amor a distancia, un amigo que no devuelve el dinero, una suegra que se mete en todo, alguien que desaparece sin explicar nada. Tú das tu opinión y cuentas tu experiencia.", "Real dilemmas reach the show: a long-distance love, a friend who doesn't pay back money, a mother-in-law who interferes in everything, someone who disappears without explaining. You give your opinion and share your experience."),
  categorias: [
    {
      icon: "✈️", title: t("«Mi pareja vive en otro país»", "\"My partner lives in another country\""),
      questions: [
        t("¿Funcionaría para ti una relación a distancia? ¿Qué necesitarías?", "Would a long-distance relationship work for you? What would you need?"),
        t("¿Cuánto tiempo crees que puede durar una relación a distancia sin una fecha para vivir juntos?", "How long do you think a long-distance relationship can last without a date to live together?"),
        t("¿Qué harías si tuvieras que elegir entre tu pareja y un trabajo soñado en otro país?", "What would you do if you had to choose between your partner and a dream job in another country?"),
        t("¿Qué amistad tuya sobrevivió a la distancia y por qué?", "Which of your friendships survived distance, and why?"),
        t("¿Qué le aconsejarías a una oyente que está pensando en dejarlo todo por amor?", "What would you advise a listener who is thinking of leaving everything for love?"),
      ],
      starters: [t("Para mí funcionaría si…", "For me it would work if…"), t("Si tuviera que elegir,…", "If I had to choose,…"), t("Le aconsejaría que…", "I would advise her to…")],
    },
    {
      icon: "💸", title: t("«Mi amigo no me devuelve el dinero»", "\"My friend won't pay me back\""),
      questions: [
        t("¿Cuánto dinero le prestarías a un amigo sin pedir nada por escrito?", "How much money would you lend a friend without asking for anything in writing?"),
        t("¿Qué haces cuando alguien te debe dinero y hace como si nada?", "What do you do when someone owes you money and acts as if nothing happened?"),
        t("¿Qué opinas de las parejas que comparten todo el dinero en una sola cuenta?", "What do you think of couples who share all their money in a single account?"),
        t("¿Qué amistad se estropeó por culpa del dinero en tu entorno?", "Which friendship around you was spoilt because of money?"),
        t("¿Cómo se divide la cuenta con amigos que ganan mucho más o mucho menos que tú?", "How do you split the bill with friends who earn much more or much less than you?"),
      ],
      starters: [t("Le prestaría como mucho…", "I would lend them at most…"), t("Si me deben dinero,…", "If people owe me money,…"), t("Me parece más sano…", "What seems healthier to me is…")],
    },
    {
      icon: "👵", title: t("«Mi suegra se mete en todo»", "\"My mother-in-law interferes in everything\""),
      questions: [
        t("¿Qué límite pondrías a una familia que opina sobre todo lo que haces?", "What limit would you set for a family that has an opinion on everything you do?"),
        t("¿Qué costumbre de la familia de una pareja te costó aceptar?", "Which custom of a partner's family was hard for you to accept?"),
        t("¿Con quién pasarían las fiestas si cada familia quisiera tenerlos en casa?", "Who would you spend the holidays with if each family wanted you at their home?"),
        t("¿Qué consejo darías a alguien que no soporta a los amigos de su pareja?", "What advice would you give someone who can't stand their partner's friends?"),
        t("¿Qué opinas de las parejas que hablan con sus padres de todos sus problemas?", "What do you think of couples who tell their parents about all their problems?"),
      ],
      starters: [t("Le diría con cariño que…", "I would tell her kindly that…"), t("Me costó aceptar que…", "It was hard for me to accept that…"), t("Lo más justo sería…", "The fairest thing would be…")],
    },
    {
      icon: "👻", title: t("«Desapareció sin decir nada»", "\"They disappeared without a word\""),
      questions: [
        t("¿Qué piensas de las personas que dejan de contestar sin explicar por qué?", "What do you think of people who stop answering without explaining why?"),
        t("¿Qué hiciste la última vez que alguien dejó de responder tus mensajes?", "What did you do the last time someone stopped answering your messages?"),
        t("¿Desapareciste tú alguna vez de la vida de alguien? ¿Por qué lo hiciste?", "Have you ever disappeared from someone's life? Why did you do it?"),
        t("¿Cuánto tiempo esperas antes de volver a escribir a alguien que no contesta?", "How long do you wait before writing again to someone who doesn't answer?"),
        t("¿Qué le dirías a una persona que acaba de vivir esto y se siente culpable?", "What would you say to someone who has just been through this and feels guilty?"),
      ],
      starters: [t("Me parece una falta de…", "It seems to me a lack of…"), t("Esperaría… y después…", "I would wait… and then…"), t("Le diría que no es culpa suya porque…", "I would tell them it's not their fault because…")],
    },
    {
      icon: "📲", title: t("«Le da \"me gusta\" a fotos de su ex»", "\"They like their ex's photos\""),
      questions: [
        t("¿Qué cosas de las redes de tu pareja te molestarían y cuáles te dan igual?", "What things on your partner's social media would bother you, and which don't you care about?"),
        t("¿Qué límites pondrías a la amistad entre tu pareja y su ex?", "What limits would you set on the friendship between your partner and their ex?"),
        t("¿Qué harías si descubrieras un mensaje que te pone celoso o celosa?", "What would you do if you found a message that made you jealous?"),
        t("¿Qué reglas sobre el móvil tendrías en una relación?", "What rules about phones would you have in a relationship?"),
        t("¿Qué opinas de las parejas que comparten su ubicación todo el tiempo?", "What do you think of couples who share their location all the time?"),
      ],
      starters: [t("Me molestaría que…, pero me da igual…", "It would bother me if…, but I don't care about…"), t("Depende de…", "It depends on…"), t("En mi relación, la regla sería…", "In my relationship, the rule would be…")],
    },
    {
      icon: "🌧️", title: t("«Creo que ya no lo quiero»", "\"I think I don't love him any more\""),
      questions: [
        t("¿Cómo sabes que una relación, de amor o de amistad, ya no tiene futuro?", "How do you know that a relationship, romantic or friendship, no longer has a future?"),
        t("¿Qué diferencia hay para ti entre una mala racha y el final de una relación?", "What is the difference for you between a rough patch and the end of a relationship?"),
        t("¿Cuál es la manera más respetuosa de terminar con alguien?", "What is the most respectful way to break up with someone?"),
        t("¿Qué te ayudó a seguir adelante después de una ruptura?", "What helped you move on after a break-up?"),
        t("¿Qué le dirías a alguien que sigue en una relación solo por miedo a estar solo o sola?", "What would you say to someone who stays in a relationship only out of fear of being alone?"),
      ],
      starters: [t("Lo sabes cuando…", "You know when…"), t("Una mala racha se supera, pero…", "A rough patch can be overcome, but…"), t("Lo más respetuoso es…", "The most respectful thing is…")],
    },
  ],
};
