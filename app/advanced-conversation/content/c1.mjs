// Preguntas que dan ganas de hablar · C1: the original bank of the class, organized by level. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Personalidad, vínculos, dinero, futuro y cambio: preguntas que piden reflexión, matices y argumentos propios.", "Personality, bonds, money, the future and change: questions that call for reflection, nuance and your own arguments."),
  categorias: [
    {
      icon: "🧠", title: t("Personalidad y psicología", "Personality and psychology"),
      questions: [
        t("¿Cuánto de tu personalidad es realmente tuyo y cuánto aprendiste para adaptarte a los demás?", "How much of your personality is really yours, and how much did you learn to adapt to others?"),
        t("¿Qué rasgos de personalidad admiramos precisamente porque no tenemos que convivir con ellos todos los días?", "Which personality traits do we admire precisely because we don't have to live with them every day?"),
        t("¿Qué versión de uno mismo suele ser más auténtica: la que aparece cuando estamos solos o la que surge cuando estamos con las personas que más queremos?", "Which version of yourself is usually more authentic: the one that appears when we are alone or the one that emerges with the people we love most?"),
        t("¿Puede una persona conocerse muy bien y, aun así, interpretar completamente mal las razones por las que hace ciertas cosas?", "Can a person know themselves very well and still completely misread the reasons why they do certain things?"),
        t("¿En qué momento intentar “ser fiel a uno mismo” puede convertirse en una excusa para no cambiar?", "At what point can trying to \"be true to yourself\" become an excuse not to change?"),
      ],
      starters: [t("Me reconozco en…", "I recognise myself in…"), t("Hasta cierto punto…", "Up to a point…"), t("Lo curioso es que…", "The curious thing is that…")],
    },
    {
      icon: "❤️", title: t("Amor, citas y relaciones", "Love, dating and relationships"),
      questions: [
        t("¿Qué destruye antes una relación: un conflicto grave o una acumulación de pequeñas cosas que nunca parecen suficientemente importantes como para discutirlas?", "What destroys a relationship sooner: a serious conflict or a build-up of small things that never seem important enough to argue about?"),
        t("¿Hasta qué punto tenemos derecho a esperar que alguien cambie por nosotros cuando ese cambio también podría beneficiarlo personalmente?", "To what extent do we have the right to expect someone to change for us when that change could also benefit them personally?"),
        t("¿Cómo se puede amar profundamente a alguien y, a la vez, saber que una vida juntos no funcionaría?", "How can you love someone deeply and, at the same time, know that a life together wouldn't work?"),
        t("¿Qué pesa más en una relación larga: sentir que el otro nos comprende o sentir que, aunque no nos comprenda del todo, intenta hacerlo?", "What weighs more in a long relationship: feeling that the other person understands us, or feeling that, even if they don't fully understand us, they try to?"),
        t("¿Perdonar a alguien significa recuperar la confianza anterior o aceptar que la relación seguirá de otra manera?", "Does forgiving someone mean regaining the previous trust, or accepting that the relationship will continue in a different way?"),
      ],
      starters: [t("En mi experiencia…", "In my experience…"), t("Lo que suele pasar es que…", "What usually happens is that…"), t("No creo que…", "I don't think that…")],
    },
    {
      icon: "💰", title: t("Dinero y estilo de vida", "Money and lifestyle"),
      questions: [
        t("¿En qué momento la búsqueda de seguridad económica empieza paradójicamente a quitarnos la libertad que queríamos conseguir con ella?", "At what point does the search for financial security paradoxically start to take away the freedom we wanted to gain with it?"),
        t("¿Por qué solemos juzgar de manera diferente a alguien que desea muchísimo dinero y a alguien que desea muchísimo prestigio, aunque ambos busquen reconocimiento?", "Why do we tend to judge someone who wants a lot of money differently from someone who wants a lot of prestige, even though both seek recognition?"),
        t("¿Qué obligación moral queda de reducir la desigualdad cuando una sociedad ya garantiza que nadie viva en la miseria?", "What moral obligation remains to reduce inequality when a society already guarantees that nobody lives in poverty?"),
        t("¿Cómo se disfruta un lujo cuando su precio equivale a meses de trabajo de otra persona?", "How do you enjoy a luxury when its price equals months of someone else's work?"),
        t("¿Qué revela más sobre una persona: aquello en lo que está dispuesta a gastar mucho dinero o aquello por lo que se niega absolutamente a pagar?", "What reveals more about a person: what they are willing to spend a lot of money on, or what they absolutely refuse to pay for?"),
      ],
      starters: [t("Siempre he pensado que…", "I have always thought that…"), t("El problema de fondo es…", "The underlying problem is…"), t("Me resulta difícil…", "I find it difficult…")],
    },
    {
      icon: "🤯", title: t("Situaciones hipotéticas", "Hypothetical situations"),
      questions: [
        t("¿Qué harías con un millón de dólares si tuvieras que gastarlo en 24 horas?", "What would you do with a million dollars if you had to spend it in 24 hours?"),
        t("¿A quién elegirías si pudieras leerle la mente durante diez minutos?", "Whose mind would you choose to read for ten minutes if you could?"),
        t("¿Qué cambiarías de tu vida si nadie pudiera juzgarte durante un año?", "What would you change in your life if nobody could judge you for a year?"),
        t("¿Qué día de tu vida repetirías y qué observarías mejor esta vez?", "Which day of your life would you repeat, and what would you observe better this time?"),
        t("¿Qué sería lo más difícil de vivir seis meses sin internet?", "What would be the hardest thing about living six months without the internet?"),
      ],
      starters: [t("En ese caso, probablemente…", "In that case, I would probably…"), t("Lo primero que haría sería…", "The first thing I would do is…"), t("Me costaría mucho…", "It would be very hard for me…")],
    },
    {
      icon: "🔮", title: t("El futuro", "The future"),
      questions: [
        t("¿Qué gesto cotidiano de hoy te gustaría seguir repitiendo cuando seas mucho mayor?", "Which everyday gesture of today would you like to keep repeating when you are much older?"),
        t("¿Qué habilidad te gustaría aprender antes de que termine el próximo año?", "What skill would you like to learn before the end of next year?"),
        t("¿Qué trabajo crees que desaparecerá o cambiará mucho en el futuro?", "Which job do you think will disappear or change a lot in the future?"),
        t("¿Cómo cambiarán las relaciones personales con la tecnología?", "How will personal relationships change with technology?"),
        t("¿Qué promesa te gustaría hacerte a ti mismo/a para el futuro?", "What promise would you like to make yourself for the future?"),
      ],
      starters: [t("Sospecho que…", "I suspect that…"), t("Si las cosas siguen así…", "If things go on like this…"), t("Me ilusiona pensar que…", "I'm excited to think that…")],
    },
    {
      icon: "↗", title: t("Cambio personal", "Personal change"),
      questions: [
        t("¿Qué cambio de tu vida te asustó al principio pero terminó siendo positivo?", "Which change in your life scared you at first but ended up being positive?"),
        t("¿Cuándo sabes que es el momento de dejar algo atrás?", "When do you know it's time to leave something behind?"),
        t("¿Qué renuncia del pasado ves hoy con otros ojos?", "Which past sacrifice do you see differently today?"),
        t("¿Qué costumbre te gustaría abandonar y qué la hace difícil de cambiar?", "What habit would you like to drop, and what makes it hard to change?"),
        t("¿Qué te gustaría que fuera diferente en tu vida dentro de un año?", "What would you like to be different in your life a year from now?"),
      ],
      starters: [t("Al principio me asustó, pero…", "At first it scared me, but…"), t("Supe que era el momento cuando…", "I knew it was time when…"), t("Todavía me cuesta…", "I still find it hard…")],
    },
  ],
};
