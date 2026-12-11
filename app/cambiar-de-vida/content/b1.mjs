// Cambiar de vida · B1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida adulta: dejar un trabajo, el amor de pareja, hacer amigos de adulto, ahorrar, aprender algo nuevo y desconectarse. Opinas, explicas y das ejemplos.", "Six topics of adult life: leaving a job, love, making friends as an adult, saving, learning something new and disconnecting. You give your opinion, explain and give examples."),
  categorias: [
    {
      icon: "🚪", title: t("Dejar un trabajo", "Leaving a job"),
      questions: [
        t("¿Qué tendría que pasar para que dejaras tu trabajo mañana?", "What would have to happen for you to leave your job tomorrow?"),
        t("¿Conoces a alguien que dejó todo para dedicarse a su pasión? ¿Le salió bien?", "Do you know someone who left everything to follow their passion? Did it work out?"),
        t("¿Qué pesa más al elegir un empleo: el sueldo, el horario o la gente?", "What matters more when choosing a job: the salary, the hours or the people?"),
        t("¿Qué señales te dicen que es hora de cambiar de trabajo?", "What signs tell you it's time to change jobs?"),
        t("¿Qué profesión te imaginas para ti cuando tengas canas?", "What profession do you imagine for yourself when you have grey hair?"),
      ],
      starters: [t("Dejaría mi trabajo si…", "I would leave my job if…"), t("Para mí pesa más…", "For me what matters more is…"), t("Es hora de cambiar cuando…", "It's time to change when…")],
    },
    {
      icon: "❤️", title: t("El amor de pareja", "Love"),
      questions: [
        t("¿Qué hace que una pareja dure muchos años?", "What makes a couple last many years?"),
        t("¿Qué cambia en el amor cuando se vive bajo el mismo techo?", "What changes in love when you live under the same roof?"),
        t("¿Qué te enamora primero de una persona: la risa, la mirada o la conversación?", "What makes you fall for a person first: their laugh, their eyes or their conversation?"),
        t("¿Qué detalle pequeño demuestra amor mejor que un gran regalo?", "What small detail shows love better than a big present?"),
        t("¿Qué consejo sobre el amor te dieron que resultó cierto?", "What advice about love were you given that turned out to be true?"),
      ],
      starters: [t("Una pareja dura cuando…", "A couple lasts when…"), t("Creo que el amor…", "I think love…"), t("Un buen consejo fue…", "A good piece of advice was…")],
    },
    {
      icon: "🫂", title: t("Hacer amigos de adulto", "Making friends as an adult"),
      questions: [
        t("¿Qué diferencia hay entre la amistad de los veinte y la de los cuarenta?", "What is the difference between friendship in your twenties and in your forties?"),
        t("¿Dónde conociste a tu amigo más reciente?", "Where did you meet your most recent friend?"),
        t("¿Qué amistad se enfrió sin que nadie tuviera la culpa?", "Which friendship cooled without anyone being to blame?"),
        t("¿Qué esperas de un amigo que no esperas de un compañero?", "What do you expect from a friend that you don't expect from a colleague?"),
        t("¿Cuántos amigos de verdad necesita una persona para estar bien?", "How many real friends does a person need to be well?"),
      ],
      starters: [t("A los cuarenta, la amistad…", "At forty, friendship…"), t("Lo conocí en…", "I met them at…"), t("De un amigo espero…", "From a friend I expect…")],
    },
    {
      icon: "🐷", title: t("Ahorrar", "Saving"),
      questions: [
        t("¿Para qué estás ahorrando ahora mismo, aunque sea poco?", "What are you saving for right now, even if it's only a little?"),
        t("¿Qué gasto pequeño eliminarías primero si necesitaras dinero?", "Which small expense would you cut first if you needed money?"),
        t("¿Qué error con el dinero no volverías a cometer?", "What money mistake would you never make again?"),
        t("¿Disfrutar el dinero hoy o guardarlo para mañana? ¿Qué eliges?", "Enjoy money today or keep it for tomorrow? Which do you choose?"),
        t("¿Cuál fue la mejor inversión de tu vida, aunque no fuera de dinero?", "What was the best investment of your life, even if it wasn't money?"),
      ],
      starters: [t("Estoy ahorrando para…", "I'm saving for…"), t("No volvería a…", "I would never again…"), t("Mi mejor inversión fue…", "My best investment was…")],
    },
    {
      icon: "🧠", title: t("Aprender algo nuevo", "Learning something new"),
      questions: [
        t("¿Qué aprendiste de adulto que te cambió la rutina?", "What did you learn as an adult that changed your routine?"),
        t("¿Qué habilidad te da vergüenza no tener todavía?", "What skill are you embarrassed not to have yet?"),
        t("¿Cómo aprendes mejor: con un profesor, con libros o probando?", "How do you learn best: with a teacher, with books or by trying?"),
        t("¿Qué te frena cuando quieres empezar algo desde cero?", "What holds you back when you want to start something from scratch?"),
        t("¿Qué sabes hacer tan bien que podrías dar clases?", "What can you do so well that you could teach it?"),
      ],
      starters: [t("Ahora sé…", "Now I know how to…"), t("Me da vergüenza no saber…", "I'm embarrassed not to know how to…"), t("Podría dar clases de…", "I could teach…")],
    },
    {
      icon: "📵", title: t("Desconectarse", "Disconnecting"),
      questions: [
        t("¿Qué harías con las horas que pasas en el móvil?", "What would you do with the hours you spend on your phone?"),
        t("¿Qué notas en tu cabeza después de un día sin pantallas?", "What do you notice in your head after a day without screens?"),
        t("¿Contestas mensajes del trabajo fuera de tu horario? ¿Por qué?", "Do you answer work messages outside working hours? Why?"),
        t("¿Qué lugar de tu vida es una zona libre de teléfonos?", "Which place in your life is a phone-free zone?"),
        t("¿Qué recuperarías si pasaras menos tiempo conectado?", "What would you get back if you spent less time online?"),
      ],
      starters: [t("Con esas horas…", "With those hours…"), t("Sin pantallas noto…", "Without screens I notice…"), t("Recuperaría…", "I would get back…")],
    },
  ],
};
