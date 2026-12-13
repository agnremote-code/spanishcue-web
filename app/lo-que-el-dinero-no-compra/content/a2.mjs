// Lo que el dinero no compra · A2: general life topics, personal open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar tu vida: tu primer sueldo, los idiomas, la salud, los olores, las redes sociales y los hermanos. Gira la ruleta y habla con detalles.", "Six topics to tell your life: your first salary, languages, health, smells, social media and siblings. Spin the wheel and talk in detail."),
  categorias: [
    {
      icon: "💵", title: t("El primer sueldo", "Your first salary"),
      questions: [
        t("¿Qué trabajo de verano o de estudiante tuviste y cuánto te pagaban?", "What summer or student job did you have, and how much were you paid?"),
        t("¿Qué aprendiste de tu primer trabajo además de ganar dinero?", "What did you learn from your first job besides earning money?"),
        t("¿Quién te enseñó a cuidar el dinero cuando eras joven?", "Who taught you to look after money when you were young?"),
        t("¿Qué compra cara te dio menos alegría de lo que esperabas?", "What expensive purchase gave you less joy than you expected?"),
        t("¿Qué cosa barata te hizo más feliz que un regalo caro?", "What cheap thing made you happier than an expensive present?"),
      ],
      starters: [t("Trabajaba de…", "I worked as…"), t("Lo más importante fue…", "The most important thing was…"), t("Me hizo más feliz…", "What made me happier was…")],
    },
    {
      icon: "🗣️", title: t("Los idiomas", "Languages"),
      questions: [
        t("¿Qué palabra de tu lengua no tiene traducción al español?", "Which word in your language has no translation into Spanish?"),
        t("¿Qué error de idioma te hizo pasar vergüenza en un viaje?", "What language mistake embarrassed you on a trip?"),
        t("¿Cuántas lenguas se hablan en tu familia?", "How many languages are spoken in your family?"),
        t("¿Qué idioma te gustaría hablar perfecto mañana mismo?", "Which language would you like to speak perfectly starting tomorrow?"),
        t("¿Qué acento extranjero te parece más bonito?", "Which foreign accent do you find the most beautiful?"),
      ],
      starters: [t("Me encanta la palabra…", "I love the word…"), t("Me equivoqué y dije…", "I made a mistake and said…"), t("Cuando hablo otro idioma…", "When I speak another language…")],
    },
    {
      icon: "🩺", title: t("La salud", "Health"),
      questions: [
        t("¿Qué haces cuando sientes que te vas a enfermar?", "What do you do when you feel you're going to get ill?"),
        t("¿Qué consejo de salud de tu familia te parece un mito?", "Which health advice from your family seems like a myth to you?"),
        t("¿Cómo te sientes cuando tienes que ir al médico?", "How do you feel when you have to go to the doctor?"),
        t("¿Qué cambio pequeño hiciste por tu salud este año?", "What small change did you make for your health this year?"),
        t("¿Qué parte de tu cuerpo cuidas poco y deberías cuidar más?", "Which part of your body do you neglect and should look after more?"),
      ],
      starters: [t("Cuando me siento mal…", "When I feel ill…"), t("En mi familia dicen que…", "In my family they say that…"), t("Este año empecé a…", "This year I started to…")],
    },
    {
      icon: "👃", title: t("Los olores", "Smells"),
      questions: [
        t("¿Qué olor de una estación del año esperas con ganas?", "Which smell of a season do you look forward to?"),
        t("¿Qué perfume te recuerda a una persona concreta?", "Which perfume reminds you of a particular person?"),
        t("¿A qué huele tu calle por la mañana temprano?", "What does your street smell like early in the morning?"),
        t("¿Qué olor fuerte del transporte público te molesta?", "What strong smell on public transport bothers you?"),
        t("¿A qué huele tu casa después de un día de lluvia?", "What does your home smell like after a rainy day?"),
      ],
      starters: [t("Ese olor me recuerda…", "That smell reminds me of…"), t("Huele a…", "It smells of…"), t("No soporto el olor de…", "I can't stand the smell of…")],
    },
    {
      icon: "📱", title: t("Las redes sociales", "Social media"),
      questions: [
        t("¿Qué tipo de fotos subes y cuáles nunca subirías?", "What kind of photos do you post, and which would you never post?"),
        t("¿Qué aplicación borrarías del móvil para vivir más tranquilo?", "Which app would you delete from your phone to live more calmly?"),
        t("¿Qué cuenta sigues porque te enseña algo útil?", "Which account do you follow because it teaches you something useful?"),
        t("¿Cómo te sientes cuando nadie reacciona a algo que publicaste?", "How do you feel when nobody reacts to something you posted?"),
        t("¿Qué amistad recuperaste gracias a internet?", "Which friendship did you get back thanks to the internet?"),
      ],
      starters: [t("Nunca subiría…", "I would never post…"), t("Borraría…", "I would delete…"), t("Gracias a internet…", "Thanks to the internet…")],
    },
    {
      icon: "🧒", title: t("Los hermanos", "Siblings"),
      questions: [
        t("¿Qué juego inventabas con tus hermanos o primos en casa?", "What game did you invent with your siblings or cousins at home?"),
        t("¿Por qué cosas discutías con tus hermanos en casa?", "What did you argue about with your siblings at home?"),
        t("¿Qué tiene de bueno ser hijo único o tener muchos hermanos?", "What's good about being an only child or having lots of siblings?"),
        t("¿Qué secreto compartías con un hermano o una prima?", "What secret did you share with a brother, sister or cousin?"),
        t("¿En qué se parece tu vida a la de tus hermanos ahora?", "How is your life similar to your siblings' lives now?"),
      ],
      starters: [t("Inventábamos…", "We used to invent…"), t("Discutíamos por…", "We argued about…"), t("Lo bueno de…", "The good thing about…")],
    },
  ],
};
