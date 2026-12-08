// Vivir en la ciudad · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("La ciudad es solo el punto de partida: tu barrio, la comida, tu semana, tu ropa, tu música y tus fiestas. Preguntas cortas sobre tu vida.", "The city is only the starting point: your neighbourhood, food, your week, your clothes, your music and your celebrations. Short questions about your life."),
  categorias: [
    {
      icon: "🏘️", title: t("Mi barrio", "My neighbourhood"),
      questions: [
        t("¿Qué tienda pequeña de tu barrio quieres salvar?", "Which small shop in your neighbourhood do you want to save?"),
        t("¿Qué árbol o planta crece cerca de tu portal?", "Which tree or plant grows near your front door?"),
        t("¿Qué lugar nuevo quieres en tu zona?", "What new place do you want in your area?"),
        t("¿Dónde caminas cuando tienes tiempo?", "Where do you walk when you have time?"),
        t("¿Qué vendedor de tu zona sabe tu nombre?", "Which seller in your area knows your name?"),
      ],
      starters: [t("En mi barrio hay…", "In my neighbourhood there is…"), t("Me gusta caminar por…", "I like walking around…"), t("Falta…", "… is missing")],
    },
    {
      icon: "🍲", title: t("Comida", "Food"),
      questions: [
        t("¿Qué ingrediente pones en casi todas tus comidas?", "Which ingredient do you put in almost all your meals?"),
        t("¿Qué comida rápida pides tarde por la noche?", "Which fast food do you order late at night?"),
        t("¿Qué verdura no puedes comer nunca?", "Which vegetable can you never eat?"),
        t("¿Qué restaurante extranjero recomiendas a tus amigos?", "Which foreign restaurant do you recommend to your friends?"),
        t("¿Qué dulce típico de tu país explicas a los turistas?", "Which typical sweet from your country do you explain to tourists?"),
      ],
      starters: [t("Sé cocinar…", "I can cook…"), t("Cuando estoy triste como…", "When I am sad I eat…"), t("Me encanta la comida…", "I love … food")],
    },
    {
      icon: "📅", title: t("Mi semana", "My week"),
      questions: [
        t("¿Qué día de la semana te parece más largo?", "Which day of the week seems longest to you?"),
        t("¿Qué haces los lunes por la noche?", "What do you do on Monday evenings?"),
        t("¿Cuál es el momento más ocupado de tu semana?", "What is the busiest moment of your week?"),
        t("¿Qué actividad esperas toda la semana?", "Which activity do you wait for all week?"),
        t("¿Qué tarea dejas siempre para el viernes?", "Which task do you always leave for Friday?"),
      ],
      starters: [t("Prefiero el…", "I prefer…"), t("Los lunes…", "On Mondays…"), t("Espero toda la semana…", "All week I wait for…")],
    },
    {
      icon: "👕", title: t("Ropa y estilo", "Clothes and style"),
      questions: [
        t("¿Qué ropa usas para estar cómodo o cómoda?", "What clothes do you wear to be comfortable?"),
        t("¿Qué accesorio llevas siempre: reloj, anillo, gafas?", "Which accessory do you always wear: watch, ring, glasses?"),
        t("¿Qué prenda vieja no quieres tirar?", "Which old piece of clothing do you not want to throw away?"),
        t("¿Qué prenda te hace sentir elegante?", "Which piece of clothing makes you feel elegant?"),
        t("¿Qué ropa de tu familia usas todavía?", "Which clothes from your family do you still wear?"),
      ],
      starters: [t("Para estar cómodo uso…", "To be comfortable I wear…"), t("Mi color es…", "My colour is…"), t("Compro ropa en…", "I buy clothes at…")],
    },
    {
      icon: "🎵", title: t("Música y películas", "Music and films"),
      questions: [
        t("¿Qué grupo musical escuchabas con quince años?", "Which band did you listen to at fifteen?"),
        t("¿Qué película te hace llorar siempre?", "Which film always makes you cry?"),
        t("¿Qué instrumento quieres tocar algún día?", "Which instrument do you want to play one day?"),
        t("¿Qué cantante te gusta desde niño o niña?", "Which singer have you liked since you were a child?"),
        t("¿Qué actor o actriz te cae muy bien?", "Which actor or actress do you really like?"),
      ],
      starters: [t("En la ducha canto…", "In the shower I sing…"), t("Veo muchas veces…", "I watch … many times"), t("Voy al cine con…", "I go to the cinema with…")],
    },
    {
      icon: "🎂", title: t("Fiestas", "Celebrations"),
      questions: [
        t("¿Qué canción cantan en tu familia en los cumpleaños?", "Which song does your family sing at birthdays?"),
        t("¿Qué día festivo pasas con tu familia?", "Which holiday do you spend with your family?"),
        t("¿Qué juego de mesa sacas en las reuniones familiares?", "Which board game do you bring out at family gatherings?"),
        t("¿Bailas en las fiestas o prefieres hablar?", "Do you dance at parties or do you prefer to talk?"),
        t("¿Qué fiesta de otro país quieres conocer?", "Which celebration from another country do you want to see?"),
      ],
      starters: [t("Para mi cumpleaños…", "For my birthday…"), t("Espero mucho…", "I really look forward to…"), t("En una fiesta prefiero…", "At a party I prefer…")],
    },
  ],
};
