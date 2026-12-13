// Si pudiera volver atrás · B1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida adulta: segundas oportunidades, elegir una carrera, vivir solo, generaciones, celebrar y fuerza de voluntad. Opinas, explicas y das ejemplos.", "Six topics of adult life: second chances, choosing a career, living alone, generations, celebrating and willpower. You give your opinion, explain and give examples."),
  categorias: [
    {
      icon: "⏪", title: t("Segundas oportunidades", "Second chances"),
      questions: [
        t("¿Qué relación rota merecería un nuevo intento?", "Which broken relationship would deserve another try?"),
        t("¿Cuándo alguien confió en ti después de un error?", "When did someone trust you after a mistake?"),
        t("¿Cuándo crees que ya no hay que dar otra oportunidad?", "When do you think you shouldn't give another chance any more?"),
        t("¿Qué proyecto abandonado te gustaría retomar?", "Which abandoned project would you like to pick up again?"),
        t("¿Qué cambia en una persona cuando le dan otra oportunidad?", "What changes in a person when they are given another chance?"),
      ],
      starters: [t("Le daría otra oportunidad a…", "I would give another chance to…"), t("Me gustaría retomar…", "I would like to pick up…"), t("No hay que perdonar cuando…", "You shouldn't forgive when…")],
    },
    {
      icon: "🧭", title: t("Elegir carrera", "Choosing a career"),
      questions: [
        t("¿Qué persona marcó tu camino profesional?", "Who shaped your professional path?"),
        t("¿Qué trabajo con herramientas te gustaría dominar?", "What hands-on work with tools would you like to master?"),
        t("¿Qué edad te parece demasiado temprana para elegir carrera?", "What age seems too early to you to choose a career?"),
        t("¿Qué importa más al elegir un trabajo, según tu experiencia?", "What matters most when choosing a job, in your experience?"),
        t("¿Qué consejo darías a alguien que no sabe qué estudiar?", "What advice would you give someone who doesn't know what to study?"),
      ],
      starters: [t("Me habría gustado ser…", "I would have liked to be…"), t("Lo más importante es…", "The most important thing is…"), t("Le diría que…", "I would tell them that…")],
    },
    {
      icon: "🔑", title: t("Vivir solo", "Living alone"),
      questions: [
        t("¿Qué descubres de ti cuando pasas un fin de semana solo?", "What do you discover about yourself when you spend a weekend alone?"),
        t("¿Qué fue lo más difícil de irte de casa de tus padres?", "What was the hardest part of leaving your parents' home?"),
        t("¿Qué edad es buena para independizarse en tu país?", "What is a good age to become independent in your country?"),
        t("¿Qué rutina tienes cuando nadie te ve?", "What routine do you have when nobody is watching?"),
        t("¿Qué echas de menos de vivir con más gente?", "What do you miss about living with more people?"),
      ],
      starters: [t("Cuando vives solo…", "When you live alone…"), t("Lo más difícil fue…", "The hardest part was…"), t("Echo de menos…", "I miss…")],
    },
    {
      icon: "👵", title: t("Generaciones", "Generations"),
      questions: [
        t("¿Qué conversación con una persona mayor te dejó pensando?", "What conversation with an older person left you thinking?"),
        t("¿Qué critica tu generación de la generación de tus padres?", "What does your generation criticise about your parents' generation?"),
        t("¿Qué costumbre de tus abuelos te gustaría recuperar?", "Which of your grandparents' customs would you like to bring back?"),
        t("¿Qué malentendidos hay entre jóvenes y mayores en tu familia?", "What misunderstandings are there between young and old people in your family?"),
        t("¿Qué crees que la gente joven hace mejor que antes?", "What do you think young people do better than before?"),
      ],
      starters: [t("Mi abuelo/a siempre decía…", "My grandfather/grandmother always said…"), t("Mi generación…", "My generation…"), t("Antes la gente…", "In the past people…")],
    },
    {
      icon: "🥂", title: t("Celebrar", "Celebrating"),
      questions: [
        t("¿Qué cosas pequeñas celebras aunque nadie lo sepa?", "What little things do you celebrate even if nobody knows?"),
        t("¿Qué celebración de tu cultura explicarías a un extranjero?", "Which celebration from your culture would you explain to a foreigner?"),
        t("¿Cómo celebras cuando terminas algo difícil?", "How do you celebrate when you finish something difficult?"),
        t("¿Qué fiesta te parece demasiado comercial?", "Which holiday seems too commercial to you?"),
        t("¿Qué fecha importante para ti no está en ningún calendario?", "What date is important to you but isn't on any calendar?"),
      ],
      starters: [t("Yo celebro cuando…", "I celebrate when…"), t("En mi cultura…", "In my culture…"), t("Para mí es especial el día…", "For me the special day is…")],
    },
    {
      icon: "💪", title: t("Fuerza de voluntad", "Willpower"),
      questions: [
        t("¿Qué hábito te costó mucho dejar o empezar?", "What habit was really hard for you to quit or start?"),
        t("¿Qué te motiva cuando ya no tienes ganas?", "What motivates you when you no longer feel like it?"),
        t("¿En qué situaciones pierdes la fuerza de voluntad?", "In what situations do you lose your willpower?"),
        t("¿Qué promesa de Año Nuevo cumpliste de verdad?", "Which New Year's resolution did you actually keep?"),
        t("¿Qué truco usas para no rendirte?", "What trick do you use so you don't give up?"),
      ],
      starters: [t("Me costó mucho…", "It was really hard for me to…"), t("Me motiva…", "What motivates me is…"), t("Mi truco es…", "My trick is…")],
    },
  ],
};
