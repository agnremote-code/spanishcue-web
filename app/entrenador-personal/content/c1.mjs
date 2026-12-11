// Entrenador personal · C1: the body as a social issue. Social pressure,
// supplements and wellness culture, cities that make you move, sedentary work,
// competing or enjoying, and the ethics of the personal trainer. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("El cuerpo en forma se ha convertido en símbolo de éxito, de disciplina y hasta de clase social. Hoy matizas, argumentas y te pones en la piel de un entrenador con principios.", "A fit body has become a symbol of success, discipline and even social class. Today you add nuance, argue and put yourself in the shoes of a trainer with principles."),
  categorias: [
    {
      icon: "🪞", title: t("El cuerpo como tarjeta de presentación", "The body as a calling card"),
      questions: [
        t("¿Hasta qué punto se ha convertido un cuerpo en forma en un símbolo de estatus social?", "To what extent has a fit body become a symbol of social status?"),
        t("¿Qué prejuicios existen todavía en el trabajo hacia las personas que no encajan en el ideal físico?", "What prejudices still exist at work towards people who don't fit the physical ideal?"),
        t("¿En qué se diferencia la presión estética que sufren los hombres de la que sufren las mujeres?", "How does the aesthetic pressure men face differ from the pressure women face?"),
        t("¿Qué papel juega el discurso de la disciplina en la forma en que juzgamos el cuerpo de los demás?", "What role does the discourse of discipline play in the way we judge other people's bodies?"),
        t("¿Qué movimiento a favor de la diversidad corporal te parece más convincente y por qué?", "Which body diversity movement seems most convincing to you, and why?"),
      ],
      starters: [t("Habría que matizar que…", "It should be noted that…"), t("Lo que se esconde detrás es…", "What lies behind it is…"), t("A mi modo de ver…", "The way I see it…")],
    },
    {
      icon: "💊", title: t("Suplementos y culto al bienestar", "Supplements and the wellness cult"),
      questions: [
        t("¿Por qué crees que tantas personas sanas gastan una fortuna en suplementos sin consultar a nadie?", "Why do you think so many healthy people spend a fortune on supplements without consulting anyone?"),
        t("¿Dónde pondrías la frontera entre cuidarse y medicalizar la vida cotidiana?", "Where would you draw the line between looking after yourself and medicalising everyday life?"),
        t("¿Qué tendencia de bienestar de los últimos años te parece más cercana a una secta que a la salud?", "Which wellness trend of recent years seems closer to a cult than to health?"),
        t("¿Qué responsabilidad tienen los gimnasios que venden productos milagro en su propia recepción?", "What responsibility do gyms that sell miracle products at their own reception have?"),
        t("¿Cómo distinguirías un consejo de salud con base científica de uno que solo suena convincente?", "How would you tell science-based health advice from advice that only sounds convincing?"),
      ],
      starters: [t("La frontera está en…", "The line lies in…"), t("Me chirría que…", "It grates on me that…"), t("Para fiarme, necesitaría…", "To trust it, I would need…")],
    },
    {
      icon: "🚲", title: t("Ciudades que invitan a moverse", "Cities that invite you to move"),
      questions: [
        t("¿Qué decisiones urbanísticas harían que la gente de tu ciudad caminara mucho más sin darse cuenta?", "What urban planning decisions would make people in your city walk much more without noticing?"),
        t("¿Por qué hacer deporte al aire libre resulta mucho más fácil en unos barrios que en otros?", "Why is exercising outdoors much easier in some neighbourhoods than in others?"),
        t("¿Qué te parecen los gimnasios al aire libre de los parques públicos? ¿Los usa alguien?", "What do you think of outdoor gyms in public parks? Does anyone use them?"),
        t("¿Qué perdería y qué ganaría tu ciudad si se cerrara el centro a los coches?", "What would your city lose and gain if the centre were closed to cars?"),
        t("¿Qué ciudad que conozcas te pareció especialmente pensada para moverse a pie o en bici?", "Which city you know seemed especially designed for getting around on foot or by bike?"),
      ],
      starters: [t("Bastaría con…", "All it would take is…"), t("Es una cuestión de desigualdad, porque…", "It's a matter of inequality, because…"), t("Lo que más me llamó la atención fue…", "What struck me most was…")],
    },
    {
      icon: "💻", title: t("Vidas sentadas", "Sitting lives"),
      questions: [
        t("¿Qué medidas deberían tomar las empresas contra el sedentarismo de quien trabaja ocho horas frente a una pantalla?", "What measures should companies take against the sedentary life of those who work eight hours in front of a screen?"),
        t("¿Te parecen eficaces los escritorios para trabajar de pie o son otra moda pasajera?", "Do standing desks seem effective to you, or are they another passing fad?"),
        t("¿Qué efecto ha tenido el teletrabajo en el movimiento diario de la gente que conoces?", "What effect has remote work had on the daily movement of the people you know?"),
        t("¿Deberían las pausas activas en el trabajo ser obligatorias por ley?", "Should active breaks at work be required by law?"),
        t("¿Qué perdemos como sociedad cuando casi todo, del trabajo al ocio, se hace desde una silla?", "What do we lose as a society when almost everything, from work to leisure, is done from a chair?"),
      ],
      starters: [t("Las empresas deberían…", "Companies should…"), t("Dudo mucho que…", "I very much doubt that…"), t("Desde que trabajo en casa…", "Since I've been working from home…")],
    },
    {
      icon: "🏆", title: t("Competir o disfrutar", "Competing or enjoying"),
      questions: [
        t("¿Qué se gana y qué se pierde cuando un pasatiempo deportivo se convierte en competición?", "What is gained and what is lost when a sporting hobby becomes a competition?"),
        t("¿Por qué crees que correr maratones se ha vuelto casi un rito de paso entre los treintañeros?", "Why do you think running marathons has become almost a rite of passage for people in their thirties?"),
        t("¿Qué opinas de los padres que presionan a sus hijos para que sean deportistas de élite?", "What do you think of parents who pressure their children to become elite athletes?"),
        t("¿Recuerdas algún momento en que el afán por mejorar marcas te quitó las ganas de hacer deporte?", "Do you remember a time when the drive to beat your records took away your desire to do sport?"),
        t("¿Qué valor tiene practicar un deporte en el que sabes que nunca vas a ser bueno?", "What is the value of playing a sport you know you'll never be good at?"),
      ],
      starters: [t("Se pierde la parte de…", "What is lost is the part about…"), t("Es casi una cuestión de identidad…", "It's almost a question of identity…"), t("Aunque nunca sea bueno…", "Even if I'm never good at it…")],
    },
    {
      icon: "📣", title: t("Ayudar sin invadir", "Helping without intruding"),
      questions: [
        t("¿Qué harías si sospecharas que alguien cercano tiene un problema serio con la comida o el alcohol?", "What would you do if you suspected someone close to you had a serious problem with food or alcohol?"),
        t("¿Qué te parece venderle un plan de doce meses a alguien que probablemente lo abandonará en febrero?", "What do you think of selling a twelve-month plan to someone who will probably drop it in February?"),
        t("¿Cómo le dirías a alguien que sus expectativas no son realistas sin herirlo?", "How would you tell someone their expectations aren't realistic without hurting them?"),
        t("¿Hasta dónde debería meterse un entrenador, un médico o un jefe en la vida privada de alguien?", "How far should a trainer, a doctor or a boss get involved in someone's private life?"),
        t("¿En qué momento ayudar a alguien se convierte en controlarlo?", "At what point does helping someone turn into controlling them?"),
      ],
      starters: [t("Lo primero sería…", "The first thing would be…"), t("Por mucho que me convenga…", "However much it suits me…"), t("Le hablaría con franqueza…", "I would speak to them frankly…")],
    },
  ],
};
