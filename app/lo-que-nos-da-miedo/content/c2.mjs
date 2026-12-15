// Lo que nos da miedo · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta: el coraje, la memoria colectiva, el ocio, la inmortalidad, los tabúes y el orgullo.", "Six topics to think aloud about: courage, collective memory, leisure, immortality, taboos and pride."),
  categorias: [
    {
      icon: "🦁", title: t("El coraje", "Courage"),
      questions: [
        t("¿Qué diferencia hay entre el valor de quien no siente miedo y el de quien lo siente y actúa igual?", "What is the difference between the courage of someone who feels no fear and that of someone who feels it and acts anyway?"),
        t("¿Qué acto de coraje silencioso, sin testigos ni aplausos, admiras en alguien?", "Which quiet act of courage, with no witnesses or applause, do you admire in someone?"),
        t("¿Cuándo la valentía se convierte en temeridad o en vanidad?", "When does bravery turn into recklessness or vanity?"),
        t("¿Qué forma de cobardía toleramos socialmente sin llamarla por su nombre?", "Which form of cowardice do we tolerate socially without calling it by its name?"),
        t("¿Qué te exigiría más coraje: decir una verdad incómoda o cambiar de opinión en público?", "What would demand more courage from you: telling an uncomfortable truth or changing your mind in public?"),
      ],
      starters: [t("El verdadero valor consiste en…", "True courage consists in…"), t("Admiro a quien…", "I admire anyone who…"), t("Se vuelve temeridad cuando…", "It becomes recklessness when…")],
    },
    {
      icon: "🏛️", title: t("La memoria colectiva", "Collective memory"),
      questions: [
        t("¿Qué debería recordar un país de su pasado aunque le duela?", "What should a country remember about its past even if it hurts?"),
        t("¿Quién tiene derecho a decidir qué estatuas se mantienen y cuáles se retiran?", "Who has the right to decide which statues stay and which are removed?"),
        t("¿Qué se pierde cuando una sociedad elige olvidar para poder convivir?", "What is lost when a society chooses to forget in order to live together?"),
        t("¿Qué relato del pasado aprendiste en el colegio y luego descubriste incompleto?", "Which account of the past did you learn at school and later find was incomplete?"),
        t("¿Qué responsabilidad tienen los nietos sobre lo que hicieron sus abuelos?", "What responsibility do grandchildren have for what their grandparents did?"),
      ],
      starters: [t("Un país debería recordar…", "A country should remember…"), t("Olvidar tiene un precio: …", "Forgetting has a price: …"), t("En el colegio me contaron que…", "At school I was told that…")],
    },
    {
      icon: "🍃", title: t("El ocio", "Leisure"),
      questions: [
        t("¿Por qué nos cuesta tanto descansar sin sentir que estamos perdiendo el tiempo?", "Why do we find it so hard to rest without feeling we are wasting time?"),
        t("¿Qué diferencia hay entre el ocio que te llena y el entretenimiento que te vacía?", "What is the difference between leisure that fills you and entertainment that empties you?"),
        t("¿Qué pasaría con nuestra identidad si el trabajo dejara de ocupar el centro de la vida?", "What would happen to our identity if work stopped being at the centre of life?"),
        t("¿Qué actividad inútil, sin ningún fin práctico, consideras imprescindible?", "Which useless activity, with no practical purpose, do you consider essential?"),
        t("¿Cómo se ha convertido el tiempo libre en otra forma de rendimiento?", "How has free time become another form of performance?"),
      ],
      starters: [t("Nos cuesta porque…", "We find it hard because…"), t("Lo que me llena es…", "What fills me is…"), t("Para mí es imprescindible…", "For me … is essential")],
    },
    {
      icon: "♾️", title: t("La inmortalidad", "Immortality"),
      questions: [
        t("¿En qué condiciones aceptarías vivir para siempre?", "Under what conditions would you agree to live forever?"),
        t("¿Qué le daría sentido a una vida que no terminara nunca?", "What would give meaning to a life that never ended?"),
        t("¿Qué desigualdades nuevas surgirían si solo los ricos pudieran alargar la vida?", "What new inequalities would arise if only the rich could extend their lives?"),
        t("¿Qué deja una persona tras de sí que la hace, de algún modo, inmortal?", "What does a person leave behind that makes them, in some way, immortal?"),
        t("¿Cómo cambiaría el amor si supiéramos que tenemos siglos por delante?", "How would love change if we knew we had centuries ahead of us?"),
      ],
      starters: [t("Solo aceptaría si…", "I'd only accept if…"), t("Le daría sentido…", "What would give it meaning is…"), t("Lo que nos sobrevive es…", "What outlives us is…")],
    },
    {
      icon: "🤐", title: t("Los tabúes", "Taboos"),
      questions: [
        t("¿Qué tabú de tu infancia ha desaparecido por completo y cuál sigue intacto?", "Which taboo from your childhood has completely disappeared and which remains intact?"),
        t("¿Qué tema sigue siendo imposible de tratar en una cena familiar?", "Which topic is still impossible to discuss at a family dinner?"),
        t("¿Qué función cumplen los tabúes en la cohesión de un grupo?", "What function do taboos serve in holding a group together?"),
        t("¿Qué tema que hoy se considera normal será tabú dentro de cincuenta años?", "Which topic considered normal today will be taboo in fifty years?"),
        t("¿Quién se beneficia de que ciertos asuntos no se nombren?", "Who benefits when certain matters go unspoken?"),
      ],
      starters: [t("Cuando era niño no se hablaba de…", "When I was a child nobody talked about…"), t("En mi familia nadie toca…", "In my family nobody touches on…"), t("Dentro de cincuenta años…", "In fifty years…")],
    },
    {
      icon: "🪞", title: t("El orgullo", "Pride"),
      questions: [
        t("¿Cuándo el orgullo nos protege y cuándo nos aísla de los demás?", "When does pride protect us and when does it isolate us from others?"),
        t("¿Qué disculpa no pediste nunca por orgullo y todavía pesa?", "Which apology did you never make out of pride that still weighs on you?"),
        t("¿Qué diferencia ves entre la dignidad y el amor propio herido?", "What difference do you see between dignity and wounded self-esteem?"),
        t("¿Qué logro tuyo te enorgullece aunque nadie más lo conozca?", "Which achievement of yours makes you proud even though nobody else knows about it?"),
        t("¿Qué orgullo heredado de tu familia te gustaría dejar atrás?", "Which pride inherited from your family would you like to leave behind?"),
      ],
      starters: [t("El orgullo me protege cuando…", "Pride protects me when…"), t("Me costó pedir perdón a…", "It was hard for me to apologise to…"), t("Me enorgullece…", "I'm proud of…")],
    },
  ],
};
