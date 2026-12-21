// Cuestión de suerte · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Cuestión de suerte es solo el punto de partida: tus números de la suerte, el pan, los zapatos, el autobús, las tardes y el café. Parte una galleta y habla de tu vida.", "A matter of luck is only the starting point: your lucky numbers, bread, shoes, the bus, afternoons and coffee. Crack a cookie and talk about your life."),
  categorias: [
    {
      icon: "🍀", title: t("La suerte", "Luck"),
      questions: [
        t("¿Qué número te parece de mala suerte en tu cultura?", "Which number is considered unlucky in your culture?"),
        t("¿Qué color te trae buena suerte?", "Which colour brings you good luck?"),
        t("¿Qué abuelo o tía tuya gana siempre a las cartas?", "Which grandparent or aunt of yours always wins at cards?"),
        t("¿Qué objeto pequeño llevas siempre contigo para la suerte?", "Which small object do you always carry for luck?"),
        t("¿Quién en tu familia tiene mucha suerte?", "Who in your family is very lucky?"),
      ],
      starters: [t("Mi número es…", "My number is…"), t("Para mí, el color…", "For me, the colour…"), t("Siempre llevo…", "I always carry…")],
    },
    {
      icon: "🥖", title: t("El pan", "Bread"),
      questions: [
        t("¿Qué panadero de tu barrio conoce tu nombre?", "Which baker in your neighbourhood knows your name?"),
        t("¿Qué pan de tu país echas de menos en el extranjero?", "Which bread from your country do you miss abroad?"),
        t("¿Qué pan lleva siempre tu abuela a la mesa?", "Which bread does your grandmother always bring to the table?"),
        t("¿Con qué comes el pan: con aceite, queso o mermelada?", "What do you eat bread with: oil, cheese or jam?"),
        t("¿A qué hora huele a pan caliente en tu barrio?", "At what time does your neighbourhood smell of warm bread?"),
      ],
      starters: [t("Yo compro…", "I buy…"), t("Me gusta el pan con…", "I like bread with…"), t("En mi país comemos…", "In my country we eat…")],
    },
    {
      icon: "👟", title: t("Los zapatos", "Shoes"),
      questions: [
        t("¿Cuántas zapatillas deportivas te compras al año?", "How many pairs of trainers do you buy a year?"),
        t("¿Qué zapatos usas para trabajar?", "Which shoes do you wear to work?"),
        t("¿Qué zapatos te pones para una boda?", "Which shoes do you wear to a wedding?"),
        t("¿Qué zapatos viejos no quieres tirar?", "Which old shoes don't you want to throw away?"),
        t("¿Prefieres caminar descalzo o con zapatillas en casa?", "Do you prefer to walk barefoot or in slippers at home?"),
      ],
      starters: [t("Tengo…", "I have…"), t("Para trabajar uso…", "For work I wear…"), t("En casa camino…", "At home I walk…")],
    },
    {
      icon: "🚌", title: t("El autobús", "The bus"),
      questions: [
        t("¿Qué línea de autobús pasa por la puerta de tu casa?", "Which bus line goes past your front door?"),
        t("¿Dónde te gusta sentarte en el autobús?", "Where do you like to sit on the bus?"),
        t("¿Qué autobús te lleva a la playa o al campo?", "Which bus takes you to the beach or the countryside?"),
        t("¿Qué conductor de autobús de tu ciudad es muy simpático?", "Which bus driver in your city is very friendly?"),
        t("¿Qué ves por la ventana del autobús de camino al trabajo?", "What do you see from the bus window on the way to work?"),
      ],
      starters: [t("Tomo el…", "I take the…"), t("Me siento…", "I sit…"), t("Por la ventana veo…", "Through the window I see…")],
    },
    {
      icon: "🌇", title: t("Las tardes", "Afternoons"),
      questions: [
        t("¿Qué merienda comías al volver del colegio?", "What snack did you eat when you came home from school?"),
        t("¿Duermes la siesta los fines de semana?", "Do you take a nap at weekends?"),
        t("¿Qué tarde de verano de tu infancia recuerdas?", "Which summer afternoon from your childhood do you remember?"),
        t("¿Qué tarde de la semana es tu favorita?", "Which afternoon of the week is your favourite?"),
        t("¿Dónde paseas cuando la tarde está bonita?", "Where do you go for a walk when the afternoon is nice?"),
      ],
      starters: [t("A las cinco…", "At five…"), t("Mi tarde favorita es…", "My favourite afternoon is…"), t("Paseo por…", "I walk around…")],
    },
    {
      icon: "☕", title: t("El café y el té", "Coffee and tea"),
      questions: [
        t("¿Con qué amigo compartes un café largo?", "Which friend do you share a long coffee with?"),
        t("¿Tomas el té con azúcar, con leche o solo?", "Do you take your tea with sugar, with milk or plain?"),
        t("¿Qué taza de tu cocina tiene una historia?", "Which mug in your kitchen has a story?"),
        t("¿Qué café de tu barrio huele mejor por la mañana?", "Which café in your neighbourhood smells best in the morning?"),
        t("¿Qué cafetería bonita de tu ciudad recomiendas?", "Which lovely café in your city do you recommend?"),
      ],
      starters: [t("Tomo…", "I drink…"), t("Mi taza favorita…", "My favourite mug…"), t("Recomiendo…", "I recommend…")],
    },
  ],
};
