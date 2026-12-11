// Speed dating de personajes · B1: six people with strong opinions about how
// to live. Their questions ask for your experiences, your opinion and your
// hypotheses. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Cuarta noche de citas rápidas. Hoy te sientas frente a seis personas con opiniones fuertes sobre cómo vivir. Te preguntan qué piensas, qué harías y por qué.", "Fourth speed-dating night. Today you sit opposite six people with strong opinions about how to live. They ask what you think, what you would do and why."),
  categorias: [
    {
      icon: "🌍", title: t("Gabriela, la activista que no subió a un avión en cinco años", "Gabriela, the activist who hasn't been on a plane in five years"),
      questions: [
        t("¿Qué hábito ecológico empezaste con ganas y abandonaste a las dos semanas?", "What eco-friendly habit did you start enthusiastically and drop after two weeks?"),
        t("¿Qué renuncia personal harías por el clima y cuál te parecería demasiado?", "What personal sacrifice would you make for the climate, and which would seem too much?"),
        t("¿Cómo notaste el calor extremo de los últimos veranos en tu ciudad?", "How did you notice the extreme heat of recent summers in your city?"),
        t("¿Qué le dirías a una persona joven que siente angustia por el futuro del planeta?", "What would you say to a young person who feels anxious about the future of the planet?"),
        t("¿Qué viaje en tren o en autobús te pareció mejor que volar?", "Which train or bus journey seemed better to you than flying?"),
      ],
      starters: [t("Lo intenté, pero…", "I tried, but…"), t("Yo estaría dispuesto o dispuesta a…", "I would be willing to…"), t("Lo que más noté fue…", "What I noticed most was…")],
    },
    {
      icon: "🏝️", title: t("Andrés, el programador que trabaja desde una hamaca", "Andrés, the programmer who works from a hammock"),
      questions: [
        t("¿Desde qué lugar del mundo trabajarías un mes si tu empresa te dejara?", "From which place in the world would you work for a month if your company let you?"),
        t("¿Qué ganaste y qué perdiste cuando empezaste a trabajar o estudiar desde casa?", "What did you gain and what did you lose when you started working or studying from home?"),
        t("¿Qué compañero o compañera de trabajo echarías de menos si no fueras más a la oficina?", "Which co-worker would you miss if you no longer went to the office?"),
        t("¿Cómo separas la hora de trabajar de la hora de descansar cuando todo pasa en la misma mesa?", "How do you separate work time from rest time when everything happens at the same table?"),
        t("¿Qué opinas de la semana laboral de cuatro días que prueban algunos países?", "What do you think of the four-day working week that some countries are trying?"),
      ],
      starters: [t("Si pudiera, trabajaría desde…", "If I could, I would work from…"), t("Lo bueno fue… y lo malo…", "The good part was… and the bad part…"), t("Para mí, lo más difícil es…", "For me, the hardest thing is…")],
    },
    {
      icon: "👶", title: t("Elena, la madre de trillizos que duerme cuatro horas", "Elena, the mother of triplets who sleeps four hours"),
      questions: [
        t("¿Qué te enseñaron tus padres sin decirlo nunca en voz alta?", "What did your parents teach you without ever saying it out loud?"),
        t("¿Qué regla de tu infancia te parecía injusta y hoy entiendes?", "What rule from your childhood seemed unfair to you that you understand today?"),
        t("¿Cuántos hijos tendrías en un mundo ideal, o por qué preferirías no tener ninguno?", "How many children would you have in an ideal world, or why would you prefer to have none?"),
        t("¿Qué sacrificio de una persona mayor de tu familia valoras más ahora?", "Which sacrifice of an older person in your family do you value more now?"),
        t("¿Qué haces cuando estás tan cansado o cansada que ya no piensas con claridad?", "What do you do when you're so tired you can no longer think clearly?"),
      ],
      starters: [t("Sin decírmelo, me enseñaron…", "Without telling me, they taught me…"), t("Antes no lo entendía, pero ahora…", "I didn't understand it before, but now…"), t("En un mundo ideal…", "In an ideal world…")],
    },
    {
      icon: "🎮", title: t("Iker, el jugador profesional de videojuegos", "Iker, the professional video gamer"),
      questions: [
        t("¿A qué juego de mesa, de patio o de pantalla jugabas hasta olvidarte de comer?", "What board, playground or screen game did you play until you forgot to eat?"),
        t("¿Qué te parece que los videojuegos sean un deporte con estadios llenos?", "What do you think of video games being a sport with packed stadiums?"),
        t("¿En qué competición, partido o concurso diste todo y perdiste igual?", "In which competition, match or contest did you give everything and lose anyway?"),
        t("¿Cuántas horas de pantalla al día te parecen sanas para un adolescente?", "How many hours of screen time a day seem healthy to you for a teenager?"),
        t("¿Qué habilidad tuya nadie te enseñó y aprendiste practicando mil veces?", "What skill of yours did nobody teach you that you learned by practising a thousand times?"),
      ],
      starters: [t("De pequeño o pequeña jugaba a…", "As a child I played…"), t("Me parece bien que… aunque…", "I think it's fine that… although…"), t("Me salió después de muchos intentos…", "I managed it after many attempts…")],
    },
    {
      icon: "🕵️", title: t("Paula, la detective privada que lee caras", "Paula, the private detective who reads faces"),
      questions: [
        t("¿Qué gesto o detalle te dice que alguien está mintiendo?", "What gesture or detail tells you that someone is lying?"),
        t("¿De qué verdad incómoda de alguien cercano te enteraste por casualidad?", "What uncomfortable truth about someone close did you find out by chance?"),
        t("¿Qué información tuya preferirías que nunca apareciera en internet?", "What information about you would you prefer never to appear online?"),
        t("¿Cómo reaccionarías si descubrieras que tu pareja o tu amigo lee tus mensajes?", "How would you react if you found out your partner or friend reads your messages?"),
        t("¿Qué misterio de tu familia o de tu barrio nadie resolvió todavía?", "What mystery in your family or neighbourhood has nobody solved yet?"),
      ],
      starters: [t("Me doy cuenta cuando…", "I realise when…"), t("Me enteré por casualidad de que…", "I found out by chance that…"), t("Si me pasara, yo…", "If it happened to me, I…")],
    },
    {
      icon: "🥂", title: t("La conversación de la salida", "The conversation on the way out"),
      questions: [
        t("¿Con cuál de las cinco personas discutirías más y con cuál te reirías más?", "Which of the five people would you argue with most, and which would you laugh with most?"),
        t("¿Qué opinión tuya cambió completamente en los últimos años?", "Which of your opinions changed completely in recent years?"),
        t("¿Qué cosa que la gente critica de tu generación te parece injusta?", "What do people criticise about your generation that seems unfair to you?"),
        t("¿Qué conversación pendiente tienes con alguien y cuándo piensas tenerla?", "What pending conversation do you have with someone, and when do you plan to have it?"),
        t("¿Qué tendría que pasar para que esta noche fuera inolvidable?", "What would have to happen for tonight to be unforgettable?"),
      ],
      starters: [t("Discutiría con… porque…", "I would argue with… because…"), t("Antes pensaba que…, ahora creo que…", "I used to think that…, now I believe that…"), t("Me molesta que digan que…", "It bothers me when people say that…")],
    },
  ],
};
