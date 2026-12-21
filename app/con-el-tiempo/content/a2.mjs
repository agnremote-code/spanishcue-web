// Con el tiempo · A2: general life topics, open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar y comparar: las colecciones, hacer planes, el primer amor, los oficios que desaparecen, la infancia de hoy y la edad que sientes.", "Six topics to tell and compare: collections, making plans, first love, disappearing jobs, childhood today and the age you feel."),
  categorias: [
    {
      icon: "🧸", title: t("Las colecciones", "Collections"),
      questions: [
        t("¿Qué coleccionabas de niño y dónde está esa colección ahora?", "What did you collect as a child and where is that collection now?"),
        t("¿Qué objetos guardas en un cajón aunque no sirven para nada?", "Which objects do you keep in a drawer even though they are useless?"),
        t("¿Qué persona de tu familia colecciona algo raro?", "Which person in your family collects something strange?"),
        t("¿Qué empezarías a coleccionar si tuvieras más espacio en casa?", "What would you start collecting if you had more space at home?"),
        t("¿Por qué crees que a la gente le gusta coleccionar cosas?", "Why do you think people like collecting things?"),
      ],
      starters: [t("De niño coleccionaba…", "As a child I collected…"), t("Guardo… porque…", "I keep… because…"), t("Mi tío colecciona…", "My uncle collects…")],
    },
    {
      icon: "🗓️", title: t("Hacer planes", "Making plans"),
      questions: [
        t("¿Qué día de la semana dedicas a pensar en los planes del mes?", "Which day of the week do you spend thinking about the month's plans?"),
        t("¿Qué plan cancelado terminó siendo una suerte?", "Which cancelled plan turned out to be a stroke of luck?"),
        t("¿Qué plan para el año que viene ya tienes en la cabeza?", "Which plan for next year do you already have in mind?"),
        t("¿Qué amigo tuyo siempre cambia los planes a última hora?", "Which friend of yours always changes plans at the last minute?"),
        t("¿Qué te gusta más: preparar un viaje o hacerlo?", "What do you like more: preparing a trip or making it?"),
      ],
      starters: [t("Organizo mi semana con…", "I organise my week with…"), t("El año que viene quiero…", "Next year I want…"), t("Me gusta más…", "I like… more.")],
    },
    {
      icon: "💌", title: t("El primer amor", "First love"),
      questions: [
        t("¿Dónde conociste a la primera persona que te gustó de verdad?", "Where did you meet the first person you really liked?"),
        t("¿Qué hacías para llamar la atención de alguien que te gustaba?", "What did you do to get the attention of someone you liked?"),
        t("¿Qué regalo hiciste o recibiste en tu primera relación?", "Which gift did you give or receive in your first relationship?"),
        t("¿Cómo cambia el primer amor cuando hay redes sociales?", "How does first love change when there are social networks?"),
        t("¿Qué consejo le darías a un adolescente enamorado?", "What advice would you give a teenager in love?"),
      ],
      starters: [t("Tenía… años.", "I was … years old."), t("Me recuerda a…", "It reminds me of…"), t("Le diría que…", "I would tell them that…")],
    },
    {
      icon: "🧰", title: t("Oficios que desaparecen", "Disappearing jobs"),
      questions: [
        t("¿Qué tienda de oficio, como un afilador o un lechero, recuerdas de tu infancia?", "Which trade, like a knife grinder or a milkman, do you remember from your childhood?"),
        t("¿Qué trabajo de hoy crees que no va a existir en veinte años?", "Which job today do you think will not exist in twenty years?"),
        t("¿Qué arregla todavía un zapatero, un relojero o un sastre cerca de tu casa?", "What does a shoemaker, watchmaker or tailor near you still repair?"),
        t("¿Qué trabajo hecho a mano pagarías caro sin dudarlo?", "Which handmade work would you pay a lot for without hesitation?"),
        t("¿Qué herramienta de un oficio antiguo hay todavía en casa de tu familia?", "Which tool from an old trade is still in your family's home?"),
      ],
      starters: [t("Antes había un…", "There used to be a…"), t("Creo que… va a desaparecer.", "I think … will disappear."), t("Me gustaría aprender…", "I would like to learn…")],
    },
    {
      icon: "🛝", title: t("La infancia de hoy", "Childhood today"),
      questions: [
        t("¿Qué libertad tenías a los diez años que los niños de hoy ya no tienen?", "What freedom did you have at ten that children today no longer have?"),
        t("¿A qué edad crees que un niño puede ir solo al colegio?", "At what age do you think a child can go to school alone?"),
        t("¿Qué juego de tu infancia ya no ves en la calle?", "Which game from your childhood do you no longer see in the street?"),
        t("¿Qué cosa buena tienen los niños de ahora que tú no tenías?", "What good thing do children have now that you did not have?"),
        t("¿Cuántas horas de pantalla te parecen normales para un niño?", "How many hours of screen time seem normal for a child?"),
      ],
      starters: [t("Yo de niño…, ahora los niños…", "As a child I…, now children…"), t("Creo que a los… años.", "I think at … years old."), t("Me parece normal…", "… seems normal to me.")],
    },
    {
      icon: "🎂", title: t("La edad que sientes", "The age you feel"),
      questions: [
        t("¿Qué edad tiene tu forma de vestir, según tus amigos?", "How old is your way of dressing, according to your friends?"),
        t("¿Qué cumpleaños te hizo sentir mayor de repente?", "Which birthday suddenly made you feel older?"),
        t("¿Qué cosa haces que la gente dice que no es para tu edad?", "What do you do that people say is not for your age?"),
        t("¿Qué edad te gustaría tener durante un solo día y para qué?", "What age would you like to be for just one day, and what for?"),
        t("¿Qué quieres hacer antes de tu próximo cumpleaños?", "What do you want to do before your next birthday?"),
      ],
      starters: [t("Por dentro tengo…", "Inside I am…"), t("La mejor edad es…", "The best age is…"), t("Antes de mi cumpleaños quiero…", "Before my birthday I want…")],
    },
  ],
};
