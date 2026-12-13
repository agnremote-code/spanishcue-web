// Si pudiera volver atrás · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis debates de la vida adulta: lo que harías distinto, participar en política, medio ambiente, emprender, apariencias y lecturas que cambian. Argumentas, matizas y cuentas experiencias.", "Six debates of adult life: what you would do differently, taking part in politics, the environment, starting a business, appearances and books that change you. You argue, add nuance and share experiences."),
  categorias: [
    {
      icon: "🔁", title: t("Lo que harías distinto", "What you would do differently"),
      questions: [
        t("¿Qué etapa de tu vida vivirías con más calma si pudieras repetirla?", "Which stage of your life would you live more calmly if you could repeat it?"),
        t("¿Qué conversación pendiente tendrías antes que nada?", "Which pending conversation would you have first of all?"),
        t("¿Qué miedo te impidió hacer algo que ahora harías sin dudar?", "What fear stopped you from doing something you would now do without hesitating?"),
        t("¿Hasta qué punto los errores te hicieron quien eres?", "To what extent did your mistakes make you who you are?"),
        t("¿Qué parte de tu pasado no cambiarías por nada del mundo?", "What part of your past would you not change for anything in the world?"),
      ],
      starters: [t("Si pudiera repetir esa etapa…", "If I could repeat that stage…"), t("Ahora haría…", "Now I would…"), t("No cambiaría…", "I wouldn't change…")],
    },
    {
      icon: "🗳️", title: t("Participar en política", "Taking part in politics"),
      questions: [
        t("¿Qué forma de participar en la sociedad te parece más útil que votar?", "What way of taking part in society seems more useful to you than voting?"),
        t("¿Por qué crees que muchos jóvenes desconfían de los partidos?", "Why do you think many young people distrust political parties?"),
        t("¿Qué causa te haría salir a la calle a protestar?", "What cause would make you take to the streets in protest?"),
        t("¿Qué opinas de hablar de política en las cenas familiares?", "What do you think about talking politics at family dinners?"),
        t("¿Qué debería saber cualquier persona antes de votar?", "What should anyone know before voting?"),
      ],
      starters: [t("Más útil que votar es…", "More useful than voting is…"), t("Saldría a la calle por…", "I would take to the streets for…"), t("En mi familia, la política…", "In my family, politics…")],
    },
    {
      icon: "🌍", title: t("Medio ambiente", "The environment"),
      questions: [
        t("¿Qué gesto ecológico te parece más simbólico que eficaz?", "Which eco-friendly gesture seems more symbolic than effective to you?"),
        t("¿A qué comodidad renunciarías por el planeta?", "What comfort would you give up for the planet?"),
        t("¿Quién debería pagar más por la crisis climática?", "Who should pay more for the climate crisis?"),
        t("¿Cómo cambió el paisaje del lugar donde creciste?", "How has the landscape of the place where you grew up changed?"),
        t("¿Qué te da esperanza cuando piensas en el futuro del planeta?", "What gives you hope when you think about the future of the planet?"),
      ],
      starters: [t("Me parece simbólico…", "It seems symbolic to me…"), t("Renunciaría a…", "I would give up…"), t("Me da esperanza…", "What gives me hope is…")],
    },
    {
      icon: "🚀", title: t("Emprender", "Starting a business"),
      questions: [
        t("¿Qué negocio montarías si no tuvieras miedo a perder dinero?", "What business would you start if you weren't afraid of losing money?"),
        t("¿Qué rasgo de personalidad hace falta para emprender?", "What personality trait do you need to start a business?"),
        t("¿Qué opinas de la presión de convertir cada afición en negocio?", "What do you think about the pressure to turn every hobby into a business?"),
        t("¿Qué aprende alguien de un negocio que fracasa?", "What does someone learn from a business that fails?"),
        t("¿Qué te parece la idea de ser tu propio jefe?", "What do you think of the idea of being your own boss?"),
      ],
      starters: [t("Montaría…", "I would start…"), t("Hace falta ser…", "You need to be…"), t("Ser tu propio jefe…", "Being your own boss…")],
    },
    {
      icon: "🎭", title: t("Apariencias", "Appearances"),
      questions: [
        t("¿Cuánto influye la primera impresión en tus decisiones?", "How much does a first impression influence your decisions?"),
        t("¿Qué aparentamos los adultos para encajar?", "What do adults pretend in order to fit in?"),
        t("¿Qué prejuicio sobre alguien tuviste que corregir?", "What prejudice about someone did you have to correct?"),
        t("¿Qué dice de una persona su manera de vestir, según tú?", "What does the way a person dresses say about them, in your view?"),
        t("¿Cuándo es necesario disimular lo que sientes?", "When is it necessary to hide what you feel?"),
      ],
      starters: [t("La primera impresión…", "The first impression…"), t("Aparentamos…", "We pretend…"), t("Tuve que corregir…", "I had to correct…")],
    },
    {
      icon: "📖", title: t("Lecturas que cambian", "Books that change you"),
      questions: [
        t("¿Qué libro leíste en el momento justo de tu vida?", "Which book did you read at just the right moment of your life?"),
        t("¿Qué libro obligatorio del colegio odiaste y hoy releerías?", "Which compulsory school book did you hate that you would reread today?"),
        t("¿Qué historia de ficción te ayudó a entender a alguien real?", "Which work of fiction helped you understand a real person?"),
        t("¿Qué se pierde cuando leemos solo textos cortos en pantallas?", "What is lost when we only read short texts on screens?"),
        t("¿Qué libro regalarías a alguien que está pasando un mal momento?", "What book would you give someone who is going through a bad time?"),
      ],
      starters: [t("Ese libro me llegó cuando…", "That book reached me when…"), t("Hoy lo releería porque…", "Today I would reread it because…"), t("Le regalaría…", "I would give them…")],
    },
  ],
};
