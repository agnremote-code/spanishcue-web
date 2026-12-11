// Vivir en la ciudad · B1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida adulta: convivir, redes sociales, dinero, consejos, hábitos y costumbres. Opinas, explicas y das ejemplos.", "Six topics of adult life: living together, social media, money, advice, habits and customs. You give your opinion, explain and give examples."),
  categorias: [
    {
      icon: "🤝", title: t("Convivir", "Living together"),
      questions: [
        t("¿Qué hace fácil o difícil compartir piso con alguien?", "What makes sharing a flat with someone easy or hard?"),
        t("¿Qué regla de convivencia te parece imprescindible?", "What house rule seems essential to you?"),
        t("¿Cómo resuelves un conflicto sin romper la relación?", "How do you solve a conflict without breaking the relationship?"),
        t("¿Qué costumbre de otra persona aprendiste a aceptar?", "What habit of another person did you learn to accept?"),
        t("¿Con qué tipo de persona no podrías vivir nunca?", "What kind of person could you never live with?"),
      ],
      starters: [t("Compartir piso es difícil cuando…", "Sharing a flat is hard when…"), t("Para mí es imprescindible…", "For me it's essential…"), t("No podría vivir con alguien que…", "I couldn't live with someone who…")],
    },
    {
      icon: "📱", title: t("Redes sociales", "Social media"),
      questions: [
        t("¿Qué parte de tu vida nunca publicarías?", "What part of your life would you never post?"),
        t("¿Cómo cambian las redes la imagen que tenemos de los demás?", "How does social media change the image we have of others?"),
        t("¿Qué cuenta sigues porque te hace bien de verdad?", "Which account do you follow because it's genuinely good for you?"),
        t("¿Cuándo sentiste que una red social te robaba tiempo?", "When did you feel that a social network was stealing your time?"),
        t("¿Cómo sería tu día sin ver ninguna publicación ajena?", "What would your day be like without seeing anyone else's posts?"),
      ],
      starters: [t("Nunca publicaría…", "I would never post…"), t("Sigo a… porque…", "I follow… because…"), t("Si desaparecieran…", "If they disappeared…")],
    },
    {
      icon: "💰", title: t("Dinero y ahorro", "Money and saving"),
      questions: [
        t("¿Qué capricho te permites aunque sea caro?", "What treat do you allow yourself even though it's expensive?"),
        t("¿Qué aprendiste sobre el dinero en tu casa?", "What did you learn about money at home?"),
        t("¿Cómo actúas cuando alguien tarda en devolverte un préstamo?", "What do you do when someone takes a long time to pay back a loan?"),
        t("¿Para qué ahorrarías durante cinco años?", "What would you save for over five years?"),
        t("¿Qué compra cara no lamentas para nada?", "What expensive purchase do you not regret at all?"),
      ],
      starters: [t("Gasto sin culpa en…", "I spend without guilt on…"), t("En mi casa el dinero…", "At home, money…"), t("Ahorraría para…", "I would save for…")],
    },
    {
      icon: "🧭", title: t("Consejos de vida", "Life advice"),
      questions: [
        t("¿Qué consejo te dieron que al final era malo?", "What advice were you given that turned out to be bad?"),
        t("¿Qué recomendarías a un joven en su primera entrevista?", "What would you recommend to a young person at their first interview?"),
        t("¿Qué persona mayor te orienta en las decisiones grandes?", "Which older person guides you in big decisions?"),
        t("¿Por qué ignoramos las recomendaciones de quienes nos quieren?", "Why do we ignore the recommendations of the people who love us?"),
        t("¿Qué consejo te darías a ti mismo hace diez años?", "What advice would you give yourself ten years ago?"),
      ],
      starters: [t("Me aconsejaron… y…", "They advised me… and…"), t("Le diría que…", "I would tell them that…"), t("Hace diez años me diría…", "Ten years ago I would tell myself…")],
    },
    {
      icon: "🥗", title: t("Hábitos", "Habits"),
      questions: [
        t("¿Qué hábito pequeño mejoró mucho tu semana?", "What small habit greatly improved your week?"),
        t("¿Qué vicio pequeño te resulta imposible abandonar?", "What small vice do you find impossible to give up?"),
        t("¿Cuánto tiempo necesitas para crear una costumbre nueva?", "How long do you need to build a new habit?"),
        t("¿Qué haces cuando pierdes la motivación?", "What do you do when you lose your motivation?"),
        t("¿Qué rutina de otra persona te gustaría copiar?", "Which of someone else's routines would you like to copy?"),
      ],
      starters: [t("Un hábito que me ayuda es…", "A habit that helps me is…"), t("Quiero dejar de…", "I want to stop…"), t("Cuando pierdo la motivación…", "When I lose my motivation…")],
    },
    {
      icon: "🌎", title: t("Costumbres", "Customs"),
      questions: [
        t("¿Qué horario de tu país desconcierta a la gente de fuera?", "Which daily schedule in your country puzzles people from abroad?"),
        t("¿Qué costumbre extranjera adoptarías sin dudar?", "Which foreign custom would you adopt without hesitating?"),
        t("¿Qué gesto puede ser amable en un país y grosero en otro?", "What gesture can be polite in one country and rude in another?"),
        t("¿Qué tradición familiar quieres mantener?", "Which family tradition do you want to keep?"),
        t("¿Qué costumbre antigua debería desaparecer?", "Which old custom should disappear?"),
      ],
      starters: [t("En mi país es normal…", "In my country it's normal…"), t("Adoptaría…", "I would adopt…"), t("Debería desaparecer…", "… should disappear.")],
    },
  ],
};
