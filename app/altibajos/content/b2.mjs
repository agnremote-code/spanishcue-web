// Altibajos · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para argumentar: euforia y bajón, el síndrome del impostor, los impuestos, la gentrificación, el valor de la universidad y las familias ensambladas.", "Six topics to argue about: euphoria and slump, impostor syndrome, taxes, gentrification, the value of university and blended families."),
  categorias: [
    {
      icon: "🌗", title: t("Euforia y bajón", "Euphoria and slump"),
      questions: [
        t("¿Por qué después de un gran logro a veces llega un vacío inesperado?", "Why does an unexpected emptiness sometimes come after a great achievement?"),
        t("¿Qué decisión tomaste en plena euforia y luego te arrepentiste?", "Which decision did you make in full euphoria and later regret?"),
        t("¿Hasta qué punto conviene mostrar en el trabajo que estás pasando una mala época?", "To what extent is it wise to show at work that you are going through a bad time?"),
        t("¿Qué diferencia hay entre una persona intensa y una persona inestable?", "What is the difference between an intense person and an unstable one?"),
        t("¿Qué te ayuda a mantener los pies en la tierra cuando todo sale bien?", "What helps you keep your feet on the ground when everything goes well?"),
      ],
      starters: [t("Ese vacío llega porque…", "That emptiness comes because…"), t("Me arrepentí de…", "I regretted…"), t("Lo que me mantiene con los pies en la tierra es…", "What keeps my feet on the ground is…")],
    },
    {
      icon: "🎭", title: t("El síndrome del impostor", "Impostor syndrome"),
      questions: [
        t("¿En qué situación sentiste que no merecías el puesto que te habían dado?", "In what situation did you feel you did not deserve the position you had been given?"),
        t("¿Por qué las personas más competentes suelen dudar más de sí mismas?", "Why do the most competent people tend to doubt themselves more?"),
        t("¿Qué parte de tu éxito atribuyes a los demás aunque sea mérito tuyo?", "Which part of your success do you attribute to others even though it is your own merit?"),
        t("¿Cómo influyen los perfiles perfectos de las redes en la sensación de no estar a la altura?", "How do perfect social media profiles influence the feeling of not measuring up?"),
        t("¿Qué consejo le darías a alguien que empieza un trabajo nuevo muerto de inseguridad?", "What advice would you give someone starting a new job crippled by insecurity?"),
      ],
      starters: [t("Me pareció no merecerlo cuando…", "I felt I did not deserve it when…"), t("Dudan más porque…", "They doubt more because…"), t("Le aconsejaría que…", "I would advise them to…")],
    },
    {
      icon: "🧾", title: t("Los impuestos", "Taxes"),
      questions: [
        t("¿En qué servicio público aceptarías pagar más impuestos con gusto?", "For which public service would you gladly accept paying more tax?"),
        t("¿Por qué en algunos países se ve con simpatía al que evade impuestos?", "Why in some countries is the tax dodger viewed sympathetically?"),
        t("¿Qué opinas de que los más ricos paguen un porcentaje mucho mayor?", "What do you think of the richest paying a much higher percentage?"),
        t("¿Cómo cambiaría tu confianza en el Estado si vieras en qué se gasta cada euro?", "How would your trust in the State change if you saw what every euro is spent on?"),
        t("¿Qué impuesto te parece más difícil de justificar?", "Which tax seems hardest to justify to you?"),
      ],
      starters: [t("Pagaría más por…", "I would pay more for…"), t("Se ve con simpatía porque…", "It is viewed sympathetically because…"), t("Me parece injusto…", "I find… unfair")],
    },
    {
      icon: "🏘️", title: t("La gentrificación", "Gentrification"),
      questions: [
        t("¿Qué barrio de tu ciudad cambió tanto que sus vecinos de siempre ya no pueden vivir allí?", "Which neighbourhood in your city has changed so much that its long-time residents can no longer live there?"),
        t("¿Qué se gana y qué se pierde cuando abren cafeterías de diseño en un barrio popular?", "What is gained and what is lost when trendy cafés open in a working-class neighbourhood?"),
        t("¿Hasta qué punto los alquileres turísticos deberían estar limitados?", "To what extent should tourist rentals be limited?"),
        t("¿Qué responsabilidad tiene el recién llegado en un barrio que se encarece?", "What responsibility does the newcomer have in a neighbourhood that is getting more expensive?"),
        t("¿Cómo se protege la identidad de una calle sin congelarla en el pasado?", "How do you protect a street's identity without freezing it in the past?"),
      ],
      starters: [t("El barrio de… cambió mucho", "The neighbourhood of… changed a lot"), t("Se gana… pero se pierde…", "You gain… but you lose…"), t("Habría que limitarlos porque…", "They should be limited because…")],
    },
    {
      icon: "🎓", title: t("El valor de la universidad", "The value of university"),
      questions: [
        t("¿Qué te dio la universidad, o no haber ido, que no aparece en ningún título?", "What did university, or not going, give you that does not appear on any degree?"),
        t("¿Tiene sentido endeudarse durante años por una carrera universitaria?", "Does it make sense to go into debt for years for a university degree?"),
        t("¿Qué oficio sin título te parece más valioso que muchas profesiones con diploma?", "Which trade without a degree seems more valuable to you than many professions with a diploma?"),
        t("¿Cómo debería cambiar la universidad para no quedarse atrás frente a los cursos en línea?", "How should university change so as not to fall behind online courses?"),
        t("¿Por qué tantos padres siguen viendo el título como la única garantía de futuro?", "Why do so many parents still see a degree as the only guarantee of a future?"),
      ],
      starters: [t("Me dio…", "It gave me…"), t("Tiene sentido si…", "It makes sense if…"), t("Debería cambiar…", "It should change…")],
    },
    {
      icon: "👨‍👩‍👧‍👦", title: t("Las familias ensambladas", "Blended families"),
      questions: [
        t("¿Qué retos tiene convivir con los hijos de tu pareja?", "What challenges does living with your partner's children bring?"),
        t("¿Qué lugar debería ocupar un padrastro o una madrastra en la educación de un niño?", "What place should a stepfather or stepmother have in a child's upbringing?"),
        t("¿Cómo se organizan las fiestas cuando hay cuatro abuelos y dos casas?", "How are holidays organised when there are four grandparents and two homes?"),
        t("¿Qué aprenden los niños que crecen entre dos hogares distintos?", "What do children who grow up between two different homes learn?"),
        t("¿Por qué los cuentos infantiles pintan tan mal a las madrastras?", "Why do children's stories paint stepmothers so badly?"),
      ],
      starters: [t("El reto más grande es…", "The biggest challenge is…"), t("Debería ocupar…", "They should have…"), t("Los niños aprenden…", "Children learn…")],
    },
  ],
};
