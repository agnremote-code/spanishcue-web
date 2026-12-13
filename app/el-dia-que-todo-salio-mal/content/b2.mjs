// El día que todo salió mal · B2: real crises, from failure at work to storms
// and floods, and the resilience they demand. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Algunos días malos son anécdotas; otros son crisis de verdad. Hoy hablamos de fracasos, rupturas, catástrofes y caos colectivo, y de lo que hace falta para levantarse después.", "Some bad days are anecdotes; others are real crises. Today we talk about failures, break-ups, catastrophes and collective chaos, and what it takes to get back up afterwards."),
  categorias: [
    {
      icon: "📦", title: t("El fracaso profesional", "Professional failure"),
      questions: [
        t("¿Qué proyecto en el que pusiste muchas ilusiones fracasó, y qué parte de responsabilidad te corresponde?", "Which project you put a lot of hope into failed, and how much of the responsibility is yours?"),
        t("¿Qué te parece la idea, tan repetida, de que fracasar es necesario para triunfar?", "What do you think of the much-repeated idea that failing is necessary to succeed?"),
        t("¿Cómo reaccionaste la vez que te rechazaron en un trabajo, una beca o un casting que deseabas?", "How did you react the time you were rejected for a job, grant or casting you wanted?"),
        t("¿Qué te dice tu entorno cuando las cosas no salen y qué te gustaría que te dijeran en realidad?", "What do the people around you say when things don't work out, and what would you actually like them to say?"),
        t("¿En qué momento decidiste abandonar algo, y cómo supiste que no era rendirse sino elegir?", "At what moment did you decide to give something up, and how did you know it wasn't giving in but choosing?"),
      ],
      starters: [t("Puse tanta ilusión que…", "I put so much hope in it that…"), t("Me parece un discurso un poco…", "It seems a somewhat… message to me."), t("Supe que no era rendirse cuando…", "I knew it wasn't giving in when…")],
    },
    {
      icon: "🏥", title: t("Cuando falla la salud", "When your health fails"),
      questions: [
        t("¿Qué te enseñó una enfermedad, propia o de alguien cercano, sobre lo que de verdad importa?", "What did an illness, your own or someone close to you, teach you about what really matters?"),
        t("¿Cómo cambia tu manera de ver el día a día después de un susto médico?", "How does your view of everyday life change after a medical scare?"),
        t("¿Qué opinas de las listas de espera en la sanidad pública de tu país?", "What do you think of the waiting lists in your country's public health system?"),
        t("¿Qué tipo de apoyo necesitas cuando estás enfermo o enferma: compañía, silencio o soluciones?", "What kind of support do you need when you are ill: company, silence or solutions?"),
        t("¿Qué hábito empezaste o abandonaste después de un aviso de tu cuerpo?", "What habit did you start or drop after a warning from your body?"),
      ],
      starters: [t("Me quedó claro que lo importante es…", "It became clear to me that what matters is…"), t("Desde aquel susto,…", "Since that scare,…"), t("Lo que necesito es…", "What I need is…")],
    },
    {
      icon: "💔", title: t("Rupturas", "Break-ups"),
      questions: [
        t("¿Qué ruptura, amorosa o de amistad, te dolió más de lo que esperabas?", "Which break-up, romantic or with a friend, hurt you more than you expected?"),
        t("¿Qué es peor para ti: que te dejen sin explicación o con una explicación cruel?", "What is worse for you: being left without an explanation or with a cruel one?"),
        t("¿Qué opinas de terminar una relación por mensaje o desapareciendo sin decir nada?", "What do you think of ending a relationship by message or by disappearing without a word?"),
        t("¿Qué hiciste para recuperarte, y qué cosa no te sirvió de nada?", "What did you do to recover, and what was no use at all?"),
        t("¿Con qué expareja o examigo te reconciliaste, o te gustaría reconciliarte?", "Which ex or former friend did you make up with, or would you like to make up with?"),
      ],
      starters: [t("Me dolió especialmente porque…", "It hurt especially because…"), t("Me parece una falta de respeto que…", "It seems disrespectful to me that…"), t("Lo que me ayudó de verdad fue…", "What really helped me was…")],
    },
    {
      icon: "🌪️", title: t("Catástrofes que nos tocan", "Catastrophes that affect us"),
      questions: [
        t("¿Qué catástrofe natural de los últimos años te impactó más, aunque no la vivieras en persona?", "Which natural disaster of recent years shocked you most, even if you didn't live through it in person?"),
        t("¿Cómo te preparas, o no te preparas, ante olas de calor, inundaciones o incendios cada vez más frecuentes?", "How do you prepare, or not prepare, for increasingly frequent heatwaves, floods or fires?"),
        t("¿Qué opinas de cómo responden los gobiernos cuando una tormenta o una riada arrasa un pueblo?", "What do you think of how governments respond when a storm or a flood devastates a town?"),
        t("¿Qué harías en las primeras horas si una emergencia te obligara a dejar tu casa?", "What would you do in the first hours if an emergency forced you to leave your home?"),
        t("¿Qué historia de solidaridad después de una tragedia te devolvió la fe en la gente?", "What story of solidarity after a tragedy restored your faith in people?"),
      ],
      starters: [t("Me impactó mucho porque…", "It shocked me a lot because…"), t("Sinceramente, no me preparo nada:…", "Honestly, I don't prepare at all:…"), t("Lo primero que haría sería…", "The first thing I would do is…")],
    },
    {
      icon: "✈️", title: t("Caos colectivo", "Collective chaos"),
      questions: [
        t("¿Cuál fue la peor huelga, cancelación o atasco que te arruinó un plan importante?", "What was the worst strike, cancellation or traffic jam that ruined an important plan for you?"),
        t("¿Cómo reaccionas cuando estás atrapado o atrapada con desconocidos durante horas?", "How do you react when you are stuck with strangers for hours?"),
        t("¿Qué derechos reclamarías a una aerolínea o a una empresa que te deja tirado o tirada?", "What rights would you claim from an airline or a company that leaves you stranded?"),
        t("¿Qué te parece que algunas personas graben el caos para subirlo a las redes en lugar de ayudar?", "What do you think of people who film the chaos to post it on social media instead of helping?"),
        t("¿Qué aprendiste de ti mismo o de ti misma durante el confinamiento de la pandemia?", "What did you learn about yourself during the pandemic lockdown?"),
      ],
      starters: [t("Me arruinó… porque…", "It ruined… because…"), t("En esas situaciones suelo…", "In those situations I usually…"), t("Exigiría que…", "I would demand that…")],
    },
    {
      icon: "🌱", title: t("Levantarse", "Getting back up"),
      questions: [
        t("¿Qué persona de tu vida admiras por cómo se levantó después de un golpe muy duro?", "Who in your life do you admire for how they got back up after a very hard blow?"),
        t("¿Qué te ayuda más a salir de una mala racha: hablar, trabajar, moverte o esconderte un tiempo?", "What helps you most to get out of a bad patch: talking, working, moving or hiding away for a while?"),
        t("¿Qué parte de una crisis tuya pasada hoy agradeces, aunque fuera dolorosa?", "What part of a past crisis of yours are you grateful for today, even though it was painful?"),
        t("¿Qué diferencia ves entre ser resiliente y aguantar en silencio lo que no deberías aguantar?", "What difference do you see between being resilient and silently putting up with what you shouldn't?"),
        t("¿Qué le dirías a tu yo de aquel peor día si pudieras sentarte a su lado?", "What would you say to your self on that worst day if you could sit beside them?"),
      ],
      starters: [t("Admiro a… porque…", "I admire… because…"), t("Lo que más me ayuda es…", "What helps me most is…"), t("Le diría que…", "I would tell them that…")],
    },
  ],
};
