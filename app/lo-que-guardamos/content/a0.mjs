// Lo que guardamos · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Lo que guardamos es solo el punto de partida: guardar cosas, las tazas, las llaves, los domingos, los zapatos y las ventanas. Abre la cápsula y habla de tu vida.", "What we keep is only the starting point: keeping things, mugs, keys, Sundays, shoes and windows. Open the capsule and talk about your life."),
  categorias: [
    {
      icon: "📦", title: t("Guardar cosas", "Keeping things"),
      questions: [
        t("¿Qué guardas en el cajón de tu mesita de noche?", "What do you keep in your bedside drawer?"),
        t("¿Dónde guardas tus fotos favoritas?", "Where do you keep your favourite photos?"),
        t("¿Qué juguete viejo vive en un armario de tu casa?", "What old toy lives in a cupboard in your house?"),
        t("¿Guardas las cajas de las cosas que compras?", "Do you keep the boxes of the things you buy?"),
        t("¿Qué guardas en tu bolsillo hoy?", "What do you have in your pocket today?"),
      ],
      starters: [t("En el cajón tengo…", "In the drawer I have…"), t("Nunca tiro…", "I never throw away…"), t("Hoy en el bolsillo hay…", "Today in my pocket there is…")],
    },
    {
      icon: "☕", title: t("Las tazas", "Mugs"),
      questions: [
        t("¿De qué color es la taza que usas por las mañanas?", "What colour is the mug you use in the mornings?"),
        t("¿Lavas tu taza enseguida o más tarde?", "Do you wash your mug straight away or later?"),
        t("¿Bebes en taza grande o pequeña?", "Do you drink from a big mug or a small cup?"),
        t("¿Qué dibujo o frase tiene tu taza preferida?", "What picture or phrase is on your favourite mug?"),
        t("¿Bebes algo caliente en una taza antes de dormir?", "Do you drink something hot from a mug before bed?"),
      ],
      starters: [t("Mi taza es de color…", "My mug is…"), t("Bebo en una taza…", "I drink from a … mug"), t("Antes de dormir bebo…", "Before bed I drink…")],
    },
    {
      icon: "🔑", title: t("Las llaves", "Keys"),
      questions: [
        t("¿Qué puerta abres primero cada mañana?", "Which door do you open first every morning?"),
        t("¿En qué lugar de la casa aparecen siempre tus llaves?", "Where in the house do your keys always turn up?"),
        t("¿Quién te abre la puerta cuando olvidas las llaves?", "Who opens the door for you when you forget your keys?"),
        t("¿Usas llave o código para entrar en casa?", "Do you use a key or a code to get into your house?"),
        t("¿Qué hay en tu llavero además de llaves?", "What is on your key ring apart from keys?"),
      ],
      starters: [t("Primero abro…", "First I open…"), t("Las dejo en…", "I leave them on…"), t("Para entrar uso…", "To get in I use…")],
    },
    {
      icon: "☀️", title: t("Los domingos", "Sundays"),
      questions: [
        t("¿Qué ropa te pones un domingo en casa?", "What clothes do you wear at home on a Sunday?"),
        t("¿Qué haces el domingo a las diez de la mañana?", "What do you do on Sunday at ten in the morning?"),
        t("¿Qué serie o película ves un domingo lluvioso?", "What series or film do you watch on a rainy Sunday?"),
        t("¿Te gustan los domingos o prefieres los sábados?", "Do you like Sundays or do you prefer Saturdays?"),
        t("¿Qué comida es especial de domingo en tu casa?", "What food is special for Sundays in your house?"),
      ],
      starters: [t("Los domingos me pongo…", "On Sundays I wear…"), t("Un domingo lluvioso veo…", "On a rainy Sunday I watch…"), t("Prefiero…", "I prefer…")],
    },
    {
      icon: "👟", title: t("Los zapatos", "Shoes"),
      questions: [
        t("¿Cuántas zapatillas deportivas hay en tu armario?", "How many trainers are there in your wardrobe?"),
        t("¿Qué calzado usas para viajar en avión?", "What footwear do you wear to travel by plane?"),
        t("¿Andas descalzo en casa o con zapatillas?", "Do you walk barefoot at home or in slippers?"),
        t("¿Qué zapatos usas para una fiesta?", "What shoes do you wear to a party?"),
        t("¿Limpias tus zapatos o los dejas sucios?", "Do you clean your shoes or leave them dirty?"),
      ],
      starters: [t("En mi armario hay…", "In my wardrobe there are…"), t("Para viajar uso…", "To travel I wear…"), t("En casa yo…", "At home I…")],
    },
    {
      icon: "🪟", title: t("Las ventanas", "Windows"),
      questions: [
        t("¿Hay árboles, coches o edificios delante de tu ventana?", "Are there trees, cars or buildings in front of your window?"),
        t("¿Abres la ventana en invierno para ventilar?", "Do you open the window in winter to air the room?"),
        t("¿Te gustan las cortinas abiertas o cerradas?", "Do you like the curtains open or closed?"),
        t("¿Qué pájaros llegan a tu ventana?", "What birds come to your window?"),
        t("¿Qué te gustaría ver desde tu ventana?", "What would you like to see from your window?"),
      ],
      starters: [t("Desde mi ventana veo…", "From my window I see…"), t("Ventilo…", "I air the room…"), t("Me gustaría ver…", "I would like to see…")],
    },
  ],
};
