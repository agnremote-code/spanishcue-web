// Un día sin pantallas · B1: opinions on screens in our lives: addiction,
// children and phones, couples, the right to disconnect, fake news. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Todos decimos que usamos demasiado el móvil, pero casi nadie lo deja. Hoy hablas de lo que te gustaría cambiar, de lo que piensas sobre los niños y las pantallas y de cómo sería tu día ideal desconectado.", "We all say we use our phones too much, but hardly anyone gives them up. Today you talk about what you'd like to change, what you think about children and screens, and what your ideal disconnected day would be like."),
  categorias: [
    {
      icon: "🧲", title: t("¿Adicción o costumbre?", "Addiction or habit?"),
      questions: [
        t("¿Qué señal te dice que estás usando el móvil más de la cuenta?", "What sign tells you that you're using your phone more than you should?"),
        t("¿Qué aplicación te roba más tiempo y por qué crees que es tan difícil dejarla?", "Which app steals the most time from you, and why do you think it's so hard to give up?"),
        t("¿Qué sientes cuando sales de casa y te das cuenta de que olvidaste el teléfono?", "What do you feel when you leave home and realise you've forgotten your phone?"),
        t("¿Qué truco probaste para usar menos las pantallas y funcionó?", "What trick did you try to use screens less, and did it work?"),
        t("¿Cómo cambiaría tu semana si redujeras a la mitad tus horas de pantalla?", "How would your week change if you cut your screen hours in half?"),
      ],
      starters: [t("Me doy cuenta cuando…", "I realise when…"), t("Es difícil dejarla porque…", "It's hard to give up because…"), t("Lo que me funcionó fue…", "What worked for me was…")],
    },
    {
      icon: "🧒", title: t("Niños y móviles", "Children and phones"),
      questions: [
        t("¿A qué edad le darías un móvil a un niño y con qué reglas?", "At what age would you give a child a phone, and with what rules?"),
        t("¿Qué opinas de los colegios que prohíben los móviles durante toda la jornada?", "What do you think of schools that ban phones for the whole school day?"),
        t("¿Qué diferencia ves entre tu infancia y la de los niños de hoy por culpa de las pantallas?", "What difference do you see between your childhood and today's children's because of screens?"),
        t("¿Qué harías si un niño de tu familia pasara horas mirando videos cortos?", "What would you do if a child in your family spent hours watching short videos?"),
        t("¿Qué cosa buena pueden aprender los niños gracias a las pantallas?", "What good things can children learn thanks to screens?"),
      ],
      starters: [t("Se lo daría a los… con la regla de…", "I would give it to them at… with the rule that…"), t("Me parece bien porque…", "I think it's good because…"), t("La diferencia es que…", "The difference is that…")],
    },
    {
      icon: "💑", title: t("Pantallas y pareja", "Screens and relationships"),
      questions: [
        t("¿Qué te molesta más: que alguien mire el móvil mientras le hablas o que conteste mensajes en una cena?", "What bothers you more: someone looking at their phone while you talk to them or answering messages at dinner?"),
        t("¿Qué regla sobre el teléfono propondrías para una cita o una cena con amigos?", "What phone rule would you suggest for a date or a dinner with friends?"),
        t("¿Cómo afectan las series y el móvil en la cama a la vida en pareja?", "How do series and phones in bed affect life as a couple?"),
        t("¿Qué opinas de las parejas que se conocieron por internet y no por casualidad?", "What do you think of couples who met online rather than by chance?"),
        t("¿Qué plan sin pantallas propondrías para un fin de semana en pareja o con amigos?", "What screen-free plan would you suggest for a weekend as a couple or with friends?"),
      ],
      starters: [t("Me molesta más…", "What bothers me more is…"), t("Propondría que…", "I would suggest that…"), t("Un plan perfecto sería…", "A perfect plan would be…")],
    },
    {
      icon: "📧", title: t("El derecho a desconectar", "The right to disconnect"),
      questions: [
        t("¿Qué haces cuando te escriben del trabajo fuera de tu horario?", "What do you do when you get work messages outside your working hours?"),
        t("¿Qué opinas de las leyes que prohíben a las empresas mandar correos por la noche?", "What do you think of laws that forbid companies from sending emails at night?"),
        t("¿Cómo separas tu tiempo libre del trabajo cuando todo está en el mismo teléfono?", "How do you separate your free time from work when everything is on the same phone?"),
        t("¿Qué te pasó por contestar, o por no contestar, un mensaje de trabajo en vacaciones?", "What happened to you for answering, or not answering, a work message on holiday?"),
        t("¿Qué cambiarías en tu trabajo o tus estudios para depender menos de las pantallas?", "What would you change at your work or in your studies to depend less on screens?"),
      ],
      starters: [t("Normalmente…", "Usually…"), t("Me parece necesario porque…", "I think it's necessary because…"), t("Para separarlo todo,…", "To keep everything separate,…")],
    },
    {
      icon: "📰", title: t("Noticias y bulos", "News and hoaxes"),
      questions: [
        t("¿Dónde te informas de lo que pasa en el mundo y cuánto tiempo le dedicas?", "Where do you get your news about the world, and how much time do you spend on it?"),
        t("¿Qué bulo te tragaste por completo y quién te sacó del error?", "What hoax did you fall for completely, and who set you straight?"),
        t("¿Qué haces cuando alguien de tu familia comparte un bulo en el grupo?", "What do you do when someone in your family shares a hoax in the group?"),
        t("¿Qué sentirías si pasaras una semana entera sin leer noticias?", "What would you feel if you spent a whole week without reading the news?"),
        t("¿Qué tipo de noticias te ponen de mal humor y por qué sigues leyéndolas?", "What kind of news puts you in a bad mood, and why do you keep reading it?"),
      ],
      starters: [t("Me informo en…", "I get my news from…"), t("Me lo creí hasta que…", "I believed it until…"), t("Sin noticias me sentiría…", "Without news I would feel…")],
    },
    {
      icon: "☀️", title: t("Tu día ideal sin pantallas", "Your ideal day without screens"),
      questions: [
        t("¿Cómo sería tu día ideal de veinticuatro horas totalmente desconectado?", "What would your ideal twenty-four hours completely offline be like?"),
        t("¿Qué persona te gustaría que te acompañara en ese día y qué harían juntos?", "Who would you like to spend that day with, and what would you do together?"),
        t("¿Qué hobby recuperarías si tuvieras todas las horas que pasas mirando pantallas?", "Which hobby would you take up again if you had all the hours you spend looking at screens?"),
        t("¿Qué lugar de tu ciudad o del campo sería perfecto para desconectar?", "Which place in your city or in the countryside would be perfect for disconnecting?"),
        t("¿Qué miedo tendrías antes de empezar y qué esperarías sentir al final?", "What would you be afraid of before starting, and what would you hope to feel at the end?"),
      ],
      starters: [t("Empezaría el día…", "I would start the day…"), t("Iría con… y…", "I would go with… and…"), t("Al final me gustaría sentir…", "At the end I would like to feel…")],
    },
  ],
};
