// Si pudiera volver atrás · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta: memoria y olvido, naturaleza humana, instituciones, deudas, discutir bien y el riesgo. Defiendes posturas, das matices y pones ejemplos de tu vida.", "Six topics to think aloud about: memory and forgetting, human nature, institutions, debts, arguing well and risk. You defend positions, add nuance and give examples from your life."),
  categorias: [
    {
      icon: "🕰️", title: t("Memoria y olvido", "Memory and forgetting"),
      questions: [
        t("¿Qué recuerdo de infancia contaría tu familia de otra manera?", "Which childhood memory would your family tell differently?"),
        t("¿Qué ventajas tiene poder olvidar ciertas cosas?", "What are the advantages of being able to forget certain things?"),
        t("¿Qué papel tiene la memoria en la identidad de una persona?", "What role does memory play in a person's identity?"),
        t("¿Qué debería recordar una sociedad aunque duela?", "What should a society remember even if it hurts?"),
        t("¿Qué cambia cuando fotografiamos todo en vez de recordarlo?", "What changes when we photograph everything instead of remembering it?"),
      ],
      starters: [t("Sospecho que ese recuerdo…", "I suspect that memory…"), t("Olvidar sirve para…", "Forgetting is useful for…"), t("Una sociedad debería recordar…", "A society should remember…")],
    },
    {
      icon: "🧬", title: t("Naturaleza humana", "Human nature"),
      questions: [
        t("¿Crees que las personas son buenas por naturaleza?", "Do you think people are good by nature?"),
        t("¿Qué situación saca lo peor de la gente, según tu experiencia?", "What situation brings out the worst in people, in your experience?"),
        t("¿Qué gesto de un desconocido te devolvió la fe en los demás?", "What gesture from a stranger restored your faith in others?"),
        t("¿Cuánto puede cambiar realmente una persona adulta?", "How much can an adult really change?"),
        t("¿Qué instinto humano te parece más difícil de controlar?", "Which human instinct seems hardest to control to you?"),
      ],
      starters: [t("Creo que las personas…", "I think people…"), t("Lo peor sale cuando…", "The worst comes out when…"), t("Una persona adulta puede…", "An adult can…")],
    },
    {
      icon: "🏛️", title: t("Instituciones", "Institutions"),
      questions: [
        t("¿En qué institución confías más y en cuál menos?", "Which institution do you trust most, and which least?"),
        t("¿Qué servicio público valoras más desde que fuiste adulto?", "Which public service have you valued most since you became an adult?"),
        t("¿Qué burocracia te hizo perder la paciencia?", "What bureaucracy made you lose your patience?"),
        t("¿Qué institución tendría que reinventarse por completo?", "Which institution should completely reinvent itself?"),
        t("¿Qué pasa en una sociedad cuando la gente deja de confiar en sus instituciones?", "What happens in a society when people stop trusting its institutions?"),
      ],
      starters: [t("Confío más en…", "I trust … the most."), t("Habría que reinventar…", "We should reinvent…"), t("Cuando no hay confianza…", "When there is no trust…")],
    },
    {
      icon: "💳", title: t("Deudas", "Debts"),
      questions: [
        t("¿Qué favor de alguien no podrás devolver nunca?", "What favour from someone will you never be able to repay?"),
        t("¿Qué opinas de prestar dinero a familiares o amigos?", "What do you think about lending money to family or friends?"),
        t("¿Cómo cambia la vida de alguien que vive endeudado?", "How does life change for someone who lives in debt?"),
        t("¿Qué deudas deja una generación a la siguiente?", "What debts does one generation leave to the next?"),
        t("¿Qué les debemos los hijos a los padres cuando somos adultos?", "What do children owe their parents once they are adults?"),
      ],
      starters: [t("Tengo una deuda con…", "I owe a debt to…"), t("Prestar dinero…", "Lending money…"), t("Mi generación hereda…", "My generation inherits…")],
    },
    {
      icon: "🗣️", title: t("Discutir bien", "Arguing well"),
      questions: [
        t("¿Qué distingue una discusión útil de una pelea?", "What distinguishes a useful argument from a fight?"),
        t("¿Cuándo fue la última vez que alguien te convenció de algo?", "When was the last time someone convinced you of something?"),
        t("¿Qué tema evitas discutir y por qué motivo?", "What topic do you avoid arguing about, and why?"),
        t("¿Qué hace que una persona sea difícil de rebatir?", "What makes a person hard to argue against?"),
        t("¿Qué se aprende al defender una postura que no compartes?", "What do you learn by defending a position you don't share?"),
      ],
      starters: [t("Una discusión útil…", "A useful argument…"), t("Me convenció cuando…", "They convinced me when…"), t("Evito hablar de…", "I avoid talking about…")],
    },
    {
      icon: "🎲", title: t("El riesgo", "Risk"),
      questions: [
        t("¿Qué riesgo tomaste que tu entorno no entendió?", "What risk did you take that the people around you didn't understand?"),
        t("¿Qué riesgos asumes sin pensarlo cada día?", "What risks do you take every day without thinking?"),
        t("¿Cómo influye tu situación económica en los riesgos que corres?", "How does your financial situation affect the risks you take?"),
        t("¿Qué arriesgarías por un amor o por una amistad?", "What would you risk for love or for a friendship?"),
        t("¿Qué buscan las personas que practican deportes extremos?", "What are people who do extreme sports looking for?"),
      ],
      starters: [t("Me arriesgué a…", "I took the risk of…"), t("Sin pensarlo, cada día…", "Without thinking, every day…"), t("Arriesgaría…", "I would risk…")],
    },
  ],
};
