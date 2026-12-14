// Lo que nadie te enseña · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir y matizar: lo que la escuela no enseña, la paciencia, los prejuicios, las modas, las expectativas de la familia y el mérito.", "Six topics to debate and nuance: what school doesn't teach, patience, prejudice, trends, family expectations and merit."),
  categorias: [
    {
      icon: "🏫", title: t("Lo que la escuela no enseña", "What school doesn't teach"),
      questions: [
        t("¿Qué asignatura práctica debería existir en todos los colegios y nunca se enseña?", "Which practical subject should exist in every school and is never taught?"),
        t("¿Qué aprendiste fuera de las aulas que te sirvió más que cualquier examen?", "What did you learn outside the classroom that has served you more than any exam?"),
        t("¿Hasta qué punto la escuela prepara para la vida real y no solo para la universidad?", "To what extent does school prepare you for real life and not only for university?"),
        t("¿Qué habilidad emocional te habría ahorrado problemas si la hubieras aprendido de joven?", "Which emotional skill would have saved you trouble if you had learned it young?"),
        t("¿Quién debería enseñar a manejar el dinero: la familia o el sistema educativo?", "Who should teach how to manage money: the family or the education system?"),
      ],
      starters: [t("Debería existir una asignatura de…", "There should be a subject on…"), t("Fuera del aula se aprende…", "Outside the classroom you learn…"), t("Me habría ahorrado problemas saber…", "Knowing … would have saved me trouble.")],
    },
    {
      icon: "⏳", title: t("La paciencia", "Patience"),
      questions: [
        t("¿En qué situaciones pierdes la paciencia más rápido de lo que te gustaría?", "In which situations do you lose patience faster than you would like?"),
        t("¿La paciencia es un talento natural o un músculo que se entrena?", "Is patience a natural talent or a muscle you train?"),
        t("¿Qué proyecto tuyo solo salió bien gracias a esperar el momento justo?", "Which project of yours only worked out because you waited for the right moment?"),
        t("¿Cómo afecta la inmediatez de internet a nuestra capacidad de esperar?", "How does the immediacy of the internet affect our ability to wait?"),
        t("¿Dónde está la frontera entre ser paciente y conformarse con poco?", "Where is the line between being patient and settling for little?"),
      ],
      starters: [t("Pierdo la paciencia cuando…", "I lose patience when…"), t("Esperar me sirvió para…", "Waiting helped me to…"), t("La frontera está en…", "The line lies in…")],
    },
    {
      icon: "🪞", title: t("Los prejuicios", "Prejudice"),
      questions: [
        t("¿Qué prejuicio tenías sobre alguien y se derrumbó al conocerlo de verdad?", "What prejudice did you have about someone that collapsed when you really got to know them?"),
        t("¿Qué prejuicios sufren las personas de tu edad o de tu profesión?", "What prejudice do people of your age or profession suffer?"),
        t("¿Qué prejuicio propio descubriste hace poco y cómo lo notaste?", "Which prejudice of your own did you discover recently, and how did you notice it?"),
        t("¿Qué papel tienen el humor y los chistes en mantener los estereotipos?", "What role do humour and jokes play in keeping stereotypes alive?"),
        t("¿Qué experiencia de viaje te obligó a revisar una idea fija sobre otro país?", "Which travel experience forced you to revise a fixed idea about another country?"),
      ],
      starters: [t("Tenía un prejuicio sobre…", "I had a prejudice about…"), t("Nos cuesta reconocerlo porque…", "It's hard to recognise because…"), t("Tuve que revisar la idea de que…", "I had to revise the idea that…")],
    },
    {
      icon: "👗", title: t("Las modas", "Trends"),
      questions: [
        t("¿Qué moda seguiste con entusiasmo y hoy te da vergüenza?", "Which trend did you follow enthusiastically that embarrasses you today?"),
        t("¿Por qué algunas tendencias vuelven cada veinte años?", "Why do some trends come back every twenty years?"),
        t("¿Hasta qué punto elegimos nuestro estilo o lo eligen por nosotros?", "To what extent do we choose our style or is it chosen for us?"),
        t("¿Qué moda actual crees que no va a envejecer bien?", "Which current trend do you think won't age well?"),
        t("¿Cómo influyen las modas en ideas y palabras, no solo en la ropa?", "How do trends influence ideas and words, not just clothes?"),
      ],
      starters: [t("Me da vergüenza haber seguido…", "I'm embarrassed to have followed…"), t("Las tendencias vuelven porque…", "Trends come back because…"), t("No va a envejecer bien…", "… won't age well.")],
    },
    {
      icon: "👪", title: t("Las expectativas de la familia", "Family expectations"),
      questions: [
        t("¿Qué esperaba tu familia de ti que nunca llegó a cumplirse?", "What did your family expect of you that never came true?"),
        t("¿Cómo se negocia entre lo que quieres tú y lo que esperan tus padres?", "How do you negotiate between what you want and what your parents expect?"),
        t("¿Qué expectativa familiar heredaste sin darte cuenta?", "Which family expectation did you inherit without realising?"),
        t("¿Qué presión sienten hoy los jóvenes que tus padres no sintieron?", "What pressure do young people feel today that your parents didn't?"),
        t("¿Cuándo dejaste de vivir para contentar a otros, si es que lo dejaste?", "When did you stop living to please others, if you ever did?"),
      ],
      starters: [t("Mi familia esperaba que…", "My family expected me to…"), t("Lo negocié así…", "I negotiated it like this…"), t("Hoy los jóvenes sienten…", "Today young people feel…")],
    },
    {
      icon: "🎲", title: t("Suerte o esfuerzo", "Luck or effort"),
      questions: [
        t("¿Qué porcentaje de tu vida actual atribuyes a la suerte y cuál al esfuerzo?", "What percentage of your current life do you put down to luck and what to effort?"),
        t("¿Por qué las personas con éxito suelen olvidar el papel de la suerte?", "Why do successful people tend to forget the role of luck?"),
        t("¿Qué oportunidad te llegó por casualidad y lo cambió todo?", "Which opportunity came to you by chance and changed everything?"),
        t("¿Hasta qué punto el lugar donde naciste decide tu futuro?", "To what extent does the place where you were born decide your future?"),
        t("¿Qué opinas de la frase «el que quiere, puede»?", "What do you think of the saying «where there's a will, there's a way»?"),
      ],
      starters: [t("Diría que un… por ciento es suerte…", "I'd say … per cent is luck…"), t("Por casualidad…", "By chance…"), t("Esa frase me parece…", "That saying seems … to me.")],
    },
  ],
};
