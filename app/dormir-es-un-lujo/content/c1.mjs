// Dormir es un lujo · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("El derecho al ocio, la privacidad, criar hijos, migrar, consumir con conciencia y perdonar: temas de fondo para matizar.", "The right to leisure, privacy, raising children, migrating, conscious consumption and forgiving: deep topics to add nuance."),
  categorias: [
    {
      icon: "🏝️", title: t("El derecho al ocio", "The right to leisure"),
      questions: [
        t("¿Debería el tiempo libre considerarse un derecho como la salud?", "Should free time be considered a right, like health?"),
        t("¿Por qué sentimos culpa cuando no hacemos nada?", "Why do we feel guilty when we do nothing?"),
        t("¿Qué uso del ocio te parece una pérdida de tiempo disfrazada?", "What use of leisure seems like a disguised waste of time to you?"),
        t("¿Quién puede permitirse hoy unas vacaciones de verdad?", "Who can afford a real holiday today?"),
        t("¿Cómo sería una sociedad que valorara el descanso?", "What would a society that valued rest be like?"),
      ],
      starters: [t("Debería serlo porque…", "It should be, because…"), t("Sentimos culpa porque…", "We feel guilty because…"), t("Una sociedad así…", "A society like that…")],
    },
    {
      icon: "🕵️", title: t("Privacidad", "Privacy"),
      questions: [
        t("¿Qué datos personales nunca entregarías a una empresa?", "What personal data would you never hand over to a company?"),
        t("¿Merece la seguridad colectiva sacrificar intimidad?", "Is collective security worth sacrificing privacy?"),
        t("¿Qué sabe de ti tu teléfono que no sabe tu familia?", "What does your phone know about you that your family doesn't?"),
        t("¿Hemos aceptado vivir vigilados a cambio de comodidad?", "Have we accepted living under surveillance in exchange for comfort?"),
        t("¿Qué contenido tuyo debería poder borrarse para siempre de la red?", "Which of your content should be erasable from the internet forever?"),
      ],
      starters: [t("Nunca daría…", "I would never give…"), t("La seguridad justifica…", "Security justifies…"), t("Hemos aceptado…", "We have accepted…")],
    },
    {
      icon: "🍼", title: t("Criar hijos", "Raising children"),
      questions: [
        t("¿Qué error de crianza de tus padres no repetirías?", "Which of your parents' parenting mistakes would you not repeat?"),
        t("¿Se puede educar sin premios ni castigos?", "Can you raise children without rewards or punishments?"),
        t("¿A qué edad debería un niño tener su propio teléfono?", "At what age should a child have their own phone?"),
        t("¿Qué presión social sienten hoy madres y padres?", "What social pressure do mothers and fathers feel today?"),
        t("¿Qué valor te gustaría transmitir a la próxima generación?", "What value would you like to pass on to the next generation?"),
      ],
      starters: [t("No repetiría…", "I wouldn't repeat…"), t("Se puede educar si…", "You can raise them that way if…"), t("Me gustaría transmitir…", "I would like to pass on…")],
    },
    {
      icon: "🧭", title: t("Migrar", "Migrating"),
      questions: [
        t("¿Qué se pierde de uno mismo al emigrar?", "What do you lose of yourself when you emigrate?"),
        t("¿Cuándo deja alguien de sentirse extranjero?", "When does someone stop feeling like a foreigner?"),
        t("¿Qué aporta la inmigración a una sociedad?", "What does immigration bring to a society?"),
        t("¿Qué prejuicios sufren quienes llegan de fuera?", "What prejudices do people who come from abroad suffer?"),
        t("¿Emigrarías por amor, por dinero o por libertad?", "Would you emigrate for love, for money or for freedom?"),
      ],
      starters: [t("Al emigrar se pierde…", "When you emigrate you lose…"), t("Uno deja de ser extranjero cuando…", "You stop being a foreigner when…"), t("Emigraría por…", "I would emigrate for…")],
    },
    {
      icon: "♻️", title: t("Consumir con conciencia", "Conscious consumption"),
      questions: [
        t("¿Sirven de algo las decisiones individuales frente al cambio climático?", "Do individual decisions make any difference against climate change?"),
        t("¿Qué renuncia ecológica te resultaría más difícil?", "What ecological sacrifice would be hardest for you?"),
        t("¿Cómo consume de forma responsable quien tiene poco dinero?", "How can someone with little money consume responsibly?"),
        t("¿Qué empresa te parece coherente con lo que promete?", "Which company seems consistent with what it promises?"),
        t("¿Qué hábito de consumo te avergüenza un poco?", "Which consumer habit makes you a little ashamed?"),
      ],
      starters: [t("Sirven en la medida en que…", "They help to the extent that…"), t("Me costaría renunciar a…", "It would be hard for me to give up…"), t("Me avergüenza…", "I'm ashamed of…")],
    },
    {
      icon: "🫂", title: t("Perdonar", "Forgiving"),
      questions: [
        t("¿Qué diferencia hay entre perdonar una ofensa y olvidarla?", "What is the difference between forgiving an offence and forgetting it?"),
        t("¿Qué ofensa te costó años perdonar?", "What offence took you years to forgive?"),
        t("¿Se puede perdonar a quien no se arrepiente?", "Can you forgive someone who isn't sorry?"),
        t("¿Por qué a veces es más difícil perdonarse a uno mismo?", "Why is it sometimes harder to forgive yourself?"),
        t("¿Qué papel tiene el perdón en la vida pública de un país?", "What role does forgiveness play in a country's public life?"),
      ],
      starters: [t("Perdonar no es…", "Forgiving isn't…"), t("Me costó perdonar…", "It was hard for me to forgive…"), t("Uno no se perdona porque…", "We don't forgive ourselves because…")],
    },
  ],
};
