// Preguntas que dan ganas de hablar · C2: the original bank of the class, organized by level. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Sociedad, viajes, debates, identidad y memoria: preguntas abiertas para pensar en voz alta y sostener ideas complejas.", "Society, travel, debates, identity and memory: open questions to think aloud and hold complex ideas."),
  categorias: [
    {
      icon: "🌍", title: t("Sociedad y valores", "Society and values"),
      questions: [
        t("¿Qué comportamiento aceptamos como “normal” únicamente porque demasiada gente lo hace como para cuestionarlo seriamente?", "What behaviour do we accept as \"normal\" only because too many people do it to question it seriously?"),
        t("¿Cuándo una sociedad debe proteger una tradición y cuándo debería aceptar que conservarla tiene un costo demasiado alto?", "When should a society protect a tradition, and when should it accept that keeping it has too high a cost?"),
        t("¿Hasta qué punto una persona puede considerarse moralmente independiente si casi todas sus intuiciones morales fueron aprendidas dentro de una cultura concreta?", "To what extent can a person consider themselves morally independent if almost all their moral intuitions were learned within a specific culture?"),
        t("¿Las sociedades progresan porque cambian sus valores o primero cambian sus circunstancias y después construyen valores que justifican esa nueva realidad?", "Do societies progress because their values change, or do their circumstances change first and then they build values that justify the new reality?"),
        t("¿Existe algún punto en el que tolerar todas las formas de pensar termina debilitando precisamente la sociedad tolerante que queremos proteger?", "Is there a point at which tolerating every way of thinking ends up weakening the very tolerant society we want to protect?"),
      ],
      starters: [t("Desde mi punto de vista…", "From my point of view…"), t("Lo que nadie dice es que…", "What nobody says is that…"), t("Habría que distinguir entre…", "We would have to distinguish between…")],
    },
    {
      icon: "✈️", title: t("Viajes y culturas", "Travel and cultures"),
      questions: [
        t("¿En qué momento viajar deja de ampliar nuestra visión del mundo y empieza simplemente a confirmar la imagen que ya teníamos de nosotros mismos?", "At what point does travelling stop broadening our view of the world and simply start confirming the image we already had of ourselves?"),
        t("¿Hasta qué punto debemos adaptarnos, como visitantes, a valores locales con los que estamos profundamente en desacuerdo?", "To what extent should we, as visitors, adapt to local values we deeply disagree with?"),
        t("¿Puede un visitante conocer realmente una cultura o el turismo, incluso respetuoso, siempre nos deja mirando desde afuera?", "Can a visitor really get to know a culture, or does tourism, even respectful tourism, always leave us looking in from outside?"),
        t("¿Qué cambia más nuestra percepción de un lugar: lo que encontramos allí o la etapa de nuestra vida en la que llegamos?", "What changes our perception of a place more: what we find there or the stage of life at which we arrive?"),
        t("¿Qué pesa más: volver a un lugar que te marcó o proteger el recuerdo idealizado que tienes de él?", "What weighs more: going back to a place that left a mark on you or protecting the idealised memory you have of it?"),
      ],
      starters: [t("Lo que más me transformó fue…", "What transformed me most was…"), t("Me di cuenta de que…", "I realised that…"), t("Viajar me obligó a…", "Travelling forced me to…")],
    },
    {
      icon: "🔥", title: t("Debate y opiniones", "Debate and opinions"),
      questions: [
        t("¿Cuándo vale más la sinceridad total que proteger los sentimientos de alguien?", "When is total sincerity worth more than protecting someone's feelings?"),
        t("¿El dinero realmente compra felicidad o solo compra tranquilidad?", "Does money really buy happiness, or does it only buy peace of mind?"),
        t("¿Deberíamos separar al artista de su obra?", "Should we separate the artist from their work?"),
        t("¿Las redes sociales han mejorado o empeorado nuestras amistades?", "Has social media improved or worsened our friendships?"),
        t("¿Qué debería pesar más en una vida: la propia felicidad o ser útil para los demás?", "What should weigh more in a life: your own happiness or being useful to others?"),
      ],
      starters: [t("Me atrevo a decir que…", "I dare say that…"), t("Entiendo el otro lado, pero…", "I understand the other side, but…"), t("Lo discutible es…", "What is debatable is…")],
    },
    {
      icon: "🧩", title: t("Preguntas aleatorias", "Random questions"),
      questions: [
        t("¿Qué objeto de tu casa salvarías primero si tuvieras que salir corriendo?", "Which object in your home would you save first if you had to run out?"),
        t("¿Qué talento inútil te gustaría tener solo para impresionar a la gente?", "What useless talent would you like to have just to impress people?"),
        t("¿Qué cosa pequeña puede arruinarte el día de manera exagerada?", "What little thing can ruin your day out of all proportion?"),
        t("¿Qué pregunta nadie te hace y te encantaría responder?", "What question does nobody ask you that you would love to answer?"),
        t("¿Qué regla absurda crearías si fueras responsable del mundo durante una semana?", "What absurd rule would you create if you were in charge of the world for a week?"),
      ],
      starters: [t("Nunca me lo había planteado, pero…", "I had never thought about it, but…"), t("Diría que…", "I would say that…"), t("Me hace gracia pensar que…", "It amuses me to think that…")],
    },
    {
      icon: "🗝️", title: t("Identidad y lengua", "Identity and language"),
      questions: [
        t("¿Hasta qué punto cambia tu personalidad cuando hablas en otro idioma, y qué dice eso de quién eres realmente?", "To what extent does your personality change when you speak another language, and what does that say about who you really are?"),
        t("¿Qué se pierde y qué se gana cuando una persona deja atrás el acento o las expresiones de su lugar de origen?", "What is lost and what is gained when a person leaves behind the accent or expressions of their place of origin?"),
        t("¿Puede alguien sentirse extranjero en su propio país sin haberse ido nunca de él?", "Can someone feel like a foreigner in their own country without ever having left it?"),
        t("¿Qué palabra de tu lengua materna te parece intraducible y qué revela sobre la manera de ver el mundo de tu cultura?", "Which word in your mother tongue seems untranslatable to you, and what does it reveal about your culture's way of seeing the world?"),
        t("¿Qué parte de tu identidad defenderías aunque te costara oportunidades o aceptación social?", "What part of your identity would you defend even if it cost you opportunities or social acceptance?"),
      ],
      starters: [t("Me da la impresión de que…", "I get the impression that…"), t("Lo paradójico es que…", "The paradoxical thing is that…"), t("No lo cambiaría aunque…", "I wouldn't change it even if…")],
    },
    {
      icon: "⏳", title: t("Tiempo y memoria", "Time and memory"),
      questions: [
        t("¿Por qué algunos recuerdos ganan importancia con los años mientras otros que parecían decisivos se desvanecen?", "Why do some memories gain importance over the years while others that seemed decisive fade away?"),
        t("¿Qué es más honesto: recordar el pasado tal como fue o como necesitamos recordarlo para seguir adelante?", "What is more honest: remembering the past as it was or as we need to remember it in order to move on?"),
        t("¿Qué época de tu vida idealizas y qué te obligaría a mirarla con más realismo?", "Which period of your life do you idealise, and what would force you to look at it more realistically?"),
        t("¿Cómo cambia nuestra relación con el tiempo cuando sentimos que la vida se acelera?", "How does our relationship with time change when we feel that life is speeding up?"),
        t("¿Qué debería recordar de ti una persona que te conoció solo durante un año clave de tu vida?", "What should someone who knew you only during one key year of your life remember about you?"),
      ],
      starters: [t("Con el tiempo me he dado cuenta de que…", "Over time I've realised that…"), t("Visto en perspectiva…", "Seen in perspective…"), t("Me gustaría que recordaran…", "I would like them to remember…")],
    },
  ],
};
