// Lo que nadie te enseña · A2: general life topics, open questions about experience. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar experiencias: equivocarse, pedir ayuda, los consejos de los mayores, las primeras veces, arreglar cosas y perderse. Tira el dado y habla.", "Six topics to share experiences: making mistakes, asking for help, advice from older people, first times, fixing things and getting lost. Roll the dice and talk."),
  categorias: [
    {
      icon: "🙈", title: t("Equivocarse", "Making mistakes"),
      questions: [
        t("¿Qué error pequeño te enseñó algo importante sobre la vida adulta?", "Which small mistake taught you something important about adult life?"),
        t("¿Cómo reaccionas cuando alguien te corrige delante de otras personas?", "How do you react when someone corrects you in front of other people?"),
        t("¿Qué error de tu primer piso o primera casa recuerdas con humor?", "Which mistake from your first flat or first home do you remember with humour?"),
        t("¿Qué error de cálculo con el dinero del mes te dejó sin nada?", "Which miscalculation with the month's money left you with nothing?"),
        t("¿Qué error de un amigo perdonaste sin problema?", "Which mistake of a friend's did you forgive without a problem?"),
      ],
      starters: [t("Una vez me equivoqué con…", "Once I got it wrong with…"), t("Cuando me corrigen…", "When people correct me…"), t("Ahora sé que…", "Now I know that…")],
    },
    {
      icon: "🤝", title: t("Pedir ayuda", "Asking for help"),
      questions: [
        t("¿Por qué pedir ayuda parece una debilidad para algunas personas?", "Why does asking for help look like a weakness to some people?"),
        t("¿Con qué amigo cuentas para una emergencia a las tres de la mañana?", "Which friend can you count on for an emergency at three in the morning?"),
        t("¿Qué ayuda pediste en el trabajo y te dio vergüenza?", "Which help did you ask for at work that embarrassed you?"),
        t("¿Cuándo fue la última vez que pediste un favor grande?", "When was the last time you asked for a big favour?"),
        t("¿Qué tipo de ayuda das con mucho gusto a los demás?", "What kind of help do you happily give to others?"),
      ],
      starters: [t("Me cuesta pedir…", "I find it hard to ask for…"), t("Me contesta siempre…", "The one who always answers is…"), t("En el trabajo me costó pedir…", "At work it was hard for me to ask for…")],
    },
    {
      icon: "👵", title: t("Los consejos de los mayores", "Advice from older people"),
      questions: [
        t("¿Qué consejo de una persona mayor tardaste años en entender?", "Which piece of advice from an older person took you years to understand?"),
        t("¿Qué consejo antiguo te parece hoy un poco ridículo?", "Which old piece of advice seems a bit ridiculous to you today?"),
        t("¿Qué persona mayor de tu vida sabe escuchar muy bien?", "Which older person in your life is really good at listening?"),
        t("¿Qué le preguntarías a tu bisabuela sobre su juventud?", "What would you ask your great-grandmother about her youth?"),
        t("¿Qué consejo les darás tú a los jóvenes dentro de muchos años?", "What advice will you give young people many years from now?"),
      ],
      starters: [t("Mi abuelo decía…", "My grandfather used to say…"), t("Ahora entiendo que…", "Now I understand that…"), t("Les diré que…", "I'll tell them that…")],
    },
    {
      icon: "🥇", title: t("Las primeras veces", "First times"),
      questions: [
        t("¿Cómo fue la primera vez que pagaste una factura con tu dinero?", "What was it like the first time you paid a bill with your own money?"),
        t("¿Qué primera vez te dio mucha vergüenza y hoy te da risa?", "Which first time made you very embarrassed and makes you laugh today?"),
        t("¿Cómo fue tu primera noche durmiendo en una casa que no era de tu familia?", "What was your first night sleeping in a home that wasn't your family's like?"),
        t("¿Qué cosa nueva quieres hacer por primera vez este año?", "Which new thing do you want to do for the first time this year?"),
        t("¿Qué primera vez de tu vida repetirías mañana?", "Which first time in your life would you repeat tomorrow?"),
      ],
      starters: [t("La primera vez que…", "The first time I…"), t("Me dio vergüenza…", "I was embarrassed…"), t("Este año quiero…", "This year I want to…")],
    },
    {
      icon: "🔧", title: t("Arreglar cosas", "Fixing things"),
      questions: [
        t("¿Qué aparato roto de tu casa sigues usando igual?", "Which broken appliance at home do you still use anyway?"),
        t("¿Prefieres arreglar algo viejo o comprar uno nuevo?", "Do you prefer to fix something old or buy a new one?"),
        t("¿Quién arregla todo en tu familia o en tu grupo de amigos?", "Who fixes everything in your family or group of friends?"),
        t("¿Qué arreglo en casa salió peor de lo que esperabas?", "Which home repair turned out worse than you expected?"),
        t("¿Qué te gustaría saber arreglar sin llamar a nadie?", "What would you like to know how to fix without calling anyone?"),
      ],
      starters: [t("Sigo usando…", "I still use…"), t("Prefiero…", "I prefer…"), t("Me gustaría saber arreglar…", "I'd like to know how to fix…")],
    },
    {
      icon: "🧭", title: t("Perderse", "Getting lost"),
      questions: [
        t("¿Dónde te perdiste de verdad y cómo encontraste el camino?", "Where did you really get lost and how did you find your way?"),
        t("¿Qué descubriste una vez gracias a perderte en una ciudad?", "What did you once discover thanks to getting lost in a city?"),
        t("¿Cómo te sientes cuando no tienes batería ni mapa?", "How do you feel when you have no battery and no map?"),
        t("¿Qué persona de tu vida tiene muy mal sentido de la orientación?", "Which person in your life has a very bad sense of direction?"),
        t("¿Qué te dice la gente cuando le preguntas una dirección en tu ciudad?", "What do people say when you ask them for directions in your city?"),
      ],
      starters: [t("Acabé perdido en…", "I ended up lost in…"), t("Gracias a eso encontré…", "Thanks to that I found…"), t("Sin mapa me siento…", "Without a map I feel…")],
    },
  ],
};
