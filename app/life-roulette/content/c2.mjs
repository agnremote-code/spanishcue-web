// La ruleta de tu vida · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Azar, destino, memoria, identidad, felicidad y finitud: preguntas abiertas para pensar la vida en voz alta, con ideas complejas y propias.", "Chance, destiny, memory, identity, happiness and finitude: open questions to think aloud about life, with complex ideas of your own."),
  categorias: [
    {
      icon: "🎰", title: t("Azar", "Chance"),
      questions: [
        t("¿Qué lugar le das al azar cuando cuentas la historia de tu vida?", "What place do you give chance when you tell the story of your life?"),
        t("¿Por qué necesitamos encontrar un sentido incluso en lo que fue pura casualidad?", "Why do we need to find meaning even in what was pure coincidence?"),
        t("¿Qué cambiaría en tu vida si una sola coincidencia no hubiera ocurrido?", "What would change in your life if a single coincidence hadn't happened?"),
        t("¿Qué consuela más: creer en el azar o en algún tipo de destino?", "What is more comforting: believing in chance or in some kind of destiny?"),
        t("¿Qué decisión dejarías en manos de una moneda sin dudar?", "What decision would you leave to a coin toss without hesitating?"),
      ],
      starters: [t("Si soy sincero o sincera…", "If I'm honest…"), t("Necesitamos un sentido porque…", "We need meaning because…"), t("Todo dependió de…", "It all depended on…")],
    },
    {
      icon: "🧶", title: t("Destino y voluntad", "Destiny and will"),
      questions: [
        t("¿Cuánto de tu vida sientes que elegiste y cuánto simplemente sucedió?", "How much of your life do you feel you chose, and how much simply happened?"),
        t("¿Qué patrones familiares repetiste aunque te prometiste no hacerlo?", "What family patterns did you repeat even though you promised yourself you wouldn't?"),
        t("¿Qué momento de tu vida parecía escrito y cuál fue fruto de tu voluntad?", "Which moment of your life seemed written, and which was the result of your will?"),
        t("¿Cómo cambia la responsabilidad personal si creemos en el destino?", "How does personal responsibility change if we believe in destiny?"),
        t("¿Qué camino rechazaste que otros consideraban tu destino natural?", "Which path did you reject that others considered your natural destiny?"),
      ],
      starters: [t("Diría que fue mi decisión…", "I would say it was my decision…"), t("Me prometí no…, y sin embargo…", "I promised myself not to…, and yet…"), t("Rechacé…", "I rejected…")],
    },
    {
      icon: "🗃️", title: t("Memoria", "Memory"),
      questions: [
        t("¿Hasta qué punto somos lo que recordamos de nosotros mismos?", "To what extent are we what we remember about ourselves?"),
        t("¿Qué parte de tu pasado cuentas siempre mejor de lo que fue?", "What part of your past do you always tell better than it was?"),
        t("¿Qué deberíamos olvidar como sociedad y qué no deberíamos olvidar nunca?", "What should we forget as a society, and what should we never forget?"),
        t("¿Cómo cambia nuestra memoria ahora que lo fotografiamos todo?", "How is our memory changing now that we photograph everything?"),
        t("¿Qué recuerdo de otra persona has adoptado como si fuera tuyo?", "Which memory of someone else's have you adopted as if it were yours?"),
      ],
      starters: [t("Somos, en parte…", "We are, in part…"), t("Sospecho que…", "I suspect that…"), t("No deberíamos olvidar…", "We shouldn't forget…")],
    },
    {
      icon: "🎭", title: t("Máscaras", "Masks"),
      questions: [
        t("¿Qué versión de ti conoce cada círculo de tu vida?", "Which version of you does each circle of your life know?"),
        t("¿Cuándo una máscara social protege y cuándo empieza a asfixiar?", "When does a social mask protect, and when does it start to suffocate?"),
        t("¿Qué parte de ti solo aparece cuando hablas otro idioma?", "What part of you only appears when you speak another language?"),
        t("¿Qué persona te conoce sin ninguna máscara y cómo llegó a ese lugar?", "Who knows you without any mask, and how did they get there?"),
        t("¿Qué te costaría mostrar de ti en una reunión de trabajo?", "What would be hard for you to show of yourself in a work meeting?"),
      ],
      starters: [t("Cada círculo conoce…", "Each circle knows…"), t("Protege mientras…", "It protects as long as…"), t("Llegó ahí porque…", "They got there because…")],
    },
    {
      icon: "☀️", title: t("Felicidad posible", "Possible happiness"),
      questions: [
        t("¿Qué es para ti la felicidad: un estado, una práctica o una ilusión retrospectiva?", "What is happiness for you: a state, a practice or a retrospective illusion?"),
        t("¿Qué época que viviste como difícil hoy recuerdas como feliz?", "Which period you lived as difficult do you remember today as happy?"),
        t("¿Qué expectativas de felicidad nos impone la cultura en la que vivimos?", "What expectations of happiness does the culture we live in impose on us?"),
        t("¿Cuánto bienestar estarías dispuesto o dispuesta a sacrificar por un propósito?", "How much wellbeing would you be willing to sacrifice for a purpose?"),
        t("¿Qué persona aparentemente sencilla te enseñó algo sobre ser feliz?", "Which apparently simple person taught you something about being happy?"),
      ],
      starters: [t("Me inclino a pensar que…", "I'm inclined to think that…"), t("En su momento…, pero ahora…", "At the time…, but now…"), t("Me enseñó que…", "They taught me that…")],
    },
    {
      icon: "⏱️", title: t("Finitud", "Finitude"),
      questions: [
        t("¿Cómo cambiaría tu manera de vivir si fueras más consciente de que el tiempo se acaba?", "How would your way of living change if you were more aware that time runs out?"),
        t("¿Por qué hablamos tan poco de la muerte en la vida cotidiana?", "Why do we talk so little about death in everyday life?"),
        t("¿Qué conversación no te gustaría dejar pendiente con nadie?", "Which conversation would you not like to leave unfinished with anyone?"),
        t("¿Qué harías distinto si la vida durara el doble?", "What would you do differently if life lasted twice as long?"),
        t("¿Qué te gustaría haber entendido antes de llegar a la vejez?", "What would you like to have understood before reaching old age?"),
      ],
      starters: [t("Si fuera más consciente…", "If I were more aware…"), t("Evitamos el tema porque…", "We avoid the subject because…"), t("No quiero dejar pendiente…", "I don't want to leave unfinished…")],
    },
  ],
};
