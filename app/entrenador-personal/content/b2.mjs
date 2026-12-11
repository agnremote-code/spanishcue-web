// Entrenador personal · B2: what lies behind being "healthy". Measuring
// everything, selling happiness, the price of looking after yourself, body and
// mind, age and time, and handling difficult people. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Hoy cuidarse es también un negocio, una moda y, para muchos, una obsesión. Hablas de lo que hay detrás del bienestar y, al final, te toca lidiar con personas complicadas.", "Today looking after yourself is also a business, a fashion and, for many, an obsession. You talk about what lies behind wellbeing and, at the end, you have to deal with difficult people."),
  categorias: [
    {
      icon: "📊", title: t("Vivir midiéndolo todo", "Living by measuring everything"),
      questions: [
        t("¿Hasta qué punto te parece útil medir el sueño, los pasos o el tiempo de pantalla?", "To what extent do you find it useful to measure sleep, steps or screen time?"),
        t("¿Qué pasaría con tu motivación si no pudieras ver ningún número durante un mes?", "What would happen to your motivation if you couldn't see any numbers for a month?"),
        t("¿Qué aspecto de tu vida es imposible de medir y, aun así, es el más importante?", "Which aspect of your life is impossible to measure and yet the most important?"),
        t("¿Qué datos de tu cuerpo no compartirías nunca con una empresa, aunque te pagaran?", "What data about your body would you never share with a company, even if they paid you?"),
        t("¿Crees que los objetivos como los diez mil pasos diarios tienen base real o son marketing?", "Do you think goals like ten thousand steps a day have a real basis, or are they marketing?"),
      ],
      starters: [t("Me parece útil siempre que…", "I find it useful as long as…"), t("Sin números, yo…", "Without numbers, I…"), t("Lo más importante no se puede medir porque…", "The most important thing can't be measured because…")],
    },
    {
      icon: "📸", title: t("Vender felicidad", "Selling happiness"),
      questions: [
        t("¿Por qué crees que se venden tantos libros y cursos para convertirse en una persona mejor?", "Why do you think so many books and courses on becoming a better person are sold?"),
        t("¿Qué promesa de un anuncio de bienestar te parece más engañosa?", "Which promise in a wellbeing advert seems most misleading to you?"),
        t("¿Qué responsabilidad deberían tener los influencers cuando dan consejos de salud?", "What responsibility should influencers have when they give health advice?"),
        t("¿Qué te haría desconfiar de alguien que vende una solución rápida a un problema complejo?", "What would make you distrust someone who sells a quick fix for a complex problem?"),
        t("¿Qué moda de bienestar probaste y qué conclusión sacaste?", "Which wellbeing trend did you try, and what conclusion did you reach?"),
      ],
      starters: [t("Lo que más me molesta es que…", "What bothers me most is that…"), t("Desconfiaría si…", "I would be suspicious if…"), t("Después de probar…, me di cuenta de que…", "After trying…, I realised that…")],
    },
    {
      icon: "💸", title: t("El precio de cuidarse", "The price of looking after yourself"),
      questions: [
        t("¿Te parece justo que cuidarse cueste tanto dinero entre gimnasio, comida y terapias?", "Does it seem fair to you that looking after yourself costs so much money between the gym, food and therapies?"),
        t("¿Qué compra hiciste para mejorar tu vida que terminó olvidada en un cajón?", "What purchase did you make to improve your life that ended up forgotten in a drawer?"),
        t("¿Cómo podría alguien con muy poco dinero llevar una vida sana?", "How could someone with very little money lead a healthy life?"),
        t("¿Deberían las empresas pagarles actividades de bienestar a sus empleados? ¿Por qué?", "Should companies pay for wellbeing activities for their employees? Why?"),
        t("¿Qué es un lujo para ti que a otra persona le parecería una tontería?", "What is a luxury for you that someone else would think is silly?"),
      ],
      starters: [t("Me parece injusto que…", "It seems unfair to me that…"), t("Me arrepentí de comprar…", "I regretted buying…"), t("Para mí, un lujo es…", "For me, a luxury is…")],
    },
    {
      icon: "🧠", title: t("Cuerpo y cabeza", "Body and mind"),
      questions: [
        t("¿Qué efecto notas en tu estado de ánimo después de una semana sin moverte?", "What effect do you notice on your mood after a week without moving?"),
        t("¿Con qué tipo de actividad consigues dejar la mente en blanco?", "With what kind of activity do you manage to empty your mind?"),
        t("¿En qué momento algo sano se convierte en una obsesión que agobia?", "At what point does something healthy turn into an overwhelming obsession?"),
        t("¿Qué le aconsejarías a alguien que usa el trabajo o el gimnasio para huir de sus problemas?", "What would you advise someone who uses work or the gym to escape their problems?"),
        t("¿Qué haces cuando tu cabeza va mucho más rápido que tu cuerpo?", "What do you do when your head is going much faster than your body?"),
      ],
      starters: [t("Cuando no me muevo, noto que…", "When I don't move, I notice that…"), t("Lo que más me despeja es…", "What clears my head most is…"), t("Deja de ser sano cuando…", "It stops being healthy when…")],
    },
    {
      icon: "⏳", title: t("Edad y tiempo", "Age and time"),
      questions: [
        t("¿Qué te imaginas haciendo un martes cualquiera cuando tengas setenta años?", "What do you imagine yourself doing on an ordinary Tuesday when you are seventy?"),
        t("¿Qué persona mayor de tu entorno te sorprende por su energía o su actitud?", "Which older person around you surprises you with their energy or attitude?"),
        t("¿Qué hábitos de tus abuelos te parecen más sabios que los nuestros?", "Which of your grandparents' habits seem wiser to you than ours?"),
        t("¿Qué cambiarías en tu rutina si supieras que vas a vivir cien años?", "What would you change in your routine if you knew you were going to live to a hundred?"),
        t("¿Qué dejaste de hacer con la edad y te gustaría recuperar?", "What did you stop doing with age that you would like to get back?"),
      ],
      starters: [t("A los setenta me veo…", "At seventy I see myself…"), t("Me sorprende mucho…", "I'm very surprised by…"), t("Me gustaría volver a…", "I would like to go back to…")],
    },
    {
      icon: "📣", title: t("Personas difíciles", "Difficult people"),
      questions: [
        t("¿Qué le contestarías a alguien que quiere resultados enormes en dos semanas?", "What would you answer someone who wants huge results in two weeks?"),
        t("¿Cómo convencerías a alguien de hacer algo que odia pero necesita?", "How would you convince someone to do something they hate but need?"),
        t("¿Qué harías con alguien que no cumple lo acordado y después culpa a los demás?", "What would you do with someone who doesn't stick to what was agreed and then blames others?"),
        t("¿Cómo le dirías a alguien que se está haciendo daño que pare, sin que se enfade?", "How would you tell someone who is hurting themselves to stop, without making them angry?"),
        t("¿Qué límites le pondrías a alguien que llega siempre tarde y mirando el móvil?", "What limits would you set for someone who always arrives late and looking at their phone?"),
      ],
      starters: [t("Le diría que no se engañe…", "I would tell them not to fool themselves…"), t("No dejes de…, porque…", "Don't stop…, because…"), t("Que no vuelva a pasar que…", "Don't let it happen again that…")],
    },
  ],
};
