// Reseñas de una estrella · C2: judgment and taste, the quantified life,
// irony, and the review of humanity itself. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("La última sesión de reseñas se pregunta por el acto mismo de juzgar. ¿Qué es el gusto? ¿Qué se pierde al convertir una experiencia en un número? ¿Qué reseña le escribiríamos a la especie humana?", "The last review session asks about the very act of judging. What is taste? What is lost when an experience becomes a number? What review would we write of the human species?"),
  categorias: [
    {
      icon: "👁️", title: t("El acto de juzgar", "The act of judging"),
      questions: [
        t("¿Por qué nos resulta tan placentero emitir juicios sobre lo que consumimos, y qué dice eso de nuestra necesidad de control?", "Why do we find it so pleasurable to pass judgement on what we consume, and what does that say about our need for control?"),
        t("¿Hasta qué punto juzgar un servicio es una forma de afirmar quiénes somos y a qué clase pertenecemos?", "To what extent is judging a service a way of asserting who we are and which class we belong to?"),
        t("¿Qué juicio has emitido con una seguridad absoluta y luego descubriste que solo era prejuicio?", "What judgement did you make with absolute certainty that you later discovered was just prejudice?"),
        t("¿Qué perderíamos si una sociedad decidiera, por principio, dejar de valorar públicamente casi todo?", "What would we lose if a society decided, on principle, to stop publicly rating almost everything?"),
        t("¿Qué cosa te niegas a juzgar porque intuyes que el juicio la estropearía?", "What do you refuse to judge because you sense that judging it would spoil it?"),
      ],
      starters: [t("Juzgar nos da la ilusión de…", "Judging gives us the illusion of…"), t("Detrás de cada valoración asoma…", "Behind every rating there is…"), t("Me niego a juzgar… porque…", "I refuse to judge… because…")],
    },
    {
      icon: "🍷", title: t("El gusto", "Taste"),
      questions: [
        t("¿Cuánto tiene el buen gusto de sensibilidad cultivada y cuánto de forma educada de distinción social?", "How much of good taste is cultivated sensitivity, and how much a polite form of social distinction?"),
        t("¿Qué gusto tuyo cambió radicalmente con los años y qué te hizo cambiar?", "Which of your tastes changed radically over the years, and what made you change?"),
        t("¿Qué placer considerado de mal gusto reivindicas con orgullo y con argumentos?", "Which pleasure considered to be in bad taste do you proudly defend, with arguments?"),
        t("¿Por qué nos irrita tanto que alguien a quien apreciamos tenga un gusto que nos parece espantoso?", "Why does it irritate us so much when someone we value has taste we find appalling?"),
        t("¿Qué ocurre con el gusto personal cuando los algoritmos nos recomiendan siempre lo que ya nos gusta?", "What happens to personal taste when algorithms always recommend what we already like?"),
      ],
      starters: [t("Sospecho que el buen gusto es, en parte,…", "I suspect good taste is, in part,…"), t("Antes me parecía…, hasta que…", "I used to think…, until…"), t("Lo reivindico porque…", "I defend it because…")],
    },
    {
      icon: "🔢", title: t("La vida cuantificada", "The quantified life"),
      questions: [
        t("¿Qué experiencia tuya pierde su sentido en cuanto intentas ponerle una nota del uno al cinco?", "Which experience of yours loses its meaning as soon as you try to rate it from one to five?"),
        t("¿Qué te parece que contemos pasos, horas de sueño, calorías y estrellas como si la vida fuera una hoja de cálculo?", "What do you think of us counting steps, hours of sleep, calories and stars as if life were a spreadsheet?"),
        t("¿Qué dimensión de una cena, un viaje o una clase escapa a cualquier sistema de puntuación?", "What dimension of a dinner, a trip or a class escapes any rating system?"),
        t("¿Cuándo una métrica deja de describir la realidad para empezar a deformarla?", "When does a metric stop describing reality and start distorting it?"),
        t("¿Qué medirías de tu vida si pudieras inventar una métrica que de verdad importara?", "What would you measure in your life if you could invent a metric that really mattered?"),
      ],
      starters: [t("Se desvanece en cuanto…", "It fades as soon as…"), t("Contar es una manera de…", "Counting is a way of…"), t("Inventaría una medida para…", "I would invent a measure for…")],
    },
    {
      icon: "🎭", title: t("Ironía y sarcasmo", "Irony and sarcasm"),
      questions: [
        t("¿Qué distingue la ironía inteligente del sarcasmo que solo busca humillar?", "What distinguishes clever irony from sarcasm that only seeks to humiliate?"),
        t("¿Por qué las reseñas más leídas suelen ser las más crueles, y qué dice eso de los lectores?", "Why are the most-read reviews usually the cruellest, and what does that say about readers?"),
        t("¿Qué tradición humorística de tu cultura convierte la queja en un género literario?", "Which humorous tradition in your culture turns complaining into a literary genre?"),
        t("¿Cuándo el humor sobre una mala experiencia se convierte en una forma de clasismo disimulado?", "When does humour about a bad experience become a form of disguised snobbery?"),
        t("¿Qué reseña irónica escribirías sobre la burocracia, el amor o el lunes, en una sola frase?", "What ironic one-sentence review would you write about bureaucracy, love or Mondays?"),
      ],
      starters: [t("La ironía señala; el sarcasmo…", "Irony points; sarcasm…"), t("Nos atrae la crueldad porque…", "Cruelty attracts us because…"), t("Escribiría:…", "I would write:…")],
    },
    {
      icon: "🌐", title: t("Reseñas del mundo", "Reviews of the world"),
      questions: [
        t("¿Qué reseña escribiría un historiador del siglo que viene sobre nuestra manera de vivir hoy?", "What review would a historian of the next century write about the way we live today?"),
        t("¿Qué estrella le pondrías a la década que estamos viviendo, y qué argumentos esgrimirías?", "How many stars would you give the decade we're living in, and what arguments would you put forward?"),
        t("¿Qué invento celebrado como progreso merecería, mirado con perspectiva, una reseña devastadora?", "Which invention celebrated as progress would deserve, in hindsight, a devastating review?"),
        t("¿Qué parte de la experiencia humana merece cinco estrellas sin discusión posible?", "What part of the human experience deserves five stars beyond any possible argument?"),
        t("¿Qué reseña le escribirías a la especie humana si tuvieras que dejarla en un archivo para otra civilización?", "What review would you write of the human species if you had to leave it in an archive for another civilisation?"),
      ],
      starters: [t("Diría que vivimos…", "I would say we live…"), t("Le pondría… porque, por un lado,…", "I would give it… because, on the one hand,…"), t("Escribiría, con cierta ternura,…", "I would write, with a certain tenderness,…")],
    },
    {
      icon: "✒️", title: t("Tu última reseña", "Your last review"),
      questions: [
        t("¿Qué experiencia de tu vida merece la reseña más larga y minuciosa que jamás hayas escrito?", "Which experience in your life deserves the longest, most detailed review you've ever written?"),
        t("¿Qué persona merecería una reseña de cinco estrellas que nunca le has dicho en voz alta?", "Who would deserve a five-star review that you've never said out loud?"),
        t("¿Qué crítica sobre ti mismo o sobre ti misma aceptas por fin sin rencor?", "What criticism of yourself do you finally accept without resentment?"),
        t("¿Qué te gustaría que dijera la reseña de tu vida que escriba alguien que te quiso?", "What would you like the review of your life written by someone who loved you to say?"),
        t("¿Qué estrella te pondrías hoy y qué comentario añadirías para el lector de dentro de veinte años?", "How many stars would you give yourself today, and what comment would you add for the reader twenty years from now?"),
      ],
      starters: [t("Merece una reseña detallada…", "What deserves a detailed review is…"), t("Nunca le he dicho que…", "I've never told them that…"), t("Me pondría… y añadiría que…", "I would give myself… and add that…")],
    },
  ],
};
