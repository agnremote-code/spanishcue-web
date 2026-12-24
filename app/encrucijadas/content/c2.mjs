// Encrucijadas · C2: general adult life topics, abstract and philosophical questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis caminos para pensar a fondo: lo que no elegimos, el mal menor, el sacrificio, la soberbia, el absurdo y la dignidad.", "Six paths for deep thinking: what we don't choose, the lesser evil, sacrifice, pride, the absurd and dignity."),
  categorias: [
    {
      icon: "🎲", title: t("Lo que no elegimos", "What we don't choose"),
      questions: [
        t("¿Qué parte de quien eres se decidió antes de que pudieras elegir nada?", "What part of who you are was decided before you could choose anything?"),
        t("¿Somos responsables de lo que hacemos con una herencia que no pedimos?", "Are we responsible for what we do with an inheritance we didn't ask for?"),
        t("¿Cómo se construye una vida libre sobre un cuerpo, una lengua y una época impuestos?", "How do you build a free life on an imposed body, language and era?"),
        t("¿Qué alivio y qué condena hay en aceptar lo que no depende de nosotros?", "What relief and what sentence lie in accepting what doesn't depend on us?"),
        t("¿Hasta qué punto elegir demasiado nos hace más infelices que no poder elegir?", "To what extent does too much choice make us unhappier than having none?"),
      ],
      starters: [t("Antes de elegir ya estaba…", "Before choosing I already had…"), t("Aceptarlo alivia porque…", "Accepting it is a relief because…"), t("Elegir demasiado…", "Too much choice…")],
    },
    {
      icon: "🩹", title: t("El mal menor", "The lesser evil"),
      questions: [
        t("¿Elegir el mal menor nos absuelve del mal que de todos modos causamos?", "Does choosing the lesser evil absolve us of the harm we cause anyway?"),
        t("¿Qué ocurre con una sociedad que vota siempre al menos malo?", "What happens to a society that always votes for the least bad option?"),
        t("¿En qué dilema de tu vida no había ninguna opción limpia?", "In which dilemma of your life was there no clean option at all?"),
        t("¿Puede una mentira piadosa ser moralmente superior a una verdad cruel?", "Can a white lie be morally superior to a cruel truth?"),
        t("¿Quién decide qué mal es el menor cuando los afectados son otros?", "Who decides which evil is the lesser when those affected are other people?"),
      ],
      starters: [t("Elegir el mal menor no…", "Choosing the lesser evil doesn't…"), t("Una sociedad así acaba…", "A society like that ends up…"), t("No había opción limpia cuando…", "There was no clean option when…")],
    },
    {
      icon: "🕯️", title: t("El sacrificio", "Sacrifice"),
      questions: [
        t("¿Qué sacrificio de tus padres o abuelos todavía te pesa o te inspira?", "Which sacrifice by your parents or grandparents still weighs on you or inspires you?"),
        t("¿Tiene sentido sacrificar el presente por un futuro que quizá no llegue?", "Does it make sense to sacrifice the present for a future that may never come?"),
        t("¿Cuándo un sacrificio se convierte en una deuda que se le cobra al otro?", "When does a sacrifice become a debt that is charged to the other person?"),
        t("¿Por qué las culturas admiran tanto a quien se sacrifica por los demás?", "Why do cultures admire so much those who sacrifice themselves for others?"),
        t("¿Qué renunciarías a tener para que alguien desconocido viviera mejor?", "What would you give up so that a stranger could live better?"),
      ],
      starters: [t("Me inspira que…", "It inspires me that…"), t("Se convierte en deuda cuando…", "It becomes a debt when…"), t("Renunciaría a…", "I would give up…")],
    },
    {
      icon: "🦚", title: t("La soberbia", "Pride"),
      questions: [
        t("¿Dónde está la frontera entre la confianza en uno mismo y la soberbia?", "Where is the border between self-confidence and arrogance?"),
        t("¿Por qué la soberbia se consideraba el primero de los pecados?", "Why was pride considered the first of the sins?"),
        t("¿Qué error tuyo nació de creer que no necesitabas a nadie?", "Which mistake of yours was born from believing you needed nobody?"),
        t("¿Necesitan los grandes creadores cierta arrogancia para atreverse?", "Do great creators need a certain arrogance in order to dare?"),
        t("¿Qué soberbias colectivas, de una época o un país, ves hoy?", "Which collective forms of arrogance, of an era or a country, do you see today?"),
      ],
      starters: [t("La frontera está en…", "The border is…"), t("Era el primer pecado porque…", "It was the first sin because…"), t("Hoy veo soberbia en…", "Today I see arrogance in…")],
    },
    {
      icon: "🌀", title: t("El absurdo", "The absurd"),
      questions: [
        t("¿Qué situación de tu vida te pareció tan absurda que solo pudiste reírte?", "Which situation in your life seemed so absurd that all you could do was laugh?"),
        t("¿Hace falta encontrarle un sentido a la vida o basta con vivirla?", "Do we need to find a meaning in life, or is it enough to live it?"),
        t("¿Por qué el humor absurdo funciona tan bien en tiempos de crisis?", "Why does absurd humour work so well in times of crisis?"),
        t("¿Qué normas sociales te parecen absurdas aunque las cumplas cada día?", "Which social norms seem absurd to you even though you follow them every day?"),
        t("¿Cómo se sostiene una rutina sabiendo que el universo no nos debe ninguna explicación?", "How do you keep up a routine knowing the universe owes us no explanation?"),
      ],
      starters: [t("Fue tan absurdo que…", "It was so absurd that…"), t("Basta con vivirla porque…", "It's enough to live it because…"), t("Cumplo cada día…", "Every day I follow…")],
    },
    {
      icon: "🏛️", title: t("La dignidad", "Dignity"),
      questions: [
        t("¿La dignidad se tiene por el hecho de ser humano o se gana con lo que hacemos?", "Do we have dignity simply by being human, or do we earn it through what we do?"),
        t("¿Qué trabajos o situaciones ponen a prueba la dignidad de una persona?", "Which jobs or situations test a person's dignity?"),
        t("¿Cuándo viste a alguien conservar la dignidad en un momento humillante?", "When did you see someone keep their dignity at a humiliating moment?"),
        t("¿Puede perderse la dignidad o solo pueden arrebatártela los demás?", "Can you lose your dignity, or can only others take it from you?"),
        t("¿Qué lugar ocupa la dignidad en una economía que lo mide todo en productividad?", "What place does dignity have in an economy that measures everything in productivity?"),
      ],
      starters: [t("La dignidad se tiene porque…", "We have dignity because…"), t("Conservó la dignidad cuando…", "They kept their dignity when…"), t("En esta economía…", "In this economy…")],
    },
  ],
};
