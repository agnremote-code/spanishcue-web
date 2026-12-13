// Lo que el dinero no compra · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir: trabajar por dinero o por vocación, la fama, la soledad, la competencia, el turismo y la educación. Argumentas, matizas y cuentas experiencias.", "Six topics to debate: working for money or for vocation, fame, loneliness, competition, tourism and education. You argue, add nuance and share experiences."),
  categorias: [
    {
      icon: "💼", title: t("Vocación o sueldo", "Vocation or salary"),
      questions: [
        t("¿Cuánto sueldo estarías dispuesto a perder para hacer un trabajo que te apasione?", "How much salary would you be willing to lose to do a job you're passionate about?"),
        t("¿Qué trabajo mal pagado te parece más valioso para la sociedad que muchos bien pagados?", "Which badly paid job seems more valuable to society to you than many well-paid ones?"),
        t("¿Cuándo dejó de ser suficiente para ti un trabajo que solo te daba dinero?", "When did a job that only gave you money stop being enough for you?"),
        t("¿Por qué tanta gente sigue en empleos que odia aunque podría cambiar?", "Why do so many people stay in jobs they hate even though they could change?"),
        t("¿Qué consejo le darías a alguien que duda entre seguridad económica y vocación?", "What advice would you give someone torn between financial security and vocation?"),
      ],
      starters: [t("Estaría dispuesto a…", "I would be willing to…"), t("Me parece más valioso…", "What seems more valuable to me is…"), t("Le diría que…", "I would tell them that…")],
    },
    {
      icon: "🌟", title: t("La fama", "Fame"),
      questions: [
        t("¿Qué precio personal pagan los famosos que el público no suele ver?", "What personal price do famous people pay that the public doesn't usually see?"),
        t("¿Por qué tantos jóvenes sueñan hoy con ser conocidos más que con un oficio?", "Why do so many young people today dream of being known more than of having a trade?"),
        t("¿Qué persona famosa admiras por cómo maneja la presión de los medios?", "Which famous person do you admire for how they handle media pressure?"),
        t("¿Cómo cambiaría tu vida diaria si mañana te reconocieran por la calle?", "How would your daily life change if people recognised you in the street tomorrow?"),
        t("¿Qué diferencia ves entre ser famoso y ser respetado?", "What difference do you see between being famous and being respected?"),
      ],
      starters: [t("El precio que pagan…", "The price they pay…"), t("Admiro a…", "I admire…"), t("Ser respetado significa…", "Being respected means…")],
    },
    {
      icon: "🪑", title: t("La soledad", "Loneliness"),
      questions: [
        t("¿Qué tiene de bueno pasar un domingo entero sin hablar con nadie?", "What's good about spending a whole Sunday without talking to anyone?"),
        t("¿En qué momento de tu vida te sentiste más solo rodeado de gente?", "At what moment of your life did you feel loneliest surrounded by people?"),
        t("¿Por qué crees que la soledad crece en ciudades llenas de personas?", "Why do you think loneliness is growing in cities full of people?"),
        t("¿Qué te enseñó un periodo largo de estar contigo mismo?", "What did a long period of being on your own teach you?"),
        t("¿Cómo se puede acompañar a alguien mayor que vive solo sin invadir su espacio?", "How can you keep an older person who lives alone company without invading their space?"),
      ],
      starters: [t("Lo bueno de un domingo así…", "The good thing about a Sunday like that…"), t("Estaba rodeado de gente y…", "I was surrounded by people and…"), t("Ese tiempo me enseñó…", "That time taught me…")],
    },
    {
      icon: "🏅", title: t("La competencia", "Competition"),
      questions: [
        t("¿En qué ámbitos de tu vida eres más competitivo de lo que admitirías?", "In which areas of your life are you more competitive than you'd admit?"),
        t("¿Cuándo la competencia te sacó lo mejor y cuándo lo peor?", "When did competition bring out the best in you, and when the worst?"),
        t("¿Qué opinas de las escuelas que eliminan las notas para reducir la rivalidad?", "What do you think of schools that drop grades to reduce rivalry?"),
        t("¿Cómo te sientes cuando a un amigo le va mejor que a ti en algo que deseas?", "How do you feel when a friend does better than you at something you want?"),
        t("¿Qué derrota deportiva o profesional te hizo crecer más que una victoria?", "Which sporting or professional defeat made you grow more than a victory?"),
      ],
      starters: [t("Soy competitivo con…", "I'm competitive about…"), t("Me sacó lo peor cuando…", "It brought out the worst in me when…"), t("Esa derrota me…", "That defeat…")],
    },
    {
      icon: "🗺️", title: t("El turismo", "Tourism"),
      questions: [
        t("¿Qué ciudad crees que se ha estropeado por culpa del turismo masivo?", "Which city do you think has been spoilt by mass tourism?"),
        t("¿Qué diferencia hay entre viajar y hacer turismo, según tu experiencia?", "What is the difference between travelling and sightseeing, in your experience?"),
        t("¿Cómo te sientes cuando los turistas invaden los lugares de tu barrio?", "How do you feel when tourists take over places in your neighbourhood?"),
        t("¿Qué viaje sin lujos te dejó un recuerdo más fuerte que uno caro?", "Which no-frills trip left you a stronger memory than an expensive one?"),
        t("¿Qué deberían hacer los gobiernos para que el turismo no expulse a los vecinos?", "What should governments do so that tourism doesn't push out local residents?"),
      ],
      starters: [t("Se ha estropeado…", "… has been spoilt."), t("Viajar es…", "Travelling is…"), t("Ese viaje me dejó…", "That trip left me…")],
    },
    {
      icon: "🎓", title: t("La educación", "Education"),
      questions: [
        t("¿Qué profesor cambió tu manera de ver el mundo y cómo lo hizo?", "Which teacher changed the way you see the world, and how did they do it?"),
        t("¿Qué cosa importante de la vida nunca te enseñaron en la escuela?", "What important thing about life were you never taught at school?"),
        t("¿Hasta qué punto la universidad garantiza hoy un futuro mejor?", "To what extent does university guarantee a better future today?"),
        t("¿Qué aprendiste fuera de las aulas que valoras más que tu título?", "What did you learn outside the classroom that you value more than your degree?"),
        t("¿Cómo debería cambiar la escuela para preparar a los jóvenes de ahora?", "How should school change to prepare today's young people?"),
      ],
      starters: [t("Ese profesor…", "That teacher…"), t("Nunca me enseñaron…", "I was never taught…"), t("La escuela debería…", "School should…")],
    },
  ],
};
