// Pequeños placeres · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para argumentar con matices: placer o sentido, el sentido del ridículo, los algoritmos, la alta y la baja cultura, las ciudades sin coches y ser padres tarde.", "Six topics to argue with nuance: pleasure or meaning, fear of looking silly, algorithms, high and low culture, car-free cities and becoming a parent later in life."),
  categorias: [
    {
      icon: "🍬", title: t("¿Placer o sentido?", "Pleasure or meaning?"),
      questions: [
        t("¿Qué vida te parece más plena: una llena de placeres o una llena de sentido aunque cueste?", "Which life seems fuller to you: one full of pleasures or one full of meaning even if it is hard?"),
        t("¿Qué actividad te agota y aun así no cambiarías por nada del mundo?", "Which activity exhausts you and yet you wouldn't swap for anything in the world?"),
        t("¿Hasta qué punto la cultura actual confunde el bienestar con el consumo de experiencias?", "To what extent does today's culture confuse wellbeing with consuming experiences?"),
        t("¿Qué sacrificio de tus padres entiendes hoy de otra manera?", "Which sacrifice your parents made do you understand differently today?"),
        t("¿Puede un trabajo aburrido dar sentido a una vida si sostiene a quienes quieres?", "Can a boring job give meaning to a life if it supports the people you love?"),
      ],
      starters: [t("Para mí, una vida plena…", "For me, a full life…"), t("Aunque me agota…", "Even though it exhausts me…"), t("Hoy entiendo que…", "Today I understand that…")],
    },
    {
      icon: "🤡", title: t("El sentido del ridículo", "Fear of looking silly"),
      questions: [
        t("¿Qué dejaste de hacer en público por miedo a quedar en ridículo?", "What did you stop doing in public for fear of looking silly?"),
        t("¿En qué momento de la vida se pierde o se gana el sentido del ridículo?", "At what point in life do we lose or gain our fear of looking silly?"),
        t("¿Qué persona que conoces vive sin ningún miedo al qué dirán y qué te enseña?", "Which person you know lives without any fear of what people will say and what do they teach you?"),
        t("¿Qué parte de nuestro miedo al ridículo es cultural y qué parte es personal?", "How much of our fear of looking silly is cultural and how much is personal?"),
        t("¿Cómo influye el miedo a hacer el ridículo en la forma de aprender un idioma?", "How does the fear of looking silly affect the way we learn a language?"),
      ],
      starters: [t("Dejé de… por miedo a…", "I stopped… for fear of…"), t("Creo que se pierde cuando…", "I think we lose it when…"), t("Esa persona me enseña que…", "That person teaches me that…")],
    },
    {
      icon: "🧮", title: t("Los algoritmos", "Algorithms"),
      questions: [
        t("¿Qué decisión tuya de los últimos meses fue en realidad sugerencia de un algoritmo?", "Which decision of yours in recent months was really an algorithm's suggestion?"),
        t("¿Qué perdemos cuando una aplicación nos recomienda solo lo que ya nos gusta?", "What do we lose when an app only recommends what we already like?"),
        t("¿Aceptarías que un algoritmo eligiera a tu médico, a tu pareja o a tu próximo empleado?", "Would you accept an algorithm choosing your doctor, your partner or your next employee?"),
        t("¿Cómo te escapas de tu burbuja informativa, si es que lo intentas?", "How do you escape your information bubble, if you try at all?"),
        t("¿Quién debería rendir cuentas cuando un sistema automático produce una injusticia?", "Who should be held accountable when an automated system commits an injustice?"),
      ],
      starters: [t("En realidad lo eligió…", "It was really chosen by…"), t("Perdemos la posibilidad de…", "We lose the chance to…"), t("Debería responder…", "… should answer for it.")],
    },
    {
      icon: "🎭", title: t("Alta y baja cultura", "High and low culture"),
      questions: [
        t("¿Quién decide qué es arte y qué es simple entretenimiento?", "Who decides what is art and what is simply entertainment?"),
        t("¿Qué obra considerada popular o comercial te parece una obra maestra?", "Which work considered popular or commercial seems like a masterpiece to you?"),
        t("¿Por qué ciertos gustos culturales todavía sirven para marcar la clase social?", "Why do certain cultural tastes still serve to mark social class?"),
        t("¿Qué clásico obligatorio del colegio nunca conseguiste disfrutar?", "Which compulsory school classic did you never manage to enjoy?"),
        t("¿Qué se gana y qué se pierde cuando la ópera o el museo intentan parecer modernos?", "What is gained and what is lost when opera or museums try to look modern?"),
      ],
      starters: [t("En mi opinión, lo decide…", "In my opinion, it's decided by…"), t("Para mí es una obra maestra…", "For me … is a masterpiece."), t("Sirven para marcar la clase porque…", "They mark class because…")],
    },
    {
      icon: "🚲", title: t("Ciudades sin coches", "Car-free cities"),
      questions: [
        t("¿Cómo sería un día normal en tu ciudad si se prohibieran los coches en el centro?", "What would a normal day in your city be like if cars were banned from the centre?"),
        t("¿Quién sale ganando y quién sale perdiendo con las calles peatonales?", "Who wins and who loses with pedestrian streets?"),
        t("¿Por qué el coche sigue siendo un símbolo de libertad y de éxito para tanta gente?", "Why is the car still a symbol of freedom and success for so many people?"),
        t("¿Qué ciudad que conoces resolvió bien la convivencia entre peatones, bicis y tráfico?", "Which city you know has solved well how pedestrians, bikes and traffic live together?"),
        t("¿Qué estarías dispuesto a sacrificar por respirar un aire más limpio?", "What would you be willing to give up to breathe cleaner air?"),
      ],
      starters: [t("Un día normal sería…", "A normal day would be…"), t("Salen ganando…", "… come out winning."), t("Estaría dispuesto a…", "I'd be willing to…")],
    },
    {
      icon: "👶", title: t("Ser padres tarde", "Becoming a parent later"),
      questions: [
        t("¿Por qué crees que cada generación tiene hijos más tarde que la anterior?", "Why do you think each generation has children later than the one before?"),
        t("¿Qué ventajas y qué riesgos tiene ser madre o padre después de los cuarenta?", "What are the advantages and risks of becoming a mother or father after forty?"),
        t("¿Qué presión social sienten quienes deciden no tener hijos?", "Which social pressure do people who decide not to have children feel?"),
        t("¿Hasta qué punto la vivienda y el trabajo deciden por nosotros cuándo formar una familia?", "To what extent do housing and work decide for us when to start a family?"),
        t("¿Qué cambió en la manera de criar entre tus abuelos y tu generación?", "What changed in the way of raising children between your grandparents and your generation?"),
      ],
      starters: [t("Cada generación espera más porque…", "Each generation waits longer because…"), t("Una ventaja es…", "One advantage is…"), t("Quienes no tienen hijos…", "People without children…")],
    },
  ],
};
