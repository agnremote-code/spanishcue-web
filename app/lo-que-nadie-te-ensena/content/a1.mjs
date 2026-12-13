// Lo que nadie te enseña · A1: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida: lo que aprendiste en casa, tu nombre, la puntualidad, bailar, las postales y las visitas al médico. Tira el dado y cuenta cosas de tu día a día.", "Six life topics: what you learned at home, your name, punctuality, dancing, postcards and visits to the doctor. Roll the dice and talk about your everyday life."),
  categorias: [
    {
      icon: "🏠", title: t("Lo que se aprende en casa", "What you learn at home"),
      questions: [
        t("¿Qué tarea de adulto te enseñó tu madre?", "Which grown-up task did your mother teach you?"),
        t("¿Qué frase de tu padre repites hoy?", "Which phrase of your father's do you repeat today?"),
        t("¿Qué costumbre de tu casa quieres mantener siempre?", "Which habit from your home do you want to keep forever?"),
        t("¿Qué aprendiste de tus hermanos o primos?", "What did you learn from your siblings or cousins?"),
        t("¿Qué cosa práctica no te enseñaron en casa?", "Which practical thing didn't they teach you at home?"),
      ],
      starters: [t("Mi madre me enseñó a…", "My mother taught me to…"), t("Mi padre siempre dice…", "My father always says…"), t("En casa nadie me enseñó…", "At home nobody taught me…")],
    },
    {
      icon: "🏷️", title: t("Tu nombre", "Your name"),
      questions: [
        t("¿Qué significa tu nombre en tu idioma?", "What does your name mean in your language?"),
        t("¿Qué apodo tienes con tus amigos?", "What nickname do you have with your friends?"),
        t("¿Qué nombre de tu familia se repite en cada generación?", "Which name in your family is repeated in every generation?"),
        t("¿Cómo pronuncian mal tu nombre en otros países?", "How do people mispronounce your name in other countries?"),
        t("¿Qué nombre diferente quieres probar un día?", "Which different name do you want to try one day?"),
      ],
      starters: [t("Mi nombre lo eligió…", "My name was chosen by…"), t("Mis amigos me llaman…", "My friends call me…"), t("Me gusta el nombre…", "I like the name…")],
    },
    {
      icon: "🧺", title: t("Los mercados", "Markets"),
      questions: [
        t("¿Qué vendedor del mercado te da siempre algo de regalo?", "Which market seller always gives you something for free?"),
        t("¿Qué vendedor del mercado conoce tu nombre?", "Which market seller knows your name?"),
        t("¿Qué verdura nueva descubres en un mercado de otro país?", "Which new vegetable do you discover in a market in another country?"),
        t("¿Qué mercado de tu país visitan muchos turistas?", "Which market in your country do many tourists visit?"),
        t("¿Qué cosa rara viste en un mercado de segunda mano?", "Which strange thing did you see at a flea market?"),
      ],
      starters: [t("Siempre me regala…", "They always give me…"), t("En otro país probé…", "In another country I tried…"), t("En mi país hay un mercado…", "In my country there is a market…")],
    },
    {
      icon: "💃", title: t("Bailar", "Dancing"),
      questions: [
        t("¿Qué baile típico conoces de tu país?", "Which traditional dance from your country do you know?"),
        t("¿Qué baile de una boda recuerdas con risa?", "Which wedding dance do you remember with a laugh?"),
        t("¿Qué abuelo o tío sale siempre a bailar primero?", "Which grandparent or uncle is always first on the dance floor?"),
        t("¿Qué música pones para limpiar la casa bailando?", "Which music do you put on to clean the house while dancing?"),
        t("¿Qué baile quieres aprender con un profesor?", "Which dance do you want to learn with a teacher?"),
      ],
      starters: [t("En mi país bailamos…", "In my country we dance…"), t("En la boda bailamos…", "At the wedding we danced…"), t("Quiero aprender…", "I want to learn…")],
    },
    {
      icon: "💌", title: t("Las postales", "Postcards"),
      questions: [
        t("¿Qué postal tienes pegada en la nevera?", "Which postcard do you have stuck on the fridge?"),
        t("¿A quién mandas una postal de vacaciones?", "Who do you send a holiday postcard to?"),
        t("¿Qué escribes en una tarjeta de cumpleaños?", "What do you write in a birthday card?"),
        t("¿Cuándo recibiste una carta escrita a mano?", "When did you get a handwritten letter?"),
        t("¿Qué foto pones en una postal de tu ciudad?", "Which photo do you put on a postcard of your city?"),
      ],
      starters: [t("En la nevera tengo…", "On the fridge I have…"), t("Mando postales a…", "I send postcards to…"), t("En una tarjeta escribo…", "In a card I write…")],
    },
    {
      icon: "🩺", title: t("Ir al médico", "Going to the doctor"),
      questions: [
        t("¿Cuánto tiempo esperas para ver a un médico en tu ciudad?", "How long do you wait to see a doctor in your city?"),
        t("¿Qué haces en casa los días que estás con fiebre?", "What do you do at home on the days you have a fever?"),
        t("¿Qué médico de tu infancia recuerdas?", "Which doctor from your childhood do you remember?"),
        t("¿Qué te pone nervioso en una sala de espera?", "What makes you nervous in a waiting room?"),
        t("¿Cuánto cuesta una visita al médico en tu país?", "How much does a visit to the doctor cost in your country?"),
      ],
      starters: [t("Cuando estoy enfermo…", "When I am ill…"), t("Para el resfriado tomo…", "For a cold I take…"), t("En mi país una visita cuesta…", "In my country a visit costs…")],
    },
  ],
};
