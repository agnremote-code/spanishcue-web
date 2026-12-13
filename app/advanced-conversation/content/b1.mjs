// Preguntas que dan ganas de hablar · B1: recuerdos, decisiones y opiniones con ejemplos. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Decisiones, trabajo, emociones, tecnología y planes: das tu opinión, explicas por qué y cuentas qué harías en otras situaciones.", "Decisions, work, emotions, technology and plans: you give your opinion, explain why and say what you would do in other situations."),
  categorias: [
    {
      icon: "⚖️", title: t("Decisiones", "Decisions"),
      questions: [
        t("¿Qué decisión importante tomaste sin pensarlo mucho y cómo salió?", "What important decision did you make without thinking much, and how did it turn out?"),
        t("¿Qué persona te da los consejos más honestos, aunque duelan?", "Who gives you the most honest advice, even when it hurts?"),
        t("¿Qué harías si tuvieras que elegir entre un buen sueldo y más tiempo libre?", "What would you do if you had to choose between a good salary and more free time?"),
        t("¿Cuándo fue la última vez que dijiste que no a algo que todos esperaban?", "When was the last time you said no to something everyone expected?"),
        t("¿Qué te ayuda a decidir cuando tienes dudas?", "What helps you decide when you have doubts?"),
      ],
      starters: [t("Tomé la decisión rápido y…", "I made the decision quickly and…"), t("Si tuviera que elegir…", "If I had to choose…"), t("Cuando tengo dudas…", "When I have doubts…")],
    },
    {
      icon: "💼", title: t("Trabajo y estudios", "Work and studies"),
      questions: [
        t("¿En qué tarea de tu trabajo o tus estudios pierdes la noción del tiempo?", "In which task at work or in your studies do you lose track of time?"),
        t("¿Qué aprendiste de un jefe, un profesor o un compañero difícil?", "What did you learn from a difficult boss, teacher or co-worker?"),
        t("¿Cómo sería tu semana laboral ideal?", "What would your ideal working week be like?"),
        t("¿Qué estudiarías si pudieras empezar de nuevo?", "What would you study if you could start again?"),
        t("¿Qué lección de tu primer trabajo todavía usas hoy?", "Which lesson from your first job do you still use today?"),
      ],
      starters: [t("Lo que más me gusta es…", "What I like most is…"), t("Eso me enseñó que…", "That taught me that…"), t("Si pudiera empezar de nuevo…", "If I could start again…")],
    },
    {
      icon: "💭", title: t("Emociones", "Emotions"),
      questions: [
        t("¿Qué situación te pone nervioso o nerviosa aunque sabes que no es grave?", "What situation makes you nervous even though you know it isn't serious?"),
        t("¿Cómo te das cuenta de que necesitas descansar?", "How do you realise that you need to rest?"),
        t("¿Qué pequeño ritual te rescata de una semana pesada?", "What small ritual rescues you from a heavy week?"),
        t("¿En qué situaciones te guardas lo que sientes?", "In what situations do you keep your feelings to yourself?"),
        t("¿Qué momento reciente te hizo reír de verdad?", "What recent moment made you really laugh?"),
      ],
      starters: [t("Me pongo nervioso o nerviosa cuando…", "I get nervous when…"), t("Me doy cuenta porque…", "I realise because…"), t("Para sentirme mejor…", "To feel better…")],
    },
    {
      icon: "🤖", title: t("Tecnología cotidiana", "Everyday technology"),
      questions: [
        t("¿Qué aparato o aplicación te cambió la vida en los últimos años?", "Which device or app changed your life in recent years?"),
        t("¿Qué cosa haces ahora con el móvil que antes hacías de otra manera?", "What do you do now with your phone that you used to do another way?"),
        t("¿Qué ganaría y qué perdería tu vida sin redes sociales?", "What would your life gain and lose without social media?"),
        t("¿Qué tarea de tu vida nunca le dejarías a una inteligencia artificial?", "Which task in your life would you never leave to an artificial intelligence?"),
        t("¿Cómo pondrías límites a las pantallas en una familia con niños?", "How would you set limits on screens in a family with children?"),
      ],
      starters: [t("Me cambió la vida porque…", "It changed my life because…"), t("Antes… y ahora…", "Before… and now…"), t("Nunca dejaría que…", "I would never let…")],
    },
    {
      icon: "🗣️", title: t("Opiniones", "Opinions"),
      questions: [
        t("¿Qué moda actual te parece absurda y cuál te parece inteligente?", "Which current trend seems absurd to you, and which seems clever?"),
        t("¿Qué te regala y qué te roba el lugar donde vives?", "What does the place where you live give you, and what does it take from you?"),
        t("¿Qué se pierde cuando todo el trabajo pasa a una pantalla?", "What is lost when all work moves to a screen?"),
        t("¿Qué noticia reciente te hizo pensar mucho?", "Which recent news story made you think a lot?"),
        t("¿Qué cosa que todo el mundo recomienda a ti no te convence?", "What does everyone recommend that doesn't convince you?"),
      ],
      starters: [t("Me parece que…", "It seems to me that…"), t("Por un lado… por otro lado…", "On the one hand… on the other hand…"), t("No estoy de acuerdo con…", "I don't agree with…")],
    },
    {
      icon: "🚀", title: t("Planes y proyectos", "Plans and projects"),
      questions: [
        t("¿Qué proyecto personal tienes pendiente desde hace tiempo?", "What personal project have you had pending for a long time?"),
        t("¿Qué te gustaría haber logrado dentro de cinco años?", "What would you like to have achieved five years from now?"),
        t("¿Qué cambiarías de tu vida si te tocara un año sabático?", "What would you change in your life if you got a sabbatical year?"),
        t("¿Qué habilidad quieres desarrollar y cómo piensas hacerlo?", "What skill do you want to develop, and how do you plan to do it?"),
        t("¿Qué viaje estás planeando o soñando ahora mismo?", "What trip are you planning or dreaming of right now?"),
      ],
      starters: [t("Hace tiempo que quiero…", "For a long time I've wanted to…"), t("Dentro de cinco años…", "In five years' time…"), t("Si tuviera un año libre…", "If I had a year off…")],
    },
  ],
};
