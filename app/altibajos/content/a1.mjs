// Altibajos · A1: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para hablar de tu vida: arriba y abajo, comer fuera, dibujar, hacer la maleta, cantar y cocinar para otros.", "Six topics to talk about your life: up and down, eating out, drawing, packing a suitcase, singing and cooking for others."),
  categorias: [
    {
      icon: "🛗", title: t("Arriba y abajo", "Up and down"),
      questions: [
        t("¿Cuántos pisos tiene el edificio donde vives?", "How many floors does the building where you live have?"),
        t("¿Qué vista tienes desde la ventana de tu piso?", "What view do you have from the window of your flat?"),
        t("¿Qué edificio alto de tu ciudad tiene la mejor vista?", "Which tall building in your city has the best view?"),
        t("¿Qué montaña o colina subiste a pie alguna vez?", "Which mountain or hill have you ever climbed on foot?"),
        t("¿Qué haces cuando te encuentras con un vecino en el ascensor?", "What do you do when you meet a neighbour in the lift?"),
      ],
      starters: [t("Vivo en el piso…", "I live on the… floor"), t("Desde allí veo…", "From there I see…"), t("En el ascensor yo…", "In the lift I…")],
    },
    {
      icon: "🍽️", title: t("Comer fuera", "Eating out"),
      questions: [
        t("¿Qué restaurante barato de tu barrio recomiendas?", "Which cheap restaurant in your neighbourhood do you recommend?"),
        t("¿Qué plato pides cuando no conoces el menú?", "Which dish do you order when you do not know the menu?"),
        t("¿Con quién compartes la cuenta cuando comes fuera?", "Who do you split the bill with when you eat out?"),
        t("¿Qué comida rápida pides cuando no quieres cocinar?", "Which fast food do you order when you do not want to cook?"),
        t("¿Qué comida de la calle pruebas cuando viajas?", "Which street food do you try when you travel?"),
      ],
      starters: [t("Recomiendo…", "I recommend…"), t("Cuando no conozco el menú, pido…", "When I do not know the menu, I order…"), t("Como fuera los…", "I eat out on…")],
    },
    {
      icon: "🎨", title: t("Dibujar y pintar", "Drawing and painting"),
      questions: [
        t("¿Qué dibujas en un papel cuando hablas por teléfono?", "What do you doodle on paper when you talk on the phone?"),
        t("¿Qué cuadro o pintura famosa te gusta?", "Which famous painting do you like?"),
        t("¿Qué dibujo hacías mucho en el colegio?", "Which drawing did you often make at school?"),
        t("¿Qué cuadro bonito tienes en la pared de tu casa?", "Which nice picture do you have on the wall at home?"),
        t("¿Qué lugar de tu ciudad tiene murales bonitos?", "Which place in your city has beautiful murals?"),
      ],
      starters: [t("Cuando hablo por teléfono dibujo…", "When I talk on the phone I doodle…"), t("Me gusta el cuadro…", "I like the painting…"), t("La pintaría de color…", "I would paint it…")],
    },
    {
      icon: "🧳", title: t("Hacer la maleta", "Packing a suitcase"),
      questions: [
        t("¿Cuántos días antes de un viaje haces la maleta?", "How many days before a trip do you pack your suitcase?"),
        t("¿Qué cosa nunca pones en la maleta?", "Which thing do you never put in your suitcase?"),
        t("¿Qué olvidaste en un hotel o en casa de alguien?", "What did you leave behind in a hotel or at someone's house?"),
        t("¿Qué recuerdo traes en la maleta cuando vuelves?", "Which souvenir do you bring back in your suitcase?"),
        t("¿Prefieres una maleta grande o una mochila pequeña para viajar?", "Do you prefer a big suitcase or a small backpack for travelling?"),
      ],
      starters: [t("Hago la maleta…", "I pack my suitcase…"), t("Siempre llevo demasiado…", "I always pack too much…"), t("Traigo…", "I bring back…")],
    },
    {
      icon: "🎤", title: t("Cantar", "Singing"),
      questions: [
        t("¿Qué canción triste te gusta cantar?", "Which sad song do you like singing?"),
        t("¿En qué fiesta o lugar cantas en voz alta sin vergüenza?", "At which party or place do you sing out loud without embarrassment?"),
        t("¿Qué canción cantan en las fiestas de tu país?", "Which song do people sing at parties in your country?"),
        t("¿Qué cantante de tu país tiene una voz increíble?", "Which singer from your country has an amazing voice?"),
        t("¿Qué canción en español puedes cantar entera?", "Which song in Spanish can you sing all the way through?"),
      ],
      starters: [t("Me gusta cantar…", "I like singing…"), t("Canto en voz alta en…", "I sing out loud at…"), t("Puedo cantar…", "I can sing…")],
    },
    {
      icon: "🍲", title: t("Cocinar para otros", "Cooking for others"),
      questions: [
        t("¿Qué plato preparas cuando vienen amigos a cenar?", "Which dish do you make when friends come to dinner?"),
        t("¿Para quién cocinas con más gusto?", "Who do you most enjoy cooking for?"),
        t("¿Qué plato de tu madre no consigues copiar?", "Which of your mother's dishes can you not copy?"),
        t("¿Quién lava los platos después de una cena en tu casa?", "Who washes the dishes after a dinner at your place?"),
        t("¿Qué plato de otro país aprendiste a hacer?", "Which dish from another country have you learnt to make?"),
      ],
      starters: [t("Cuando vienen amigos preparo…", "When friends come I make…"), t("Me gusta cocinar para…", "I like cooking for…"), t("Los platos los lava…", "The dishes are washed by…")],
    },
  ],
};
