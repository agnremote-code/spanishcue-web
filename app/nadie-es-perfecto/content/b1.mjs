// Nadie es perfecto · B1: general life topics, open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar experiencias: aceptar tus defectos, los malentendidos, los compañeros de trabajo, recibir críticas, el voluntariado y cuidar a los padres.", "Six topics to give opinions and share experiences: accepting your flaws, misunderstandings, colleagues, taking criticism, volunteering and caring for your parents."),
  categorias: [
    {
      icon: "🪞", title: t("Aceptar tus defectos", "Accepting your flaws"),
      questions: [
        t("¿Qué defecto tuyo aprendiste a aceptar con el tiempo?", "Which flaw of yours have you learned to accept over time?"),
        t("¿Qué defecto de una persona querida te parece casi encantador?", "Which flaw of someone you love seems almost charming to you?"),
        t("¿Qué parte de tu carácter intentaste cambiar sin éxito?", "Which part of your character have you tried to change without success?"),
        t("¿Cómo reaccionas cuando alguien señala uno de tus defectos?", "How do you react when someone points out one of your flaws?"),
        t("¿Qué defecto perdonas fácilmente en los demás y no en ti mismo?", "Which flaw do you easily forgive in others but not in yourself?"),
      ],
      starters: [t("Con los años acepté que…", "Over the years I accepted that…"), t("Me cuesta perdonarme…", "I find it hard to forgive myself for…"), t("Lo que me hace gracia de…", "What I find funny about…")],
    },
    {
      icon: "💬", title: t("Los malentendidos", "Misunderstandings"),
      questions: [
        t("¿Qué malentendido con alguien de otro país todavía te hace reír?", "Which misunderstanding with someone from another country still makes you laugh?"),
        t("¿Qué mensaje escrito se interpretó mal y causó un problema?", "Which written message was misread and caused a problem?"),
        t("¿Cómo aclaras un malentendido sin que la otra persona se ofenda?", "How do you clear up a misunderstanding without offending the other person?"),
        t("¿Qué palabra o expresión tuya la gente suele entender al revés?", "Which word or expression of yours do people usually take the wrong way?"),
        t("¿Qué amistad casi se rompe por un malentendido?", "Which friendship nearly broke because of a misunderstanding?"),
      ],
      starters: [t("Al final resultó que…", "In the end it turned out that…"), t("Para aclararlo, yo…", "To clear it up, I…"), t("Pensaba que quería decir…", "I thought it meant…")],
    },
    {
      icon: "🧑‍💼", title: t("Los compañeros de trabajo", "Colleagues"),
      questions: [
        t("¿Qué compañero mayor te ayudó en tu primer trabajo?", "Which older colleague helped you in your first job?"),
        t("¿Qué tipo de compañero hace insoportable una oficina?", "What kind of colleague makes an office unbearable?"),
        t("¿Hasta dónde mezclas la amistad con el trabajo?", "How far do you mix friendship with work?"),
        t("¿Qué haces cuando un compañero se lleva el mérito de tu trabajo?", "What do you do when a colleague takes the credit for your work?"),
        t("¿Qué costumbre de tu antiguo equipo echas de menos?", "Which habit of your former team do you miss?"),
      ],
      starters: [t("El mejor compañero que tuve…", "The best colleague I had…"), t("En el trabajo prefiero…", "At work I prefer…"), t("Me molestaría que…", "It would bother me if…")],
    },
    {
      icon: "📝", title: t("Recibir críticas", "Taking criticism"),
      questions: [
        t("¿Qué crítica te dolió en su momento y después te ayudó?", "Which criticism hurt at the time and later helped you?"),
        t("¿De quién aceptas una crítica sin enfadarte?", "Whose criticism do you accept without getting angry?"),
        t("¿Cómo te gusta que te digan que algo salió mal?", "How do you like to be told that something went wrong?"),
        t("¿Qué diferencia una crítica útil de un simple ataque?", "What separates useful criticism from a simple attack?"),
        t("¿Cuándo prefieres callarte antes que criticar a un amigo?", "When do you prefer to keep quiet rather than criticise a friend?"),
      ],
      starters: [t("Al principio me dolió, pero…", "At first it hurt, but…"), t("Acepto críticas de…", "I accept criticism from…"), t("Prefiero que me digan…", "I prefer to be told…")],
    },
    {
      icon: "🤝", title: t("El voluntariado", "Volunteering"),
      questions: [
        t("¿Qué causa te gustaría apoyar con tu tiempo libre?", "Which cause would you like to support with your free time?"),
        t("¿Qué aprende una persona cuando ayuda sin cobrar?", "What does a person learn when they help without being paid?"),
        t("¿Qué experiencia de voluntariado conoces que cambió a alguien?", "Which volunteering experience do you know of that changed someone?"),
        t("¿Por qué crees que a muchos les cuesta empezar a ayudar?", "Why do you think many people find it hard to start helping?"),
        t("¿Qué habilidad tuya podría ser útil para una organización?", "Which skill of yours could be useful to an organisation?"),
      ],
      starters: [t("Me gustaría ayudar a…", "I would like to help…"), t("Creo que cuesta porque…", "I think it's hard because…"), t("Podría aportar…", "I could contribute…")],
    },
    {
      icon: "👵", title: t("Cuidar a los padres", "Caring for your parents"),
      questions: [
        t("¿Qué cambia entre padres e hijos cuando los padres envejecen?", "What changes between parents and children when the parents grow old?"),
        t("¿Quién cuida a los mayores en las familias de tu país?", "Who looks after older people in families in your country?"),
        t("¿Qué cosa haces hoy por tus padres que antes hacían ellos por ti?", "What do you do for your parents today that they used to do for you?"),
        t("¿Qué opinas de las residencias para personas mayores?", "What do you think of care homes for older people?"),
        t("¿Qué te gustaría que hicieran por ti tus hijos o sobrinos de mayor?", "What would you like your children or nephews and nieces to do for you when you're old?"),
      ],
      starters: [t("En mi país normalmente…", "In my country usually…"), t("Ahora soy yo quien…", "Now I'm the one who…"), t("Me gustaría que…", "I would like…")],
    },
  ],
};
