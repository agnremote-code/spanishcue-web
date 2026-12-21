// Con el tiempo · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para argumentar y matizar: la madurez, la intuición, el patrimonio, las segundas partes, el reloj biológico y la obediencia.", "Six topics to argue and nuance: maturity, intuition, heritage, sequels and remakes, the biological clock and obedience."),
  categorias: [
    {
      icon: "🕰️", title: t("La madurez", "Maturity"),
      questions: [
        t("¿Qué decisión te hizo sentir adulto de verdad, más allá de la edad?", "Which decision made you feel truly adult, beyond your age?"),
        t("¿Qué crítica que te molestó de joven hoy reconoces como justa?", "Which criticism that bothered you when young do you now recognise as fair?"),
        t("¿Qué señales muestran que alguien ha madurado, aunque sea joven?", "Which signs show that someone has matured, even if they are young?"),
        t("¿Qué parte de tu forma de ser crees que no va a cambiar nunca?", "Which part of your personality do you think will never change?"),
        t("¿Por qué algunas personas se vuelven más tolerantes con los años y otras más rígidas?", "Why do some people become more tolerant with age and others more rigid?"),
      ],
      starters: [t("Me sentía adulto cuando…", "I felt adult when…"), t("Antes pensaba que…, ahora…", "I used to think that…, now…"), t("Se nota que alguien ha madurado cuando…", "You can tell someone has matured when…")],
    },
    {
      icon: "🧭", title: t("La intuición", "Intuition"),
      questions: [
        t("¿Qué corazonada tuya resultó acertada contra toda lógica?", "Which hunch of yours turned out right against all logic?"),
        t("¿En qué decisiones confías más en el instinto que en los datos?", "In which decisions do you trust your instinct more than data?"),
        t("¿Qué te dice tu intuición cuando conoces a alguien por primera vez?", "What does your intuition tell you when you meet someone for the first time?"),
        t("¿Hasta qué punto la intuición es experiencia acumulada que no sabemos explicar?", "To what extent is intuition accumulated experience we cannot explain?"),
        t("¿Qué riesgos tiene contratar o elegir pareja guiándose por el olfato?", "What risks are there in hiring someone or choosing a partner by gut feeling?"),
      ],
      starters: [t("Tuve la corazonada de que…", "I had a hunch that…"), t("Confío en mi instinto cuando…", "I trust my instinct when…"), t("El riesgo es que…", "The risk is that…")],
    },
    {
      icon: "🏛️", title: t("El patrimonio", "Heritage"),
      questions: [
        t("¿Qué edificio antiguo de tu ciudad defenderías si quisieran derribarlo?", "Which old building in your city would you defend if they wanted to knock it down?"),
        t("¿Quién debería pagar la conservación de los monumentos: el Estado, los turistas o los vecinos?", "Who should pay to preserve monuments: the state, tourists or local residents?"),
        t("¿Qué se pierde cuando un barrio histórico se llena de tiendas de cadena?", "What is lost when a historic district fills with chain stores?"),
        t("¿Qué tradición inmaterial de tu país merece protegerse como un monumento?", "Which intangible tradition in your country deserves protection like a monument?"),
        t("¿Cuándo está justificado reconstruir una ruina en lugar de dejarla como está?", "When is it justified to rebuild a ruin instead of leaving it as it is?"),
      ],
      starters: [t("Yo defendería…", "I would defend…"), t("Creo que debería pagar…", "I think … should pay."), t("Se pierde…", "What is lost is…")],
    },
    {
      icon: "🎬", title: t("Las segundas partes", "Sequels and remakes"),
      questions: [
        t("¿Qué secuela o remake te pareció mejor que la obra original?", "Which sequel or remake did you think was better than the original?"),
        t("¿Por qué la industria del entretenimiento recicla tanto el pasado?", "Why does the entertainment industry recycle the past so much?"),
        t("¿Qué libro o película de tu juventud no te atreves a volver a ver por miedo a decepcionarte?", "Which book or film from your youth do you not dare revisit for fear of disappointment?"),
        t("¿Qué opinas de los grupos de música que vuelven a juntarse después de veinte años?", "What do you think of bands that get back together after twenty years?"),
        t("¿Qué historia de tu vida merecería una segunda parte?", "Which story from your life would deserve a sequel?"),
      ],
      starters: [t("Me gustó más…", "I liked … more."), t("Recicla el pasado porque…", "It recycles the past because…"), t("No me atrevo a volver a ver…", "I do not dare watch … again.")],
    },
    {
      icon: "⏳", title: t("El reloj biológico", "The biological clock"),
      questions: [
        t("¿Qué presión social sobre la edad sientes o sentiste alrededor de los treinta?", "What social pressure about age do you feel, or did you feel, around thirty?"),
        t("¿Qué metas se supone que hay que alcanzar antes de cierta edad y quién lo decide?", "Which goals are you supposed to reach before a certain age, and who decides that?"),
        t("¿Qué opinas de las personas que empiezan una carrera nueva a los cincuenta?", "What do you think of people who start a new career at fifty?"),
        t("¿Cómo ha cambiado en tu país la edad a la que la gente se independiza?", "How has the age at which people leave home changed in your country?"),
        t("¿Qué ventajas tiene llegar tarde a ciertas etapas de la vida?", "What advantages are there in reaching certain stages of life late?"),
      ],
      starters: [t("Noto la presión de…", "I notice the pressure to…"), t("Me parece admirable que…", "I find it admirable that…"), t("En mi país la gente se independiza…", "In my country people leave home…")],
    },
    {
      icon: "🚦", title: t("La obediencia", "Obedience"),
      questions: [
        t("¿Qué norma absurda cumpliste sin protestar y por qué?", "Which absurd rule did you follow without protesting, and why?"),
        t("¿Qué te enseñaron en casa sobre obedecer a los mayores?", "What were you taught at home about obeying adults?"),
        t("¿En qué casos es más valiente desobedecer que obedecer?", "In which cases is it braver to disobey than to obey?"),
        t("¿Por qué tanta gente sigue órdenes injustas en el trabajo?", "Why do so many people follow unfair orders at work?"),
        t("¿Qué regla de tu país te parece imposible de cumplir?", "Which rule in your country seems impossible to follow?"),
      ],
      starters: [t("Una vez cumplimos la norma de…", "Once we followed the rule of…"), t("En casa me enseñaron que…", "At home I was taught that…"), t("Es más valiente desobedecer cuando…", "It is braver to disobey when…")],
    },
  ],
};
