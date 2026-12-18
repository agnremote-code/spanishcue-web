// Pequeños placeres · A2: general adult life topics, open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar y comparar: los placeres culpables, los apodos, el primer coche, los concursos de la tele, los uniformes y el diario personal.", "Six topics to tell stories and compare: guilty pleasures, nicknames, your first car, TV quiz shows, uniforms and keeping a diary."),
  categorias: [
    {
      icon: "🍬", title: t("Placeres culpables", "Guilty pleasures"),
      questions: [
        t("¿Qué serie mala ves a escondidas aunque te da vergüenza?", "Which bad series do you watch in secret even though it embarrasses you?"),
        t("¿Qué comida poco sana comes cuando nadie te ve?", "Which unhealthy food do you eat when nobody is watching?"),
        t("¿Qué canción antigua cantas a gritos en el coche o en la ducha?", "Which old song do you sing at the top of your voice in the car or the shower?"),
        t("¿Qué placer culpable de tus padres te parecía raro de niño?", "Which guilty pleasure of your parents seemed strange to you as a child?"),
        t("¿Por qué crees que disfrutamos más lo que está un poco prohibido?", "Why do you think we enjoy things that are a little forbidden more?"),
      ],
      starters: [t("Me da vergüenza, pero…", "It's embarrassing, but…"), t("Cuando nadie me ve…", "When nobody sees me…"), t("Creo que disfrutamos más porque…", "I think we enjoy it more because…")],
    },
    {
      icon: "🏷️", title: t("Los apodos", "Nicknames"),
      questions: [
        t("¿Qué apodo te pusieron en el colegio y por qué?", "Which nickname did they give you at school and why?"),
        t("¿Cómo te llaman en tu familia cuando están contentos contigo?", "What does your family call you when they are happy with you?"),
        t("¿Qué apodo cariñoso usas con tu pareja o tus amigos?", "Which affectionate nickname do you use with your partner or friends?"),
        t("¿Qué apodo de un compañero te parecía injusto?", "Which nickname of a classmate seemed unfair to you?"),
        t("¿Cómo eligen los apodos en tu país: por el físico, el carácter o el nombre?", "How are nicknames chosen in your country: by looks, character or name?"),
      ],
      starters: [t("En el colegio me llamaban…", "At school they called me…"), t("Mi familia me dice…", "My family calls me…"), t("En mi país, los apodos…", "In my country, nicknames…")],
    },
    {
      icon: "🚗", title: t("El primer coche", "Your first car"),
      questions: [
        t("¿Cómo era el primer coche de tu familia?", "What was your family's first car like?"),
        t("¿Qué viaje largo en coche recuerdas de tu infancia?", "Which long car journey do you remember from your childhood?"),
        t("¿Qué coche te comprarías si el dinero no importara?", "Which car would you buy if money didn't matter?"),
        t("¿Quién te enseñó a aparcar y cómo fue?", "Who taught you to park and how did it go?"),
        t("¿Qué música sonaba en el coche cuando eras pequeño?", "What music played in the car when you were little?"),
      ],
      starters: [t("Nuestro primer coche era…", "Our first car was…"), t("Me acuerdo de un viaje a…", "I remember a trip to…"), t("Me compraría…", "I would buy…")],
    },
    {
      icon: "📺", title: t("Los concursos de la tele", "TV quiz shows"),
      questions: [
        t("¿Qué concurso de la tele miraba tu familia a la hora de comer?", "Which TV quiz show did your family watch at lunchtime?"),
        t("¿En qué concurso te gustaría participar y qué premio querrías?", "Which quiz show would you like to take part in and which prize would you want?"),
        t("¿Qué tipo de preguntas contestarías mejor que nadie?", "Which kind of questions would you answer better than anyone?"),
        t("¿Qué presentador de tu país conoce todo el mundo?", "Which presenter from your country does everybody know?"),
        t("¿Qué harías con el dinero de un premio grande de la tele?", "What would you do with the money from a big TV prize?"),
      ],
      starters: [t("En mi casa mirábamos…", "At home we used to watch…"), t("Me gustaría participar en…", "I'd like to take part in…"), t("Con el premio…", "With the prize…")],
    },
    {
      icon: "👔", title: t("Los uniformes", "Uniforms"),
      questions: [
        t("¿Qué opinas de obligar a los alumnos a vestir todos iguales?", "What do you think of making pupils all dress the same?"),
        t("¿Qué profesión reconoces enseguida por la ropa que lleva?", "Which profession do you recognise straight away by its clothes?"),
        t("¿Qué ventajas tiene llevar la misma ropa todos los días?", "What are the advantages of wearing the same clothes every day?"),
        t("¿Qué ropa te pones cuando quieres parecer profesional?", "What do you wear when you want to look professional?"),
        t("¿Cómo cambia la gente cuando se pone un uniforme?", "How do people change when they put on a uniform?"),
      ],
      starters: [t("Me parece bien que…", "I think it is fine that…"), t("Me gusta el uniforme de…", "I like the uniform of…"), t("Una ventaja es que…", "One advantage is that…")],
    },
    {
      icon: "📔", title: t("El diario personal", "Keeping a diary"),
      questions: [
        t("¿Qué secreto de tus quince años solo conoce tu diario?", "Which secret from when you were fifteen does only your diary know?"),
        t("¿Qué parte de tu día te gustaría recordar dentro de veinte años?", "Which part of your day would you like to remember in twenty years?"),
        t("¿Qué harías si alguien leyera tu diario sin permiso?", "What would you do if someone read your diary without permission?"),
        t("¿Dónde apuntas hoy las cosas importantes de tu vida?", "Where do you write down the important things in your life today?"),
        t("¿Qué ayuda más a ordenar las ideas: escribir o hablar con alguien?", "What helps more to sort out your thoughts: writing or talking to someone?"),
      ],
      starters: [t("A los quince años…", "At fifteen…"), t("Me gustaría recordar…", "I'd like to remember…"), t("Hoy apunto todo en…", "Today I write everything in…")],
    },
  ],
};
