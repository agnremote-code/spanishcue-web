// Página en blanco · C2: philosophical and cultural depth, precise argument. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta: hacer borrón y cuenta nueva, la decadencia, los vicios, la tecnocracia, los inviernos interiores y la posteridad.", "Six topics to think aloud about: wiping the slate clean, decline, vices, technocracy, inner winters and posterity."),
  categorias: [
    {
      icon: "📄", title: t("Borrón y cuenta nueva", "A clean slate"),
      questions: [
        t("¿Hasta qué punto puede alguien desprenderse de la persona que fue?", "To what extent can someone shed the person they used to be?"),
        t("¿Qué nos dice la persistencia de los rituales de año nuevo sobre nuestra necesidad de comienzos?", "What does the persistence of New Year rituals say about our need for beginnings?"),
        t("¿Cuándo es un nuevo comienzo una forma elegante de huida?", "When is a fresh start an elegant form of escape?"),
        t("¿Qué parte de tu biografía no borrarías aunque te doliera?", "Which part of your life story would you not erase even if it hurt?"),
        t("¿Qué sociedades ofrecen segundas oportunidades reales a quien ha fracasado?", "Which societies offer real second chances to those who have failed?"),
      ],
      starters: [t("Empezar de cero es…", "Starting from scratch is…"), t("Un nuevo comienzo puede ser…", "A fresh start can be…"), t("No borraría…", "I would not erase…")],
    },
    {
      icon: "📉", title: t("La decadencia", "Decline"),
      questions: [
        t("¿Por qué cada generación cree vivir el principio del fin?", "Why does every generation believe it is living the beginning of the end?"),
        t("¿Qué síntoma de decadencia de nuestra época te parece real y no una nostalgia?", "Which symptom of decline in our time seems real to you rather than nostalgia?"),
        t("¿Puede una civilización decaer mientras su nivel de vida sigue mejorando?", "Can a civilisation decline while its standard of living keeps improving?"),
        t("¿Qué tiene de seductora la estética de las ruinas?", "What is seductive about the aesthetics of ruins?"),
        t("¿Qué se necesitaría para que una época de declive se convierta en renacimiento?", "What would it take for an age of decline to become a renaissance?"),
      ],
      starters: [t("Cada generación cree…", "Every generation believes…"), t("Un síntoma real es…", "A real symptom is…"), t("Las ruinas seducen porque…", "Ruins are seductive because…")],
    },
    {
      icon: "🍷", title: t("Los vicios", "Vices"),
      questions: [
        t("¿Dónde está la frontera entre un placer y un vicio?", "Where is the line between a pleasure and a vice?"),
        t("¿Qué vicio socialmente aceptado te parece más dañino que muchos prohibidos?", "Which socially accepted vice seems more harmful to you than many banned ones?"),
        t("¿Qué vicio pequeño defenderías como parte de tu identidad?", "Which small vice would you defend as part of your identity?"),
        t("¿Por qué las sociedades condenan unos vicios y toleran otros?", "Why do societies condemn some vices and tolerate others?"),
        t("¿Qué responsabilidad tienen las empresas que diseñan productos adictivos?", "What responsibility do companies that design addictive products have?"),
      ],
      starters: [t("Un placer se vuelve vicio cuando…", "A pleasure becomes a vice when…"), t("Defendería…", "I would defend…"), t("Las empresas deberían…", "Companies should…")],
    },
    {
      icon: "🏛️", title: t("La tecnocracia", "Technocracy"),
      questions: [
        t("¿Qué argumentos hay a favor de que gobierne quien más sabe?", "What arguments are there in favour of rule by those who know the most?"),
        t("¿Qué se pierde cuando las decisiones políticas se presentan como meramente técnicas?", "What is lost when political decisions are presented as merely technical?"),
        t("¿En qué ámbito confiarías más en un algoritmo que en un político?", "In what area would you trust an algorithm more than a politician?"),
        t("¿Cómo se rinden cuentas cuando el experto se equivoca?", "How is accountability ensured when the expert gets it wrong?"),
        t("¿Qué lugar le queda al sentido común ciudadano en un mundo gobernado por datos?", "What place is left for citizens' common sense in a world governed by data?"),
      ],
      starters: [t("Gobernar exige…", "Governing requires…"), t("Confiaría en un algoritmo para…", "I would trust an algorithm to…"), t("Cuando el experto se equivoca…", "When the expert gets it wrong…")],
    },
    {
      icon: "🌨️", title: t("Los inviernos interiores", "Inner winters"),
      questions: [
        t("¿Qué invierno de tu vida resultó fértil sin que lo supieras entonces?", "Which winter of your life turned out to be fertile without you knowing at the time?"),
        t("¿Por qué nuestra cultura tolera tan mal las pausas?", "Why does our culture tolerate pauses so badly?"),
        t("¿Qué se gesta en nosotros cuando parece que no pasa nada?", "What grows inside us when it seems that nothing is happening?"),
        t("¿Cómo se acompaña a alguien en una etapa gris sin querer arreglarla?", "How do you accompany someone through a grey period without trying to fix it?"),
        t("¿Qué obra de arte conoces que nació de una época oscura de su autor?", "Which work of art do you know that was born from a dark period in its creator's life?"),
      ],
      starters: [t("Aquel invierno…", "That winter…"), t("Nuestra cultura no soporta…", "Our culture cannot stand…"), t("Acompañar es…", "To accompany is…")],
    },
    {
      icon: "🗿", title: t("La posteridad", "Posterity"),
      questions: [
        t("¿Te importa cómo te recordarán dentro de cien años?", "Do you care how you will be remembered in a hundred years?"),
        t("¿Qué gesto anónimo merecería pasar a la historia?", "Which anonymous gesture would deserve to go down in history?"),
        t("¿Por qué tanta gente busca trascender a través de la fama?", "Why do so many people seek to transcend through fame?"),
        t("¿Qué juicio hará la posteridad sobre nuestra época?", "What judgement will posterity make about our time?"),
        t("¿Qué debería conservarse de nuestra cultura digital para el futuro?", "What should be preserved of our digital culture for the future?"),
      ],
      starters: [t("Me gustaría que me recordaran por…", "I would like to be remembered for…"), t("Nuestra época será juzgada por…", "Our time will be judged for…"), t("Merecería pasar a la historia…", "What would deserve to go down in history is…")],
    },
  ],
};
