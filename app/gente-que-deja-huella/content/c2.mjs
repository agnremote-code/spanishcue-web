// Gente que deja huella · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta: el legado, los límites de la empatía, la responsabilidad colectiva, la obra y su autor, el don y el misterio del otro.", "Six topics to think aloud about: legacy, the limits of empathy, collective responsibility, the work and its author, the gift and the mystery of the other."),
  categorias: [
    {
      icon: "🪶", title: t("El legado", "Legacy"),
      questions: [
        t("¿Qué querrías que siguiera vivo de ti en las personas que te conocieron?", "What would you want to stay alive of you in the people who knew you?"),
        t("¿Qué vale más, un legado visible como una obra o una empresa, o uno invisible como una manera de tratar a los demás?", "What is worth more, a visible legacy like a work or a company, or an invisible one like a way of treating others?"),
        t("¿Qué parte del legado de tus antepasados preferirías no heredar?", "Which part of your ancestors' legacy would you rather not inherit?"),
        t("¿Hasta qué punto la obsesión por dejar huella delata miedo a la propia insignificancia?", "To what extent does the obsession with leaving a mark betray a fear of our own insignificance?"),
        t("¿Qué responsabilidad tenemos con generaciones que nunca conoceremos?", "What responsibility do we have towards generations we will never know?"),
      ],
      starters: [t("Me gustaría que quedara…", "I would like … to remain"), t("Preferiría no heredar…", "I would rather not inherit…"), t("Esa obsesión delata…", "That obsession betrays…")],
    },
    {
      icon: "💞", title: t("Los límites de la empatía", "The limits of empathy"),
      questions: [
        t("¿Puede la empatía volverse injusta cuando solo la sentimos por quienes se parecen a nosotros?", "Can empathy become unfair when we only feel it for those who resemble us?"),
        t("¿Qué distingue ponerse en el lugar del otro de proyectar en él nuestras propias emociones?", "What distinguishes putting yourself in someone else's shoes from projecting our own emotions onto them?"),
        t("¿Por qué nos conmueve más una historia individual que una estadística de millones?", "Why does an individual story move us more than a statistic of millions?"),
        t("¿Qué coste personal tiene sentir demasiado el dolor ajeno en profesiones de cuidado?", "What personal cost does feeling others' pain too much have in caring professions?"),
        t("¿Hasta dónde conviene comprender a quien ha hecho un daño terrible?", "How far is it wise to understand someone who has done terrible harm?"),
      ],
      starters: [t("Se vuelve injusta cuando…", "It becomes unfair when…"), t("La diferencia está en…", "The difference lies in…"), t("Conviene comprender hasta…", "It is wise to understand up to…")],
    },
    {
      icon: "🏛️", title: t("La responsabilidad colectiva", "Collective responsibility"),
      questions: [
        t("¿Tiene sentido pedir perdón en nombre de un país por algo que ocurrió hace siglos?", "Does it make sense to apologise on behalf of a country for something that happened centuries ago?"),
        t("¿Qué culpa le corresponde al individuo cuando participa en un sistema que hace daño?", "What share of guilt falls on the individual when they take part in a system that causes harm?"),
        t("¿Cómo se reparte la responsabilidad de una crisis entre gobiernos, empresas y ciudadanos?", "How is the responsibility for a crisis divided among governments, companies and citizens?"),
        t("¿Qué riesgo hay en diluir las culpas hasta que nadie es responsable de nada?", "What risk is there in diluting blame until nobody is responsible for anything?"),
        t("¿De qué injusticia de tu tiempo crees que se avergonzarán tus nietos?", "Which injustice of your time do you think your grandchildren will be ashamed of?"),
      ],
      starters: [t("Tiene sentido si…", "It makes sense if…"), t("Al individuo le corresponde…", "The individual is responsible for…"), t("Mis nietos se avergonzarán de…", "My grandchildren will be ashamed of…")],
    },
    {
      icon: "🖼️", title: t("La obra y su autor", "The work and its author"),
      questions: [
        t("¿Se puede seguir disfrutando la obra de un artista cuya conducta te parece repugnante?", "Can you keep enjoying the work of an artist whose behaviour you find repugnant?"),
        t("¿Cambia el valor de un libro cuando descubres quién lo escribió en realidad?", "Does the value of a book change when you discover who actually wrote it?"),
        t("¿Qué genio admirado hoy sería inaceptable con los criterios morales actuales?", "Which genius admired today would be unacceptable by current moral standards?"),
        t("¿Hasta qué punto la biografía de un autor ilumina o empobrece la lectura de su obra?", "To what extent does an author's biography illuminate or impoverish the reading of their work?"),
        t("¿Qué obra te marcó tanto que te negarías a conocer la vida de su autor?", "Which work marked you so much that you would refuse to learn about its author's life?"),
      ],
      starters: [t("Separo la obra cuando…", "I separate the work when…"), t("La biografía ilumina…", "The biography illuminates…"), t("Me negaría a saber…", "I would refuse to know…")],
    },
    {
      icon: "🎁", title: t("El don", "The gift"),
      questions: [
        t("¿Existe de verdad el regalo desinteresado o toda generosidad espera algo a cambio?", "Does a truly selfless gift exist, or does all generosity expect something in return?"),
        t("¿Qué deuda de gratitud sabes que nunca podrás saldar?", "Which debt of gratitude do you know you will never be able to repay?"),
        t("¿Por qué recibir un regalo enorme puede hacernos sentir en deuda e incómodos?", "Why can receiving a huge gift make us feel indebted and uncomfortable?"),
        t("¿Qué se pierde cuando todo intercambio humano se mide en dinero?", "What is lost when every human exchange is measured in money?"),
        t("¿Qué recibiste de un desconocido que todavía te parece un pequeño milagro?", "What did you receive from a stranger that still seems like a small miracle to you?"),
      ],
      starters: [t("Toda generosidad…", "All generosity…"), t("Nunca podré devolver…", "I will never be able to repay…"), t("Cuesta recibir porque…", "Receiving is hard because…")],
    },
    {
      icon: "🌫️", title: t("El misterio del otro", "The mystery of the other"),
      questions: [
        t("¿Se puede llegar a conocer de verdad a la persona con la que uno convive durante décadas?", "Can you ever truly know the person you have lived with for decades?"),
        t("¿Qué descubriste de alguien cercano solo después de su muerte o de una separación?", "What did you discover about someone close only after their death or a separation?"),
        t("¿Qué parte de ti permanece opaca incluso para quienes más te quieren?", "Which part of you remains opaque even to those who love you most?"),
        t("¿Hace falta un cierto misterio para que el amor o la amistad sobrevivan?", "Is a certain mystery needed for love or friendship to survive?"),
        t("¿Hasta qué punto juzgamos a los demás por la versión que inventamos de ellos?", "To what extent do we judge others by the version of them we invent?"),
      ],
      starters: [t("Nunca se conoce del todo porque…", "You never fully know someone because…"), t("Me enteré de que…", "I discovered that…"), t("Queda opaco…", "… remains opaque")],
    },
  ],
};
