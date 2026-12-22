// Gente que deja huella · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir con argumentos: los referentes, los roles de género, la economía colaborativa, el activismo, comer carne y los hijos únicos.", "Six topics to debate with arguments: role models, gender roles, the sharing economy, activism, eating meat and only children."),
  categorias: [
    {
      icon: "🏅", title: t("Los referentes", "Role models"),
      questions: [
        t("¿Qué persona pública influyó en tus decisiones más de lo que te gustaría admitir?", "Which public figure has influenced your decisions more than you would like to admit?"),
        t("¿Qué pasa con tu admiración cuando descubres el lado oscuro de alguien a quien admirabas?", "What happens to your admiration when you discover the dark side of someone you admired?"),
        t("¿Qué referentes les faltan hoy a los adolescentes de tu país?", "Which role models are teenagers in your country missing today?"),
        t("¿Hasta qué punto un deportista o un cantante tiene la obligación de dar ejemplo?", "To what extent does an athlete or a singer have a duty to set an example?"),
        t("¿Quién, sin ser famoso, merecería un homenaje público en tu ciudad?", "Who, without being famous, would deserve a public tribute in your city?"),
      ],
      starters: [t("Me influyó más de lo que…", "It influenced me more than…"), t("Al descubrirlo…", "When I found out…"), t("Merecería un homenaje…", "… would deserve a tribute")],
    },
    {
      icon: "⚖️", title: t("Los roles de género", "Gender roles"),
      questions: [
        t("¿Qué tarea de casa se repartía de forma muy desigual en tu familia cuando eras pequeño?", "Which household chore was shared very unequally in your family when you were little?"),
        t("¿Qué expectativas sobre hombres y mujeres cambiaron más rápido de lo que esperabas?", "Which expectations about men and women changed faster than you expected?"),
        t("¿Qué juguetes o colores te prohibieron, o te regalaron, por ser niño o niña?", "Which toys or colours were you denied, or given, for being a boy or a girl?"),
        t("¿Por qué ciertas profesiones siguen estando asociadas a un solo género?", "Why are certain professions still associated with a single gender?"),
        t("¿Qué ganan los hombres cuando se rompen los estereotipos de lo masculino?", "What do men gain when the stereotypes of masculinity are broken?"),
      ],
      starters: [t("En mi casa se daba por hecho que…", "At home it was taken for granted that…"), t("Cambió muy rápido…", "… changed very fast"), t("Siguen asociadas porque…", "They are still associated because…")],
    },
    {
      icon: "🔑", title: t("La economía colaborativa", "The sharing economy"),
      questions: [
        t("¿Qué experiencia buena o mala tuviste alquilando la casa o el coche de un desconocido?", "What good or bad experience have you had renting a stranger's home or car?"),
        t("¿Quién gana y quién pierde cuando los pisos de un barrio se alquilan a turistas por días?", "Who wins and who loses when the flats in a neighbourhood are rented to tourists by the day?"),
        t("¿Qué opinas de las condiciones de trabajo de los repartidores de las aplicaciones?", "What do you think about the working conditions of app delivery riders?"),
        t("¿Qué compartirías con tus vecinos para gastar menos: herramientas, coche, comida?", "What would you share with your neighbours to spend less: tools, car, food?"),
        t("¿Por qué confiamos en la valoración de un desconocido más que en la de un amigo?", "Why do we trust a stranger's rating more than a friend's opinion?"),
      ],
      starters: [t("Una vez alquilé…", "Once I rented…"), t("Ganan… y pierden…", "… win and … lose"), t("Compartiría…", "I would share…")],
    },
    {
      icon: "✊", title: t("El activismo", "Activism"),
      questions: [
        t("¿Por qué causa saldrías a la calle aunque hiciera frío o lloviera?", "What cause would you take to the streets for, even if it were cold or raining?"),
        t("¿Qué cambio importante de tu país empezó con un grupo pequeño de personas?", "Which important change in your country began with a small group of people?"),
        t("¿Qué valor tiene firmar una petición en internet comparado con manifestarse?", "What is signing an online petition worth compared with demonstrating?"),
        t("¿Cuándo deja el activismo de convencer y empieza a molestar a la gente?", "When does activism stop convincing people and start annoying them?"),
        t("¿Qué haces tú, sin pancartas, para cambiar algo que te parece injusto?", "What do you do, without banners, to change something you find unfair?"),
      ],
      starters: [t("Saldría a la calle por…", "I would take to the streets for…"), t("Todo empezó con…", "It all started with…"), t("Sin pancartas, yo…", "Without banners, I…")],
    },
    {
      icon: "🥩", title: t("Comer carne", "Eating meat"),
      questions: [
        t("¿Qué lugar ocupa la carne en las comidas importantes de tu cultura?", "What place does meat have in the important meals of your culture?"),
        t("¿Qué argumento te haría comer menos carne, o te lo hizo ya?", "Which argument would make you eat less meat, or already did?"),
        t("¿Qué piensas de la carne cultivada en laboratorio?", "What do you think about lab-grown meat?"),
        t("¿Cómo se vive una cena familiar cuando alguien deja de comer carne?", "What is a family dinner like when someone stops eating meat?"),
        t("¿Por qué la comida genera discusiones tan apasionadas como la política?", "Why does food spark arguments as passionate as politics?"),
      ],
      starters: [t("En mi cultura la carne…", "In my culture meat…"), t("Comería menos si…", "I would eat less if…"), t("En mi familia…", "In my family…")],
    },
    {
      icon: "🧒", title: t("Los hijos únicos", "Only children"),
      questions: [
        t("¿Qué ventajas y desventajas ves en crecer sin hermanos?", "What advantages and disadvantages do you see in growing up without siblings?"),
        t("¿Qué tópicos sobre los hijos únicos te parecen falsos?", "Which clichés about only children seem false to you?"),
        t("¿Por qué cada vez más parejas de tu país tienen un solo hijo o ninguno?", "Why do more and more couples in your country have one child or none?"),
        t("¿Cómo influye el lugar que ocupas entre tus hermanos en tu carácter?", "How does your place among your siblings influence your character?"),
        t("¿Qué amigo o primo fue para ti como un hermano elegido?", "Which friend or cousin was like a chosen brother or sister to you?"),
      ],
      starters: [t("Crecer sin hermanos…", "Growing up without siblings…"), t("Es falso que…", "It is false that…"), t("Mi lugar entre hermanos…", "My place among siblings…")],
    },
  ],
};
