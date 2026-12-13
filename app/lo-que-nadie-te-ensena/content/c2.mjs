// Lo que nadie te enseña · C2: general adult life topics, deep open questions for nuanced debate. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir a fondo: la sabiduría, la culpa, el azar, la ambición, la compasión y el silencio. Matizas, contraargumentas y llevas cada idea a tu propia vida.", "Six topics for in-depth debate: wisdom, guilt, chance, ambition, compassion and silence. You add nuance, counter-argue and bring each idea into your own life."),
  categorias: [
    {
      icon: "🦉", title: t("La sabiduría", "Wisdom"),
      questions: [
        t("¿Qué distingue a una persona sabia de una simplemente culta o inteligente?", "What sets a wise person apart from one who is merely cultured or intelligent?"),
        t("¿Qué lección esencial de la vida solo se entiende cuando ya es tarde para aprovecharla?", "Which essential life lesson is only understood when it's too late to make use of it?"),
        t("¿Hasta qué punto la experiencia garantiza sabiduría, o puede volvernos más necios y obstinados?", "To what extent does experience guarantee wisdom, or can it make us more foolish and stubborn?"),
        t("¿Qué persona sin estudios te ha dado la lección de vida más lúcida que recuerdas?", "Which person without formal education gave you the most lucid life lesson you remember?"),
        t("¿Qué verdad incómoda sobre la vida adulta le transmitirías a tu yo de quince años?", "Which uncomfortable truth about adult life would you pass on to your fifteen-year-old self?"),
      ],
      starters: [t("Para mí, la sabiduría consiste en…", "For me, wisdom lies in…"), t("Solo se entiende tarde que…", "You only understand late that…"), t("A mi yo de quince años le diría…", "I'd tell my fifteen-year-old self…")],
    },
    {
      icon: "⚖️", title: t("La culpa", "Guilt"),
      questions: [
        t("¿Qué diferencia de fondo hay entre sentirse culpable y hacerse responsable de algo?", "What is the fundamental difference between feeling guilty and taking responsibility for something?"),
        t("¿Qué culpas heredadas de tu educación sigues arrastrando aunque racionalmente no tengan sentido?", "Which guilt inherited from your upbringing do you still carry even though it makes no rational sense?"),
        t("¿Cumple la culpa colectiva por los errores históricos de un país alguna función útil?", "Does collective guilt for a country's historical wrongs serve any useful purpose?"),
        t("¿En qué medida la industria del consumo se alimenta de nuestras pequeñas culpas cotidianas?", "To what extent does the consumer industry feed on our small everyday guilts?"),
        t("¿Qué haría falta para que te perdonaras algo que todavía no te has perdonado?", "What would it take for you to forgive yourself something you haven't forgiven yet?"),
      ],
      starters: [t("Sentirse culpable no es lo mismo que…", "Feeling guilty is not the same as…"), t("Sigo arrastrando…", "I still carry…"), t("Para perdonarme necesitaría…", "To forgive myself I would need…")],
    },
    {
      icon: "🎰", title: t("El azar", "Chance"),
      questions: [
        t("¿Qué encuentro fortuito cambió de forma decisiva el rumbo de tu vida?", "Which chance encounter decisively changed the course of your life?"),
        t("¿Por qué nos cuesta tanto aceptar que buena parte de nuestro éxito se debe a la suerte?", "Why is it so hard for us to accept that much of our success is down to luck?"),
        t("¿Qué peso real le das al azar frente a las decisiones cuando miras tu biografía?", "What real weight do you give chance against decisions when you look at your life story?"),
        t("¿Qué revela de una sociedad su relación con la lotería, las apuestas y los horóscopos?", "What does a society's relationship with the lottery, betting and horoscopes reveal about it?"),
        t("¿Cómo se convive con la idea de que una tragedia puede ocurrir sin ningún motivo?", "How do you live with the idea that a tragedy can happen for no reason at all?"),
      ],
      starters: [t("Todo cambió por casualidad cuando…", "Everything changed by chance when…"), t("Reconocer la suerte implica…", "Acknowledging luck means…"), t("Mirando atrás, el azar…", "Looking back, chance…")],
    },
    {
      icon: "🚀", title: t("La ambición", "Ambition"),
      questions: [
        t("¿Cuándo la ambición deja de ser un motor y se convierte en una forma de insatisfacción permanente?", "When does ambition stop being a driving force and become a form of permanent dissatisfaction?"),
        t("¿Por qué la ambición se juzga de forma tan distinta según quién la manifieste?", "Why is ambition judged so differently depending on who shows it?"),
        t("¿Qué ambición de juventud abandonaste y qué dice eso de la persona que eres hoy?", "Which youthful ambition did you abandon, and what does that say about who you are today?"),
        t("¿Puede una sociedad sin grandes ambiciones individuales ser más feliz que una competitiva?", "Can a society without big individual ambitions be happier than a competitive one?"),
        t("¿Qué tipo de ambición te parece noble y cuál te resulta sospechosa?", "What kind of ambition seems noble to you, and which seems suspicious?"),
      ],
      starters: [t("La ambición se vuelve un problema cuando…", "Ambition becomes a problem when…"), t("Abandoné la idea de…", "I gave up the idea of…"), t("Me parece noble la ambición de…", "I find noble the ambition to…")],
    },
    {
      icon: "🕊️", title: t("La compasión", "Compassion"),
      questions: [
        t("¿Se agota la compasión cuando las noticias nos muestran sufrimiento ajeno todos los días?", "Does compassion run dry when the news shows us other people's suffering every day?"),
        t("¿Qué diferencia hay entre la compasión genuina y la lástima que humilla a quien la recibe?", "What is the difference between genuine compassion and the pity that humiliates whoever receives it?"),
        t("¿Por qué solemos ser más compasivos con los desconocidos que con nosotros mismos?", "Why are we often more compassionate with strangers than with ourselves?"),
        t("¿Qué persona difícil de tu vida entendiste mejor al conocer su historia?", "Which difficult person in your life did you understand better once you knew their story?"),
        t("¿Debería la compasión tener límites cuando alguien hace daño de forma reiterada?", "Should compassion have limits when someone repeatedly does harm?"),
      ],
      starters: [t("La compasión se agota cuando…", "Compassion runs dry when…"), t("La lástima, en cambio…", "Pity, on the other hand…"), t("Conocer su historia me hizo ver…", "Knowing their story made me see…")],
    },
    {
      icon: "🤫", title: t("El silencio", "Silence"),
      questions: [
        t("¿Qué silencio en tu familia dijo más que cualquier conversación?", "Which silence in your family said more than any conversation?"),
        t("¿En qué situaciones callar a tiempo te parece más valiente que decir lo que piensas?", "In which situations does keeping quiet in time seem braver to you than saying what you think?"),
        t("¿Por qué tantas culturas temen el silencio en una conversación y otras lo valoran?", "Why do so many cultures fear silence in a conversation while others value it?"),
        t("¿Qué lugar del mundo te ha regalado el silencio más profundo que recuerdas?", "Which place in the world gave you the deepest silence you remember?"),
        t("¿Qué secreto ajeno guardas sabiendo que contarlo cambiaría la vida de alguien?", "Which secret of someone else's do you keep, knowing that telling it would change someone's life?"),
      ],
      starters: [t("En mi familia se callaba…", "In my family people kept quiet about…"), t("Callar a tiempo es valiente cuando…", "Keeping quiet in time is brave when…"), t("El silencio más profundo lo encontré en…", "I found the deepest silence in…")],
    },
  ],
};
