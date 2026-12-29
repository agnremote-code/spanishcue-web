// Dar en el blanco · B2: B2: debate and nuance on everyday society, one open idea per question. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir con matices: el talento y la práctica, los bulos, negociar, tener hijos, endeudarse y el humor en la oficina.", "Six topics to debate with nuance: talent and practice, hoaxes, negotiating, having children, getting into debt and humour at the office."),
  categorias: [
    {
      icon: "🎯", title: t("Talento y práctica", "Talent and practice"),
      questions: [
        t("¿En qué das en el blanco sin esfuerzo y en qué te cuesta muchísimo practicar?", "What do you hit the mark at effortlessly, and what is really hard for you to practise?"),
        t("¿Hasta qué punto crees que las diez mil horas de práctica explican el éxito de alguien?", "To what extent do you think ten thousand hours of practice explain someone's success?"),
        t("¿Qué habilidad dominaste a fuerza de repetir hasta que dejó de aburrirte?", "Which skill did you master by repeating it until it stopped boring you?"),
        t("¿Por qué solemos admirar más el talento natural que la constancia?", "Why do we tend to admire natural talent more than perseverance?"),
        t("¿Qué le dirías a alguien que se rinde porque no nació con un don?", "What would you say to someone who gives up because they weren't born gifted?"),
      ],
      starters: [t("Sin esfuerzo se me da…", "Without effort I'm good at…"), t("La práctica explica…", "Practice explains…"), t("Le diría que…", "I would tell them that…")],
    },
    {
      icon: "📰", title: t("Los bulos", "Hoaxes"),
      questions: [
        t("¿Qué bulo te creíste hasta que alguien te demostró que era falso?", "Which hoax did you believe until someone proved it was false?"),
        t("¿Por qué una mentira bien contada viaja más rápido que la verdad en los grupos de mensajería?", "Why does a well-told lie travel faster than the truth in messaging groups?"),
        t("¿Qué haces cuando un familiar comparte una noticia claramente falsa?", "What do you do when a relative shares a clearly false news story?"),
        t("¿Quién debería responsabilizarse de frenar la desinformación en internet?", "Who should take responsibility for stopping disinformation online?"),
        t("¿Qué señales te hacen desconfiar de un titular antes de leerlo entero?", "What signs make you distrust a headline before reading it in full?"),
      ],
      starters: [t("Me lo creí hasta que…", "I believed it until…"), t("Cuando alguien comparte algo falso, yo…", "When someone shares something false, I…"), t("Desconfío cuando…", "I get suspicious when…")],
    },
    {
      icon: "🤝", title: t("Negociar", "Negotiating"),
      questions: [
        t("¿Cuál fue la mejor negociación de tu vida, aunque fuera por algo pequeño?", "What was the best negotiation of your life, even over something small?"),
        t("¿Qué cultura o persona conoces que regatea con auténtico arte?", "What culture or person do you know who haggles with real artistry?"),
        t("¿Por qué a tanta gente le da vergüenza pedir un mejor precio o un mejor salario?", "Why are so many people embarrassed to ask for a better price or salary?"),
        t("¿Qué cediste alguna vez para cerrar un acuerdo y después lamentaste?", "What did you once give up to close a deal and regret afterwards?"),
        t("¿En qué situaciones crees que negociar es de mal gusto?", "In what situations do you think negotiating is in bad taste?"),
      ],
      starters: [t("Mi mejor negociación fue…", "My best negotiation was…"), t("Da vergüenza porque…", "It's embarrassing because…"), t("Negociar está fuera de lugar cuando…", "Negotiating is out of place when…")],
    },
    {
      icon: "👶", title: t("Tener hijos", "Having children"),
      questions: [
        t("¿Qué factores pesan hoy más en la decisión de tener hijos que hace treinta años?", "What factors weigh more in the decision to have children today than thirty years ago?"),
        t("¿Cómo responde la gente de tu entorno a quien decide no tener hijos?", "How do people around you respond to someone who decides not to have children?"),
        t("¿Qué apoyo público ayudaría de verdad a las familias jóvenes de tu país?", "What public support would really help young families in your country?"),
        t("¿Qué aprendieron tus padres de ti que no esperaban aprender?", "What did your parents learn from you that they didn't expect to learn?"),
        t("¿Por qué tanta gente se siente con derecho a opinar sobre los planes familiares de otros?", "Why do so many people feel entitled to comment on other people's family plans?"),
      ],
      starters: [t("Hoy pesa más…", "Today what weighs more is…"), t("En mi entorno, la gente…", "Around me, people…"), t("Ayudaría mucho que…", "It would help a lot if…")],
    },
    {
      icon: "💳", title: t("Endeudarse", "Getting into debt"),
      questions: [
        t("¿Qué deuda te parece razonable y cuál te parece una trampa?", "What debt seems reasonable to you, and which seems like a trap?"),
        t("¿Por qué comprar a plazos se ha vuelto tan normal incluso para cosas pequeñas?", "Why has buying in instalments become so normal, even for small things?"),
        t("¿Qué opinaban tus padres de los préstamos y las tarjetas de crédito?", "What did your parents think of loans and credit cards?"),
        t("¿Cómo cambia una relación cuando una persona le debe dinero a la otra?", "How does a relationship change when one person owes the other money?"),
        t("¿Qué consejo darías a alguien de veinte años antes de firmar su primer préstamo?", "What advice would you give a twenty-year-old before they sign their first loan?"),
      ],
      starters: [t("Me parece razonable…", "I think it's reasonable to…"), t("Mis padres pensaban que…", "My parents thought that…"), t("Antes de firmar, le diría…", "Before signing, I would tell them…")],
    },
    {
      icon: "😂", title: t("El humor en la oficina", "Humour at the office"),
      questions: [
        t("¿Qué broma en el trabajo rompió el hielo en un momento tenso?", "Which joke at work broke the ice at a tense moment?"),
        t("¿Qué broma de oficina te pareció graciosa al principio y molesta después?", "Which office joke seemed funny to you at first and annoying later?"),
        t("¿Por qué los equipos que se ríen juntos suelen trabajar mejor?", "Why do teams that laugh together tend to work better?"),
        t("¿Qué tipo de humor no funciona nunca en una reunión seria?", "What kind of humour never works in a serious meeting?"),
        t("¿Cómo usaría el humor un buen jefe para dar una mala noticia?", "How would a good boss use humour to deliver bad news?"),
      ],
      starters: [t("Rompió el hielo cuando…", "It broke the ice when…"), t("Dejó de ser gracioso cuando…", "It stopped being funny when…"), t("Un buen jefe podría…", "A good boss could…")],
    },
  ],
};
