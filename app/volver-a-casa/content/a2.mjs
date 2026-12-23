// Volver a casa · A2: general life topics, personal experiences and simple opinions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis destinos para contar experiencias: volver a donde creciste, los atascos, llamar o escribir, pedir comida a domicilio, los tatuajes y el dinero en efectivo.", "Six destinations to share experiences: going back to where you grew up, traffic jams, calling or texting, ordering food delivery, tattoos and cash."),
  categorias: [
    {
      icon: "🧳", title: t("Volver a donde creciste", "Going back to where you grew up"),
      questions: [
        t("¿Qué cambió más en tu pueblo o barrio desde que te fuiste?", "What has changed the most in your town or neighbourhood since you left?"),
        t("¿Qué tienda de tu infancia sigue abierta todavía?", "Which shop from your childhood is still open?"),
        t("¿Con quién te encuentras siempre por casualidad cuando vuelves?", "Who do you always bump into when you go back?"),
        t("¿Qué es lo primero que comes cuando regresas allí?", "What's the first thing you eat when you go back there?"),
        t("¿Cómo te sientes al dormir otra vez en tu cama de adolescente?", "How do you feel sleeping again in your teenage bed?"),
      ],
      starters: [t("Lo que más cambió es…", "What changed the most is…"), t("Siempre me encuentro con…", "I always bump into…"), t("Me siento…", "I feel…")],
    },
    {
      icon: "🚗", title: t("Los atascos", "Traffic jams"),
      questions: [
        t("¿Qué haces para no aburrirte en un atasco?", "What do you do so you don't get bored in a traffic jam?"),
        t("¿Cuál fue el peor atasco de tu vida y adónde ibas?", "What was the worst traffic jam of your life and where were you going?"),
        t("¿Cómo cambia tu humor después de una hora parado en la carretera?", "How does your mood change after an hour stuck on the road?"),
        t("¿Qué hora del día evitas para no quedarte atrapado en el tráfico?", "What time of day do you avoid so you don't get stuck in traffic?"),
        t("¿Qué solución propones para los atascos de tu ciudad?", "What solution do you suggest for the traffic jams in your city?"),
      ],
      starters: [t("En un atasco yo…", "In a traffic jam I…"), t("El peor fue…", "The worst one was…"), t("Yo propongo…", "I suggest…")],
    },
    {
      icon: "📞", title: t("Llamar o escribir", "Calling or texting"),
      questions: [
        t("¿A quién prefieres llamar en lugar de mandarle un mensaje?", "Who do you prefer to call instead of sending a message?"),
        t("¿Qué sientes cuando suena el teléfono y no esperas ninguna llamada?", "How do you feel when the phone rings and you aren't expecting any call?"),
        t("¿Cuánto tiempo puedes hablar por teléfono con tu mejor amigo?", "How long can you talk on the phone with your best friend?"),
        t("¿Qué noticias importantes das solo en persona?", "What important news do you only give in person?"),
        t("¿Por qué crees que los jóvenes ya casi no llaman?", "Why do you think young people hardly call anymore?"),
      ],
      starters: [t("Prefiero llamar a…", "I prefer to call…"), t("Cuando suena, siento…", "When it rings, I feel…"), t("Creo que los jóvenes…", "I think young people…")],
    },
    {
      icon: "🛵", title: t("Pedir comida a domicilio", "Ordering food delivery"),
      questions: [
        t("¿Qué pides a domicilio cuando estás muy cansado?", "What do you order for delivery when you are very tired?"),
        t("¿Qué aplicación de comida tienes en la primera pantalla del móvil?", "Which food app do you have on the first screen of your phone?"),
        t("¿Qué opinas de los repartidores que trabajan bajo la lluvia?", "What do you think about delivery riders who work in the rain?"),
        t("¿Qué plato pediste una vez y llegó frío o equivocado?", "Which dish did you order once that arrived cold or wrong?"),
        t("¿Qué ahorras y qué pierdes cuando no cocinas?", "What do you save and what do you lose when you don't cook?"),
      ],
      starters: [t("Cuando estoy cansado, pido…", "When I'm tired, I order…"), t("Una vez llegó…", "Once … arrived"), t("Pienso que los repartidores…", "I think delivery riders…")],
    },
    {
      icon: "🖋️", title: t("Los tatuajes", "Tattoos"),
      questions: [
        t("¿Qué tatuaje te harías si fuera gratis?", "Which tattoo would you get if it were free?"),
        t("¿Qué pensaba tu familia de los tatuajes cuando eras adolescente?", "What did your family think of tattoos when you were a teenager?"),
        t("¿En qué parte del cuerpo nunca te tatuarías?", "Where on your body would you never get a tattoo?"),
        t("¿Qué historia hay detrás del tatuaje de alguien que conoces?", "What story is behind the tattoo of someone you know?"),
        t("¿Cómo ves a un médico o un profesor con los brazos tatuados?", "How do you see a doctor or teacher with tattooed arms?"),
      ],
      starters: [t("Me haría…", "I would get…"), t("Mi familia pensaba que…", "My family thought that…"), t("Conozco a alguien que…", "I know someone who…")],
    },
    {
      icon: "💵", title: t("El dinero en efectivo", "Cash"),
      questions: [
        t("¿Cuánto dinero en efectivo llevas normalmente en la cartera?", "How much cash do you usually carry in your wallet?"),
        t("¿Dónde todavía tienes que pagar con billetes y monedas?", "Where do you still have to pay with notes and coins?"),
        t("¿Qué pasaría si mañana desaparecieran las tarjetas?", "What would happen if cards disappeared tomorrow?"),
        t("¿Controlas mejor tus gastos con efectivo o con el móvil?", "Do you control your spending better with cash or with your phone?"),
        t("¿Qué persona mayor de tu familia guarda dinero en casa?", "Which older person in your family keeps money at home?"),
      ],
      starters: [t("Normalmente llevo…", "I usually carry…"), t("Todavía pago en efectivo en…", "I still pay cash at…"), t("Controlo mejor con…", "I control it better with…")],
    },
  ],
};
