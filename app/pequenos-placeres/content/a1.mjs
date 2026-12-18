// Pequeños placeres · A1: general life topics, simple open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida diaria: darse un gusto, la siesta, el campo, los museos, las bibliotecas y los recuerdos de viaje.", "Six everyday topics: treating yourself, naps, the countryside, museums, libraries and travel souvenirs."),
  categorias: [
    {
      icon: "🍬", title: t("Darse un gusto", "Treating yourself"),
      questions: [
        t("¿Qué premio te das el viernes por la tarde?", "Which reward do you give yourself on Friday afternoon?"),
        t("¿En qué gastas dinero solo para disfrutar?", "What do you spend money on just to enjoy yourself?"),
        t("¿Qué capricho pequeño te diste este mes?", "Which small treat did you give yourself this month?"),
        t("¿Qué placer barato te encanta?", "Which cheap pleasure do you love?"),
        t("¿Con quién compartes tus caprichos favoritos?", "Who do you share your favourite treats with?"),
      ],
      starters: [t("Después de una semana difícil…", "After a hard week…"), t("Este mes me compré…", "This month I bought myself…"), t("Me encanta…", "I love…")],
    },
    {
      icon: "😴", title: t("La siesta", "Naps"),
      questions: [
        t("¿Cuánto dura tu siesta ideal?", "How long is your ideal nap?"),
        t("¿Qué día de la semana te mereces una siesta larga?", "Which day of the week do you deserve a long nap?"),
        t("¿Quién duerme siesta todos los días en tu familia?", "Who in your family naps every day?"),
        t("¿Cómo te sientes cuando te despiertas de una siesta larga?", "How do you feel when you wake up from a long nap?"),
        t("¿Qué piensas de la siesta en el trabajo?", "What do you think of napping at work?"),
      ],
      starters: [t("Mi siesta dura…", "My nap lasts…"), t("Duermo en…", "I sleep on…"), t("Creo que la siesta…", "I think naps…")],
    },
    {
      icon: "🌾", title: t("El campo", "The countryside"),
      questions: [
        t("¿Qué haces cuando pasas un fin de semana en el campo?", "What do you do when you spend a weekend in the countryside?"),
        t("¿Qué sonido del campo te despierta por la mañana?", "Which countryside sound wakes you up in the morning?"),
        t("¿Qué te molesta del campo: los bichos o el silencio?", "What bothers you about the countryside: bugs or silence?"),
        t("¿Qué familiar tuyo vive en un pueblo pequeño?", "Which relative of yours lives in a small village?"),
        t("¿Qué comida del campo sabe mejor que la del súper?", "Which country food tastes better than supermarket food?"),
      ],
      starters: [t("En el campo yo…", "In the countryside I…"), t("Me molesta…", "… bothers me."), t("Mi tío vive en…", "My uncle lives in…")],
    },
    {
      icon: "🖼️", title: t("Los museos", "Museums"),
      questions: [
        t("¿Qué sala de un museo te dejó con la boca abierta?", "Which room in a museum left you open-mouthed?"),
        t("¿Cuánto tiempo aguantas dentro de un museo?", "How long can you last inside a museum?"),
        t("¿Qué cuadro famoso te gustaría ver en persona?", "Which famous painting would you like to see in person?"),
        t("¿Qué postal o póster de un museo tienes en casa?", "Which postcard or poster from a museum do you have at home?"),
        t("¿Qué museo raro o divertido conoces?", "Which strange or fun museum do you know?"),
      ],
      starters: [t("Te recomiendo…", "I recommend…"), t("Aguanto…", "I can last…"), t("Me gustaría ver…", "I'd like to see…")],
    },
    {
      icon: "📚", title: t("Las bibliotecas", "Libraries"),
      questions: [
        t("¿Qué ruido te molesta cuando estudias en silencio?", "Which noise bothers you when you study in silence?"),
        t("¿Qué haces en una biblioteca además de leer?", "What do you do in a library apart from reading?"),
        t("¿Cómo era la biblioteca de tu colegio?", "What was your school library like?"),
        t("¿Prefieres estudiar en casa o en una biblioteca?", "Do you prefer studying at home or in a library?"),
        t("¿Qué libro sacaste de una biblioteca y nunca devolviste?", "Which library book did you borrow and never return?"),
      ],
      starters: [t("Me molesta…", "… bothers me."), t("En la biblioteca yo…", "In the library I…"), t("Prefiero estudiar en…", "I prefer studying at…")],
    },
    {
      icon: "🧲", title: t("Los recuerdos de viaje", "Travel souvenirs"),
      questions: [
        t("¿Qué imán de viaje tienes en la nevera?", "Which travel magnet do you have on your fridge?"),
        t("¿Qué recuerdo compras siempre para tu familia?", "Which souvenir do you always buy for your family?"),
        t("¿Qué recuerdo feo te regalaron alguna vez?", "Which ugly souvenir did someone once give you?"),
        t("¿Qué camiseta de un viaje sigues usando en casa?", "Which T-shirt from a trip do you still wear at home?"),
        t("¿Compras recuerdos o prefieres sacar fotos?", "Do you buy souvenirs or do you prefer taking photos?"),
      ],
      starters: [t("En mi nevera tengo…", "On my fridge I have…"), t("Siempre compro…", "I always buy…"), t("Prefiero…", "I prefer…")],
    },
  ],
};
