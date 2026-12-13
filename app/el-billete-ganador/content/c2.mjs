// El billete ganador · C2: money as a shared fiction, chance and justice,
// wealth and virtue, time against money, and the ticket you might not cash. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("El último billete ganador no se cobra en una ventanilla. Hoy hablamos del dinero como ficción compartida, del azar y la justicia, de la riqueza y la virtud, del tiempo que vendemos y del billete que quizá no cobrarías.", "The last winning ticket isn't cashed at a counter. Today we talk about money as a shared fiction, chance and justice, wealth and virtue, the time we sell and the ticket you might not cash."),
  categorias: [
    {
      icon: "🪙", title: t("El dinero como ficción", "Money as fiction"),
      questions: [
        t("¿Qué te inquieta más de saber que el dinero solo vale porque todos acordamos creer en él?", "What unsettles you most about knowing that money is only worth something because we all agree to believe in it?"),
        t("¿Qué pasaría con nuestra idea del valor si el dinero en efectivo desapareciera por completo?", "What would happen to our idea of value if cash disappeared completely?"),
        t("¿Qué cosa valiosa de tu vida no tiene precio de mercado y, sin embargo, nadie regalaría?", "What valuable thing in your life has no market price and yet nobody would give away?"),
        t("¿Cómo cambia nuestra relación con el gasto cuando el dinero se vuelve un número invisible en una pantalla?", "How does our relationship with spending change when money becomes an invisible number on a screen?"),
        t("¿Qué tipo de moneda inventarías para medir lo que de verdad importa en una comunidad?", "What kind of currency would you invent to measure what really matters in a community?"),
      ],
      starters: [t("Me inquieta pensar que…", "It unsettles me to think that…"), t("Sin billetes ni monedas,…", "Without notes or coins,…"), t("Inventaría una moneda que midiera…", "I would invent a currency that measured…")],
    },
    {
      icon: "🎲", title: t("Azar y justicia", "Chance and justice"),
      questions: [
        t("¿Qué sociedad te parece más justa: la que reparte la riqueza por mérito o la que reconoce abiertamente el papel del azar?", "Which society seems fairer to you: one that distributes wealth by merit or one that openly recognises the role of chance?"),
        t("¿Qué te parecería repartir algunos cargos públicos por sorteo, como en la antigua Atenas?", "What would you think of choosing some public offices by lot, as in ancient Athens?"),
        t("¿Por qué aceptamos con naturalidad la lotería del nacimiento y nos escandaliza la de los billetes?", "Why do we naturally accept the lottery of birth and are shocked by the lottery of tickets?"),
        t("¿Qué lotería invisible de tu vida, genética, familiar o histórica, te ha favorecido sin que lo pidieras?", "What invisible lottery in your life, genetic, family or historical, has favoured you without you asking?"),
        t("¿Qué responsabilidad moral nace de haber sido afortunado en el reparto de las circunstancias?", "What moral responsibility comes from having been lucky in the distribution of circumstances?"),
      ],
      starters: [t("Reconocer el azar obligaría a…", "Recognising chance would force us to…"), t("El sorteo tendría la virtud de…", "A lottery would have the virtue of…"), t("Me ha favorecido sin duda…", "What has undoubtedly favoured me is…")],
    },
    {
      icon: "😇", title: t("Riqueza y virtud", "Wealth and virtue"),
      questions: [
        t("¿Por qué tantas tradiciones religiosas y filosóficas desconfían de la riqueza, y en qué tienen razón?", "Why do so many religious and philosophical traditions distrust wealth, and in what are they right?"),
        t("¿Puede alguien acumular una fortuna inmensa sin cometer ninguna injusticia por el camino?", "Can someone build an immense fortune without committing any injustice along the way?"),
        t("¿Qué virtud crees que el dinero erosiona con más facilidad: la humildad, la empatía o la curiosidad?", "Which virtue do you think money erodes most easily: humility, empathy or curiosity?"),
        t("¿Qué persona rica admiras sin reservas, y qué la distingue de las demás?", "Which rich person do you admire without reservation, and what sets them apart from the rest?"),
        t("¿Qué te parece la idea de poner un límite máximo a la riqueza que una persona puede acumular?", "What do you think of the idea of putting a maximum limit on the wealth one person can accumulate?"),
      ],
      starters: [t("Esa desconfianza nace de…", "That distrust comes from…"), t("Lo dudo, porque…", "I doubt it, because…"), t("La distingue que…", "What sets them apart is that…")],
    },
    {
      icon: "⏳", title: t("Tiempo contra dinero", "Time versus money"),
      questions: [
        t("¿Cuántas horas de tu vida estarías dispuesto o dispuesta a vender a cambio de una cantidad que te asegurara la tranquilidad?", "How many hours of your life would you be willing to sell in exchange for an amount that guaranteed you peace of mind?"),
        t("¿Qué relación tienes con el trabajo cuando dejas de pensar en él como fuente de ingresos?", "What is your relationship with work when you stop thinking of it as a source of income?"),
        t("¿Por qué en las sociedades ricas la gente siente que tiene cada vez menos tiempo?", "Why do people in rich societies feel they have less and less time?"),
        t("¿Qué harías con la primera semana de tu vida en la que el dinero dejara de ser una preocupación?", "What would you do with the first week of your life in which money stopped being a worry?"),
        t("¿Qué parte de tu tiempo regalas sin calcular y qué dice eso de tus prioridades?", "What part of your time do you give away without calculating, and what does that say about your priorities?"),
      ],
      starters: [t("Vendería… pero no…", "I would sell… but not…"), t("Sin el sueldo de por medio,…", "Without the salary involved,…"), t("Esa primera semana…", "That first week…")],
    },
    {
      icon: "🗣️", title: t("Las palabras del dinero", "The words of money"),
      questions: [
        t("¿Qué refrán sobre el dinero de tu lengua te parece de una lucidez brutal, y cuál una trampa ideológica?", "Which saying about money in your language seems brutally lucid to you, and which an ideological trap?"),
        t("¿Por qué hablamos de invertir tiempo, gastar energía o pagar un precio emocional?", "Why do we talk about investing time, spending energy or paying an emotional price?"),
        t("¿Qué expresión coloquial de tu país para referirse al dinero o a la pobreza te parece intraducible?", "Which colloquial expression from your country for money or poverty seems untranslatable to you?"),
        t("¿Qué revela el vocabulario de la economía, con palabras como capital humano, sobre cómo nos ve el sistema?", "What does the vocabulary of economics, with words like human capital, reveal about how the system sees us?"),
        t("¿Qué palabra usarías para describir la sensación de tener por fin suficiente?", "What word would you use to describe the feeling of finally having enough?"),
      ],
      starters: [t("Ese refrán acierta al…", "That saying gets it right in…"), t("El lenguaje económico ha colonizado…", "Economic language has colonised…"), t("Lo describiría como…", "I would describe it as…")],
    },
    {
      icon: "🎫", title: t("El billete que no cobrarías", "The ticket you wouldn't cash"),
      questions: [
        t("¿En qué circunstancias renunciarías a cobrar un premio millonario, y qué dirías para explicarlo?", "In what circumstances would you refuse to cash a million-dollar prize, and what would you say to explain it?"),
        t("¿Qué parte de tu vida actual te daría miedo perder si de pronto tuvieras todo el dinero del mundo?", "What part of your current life would you be afraid of losing if you suddenly had all the money in the world?"),
        t("¿Qué te diría la persona que eras a los quince años si supiera lo que hoy piensas del dinero?", "What would the person you were at fifteen say if they knew what you think about money today?"),
        t("¿Qué compraste alguna vez creyendo que llenaba un vacío que nada material podía llenar?", "What did you ever buy believing it filled a gap that nothing material could fill?"),
        t("¿Qué te gustaría haber entendido sobre el dinero antes de que fuera demasiado tarde?", "What would you like to have understood about money before it was too late?"),
      ],
      starters: [t("No lo cobraría si…", "I wouldn't cash it if…"), t("Me daría miedo perder…", "I would be afraid of losing…"), t("Me habría gustado entender antes que…", "I wish I had understood sooner that…")],
    },
  ],
};
