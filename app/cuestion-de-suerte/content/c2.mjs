// Cuestión de suerte · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta: el destino, el sentido del trabajo, la autenticidad, los secretos de familia, los límites de la ciencia y la muerte digna.", "Six topics to think aloud about: fate, the meaning of work, authenticity, family secrets, the limits of science and dying with dignity."),
  categorias: [
    {
      icon: "🍀", title: t("El destino", "Fate"),
      questions: [
        t("¿Qué nos consuela más: pensar que todo estaba escrito o que todo pudo ser distinto?", "What comforts us more: thinking that everything was written or that everything could have been different?"),
        t("¿Qué parte de tu biografía atribuyes a la fortuna y cuál a tus decisiones?", "Which part of your life story do you put down to fortune and which to your decisions?"),
        t("¿Cómo cambia nuestra idea del mérito si aceptamos que el talento también es suerte?", "How does our idea of merit change if we accept that talent is also luck?"),
        t("¿Por qué tantas culturas inventaron oráculos, cartas y horóscopos para leer el futuro?", "Why did so many cultures invent oracles, cards and horoscopes to read the future?"),
        t("¿Qué golpe de mala suerte acabó siendo, con los años, lo mejor que te pasó?", "Which stroke of bad luck turned out, over the years, to be the best thing that happened to you?"),
      ],
      starters: [t("Me consuela más pensar que…", "It comforts me more to think that…"), t("Se lo atribuyo a…", "I put it down to…"), t("Con los años he entendido que…", "Over the years I understood that…")],
    },
    {
      icon: "⚙️", title: t("El sentido del trabajo", "The meaning of work"),
      questions: [
        t("¿Seguirías trabajando si tuvieras la vida resuelta económicamente?", "Would you keep working if you were financially set for life?"),
        t("¿En qué medida tu empleo forma parte de tu identidad?", "To what extent is your job part of your identity?"),
        t("¿Qué empleo considerado inútil aporta, en realidad, algo valioso?", "Which job considered useless actually contributes something valuable?"),
        t("¿Qué perderíamos como sociedad si las máquinas hicieran casi todo el trabajo?", "What would we lose as a society if machines did almost all the work?"),
        t("¿Qué ética del esfuerzo heredaste y cuál decidiste abandonar?", "Which work ethic did you inherit and which did you decide to leave behind?"),
      ],
      starters: [t("Seguiría trabajando porque…", "I would keep working because…"), t("Mi trabajo define…", "My work defines…"), t("Heredé la idea de que…", "I inherited the idea that…")],
    },
    {
      icon: "🎭", title: t("La autenticidad", "Authenticity"),
      questions: [
        t("¿Existe un yo auténtico o somos un poco distintos con cada persona?", "Is there an authentic self or are we a little different with each person?"),
        t("¿Qué máscara social usas sin darte cuenta en el trabajo?", "Which social mask do you wear at work without realising?"),
        t("¿Cuándo ser fiel a uno mismo se convierte en una excusa para no cambiar?", "When does being true to yourself become an excuse not to change?"),
        t("¿Por qué valoramos tanto lo artesanal y lo original en una época de copias?", "Why do we value the handmade and the original so much in an age of copies?"),
        t("¿Qué persona te parece auténtica de verdad y en qué se nota?", "Which person seems truly authentic to you and how does it show?"),
      ],
      starters: [t("Creo que somos…", "I think we are…"), t("En el trabajo suelo…", "At work I tend to…"), t("Se nota en…", "It shows in…")],
    },
    {
      icon: "🗝️", title: t("Los secretos de familia", "Family secrets"),
      questions: [
        t("¿Tienen los hijos derecho a conocer todos los secretos de sus padres?", "Do children have the right to know all of their parents' secrets?"),
        t("¿Qué silencio familiar se rompe por fin cuando cambia una generación?", "Which family silence finally breaks when a generation changes?"),
        t("¿Puede un secreto proteger a una familia más que la verdad?", "Can a secret protect a family more than the truth?"),
        t("¿Qué revelaron las pruebas de ADN baratas sobre las familias de hoy?", "What have cheap DNA tests revealed about today's families?"),
        t("¿Qué historia de tus antepasados te gustaría reconstruir y por dónde empezarías?", "Which story of your ancestors would you like to piece together and where would you start?"),
      ],
      starters: [t("Creo que tienen derecho a…", "I think they have the right to…"), t("A veces el silencio…", "Sometimes silence…"), t("Empezaría por…", "I would start with…")],
    },
    {
      icon: "🔬", title: t("Los límites de la ciencia", "The limits of science"),
      questions: [
        t("¿Debería haber investigaciones prohibidas aunque prometan grandes avances?", "Should some research be forbidden even if it promises great advances?"),
        t("¿Qué pregunta humana crees que la ciencia nunca podrá responder?", "Which human question do you think science will never be able to answer?"),
        t("¿Quién debería decidir qué se investiga: los científicos, los gobiernos o los ciudadanos?", "Who should decide what gets researched: scientists, governments or citizens?"),
        t("¿Por qué crece la desconfianza en los expertos justo cuando más sabemos?", "Why is distrust of experts growing just when we know the most?"),
        t("¿Editarías los genes de tus hijos para evitarles una enfermedad grave?", "Would you edit your children's genes to spare them a serious illness?"),
      ],
      starters: [t("Pondría un límite en…", "I would draw a line at…"), t("La ciencia nunca podrá…", "Science will never be able to…"), t("Debería decidir…", "… should decide.")],
    },
    {
      icon: "🕊️", title: t("La muerte digna", "Dying with dignity"),
      questions: [
        t("¿A quién corresponde decidir cuándo termina una vida?", "Who is entitled to decide when a life ends?"),
        t("¿Qué entiendes tú por morir con dignidad?", "What do you understand by dying with dignity?"),
        t("¿Por qué evitamos hablar de la muerte en las comidas familiares?", "Why do we avoid talking about death at family meals?"),
        t("¿Qué deberían decidir las personas en vida para no dejar la carga a su familia?", "What should people decide while alive so as not to leave the burden to their family?"),
        t("¿Qué huella te gustaría dejar en la memoria de quienes te sobrevivan?", "What mark would you like to leave in the memory of those who outlive you?"),
      ],
      starters: [t("La última palabra la tiene…", "The last word belongs to…"), t("Para mí, morir con dignidad es…", "For me, dying with dignity is…"), t("Me gustaría que me recordaran…", "I would like to be remembered…")],
    },
  ],
};
