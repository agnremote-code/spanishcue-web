// Speed dating de personajes · C1: six people with unusual moral choices behind
// them. Their questions ask you to weigh values, defend positions and look at
// your own contradictions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Sexta noche de citas rápidas, la más intensa. Frente a ti se sientan seis personas que tomaron decisiones que casi nadie tomaría. Sus preguntas te obligan a mirar tus propias contradicciones.", "Sixth speed-dating night, the most intense. Opposite you sit six people who made decisions almost nobody would make. Their questions force you to look at your own contradictions."),
  categorias: [
    {
      icon: "📚", title: t("Beatriz, la filósofa que da clases en una cárcel", "Beatriz, the philosopher who teaches in a prison"),
      questions: [
        t("¿Qué idea que defendías con vehemencia a los veinte años hoy te parece ingenua, y qué te hizo cambiar?", "Which idea you defended passionately at twenty seems naive to you today, and what made you change?"),
        t("¿Crees que una persona que cometió un delito grave merece una segunda oportunidad plena? ¿Dónde está tu límite?", "Do you think a person who committed a serious crime deserves a full second chance? Where is your limit?"),
        t("¿Qué libro, película o conversación te descolocó tanto que tuviste que replantearte cómo vivías?", "What book, film or conversation unsettled you so much that you had to rethink how you lived?"),
        t("¿En qué situación cotidiana actúas en contra de tus propios principios y cómo lo justificas?", "In what everyday situation do you act against your own principles, and how do you justify it?"),
        t("¿Qué pregunta filosófica te ronda la cabeza cuando no puedes dormir?", "What philosophical question goes round your head when you can't sleep?"),
      ],
      starters: [t("Durante años sostuve que…", "For years I maintained that…"), t("Me inclino a pensar que… siempre que…", "I'm inclined to think that… as long as…"), t("Reconozco que caigo en la contradicción de…", "I admit I fall into the contradiction of…")],
    },
    {
      icon: "💸", title: t("Lorenzo, el millonario que lo regaló todo", "Lorenzo, the millionaire who gave it all away"),
      questions: [
        t("¿Qué cantidad de dinero te parecería suficiente para vivir tranquilo o tranquila el resto de tu vida, y por qué esa cifra?", "What amount of money would seem enough for you to live without worries for the rest of your life, and why that figure?"),
        t("¿Te parece moralmente aceptable que existan fortunas mayores que el presupuesto de países enteros?", "Does it seem morally acceptable to you that there are fortunes larger than the budgets of entire countries?"),
        t("¿Qué compra reciente hiciste más por la mirada de los demás que por necesidad?", "What recent purchase did you make more because of how others see you than out of need?"),
        t("¿A qué causa donarías una herencia inesperada y qué te frenaría a hacerlo?", "To what cause would you donate an unexpected inheritance, and what would stop you from doing it?"),
        t("¿Qué te enseñó tu familia sobre el dinero que hoy cuestionas abiertamente?", "What did your family teach you about money that you openly question today?"),
      ],
      starters: [t("Con… me bastaría, porque…", "… would be enough for me, because…"), t("Me cuesta aceptar que…", "I find it hard to accept that…"), t("Si soy honesto u honesta,…", "If I'm honest,…")],
    },
    {
      icon: "⚖️", title: t("Mara, la abogada que defiende a quien nadie quiere defender", "Mara, the lawyer who defends people nobody wants to defend"),
      questions: [
        t("¿Qué injusticia de tu entorno presenciaste en silencio y todavía te pesa?", "What injustice around you did you witness in silence that still weighs on you?"),
        t("¿Hasta qué punto debería un gobierno vigilar internet para proteger a los menores sin invadir la intimidad de todos?", "To what extent should a government monitor the internet to protect minors without invading everyone's privacy?"),
        t("¿Qué derecho que hoy damos por hecho crees que tus nietos considerarán insuficiente?", "Which right we take for granted today do you think your grandchildren will consider insufficient?"),
        t("¿Cómo reaccionas cuando alguien a quien admiras dice algo que te parece inaceptable?", "How do you react when someone you admire says something you find unacceptable?"),
        t("¿Qué causa colectiva te movilizaría hasta el punto de cambiar tu rutina durante meses?", "Which collective cause would mobilise you to the point of changing your routine for months?"),
      ],
      starters: [t("Todavía me pesa que…", "It still weighs on me that…"), t("Habría que encontrar un equilibrio entre…", "We would have to find a balance between…"), t("Me sentiría obligado u obligada a…", "I would feel obliged to…")],
    },
    {
      icon: "🎙️", title: t("Óscar, el actor de doblaje al que una IA le copió la voz", "Óscar, the voice actor whose voice was copied by an AI"),
      questions: [
        t("¿Qué parte de tu identidad sentirías robada si una máquina la imitara a la perfección?", "What part of your identity would you feel had been stolen if a machine imitated it perfectly?"),
        t("¿Qué opinas de que los artistas tengan que competir con obras generadas en segundos?", "What do you think of artists having to compete with works generated in seconds?"),
        t("¿Qué trabajo creativo tuyo, por pequeño que sea, defenderías como insustituible?", "Which creative work of yours, however small, would you defend as irreplaceable?"),
        t("¿Cómo cambiaría tu forma de comunicarte si cada llamada pudiera ser una voz falsificada?", "How would the way you communicate change if every call could be a faked voice?"),
        t("¿Qué pregunta le harías a alguien que dedica su vida a ponerle voz a personajes de otros?", "What question would you ask someone who devotes their life to voicing other people's characters?"),
      ],
      starters: [t("Me sentiría despojado o despojada de…", "I would feel stripped of…"), t("No me opongo a… pero sí a…", "I'm not against… but I am against…"), t("Lo que no puede copiar una máquina es…", "What a machine can't copy is…")],
    },
    {
      icon: "🕊️", title: t("Teresa, la monja que dejó el convento a los cincuenta", "Teresa, the nun who left the convent at fifty"),
      questions: [
        t("¿Qué certeza de tu vida se derrumbó de golpe y qué construiste sobre sus ruinas?", "Which certainty in your life suddenly collapsed, and what did you build on its ruins?"),
        t("¿Qué papel juegan hoy la fe, la espiritualidad o el silencio en tu día a día?", "What role do faith, spirituality or silence play in your daily life today?"),
        t("¿Qué decisión tomaste a contracorriente de lo que esperaban tu familia o tu comunidad?", "What decision did you make against what your family or community expected?"),
        t("¿Qué tiene de valiente empezar de cero a una edad en la que la mayoría se asienta?", "What is brave about starting from scratch at an age when most people settle down?"),
        t("¿Qué ritual personal te sostiene en las épocas en que todo se tambalea?", "What personal ritual holds you up in the times when everything is shaky?"),
      ],
      starters: [t("Durante mucho tiempo di por sentado que…", "For a long time I took for granted that…"), t("Fui en contra de lo que esperaban porque…", "I went against what they expected because…"), t("Lo que me sostiene es…", "What holds me up is…")],
    },
    {
      icon: "🌒", title: t("Lo que queda cuando se apagan las luces", "What's left when the lights go out"),
      questions: [
        t("¿Cuál de estas cinco vidas te provoca más envidia secreta y cuál más rechazo, y qué revela eso de ti?", "Which of these five lives makes you most secretly envious, and which do you reject most, and what does that reveal about you?"),
        t("¿Qué contradicción tuya te gustaría que una pareja aceptara sin intentar corregirla?", "Which of your contradictions would you like a partner to accept without trying to correct it?"),
        t("¿Qué noticia de este año te hizo sentir que el mundo cambia más rápido de lo que puedes asimilar?", "Which news this year made you feel that the world is changing faster than you can take in?"),
        t("¿En qué aspecto de tu vida eres más conservador o conservadora de lo que admites en público?", "In what area of your life are you more conservative than you admit in public?"),
        t("¿Qué te gustaría que alguien dijera de ti después de pasar solo cuatro minutos a tu lado?", "What would you like someone to say about you after spending just four minutes with you?"),
      ],
      starters: [t("Me provoca envidia… porque…", "I'm envious of… because…"), t("Me cuesta admitirlo, pero…", "It's hard to admit, but…"), t("Me gustaría que dijeran que…", "I would like them to say that…")],
    },
  ],
};
