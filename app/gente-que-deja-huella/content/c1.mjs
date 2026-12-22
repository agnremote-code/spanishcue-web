// Gente que deja huella · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para matizar y discutir: las influencias invisibles, el individualismo, la desobediencia civil, la educación en casa, el anonimato en internet y el idealismo.", "Six topics to nuance and discuss: invisible influences, individualism, civil disobedience, home schooling, anonymity online and idealism."),
  categorias: [
    {
      icon: "👣", title: t("Las influencias invisibles", "Invisible influences"),
      questions: [
        t("¿Qué persona que apenas conociste cambió el rumbo de tu vida sin saberlo?", "Which person you barely knew changed the course of your life without knowing it?"),
        t("¿Qué gesto tuyo, aparentemente pequeño, pudo marcar a alguien más de lo que imaginas?", "Which seemingly small gesture of yours might have marked someone more than you imagine?"),
        t("¿Cuánto de tu manera de hablar, de reír o de discutir es en realidad prestado?", "How much of your way of talking, laughing or arguing is actually borrowed?"),
        t("¿Qué huella dejan en nosotros las personas que nos hicieron daño?", "What mark do the people who hurt us leave on us?"),
        t("¿Por qué solemos darnos cuenta de lo que alguien nos dio cuando ya no está?", "Why do we tend to realise what someone gave us only when they are gone?"),
      ],
      starters: [t("Sin saberlo, esa persona…", "Without knowing it, that person…"), t("Tengo prestado de…", "I borrowed … from"), t("Nos damos cuenta tarde porque…", "We realise late because…")],
    },
    {
      icon: "🧍", title: t("El individualismo", "Individualism"),
      questions: [
        t("¿En qué momento la búsqueda de la autonomía personal se convierte en aislamiento?", "At what point does the pursuit of personal autonomy turn into isolation?"),
        t("¿Qué perdimos y qué ganamos al dejar de vivir en familias grandes y comunidades cerradas?", "What did we lose and what did we gain when we stopped living in large families and close communities?"),
        t("¿Cómo explicas que hablemos tanto de autocuidado y tan poco de cuidar a otros?", "How do you explain that we talk so much about self-care and so little about caring for others?"),
        t("¿Qué cultura conoces donde el grupo pesa más que el individuo, y qué te atrae o te asusta de ella?", "Which culture do you know where the group matters more than the individual, and what attracts or scares you about it?"),
        t("¿Hasta qué punto el éxito personal se construye siempre sobre el trabajo de otros?", "To what extent is personal success always built on the work of others?"),
      ],
      starters: [t("Se convierte en aislamiento cuando…", "It turns into isolation when…"), t("Perdimos… pero ganamos…", "We lost… but we gained…"), t("Me atrae que…", "I'm drawn to the fact that…")],
    },
    {
      icon: "🚫", title: t("La desobediencia civil", "Civil disobedience"),
      questions: [
        t("¿Cuándo está justificado incumplir una ley que consideras injusta?", "When is it justified to break a law you consider unjust?"),
        t("¿Qué acto de desobediencia del pasado hoy celebramos como un avance?", "Which act of disobedience from the past do we celebrate today as progress?"),
        t("¿Quién decide qué causa es lo bastante noble para saltarse las normas?", "Who decides which cause is noble enough to break the rules?"),
        t("¿Qué norma absurda de tu trabajo o de tu comunidad incumples sin remordimiento?", "Which absurd rule at your work or in your community do you break without remorse?"),
        t("¿Qué diferencia hay entre desobedecer a cara descubierta y hacerlo a escondidas?", "What is the difference between disobeying openly and doing it secretly?"),
      ],
      starters: [t("Está justificado cuando…", "It is justified when…"), t("Hoy celebramos que…", "Today we celebrate that…"), t("Incumplo sin remordimiento…", "I break without remorse…")],
    },
    {
      icon: "🏡", title: t("La educación en casa", "Home schooling"),
      questions: [
        t("¿Qué perdería un niño que nunca pisa una escuela, aunque aprenda mucho en casa?", "What would a child who never sets foot in a school lose, even if they learn a lot at home?"),
        t("¿Por qué algunas familias desconfían tanto del sistema educativo como para sacar a sus hijos?", "Why do some families distrust the education system so much that they take their children out?"),
        t("¿Qué aprendiste en tu casa que ninguna escuela habría podido enseñarte?", "What did you learn at home that no school could have taught you?"),
        t("¿Hasta dónde debe llegar el Estado en la educación de los hijos de otros?", "How far should the State go in the education of other people's children?"),
        t("¿Cómo sería tu escuela ideal si pudieras diseñarla desde cero?", "What would your ideal school be like if you could design it from scratch?"),
      ],
      starters: [t("Perdería sobre todo…", "Above all, they would lose…"), t("En casa me enseñaron…", "At home I learned…"), t("Mi escuela ideal…", "My ideal school…")],
    },
    {
      icon: "🎭", title: t("El anonimato en internet", "Anonymity online"),
      questions: [
        t("¿Qué dice de nosotros lo que escribimos cuando nadie sabe quiénes somos?", "What does what we write when nobody knows who we are say about us?"),
        t("¿Debería ser obligatorio identificarse con el nombre real en las redes sociales?", "Should it be mandatory to use your real name on social media?"),
        t("¿A quién protege el anonimato y a quién pone en peligro?", "Who does anonymity protect and who does it put at risk?"),
        t("¿Qué opinión defiendes en privado pero nunca firmarías con tu nombre?", "Which opinion do you hold in private but would never sign with your name?"),
        t("¿Cómo cambia la crueldad cuando la víctima es solo un nombre de usuario?", "How does cruelty change when the victim is only a username?"),
      ],
      starters: [t("Cuando nadie nos ve…", "When nobody sees us…"), t("Protege a… pero…", "It protects… but…"), t("Nunca firmaría…", "I would never sign…")],
    },
    {
      icon: "🌱", title: t("El idealismo", "Idealism"),
      questions: [
        t("¿Qué ideal de tus veinte años mantienes intacto y cuál abandonaste por el camino?", "Which ideal from your twenties do you keep intact, and which did you abandon along the way?"),
        t("¿Por qué solemos asociar el realismo con la madurez y el idealismo con la ingenuidad?", "Why do we tend to associate realism with maturity and idealism with naivety?"),
        t("¿Qué idealista de la historia consiguió lo que todos creían imposible?", "Which idealist in history achieved what everyone believed impossible?"),
        t("¿Cómo se sostiene la esperanza en un mundo que parece empeorar en las noticias?", "How do you sustain hope in a world that seems to get worse in the news?"),
        t("¿Qué utopía pequeña y cotidiana intentas vivir tú?", "Which small, everyday utopia do you try to live?"),
      ],
      starters: [t("Mantengo intacto…", "I keep intact…"), t("Abandoné… cuando…", "I gave up… when…"), t("Mi utopía pequeña es…", "My small utopia is…")],
    },
  ],
};
