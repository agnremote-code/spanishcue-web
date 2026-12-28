// Un año más · A2: experiences and habits, past tenses and comparisons. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar tu experiencia: los propósitos de año nuevo, los exámenes, los apagones, arreglar cosas, los disfraces y las excursiones del colegio.", "Six topics to talk about your experience: New Year's resolutions, exams, power cuts, fixing things, costumes and school trips."),
  categorias: [
    {
      icon: "🎯", title: t("Los propósitos de año nuevo", "New Year's resolutions"),
      questions: [
        t("¿Qué promesa de enero dejaste olvidada en un cajón este año?", "Which January promise did you leave forgotten in a drawer this year?"),
        t("¿Cuántas semanas suelen durar tus propósitos de año nuevo?", "How many weeks do your New Year's resolutions usually last?"),
        t("¿Qué propósito de otro año sí cumpliste y cómo lo lograste?", "Which resolution from another year did you actually keep and how?"),
        t("¿Por qué crees que la gente abandona sus propósitos en febrero?", "Why do you think people give up their resolutions in February?"),
        t("¿Qué propósito pequeño y realista te pondrías para el año que viene?", "What small, realistic resolution would you set for next year?"),
      ],
      starters: [t("Cada enero me prometo…", "Every January I promise myself…"), t("El año que lo logré…", "The year I managed it…"), t("Para el año que viene…", "For next year…")],
    },
    {
      icon: "📝", title: t("Los exámenes", "Exams"),
      questions: [
        t("¿Qué examen de tu vida recuerdas con más nervios?", "Which exam in your life do you remember as the most nerve-racking?"),
        t("¿Estudiabas el día antes o con semanas de tiempo?", "Did you study the day before or weeks ahead?"),
        t("¿Qué truco usabas para memorizar fechas o fórmulas?", "What trick did you use to memorise dates or formulas?"),
        t("¿Qué examen aprobaste cuando pensabas que ibas a suspender?", "Which exam did you pass when you thought you would fail?"),
        t("¿Qué examen de la vida real no se estudia en ningún libro?", "What real-life exam can't be studied in any book?"),
      ],
      starters: [t("Los peores nervios fueron en…", "The worst nerves were in…"), t("Yo estudiaba…", "I used to study…"), t("Mi truco era…", "My trick was…")],
    },
    {
      icon: "🔦", title: t("Los apagones", "Power cuts"),
      questions: [
        t("¿Qué juego de mesa sacan en tu casa cuando no hay electricidad?", "Which board game comes out in your home when there is no electricity?"),
        t("¿Dónde guardas las linternas y las velas para una noche sin luz?", "Where do you keep torches and candles for a night without power?"),
        t("¿Qué aparato echarías más de menos en un día entero sin electricidad?", "Which device would you miss most in a whole day without electricity?"),
        t("¿Cómo pasaban las noches tus abuelos antes de tener televisión?", "How did your grandparents spend their evenings before they had TV?"),
        t("¿Qué conversación inesperada tuviste a oscuras con tu familia o tus vecinos?", "What unexpected conversation did you have in the dark with family or neighbours?"),
      ],
      starters: [t("Cuando se fue la luz…", "When the power went out…"), t("Echaría de menos…", "I'd miss…"), t("Mis abuelos por la noche…", "At night my grandparents…")],
    },
    {
      icon: "🔧", title: t("Arreglar cosas", "Fixing things"),
      questions: [
        t("¿Qué cosa de tu casa arreglaste tú solo viendo un vídeo?", "What thing in your home did you fix yourself by watching a video?"),
        t("¿A quién llamas cuando se rompe un grifo o un enchufe?", "Who do you call when a tap or a socket breaks?"),
        t("¿Qué aparato roto sigues guardando porque piensas arreglarlo algún día?", "Which broken device do you still keep because you plan to fix it one day?"),
        t("¿Qué arreglo casero salió peor de lo que estaba antes?", "Which home repair ended up worse than before?"),
        t("¿Quién de tu familia tenía una caja de herramientas sagrada?", "Who in your family had a sacred toolbox?"),
      ],
      starters: [t("Una vez arreglé…", "Once I fixed…"), t("Cuando algo se rompe, llamo a…", "When something breaks, I call…"), t("Mi madre me enseñó a…", "My mother taught me to…")],
    },
    {
      icon: "🎭", title: t("Los disfraces", "Costumes"),
      questions: [
        t("¿De qué te disfrazaste en tu fiesta más divertida?", "What did you dress up as at your most fun party?"),
        t("¿Qué disfraz de tu infancia hizo tu familia en casa?", "Which childhood costume did your family make at home?"),
        t("¿Prefieres un disfraz gracioso, elegante o que dé miedo?", "Do you prefer a funny, elegant or scary costume?"),
        t("¿Qué personaje famoso elegirías para disfrazarte este año?", "Which famous character would you choose to dress up as this year?"),
        t("¿Por qué crees que a los adultos les cuesta disfrazarse?", "Why do you think adults find it hard to dress up?"),
      ],
      starters: [t("Me disfracé de…", "I dressed up as…"), t("De niño mi familia me hizo…", "As a child my family made me…"), t("A los adultos les cuesta porque…", "Adults find it hard because…")],
    },
    {
      icon: "🚌", title: t("Las excursiones del colegio", "School trips"),
      questions: [
        t("¿Adónde te llevó la excursión escolar que más te marcó?", "Where did the school trip that left the biggest mark on you take you?"),
        t("¿Qué llevabas en la mochila para comer en las excursiones?", "What did you take in your backpack to eat on school trips?"),
        t("¿Qué travesura hicieron tus compañeros en un viaje escolar?", "What mischief did your classmates get up to on a school trip?"),
        t("¿Con quién te sentabas en el autocar de las excursiones?", "Who did you sit with on the coach on school trips?"),
        t("¿Qué excursión escolar organizarías hoy para unos niños de diez años?", "What school trip would you organise today for ten-year-olds?"),
      ],
      starters: [t("La excursión que más recuerdo…", "The trip I remember most…"), t("En la mochila llevaba…", "In my backpack I had…"), t("Yo los llevaría a…", "I would take them to…")],
    },
  ],
};
