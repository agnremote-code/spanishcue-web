// Altibajos · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta: los ciclos, el autoengaño, la reconciliación después de un conflicto, el canon, la mejora humana y el sentido del sufrimiento.", "Six topics to think aloud about: cycles, self-deception, reconciliation after a conflict, the canon, human enhancement and the meaning of suffering."),
  categorias: [
    {
      icon: "🌀", title: t("Los ciclos", "Cycles"),
      questions: [
        t("¿Avanza la historia en línea recta, en espiral o en círculos que se repiten?", "Does history move in a straight line, in a spiral or in repeating circles?"),
        t("¿Qué patrón de tu propia vida se repite cada cierto número de años?", "Which pattern in your own life repeats every so many years?"),
        t("¿Por qué las sociedades olvidan las crisis económicas justo a tiempo para repetirlas?", "Why do societies forget economic crises just in time to repeat them?"),
        t("¿Qué consuelo, o qué condena, hay en pensar que todo vuelve?", "What consolation, or what condemnation, lies in thinking that everything comes back?"),
        t("¿Cómo se rompe un ciclo familiar que pasa de padres a hijos durante generaciones?", "How do you break a family cycle that passes from parents to children for generations?"),
      ],
      starters: [t("A mi modo de ver, la historia…", "As I see it, history…"), t("En mi vida se repite…", "In my life… repeats itself"), t("Un ciclo se rompe cuando…", "A cycle is broken when…")],
    },
    {
      icon: "🪞", title: t("El autoengaño", "Self-deception"),
      questions: [
        t("¿Qué mentira piadosa nos contamos para poder seguir adelante?", "Which white lie do we tell ourselves in order to keep going?"),
        t("¿Puede el autoengaño ser una herramienta de supervivencia más que un defecto?", "Can self-deception be a survival tool rather than a flaw?"),
        t("¿Cómo descubriste algo de ti que llevabas años sin querer ver?", "How did you discover something about yourself that you had refused to see for years?"),
        t("¿Qué papel tiene el autoengaño colectivo en la estabilidad de una nación?", "What role does collective self-deception play in the stability of a nation?"),
        t("¿Hasta qué punto es posible conocerse sin la mirada incómoda de los otros?", "To what extent is it possible to know oneself without the uncomfortable gaze of others?"),
      ],
      starters: [t("Nos contamos que…", "We tell ourselves that…"), t("Puede ser útil cuando…", "It can be useful when…"), t("Fue gracias a…", "I discovered it thanks to…")],
    },
    {
      icon: "🕊️", title: t("La reconciliación", "Reconciliation"),
      questions: [
        t("¿Puede una sociedad reconciliarse sin que haya justicia para todas las víctimas?", "Can a society reconcile without justice for all the victims?"),
        t("¿Qué distingue el perdón político del perdón entre dos personas?", "What distinguishes political forgiveness from forgiveness between two people?"),
        t("¿Hasta qué punto conviene recordar las heridas de una guerra civil o dejarlas cerrar?", "To what extent is it wise to remember the wounds of a civil war or to let them close?"),
        t("¿Qué gesto simbólico te ha parecido de verdad reparador entre dos pueblos enfrentados?", "Which symbolic gesture have you found truly healing between two peoples in conflict?"),
        t("¿Quién tiene derecho a perdonar en nombre de los muertos?", "Who has the right to forgive in the name of the dead?"),
      ],
      starters: [t("No hay reconciliación sin…", "There is no reconciliation without…"), t("La diferencia reside en…", "The difference lies in…"), t("Conviene recordar porque…", "It is wise to remember because…")],
    },
    {
      icon: "📚", title: t("El canon", "The canon"),
      questions: [
        t("¿Quién decide qué libros merecen leerse dentro de cien años?", "Who decides which books deserve to be read in a hundred years?"),
        t("¿Qué obra considerada clásica te parece sobrevalorada, y cuál olvidada injustamente?", "Which work considered a classic seems overrated to you, and which one unfairly forgotten?"),
        t("¿Deberían reescribirse los clásicos para adaptarlos a la sensibilidad actual?", "Should the classics be rewritten to suit today's sensibilities?"),
        t("¿Qué pierde una cultura cuando sus jóvenes ya no comparten lecturas comunes?", "What does a culture lose when its young people no longer share common readings?"),
        t("¿Qué libro o canción de nuestra época crees que formará parte del canon futuro?", "Which book or song of our time do you think will be part of the future canon?"),
      ],
      starters: [t("Lo decide…", "It is decided by…"), t("Me parece sobrevalorada…", "I find… overrated"), t("Una cultura pierde…", "A culture loses…")],
    },
    {
      icon: "🧬", title: t("La mejora humana", "Human enhancement"),
      questions: [
        t("¿Dónde termina la medicina que cura y empieza la tecnología que mejora al ser humano?", "Where does medicine that cures end and technology that enhances human beings begin?"),
        t("¿Qué riesgos sociales tendría que solo los ricos pudieran editar los genes de sus hijos?", "What social risks would there be if only the rich could edit their children's genes?"),
        t("¿Seguiría teniendo valor el esfuerzo en un mundo de capacidades compradas?", "Would effort still have value in a world of bought abilities?"),
        t("¿Qué rasgo humano protegerías de cualquier intento de optimización?", "Which human trait would you protect from any attempt at optimisation?"),
        t("¿Qué libertad nos da la imperfección biológica?", "What freedom does biological imperfection give us?"),
      ],
      starters: [t("La frontera está en…", "The boundary lies in…"), t("El riesgo sería…", "The risk would be…"), t("Protegería…", "I would protect…")],
    },
    {
      icon: "🌌", title: t("El sentido del sufrimiento", "The meaning of suffering"),
      questions: [
        t("¿Tiene el sufrimiento algún sentido o somos nosotros quienes se lo inventamos para soportarlo?", "Does suffering have any meaning, or do we invent one in order to bear it?"),
        t("¿Qué diferencia hay entre el dolor que transforma y el que solo destruye?", "What is the difference between pain that transforms and pain that only destroys?"),
        t("¿Por qué tantas tradiciones religiosas y filosóficas le dan un valor redentor al dolor?", "Why do so many religious and philosophical traditions give pain a redemptive value?"),
        t("¿Hasta qué punto una vida sin ningún sufrimiento seguiría siendo plenamente humana?", "To what extent would a life without any suffering still be fully human?"),
        t("¿Qué obra de arte nacida del dolor te ha conmovido más?", "Which work of art born of pain has moved you most?"),
      ],
      starters: [t("Creo que el sentido…", "I believe the meaning…"), t("El dolor transforma cuando…", "Pain transforms when…"), t("Me conmovió…", "I was moved by…")],
    },
  ],
};
