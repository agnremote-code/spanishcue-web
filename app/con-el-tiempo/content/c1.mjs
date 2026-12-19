// Con el tiempo · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir con matices: el olvido, la historia, la experiencia, la obsolescencia, la lentitud y los mitos.", "Six topics to debate with nuance: forgetting, history, experience, obsolescence, slowness and myths."),
  categorias: [
    {
      icon: "🕰️", title: t("El olvido", "Forgetting"),
      questions: [
        t("¿Qué recuerdo doloroso agradeces que el tiempo haya ido borrando?", "Which painful memory are you grateful that time has gradually erased?"),
        t("¿Qué perdería una persona capaz de recordarlo absolutamente todo?", "What would a person able to remember absolutely everything lose?"),
        t("¿Qué parte de tu pasado has reescrito sin darte cuenta al contarla muchas veces?", "Which part of your past have you rewritten without noticing by telling it many times?"),
        t("¿Hasta qué punto olvidar es una condición necesaria para perdonar?", "To what extent is forgetting a necessary condition for forgiving?"),
        t("¿Qué nombres o caras temes olvidar con el paso de los años?", "Which names or faces are you afraid of forgetting as the years go by?"),
      ],
      starters: [t("Agradezco haber olvidado…", "I am grateful to have forgotten…"), t("Perdería la capacidad de…", "They would lose the ability to…"), t("Olvidar no implica…", "Forgetting does not mean…")],
    },
    {
      icon: "📜", title: t("La historia", "History"),
      questions: [
        t("¿Qué lección de la historia de tu país crees que la sociedad todavía no ha aprendido?", "Which lesson from your country's history do you think society has still not learnt?"),
        t("¿Quién debería decidir qué se enseña sobre el pasado en los colegios?", "Who should decide what is taught about the past in schools?"),
        t("¿Qué personaje histórico ha sido juzgado injustamente, según tú?", "Which historical figure has been judged unfairly, in your view?"),
        t("¿Qué riesgos tiene juzgar a los antepasados con los valores de hoy?", "What are the risks of judging our ancestors by today's values?"),
        t("¿Qué acontecimiento que estás viviendo crees que aparecerá en los libros de historia?", "Which event you are living through do you think will appear in history books?"),
      ],
      starters: [t("Todavía no hemos aprendido que…", "We still have not learnt that…"), t("Debería decidirlo…", "It should be decided by…"), t("El riesgo es caer en…", "The risk is falling into…")],
    },
    {
      icon: "🧓", title: t("La experiencia", "Experience"),
      questions: [
        t("¿En qué ámbitos la experiencia vale más que el talento y en cuáles ocurre lo contrario?", "In which areas is experience worth more than talent, and in which is it the other way round?"),
        t("¿Por qué las empresas buscan juventud y experiencia a la vez en el mismo candidato?", "Why do companies look for youth and experience at once in the same candidate?"),
        t("¿Qué oficio o saber práctico solo se transmite trabajando al lado de un maestro?", "Which trade or practical knowledge can only be passed on by working next to a master?"),
        t("¿Cuándo se convierte la experiencia en un obstáculo para aprender algo nuevo?", "When does experience become an obstacle to learning something new?"),
        t("¿Qué lugar ocupan las personas mayores en las decisiones de tu comunidad?", "What place do older people have in your community's decisions?"),
      ],
      starters: [t("La experiencia pesa más en…", "Experience counts more in…"), t("Ese saber se aprende…", "That knowledge is learnt…"), t("Se vuelve un obstáculo cuando…", "It becomes an obstacle when…")],
    },
    {
      icon: "🔋", title: t("La obsolescencia", "Obsolescence"),
      questions: [
        t("¿Qué aparato tuviste que tirar aunque funcionaba porque ya no era compatible con nada?", "Which device did you have to throw away although it worked, because it was no longer compatible with anything?"),
        t("¿Qué responsabilidad tienen los fabricantes cuando diseñan productos para durar poco?", "What responsibility do manufacturers have when they design products to last a short time?"),
        t("¿Qué habilidad tuya se ha quedado obsoleta en los últimos años?", "Which skill of yours has become obsolete in recent years?"),
        t("¿Cómo afecta a nuestra relación con los objetos saber que se van a romper pronto?", "How does knowing that objects will break soon affect our relationship with them?"),
        t("¿Qué cosas se fabricaban antes mejor y cuáles es puro mito nostálgico?", "Which things used to be made better, and which is pure nostalgic myth?"),
      ],
      starters: [t("Tuve que tirar…", "I had to throw away…"), t("Los fabricantes deberían…", "Manufacturers should…"), t("Se ha quedado obsoleto…", "… has become obsolete.")],
    },
    {
      icon: "🐢", title: t("La lentitud", "Slowness"),
      questions: [
        t("¿Qué actividad haces deliberadamente despacio aunque podrías hacerla más rápido?", "Which activity do you do deliberately slowly although you could do it faster?"),
        t("¿Qué ganamos y qué perdemos cuando una carta tarda días y un mensaje tarda un segundo?", "What do we gain and lose when a letter takes days and a message takes a second?"),
        t("¿Por qué la lentitud se ha convertido en un lujo que muchos no pueden permitirse?", "Why has slowness become a luxury many cannot afford?"),
        t("¿Qué proceso de tu vida necesitó años y no habría funcionado con atajos?", "Which process in your life needed years and would not have worked with shortcuts?"),
        t("¿Cómo sería tu ciudad si todo funcionara a la mitad de velocidad?", "What would your city be like if everything ran at half speed?"),
      ],
      starters: [t("Hago despacio…", "I do … slowly."), t("Ganamos…, pero perdemos…", "We gain…, but we lose…"), t("Necesitó años porque…", "It needed years because…")],
    },
    {
      icon: "🐉", title: t("Los mitos", "Myths"),
      questions: [
        t("¿Qué mito sobre el carácter de tu país repite la gente aunque no sea cierto?", "Which myth about your country's character do people repeat even though it is not true?"),
        t("¿Qué función cumplen los mitos fundacionales en una nación moderna?", "What function do founding myths serve in a modern nation?"),
        t("¿Qué leyenda familiar se cuenta en tu casa y nadie ha comprobado nunca?", "Which family legend is told at home that nobody has ever checked?"),
        t("¿Por qué seguimos necesitando héroes y villanos en un mundo tan complejo?", "Why do we still need heroes and villains in such a complex world?"),
        t("¿Qué mito moderno, de la tecnología o del éxito, crees que se desmontará pronto?", "Which modern myth, about technology or success, do you think will soon be debunked?"),
      ],
      starters: [t("Se dice que en mi país…", "It is said that in my country…"), t("Los mitos sirven para…", "Myths serve to…"), t("En mi familia se cuenta que…", "In my family they say that…")],
    },
  ],
};
