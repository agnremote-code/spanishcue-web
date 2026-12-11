// El día que todo salió mal · A2: real stories of days that went wrong, told
// in the past, with a laugh at the end. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Todos tenemos un día que salió fatal y que hoy contamos riéndonos. Elige una categoría, recuerda tu desastre y cuéntalo: qué pasó, qué hiciste y cómo terminó.", "We all have a day that went terribly and that we laugh about today. Choose a category, remember your disaster and tell it: what happened, what you did and how it ended."),
  categorias: [
    {
      icon: "🙈", title: t("El ridículo en público", "Embarrassing yourself in public"),
      questions: [
        t("¿Cuál fue el momento más vergonzoso que viviste delante de mucha gente?", "What was the most embarrassing moment you lived through in front of lots of people?"),
        t("¿Qué dijiste en voz alta pensando que nadie te escuchaba?", "What did you say out loud thinking nobody could hear you?"),
        t("¿A quién saludaste por error en la calle creyendo que era otra persona?", "Who did you greet by mistake in the street thinking they were someone else?"),
        t("¿Qué te pasó con la ropa en el peor momento posible?", "What happened to your clothes at the worst possible moment?"),
        t("¿Qué audio o foto llegó al grupo de la familia por error?", "What voice message or photo reached the family group by mistake?"),
      ],
      starters: [t("Fue horrible porque…", "It was awful because…"), t("Todo el mundo me miró cuando…", "Everyone looked at me when…"), t("Al final nos reímos porque…", "In the end we laughed because…")],
    },
    {
      icon: "🧳", title: t("Viajes desastrosos", "Disastrous trips"),
      questions: [
        t("¿Qué viaje empezó mal desde el primer minuto?", "Which trip started badly from the very first minute?"),
        t("¿Qué perdió tu maleta, o qué perdió la aerolínea de tu maleta?", "What did your suitcase lose, or what did the airline lose of your suitcase?"),
        t("¿En qué ciudad te perdiste sin mapa y sin batería?", "In which city did you get lost with no map and no battery?"),
        t("¿Qué hotel o apartamento no se parecía nada a las fotos?", "Which hotel or flat looked nothing like the photos?"),
        t("¿Qué parte de ese viaje terrible hoy recuerdas con cariño?", "What part of that terrible trip do you remember fondly today?"),
      ],
      starters: [t("Desde el principio…", "From the start…"), t("Cuando llegamos, vimos que…", "When we arrived, we saw that…"), t("Lo mejor fue que…", "The best part was that…")],
    },
    {
      icon: "🆕", title: t("El primer día", "The first day"),
      questions: [
        t("¿Qué desastre ocurrió en tu estreno en un puesto de trabajo?", "What disaster happened on your first day in a job?"),
        t("¿Cómo fue tu primer día en un colegio o una universidad nueva?", "What was your first day at a new school or university like?"),
        t("¿Qué error cometiste por no conocer las reglas del lugar?", "What mistake did you make because you didn't know the rules of the place?"),
        t("¿Quién te salvó en un primer día difícil y cómo?", "Who saved you on a difficult first day, and how?"),
        t("¿Qué pensaste al volver a casa después de aquel primer día?", "What did you think when you got home after that first day?"),
      ],
      starters: [t("El primer día…", "On the first day…"), t("No sabía que…", "I didn't know that…"), t("Por suerte, una compañera o un compañero…", "Luckily, a classmate or co-worker…")],
    },
    {
      icon: "💔", title: t("Citas que salieron mal", "Dates that went wrong"),
      questions: [
        t("¿Qué cita romántica o de amistad fue un desastre total?", "Which romantic date or meet-up with a friend was a total disaster?"),
        t("¿Qué frase o gesto de tu cita te dejó con la boca abierta?", "What phrase or gesture from your date left you open-mouthed?"),
        t("¿Qué plan perfecto se arruinó por el tiempo, el tráfico o la mala suerte?", "What perfect plan was ruined by the weather, the traffic or bad luck?"),
        t("¿Qué regalo diste o recibiste que fue un error?", "What present did you give or receive that was a mistake?"),
        t("¿Qué excusa inventaste para escapar de una cita aburrida?", "What excuse did you invent to escape from a boring date?"),
      ],
      starters: [t("Todo iba bien hasta que…", "Everything was going well until…"), t("No me lo podía creer:…", "I couldn't believe it:…"), t("Inventé que…", "I made up that…")],
    },
    {
      icon: "🏠", title: t("Desastres en casa", "Disasters at home"),
      questions: [
        t("¿Qué cosa de tu casa rompiste justo antes de una visita importante?", "What did you break at home just before an important visit?"),
        t("¿Qué pasó el día que se inundó el baño o la cocina?", "What happened the day the bathroom or kitchen flooded?"),
        t("¿Qué electrodoméstico murió en el peor momento?", "Which appliance died at the worst moment?"),
        t("¿Qué intentaste arreglar tú y terminó peor?", "What did you try to fix yourself that ended up worse?"),
        t("¿Qué problema con un vecino o un compañero de piso no olvidas?", "What problem with a neighbour or flatmate can't you forget?"),
      ],
      starters: [t("Justo ese día…", "That very day…"), t("Intenté arreglarlo, pero…", "I tried to fix it, but…"), t("Al final tuvimos que…", "In the end we had to…")],
    },
    {
      icon: "🌅", title: t("Al día siguiente", "The next day"),
      questions: [
        t("¿Qué aprendiste de tu peor día del año pasado?", "What did you learn from your worst day last year?"),
        t("¿Quién te ayudó a reírte de un desastre tuyo?", "Who helped you laugh at one of your disasters?"),
        t("¿Qué día terrible terminó con una sorpresa buena?", "Which terrible day ended with a good surprise?"),
        t("¿Qué haces ahora para que no te pase lo mismo otra vez?", "What do you do now so that the same thing doesn't happen to you again?"),
        t("¿Qué historia de desastre cuentas siempre en las fiestas?", "What disaster story do you always tell at parties?"),
      ],
      starters: [t("Desde ese día sé que…", "Since that day I know that…"), t("Ahora siempre…", "Now I always…"), t("Siempre cuento la vez que…", "I always tell about the time…")],
    },
  ],
};
