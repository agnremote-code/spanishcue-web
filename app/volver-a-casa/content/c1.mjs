// Volver a casa · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis destinos para matizar y discutir: el regreso imposible, el agotamiento, el rencor, la ternura, el enchufe y la vida en comunidad.", "Six destinations to nuance and discuss: the impossible return, exhaustion, resentment, tenderness, nepotism and community life."),
  categorias: [
    {
      icon: "🚪", title: t("Volver nunca es volver", "You can never really go back"),
      questions: [
        t("¿Por qué el lugar al que regresamos nunca coincide con el que guardábamos en la memoria?", "Why does the place we return to never match the one we kept in our memory?"),
        t("¿Qué parte de ti se queda congelada en la edad que tenías cuando te fuiste de casa?", "Which part of you stays frozen at the age you were when you left home?"),
        t("¿Cómo se negocia el papel de hijo cuando vuelves a la mesa familiar siendo ya adulto?", "How do you negotiate the role of son or daughter when you return to the family table as an adult?"),
        t("¿Qué tiene de valiente, o de derrota, regresar después de haber intentado una vida lejos?", "What is brave, or defeated, about coming back after trying a life far away?"),
        t("¿En qué medida el hogar es un lugar y en qué medida son unas personas concretas?", "To what extent is home a place, and to what extent is it particular people?"),
      ],
      starters: [t("La memoria embellece…", "Memory embellishes…"), t("Al volver a la mesa familiar…", "When I go back to the family table…"), t("El hogar son…", "Home is…")],
    },
    {
      icon: "🔋", title: t("El agotamiento", "Exhaustion"),
      questions: [
        t("¿Por qué estar siempre cansado se ha convertido casi en una medalla social?", "Why has always being tired become almost a social badge of honour?"),
        t("¿Qué señales te avisan de que ya no es cansancio sino algo más profundo?", "Which signs tell you it's no longer tiredness but something deeper?"),
        t("¿Qué responsabilidad tienen las empresas en el desgaste de sus empleados?", "What responsibility do companies have for wearing their employees out?"),
        t("¿Qué tipo de descanso repara de verdad, más allá de dormir?", "What kind of rest truly restores you, beyond sleeping?"),
        t("¿Cómo se explica que una generación con más comodidades se sienta tan exhausta?", "How do you explain that a generation with more comforts feels so exhausted?"),
      ],
      starters: [t("Estar cansado se valora porque…", "Being tired is valued because…"), t("Lo que de verdad me repara es…", "What really restores me is…"), t("Se explica por…", "It's explained by…")],
    },
    {
      icon: "🪨", title: t("El rencor", "Resentment"),
      questions: [
        t("¿Qué alimenta un rencor durante años aunque la ofensa haya sido pequeña?", "What feeds a grudge for years even when the offence was small?"),
        t("¿Qué diferencia hay entre no olvidar una ofensa y seguir guardando rencor?", "What's the difference between not forgetting an offence and still holding a grudge?"),
        t("¿Por qué los rencores familiares suelen durar más que los de amistad?", "Why do family grudges tend to last longer than those between friends?"),
        t("¿Qué precio pagas tú, y no el otro, cuando cargas con un resentimiento?", "What price do you, not the other person, pay when you carry resentment?"),
        t("¿Qué gesto del otro haría falta para que soltaras un rencor antiguo?", "What gesture from the other person would it take for you to let go of an old grudge?"),
      ],
      starters: [t("El rencor se alimenta de…", "Resentment feeds on…"), t("No olvidar es distinto porque…", "Not forgetting is different because…"), t("Haría falta que…", "It would take…")],
    },
    {
      icon: "🤲", title: t("La ternura", "Tenderness"),
      questions: [
        t("¿Por qué a muchos adultos les da pudor mostrar ternura en público?", "Why are many adults embarrassed to show tenderness in public?"),
        t("¿Qué gesto de ternura de un desconocido te desarmó en un mal momento?", "Which tender gesture from a stranger disarmed you at a bad moment?"),
        t("¿Cómo cambia la forma de expresar el cariño entre generaciones de una misma familia?", "How does the way of expressing affection change between generations of the same family?"),
        t("¿Qué lugar tiene la ternura en una sociedad que premia la dureza y la eficacia?", "What place does tenderness have in a society that rewards toughness and efficiency?"),
        t("¿Qué hombres de tu vida te enseñaron que la ternura no es debilidad?", "Which men in your life taught you that tenderness isn't weakness?"),
      ],
      starters: [t("Da pudor porque…", "It's embarrassing because…"), t("Un desconocido una vez…", "A stranger once…"), t("La ternura no es debilidad porque…", "Tenderness isn't weakness because…")],
    },
    {
      icon: "🔌", title: t("El enchufe", "Nepotism and connections"),
      questions: [
        t("¿Dónde termina una buena red de contactos y dónde empieza el enchufe?", "Where does a good network end and nepotism begin?"),
        t("¿Qué harías si pudieras colocar a un familiar en tu empresa sin que nadie lo supiera?", "What would you do if you could get a relative a job at your company without anyone knowing?"),
        t("¿Cómo afecta a la confianza de un país que los puestos se repartan entre conocidos?", "How does it affect a country's trust when jobs are handed out among acquaintances?"),
        t("¿Qué mérito propio le queda a quien entró por la puerta de atrás pero hace bien su trabajo?", "What merit of their own is left to someone who got in through the back door but does the job well?"),
        t("¿Por qué criticamos el enchufe ajeno y justificamos el nuestro?", "Why do we criticise other people's connections and justify our own?"),
      ],
      starters: [t("El enchufe empieza cuando…", "Nepotism begins when…"), t("Si pudiera colocar a alguien…", "If I could get someone in…"), t("Justificamos el nuestro porque…", "We justify our own because…")],
    },
    {
      icon: "🏘️", title: t("La vida en comunidad", "Community life"),
      questions: [
        t("¿Qué hemos perdido al dejar de conocer a los vecinos por su nombre?", "What have we lost by no longer knowing our neighbours by name?"),
        t("¿Qué redes de apoyo informales funcionan mejor que cualquier servicio público?", "Which informal support networks work better than any public service?"),
        t("¿Cuánta libertad individual estarías dispuesto a ceder por vivir en una comunidad muy unida?", "How much individual freedom would you be willing to give up to live in a close-knit community?"),
        t("¿Por qué las comunidades muy cerradas protegen y asfixian al mismo tiempo?", "Why do very closed communities protect and suffocate at the same time?"),
        t("¿Qué podría devolver el sentido de comunidad a las grandes ciudades?", "What could bring the sense of community back to big cities?"),
      ],
      starters: [t("Hemos perdido…", "We have lost…"), t("Cedería … por", "I would give up … for"), t("Lo que podría devolverlo es…", "What could bring it back is…")],
    },
  ],
};
