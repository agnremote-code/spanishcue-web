// Cuestión de suerte · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir con matices: nacer con suerte, el alcohol en la vida social, las aplicaciones de citas, votar, separar el trabajo de la vida privada y el deporte profesional.", "Six topics to debate with nuance: being born lucky, alcohol in social life, dating apps, voting, keeping work apart from private life and professional sport."),
  categorias: [
    {
      icon: "🌟", title: t("Nacer con suerte", "Being born lucky"),
      questions: [
        t("¿Qué ventaja de tu origen familiar diste por sentada hasta que conociste otras realidades?", "Which advantage of your family background did you take for granted until you saw other realities?"),
        t("¿Hasta qué punto el código postal donde naces decide las oportunidades que tendrás?", "To what extent does the postcode where you are born decide the opportunities you will have?"),
        t("¿Qué debería hacer una sociedad para compensar a quienes empiezan la carrera con desventaja?", "What should a society do to make up for those who start the race at a disadvantage?"),
        t("¿Cómo cambia la forma de hablar del éxito cuando alguien reconoce la suerte que tuvo?", "How does the way people talk about success change when someone admits the luck they had?"),
        t("¿Qué oportunidad recibiste gracias a un contacto y no solo a tu esfuerzo?", "Which opportunity did you get thanks to a contact and not only to your effort?"),
      ],
      starters: [t("Hasta que no…, no me di cuenta de…", "Until…, I didn't realise…"), t("En gran medida, …", "To a large extent, …"), t("Habría que…", "We would need to…")],
    },
    {
      icon: "🍷", title: t("El alcohol en la vida social", "Alcohol in social life"),
      questions: [
        t("¿Por qué cuesta tanto decir que no a una copa en una reunión de amigos?", "Why is it so hard to say no to a drink at a gathering of friends?"),
        t("¿Qué papel tiene el alcohol en las celebraciones de tu cultura?", "What role does alcohol play in the celebrations of your culture?"),
        t("¿Cómo se divierte la gente que no bebe en un ambiente donde todos lo hacen?", "How do people who don't drink have fun in a setting where everyone else does?"),
        t("¿Qué opinas de la tendencia de los jóvenes a beber cada vez menos?", "What do you think of the trend for young people to drink less and less?"),
        t("¿Dónde está la frontera entre disfrutar de una bebida y depender de ella para relajarse?", "Where is the line between enjoying a drink and depending on it to relax?"),
      ],
      starters: [t("Cuesta porque…", "It's hard because…"), t("En mi cultura…", "In my culture…"), t("La frontera estaría en…", "The line would be at…")],
    },
    {
      icon: "💘", title: t("Las aplicaciones de citas", "Dating apps"),
      questions: [
        t("¿Qué cambió en la forma de enamorarse desde que existen las aplicaciones de citas?", "What has changed in the way people fall in love since dating apps appeared?"),
        t("¿Qué dice de una persona la foto que elige para presentarse a desconocidos?", "What does the photo someone chooses to introduce themselves to strangers say about them?"),
        t("¿Por qué tanta gente se cansa de deslizar perfiles aunque siga haciéndolo?", "Why do so many people get tired of swiping profiles even though they keep doing it?"),
        t("¿Qué historia de amor surgida en una aplicación conoces de cerca?", "Which love story that started on an app do you know first-hand?"),
        t("¿Cómo se mantiene la sorpresa cuando un algoritmo elige a quién conoces?", "How do you keep the surprise when an algorithm chooses who you meet?"),
      ],
      starters: [t("Antes…, ahora…", "Before…, now…"), t("Conozco a una pareja que…", "I know a couple who…"), t("Lo que se pierde es…", "What gets lost is…")],
    },
    {
      icon: "🗳️", title: t("Votar", "Voting"),
      questions: [
        t("¿Qué recuerdas de la primera vez que fuiste a votar?", "What do you remember about the first time you went to vote?"),
        t("¿Qué argumentos le darías a alguien que piensa que su voto no sirve para nada?", "What arguments would you give someone who thinks their vote is useless?"),
        t("¿Qué opinas del voto obligatorio que existe en algunos países?", "What do you think of compulsory voting, which exists in some countries?"),
        t("¿A partir de qué edad debería poder votar una persona y por qué?", "From what age should a person be able to vote and why?"),
        t("¿Cómo influyen tu familia y tus amigos en lo que decides en las urnas?", "How do your family and friends influence what you decide at the ballot box?"),
      ],
      starters: [t("La primera vez…", "The first time…"), t("Le diría que…", "I would tell them that…"), t("Me parece que…", "It seems to me that…")],
    },
    {
      icon: "⚖️", title: t("Trabajo y vida privada", "Work and private life"),
      questions: [
        t("¿Qué haces para que el trabajo no invada tus noches y tus fines de semana?", "What do you do to stop work invading your evenings and weekends?"),
        t("¿Debería ser ilegal que un jefe escriba fuera del horario laboral?", "Should it be illegal for a boss to write outside working hours?"),
        t("¿Qué sacrificaste de tu vida personal por un trabajo y no volverías a sacrificar?", "What did you sacrifice from your personal life for a job that you wouldn't sacrifice again?"),
        t("¿Cómo se nota en una empresa que respetan de verdad el tiempo libre de su gente?", "How can you tell that a company truly respects its people's free time?"),
        t("¿Qué parte de tu vida privada compartes con tus compañeros y cuál guardas?", "Which part of your private life do you share with your colleagues and which do you keep to yourself?"),
      ],
      starters: [t("Intento…", "I try to…"), t("Nunca más…", "Never again…"), t("Se nota cuando…", "You can tell when…")],
    },
    {
      icon: "🏅", title: t("El deporte profesional", "Professional sport"),
      questions: [
        t("¿Qué opinas de los sueldos millonarios de algunos deportistas?", "What do you think of the huge salaries of some athletes?"),
        t("¿Por qué un partido puede unir o dividir a un país entero?", "Why can a match unite or divide an entire country?"),
        t("¿Qué deportista admiras por su forma de ganar y no solo por ganar?", "Which athlete do you admire for the way they win and not just for winning?"),
        t("¿Qué precio pagan los niños que entrenan para ser profesionales desde muy pequeños?", "What price do children pay when they train to be professionals from a very young age?"),
        t("¿Cómo afecta la suerte al resultado de una final, según tu experiencia como espectador?", "How does luck affect the result of a final, in your experience as a spectator?"),
      ],
      starters: [t("Me parece exagerado que…", "It seems excessive to me that…"), t("Lo admiro porque…", "I admire them because…"), t("El problema es que…", "The problem is that…")],
    },
  ],
};
