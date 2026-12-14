// Si pudiera volver atrás · A1: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Tira el dado y habla de muchos temas: fotos y recuerdos, tareas de casa, mensajes, talentos, el colegio y tus planes de verano. Respondes y das un ejemplo.", "Roll the die and talk about many topics: photos and memories, housework, messages, talents, school and your summer plans. You answer and give an example."),
  categorias: [
    {
      icon: "📸", title: t("Fotos y recuerdos", "Photos and memories"),
      questions: [
        t("¿Qué canción te lleva a un verano de tu juventud?", "Which song takes you back to a summer of your youth?"),
        t("¿Qué momento de tu vida quieres ver otra vez en vídeo?", "Which moment of your life do you want to watch again on video?"),
        t("¿Guardas cartas, entradas o billetes de viajes? ¿Cuáles?", "Do you keep letters, tickets or travel tickets? Which ones?"),
        t("¿Qué año de tu vida fue muy bueno para ti?", "Which year of your life was very good for you?"),
        t("¿Qué recuerdo tienes de tu primera casa?", "What memory do you have of your first home?"),
      ],
      starters: [t("En esa foto estoy con…", "In that photo I am with…"), t("Guardo…", "I keep…"), t("Un año muy bueno fue…", "A very good year was…")],
    },
    {
      icon: "🧹", title: t("Tareas de casa", "Housework"),
      questions: [
        t("¿Qué tarea de casa haces mejor que nadie?", "Which housework do you do better than anyone?"),
        t("¿Qué tarea de casa siempre dejas para mañana?", "Which housework do you always leave for tomorrow?"),
        t("¿Quién te enseñó a planchar o a coser?", "Who taught you to iron or to sew?"),
        t("¿Quién hace la compra en tu casa?", "Who does the shopping at home?"),
        t("¿Qué tarea de casa te relaja?", "Which housework relaxes you?"),
      ],
      starters: [t("Siempre dejo para mañana…", "I always leave … for tomorrow"), t("Me relaja…", "… relaxes me"), t("En mi casa, yo…", "At home, I…")],
    },
    {
      icon: "💬", title: t("Mensajes y llamadas", "Messages and calls"),
      questions: [
        t("¿A quién mandas una foto de tu comida?", "Who do you send a photo of your food to?"),
        t("¿Prefieres un audio largo o un mensaje escrito?", "Do you prefer a long voice note or a written message?"),
        t("¿Qué emoji usas todo el tiempo?", "Which emoji do you use all the time?"),
        t("¿Cuántos grupos de chat tienes en el teléfono?", "How many chat groups do you have on your phone?"),
        t("¿A quién mandas un audio cuando estás aburrido?", "Who do you send a voice note to when you are bored?"),
      ],
      starters: [t("Primero escribo a…", "First I write to…"), t("Uso mucho el emoji…", "I use the … emoji a lot"), t("Con una buena noticia llamo a…", "With good news I call…")],
    },
    {
      icon: "🎨", title: t("Talentos", "Talents"),
      questions: [
        t("¿Qué habilidad aprendiste mirando vídeos?", "Which skill did you learn by watching videos?"),
        t("¿Qué talento tenías de niño y ya no practicas?", "Which talent did you have as a child that you no longer practise?"),
        t("¿Qué baile quieres aprender algún día?", "Which dance do you want to learn one day?"),
        t("¿Qué cosa haces mejor que tus amigos?", "What do you do better than your friends?"),
        t("¿Qué cosa práctica de casa aprendiste de tus padres?", "Which practical household thing did you learn from your parents?"),
      ],
      starters: [t("Sé hacer…", "I can do…"), t("Me gustaría saber…", "I would like to know how to…"), t("Mi hermano/a sabe…", "My brother/sister can…")],
    },
    {
      icon: "🎒", title: t("El colegio", "School"),
      questions: [
        t("¿Qué asignatura del colegio te sirve hoy?", "Which school subject is useful for you today?"),
        t("¿Qué hacías en el recreo?", "What did you do at break time?"),
        t("¿Qué castigo del colegio recuerdas todavía?", "Which school punishment do you still remember?"),
        t("¿Qué llevabas en la mochila todos los días?", "What did you carry in your backpack every day?"),
        t("¿Qué compañero de clase te hacía reír?", "Which classmate made you laugh?"),
      ],
      starters: [t("En el recreo yo…", "At break time I…"), t("Mi asignatura favorita era…", "My favourite subject was…"), t("Me hacía reír…", "… made me laugh")],
    },
    {
      icon: "🏖️", title: t("Planes de verano", "Summer plans"),
      questions: [
        t("¿Qué plan de verano repites todos los años?", "Which summer plan do you repeat every year?"),
        t("¿Qué lugar fresco buscas cuando hace mucho calor?", "Which cool place do you look for when it is very hot?"),
        t("¿Qué lectura de verano recuerdas?", "Which summer read do you remember?"),
        t("¿Con quién te gustaría hacer un viaje en coche?", "Who would you like to go on a road trip with?"),
        t("¿Qué noche de verano no olvidas?", "Which summer night do you not forget?"),
      ],
      starters: [t("Todos los veranos…", "Every summer…"), t("Este verano quiero…", "This summer I want…"), t("Me gustaría viajar con…", "I would like to travel with…")],
    },
  ],
};
