// Página en blanco · B1: opinions and experiences on varied life topics. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar: reinventarse, la mentira, el desorden, la cortesía, la espera y el tiempo libre.", "Six topics to give opinions and tell stories: reinventing yourself, lying, mess, good manners, waiting and free time."),
  categorias: [
    {
      icon: "🔄", title: t("La reinvención", "Reinventing yourself"),
      questions: [
        t("¿Conoces a alguien que cambió por completo de vida después de los cuarenta?", "Do you know someone who completely changed their life after forty?"),
        t("¿Qué parte de ti te gustaría reinventar este año?", "Which part of yourself would you like to reinvent this year?"),
        t("¿Qué hace falta para empezar de nuevo en otra ciudad?", "What does it take to start again in another city?"),
        t("¿Qué miedo te frena cuando piensas en cambiar de rumbo?", "What fear holds you back when you think about changing direction?"),
        t("¿Qué afición de tu juventud recuperarías para empezar de nuevo?", "Which hobby from your youth would you take up again to start afresh?"),
      ],
      starters: [t("Conozco a alguien que…", "I know someone who…"), t("Me gustaría reinventar…", "I would like to reinvent…"), t("Lo que me frena es…", "What holds me back is…")],
    },
    {
      icon: "🤥", title: t("La mentira", "Lying"),
      questions: [
        t("¿Qué mentira social se acepta en tu país sin problema?", "Which social lie is perfectly accepted in your country?"),
        t("¿Qué mentira te contaron tus padres para protegerte?", "What lie did your parents tell you to protect you?"),
        t("¿Se puede tener una amistad sincera sin ninguna mentira?", "Can you have a sincere friendship without a single lie?"),
        t("¿Cómo se recupera la confianza después de una mentira grave?", "How is trust rebuilt after a serious lie?"),
        t("¿Qué mentiras se dicen en las entrevistas de trabajo?", "What lies are told in job interviews?"),
      ],
      starters: [t("Una mentira piadosa que digo es…", "A white lie I tell is…"), t("Mentir está justificado cuando…", "Lying is justified when…"), t("La confianza vuelve cuando…", "Trust comes back when…")],
    },
    {
      icon: "🧹", title: t("El desorden", "Mess"),
      questions: [
        t("¿Qué rincón de tu casa está siempre desordenado?", "Which corner of your home is always messy?"),
        t("¿Qué relación hay entre el orden de tu casa y tu estado de ánimo?", "What is the link between how tidy your home is and your mood?"),
        t("¿Cómo te afecta el desorden cuando necesitas concentrarte?", "How does mess affect you when you need to concentrate?"),
        t("¿Qué discusiones por el orden tuviste con alguien con quien viviste?", "What arguments about tidiness did you have with someone you lived with?"),
        t("¿Qué cajón de tu casa da miedo abrir?", "Which drawer in your home is scary to open?"),
      ],
      starters: [t("El rincón desordenado de mi casa es…", "The messy corner of my home is…"), t("Un escritorio dice…", "A desk says…"), t("Guardo… por si acaso.", "I keep… just in case.")],
    },
    {
      icon: "🎩", title: t("La cortesía", "Good manners"),
      questions: [
        t("¿Qué gesto de cortesía se está perdiendo, en tu opinión?", "Which courteous gesture is being lost, in your opinion?"),
        t("¿Qué norma de educación de tu país sorprende a los extranjeros?", "Which rule of manners in your country surprises foreigners?"),
        t("¿Cómo reaccionas cuando alguien no da las gracias?", "How do you react when someone does not say thank you?"),
        t("¿Qué te enseñaron tus padres sobre los buenos modales en la mesa?", "What did your parents teach you about table manners?"),
        t("¿Qué frase educada te parece falsa o exagerada?", "Which polite phrase seems fake or exaggerated to you?"),
      ],
      starters: [t("Se está perdiendo…", "What is being lost is…"), t("En mi país es de buena educación…", "In my country it is polite to…"), t("Mis padres me enseñaron…", "My parents taught me…")],
    },
    {
      icon: "⏳", title: t("La espera", "Waiting"),
      questions: [
        t("¿Qué haces mientras esperas en una sala de espera?", "What do you do while you wait in a waiting room?"),
        t("¿Qué es lo que más tiempo esperaste en tu vida?", "What have you waited for the longest in your life?"),
        t("¿Cómo ha cambiado nuestra paciencia con la tecnología?", "How has technology changed our patience?"),
        t("¿Qué cosas de la vida valen la pena esperar?", "What things in life are worth waiting for?"),
        t("¿Cómo te sientes cuando alguien llega muy tarde a una cita contigo?", "How do you feel when someone is very late to meet you?"),
      ],
      starters: [t("Mientras espero, yo…", "While I wait, I…"), t("Lo que más esperé fue…", "What I waited for the longest was…"), t("Vale la pena esperar…", "It is worth waiting for…")],
    },
    {
      icon: "🏖️", title: t("El tiempo libre", "Free time"),
      questions: [
        t("¿Qué haces en tu tiempo libre que nadie imaginaría?", "What do you do in your free time that nobody would imagine?"),
        t("¿Qué harías con una tarde libre a la semana regalada?", "What would you do with a free afternoon a week as a gift?"),
        t("¿Qué actividad dejaste por falta de tiempo?", "What activity did you give up for lack of time?"),
        t("¿Por qué llenamos el tiempo libre con más obligaciones?", "Why do we fill our free time with more obligations?"),
        t("¿Cómo pasaban su tiempo libre tus abuelos?", "How did your grandparents spend their free time?"),
      ],
      starters: [t("En mi tiempo libre…", "In my free time…"), t("Dejé de… por falta de tiempo.", "I stopped… for lack of time."), t("Mis abuelos…", "My grandparents…")],
    },
  ],
};
