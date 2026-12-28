// Encrucijadas · A2: general adult life topics, experiences and simple opinions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis caminos para contar y opinar: elegir qué estudiar, las bromas, atender al público, los viajes de trabajo, los cambios de look y los niños de la familia.", "Six paths to tell stories and give opinions: choosing what to study, jokes and pranks, dealing with the public, work trips, makeovers and the children in your family."),
  categorias: [
    {
      icon: "🎓", title: t("Elegir qué estudiar", "Choosing what to study"),
      questions: [
        t("¿Cómo decidiste qué estudiar después del colegio?", "How did you decide what to study after school?"),
        t("¿Quién influyó más en esa elección: tu familia, tus amigos o tú?", "Who influenced that choice the most: your family, your friends or you?"),
        t("¿Qué carrera o curso empezarías hoy si tuvieras tiempo?", "Which degree or course would you start today if you had time?"),
        t("¿Qué consejo le darías a un chico de diecisiete años que no sabe qué estudiar?", "What advice would you give a seventeen-year-old who doesn't know what to study?"),
        t("¿Qué asignatura odiabas y hoy te parece útil?", "Which subject did you hate that now seems useful to you?"),
      ],
      starters: [t("La razón fue…", "The reason was…"), t("Hoy empezaría…", "Today I would start…"), t("Le diría que…", "I would tell them that…")],
    },
    {
      icon: "🤡", title: t("Las bromas", "Jokes and pranks"),
      questions: [
        t("¿Qué broma te hicieron que todavía cuentas en las cenas?", "Which prank played on you do you still tell at dinners?"),
        t("¿Con qué amigo o familiar te ríes hasta llorar?", "Which friend or relative makes you laugh until you cry?"),
        t("¿Dónde está el límite entre una broma y una falta de respeto?", "Where is the line between a joke and disrespect?"),
        t("¿Qué broma hiciste que salió mal?", "Which prank did you play that went wrong?"),
        t("¿De qué temas no te gusta que la gente haga chistes?", "Which topics don't you like people joking about?"),
      ],
      starters: [t("Una vez me hicieron…", "Once someone played…"), t("Para mí, el límite es…", "For me, the line is…"), t("Salió mal porque…", "It went wrong because…")],
    },
    {
      icon: "🛎️", title: t("Atender al público", "Dealing with the public"),
      questions: [
        t("¿Qué trabajo de cara al público hiciste alguna vez?", "Which job dealing with the public have you ever done?"),
        t("¿Qué cliente o paciente difícil recuerdas?", "Which difficult customer or patient do you remember?"),
        t("¿Qué hace que un camarero o un dependiente te caiga bien?", "What makes you like a waiter or a shop assistant?"),
        t("¿Cómo reaccionas cuando alguien te atiende de mal humor?", "How do you react when someone serves you in a bad mood?"),
        t("¿Qué trabajo de atención al público te parece el más duro?", "Which customer-facing job seems the hardest to you?"),
      ],
      starters: [t("Trabajé en…", "I worked in…"), t("Me cae bien cuando…", "I like them when…"), t("El más duro es…", "The hardest is…")],
    },
    {
      icon: "💼", title: t("Los viajes de trabajo", "Work trips"),
      questions: [
        t("¿Qué viaje por trabajo o por estudios hiciste?", "Which trip did you take for work or studies?"),
        t("¿Qué cosa nunca falta en tu maleta de trabajo?", "What is never missing from your work suitcase?"),
        t("¿Qué es lo peor de dormir en un hotel solo?", "What is the worst thing about sleeping alone in a hotel?"),
        t("¿Qué ciudad conociste gracias a un viaje de trabajo?", "Which city did you get to know thanks to a work trip?"),
        t("¿Te gustaría un trabajo con muchos viajes o prefieres quedarte cerca de casa?", "Would you like a job with lots of travel or do you prefer to stay close to home?"),
      ],
      starters: [t("Viajé a … por…", "I travelled to … for…"), t("Siempre llevo…", "I always pack…"), t("Prefiero … porque…", "I prefer … because…")],
    },
    {
      icon: "💇", title: t("Los cambios de look", "Makeovers"),
      questions: [
        t("¿Cuál fue tu cambio de look más radical?", "What was your most radical change of look?"),
        t("¿Qué dijo la gente cuando te vio con ese look nuevo?", "What did people say when they saw your new look?"),
        t("¿Qué peinado o ropa de tus fotos antiguas te da vergüenza hoy?", "Which hairstyle or clothes in your old photos embarrass you today?"),
        t("¿Por qué crees que la gente cambia de look después de una ruptura?", "Why do you think people change their look after a break-up?"),
        t("¿Qué cambio de imagen te atreverías a probar este año?", "Which change of image would you dare to try this year?"),
      ],
      starters: [t("Una vez me corté…", "Once I cut…"), t("Me da vergüenza…", "I'm embarrassed by…"), t("Me atrevería a…", "I would dare to…")],
    },
    {
      icon: "🧸", title: t("Los niños de la familia", "The children in your family"),
      questions: [
        t("¿Qué niño de tu familia te hace reír con sus ocurrencias?", "Which child in your family makes you laugh with the things they come out with?"),
        t("¿Qué juegas con tus sobrinos o con los hijos de tus amigos?", "What do you play with your nieces and nephews or your friends' children?"),
        t("¿Qué cosa te enseñó un niño a ti?", "What has a child taught you?"),
        t("¿Qué regalo le hiciste a un niño que fue un éxito?", "Which present you gave a child was a hit?"),
        t("¿En qué se diferencia la infancia de los niños de tu familia de la tuya?", "How is the childhood of the children in your family different from yours?"),
      ],
      starters: [t("Mi sobrino…", "My nephew…"), t("Me enseñó que…", "They taught me that…"), t("Fue un éxito porque…", "It was a hit because…")],
    },
  ],
};
