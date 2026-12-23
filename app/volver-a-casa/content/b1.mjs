// Volver a casa · B1: general life topics, experiences, opinions and hypotheses. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis destinos para opinar y contar: echar de menos, cambiar de opinión, las videollamadas, quejarse, los imprevistos y las dietas de moda.", "Six destinations to give opinions and tell stories: missing someone or something, changing your mind, video calls, complaining, the unexpected and fad diets."),
  categorias: [
    {
      icon: "🕯️", title: t("Echar de menos", "Missing someone or something"),
      questions: [
        t("¿Qué sonido u olor de una antigua casa tuya te vuelve de golpe a la memoria?", "Which sound or smell from an old home of yours suddenly comes back to you?"),
        t("¿Qué haces cuando la añoranza te pilla un domingo por la tarde?", "What do you do when homesickness catches you on a Sunday afternoon?"),
        t("¿Qué costumbre de tu familia empezaste a valorar cuando te alejaste?", "Which family habit did you start to value once you moved away?"),
        t("¿Cómo se echa de menos a alguien que sigue vivo pero ya no está en tu vida?", "How do you miss someone who is still alive but no longer in your life?"),
        t("¿Qué parte de tu vida actual crees que vas a añorar dentro de diez años?", "Which part of your current life do you think you'll miss in ten years?"),
      ],
      starters: [t("Echo de menos…", "I miss…"), t("Empecé a valorar…", "I started to value…"), t("Creo que voy a añorar…", "I think I'll miss…")],
    },
    {
      icon: "🔄", title: t("Cambiar de opinión", "Changing your mind"),
      questions: [
        t("¿Sobre qué tema importante pensabas lo contrario hace unos años?", "On which important topic did you think the opposite a few years ago?"),
        t("¿Qué argumento o experiencia te hizo cambiar de idea alguna vez?", "Which argument or experience ever made you change your mind?"),
        t("¿Por qué nos cuesta tanto reconocer en público que nos equivocamos?", "Why is it so hard for us to admit in public that we were wrong?"),
        t("¿Qué opinas de los políticos que cambian de postura?", "What do you think of politicians who change their position?"),
        t("¿En qué tema nunca vas a cambiar de opinión, pase lo que pase?", "On which topic will you never change your mind, whatever happens?"),
      ],
      starters: [t("Antes pensaba que…", "I used to think that…"), t("Me hizo cambiar…", "… made me change"), t("Nunca voy a cambiar sobre…", "I'll never change about…")],
    },
    {
      icon: "💻", title: t("Las videollamadas", "Video calls"),
      questions: [
        t("¿Con quién mantienes el contacto gracias a las videollamadas?", "Who do you keep in touch with thanks to video calls?"),
        t("¿Qué situación graciosa o incómoda viviste con la cámara encendida?", "What funny or awkward situation did you live through with the camera on?"),
        t("¿Qué se pierde cuando una reunión se hace por pantalla?", "What gets lost when a meeting is held on a screen?"),
        t("¿Cómo preparas tu fondo antes de una llamada importante?", "How do you get your background ready before an important call?"),
        t("¿Qué cosas nunca deberían decirse en una videollamada?", "What things should never be said on a video call?"),
      ],
      starters: [t("Gracias a las videollamadas…", "Thanks to video calls…"), t("Una vez, con la cámara encendida…", "Once, with the camera on…"), t("Se pierde…", "… gets lost")],
    },
    {
      icon: "😤", title: t("Quejarse", "Complaining"),
      questions: [
        t("¿De qué te quejas más a menudo sin darte cuenta?", "What do you complain about most often without realising it?"),
        t("¿Qué hoja de reclamaciones o reseña negativa te animaste a escribir?", "Which complaint form or negative review did you dare to write?"),
        t("¿Por qué quejarse con amigos a veces une más que alegrarse juntos?", "Why does complaining with friends sometimes bring people closer than celebrating together?"),
        t("¿Qué diferencia hay entre una persona crítica y una persona quejica?", "What's the difference between a critical person and a whiny one?"),
        t("¿Qué queja de tus padres entiendes ahora que eres adulto?", "Which of your parents' complaints do you understand now that you're an adult?"),
      ],
      starters: [t("Me quejo mucho de…", "I complain a lot about…"), t("Puse una reclamación por…", "I made a complaint about…"), t("Ahora entiendo que…", "Now I understand that…")],
    },
    {
      icon: "🌀", title: t("Los imprevistos", "The unexpected"),
      questions: [
        t("¿Qué imprevisto te arruinó un plan que llevabas meses preparando?", "Which unexpected event ruined a plan you had been preparing for months?"),
        t("¿Cómo reaccionas cuando algo se tuerce en el último minuto?", "How do you react when something goes wrong at the last minute?"),
        t("¿Qué imprevisto terminó siendo una de las mejores cosas que te pasaron?", "Which unexpected event ended up being one of the best things that happened to you?"),
        t("¿Qué guardas siempre por si acaso: dinero, una muda, un cargador?", "What do you always keep just in case: money, a change of clothes, a charger?"),
        t("¿Planificar mucho te da tranquilidad o te genera más ansiedad?", "Does planning a lot give you peace of mind or make you more anxious?"),
      ],
      starters: [t("Un imprevisto arruinó…", "Something unexpected ruined…"), t("Cuando algo se tuerce…", "When something goes wrong…"), t("Siempre llevo…", "I always carry…")],
    },
    {
      icon: "🥗", title: t("Las dietas de moda", "Fad diets"),
      questions: [
        t("¿Qué dieta de moda probaste o viste probar a alguien cercano?", "Which fad diet have you tried, or seen someone close to you try?"),
        t("¿Por qué crees que cada año aparece una dieta milagrosa nueva?", "Why do you think a new miracle diet appears every year?"),
        t("¿Qué comida te prohibieron de niño que hoy se considera sana?", "Which food were you forbidden as a child that is considered healthy today?"),
        t("¿Cómo afectan las dietas a las comidas en familia o con amigos?", "How do diets affect meals with family or friends?"),
        t("¿A quién le harías caso antes: a un médico, a tu abuela o a internet?", "Who would you listen to first: a doctor, your grandmother or the internet?"),
      ],
      starters: [t("Una vez probé…", "Once I tried…"), t("Creo que aparecen porque…", "I think they appear because…"), t("Le haría caso a…", "I would listen to…")],
    },
  ],
};
