// Si pudiera volver atrás · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis grandes preguntas: lo irreversible, libre albedrío, castigo y reparación, gratitud, la muerte y la globalización. Debates con precisión, ironía y matices.", "Six big questions: the irreversible, free will, punishment and reparation, gratitude, death and globalisation. You debate with precision, irony and nuance."),
  categorias: [
    {
      icon: "⌛", title: t("Lo irreversible", "The irreversible"),
      questions: [
        t("¿Le da sentido a la vida que el tiempo no pueda volver atrás?", "Does the fact that time can't go back give life meaning?"),
        t("¿Qué decisión irreversible tomamos casi sin darnos cuenta?", "What irreversible decisions do we make almost without realising?"),
        t("¿Querrías una máquina para deshacer tus errores si tuviera un precio?", "Would you want a machine to undo your mistakes if it came at a price?"),
        t("¿Qué se gana al aceptar que un error no tiene arreglo?", "What do you gain by accepting that a mistake can't be fixed?"),
        t("¿Qué pérdida colectiva de tu época te parece irreparable?", "What collective loss of your time seems irreparable to you?"),
      ],
      starters: [t("Lo irreversible nos obliga a…", "The irreversible forces us to…"), t("Sin darnos cuenta…", "Without realising…"), t("Aceptarlo permite…", "Accepting it allows…")],
    },
    {
      icon: "🧠", title: t("Libre albedrío", "Free will"),
      questions: [
        t("¿Cuánto de lo que decides es realmente tuyo?", "How much of what you decide is really yours?"),
        t("¿Qué parte de tu carácter atribuyes al azar de dónde naciste?", "What part of your character do you put down to the chance of where you were born?"),
        t("¿Cómo cambiaría la justicia si no existiera el libre albedrío?", "How would justice change if free will didn't exist?"),
        t("¿Qué algoritmo decide por ti más de lo que te gustaría admitir?", "Which algorithm decides for you more than you'd like to admit?"),
        t("¿En qué momento te sentiste verdaderamente libre?", "At what moment did you feel truly free?"),
      ],
      starters: [t("Lo que decido depende de…", "What I decide depends on…"), t("Si no fuéramos libres…", "If we weren't free…"), t("La libertad para mí es…", "Freedom for me is…")],
    },
    {
      icon: "⚖️", title: t("Castigo y reparación", "Punishment and reparation"),
      questions: [
        t("¿Para qué sirve castigar a alguien, según tu criterio?", "What is the point of punishing someone, in your judgement?"),
        t("¿Qué exige una disculpa para ser sincera de verdad?", "What does an apology need in order to be truly sincere?"),
        t("¿Debería alguien pagar toda la vida por un error de juventud?", "Should someone pay all their life for a youthful mistake?"),
        t("¿Qué opinas de la cancelación pública en las redes?", "What do you think of public cancelling on social media?"),
        t("¿Qué castigo social te parece más cruel que una multa?", "Which social punishment seems crueller to you than a fine?"),
      ],
      starters: [t("Castigar sirve para…", "Punishing is useful for…"), t("Reparar exige…", "Making amends requires…"), t("La cancelación…", "Cancel culture…")],
    },
    {
      icon: "🙏", title: t("Gratitud", "Gratitude"),
      questions: [
        t("¿A quién nunca le agradeciste lo suficiente?", "Who have you never thanked enough?"),
        t("¿Puede la gratitud convertirse en una forma de deuda?", "Can gratitude turn into a kind of debt?"),
        t("¿Qué diferencia hay entre agradecer y conformarse?", "What is the difference between being grateful and settling?"),
        t("¿Qué experiencia dolorosa terminaste agradeciendo con los años?", "Which painful experience did you end up being grateful for over the years?"),
        t("¿Por qué nos cuesta agradecer a quienes tenemos más cerca?", "Why is it hard for us to thank the people closest to us?"),
      ],
      starters: [t("Nunca le agradecí a…", "I never thanked…"), t("Agradecer no es…", "Being grateful isn't…"), t("Termino agradeciendo…", "I end up being grateful for…")],
    },
    {
      icon: "🕯️", title: t("La muerte", "Death"),
      questions: [
        t("¿Qué cambiaría en tu vida si supieras la fecha de tu muerte?", "What would change in your life if you knew the date of your death?"),
        t("¿Por qué tantas culturas evitan hablar de la muerte?", "Why do so many cultures avoid talking about death?"),
        t("¿Qué ritual de despedida de otra cultura te conmovió?", "Which farewell ritual from another culture moved you?"),
        t("¿Qué opinas de prolongar la vida a cualquier precio?", "What do you think about prolonging life at any cost?"),
        t("¿Cómo te gustaría que te recordaran quienes te conocieron?", "How would you like the people who knew you to remember you?"),
      ],
      starters: [t("Si supiera la fecha…", "If I knew the date…"), t("Evitamos hablar de ello porque…", "We avoid talking about it because…"), t("Me gustaría que me recordaran…", "I would like to be remembered…")],
    },
    {
      icon: "🌐", title: t("Globalización", "Globalisation"),
      questions: [
        t("¿Qué ganó y qué perdió tu cultura con la globalización?", "What did your culture gain and lose with globalisation?"),
        t("¿Cómo se puede ser ciudadano del mundo sin perder las raíces?", "How can you be a citizen of the world without losing your roots?"),
        t("¿Qué producto cotidiano te hace pensar en desigualdades lejanas?", "Which everyday product makes you think about distant inequalities?"),
        t("¿Qué pasaría si cada país volviera a producir solo lo suyo?", "What would happen if every country went back to producing only its own goods?"),
        t("¿Qué idioma tendrá más poder dentro de cincuenta años?", "Which language will have the most power fifty years from now?"),
      ],
      starters: [t("Mi cultura ganó…", "My culture gained…"), t("Sentirse del mundo…", "Feeling part of the world…"), t("Dentro de cincuenta años…", "Fifty years from now…")],
    },
  ],
};
