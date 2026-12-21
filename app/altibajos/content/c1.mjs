// Altibajos · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir con matices: la resiliencia, la positividad tóxica, la medicalización de la tristeza, el voto obligatorio, el arraigo y el cinismo.", "Six topics to debate with nuance: resilience, toxic positivity, the medicalisation of sadness, compulsory voting, rootedness and cynicism."),
  categorias: [
    {
      icon: "🪨", title: t("La resiliencia", "Resilience"),
      questions: [
        t("¿Se ha convertido la resiliencia en una forma elegante de pedirle a la gente que aguante lo inaguantable?", "Has resilience become an elegant way of asking people to put up with the unbearable?"),
        t("¿Qué distingue a quien se recompone de una crisis de quien simplemente se endurece?", "What distinguishes someone who recovers from a crisis from someone who simply hardens?"),
        t("¿Qué papel juegan los vínculos frente al carácter individual a la hora de reponerse de un golpe?", "What role do relationships play, as opposed to individual character, in recovering from a blow?"),
        t("¿Hasta qué punto se puede entrenar la capacidad de sobreponerse a la adversidad?", "To what extent can the ability to overcome adversity be trained?"),
        t("¿Qué cicatriz emocional consideras hoy una fuente de fortaleza?", "Which emotional scar do you now consider a source of strength?"),
      ],
      starters: [t("A mi juicio, la resiliencia…", "In my view, resilience…"), t("Lo que los distingue es…", "What distinguishes them is…"), t("Los vínculos pesan más porque…", "Relationships matter more because…")],
    },
    {
      icon: "🌈", title: t("La positividad tóxica", "Toxic positivity"),
      questions: [
        t("¿Cuándo un «todo pasa por algo» deja de consolar y empieza a ofender?", "When does an «everything happens for a reason» stop consoling and start offending?"),
        t("¿Por qué incomoda tanto que alguien diga en voz alta que está mal?", "Why does it make people so uncomfortable when someone says out loud that they are not OK?"),
        t("¿Qué responsabilidad tiene la industria de la autoayuda en la presión por estar siempre bien?", "What responsibility does the self-help industry bear for the pressure to always be fine?"),
        t("¿Cómo acompañar a alguien que sufre sin intentar arreglarle el ánimo enseguida?", "How can you support someone who is suffering without trying to fix their mood right away?"),
        t("¿Qué emoción negativa te enseñaron a esconder desde pequeño?", "Which negative emotion were you taught to hide from an early age?"),
      ],
      starters: [t("Deja de consolar cuando…", "It stops consoling when…"), t("Incomoda porque…", "It makes people uncomfortable because…"), t("Acompañar implica…", "Supporting someone means…")],
    },
    {
      icon: "💊", title: t("La medicalización de la tristeza", "The medicalisation of sadness"),
      questions: [
        t("¿Dónde trazarías la línea entre una tristeza normal y un problema que requiere tratamiento?", "Where would you draw the line between normal sadness and a problem that requires treatment?"),
        t("¿Qué se gana y qué se pierde al ponerle un diagnóstico a cada malestar?", "What is gained and what is lost by putting a diagnosis on every discomfort?"),
        t("¿Por qué ir a terapia sigue siendo un tabú en ciertas familias y un orgullo en otras?", "Why is going to therapy still taboo in some families and a point of pride in others?"),
        t("¿Qué función cumple el duelo que una pastilla no debería borrar?", "What function does grief serve that a pill should not erase?"),
        t("¿Hasta qué punto la precariedad laboral explica el aumento de la ansiedad?", "To what extent does job insecurity explain the rise in anxiety?"),
      ],
      starters: [t("Trazaría la línea en…", "I would draw the line at…"), t("Se gana… pero se pierde…", "You gain… but you lose…"), t("El duelo sirve para…", "Grief serves to…")],
    },
    {
      icon: "🗳️", title: t("El voto obligatorio", "Compulsory voting"),
      questions: [
        t("¿Debería ser obligatorio votar o la abstención también es una forma legítima de expresarse?", "Should voting be compulsory, or is abstention also a legitimate form of expression?"),
        t("¿Qué legitimidad tiene un gobierno elegido con menos de la mitad del censo?", "What legitimacy does a government elected by less than half the electorate have?"),
        t("¿Qué haría falta para que los jóvenes sintieran que su voto cambia algo?", "What would it take for young people to feel their vote changes something?"),
        t("¿Cómo afecta al debate público que voten personas que no siguen la política?", "How does it affect public debate when people who do not follow politics vote?"),
        t("¿Qué otra forma de participación ciudadana te parece más eficaz que las urnas?", "Which other form of civic participation seems more effective to you than the ballot box?"),
      ],
      starters: [t("Considero que votar…", "I consider that voting…"), t("Su legitimidad depende de…", "Its legitimacy depends on…"), t("Haría falta…", "It would take…")],
    },
    {
      icon: "🌳", title: t("Arraigo o desarraigo", "Roots or rootlessness"),
      questions: [
        t("¿Qué se pierde cuando uno vive en tantos lugares que ninguno se siente propio?", "What is lost when you live in so many places that none feels like your own?"),
        t("¿Qué gana una persona que se aferra a un solo lugar toda la vida?", "What does a person gain by clinging to a single place all their life?"),
        t("¿Qué lugar te reclama todavía aunque lleves años lejos?", "Which place still calls to you even though you have been away for years?"),
        t("¿Cómo se construye una pertenencia en una ciudad donde nadie te conoce?", "How do you build a sense of belonging in a city where nobody knows you?"),
        t("¿Qué les ocurre a los pueblos cuando sus jóvenes se marchan y no vuelven?", "What happens to villages when their young people leave and do not return?"),
      ],
      starters: [t("Se pierde…", "What is lost is…"), t("El arraigo es más bien…", "Rootedness is rather…"), t("La pertenencia se construye…", "Belonging is built…")],
    },
    {
      icon: "🙄", title: t("El cinismo", "Cynicism"),
      questions: [
        t("¿Qué tiene el cinismo de defensa lúcida y qué tiene de rendición?", "What part of cynicism is a lucid defence and what part is surrender?"),
        t("¿Qué experiencia te volvió más desconfiado con las instituciones?", "Which experience made you more distrustful of institutions?"),
        t("¿Por qué el sarcasmo goza de tanto prestigio intelectual?", "Why does sarcasm enjoy so much intellectual prestige?"),
        t("¿Cómo se recupera la capacidad de entusiasmarse después de varias decepciones?", "How do you regain the ability to get excited after several disappointments?"),
        t("¿Qué diferencia hay entre el escepticismo sano y el cinismo que lo contamina todo?", "What is the difference between healthy scepticism and cynicism that poisons everything?"),
      ],
      starters: [t("El cinismo es…", "Cynicism is…"), t("Me volví desconfiado cuando…", "I became distrustful when…"), t("La diferencia está en…", "The difference lies in…")],
    },
  ],
};
