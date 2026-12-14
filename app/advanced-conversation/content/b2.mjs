// Preguntas que dan ganas de hablar · B2: the original bank of the class, organized by level. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Tecnología, cultura, trabajo, recuerdos y dilemas: preguntas para opinar con matices, contar experiencias y defender lo que eliges.", "Technology, culture, work, memories and dilemmas: questions to give nuanced opinions, share experiences and defend your choices."),
  categorias: [
    {
      icon: "📱", title: t("Tecnología y vida digital", "Technology and digital life"),
      questions: [
        t("¿Qué aplicación eliminarías de todos los teléfonos del mundo si pudieras?", "Which app would you delete from every phone in the world if you could?"),
        t("¿Qué tecnología te ha hecho la vida claramente mejor?", "Which technology has clearly made your life better?"),
        t("¿En qué momento del día te cuesta más dejar el teléfono?", "At what time of day do you find it hardest to put your phone down?"),
        t("¿Crees que la inteligencia artificial nos hará más creativos o más perezosos?", "Do you think artificial intelligence will make us more creative or lazier?"),
        t("¿Qué información personal nunca compartirías en internet?", "What personal information would you never share online?"),
      ],
      starters: [t("Lo que más me preocupa es…", "What worries me most is…"), t("Reconozco que…", "I admit that…"), t("Para mí, el límite está en…", "For me, the limit is…")],
    },
    {
      icon: "🎬", title: t("Cultura popular", "Popular culture"),
      questions: [
        t("¿Qué película o serie podrías ver muchas veces sin cansarte?", "Which film or series could you watch many times without getting tired of it?"),
        t("¿Qué persona famosa te parece interesante por razones que no tienen que ver con su talento?", "Which famous person do you find interesting for reasons that have nothing to do with their talent?"),
        t("¿Qué canción te lleva inmediatamente a una época concreta de tu vida?", "Which song takes you immediately back to a specific time in your life?"),
        t("¿Qué moda cultural de hoy no entiendes del todo?", "Which cultural trend today do you not fully understand?"),
        t("¿Qué personaje ficticio famoso sería un amigo tuyo en la vida real y por qué?", "Which famous fictional character would be your friend in real life, and why?"),
      ],
      starters: [t("Me marcó porque…", "It marked me because…"), t("Está sobrevalorado porque…", "It's overrated because…"), t("Lo que más me llama la atención es…", "What strikes me most is…")],
    },
    {
      icon: "🍕", title: t("Comida y vida diaria", "Food and daily life"),
      questions: [
        t("¿Qué comida sencilla te hace sentir inmediatamente en casa?", "What simple food makes you feel at home immediately?"),
        t("¿Qué combinación de comida te gusta aunque otras personas la encuentren extraña?", "What food combination do you like even though other people find it strange?"),
        t("¿Por qué cosas pagarías mucho dinero en un restaurante?", "What would you pay a lot of money for in a restaurant?"),
        t("¿Qué plato aprendiste a apreciar solo cuando creciste?", "Which dish did you only learn to appreciate when you grew up?"),
        t("¿Qué costumbre de comida de otro país te gustaría adoptar?", "Which food custom from another country would you like to adopt?"),
      ],
      starters: [t("En mi día a día…", "In my daily life…"), t("Me cuesta admitir que…", "I find it hard to admit that…"), t("Lo que me salva es…", "What saves me is…")],
    },
    {
      icon: "💼", title: t("Trabajo y éxito", "Work and success"),
      questions: [
        t("¿Qué trabajo nunca aceptarías aunque el salario fuera excelente?", "What job would you never accept even if the salary were excellent?"),
        t("¿Qué cualidad tiene un jefe realmente bueno?", "What quality does a really good boss have?"),
        t("¿Qué parte de tu trabajo o estudios te da más energía?", "Which part of your work or studies gives you the most energy?"),
        t("¿Qué consejo profesional te habría ayudado mucho hace unos años?", "What career advice would have helped you a lot a few years ago?"),
        t("¿Cómo se reconoce el éxito sin hablar de dinero?", "How do you recognise success without talking about money?"),
      ],
      starters: [t("Para mí, el éxito es…", "For me, success is…"), t("Me di cuenta de que…", "I realised that…"), t("Lo que valoro más es…", "What I value most is…")],
    },
    {
      icon: "🕰️", title: t("Experiencias y memoria", "Experiences and memory"),
      questions: [
        t("¿Qué decisión aparentemente menor terminó redirigiendo tu vida?", "Which apparently minor decision ended up redirecting your life?"),
        t("¿Cuándo fue la última vez que cambiaste completamente de opinión sobre una persona?", "When was the last time you completely changed your opinion about a person?"),
        t("¿Qué momento vergonzoso ahora te parece gracioso?", "Which embarrassing moment seems funny to you now?"),
        t("¿Qué cosa de tu infancia te gustaría recuperar por un día?", "What from your childhood would you like to get back for a day?"),
        t("¿Qué experiencia difícil te enseñó algo que todavía recuerdas?", "Which difficult experience taught you something you still remember?"),
      ],
      starters: [t("Nunca voy a olvidar…", "I'll never forget…"), t("Aquello me enseñó que…", "That taught me that…"), t("Si lo pienso ahora…", "If I think about it now…")],
    },
    {
      icon: "⚡", title: t("Decisiones difíciles", "Difficult choices"),
      questions: [
        t("¿Una vida corta llena de aventuras o una vida larga y tranquila?", "A short life full of adventures or a long, quiet life?"),
        t("¿Saber toda la verdad sobre tu futuro o no saber nada?", "Knowing the whole truth about your future or knowing nothing?"),
        t("¿Tener una casa increíble en un lugar aburrido o una casa pequeña en una ciudad fascinante?", "An amazing house in a boring place or a small house in a fascinating city?"),
        t("¿Ser famoso/a por un talento extraño o ser muy rico/a pero completamente anónimo/a?", "Being famous for a strange talent or being very rich but completely anonymous?"),
        t("¿Un viaje perfecto planificado al detalle o una aventura sin reservas?", "A perfect trip planned down to the last detail or an adventure without bookings?"),
      ],
      starters: [t("Sin dudarlo, elegiría…", "Without hesitating, I would choose…"), t("Depende de…", "It depends on…"), t("Aunque suene raro…", "Although it sounds strange…")],
    },
  ],
};
