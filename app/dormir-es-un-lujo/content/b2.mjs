// Dormir es un lujo · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Cultura del trabajo, salud mental, inteligencia artificial, turismo, familias de hoy y fama: preguntas para argumentar y contrastar.", "Work culture, mental health, artificial intelligence, tourism, today's families and fame: questions to argue and compare."),
  categorias: [
    {
      icon: "🏭", title: t("Cultura del trabajo", "Work culture"),
      questions: [
        t("¿Qué dice de una sociedad la cantidad de horas que trabaja?", "What does the number of hours a society works say about it?"),
        t("¿Responderías mensajes del jefe un domingo por la noche?", "Would you answer your boss's messages on a Sunday night?"),
        t("¿Qué opinas del teletrabajo a largo plazo?", "What do you think about long-term remote work?"),
        t("¿Qué valor tiene hoy la estabilidad laboral frente a la libertad?", "What is job stability worth today compared with freedom?"),
        t("¿Qué hábito laboral de tu país exportarías?", "What work habit from your country would you export?"),
      ],
      starters: [t("Revela que…", "It reveals that…"), t("Respondería solo si…", "I would only answer if…"), t("El teletrabajo…", "Remote work…")],
    },
    {
      icon: "🧠", title: t("Salud mental", "Mental health"),
      questions: [
        t("¿Por qué todavía cuesta hablar de ir al psicólogo?", "Why is it still hard to talk about going to a psychologist?"),
        t("¿Qué hace la gente a tu alrededor para cuidar su mente?", "What do the people around you do to look after their mind?"),
        t("¿Debería la empresa ocuparse del bienestar emocional de su gente?", "Should companies take care of their people's emotional wellbeing?"),
        t("¿Cómo se acompaña a alguien que está pasando un mal momento?", "How do you support someone who is going through a bad time?"),
        t("¿Qué aprendimos sobre salud mental en los últimos años?", "What have we learned about mental health in recent years?"),
      ],
      starters: [t("Todavía cuesta porque…", "It's still hard because…"), t("Se acompaña…", "You support them by…"), t("Aprendimos que…", "We learned that…")],
    },
    {
      icon: "🤖", title: t("Inteligencia artificial", "Artificial intelligence"),
      questions: [
        t("¿Qué tarea diaria delegas ya en programas inteligentes?", "What daily task do you already hand over to smart programs?"),
        t("¿Qué decisión nunca dejarías en manos de una máquina?", "What decision would you never leave in the hands of a machine?"),
        t("¿Cómo cambiará la creatividad con estas herramientas?", "How will creativity change with these tools?"),
        t("¿Qué responsabilidad legal deberían tener los creadores de algoritmos?", "What legal responsibility should the creators of algorithms have?"),
        t("¿Qué te entusiasma de estas tecnologías?", "What excites you about these technologies?"),
      ],
      starters: [t("Ya la uso para…", "I already use it for…"), t("Nunca dejaría…", "I would never leave…"), t("Debería responder…", "They should be accountable for…")],
    },
    {
      icon: "🗺️", title: t("Turismo", "Tourism"),
      questions: [
        t("¿Qué distingue a quien viaja para entender de quien viaja para fotografiar?", "What distinguishes someone who travels to understand from someone who travels to take photos?"),
        t("¿Hasta qué punto el turismo masivo destruye lo que visita?", "To what extent does mass tourism destroy what it visits?"),
        t("¿Qué destino de moda evitarías?", "Which fashionable destination would you avoid?"),
        t("¿Qué responsabilidades tiene quien viaja?", "What responsibilities does a traveller have?"),
        t("¿Qué lugar de tu país debería protegerse de los visitantes?", "Which place in your country should be protected from visitors?"),
      ],
      starters: [t("Un viajero…", "A traveller…"), t("Evitaría…", "I would avoid…"), t("Habría que proteger…", "We should protect…")],
    },
    {
      icon: "👨‍👩‍👧", title: t("Familias de hoy", "Today's families"),
      questions: [
        t("¿Qué modelos de familia conviven hoy en tu entorno?", "What family models exist side by side around you today?"),
        t("¿Por qué se tienen menos hijos que antes?", "Why do people have fewer children than before?"),
        t("¿Qué papel tienen los abuelos en la crianza actual?", "What role do grandparents play in raising children today?"),
        t("¿Qué heredamos de nuestra familia sin elegirlo?", "What do we inherit from our family without choosing it?"),
        t("¿Cómo cambian las familias cuando sus miembros viven en países distintos?", "How do families change when their members live in different countries?"),
      ],
      starters: [t("En mi entorno…", "Around me…"), t("Se tienen menos hijos porque…", "People have fewer children because…"), t("Heredamos…", "We inherit…")],
    },
    {
      icon: "🌟", title: t("Fama", "Fame"),
      questions: [
        t("¿Qué precio pagan las personas famosas por su éxito?", "What price do famous people pay for their success?"),
        t("¿Por qué tantos jóvenes quieren ser influencers?", "Why do so many young people want to be influencers?"),
        t("¿A qué famoso admiras por algo que no tiene que ver con su fama?", "Which famous person do you admire for something unrelated to their fame?"),
        t("¿Tiene derecho el público a conocer la vida privada de los famosos?", "Does the public have a right to know about celebrities' private lives?"),
        t("¿Aceptarías ser famoso durante un año? ¿Con qué condiciones?", "Would you agree to be famous for a year? On what conditions?"),
      ],
      starters: [t("Pagan con…", "They pay with…"), t("Quieren ser influencers porque…", "They want to be influencers because…"), t("Aceptaría si…", "I would accept if…")],
    },
  ],
};
