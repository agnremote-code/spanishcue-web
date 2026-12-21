// Pequeños placeres · B1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar: el placer de no hacer nada, las listas de pendientes, los grupos de familia en el móvil, viajar solo, los tutoriales de internet y escribir a mano.", "Six topics to give opinions and tell stories: the pleasure of doing nothing, to-do lists, family group chats, travelling alone, online tutorials and writing by hand."),
  categorias: [
    {
      icon: "🍬", title: t("El placer de no hacer nada", "The pleasure of doing nothing"),
      questions: [
        t("¿Cuándo fue la última vez que pasaste una tarde entera sin hacer nada útil?", "When was the last time you spent a whole afternoon doing nothing useful?"),
        t("¿Por qué a muchos adultos les cuesta descansar sin sentirse culpables?", "Why do many adults find it hard to rest without feeling guilty?"),
        t("¿Qué te dijeron tus padres sobre la pereza cuando eras joven?", "What did your parents tell you about laziness when you were young?"),
        t("¿Qué ideas buenas se te ocurrieron justo cuando estabas aburrido?", "Which good ideas came to you just when you were bored?"),
        t("¿Qué cambiaría en tu vida si tuvieras una tarde libre más por semana?", "What would change in your life if you had one more free afternoon a week?"),
      ],
      starters: [t("La última vez que no hice nada…", "The last time I did nothing…"), t("Nos cuesta descansar porque…", "We find it hard to rest because…"), t("Con una tarde libre más…", "With one more free afternoon…")],
    },
    {
      icon: "✅", title: t("Las listas de pendientes", "To-do lists"),
      questions: [
        t("¿Qué tarea llevas semanas pasando de una lista a otra?", "Which task have you been moving from one list to the next for weeks?"),
        t("¿Qué sientes cuando tachas algo de tu lista?", "How do you feel when you cross something off your list?"),
        t("¿Organizas tu semana con una agenda, una aplicación o de memoria?", "Do you organise your week with a diary, an app or from memory?"),
        t("¿Qué pasa en tu cabeza cuando la lista de pendientes es demasiado larga?", "What happens in your head when the to-do list is too long?"),
        t("¿Qué cosa importante nunca aparece en ninguna lista y debería estar?", "Which important thing never appears on any list and should be there?"),
      ],
      starters: [t("Llevo semanas sin…", "For weeks I haven't…"), t("Cuando tacho algo…", "When I cross something off…"), t("Debería estar en mi lista…", "… should be on my list.")],
    },
    {
      icon: "📱", title: t("El grupo de la familia", "The family group chat"),
      questions: [
        t("¿Quién manda más mensajes en el grupo de tu familia y de qué tipo?", "Who sends the most messages in your family group chat and what kind?"),
        t("¿Qué discusión familiar empezó o terminó en un chat?", "Which family argument started or ended in a chat?"),
        t("¿Cómo cambió la relación con tus parientes lejanos gracias al móvil?", "How did your relationship with distant relatives change thanks to the phone?"),
        t("¿Qué haces cuando llega una cadena o una noticia falsa al grupo?", "What do you do when a chain message or fake news arrives in the group?"),
        t("¿Qué pasaría en tu familia si salieras del grupo sin avisar?", "What would happen in your family if you left the group without warning?"),
      ],
      starters: [t("En mi grupo familiar…", "In my family group…"), t("Gracias al móvil…", "Thanks to the phone…"), t("Cuando llega una noticia falsa…", "When fake news arrives…")],
    },
    {
      icon: "🎒", title: t("Viajar solo", "Travelling alone"),
      questions: [
        t("¿Qué aprendiste de ti la primera vez que viajaste sin compañía?", "What did you learn about yourself the first time you travelled without company?"),
        t("¿Qué es lo más difícil de comer solo en un restaurante de otro país?", "What is the hardest thing about eating alone in a restaurant in another country?"),
        t("¿Qué destino te parece ideal para un primer viaje en solitario?", "Which destination seems ideal for a first solo trip?"),
        t("¿Por qué algunas personas nunca se animan a viajar solas?", "Why do some people never dare to travel alone?"),
        t("¿Prefieres conocer gente nueva en un viaje o disfrutar de tu propia compañía?", "Do you prefer meeting new people on a trip or enjoying your own company?"),
      ],
      starters: [t("Viajando sin compañía me di cuenta de que…", "Travelling without company I realised that…"), t("Lo más difícil es…", "The hardest thing is…"), t("Para empezar, recomiendo…", "To start, I recommend…")],
    },
    {
      icon: "🎥", title: t("Los tutoriales de internet", "Online tutorials"),
      questions: [
        t("¿Qué aprendiste a hacer gracias a un vídeo de internet?", "What did you learn to do thanks to an internet video?"),
        t("¿Qué arreglo casero te salió mal por seguir un tutorial?", "Which home repair went wrong because you followed a tutorial?"),
        t("¿En qué temas confías más en un vídeo que en un profesional?", "On which subjects do you trust a video more than a professional?"),
        t("¿Qué habilidad tuya podrías enseñar en un vídeo de cinco minutos?", "Which skill of yours could you teach in a five-minute video?"),
        t("¿Cómo aprendía la gente estas cosas antes de internet?", "How did people learn these things before the internet?"),
      ],
      starters: [t("Gracias a un vídeo ahora sé…", "Thanks to a video I now know how to…"), t("Me salió mal cuando…", "It went wrong when…"), t("Podría enseñar…", "I could teach…")],
    },
    {
      icon: "✍️", title: t("Escribir a mano", "Writing by hand"),
      questions: [
        t("¿Qué escribes todavía a mano y no en el teclado?", "What do you still write by hand and not on the keyboard?"),
        t("¿Cómo es tu letra y qué dice de tu personalidad?", "What is your handwriting like and what does it say about your personality?"),
        t("¿Qué nota escrita a mano guardas desde hace años?", "Which handwritten note have you kept for years?"),
        t("¿Deberían los niños seguir aprendiendo a escribir con letra cursiva?", "Should children keep learning to write in joined-up handwriting?"),
        t("¿Qué recuerdas mejor: lo que escribes a mano o lo que tecleas?", "What do you remember better: what you write by hand or what you type?"),
      ],
      starters: [t("Todavía escribo a mano…", "I still write by hand…"), t("Mi letra es…", "My handwriting is…"), t("Creo que los niños…", "I think children…")],
    },
  ],
};
