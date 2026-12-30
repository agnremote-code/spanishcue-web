// Como pez en el agua · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Como pez en el agua es solo el punto de partida: sentirte bien, los limones, lavar la ropa, las escaleras, el sofá y los huevos. Pesca un pez y habla de tu vida.", "Like a fish in water is only the starting point: feeling good, lemons, doing the laundry, stairs, the sofa and eggs. Catch a fish and talk about your life."),
  categorias: [
    {
      icon: "🐟", title: t("Sentirte bien", "Feeling good"),
      questions: [
        t("¿Con quién te sientes muy tranquilo?", "Who do you feel very calm with?"),
        t("¿En qué habitación de tu casa estás más a gusto?", "Which room in your home are you most comfortable in?"),
        t("¿Qué jersey viejo te pones para estar a gusto?", "What old jumper do you put on to feel cosy?"),
        t("¿A qué hora del día estás de mejor humor?", "At what time of day are you in the best mood?"),
        t("¿Qué canción pones para relajarte al volver del trabajo?", "What song do you put on to relax after work?"),
      ],
      starters: [t("Estoy a gusto con…", "I feel at ease with…"), t("Me siento cómodo en…", "I feel comfortable in…"), t("Me pone de buen humor…", "What puts me in a good mood is…")],
    },
    {
      icon: "🍋", title: t("Los limones", "Lemons"),
      questions: [
        t("¿Exprimes limón sobre el pescado o la ensalada?", "Do you squeeze lemon on fish or on salad?"),
        t("¿Qué cara pones con un limón muy ácido?", "What face do you make with a very sour lemon?"),
        t("¿Hay limones en la nevera de tu casa ahora?", "Are there lemons in your fridge right now?"),
        t("¿Haces limonada casera cuando hace calor?", "Do you make homemade lemonade when it's hot?"),
        t("¿Tus abuelos tenían un limonero en el patio?", "Did your grandparents have a lemon tree in the yard?"),
      ],
      starters: [t("Con limón tomo…", "With lemon I have…"), t("En mi nevera hay…", "In my fridge there is…"), t("En verano bebo…", "In summer I drink…")],
    },
    {
      icon: "🧺", title: t("Lavar la ropa", "Doing the laundry"),
      questions: [
        t("¿Qué día de la semana pones la lavadora?", "Which day of the week do you do the washing?"),
        t("¿Tiendes la ropa al sol o dentro de casa?", "Do you hang the washing in the sun or indoors?"),
        t("¿Quién plancha en tu casa?", "Who does the ironing at your place?"),
        t("¿Qué prenda tuya salió rosa de la lavadora?", "Which of your clothes came out of the washing machine pink?"),
        t("¿Doblas la ropa enseguida o la dejas en una silla?", "Do you fold the clothes straight away or leave them on a chair?"),
      ],
      starters: [t("Pongo la lavadora el…", "I do the washing on…"), t("En mi casa plancha…", "At my place the ironing is done by…"), t("La ropa la dejo…", "I leave the clothes…")],
    },
    {
      icon: "🪜", title: t("Las escaleras", "Stairs"),
      questions: [
        t("¿Cuántos escalones hay hasta tu puerta?", "How many steps are there up to your door?"),
        t("¿En qué piso vives y cuántos tramos subes a pie?", "What floor do you live on and how many flights do you walk up?"),
        t("¿Te sientas en las escaleras a charlar?", "Do you sit on the stairs to chat?"),
        t("¿Qué escalera de tu ciudad es muy larga?", "Which staircase in your city is very long?"),
        t("¿Te cansas al subir tres pisos andando?", "Do you get tired walking up three floors?"),
      ],
      starters: [t("Hasta mi puerta hay…", "Up to my door there are…"), t("Normalmente subo por…", "I usually go up by…"), t("En mi ciudad hay una escalera…", "In my city there is a staircase…")],
    },
    {
      icon: "🛋️", title: t("El sofá", "The sofa"),
      questions: [
        t("¿Con quién te sientas en el sofá los domingos por la tarde?", "Who do you sit with on the sofa on Sunday afternoons?"),
        t("¿Qué lado del sofá es el tuyo?", "Which side of the sofa is yours?"),
        t("¿Quién ocupa más sitio en tu sofá?", "Who takes up the most space on your sofa?"),
        t("¿Qué encuentras debajo de los cojines del sofá?", "What do you find under the sofa cushions?"),
        t("¿Te quedas dormido en el sofá viendo una película?", "Do you fall asleep on the sofa watching a film?"),
      ],
      starters: [t("En mi sofá caben…", "On my sofa there's room for…"), t("Mi lado del sofá es…", "My side of the sofa is…"), t("Debajo de los cojines hay…", "Under the cushions there is…")],
    },
    {
      icon: "🍳", title: t("Los huevos", "Eggs"),
      questions: [
        t("¿Huevos fritos, cocidos o revueltos?", "Fried, boiled or scrambled eggs?"),
        t("¿Cuántos huevos comes a la semana?", "How many eggs do you eat a week?"),
        t("¿Qué plato de tu país lleva muchos huevos?", "Which dish from your country has lots of eggs?"),
        t("¿Huevos para el desayuno o para la cena?", "Eggs for breakfast or for dinner?"),
        t("¿Quién hace los mejores huevos fritos de tu familia?", "Who makes the best fried eggs in your family?"),
      ],
      starters: [t("Prefiero los huevos…", "I prefer my eggs…"), t("Los mejores huevos los hace…", "The best eggs are made by…"), t("En mi país, un plato con huevos es…", "In my country, a dish with eggs is…")],
    },
  ],
};
