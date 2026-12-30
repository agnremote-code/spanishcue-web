// Dar en el blanco · B1: B1: experiences, opinions and plans, one open idea per question. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar y opinar: los objetivos personales, las conversaciones difíciles, los amigos del trabajo, cuidar a alguien, participar en tu barrio y los días grises.", "Six topics to tell and give opinions about: personal goals, difficult conversations, friends from work, caring for someone, taking part in your neighbourhood and grey days."),
  categorias: [
    {
      icon: "🎯", title: t("Los objetivos personales", "Personal goals"),
      questions: [
        t("¿Qué objetivo cumpliste este año que hace tiempo parecía imposible?", "Which goal did you reach this year that once seemed impossible?"),
        t("¿Cómo sabes que un objetivo merece de verdad tu esfuerzo?", "How do you know a goal really deserves your effort?"),
        t("¿Qué meta abandonaste y hoy te alegras de haberlo hecho?", "Which goal did you give up that you're glad about today?"),
        t("¿Con quién compartes tus metas para no rendirte?", "Who do you share your goals with so you don't give up?"),
        t("¿Qué pasaría si dejaras de ponerte objetivos durante un año entero?", "What would happen if you stopped setting yourself goals for a whole year?"),
      ],
      starters: [t("Hace tiempo me parecía imposible…", "A while ago it seemed impossible to…"), t("Me alegra haber dejado…", "I'm glad I gave up…"), t("Un objetivo vale la pena cuando…", "A goal is worth it when…")],
    },
    {
      icon: "💬", title: t("Las conversaciones difíciles", "Difficult conversations"),
      questions: [
        t("¿Qué conversación pendiente llevas meses evitando?", "Which pending conversation have you been avoiding for months?"),
        t("¿Cómo empiezas a hablar de un tema que incomoda a todos?", "How do you start talking about a topic that makes everyone uncomfortable?"),
        t("¿Qué conversación difícil terminó mejor de lo que esperabas?", "Which difficult conversation ended better than you expected?"),
        t("¿Por qué nos cuesta tanto decir lo que sentimos en persona?", "Why is it so hard for us to say what we feel face to face?"),
        t("¿Qué frase te ayuda a bajar la tensión en una discusión?", "Which phrase helps you lower the tension in an argument?"),
      ],
      starters: [t("Llevo tiempo evitando hablar de…", "I've been avoiding talking about…"), t("Para empezar, suelo decir…", "To start, I usually say…"), t("Terminó mejor porque…", "It ended better because…")],
    },
    {
      icon: "🧑‍🤝‍🧑", title: t("Los amigos del trabajo", "Friends from work"),
      questions: [
        t("¿Qué compañero de trabajo se convirtió en un amigo de verdad?", "Which colleague became a real friend?"),
        t("¿Qué cambia cuando un amigo pasa a ser tu jefe?", "What changes when a friend becomes your boss?"),
        t("¿Hasta dónde cuentas tu vida privada a los compañeros?", "How much of your private life do you tell your colleagues?"),
        t("¿Cómo se nota que un equipo se lleva bien fuera de la oficina?", "How can you tell that a team gets on well outside the office?"),
        t("¿Qué amistad del trabajo se terminó cuando uno de los dos se fue?", "Which friendship from work ended when one of you left?"),
      ],
      starters: [t("Un compañero que hoy es amigo…", "A colleague who is now a friend…"), t("A mis compañeros les cuento…", "I tell my colleagues…"), t("Se nota cuando…", "You can tell when…")],
    },
    {
      icon: "🤲", title: t("Cuidar a alguien", "Caring for someone"),
      questions: [
        t("¿A quién cuidaste cuando estaba enfermo y qué aprendiste?", "Who did you look after when they were ill, and what did you learn?"),
        t("¿Qué te resulta más difícil cuando cuidas a otra persona?", "What do you find hardest when you look after someone else?"),
        t("¿Cómo te gusta que te cuiden cuando estás mal?", "How do you like to be looked after when you feel bad?"),
        t("¿Quién cuida a las personas que siempre cuidan a los demás?", "Who looks after the people who always look after others?"),
        t("¿Qué pequeño gesto te hizo sentir cuidado esta semana?", "What small gesture made you feel cared for this week?"),
      ],
      starters: [t("Cuidar a alguien me enseña que…", "Caring for someone teaches me that…"), t("Lo más difícil es…", "The hardest thing is…"), t("Un gesto que me cuida es…", "A gesture that makes me feel cared for is…")],
    },
    {
      icon: "🏡", title: t("Participar en tu barrio", "Taking part in your neighbourhood"),
      questions: [
        t("¿Qué harías para mejorar tu barrio si tuvieras un fin de semana libre?", "What would you do to improve your neighbourhood if you had a free weekend?"),
        t("¿Qué vecino hace mucho por los demás sin que nadie lo sepa?", "Which neighbour does a lot for others without anyone knowing?"),
        t("¿Por qué mucha gente no conoce a quien vive en la puerta de al lado?", "Why do many people not know who lives next door?"),
        t("¿Qué iniciativa de barrio viste funcionar de verdad?", "Which neighbourhood initiative have you seen really work?"),
        t("¿Qué te haría ir a una reunión de vecinos?", "What would make you go to a residents' meeting?"),
      ],
      starters: [t("En mi barrio haría…", "In my neighbourhood I would do…"), t("Hay un vecino que…", "There's a neighbour who…"), t("Iría a una reunión si…", "I would go to a meeting if…")],
    },
    {
      icon: "🌫️", title: t("Los días grises", "Grey days"),
      questions: [
        t("¿Qué haces para salvar un día que empezó torcido?", "What do you do to rescue a day that started badly?"),
        t("¿Qué te dice la gente cuando te ve sin ganas de nada?", "What do people say to you when they see you with no energy for anything?"),
        t("¿Qué canción, lugar o persona te sube el ánimo enseguida?", "Which song, place or person lifts your mood straight away?"),
        t("¿Por qué a veces nos sentimos tristes sin ningún motivo claro?", "Why do we sometimes feel sad for no clear reason?"),
        t("¿Qué aprendiste de un invierno especialmente largo?", "What did you learn from an especially long winter?"),
      ],
      starters: [t("Para salvar el día, yo…", "To rescue the day, I…"), t("Me sube el ánimo…", "What lifts my mood is…"), t("Aquel invierno me enseñó…", "That winter taught me…")],
    },
  ],
};
