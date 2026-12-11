// Vivir en la ciudad · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Anonimato, progreso, justicia, lenguaje, nostalgia y bien común: preguntas abiertas para pensar en voz alta con ideas propias.", "Anonymity, progress, justice, language, nostalgia and the common good: open questions to think aloud with your own ideas."),
  categorias: [
    {
      icon: "🎭", title: t("Anonimato", "Anonymity"),
      questions: [
        t("¿Somos más auténticos cuando nadie sabe quiénes somos?", "Are we more authentic when nobody knows who we are?"),
        t("¿Qué responsabilidades nos quita el anonimato?", "What responsibilities does anonymity take away from us?"),
        t("¿Debería prohibirse opinar en internet sin identificarse?", "Should it be forbidden to give opinions online without identifying yourself?"),
        t("¿Qué parte de ti solo aparece entre desconocidos?", "What part of you only appears among strangers?"),
        t("¿Cómo se podría desaparecer hoy y empezar de cero?", "How could someone disappear today and start from scratch?"),
      ],
      starters: [t("El anonimato permite…", "Anonymity allows…"), t("Habría que…", "We should…"), t("Entre desconocidos soy…", "Among strangers I am…")],
    },
    {
      icon: "🚀", title: t("Progreso", "Progress"),
      questions: [
        t("¿Vivimos mejor que nuestros abuelos o solo más rápido?", "Do we live better than our grandparents or just faster?"),
        t("¿Qué avance tuvo un precio que no calculamos?", "Which advance had a price we didn't calculate?"),
        t("¿Puede haber progreso sin crecimiento económico?", "Can there be progress without economic growth?"),
        t("¿Qué idea de progreso te parece una ilusión?", "Which idea of progress seems an illusion to you?"),
        t("¿Qué costumbre del pasado deberíamos recuperar sin vergüenza?", "Which custom from the past should we bring back without shame?"),
      ],
      starters: [t("Vivimos mejor en…", "We live better in…"), t("El precio fue…", "The price was…"), t("Habría que recuperar…", "We should bring back…")],
    },
    {
      icon: "⚖️", title: t("Justicia", "Justice"),
      questions: [
        t("¿Qué pesa más para ti: la ley o la conciencia?", "What weighs more for you: the law or your conscience?"),
        t("¿Puede un castigo ser justo y a la vez inútil?", "Can a punishment be fair and useless at the same time?"),
        t("¿Qué injusticia aceptamos todos sin darnos cuenta?", "What injustice do we all accept without realising?"),
        t("¿Qué delito te parece realmente imperdonable?", "What crime seems truly unforgivable to you?"),
        t("¿Qué significa reparar un daño de verdad?", "What does it mean to truly repair harm?"),
      ],
      starters: [t("Antepongo… porque…", "I put … first because…"), t("Lo aceptamos porque…", "We accept it because…"), t("Reparar significa…", "Repairing means…")],
    },
    {
      icon: "🗣️", title: t("Lenguaje y poder", "Language and power"),
      questions: [
        t("¿Hasta qué punto las palabras moldean lo que pensamos?", "To what extent do words shape what we think?"),
        t("¿Quién debería decidir cómo se habla bien?", "Who should decide what speaking well means?"),
        t("¿Qué expresión cotidiana esconde un prejuicio?", "Which everyday expression hides a prejudice?"),
        t("¿Cambiar el lenguaje cambia la realidad?", "Does changing language change reality?"),
        t("¿Qué idea no sabes nombrar en ningún idioma?", "What idea can't you name in any language?"),
      ],
      starters: [t("Las palabras moldean…", "Words shape…"), t("Esconde la idea de que…", "It hides the idea that…"), t("No sé nombrar…", "I can't name…")],
    },
    {
      icon: "📻", title: t("Nostalgia", "Looking back"),
      questions: [
        t("¿Por qué idealizamos épocas que fueron difíciles?", "Why do we idealise times that were difficult?"),
        t("¿Qué echas de menos que en realidad nunca tuviste?", "What do you miss that you never actually had?"),
        t("¿Cuándo la nostalgia te impide avanzar?", "When does nostalgia stop you from moving forward?"),
        t("¿En qué época histórica te habría gustado vivir?", "In which historical period would you have liked to live?"),
        t("¿Qué recordarás con nostalgia de este presente?", "What will you remember about the present with nostalgia?"),
      ],
      starters: [t("Idealizamos porque…", "We idealise because…"), t("La nostalgia es…", "Nostalgia is…"), t("De este presente recordaré…", "From this present I will remember…")],
    },
    {
      icon: "🌱", title: t("Bien común", "The common good"),
      questions: [
        t("¿Qué comodidad personal cederías para mejorar la vida colectiva?", "What personal comfort would you give up to improve collective life?"),
        t("¿Se puede ser feliz en una sociedad infeliz?", "Can you be happy in an unhappy society?"),
        t("¿Qué necesidades básicas nunca deberían depender del beneficio privado?", "Which basic needs should never depend on private profit?"),
        t("¿Qué gesto individual cambia algo de verdad?", "What individual gesture really changes something?"),
        t("¿Hacia dónde debería mirar una sociedad para el próximo siglo?", "Where should a society be looking for the next century?"),
      ],
      starters: [t("Sacrificaría…", "I would sacrifice…"), t("Debería ser de todos…", "… should belong to everyone."), t("Cambia algo de verdad…", "What really changes something is…")],
    },
  ],
};
