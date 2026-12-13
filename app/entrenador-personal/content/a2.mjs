// Entrenador personal · A2: your own story beyond the gym. Childhood games,
// starting something new, falls and frights, proud moments, food and family,
// and a first round giving orders. Past tenses plus a first taste of the imperative. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Todos tenemos historias de esfuerzo: un juego de la infancia, un primer día difícil, una caída tonta o un logro que nadie vio. Hoy las cuentas.", "We all have stories of effort: a childhood game, a hard first day, a silly fall or an achievement nobody saw. Today you tell them."),
  categorias: [
    {
      icon: "🏫", title: t("Cuando era pequeño", "When I was little"),
      questions: [
        t("¿A qué jugabas en la calle o en el patio cuando eras pequeño?", "What did you play in the street or in the playground when you were little?"),
        t("¿Qué hacías los veranos de tu infancia para no aburrirte?", "What did you do in the summers of your childhood so you didn't get bored?"),
        t("¿Quién era la persona más activa de tu familia y qué hacía?", "Who was the most active person in your family, and what did they do?"),
        t("¿Qué te daba vergüenza hacer delante de tus compañeros de clase?", "What were you embarrassed to do in front of your classmates?"),
        t("¿Qué querías ser de mayor y qué pasó con ese sueño?", "What did you want to be when you grew up, and what happened to that dream?"),
      ],
      starters: [t("Cuando era pequeño, jugaba…", "When I was little, I played…"), t("Me daba vergüenza…", "I was embarrassed to…"), t("Quería ser…", "I wanted to be…")],
    },
    {
      icon: "🚪", title: t("Empezar algo nuevo", "Starting something new"),
      questions: [
        t("¿Qué cosa nueva empezaste el año pasado y cómo te fue?", "What new thing did you start last year, and how did it go?"),
        t("¿Qué primer día de trabajo, de curso o de deporte fue muy difícil?", "Which first day at work, on a course or at a sport was very hard?"),
        t("¿Qué costumbre de tus veinte años ya no forma parte de tu vida?", "Which habit from your twenties is no longer part of your life?"),
        t("¿Qué frase de alguien te dio fuerza para seguir adelante?", "What phrase from someone gave you strength to keep going?"),
        t("¿Qué aprendiste la última vez que hiciste algo por primera vez?", "What did you learn the last time you did something for the first time?"),
      ],
      starters: [t("El año pasado empecé…", "Last year I started…"), t("El primer día fue…", "The first day was…"), t("Una vez alguien me dijo…", "Once someone told me…")],
    },
    {
      icon: "🩹", title: t("Caídas y sustos", "Falls and frights"),
      questions: [
        t("¿Qué accidente tonto tuviste y cómo terminó la historia?", "What silly accident did you have, and how did the story end?"),
        t("¿Qué día estabas agotado pero seguiste adelante igual?", "On which day were you exhausted but kept going anyway?"),
        t("¿Qué hiciste la última vez que pasaste varios días en cama?", "What did you do the last time you spent several days in bed?"),
        t("¿Qué cosa dejaste de hacer por miedo a lastimarte o a quedar mal?", "What did you stop doing for fear of getting hurt or looking bad?"),
        t("¿Quién te cuidó cuando lo necesitabas y cómo lo hizo?", "Who looked after you when you needed it, and how?"),
      ],
      starters: [t("Una vez me caí…", "Once I fell…"), t("Estaba muy cansado, pero…", "I was very tired, but…"), t("Me cuidó…", "I was looked after by…")],
    },
    {
      icon: "🏅", title: t("Momentos de orgullo", "Proud moments"),
      questions: [
        t("¿De qué logro personal te sentiste más orgulloso este año?", "Which personal achievement made you proudest this year?"),
        t("¿Qué reto aceptaste solo para demostrarle algo a otra persona?", "What challenge did you accept just to prove something to someone else?"),
        t("¿Qué elogio o felicitación recuerdas todavía?", "What compliment or congratulations do you still remember?"),
        t("¿Qué viaje o caminata te dejó agotado pero feliz?", "Which trip or hike left you exhausted but happy?"),
        t("¿Qué reto de este año sigue esperando en tu lista?", "Which challenge for this year is still waiting on your list?"),
      ],
      starters: [t("Mi mayor logro fue…", "My biggest achievement was…"), t("Acepté el reto porque…", "I accepted the challenge because…"), t("En mi lista sigue…", "Still on my list is…")],
    },
    {
      icon: "🍲", title: t("Comida y familia", "Food and family"),
      questions: [
        t("¿Qué comía tu familia los domingos cuando eras pequeño?", "What did your family eat on Sundays when you were little?"),
        t("¿Qué verdura te obligaban a comer en el colegio?", "What vegetable were you made to eat at school?"),
        t("¿Qué dieta de moda probaste tú o alguien de tu familia?", "What fad diet did you or someone in your family try?"),
        t("¿Qué comías cuando estabas nervioso antes de un examen?", "What did you eat when you were nervous before an exam?"),
        t("¿Qué receta de tu familia aprendiste a cocinar con alguien mayor?", "Which family recipe did you learn to cook with an older relative?"),
      ],
      starters: [t("Los domingos comíamos…", "On Sundays we ate…"), t("En el colegio me obligaban a…", "At school they made me…"), t("Me ayudaba a cocinarla…", "I was helped to cook it by…")],
    },
    {
      icon: "📣", title: t("Tú das las órdenes", "You give the orders"),
      questions: [
        t("¿Qué tres órdenes le das a un amigo que quiere cambiar su vida?", "What three orders do you give a friend who wants to change their life?"),
        t("¿Qué consejo le diste a alguien y después no seguiste tú?", "What advice did you give someone and then not follow yourself?"),
        t("¿Qué le dices a un compañero que llega tarde todos los días?", "What do you say to a co-worker who arrives late every day?"),
        t("¿Qué rutina de diez minutos le preparas a tu madre o a tu abuelo?", "What ten-minute routine do you prepare for your mother or your grandfather?"),
        t("¿Qué norma pusiste en tu casa que nadie cumplió?", "What rule did you set at home that nobody followed?"),
      ],
      starters: [t("Primero, deja…", "First, stop…"), t("Levántate y…", "Get up and…"), t("No vuelvas a…", "Don't ever… again.")],
    },
  ],
};
