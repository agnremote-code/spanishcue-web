// Mi yo de 2035 · A2: three versions of you: 2015, today and 2035. Past,
// present and simple future, side by side. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Hoy te sientas con tres versiones de ti: la de hace diez años, la de ahora y la de 2035. Comparas lo que eras, lo que eres y lo que serás.", "Today you sit down with three versions of yourself: the one from ten years ago, the one now and the one in 2035. You compare what you were, what you are and what you will be."),
  categorias: [
    {
      icon: "⏪", title: t("Tu yo de 2015", "Your 2015 self"),
      questions: [
        t("¿Dónde vivías hace diez años y cómo era tu habitación?", "Where did you live ten years ago, and what was your room like?"),
        t("¿Qué música escuchabas en 2015 que hoy te da vergüenza o nostalgia?", "What music did you listen to in 2015 that embarrasses you or makes you nostalgic today?"),
        t("¿Qué teléfono tenías hace diez años y qué aplicaciones usabas?", "What phone did you have ten years ago, and what apps did you use?"),
        t("¿Qué soñabas ser cuando tenías diez años menos?", "What did you dream of being when you were ten years younger?"),
        t("¿Qué ropa o peinado tuyo de aquella época no repetirías nunca?", "What clothes or hairstyle of yours from back then would you never repeat?"),
      ],
      starters: [t("Hace diez años vivía…", "Ten years ago I lived…"), t("Por aquel entonces escuchaba…", "Back then I listened to…"), t("Soñaba con…", "I dreamed of…")],
    },
    {
      icon: "🔄", title: t("Lo que cambió", "What changed"),
      questions: [
        t("¿Qué cambió más en tu vida en los últimos diez años?", "What changed most in your life in the last ten years?"),
        t("¿Qué amistad de entonces sigue igual y cuál desapareció?", "What friendship from back then is still the same, and which one disappeared?"),
        t("¿Qué miedo tenías antes que ya superaste?", "What fear did you have before that you've now overcome?"),
        t("¿Qué cosa nueva aprendiste que tu yo de 2015 no se creería?", "What new thing did you learn that your 2015 self wouldn't believe?"),
        t("¿Qué decisión de estos años cambió tu camino?", "What decision in these years changed your path?"),
      ],
      starters: [t("Lo que más cambió fue…", "What changed most was…"), t("Antes me daba miedo…, ahora…", "I used to be afraid of…, now…"), t("Mi yo de 2015 no se creería que…", "My 2015 self wouldn't believe that…")],
    },
    {
      icon: "🔮", title: t("Predicciones para 2035", "Predictions for 2035"),
      questions: [
        t("¿Dónde vivirás en 2035 y por qué te irás o te quedarás?", "Where will you live in 2035, and why will you leave or stay?"),
        t("¿Qué aparato que hoy usas mucho estará en un museo en 2035?", "What device you use a lot today will be in a museum in 2035?"),
        t("¿Cuánto costará el alquiler de un piso pequeño en tu ciudad dentro de diez años?", "How much will rent for a small flat in your city cost in ten years?"),
        t("¿Qué deporte o equipo será campeón en 2035, según tú?", "What sport or team will be champion in 2035, in your opinion?"),
        t("¿Qué cosa normal de hoy les parecerá rarísima a los niños de 2035?", "What normal thing today will seem really strange to children in 2035?"),
      ],
      starters: [t("En 2035 viviré…", "In 2035 I'll live…"), t("Estará en un museo…", "… will be in a museum."), t("A los niños les parecerá rarísimo que…", "Children will find it really strange that…")],
    },
    {
      icon: "📚", title: t("Trabajo y estudios", "Work and studies"),
      questions: [
        t("¿Qué trabajo tenías, o qué estudiabas, hace diez años?", "What job did you have, or what were you studying, ten years ago?"),
        t("¿Qué parte de tu trabajo hará una inteligencia artificial dentro de diez años?", "What part of your job will an AI do in ten years?"),
        t("¿Qué estudiarás o aprenderás antes de 2035?", "What will you study or learn before 2035?"),
        t("¿Qué jefe, profesor o compañero de estos años te enseñó más?", "What boss, teacher or colleague from these years taught you the most?"),
        t("¿Trabajarás menos horas en 2035? ¿Qué harás con el tiempo libre?", "Will you work fewer hours in 2035? What will you do with your free time?"),
      ],
      starters: [t("Hace diez años trabajaba…", "Ten years ago I worked…"), t("Una máquina hará…", "A machine will do…"), t("Aprenderé…", "I'll learn…")],
    },
    {
      icon: "❤️", title: t("Amor y amistad", "Love and friendship"),
      questions: [
        t("¿Cómo conociste a las personas más importantes de tu vida actual?", "How did you meet the most important people in your life now?"),
        t("¿Con qué amigo o amiga celebrarás tu cumpleaños de 2035?", "Which friend will you celebrate your 2035 birthday with?"),
        t("¿Qué le dirías a la persona de la que estabas enamorado o enamorada en 2015?", "What would you say to the person you were in love with in 2015?"),
        t("¿Qué tipo de familia tendrás, o te gustaría tener, en 2035?", "What kind of family will you have, or would you like to have, in 2035?"),
        t("¿Qué persona perdiste de vista y te gustaría encontrar otra vez?", "Who did you lose touch with that you'd like to find again?"),
      ],
      starters: [t("Nos conocimos…", "We met…"), t("Lo celebraré con…", "I'll celebrate it with…"), t("Me gustaría volver a ver a…", "I'd like to see … again.")],
    },
    {
      icon: "📦", title: t("La cápsula del tiempo", "The time capsule"),
      questions: [
        t("¿Qué tres objetos pondrías en una caja para abrirla en 2035?", "What three objects would you put in a box to open in 2035?"),
        t("¿Qué noticia de este año guardarías para recordarla en el futuro?", "What news story from this year would you keep to remember in the future?"),
        t("¿Qué pregunta le dejarías escrita a tu yo de 2035?", "What question would you leave written for your 2035 self?"),
        t("¿Qué promesa te harás hoy para cumplirla en diez años?", "What promise will you make yourself today to keep in ten years?"),
        t("¿Qué crees que pensará de ti tu yo de 2035 cuando lea esto?", "What do you think your 2035 self will think of you when they read this?"),
      ],
      starters: [t("Pondría…", "I'd put…"), t("Guardaría la noticia de…", "I'd keep the news about…"), t("Me prometo que…", "I promise myself that…")],
    },
  ],
};
