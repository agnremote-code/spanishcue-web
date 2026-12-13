// Tradiciones que nadie entiende · A2: the traditions you lived as a child,
// the festivals you saw and the customs that surprised you abroad. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Hoy recuerdas las tradiciones que viviste: las de tu infancia, las fiestas a las que fuiste, las costumbres que te sorprendieron en otro país y las que ya desaparecieron.", "Today you remember the traditions you lived: those of your childhood, the festivals you went to, the customs that surprised you in another country and the ones that have already disappeared."),
  categorias: [
    {
      icon: "🧒", title: t("Las tradiciones de tu infancia", "The traditions of your childhood"),
      questions: [
        t("¿Qué hacía tu familia todos los años y tú no entendías por qué?", "What did your family do every year without you understanding why?"),
        t("¿Qué fiesta esperabas con más ganas cuando eras pequeño o pequeña?", "Which festival did you look forward to most when you were little?"),
        t("¿Qué te regalaban los abuelos en las fechas especiales?", "What did your grandparents give you on special dates?"),
        t("¿Qué cuento, leyenda o personaje de miedo te contaban de niño o niña?", "What scary story, legend or character were you told about as a child?"),
        t("¿Qué ropa especial te ponían para las fiestas y qué pensabas de ella?", "What special clothes did they dress you in for festivals, and what did you think of them?"),
      ],
      starters: [t("Todos los años mi familia…", "Every year my family…"), t("Esperaba con muchas ganas…", "I really looked forward to…"), t("Me contaban que…", "They told me that…")],
    },
    {
      icon: "🎊", title: t("Fiestas que viviste", "Festivals you lived"),
      questions: [
        t("¿Cuál fue la fiesta popular más loca a la que fuiste?", "What was the craziest popular festival you went to?"),
        t("¿Qué carnaval, desfile o procesión viste en directo y qué te impresionó?", "Which carnival, parade or procession did you see live, and what impressed you?"),
        t("¿Qué te pasó en una verbena o una fiesta de pueblo que todavía cuentas?", "What happened to you at a street party or village fiesta that you still tell?"),
        t("¿Con quién fuiste a la última celebración grande de tu ciudad?", "Who did you go with to the last big celebration in your city?"),
        t("¿Qué fiesta de tu país visitaste por primera vez de adulto o adulta?", "Which festival in your country did you visit for the first time as an adult?"),
      ],
      starters: [t("Fui a… con…", "I went to… with…"), t("Me impresionó…", "I was impressed by…"), t("Esa noche pasó algo increíble:…", "That night something incredible happened:…")],
    },
    {
      icon: "🌏", title: t("Sorpresas en otro país", "Surprises in another country"),
      questions: [
        t("¿Qué costumbre local te dejó con la boca abierta al llegar a un lugar extranjero?", "Which local custom left you open-mouthed when you arrived somewhere abroad?"),
        t("¿Qué error cultural cometiste por no conocer las reglas locales?", "What cultural mistake did you make because you didn't know the local rules?"),
        t("¿Qué te explicó una persona local sobre una tradición que no entendías?", "What did a local person explain to you about a tradition you didn't understand?"),
        t("¿Qué hacían en la mesa en otro país que te pareció muy distinto?", "What did people do at the table in another country that seemed very different to you?"),
        t("¿Qué tradición extranjera copiaste cuando volviste a casa?", "Which foreign tradition did you copy when you got back home?"),
      ],
      starters: [t("Me sorprendió que…", "I was surprised that…"), t("No sabía que allí…", "I didn't know that there…"), t("Desde entonces yo también…", "Since then I also…")],
    },
    {
      icon: "🎓", title: t("Momentos que marcan", "Moments that leave a mark"),
      questions: [
        t("¿Cómo celebraste el final del colegio o de tus estudios?", "How did you celebrate finishing school or your studies?"),
        t("¿Qué fiesta de quince años, primera comunión o graduación recuerdas?", "Which quinceañera, first communion or graduation party do you remember?"),
        t("¿Qué te regalaron cuando cumpliste dieciocho años?", "What were you given when you turned eighteen?"),
        t("¿Qué hiciste el día que conseguiste tu primer trabajo?", "What did you do the day you got your first job?"),
        t("¿Qué celebración importante de tu vida no salió como esperabas?", "Which important celebration in your life didn't go as you expected?"),
      ],
      starters: [t("Para celebrarlo…", "To celebrate…"), t("Me regalaron…", "I was given…"), t("No salió como pensaba porque…", "It didn't go as I thought because…")],
    },
    {
      icon: "📺", title: t("Tradiciones de la tele y la radio", "TV and radio traditions"),
      questions: [
        t("¿Qué programa veía toda tu familia junta en una fecha especial?", "Which programme did your whole family watch together on a special date?"),
        t("¿Qué canción sonaba siempre en las fiestas de tu infancia?", "Which song always played at the parties of your childhood?"),
        t("¿Qué anuncio de Navidad o de fiestas recuerdas todavía?", "Which Christmas or holiday advert do you still remember?"),
        t("¿Qué partido o final miraste con tu familia como una tradición?", "Which match or final did you watch with your family as a tradition?"),
        t("¿Qué película ponían en la tele todos los años en las mismas fechas?", "Which film was shown on TV every year on the same dates?"),
      ],
      starters: [t("Toda la familia veía…", "The whole family watched…"), t("Siempre sonaba…", "… always played."), t("Todos los años ponían…", "Every year they showed…")],
    },
    {
      icon: "🕰️", title: t("Lo que se perdió", "What was lost"),
      questions: [
        t("¿Qué tradición de tus abuelos ya no hace nadie en tu familia?", "Which of your grandparents' traditions does nobody in your family do any more?"),
        t("¿Qué costumbre de tu barrio desapareció en los últimos años?", "Which custom in your neighbourhood disappeared in recent years?"),
        t("¿Qué juego de la calle jugaban los niños antes y ahora no se ve?", "What street game did children play before that you don't see now?"),
        t("¿Qué tradición dejaste de hacer y echas de menos?", "Which tradition did you stop doing that you miss?"),
        t("¿Qué celebración de tu ciudad se volvió irreconocible con los años?", "Which celebration in your city became unrecognisable over the years?"),
      ],
      starters: [t("Mis abuelos siempre…", "My grandparents always…"), t("Antes en mi barrio…", "In my neighbourhood we used to…"), t("Echo de menos…", "I miss…")],
    },
  ],
};
