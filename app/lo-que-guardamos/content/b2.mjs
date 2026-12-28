// Lo que guardamos · B2: society and personal choices, arguing a point of view. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir: acumular cosas, el teletrabajo, los datos personales, la donación de órganos, los celos y el turismo masivo.", "Six topics for debate: hoarding things, remote work, personal data, organ donation, jealousy and mass tourism."),
  categorias: [
    {
      icon: "🧺", title: t("Acumular cosas", "Hoarding things"),
      questions: [
        t("¿Por qué nos cuesta tanto deshacernos de objetos que no usamos?", "Why do we find it so hard to get rid of things we don't use?"),
        t("¿El minimalismo es una liberación o una moda para quien puede permitírsela?", "Is minimalism a liberation or a trend for those who can afford it?"),
        t("¿Qué dice de una persona lo que guarda en el trastero?", "What does what someone keeps in their storage room say about them?"),
        t("¿Te costaría vivir un año con solo cien objetos?", "Would you find it hard to live for a year with only a hundred objects?"),
        t("¿Heredar las cosas de alguien es un regalo o una carga?", "Is inheriting someone's belongings a gift or a burden?"),
      ],
      starters: [t("Nos cuesta porque…", "We find it hard because…"), t("Para mí el minimalismo…", "For me minimalism…"), t("Sería un regalo si…", "It would be a gift if…")],
    },
    {
      icon: "💻", title: t("El teletrabajo", "Remote work"),
      questions: [
        t("¿Qué se gana y qué se pierde cuando trabajamos desde casa?", "What do we gain and what do we lose when we work from home?"),
        t("¿Las empresas deberían poder obligar a volver a la oficina?", "Should companies be able to force people back to the office?"),
        t("¿Cómo pones límites entre el trabajo y la vida cuando todo pasa en el mismo lugar?", "How do you set limits between work and life when everything happens in the same place?"),
        t("¿Crees que el teletrabajo cambiará cómo son las ciudades?", "Do you think remote work will change what cities are like?"),
        t("¿Se puede crear una amistad de verdad con compañeros que solo ves en una pantalla?", "Can you build a real friendship with colleagues you only see on a screen?"),
      ],
      starters: [t("Se gana… pero se pierde…", "You gain… but you lose…"), t("No deberían porque…", "They shouldn't because…"), t("Yo pongo límites…", "I set limits by…")],
    },
    {
      icon: "🔐", title: t("Los datos personales", "Personal data"),
      questions: [
        t("¿Qué sabe tu móvil de ti que no sabe tu familia?", "What does your phone know about you that your family doesn't?"),
        t("¿Cambiarías tu privacidad por servicios gratis?", "Would you trade your privacy for free services?"),
        t("¿Lees alguna vez las condiciones antes de aceptar una aplicación?", "Do you ever read the terms before accepting an app?"),
        t("¿Quién debería ser dueño de los datos que generamos cada día?", "Who should own the data we generate every day?"),
        t("¿Te molesta que la publicidad parezca leerte la mente?", "Does it bother you that ads seem to read your mind?"),
      ],
      starters: [t("Mi móvil sabe…", "My phone knows…"), t("No lo cambiaría porque…", "I wouldn't trade it because…"), t("Los datos deberían ser de…", "Data should belong to…")],
    },
    {
      icon: "🫀", title: t("La donación de órganos", "Organ donation"),
      questions: [
        t("¿Hablaste alguna vez con tu familia sobre donar tus órganos?", "Have you ever talked to your family about donating your organs?"),
        t("¿Debería ser todo el mundo donante salvo que diga lo contrario?", "Should everyone be a donor unless they say otherwise?"),
        t("¿Donarías un riñón a un desconocido?", "Would you donate a kidney to a stranger?"),
        t("¿Por qué crees que a mucha gente le cuesta decidirlo?", "Why do you think many people find it hard to decide?"),
        t("¿Donar sangre debería tener alguna recompensa?", "Should giving blood come with some kind of reward?"),
      ],
      starters: [t("En mi familia…", "In my family…"), t("Estoy a favor/en contra porque…", "I'm for/against it because…"), t("Cuesta decidir porque…", "It's hard to decide because…")],
    },
    {
      icon: "💚", title: t("Los celos", "Jealousy"),
      questions: [
        t("¿Los celos son una prueba de amor o una señal de alarma?", "Is jealousy a proof of love or a warning sign?"),
        t("¿De quién sentiste envidia o celos alguna vez y qué aprendiste?", "Who have you ever felt envy or jealousy towards and what did you learn?"),
        t("¿Las redes sociales nos hacen más celosos?", "Do social networks make us more jealous?"),
        t("¿Pueden ser sanos los celos entre hermanos o amigos?", "Can jealousy between siblings or friends be healthy?"),
        t("¿Mirarías el móvil de tu pareja si tuvieras dudas?", "Would you check your partner's phone if you had doubts?"),
      ],
      starters: [t("Para mí los celos…", "For me jealousy…"), t("Tuve celos de…", "I was jealous of…"), t("Nunca/Tal vez…", "Never/Maybe…")],
    },
    {
      icon: "🧳", title: t("El turismo masivo", "Mass tourism"),
      questions: [
        t("¿Qué lugar que te encantaba quedó arruinado por el turismo?", "Which place you loved was ruined by tourism?"),
        t("¿Te parece justo limitar la entrada de turistas a una ciudad?", "Do you think it's fair to limit the number of tourists entering a city?"),
        t("¿Eres un turista que molesta? ¿Cómo lo sabes?", "Are you an annoying tourist? How do you know?"),
        t("¿Los pisos turísticos ayudan a la economía o expulsan a los vecinos?", "Do holiday flats help the economy or push residents out?"),
        t("¿Prefieres viajar a lugares famosos o a sitios donde nadie va?", "Do you prefer travelling to famous places or to places nobody goes?"),
      ],
      starters: [t("Quedó arruinado…", "It was ruined…"), t("Es justo si…", "It's fair if…"), t("Prefiero viajar a…", "I prefer travelling to…")],
    },
  ],
};
