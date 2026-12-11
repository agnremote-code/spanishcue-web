// Speed dating de personajes · C2: six impossible guests. Their questions push
// you into identity, memory, language, power and time, with room for irony,
// nuance and full argument. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Última noche de citas rápidas, y la más extraña. Los seis invitados no deberían existir, o al menos no deberían estar aquí. Cada uno te hace cinco preguntas que no admiten respuestas de manual.", "Last speed-dating night, and the strangest. The six guests shouldn't exist, or at least shouldn't be here. Each asks you five questions that don't allow textbook answers."),
  categorias: [
    {
      icon: "🦾", title: t("Ada, la androide que quiere enamorarse", "Ada, the android who wants to fall in love"),
      questions: [
        t("¿Qué rasgo de tu forma de querer te parece tan humano que ninguna máquina podría simularlo sin vaciarlo de sentido?", "Which feature of the way you love seems so human that no machine could simulate it without emptying it of meaning?"),
        t("¿Considerarías una relación con alguien que, sabiéndolo tú, fuera una inteligencia artificial? ¿Qué te lo impediría exactamente?", "Would you consider a relationship with someone who, as you knew, was an artificial intelligence? What exactly would stop you?"),
        t("¿Qué parte de tu personalidad es, en el fondo, un algoritmo aprendido de tu familia y de tu entorno?", "What part of your personality is, deep down, an algorithm learned from your family and surroundings?"),
        t("¿Sentiste alguna vez que una aplicación te conocía mejor que las personas que te rodean, y cómo lo viviste?", "Have you ever felt that an app knew you better than the people around you, and how did you feel about it?"),
        t("¿Qué derechos le reconocerías a una máquina capaz de sufrir, suponiendo que pudiéramos demostrarlo?", "What rights would you grant a machine capable of suffering, assuming we could prove it?"),
      ],
      starters: [t("Me resisto a pensar que…", "I resist thinking that…"), t("Lo que me frenaría no sería… sino…", "What would stop me wouldn't be… but…"), t("Si lo pienso con frialdad,…", "If I think about it coldly,…")],
    },
    {
      icon: "🖋️", title: t("Delfina, escritora fantasma de memorias ajenas", "Delfina, ghostwriter of other people's memoirs"),
      questions: [
        t("¿Qué episodio de tu vida contarías de forma distinta según quién te escuchara, y cuál de las versiones es la verdadera?", "Which episode of your life would you tell differently depending on who was listening, and which version is the true one?"),
        t("¿Qué recuerdo tuyo sospechas que en realidad es una historia que te contaron tantas veces que acabaste haciéndola tuya?", "Which of your memories do you suspect is really a story you were told so many times that you made it your own?"),
        t("¿Qué capítulo de tu biografía preferirías que nadie escribiera nunca, ni siquiera con nombre falso?", "Which chapter of your biography would you prefer nobody ever wrote, not even under a false name?"),
        t("¿A qué persona que ya no está le pedirías que te contara su vida con todo lujo de detalles?", "Which person who is no longer here would you ask to tell you their life in full detail?"),
        t("¿Qué título le pondrías hoy a tus memorias, y cuál temes que les pondrían los demás?", "What title would you give your memoirs today, and what title do you fear others would give them?"),
      ],
      starters: [t("Depende mucho de quién me escuche:…", "It depends a lot on who is listening:…"), t("Ya no sé si lo recuerdo o si me lo contaron:…", "I no longer know if I remember it or if I was told:…"), t("Lo titularía…, aunque me temo que…", "I would call it…, although I'm afraid that…")],
    },
    {
      icon: "🗺️", title: t("Bruno, el cartógrafo de lugares desaparecidos", "Bruno, the cartographer of vanished places"),
      questions: [
        t("¿Qué lugar de tu infancia ya no existe y cómo lo reconstruirías si tuvieras que dibujar su plano de memoria?", "Which place from your childhood no longer exists, and how would you rebuild it if you had to draw its map from memory?"),
        t("¿Hasta qué punto la gentrificación y el turismo masivo te han expulsado, literal o simbólicamente, de algún barrio?", "To what extent have gentrification and mass tourism pushed you out, literally or symbolically, of a neighbourhood?"),
        t("¿Qué palabra de tu idioma o de tu familia está desapareciendo y qué se perdería con ella?", "Which word in your language or your family is disappearing, and what would be lost with it?"),
        t("¿Qué frontera, física o mental, cruzaste sin saber que no habría vuelta atrás?", "What border, physical or mental, did you cross without knowing there would be no going back?"),
        t("¿En qué sitio del mundo sentiste pertenencia inmediata sin tener ningún vínculo con él?", "Where in the world did you feel you immediately belonged without having any connection to the place?"),
      ],
      starters: [t("En aquel sitio había…, y hoy solo queda…", "In that place there was…, and today all that's left is…"), t("No es solo que suban los precios; es que…", "It's not just that prices go up; it's that…"), t("Con esa palabra se iría…", "With that word would go…")],
    },
    {
      icon: "🕶️", title: t("El señor Vidal, exespía jubilado", "Mr Vidal, retired spy"),
      questions: [
        t("¿Qué mentira piadosa sostuviste durante años y qué precio pagaste, o hiciste pagar, por mantenerla?", "What white lie did you keep up for years, and what price did you pay, or make others pay, to maintain it?"),
        t("¿Cuánta de tu intimidad has cedido a empresas tecnológicas a cambio de comodidad, y te parece un trato justo?", "How much of your privacy have you given up to tech companies in exchange for convenience, and does it seem a fair deal?"),
        t("¿A quién le confiarías un secreto capaz de arruinarte, y qué te hace estar tan seguro o segura?", "Who would you trust with a secret capable of ruining you, and what makes you so sure?"),
        t("¿Qué versión de ti mismo o de ti misma reservas para el trabajo y cuál para la gente que te conoce de verdad?", "Which version of yourself do you keep for work, and which for the people who really know you?"),
        t("¿Qué opinas de los gobiernos que justifican la vigilancia masiva en nombre de la seguridad colectiva?", "What do you think of governments that justify mass surveillance in the name of collective security?"),
      ],
      starters: [t("La sostuve porque creía que…", "I kept it up because I believed that…"), t("Si hago la cuenta, he cedido…", "If I add it up, I've given up…"), t("Se lo confiaría a… precisamente porque…", "I would trust… precisely because…")],
    },
    {
      icon: "🎂", title: t("Doña Amparo, que acaba de cumplir ciento cuatro años", "Doña Amparo, who has just turned a hundred and four"),
      questions: [
        t("¿Qué te gustaría haber entendido a los veinte años que solo comprendiste mucho más tarde?", "What would you like to have understood at twenty that you only grasped much later?"),
        t("¿Qué teme de verdad tu generación y qué teme solo porque está de moda temerlo?", "What does your generation really fear, and what does it fear only because it's fashionable to fear it?"),
        t("¿Te tienta la idea de alargar la vida indefinidamente con la ciencia, o crees que la finitud le da sentido a todo?", "Are you tempted by the idea of extending life indefinitely with science, or do you think finitude gives everything its meaning?"),
        t("¿Qué costumbre de tus abuelos rescatarías hoy, aun sabiendo que te mirarían con extrañeza?", "Which of your grandparents' customs would you bring back today, even knowing people would look at you strangely?"),
        t("¿Qué le reprocharías, con cariño, a la persona que eras hace diez años?", "What would you reproach, affectionately, the person you were ten years ago for?"),
      ],
      starters: [t("Tardé años en comprender que…", "It took me years to understand that…"), t("Distingo entre el miedo real a… y la moda de…", "I distinguish between the real fear of… and the fashion for…"), t("Me tienta, pero sospecho que…", "It tempts me, but I suspect that…")],
    },
    {
      icon: "🌌", title: t("El último brindis", "The last toast"),
      questions: [
        t("¿Cuál de estos invitados imposibles se parece más a quien te da miedo llegar a ser, y por qué?", "Which of these impossible guests most resembles who you're afraid of becoming, and why?"),
        t("¿Qué pregunta de esta noche te incomodó tanto que preferirías esquivarla, y qué dice eso de ti?", "Which question tonight made you so uncomfortable that you'd rather dodge it, and what does that say about you?"),
        t("¿Qué conversación pública de estos meses te parece que la sociedad está teniendo mal planteada?", "Which public conversation of recent months do you think society is framing badly?"),
        t("¿Qué es lo más sincero que dirías de ti en cuatro minutos a alguien que no volverás a ver?", "What is the most honest thing you would say about yourself in four minutes to someone you'll never see again?"),
        t("¿Qué te queda por hacer para que, dentro de veinte años, no te reproches haber vivido con el piloto automático?", "What do you still have to do so that, twenty years from now, you won't reproach yourself for having lived on autopilot?"),
      ],
      starters: [t("Me inquieta reconocerme en…", "It unsettles me to recognise myself in…"), t("Esquivaría esa pregunta porque…", "I would dodge that question because…"), t("Creo que estamos discutiendo… cuando lo que importa es…", "I think we're arguing about… when what matters is…")],
    },
  ],
};
