// Mi yo de 2035 · B2: debates about the decade ahead: longevity, birth rates,
// climate migration, AI companions, basic income, education. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Dentro de diez años muchas de las discusiones de hoy estarán decididas. Hoy te adelantas: te posicionas sobre los grandes debates del futuro y explicas cómo te afectarán a ti.", "In ten years many of today's arguments will be settled. Today you get ahead: you take a stand on the big debates of the future and explain how they'll affect you."),
  categorias: [
    {
      icon: "🧬", title: t("Vivir ciento veinte años", "Living to one hundred and twenty"),
      questions: [
        t("¿Querrías vivir ciento veinte años si la ciencia lo hiciera posible? ¿Con qué condiciones?", "Would you want to live to one hundred and twenty if science made it possible? Under what conditions?"),
        t("¿Qué problemas sociales traería una población en la que la mitad tuviera más de sesenta y cinco años?", "What social problems would a population where half were over sixty-five bring?"),
        t("¿Qué opinas de los millonarios que invierten fortunas en intentar no envejecer?", "What do you think of millionaires who invest fortunes in trying not to age?"),
        t("¿Cómo cambiaría tu manera de planificar la vida si supieras que vas a llegar a los cien?", "How would the way you plan your life change if you knew you'd reach a hundred?"),
        t("¿Hasta qué edad te parece justo que la gente tenga que trabajar en 2035?", "Up to what age do you think it's fair for people to have to work in 2035?"),
      ],
      starters: [t("Lo querría siempre que…", "I'd want it as long as…"), t("El gran problema sería…", "The big problem would be…"), t("Me parece injusto que…", "I think it's unfair that…")],
    },
    {
      icon: "👶", title: t("Menos nacimientos", "Fewer births"),
      questions: [
        t("¿Por qué crees que en tantos países la gente joven tiene cada vez menos hijos?", "Why do you think young people in so many countries are having fewer and fewer children?"),
        t("¿Qué medidas convencerían de verdad a una pareja joven de tener hijos?", "What measures would really convince a young couple to have children?"),
        t("¿Qué opinas de que tener o no tener hijos se haya convertido en un tema de debate público?", "What do you think of having or not having children becoming a topic of public debate?"),
        t("¿Qué cambiará en tu ciudad si dentro de diez años cierran colegios por falta de niños?", "What will change in your city if schools close in ten years for lack of children?"),
        t("¿Qué piensas cuando alguien dice que no tener hijos es egoísta?", "What do you think when someone says not having children is selfish?"),
      ],
      starters: [t("El motivo principal es, creo,…", "The main reason, I think, is…"), t("Lo que haría falta es…", "What's needed is…"), t("Me parece una afirmación…", "I find that statement…")],
    },
    {
      icon: "🌡️", title: t("Migrar por el clima", "Migrating because of the climate"),
      questions: [
        t("¿A qué región te mudarías si tu ciudad se volviera insoportable por el calor o la falta de agua?", "What region would you move to if your city became unbearable because of heat or lack of water?"),
        t("¿Qué responsabilidad tienen los países ricos con las personas que tendrán que migrar por el clima?", "What responsibility do rich countries have towards the people who will have to migrate because of the climate?"),
        t("¿Qué cambio de hábito has hecho por el clima y cuál te niegas a hacer?", "What habit have you changed for the climate, and which one do you refuse to change?"),
        t("¿Qué te transmite más: el pesimismo de muchas noticias o el optimismo de algunos científicos?", "What affects you more: the pessimism of a lot of news or the optimism of some scientists?"),
        t("¿Cómo explicarías la crisis climática a un niño de ocho años sin asustarlo?", "How would you explain the climate crisis to an eight-year-old without scaring them?"),
      ],
      starters: [t("Me iría a…", "I'd move to…"), t("Creo que tienen la obligación de…", "I think they have an obligation to…"), t("Me niego a… porque…", "I refuse to … because…")],
    },
    {
      icon: "🫂", title: t("Compañía artificial", "Artificial company"),
      questions: [
        t("¿Qué opinas de las personas mayores que encuentran compañía en un robot o una IA conversacional?", "What do you think of older people who find company in a robot or a conversational AI?"),
        t("¿Dónde pondrías el límite entre usar una IA como apoyo emocional y depender de ella?", "Where would you draw the line between using an AI for emotional support and depending on it?"),
        t("¿Qué perderíamos si dentro de diez años fuera normal tener un mejor amigo artificial?", "What would we lose if in ten years it were normal to have an artificial best friend?"),
        t("¿Qué conversación tuya preferirías no tener nunca con una máquina?", "What conversation of yours would you rather never have with a machine?"),
        t("¿Qué haría falta para que confiaras en una IA tanto como en una persona?", "What would it take for you to trust an AI as much as a person?"),
      ],
      starters: [t("Lo entiendo, aunque me inquieta…", "I understand it, although it worries me…"), t("El límite estaría en…", "The line would be…"), t("Perderíamos…", "We'd lose…")],
    },
    {
      icon: "💶", title: t("Una renta para todos", "An income for everyone"),
      questions: [
        t("¿Qué harías con tu vida si recibieras un ingreso básico garantizado sin tener que trabajar?", "What would you do with your life if you received a guaranteed basic income without having to work?"),
        t("¿Qué argumento a favor y qué argumento en contra de la renta básica universal te parecen más sólidos?", "What argument for and what argument against universal basic income seem strongest to you?"),
        t("¿Crees que la gente dejaría de trabajar o encontraría otras formas de ser útil?", "Do you think people would stop working or find other ways of being useful?"),
        t("¿Qué trabajo que hoy no se paga, como cuidar o hacer voluntariado, debería tener un sueldo?", "What unpaid work today, like caring or volunteering, should come with a salary?"),
        t("¿Cómo te imaginas la semana laboral ideal en 2035?", "How do you imagine the ideal working week in 2035?"),
      ],
      starters: [t("Dedicaría mi tiempo a…", "I'd spend my time on…"), t("El argumento que más me convence es…", "The argument that convinces me most is…"), t("Debería pagarse…", "… should be paid.")],
    },
    {
      icon: "🎓", title: t("Aprender en 2035", "Learning in 2035"),
      questions: [
        t("¿Qué asignatura debería existir en los colegios de 2035 y hoy no existe?", "What school subject should exist in 2035 that doesn't exist today?"),
        t("¿Qué opinas de los estudiantes que hacen los deberes con ayuda de una IA?", "What do you think of students who do their homework with the help of an AI?"),
        t("¿Para qué servirá un título universitario si el conocimiento cambia cada pocos años?", "What will a university degree be for if knowledge changes every few years?"),
        t("¿Qué aprendiste fuera de la escuela que te resultó más útil que todo lo que te enseñaron dentro?", "What did you learn outside school that turned out more useful than everything they taught you inside?"),
        t("¿Qué te gustaría aprender antes de 2035 aunque no te sirva para trabajar?", "What would you like to learn before 2035 even if it's no use for work?"),
      ],
      starters: [t("Debería enseñarse…", "… should be taught."), t("Me preocupa que…, pero…", "I'm worried that…, but…"), t("Me gustaría aprender…", "I'd like to learn…")],
    },
  ],
};
