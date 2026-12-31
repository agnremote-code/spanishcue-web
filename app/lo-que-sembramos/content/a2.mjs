// Lo que sembramos · A2: personal experiences on varied life topics. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar tu experiencia: aprender algo nuevo, los primeros trabajos, los mercados, las postales, los ruidos de casa y ahorrar.", "Six topics to share your experience: learning something new, first jobs, markets, postcards, the sounds of home and saving money."),
  categorias: [
    {
      icon: "🌱", title: t("Aprender algo nuevo", "Learning something new"),
      questions: [
        t("¿Qué aprendiste gracias a un error tuyo?", "What did you learn thanks to a mistake of yours?"),
        t("¿Qué te gustaría que alguien te enseñara con mucha paciencia?", "What would you like someone to teach you with lots of patience?"),
        t("¿Cómo aprendes mejor: con un profesor, con vídeos o solo?", "How do you learn best: with a teacher, with videos or on your own?"),
        t("¿Qué habilidad de tus padres te gustaría tener?", "Which of your parents' skills would you like to have?"),
        t("¿Qué cosa nueva quieres empezar a aprender este mes?", "What new thing do you want to start learning this month?"),
      ],
      starters: [t("Gracias a un error, ahora sé…", "Thanks to a mistake, now I know…"), t("Aprendo mejor cuando…", "I learn best when…"), t("Me gustaría saber…", "I'd like to know how to…")],
    },
    {
      icon: "💼", title: t("Los primeros trabajos", "First jobs"),
      questions: [
        t("¿Cuántos años tenías cuando ganaste tu primer dinero?", "How old were you when you earned your first money?"),
        t("¿Qué fue lo más duro de tu primer empleo?", "What was the hardest part of your first job?"),
        t("¿Qué compañera o compañero te ayudó en tus primeras semanas de trabajo?", "Which colleague helped you in your first weeks at work?"),
        t("¿Qué trabajo de verano recuerdas con cariño?", "Which summer job do you remember fondly?"),
        t("¿Qué trabajo hiciste solo por necesidad?", "What job did you do only out of necessity?"),
      ],
      starters: [t("Mi primer trabajo fue…", "My first job was…"), t("Lo más duro fue…", "The hardest part was…"), t("Todavía recuerdo a…", "I still remember…")],
    },
    {
      icon: "🍅", title: t("Los mercados", "Markets"),
      questions: [
        t("¿Vas a algún mercado de tu barrio?", "Do you go to a market in your neighbourhood?"),
        t("¿Qué compras siempre al mismo vendedor?", "What do you always buy from the same seller?"),
        t("¿Qué vendedor del mercado te guarda lo mejor?", "Which market seller keeps the best things for you?"),
        t("¿Qué fruta rara probaste por primera vez en un mercado?", "Which unusual fruit did you try for the first time at a market?"),
        t("¿Qué olor de mercado recuerdas de tu infancia?", "What market smell do you remember from your childhood?"),
      ],
      starters: [t("En mi barrio hay un mercado…", "In my neighbourhood there's a market…"), t("Siempre le compro a…", "I always buy from…"), t("Me sorprendió un mercado en…", "A market that surprised me was in…")],
    },
    {
      icon: "💌", title: t("Las postales", "Postcards"),
      questions: [
        t("¿Cuándo fue la última vez que mandaste una postal?", "When was the last time you sent a postcard?"),
        t("¿Guardas cartas o postales de alguien especial?", "Do you keep letters or postcards from someone special?"),
        t("¿Qué carta te costó mucho escribir?", "Which letter was very hard for you to write?"),
        t("¿Qué ciudad pondrías en una postal de tu país?", "Which city would you put on a postcard from your country?"),
        t("¿Qué te gustaría encontrar hoy en tu buzón?", "What would you like to find in your letterbox today?"),
      ],
      starters: [t("La última postal la mandé…", "I sent my last postcard…"), t("Guardo una carta de…", "I keep a letter from…"), t("Le escribiría a…", "I would write to…")],
    },
    {
      icon: "🔔", title: t("Los ruidos de casa", "The sounds of home"),
      questions: [
        t("¿Qué sonido de la cocina te abre el apetito?", "Which kitchen sound makes you hungry?"),
        t("¿A qué sonido molesto te acostumbraste con los años?", "Which annoying sound did you get used to over the years?"),
        t("¿Cómo te despiertas: con alarma, con luz o con ruido?", "How do you wake up: with an alarm, with light or with noise?"),
        t("¿Cómo es el silencio de tu casa a medianoche?", "What is the silence in your home like at midnight?"),
        t("¿Qué electrodoméstico de tu casa hace un ruido muy raro?", "Which appliance in your home makes a very strange noise?"),
      ],
      starters: [t("En la cocina me encanta el sonido de…", "In the kitchen I love the sound of…"), t("Ya no oigo…", "I no longer hear…"), t("A medianoche mi casa…", "At midnight my home…")],
    },
    {
      icon: "🐷", title: t("Ahorrar", "Saving money"),
      questions: [
        t("¿Tenías una hucha cuando eras pequeño?", "Did you have a piggy bank when you were little?"),
        t("¿Qué objeto caro te compraste después de ahorrar meses?", "What expensive thing did you buy after saving for months?"),
        t("¿En qué gastas dinero sin pensarlo dos veces?", "What do you spend money on without thinking twice?"),
        t("¿Qué truco usas para ahorrar un poco cada mes?", "What trick do you use to save a little each month?"),
        t("¿Quién te enseñó a manejar el dinero?", "Who taught you to handle money?"),
      ],
      starters: [t("De pequeño ahorraba para…", "As a child I saved for…"), t("Gasto sin pensar en…", "I spend without thinking on…"), t("Para ahorrar, yo…", "To save money, I…")],
    },
  ],
};
