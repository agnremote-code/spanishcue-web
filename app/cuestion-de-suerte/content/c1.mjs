// Cuestión de suerte · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para argumentar: las apuestas y el juego, la propiedad de las ideas, el Estado que nos cuida, el derecho al olvido, el prestigio de las profesiones y la filantropía.", "Six topics to argue about: betting and gambling, owning ideas, the state that looks after us, the right to be forgotten, the prestige of professions and philanthropy."),
  categorias: [
    {
      icon: "🎲", title: t("Las apuestas y el juego", "Betting and gambling"),
      questions: [
        t("¿Por qué las casas de apuestas patrocinan tantos equipos y qué efecto tiene en los jóvenes?", "Why do betting companies sponsor so many teams and what effect does it have on young people?"),
        t("¿Dónde termina el entretenimiento y empieza la adicción cuando se juega dinero?", "Where does entertainment end and addiction begin when money is at stake?"),
        t("¿Debería prohibirse la publicidad del juego igual que la del tabaco?", "Should gambling advertising be banned just like tobacco advertising?"),
        t("¿Qué dice de una sociedad que tanta gente confíe en la lotería para salir adelante?", "What does it say about a society that so many people rely on the lottery to get ahead?"),
        t("¿Qué riesgo calculado asumiste en tu vida que resultó ser una apuesta ganadora?", "Which calculated risk did you take in your life that turned out to be a winning bet?"),
      ],
      starters: [t("Lo preocupante es que…", "What is worrying is that…"), t("La línea está en…", "The line lies in…"), t("Me arriesgué a…", "I took the risk of…")],
    },
    {
      icon: "💡", title: t("La propiedad de las ideas", "Owning ideas"),
      questions: [
        t("¿Hasta qué punto una idea pertenece a quien la tuvo primero?", "To what extent does an idea belong to whoever had it first?"),
        t("¿Qué justifica, si algo lo justifica, descargar un libro o una película que no podrías pagar?", "What, if anything, justifies downloading a book or a film you couldn't afford?"),
        t("¿Qué distingue la inspiración legítima del plagio en el arte?", "What distinguishes legitimate inspiration from plagiarism in art?"),
        t("¿Deberían las patentes de medicamentos esenciales caducar antes?", "Should patents on essential medicines expire sooner?"),
        t("¿Qué idea tuya acabó con el nombre de otra persona?", "Which idea of yours ended up with someone else's name on it?"),
      ],
      starters: [t("Una idea pertenece a…", "An idea belongs to…"), t("La diferencia está en…", "The difference lies in…"), t("Cuando me copiaron…", "When someone copied me…")],
    },
    {
      icon: "🏛️", title: t("El Estado que nos cuida", "The state that looks after us"),
      questions: [
        t("¿Cuándo un gobierno protege a sus ciudadanos y cuándo los trata como a niños?", "When does a government protect its citizens and when does it treat them like children?"),
        t("¿Qué opinas de los impuestos al azúcar o al alcohol para cambiar hábitos?", "What do you think of taxes on sugar or alcohol to change habits?"),
        t("¿Qué libertad individual sacrificarías a cambio de más salud colectiva?", "Which individual freedom would you give up in exchange for better public health?"),
        t("¿Qué servicio público de tu país funciona tan bien que lo das por hecho?", "Which public service in your country works so well that you take it for granted?"),
        t("¿Debería el Estado obligar a ahorrar para la jubilación o dejarlo a cada uno?", "Should the state force people to save for retirement or leave it up to each person?"),
      ],
      starters: [t("Pasa a ser paternalismo cuando…", "It becomes paternalism when…"), t("Sacrificaría…", "I would give up…"), t("Lo doy por hecho porque…", "I take it for granted because…")],
    },
    {
      icon: "🗂️", title: t("El derecho al olvido", "The right to be forgotten"),
      questions: [
        t("¿Debería una persona poder borrar de internet un error que cometió hace diez años?", "Should a person be able to erase from the internet a mistake they made ten years ago?"),
        t("¿Qué se pierde cuando nada de lo que publicamos desaparece nunca?", "What is lost when nothing we publish ever disappears?"),
        t("¿Qué publicación antigua tuya preferirías que nadie encontrara?", "Which old post of yours would you rather nobody found?"),
        t("¿Tiene derecho una empresa a revisar tus redes antes de contratarte?", "Does a company have the right to look through your social media before hiring you?"),
        t("¿Cómo afecta a la gente joven crecer con todo su pasado documentado?", "How does growing up with their whole past documented affect young people?"),
      ],
      starters: [t("Debería poder borrarse porque…", "It should be possible to erase it because…"), t("Lo que se pierde es…", "What is lost is…"), t("Preferiría que nadie viera…", "I'd rather nobody saw…")],
    },
    {
      icon: "🩺", title: t("El prestigio de las profesiones", "The prestige of professions"),
      questions: [
        t("¿Por qué algunas profesiones imprescindibles tienen tan poco prestigio social?", "Why do some essential professions have so little social prestige?"),
        t("¿Qué oficio manual merece más reconocimiento del que recibe?", "Which manual trade deserves more recognition than it gets?"),
        t("¿Qué profesión admirada hoy crees que perderá su prestigio en veinte años?", "Which profession admired today do you think will lose its prestige in twenty years?"),
        t("¿Cuánto influye la opinión de tu familia en la carrera que se elige?", "How much does your family's opinion influence the career people choose?"),
        t("¿Qué pregunta te hacen siempre en una fiesta cuando dices a qué te dedicas?", "Which question do people always ask you at a party when you say what you do?"),
      ],
      starters: [t("Se valora poco porque…", "It is undervalued because…"), t("Merece más reconocimiento…", "… deserves more recognition."), t("En veinte años…", "In twenty years…")],
    },
    {
      icon: "🎁", title: t("La filantropía", "Philanthropy"),
      questions: [
        t("¿Puede un multimillonario lavar su imagen con donaciones generosas?", "Can a billionaire clean up their image with generous donations?"),
        t("¿Qué es más eficaz contra la pobreza: la caridad privada o los impuestos?", "What is more effective against poverty: private charity or taxes?"),
        t("¿Qué causa apoyarías si tuvieras que donar una parte fija de tu sueldo?", "Which cause would you support if you had to donate a fixed share of your salary?"),
        t("¿Por qué donamos más después de ver una sola historia que mil estadísticas?", "Why do we give more after seeing one single story than a thousand statistics?"),
        t("¿Qué gesto generoso anónimo te contaron y no has olvidado?", "Which anonymous generous act were you told about that you haven't forgotten?"),
      ],
      starters: [t("Me parece más eficaz…", "I find … more effective."), t("Apoyaría…", "I would support…"), t("Una sola historia…", "A single story…")],
    },
  ],
};
