// Lo que nadie te enseña · B1: general adult life topics, open questions with opinions and stories. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar: lo que el colegio no enseña, decir que no, dejar las cosas para mañana, los celos, los papeles de la vida adulta y las despedidas.", "Six topics to give opinions and tell stories: what school doesn't teach, saying no, putting things off, jealousy, the paperwork of adult life and goodbyes."),
  categorias: [
    {
      icon: "🎒", title: t("Lo que el colegio no enseña", "What school doesn't teach"),
      questions: [
        t("¿Qué asignatura práctica añadirías al colegio para preparar a los jóvenes para la vida adulta?", "Which practical subject would you add to school to prepare young people for adult life?"),
        t("¿Qué cosa importante aprendiste fuera del aula que ningún profesor te explicó?", "What important thing did you learn outside the classroom that no teacher explained to you?"),
        t("¿Qué contenido del colegio no usaste nunca después de graduarte?", "What school content have you never used since you graduated?"),
        t("¿Quién te enseñó a manejar tus emociones cuando eras adolescente?", "Who taught you to handle your emotions when you were a teenager?"),
        t("¿Cómo sería un colegio ideal para los hijos de tus amigos?", "What would an ideal school for your friends' children be like?"),
      ],
      starters: [t("Yo añadiría una clase de…", "I would add a class on…"), t("Fuera del aula la vida me enseñó…", "Outside the classroom life taught me…"), t("Un colegio ideal tendría…", "An ideal school would have…")],
    },
    {
      icon: "✋", title: t("Decir que no", "Saying no"),
      questions: [
        t("¿A quién te resulta más difícil decirle que no y por qué crees que pasa?", "Who do you find it hardest to say no to, and why do you think that happens?"),
        t("¿Qué compromiso aceptaste por no saber negarte y luego te arrepentiste?", "Which commitment did you accept because you couldn't refuse and then regret?"),
        t("¿Cómo se dice que no en el trabajo sin quedar mal con nadie?", "How do you say no at work without looking bad to anyone?"),
        t("¿Qué cambió en tu vida el día que aprendiste a poner límites?", "What changed in your life the day you learned to set limits?"),
        t("¿Qué opinas de la gente que dice que sí a todo para caer bien?", "What do you think of people who say yes to everything to be liked?"),
      ],
      starters: [t("Me cuesta decirle que no a…", "I find it hard to say no to…"), t("Acepté por compromiso…", "I accepted out of obligation…"), t("Desde que pongo límites…", "Since I started setting limits…")],
    },
    {
      icon: "⏳", title: t("Dejar las cosas para mañana", "Putting things off"),
      questions: [
        t("¿Qué tarea llevas semanas dejando para mañana y qué te frena de verdad?", "Which task have you been putting off for weeks, and what's really holding you back?"),
        t("¿Qué truco usas cuando no tienes ganas de empezar algo importante?", "What trick do you use when you don't feel like starting something important?"),
        t("¿Qué consecuencia tuvo alguna vez dejar algo para el último momento?", "What consequence did leaving something to the last minute once have?"),
        t("¿Cómo te afecta trabajar bajo presión: te ayuda a concentrarte o solo te estresa?", "How does working under pressure affect you: does it help you focus or only stress you out?"),
        t("¿Qué proyecto personal nunca empiezas aunque te hace ilusión?", "Which personal project do you never start even though you're excited about it?"),
      ],
      starters: [t("Llevo semanas sin…", "I've gone weeks without…"), t("Mi truco es…", "My trick is…"), t("Bajo presión yo…", "Under pressure I…")],
    },
    {
      icon: "💚", title: t("Los celos", "Jealousy"),
      questions: [
        t("¿En qué situaciones sentiste celos de un amigo y cómo lo manejaste?", "In what situations did you feel jealous of a friend, and how did you handle it?"),
        t("¿Dónde está el límite entre unos celos normales y unos celos que hacen daño?", "Where is the line between normal jealousy and jealousy that hurts?"),
        t("¿Qué series o canciones hacen ver los celos como algo romántico?", "Which series or songs make jealousy look romantic?"),
        t("¿Qué hermano de una familia suele sentir más celos y por qué?", "Which sibling in a family usually feels more jealous, and why?"),
        t("¿Cómo hablarías con una pareja muy celosa sin empezar una pelea?", "How would you talk to a very jealous partner without starting a fight?"),
      ],
      starters: [t("Me dieron celos cuando…", "I got jealous when…"), t("El límite está en…", "The line is…"), t("Le diría que…", "I'd tell them that…")],
    },
    {
      icon: "🧾", title: t("Los papeles de la vida adulta", "Adult-life paperwork"),
      questions: [
        t("¿Qué trámite de adulto te pareció un laberinto la primera vez?", "Which adult paperwork seemed like a maze to you the first time?"),
        t("¿Quién te explicó cómo funcionan los impuestos o un contrato de alquiler?", "Who explained to you how taxes or a rental contract work?"),
        t("¿Qué papel importante perdiste alguna vez y cómo lo solucionaste?", "Which important document did you once lose, and how did you sort it out?"),
        t("¿Qué oficina pública de tu ciudad te hace perder más horas en una fila?", "Which public office in your city makes you lose the most hours in a queue?"),
        t("¿Qué trámite harías desaparecer mañana si pudieras?", "Which piece of red tape would you make disappear tomorrow if you could?"),
      ],
      starters: [t("La primera vez que hice…", "The first time I did…"), t("Me lo explicó…", "It was explained to me by…"), t("Yo eliminaría…", "I would get rid of…")],
    },
    {
      icon: "👋", title: t("Las despedidas", "Goodbyes"),
      questions: [
        t("¿Qué despedida en un aeropuerto o una estación te dejó marcado?", "Which goodbye at an airport or station left a mark on you?"),
        t("¿Qué tipo de despedida prefieres: una larga con abrazos o irte sin hacer ruido?", "What kind of goodbye do you prefer: a long one with hugs, or slipping away quietly?"),
        t("¿Cómo te despediste de un trabajo, una casa o una ciudad importante?", "How did you say goodbye to an important job, home or city?"),
        t("¿Qué cosa no le dijiste a alguien antes de despedirte y todavía piensas?", "What didn't you say to someone before saying goodbye that you still think about?"),
        t("¿Qué costumbres de despedida de tu país te parecen especiales?", "Which goodbye customs from your country seem special to you?"),
      ],
      starters: [t("Me acuerdo de una despedida en…", "I remember a goodbye at…"), t("Prefiero irme…", "I prefer to leave…"), t("En mi país nos despedimos…", "In my country we say goodbye…")],
    },
  ],
};
