// Lo que sembramos · B1: opinions and experiences on varied life topics. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para opinar y contar: la paciencia, los hábitos, los maestros que nos marcaron, el voluntariado, la fama y las mudanzas.", "Six topics to give opinions and tell stories: patience, habits, the teachers who shaped us, volunteering, fame and moving house."),
  categorias: [
    {
      icon: "⏳", title: t("La paciencia", "Patience"),
      questions: [
        t("¿En qué situaciones pierdes la paciencia con más facilidad?", "In what situations do you lose your patience most easily?"),
        t("¿Qué proyecto tuyo tardó años en dar fruto?", "Which project of yours took years to bear fruit?"),
        t("¿Qué persona de tu vida tiene una paciencia admirable?", "Who in your life has admirable patience?"),
        t("¿Crees que hoy somos menos pacientes que nuestros abuelos?", "Do you think we are less patient today than our grandparents were?"),
        t("¿Qué espera de tu vida valió mucho la pena?", "Which wait in your life was really worth it?"),
      ],
      starters: [t("Pierdo la paciencia cuando…", "I lose my patience when…"), t("Tardó mucho, pero al final…", "It took a long time, but in the end…"), t("Para calmarme, suelo…", "To calm down, I usually…")],
    },
    {
      icon: "🔁", title: t("Los hábitos", "Habits"),
      questions: [
        t("¿Qué hábito pequeño cambió tu día a día para bien?", "What small habit changed your daily life for the better?"),
        t("¿Qué mal hábito defiendes aunque sabes que no te conviene?", "Which bad habit do you defend even though you know it's not good for you?"),
        t("¿Cuánto tiempo crees que hace falta para crear un hábito?", "How long do you think it takes to build a habit?"),
        t("¿Qué hábito de tu familia repites sin darte cuenta?", "Which of your family's habits do you repeat without noticing?"),
        t("¿Qué te ayuda a no abandonar algo cuando pierdes la motivación?", "What helps you not give up on something when you lose motivation?"),
      ],
      starters: [t("Un hábito que me cambió fue…", "A habit that changed me was…"), t("Sé que no me conviene, pero…", "I know it is not good for me, but…"), t("Sin darme cuenta, repito…", "Without noticing, I repeat…")],
    },
    {
      icon: "🍎", title: t("Los maestros que recuerdas", "The teachers you remember"),
      questions: [
        t("¿Qué profesor del colegio te cambió la forma de ver algo?", "Which school teacher changed the way you saw something?"),
        t("¿Qué consejo de un profesor seguiste durante años?", "Which piece of advice from a teacher did you follow for years?"),
        t("¿Qué hace que un profesor sea inolvidable?", "What makes a teacher unforgettable?"),
        t("¿Quién fue tu maestro fuera de la escuela?", "Who was your teacher outside school?"),
        t("¿Qué le dirías hoy a un profesor que fue injusto contigo?", "What would you say today to a teacher who was unfair to you?"),
      ],
      starters: [t("Un profesor que me marcó…", "A teacher who left a mark on me…"), t("Todavía recuerdo que decía…", "I still remember they used to say…"), t("Fuera de la escuela me enseñó…", "Outside school I was taught by…")],
    },
    {
      icon: "🤲", title: t("El voluntariado", "Volunteering"),
      questions: [
        t("¿Qué causa social te mueve tanto como para dedicarle horas?", "Which social cause moves you enough to give it hours of your time?"),
        t("¿Qué experiencia de ayudar a otros te enseñó algo sobre ti?", "What experience of helping others taught you something about yourself?"),
        t("¿Por qué crees que a mucha gente le cuesta hacer voluntariado?", "Why do you think many people find it hard to volunteer?"),
        t("¿Qué favor de una persona desconocida te cambió el día?", "What favour from a stranger changed your day?"),
        t("¿Debería el voluntariado ser parte de la escuela?", "Should volunteering be part of school?"),
      ],
      starters: [t("Me gustaría ayudar en…", "I'd like to help with…"), t("Ayudar me hizo ver que…", "Helping made me see that…"), t("Un desconocido me ayudó cuando…", "A stranger helped me when…")],
    },
    {
      icon: "⭐", title: t("La fama", "Fame"),
      questions: [
        t("¿Por qué cosa te gustaría que te conocieran?", "What would you like to be known for?"),
        t("¿A qué famoso admirabas de joven que hoy ya no admiras?", "Which celebrity did you admire when you were young that you no longer admire?"),
        t("¿Qué perderías si de pronto fueras famoso?", "What would you lose if you suddenly became famous?"),
        t("¿Qué precio paga una persona por vivir con miles de ojos mirándola?", "What price does a person pay for living with thousands of eyes watching them?"),
        t("¿Qué trabajador anónimo de tu barrio merecería un homenaje?", "Which unsung worker in your neighbourhood would deserve a tribute?"),
      ],
      starters: [t("Me gustaría ser conocido por…", "I'd like to be known for…"), t("Si fuera famoso, perdería…", "If I were famous, I'd lose…"), t("Merece más reconocimiento…", "Someone who deserves more recognition is…")],
    },
    {
      icon: "📦", title: t("Las mudanzas", "Moving house"),
      questions: [
        t("¿Cuántas veces te has mudado en tu vida?", "How many times have you moved house in your life?"),
        t("¿Qué cosa nunca tiras cuando te mudas?", "What do you never throw away when you move?"),
        t("¿Qué casa de tu pasado echas de menos?", "Which home from your past do you miss?"),
        t("¿Qué es lo más difícil de empezar en un barrio nuevo?", "What is the hardest part of starting in a new neighbourhood?"),
        t("¿Qué aprendiste de ti mismo en una mudanza?", "What did you learn about yourself during a move?"),
      ],
      starters: [t("Me he mudado…", "I've moved…"), t("Nunca tiro…", "I never throw away…"), t("Echo de menos la casa de…", "I miss the home in…")],
    },
  ],
};
