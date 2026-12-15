// Lo que nos da miedo · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Lo que nos da miedo es solo el punto de partida: tus miedos pequeños, el agua, los animales, la lluvia, tu cocina y los sábados. Gira la ruleta y habla de tu vida.", "What scares us is only the starting point: your small fears, water, animals, rain, your kitchen and Saturdays. Spin the wheel and talk about your life."),
  categorias: [
    {
      icon: "😱", title: t("Miedos pequeños", "Small fears"),
      questions: [
        t("¿Qué bicho de tu casa te hace gritar?", "Which bug in your house makes you scream?"),
        t("¿Qué sonido de tu casa te asusta cuando estás solo?", "Which sound in your house scares you when you're alone?"),
        t("¿Qué juego de feria te parece peligroso?", "Which fairground ride looks dangerous to you?"),
        t("¿Qué miedo de cuando eras pequeño te parece gracioso hoy?", "Which fear from when you were little seems funny today?"),
        t("¿Qué haces cuando ves una araña grande?", "What do you do when you see a big spider?"),
      ],
      starters: [t("Me da miedo…", "I'm scared of…"), t("Cuando era niño…", "When I was a child…"), t("Yo grito cuando…", "I scream when…")],
    },
    {
      icon: "🌊", title: t("El agua", "Water"),
      questions: [
        t("¿Nadas bien o solo un poco?", "Do you swim well or just a little?"),
        t("¿Tu ciudad tiene río, lago o solo fuentes?", "Does your city have a river, a lake or just fountains?"),
        t("¿Qué piscina o playa visitas cuando aprieta el calor?", "Which pool or beach do you visit when the heat is strong?"),
        t("¿Qué bebida tomas en vez de agua?", "What do you drink instead of water?"),
        t("¿Quién te enseñó a nadar?", "Who taught you to swim?"),
      ],
      starters: [t("Yo nado…", "I swim…"), t("Cerca de mi ciudad hay…", "Near my city there is…"), t("Prefiero el agua…", "I prefer water that is…")],
    },
    {
      icon: "🦉", title: t("Los animales", "Animals"),
      questions: [
        t("¿Qué criatura del zoológico te fascina?", "Which zoo creature fascinates you?"),
        t("¿Qué animal raro te parece hermoso?", "Which strange animal seems beautiful to you?"),
        t("¿Qué animal hay en la bandera o el escudo de tu país?", "Which animal is on the flag or coat of arms of your country?"),
        t("¿Qué animal se parece a tu carácter?", "Which animal is like your personality?"),
        t("¿Qué pájaros cantan cerca de tu casa por la mañana?", "Which birds sing near your house in the morning?"),
      ],
      starters: [t("Me gustaría ver…", "I'd like to see…"), t("Yo soy como…", "I'm like…"), t("En mi país hay…", "In my country there is…")],
    },
    {
      icon: "🌧️", title: t("La lluvia", "Rain"),
      questions: [
        t("¿Qué plan tranquilo haces bajo techo cuando diluvia?", "What quiet plan do you do indoors when it pours?"),
        t("¿Tienes paraguas o te mojas siempre?", "Do you have an umbrella or do you always get wet?"),
        t("¿Caen muchos aguaceros en tu región en diciembre?", "Are there many downpours in your region in December?"),
        t("¿Te duermes mejor con el sonido de las gotas?", "Do you sleep better with the sound of raindrops?"),
        t("¿Qué comida te apetece cuando llueve?", "What food do you feel like when it rains?"),
      ],
      starters: [t("Cuando llueve…", "When it rains…"), t("En mi ciudad…", "In my city…"), t("Me gusta…", "I like…")],
    },
    {
      icon: "🍳", title: t("Tu cocina", "Your kitchen"),
      questions: [
        t("¿Qué electrodoméstico no podría faltar en tu cocina?", "Which appliance could never be missing from your kitchen?"),
        t("¿Qué hay siempre en tu nevera?", "What is always in your fridge?"),
        t("¿Qué cosa bonita cuelga en la pared de tu cocina?", "What nice thing hangs on your kitchen wall?"),
        t("¿Quién friega la vajilla después de cenar en tu familia?", "Who does the dishes after dinner in your family?"),
        t("¿Qué receta te sale bien de memoria?", "Which recipe do you make well from memory?"),
      ],
      starters: [t("En mi nevera hay…", "In my fridge there is…"), t("Mi cocina es…", "My kitchen is…"), t("Sé cocinar…", "I can cook…")],
    },
    {
      icon: "🛋️", title: t("Los sábados", "Saturdays"),
      questions: [
        t("¿Te despiertas tarde o temprano los sábados?", "Do you wake up late or early on Saturdays?"),
        t("¿Con quién pasas los sábados?", "Who do you spend Saturdays with?"),
        t("¿Qué tarea de la casa dejas para el sábado?", "Which household chore do you leave for Saturday?"),
        t("¿Qué sábado reciente recuerdas con una sonrisa?", "Which recent Saturday do you remember with a smile?"),
        t("¿Sales de noche los sábados o te quedas en el sofá?", "Do you go out on Saturday nights or stay on the sofa?"),
      ],
      starters: [t("El sábado me levanto…", "On Saturday I get up…"), t("Paso el sábado con…", "I spend Saturday with…"), t("Por la tarde…", "In the afternoon…")],
    },
  ],
};
