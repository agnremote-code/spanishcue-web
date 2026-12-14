// La ruleta de tu vida · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Raíces, cuidados, libertad, deseo, pérdidas y sorpresa: la ruleta lanza temas de fondo para reflexionar, matizar y contar con detalle.", "Roots, care, freedom, desire, loss and surprise: the wheel throws out deep topics to reflect, add nuance and tell in detail."),
  categorias: [
    {
      icon: "🌳", title: t("Raíces", "Roots"),
      questions: [
        t("¿Qué historia familiar explica algo de tu carácter?", "Which family story explains something about your character?"),
        t("¿Hasta qué punto podemos romper con el lugar del que venimos?", "To what extent can we break with the place we come from?"),
        t("¿Qué tradición sostienes por respeto aunque ya no la sientas?", "Which tradition do you keep out of respect even though you no longer feel it?"),
        t("¿Qué pierde una persona cuando olvida la lengua de sus abuelos?", "What does a person lose when they forget their grandparents' language?"),
        t("¿Qué lugar sientes como origen aunque no hayas nacido allí?", "Which place do you feel is your origin even though you weren't born there?"),
      ],
      starters: [t("Esa historia explica…", "That story explains…"), t("Romper con el origen…", "Breaking with your origins…"), t("La sigo por respeto, aunque…", "I keep it out of respect, although…")],
    },
    {
      icon: "🫂", title: t("Cuidar y ser cuidado", "Caring and being cared for"),
      questions: [
        t("¿Por qué los cuidados siguen siendo un trabajo invisible?", "Why is care still invisible work?"),
        t("¿Qué aprendiste al cuidar a alguien enfermo o dependiente?", "What did you learn from looking after someone ill or dependent?"),
        t("¿Cómo se reparten los cuidados en tu familia y qué cambiarías?", "How is care shared out in your family, and what would you change?"),
        t("¿Qué te cuesta aceptar cuando son otros quienes te cuidan?", "What do you find hard to accept when it's others who look after you?"),
        t("¿Qué tendría que cambiar en una sociedad que envejece rápidamente?", "What would have to change in a society that is ageing fast?"),
      ],
      starters: [t("Siguen siendo invisibles porque…", "It's still invisible because…"), t("Cuidar me enseñó…", "Caring taught me…"), t("Me cuesta aceptar…", "I find it hard to accept…")],
    },
    {
      icon: "🔓", title: t("Libertad", "Freedom"),
      questions: [
        t("¿Qué etapa de tu vida asocias con la libertad?", "Which stage of your life do you associate with freedom?"),
        t("¿Qué libertades damos por sentadas hasta que las perdemos?", "What freedoms do we take for granted until we lose them?"),
        t("¿Qué elección aparentemente libre estuvo, en realidad, condicionada?", "What apparently free choice was actually conditioned?"),
        t("¿Qué responsabilidad viene con cada libertad que ganamos?", "What responsibility comes with each freedom we gain?"),
        t("¿Qué parte de tu libertad cederías por seguridad?", "What part of your freedom would you give up for security?"),
      ],
      starters: [t("Fue un momento de libertad porque…", "It was a moment of freedom because…"), t("Damos por sentado…", "We take for granted…"), t("No cedería…", "I wouldn't give up…")],
    },
    {
      icon: "🔥", title: t("Deseo", "Desire"),
      questions: [
        t("¿Qué deseo profundo has postergado por miedo al juicio ajeno?", "What deep desire have you put off for fear of others' judgement?"),
        t("¿Cómo distinguir lo que deseas de lo que te dijeron que debías desear?", "How do you distinguish what you want from what you were told you should want?"),
        t("¿Qué deseo cumplido te dejó una sensación inesperada?", "Which fulfilled desire left you with an unexpected feeling?"),
        t("¿Por qué el deseo se apaga cuando conseguimos lo que queríamos?", "Why does desire fade when we get what we wanted?"),
        t("¿Qué deseo de tu juventud te parece hoy ajeno?", "Which desire from your youth seems foreign to you today?"),
      ],
      starters: [t("Lo he postergado porque…", "I have put it off because…"), t("Para distinguirlo…", "To tell them apart…"), t("Cuando lo conseguí…", "When I got it…")],
    },
    {
      icon: "🕯️", title: t("Pérdidas", "Loss"),
      questions: [
        t("¿Qué pérdida te obligó a reorganizar tu vida?", "What loss forced you to reorganise your life?"),
        t("¿Cómo se acompaña a alguien en un duelo sin decir frases vacías?", "How do you support someone who is grieving without saying empty phrases?"),
        t("¿Qué pérdidas no reconocemos como duelos aunque lo sean?", "What losses do we not recognise as grief even though they are?"),
        t("¿Qué ritual te ayudó a despedirte de algo o de alguien?", "What ritual helped you say goodbye to something or someone?"),
        t("¿Qué te dejó una persona que ya no está y que sigues usando?", "What did someone who is no longer here leave you that you still use?"),
      ],
      starters: [t("Tuve que reorganizar…", "I had to reorganise…"), t("Acompañar es…", "Supporting someone is…"), t("Todavía uso…", "I still use…")],
    },
    {
      icon: "🎁", title: t("Lo inesperado", "The unexpected"),
      questions: [
        t("¿Qué encuentro casual terminó siendo decisivo en tu vida?", "What chance encounter ended up being decisive in your life?"),
        t("¿Cómo reaccionas cuando la vida te desarma un plan cuidadoso?", "How do you react when life wrecks a careful plan?"),
        t("¿Qué sorpresa desagradable resultó, con el tiempo, una suerte?", "Which unpleasant surprise turned out, over time, to be a stroke of luck?"),
        t("¿Qué espacio dejas en tu vida para lo imprevisto?", "How much room do you leave in your life for the unforeseen?"),
        t("¿Qué persona resultó ser muy distinta de lo que mostraba en público?", "Who turned out to be very different from what they showed in public?"),
      ],
      starters: [t("Todo empezó por casualidad cuando…", "It all started by chance when…"), t("Visto desde hoy…", "Seen from today…"), t("Me sorprendió descubrir…", "I was surprised to discover…")],
    },
  ],
};
