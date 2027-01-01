// Página en blanco · A2: everyday experiences and memories in the past. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar experiencias: la rutina, el tráfico, las contraseñas, los cumplidos, las despedidas y las primeras veces.", "Six topics to share experiences: routine, traffic, passwords, compliments, goodbyes and first times."),
  categorias: [
    {
      icon: "🌀", title: t("La rutina", "Routine"),
      questions: [
        t("¿Qué parte de tu rutina diaria disfrutas de verdad?", "Which part of your daily routine do you really enjoy?"),
        t("¿Qué cambiaste en tu rutina durante el último año?", "What did you change in your routine during the last year?"),
        t("¿Qué rutina de domingo tiene tu familia desde hace años?", "What Sunday routine has your family had for years?"),
        t("¿Cómo te sientes los días en que se rompe tu rutina?", "How do you feel on the days when your routine breaks?"),
        t("¿Qué pequeño gesto te ayuda a empezar bien el día?", "What small habit helps you start the day well?"),
      ],
      starters: [t("De mi rutina disfruto…", "From my routine I enjoy…"), t("El año pasado cambié…", "Last year I changed…"), t("Cuando iba al colegio…", "When I went to school…")],
    },
    {
      icon: "🚦", title: t("El tráfico", "Traffic"),
      questions: [
        t("¿Cuánto tiempo pasas en el tráfico cada semana?", "How much time do you spend in traffic every week?"),
        t("¿Qué escuchas en el coche o en el autobús cuando hay mucho tráfico?", "What do you listen to in the car or on the bus when there is a lot of traffic?"),
        t("¿Qué calle de tu ciudad evitas siempre por el tráfico?", "Which street in your city do you always avoid because of traffic?"),
        t("¿Cómo cambió el tráfico de tu ciudad en los últimos diez años?", "How has the traffic in your city changed in the last ten years?"),
        t("¿Qué harías para tener menos coches en tu calle?", "What would you do to have fewer cars on your street?"),
      ],
      starters: [t("Cada semana paso…", "Every week I spend…"), t("En un atasco, yo…", "In a traffic jam, I…"), t("El peor atasco fue…", "The worst traffic jam was…")],
    },
    {
      icon: "🔐", title: t("Las contraseñas", "Passwords"),
      questions: [
        t("¿Cuántas contraseñas recuerdas de memoria?", "How many passwords do you remember by heart?"),
        t("¿Dónde guardas tus contraseñas importantes?", "Where do you keep your important passwords?"),
        t("¿Compartes alguna contraseña con tu pareja o tu familia?", "Do you share any password with your partner or family?"),
        t("¿Qué pasó la última vez que olvidaste una contraseña?", "What happened the last time you forgot a password?"),
        t("¿Te robaron alguna vez una cuenta en internet?", "Has anyone ever stolen one of your online accounts?"),
      ],
      starters: [t("Recuerdo de memoria…", "I remember by heart…"), t("Comparto la contraseña de…", "I share the password for…"), t("La última vez que la olvidé…", "The last time I forgot it…")],
    },
    {
      icon: "💐", title: t("Los cumplidos", "Compliments"),
      questions: [
        t("¿Qué cumplido te alegró la semana?", "What compliment made your week?"),
        t("¿Cómo reaccionas cuando alguien te dice algo bonito?", "How do you react when someone says something nice to you?"),
        t("¿Qué cumplido recibiste de un desconocido?", "What compliment did you get from a stranger?"),
        t("¿A quién le dijiste algo bonito últimamente?", "Who have you said something nice to lately?"),
        t("¿Qué cumplido te hacían mucho de niño?", "What compliment did people often give you as a child?"),
      ],
      starters: [t("Me alegró cuando me dijeron…", "It made me happy when they told me…"), t("Cuando me dicen algo bonito, yo…", "When someone says something nice to me, I…"), t("De niño me decían…", "As a child they told me…")],
    },
    {
      icon: "👋", title: t("Las despedidas", "Goodbyes"),
      questions: [
        t("¿Qué despedida recuerdas con mucha emoción?", "Which goodbye do you remember with a lot of emotion?"),
        t("¿Lloras cuando despides a alguien en una estación?", "Do you cry when you see someone off at a station?"),
        t("¿Cómo se despiden los amigos en tu país?", "How do friends say goodbye in your country?"),
        t("¿Te costó despedirte de alguna casa donde viviste?", "Was it hard to say goodbye to a home you lived in?"),
        t("¿A quién no pudiste decirle adiós como querías?", "Who could you not say goodbye to the way you wanted?"),
      ],
      starters: [t("Recuerdo la despedida de…", "I remember saying goodbye to…"), t("En mi país nos despedimos…", "In my country we say goodbye…"), t("Me costó despedirme de…", "It was hard to say goodbye to…")],
    },
    {
      icon: "🥇", title: t("Las primeras veces", "First times"),
      questions: [
        t("¿Qué experiencia nueva viviste en los últimos doce meses?", "What new experience did you have in the last twelve months?"),
        t("¿Qué sentiste el primer día que te pagaron un sueldo?", "How did you feel the first day you were paid a salary?"),
        t("¿Qué cosa no hiciste nunca y quieres probar pronto?", "What have you never done and want to try soon?"),
        t("¿Qué pasó la primera vez que cocinaste para invitados?", "What happened the first time you cooked for guests?"),
        t("¿Qué primera vez salió peor de lo que esperabas?", "Which first time went worse than you expected?"),
      ],
      starters: [t("El año pasado, por primera vez…", "Last year, for the first time…"), t("La primera vez estaba…", "The first time I was…"), t("Este año quiero probar…", "This year I want to try…")],
    },
  ],
};
