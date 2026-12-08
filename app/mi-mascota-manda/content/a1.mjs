// Lo que de verdad importa · A1: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Hablas de tus prioridades: el tiempo, las personas, el dinero, los días buenos y la persona que quieres ser.", "You talk about your priorities: time, people, money, good days and the person you want to be."),
  categorias: [
    {
      icon: "📅", title: t("Prioridades", "Priorities"),
      questions: [
        t("¿Qué pones primero en tu agenda cada semana?", "What do you put first in your diary every week?"),
        t("¿Qué cosa importante dejas siempre para después?", "What important thing do you always leave for later?"),
        t("¿A qué le dices que sí demasiadas veces?", "What do you say yes to too often?"),
        t("¿Qué cosa haces por obligación y cuál por amor?", "What do you do out of duty, and what out of love?"),
        t("¿Qué obligación de tu semana te gustaría borrar para siempre?", "Which obligation of your week would you like to erase forever?"),
      ],
      starters: [t("Primero pongo…", "First I put…"), t("Siempre dejo para después…", "I always leave … for later"), t("Lo hago por amor:…", "I do it out of love:…")],
    },
    {
      icon: "👨‍👩‍👧", title: t("Familia y amigos", "Family and friends"),
      questions: [
        t("¿Qué aprendiste de tu familia sin darte cuenta?", "What did you learn from your family without noticing?"),
        t("¿Qué amigo o amiga te dice la verdad siempre?", "Which friend always tells you the truth?"),
        t("¿Cómo demuestras cariño a las personas que quieres?", "How do you show affection to the people you love?"),
        t("¿Qué persona nueva entró en tu vida este año?", "Which new person came into your life this year?"),
        t("¿Qué ritual de tu casa quieres pasar a tus hijos o sobrinos?", "Which ritual from your home do you want to pass on to your children or nephews and nieces?"),
      ],
      starters: [t("Mi familia me enseñó…", "My family taught me…"), t("Demuestro cariño con…", "I show affection with…"), t("Quiero conservar…", "I want to keep…")],
    },
    {
      icon: "💸", title: t("Dinero y cosas", "Money and things"),
      questions: [
        t("¿Qué cosa cara no te hizo más feliz?", "What expensive thing did not make you happier?"),
        t("¿En qué gastas dinero y nunca te arrepientes?", "What do you spend money on and never regret?"),
        t("¿Qué objeto de tu casa salvarías de un incendio?", "Which object in your home would you save from a fire?"),
        t("¿Qué te enseñaron tus padres sobre el dinero?", "What did your parents teach you about money?"),
        t("¿Qué necesitas de verdad para vivir tranquilo o tranquila?", "What do you really need to live calmly?"),
      ],
      starters: [t("No me hizo más feliz…", "… did not make me happier"), t("Salvaría…", "I would save…"), t("Para vivir bien necesito…", "To live well I need…")],
    },
    {
      icon: "🌤️", title: t("Un buen día", "A good day"),
      questions: [
        t("¿Qué tiene que pasar por la mañana para tener un buen día?", "What has to happen in the morning to have a good day?"),
        t("¿Qué necesitas para terminar el día en paz?", "What do you need to end the day in peace?"),
        t("¿Qué día reciente fue especial sin ningún motivo?", "Which recent day was special for no reason?"),
        t("¿Qué pequeño detalle cambia tu humor por completo?", "What small detail changes your mood completely?"),
        t("¿Cómo sería tu sábado perfecto con poco dinero?", "What would your perfect Saturday with little money be like?"),
      ],
      starters: [t("Un buen día empieza con…", "A good day starts with…"), t("Para terminar en paz…", "To end in peace…"), t("Mi sábado perfecto…", "My perfect Saturday…")],
    },
    {
      icon: "🦁", title: t("Valentía", "Courage"),
      questions: [
        t("¿Qué paso difícil diste aunque temblabas?", "What difficult step did you take even though you were shaking?"),
        t("¿Qué te gustaría intentar si no tuvieras miedo?", "What would you like to try if you were not afraid?"),
        t("¿Qué persona de tu familia fue valiente en un momento duro?", "Which person in your family was brave at a hard moment?"),
        t("¿A quién te cuesta más decirle que no?", "Who is it hardest for you to say no to?"),
        t("¿Qué conversación difícil tienes pendiente?", "Which difficult conversation do you have pending?"),
      ],
      starters: [t("Fui valiente cuando…", "I was brave when…"), t("Si no tuviera miedo…", "If I were not afraid…"), t("Me cuesta decir que no cuando…", "It is hard for me to say no when…")],
    },
    {
      icon: "🪞", title: t("La persona que quiero ser", "The person I want to be"),
      questions: [
        t("¿Qué cualidad tuya quieres tener más fuerte?", "Which quality of yours do you want to make stronger?"),
        t("¿Cómo quieres que te recuerden tus amigos?", "How do you want your friends to remember you?"),
        t("¿Qué frase te repites en los días difíciles?", "What sentence do you repeat to yourself on hard days?"),
        t("¿Qué persona mayor es un modelo para ti?", "Which older person is a role model for you?"),
        t("¿Cómo te imaginas a los setenta, en un día normal?", "How do you imagine yourself at seventy, on a normal day?"),
      ],
      starters: [t("Quiero ser más…", "I want to be more…"), t("Quiero que me recuerden como…", "I want them to remember me as…"), t("A los sesenta quiero…", "At sixty I want…")],
    },
  ],
};
