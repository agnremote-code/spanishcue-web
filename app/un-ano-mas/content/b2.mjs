// Un año más · B2: society and personal choices, arguing a point of view. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir: parecer joven, los zoológicos, el cambio de hora, los coches eléctricos, las cámaras en el aula y los niños influencers.", "Six topics for debate: looking young, zoos, the clock change, electric cars, cameras in classrooms and child influencers."),
  categorias: [
    {
      icon: "🪞", title: t("Parecer joven", "Looking young"),
      questions: [
        t("¿Por qué «te ves más joven» se considera siempre un cumplido?", "Why is «you look younger» always considered a compliment?"),
        t("¿Qué presión sienten hombres y mujeres para no aparentar su edad?", "What pressure do men and women feel not to look their age?"),
        t("¿Hasta qué punto la industria de la belleza vive de nuestro miedo a envejecer?", "To what extent does the beauty industry live off our fear of ageing?"),
        t("¿Qué ganaría una sociedad si las canas y las arrugas fueran tendencia?", "What would a society gain if grey hair and wrinkles were trendy?"),
        t("¿Qué cosas solo se entienden de verdad cuando uno deja de ser joven?", "What things are only truly understood once you are no longer young?"),
      ],
      starters: [t("Lo vemos como un cumplido porque…", "We see it as a compliment because…"), t("La industria se aprovecha de…", "The industry takes advantage of…"), t("Una sociedad así…", "A society like that…")],
    },
    {
      icon: "🦒", title: t("Los zoológicos", "Zoos"),
      questions: [
        t("¿Los zoológicos protegen a las especies o solo entretienen al público?", "Do zoos protect species or just entertain the public?"),
        t("¿Qué recuerdas de la primera vez que viste un animal salvaje encerrado?", "What do you remember about the first time you saw a wild animal in captivity?"),
        t("¿Llevarías a tus hijos o sobrinos a un zoo hoy en día?", "Would you take your children or nephews and nieces to a zoo nowadays?"),
        t("¿Qué diferencia moral ves entre un zoo, un acuario y un santuario de animales?", "What moral difference do you see between a zoo, an aquarium and an animal sanctuary?"),
        t("¿Cómo te imaginas los zoológicos dentro de cincuenta años?", "How do you imagine zoos fifty years from now?"),
      ],
      starters: [t("Creo que los zoológicos…", "I think zoos…"), t("La diferencia está en…", "The difference lies in…"), t("Dentro de cincuenta años…", "Fifty years from now…")],
    },
    {
      icon: "🕰️", title: t("El cambio de hora", "The clock change"),
      questions: [
        t("¿Cómo te afecta el cuerpo y el humor cuando adelantan o atrasan el reloj?", "How do your body and mood react when the clocks go forward or back?"),
        t("¿Tiene sentido seguir cambiando la hora dos veces al año?", "Does it make sense to keep changing the clocks twice a year?"),
        t("¿Preferirías vivir con más luz por la mañana o por la tarde?", "Would you rather live with more light in the morning or in the evening?"),
        t("¿Qué huso horario elegirías para tu país si tuvieras que votarlo mañana?", "Which time zone would you choose for your country if you had to vote on it tomorrow?"),
        t("¿Cómo cambian los horarios de comer y dormir la vida social de un país?", "How do meal and sleep times shape a country's social life?"),
      ],
      starters: [t("Cuando cambian la hora, yo…", "When the clocks change, I…"), t("Prefiero la luz…", "I prefer light…"), t("Yo votaría por…", "I would vote for…")],
    },
    {
      icon: "🔌", title: t("Los coches eléctricos", "Electric cars"),
      questions: [
        t("¿Los coches eléctricos son una solución real o solo trasladan el problema a otro lugar?", "Are electric cars a real solution or do they just move the problem elsewhere?"),
        t("¿Qué te frenaría a comprar un coche eléctrico mañana mismo?", "What would stop you from buying an electric car tomorrow?"),
        t("¿Debería prohibirse vender coches de gasolina a partir de una fecha?", "Should selling petrol cars be banned from a certain date?"),
        t("¿Qué echarían de menos los amantes de los coches si todos fueran silenciosos?", "What would car lovers miss if every car were silent?"),
        t("¿Qué opinas de que las ayudas para coches eléctricos las disfruten sobre todo quienes más ganan?", "What do you think of subsidies for electric cars mostly benefiting the highest earners?"),
      ],
      starters: [t("Me frenaría…", "What would stop me is…"), t("Prohibirlo sería…", "Banning it would be…"), t("No me parece justo porque…", "It doesn't seem fair to me because…")],
    },
    {
      icon: "📹", title: t("Las cámaras en el aula", "Cameras in classrooms"),
      questions: [
        t("¿Instalarías cámaras en las aulas para proteger a alumnos y profesores?", "Would you install cameras in classrooms to protect students and teachers?"),
        t("¿Cómo cambiaría la forma de enseñar si cada clase quedara grabada?", "How would teaching change if every class were recorded?"),
        t("¿Qué derecho tienen los padres a ver lo que pasa dentro de un aula?", "What right do parents have to see what happens inside a classroom?"),
        t("¿Qué se perdería de la confianza entre alumno y maestro con una lente siempre encendida?", "What would be lost in the trust between student and teacher with a lens always switched on?"),
        t("¿Te habrías comportado distinto en el colegio con una cámara mirándote?", "Would you have behaved differently at school with a camera watching you?"),
      ],
      starters: [t("Yo las instalaría si…", "I'd install them if…"), t("Los profesores enseñarían…", "Teachers would teach…"), t("Se perdería…", "What would be lost is…")],
    },
    {
      icon: "🤳", title: t("Los niños influencers", "Child influencers"),
      questions: [
        t("¿Debería haber leyes que protejan el dinero que ganan los niños en las redes?", "Should there be laws to protect the money children earn on social media?"),
        t("¿Qué pierde un niño cuando su infancia se convierte en contenido?", "What does a child lose when their childhood becomes content?"),
        t("¿Subir fotos de tus hijos a internet es compartir o exponerlos?", "Is posting photos of your children online sharing or exposing them?"),
        t("¿Qué le dirías a unos padres que viven de los vídeos de su hija de ocho años?", "What would you say to parents who make a living from their eight-year-old daughter's videos?"),
        t("¿Cómo reaccionarán esos niños cuando de adultos encuentren sus vídeos?", "How will those children react when they find their videos as adults?"),
      ],
      starters: [t("Debería haber una ley que…", "There should be a law that…"), t("Un niño así pierde…", "A child like that loses…"), t("Les diría que…", "I'd tell them that…")],
    },
  ],
};
