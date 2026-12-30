// Dar en el blanco · A0: A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Dar en el blanco es solo el punto de partida: acertar, los abrigos, la cena, los árboles, los libros y el balcón. Tira un dardo y habla de tu vida.", "Hitting the bullseye is only the starting point: getting it right, coats, dinner, trees, books and the balcony. Throw a dart and talk about your life."),
  categorias: [
    {
      icon: "🎯", title: t("Acertar", "Getting it right"),
      questions: [
        t("¿En qué juego aciertas casi siempre?", "Which game do you almost always get right?"),
        t("¿Quién en tu familia adivina todo?", "Who in your family guesses everything?"),
        t("¿Adivinas el final de las películas?", "Do you guess the endings of films?"),
        t("¿Qué regalo fácil acierta siempre contigo?", "What easy present is always right for you?"),
        t("¿Eliges bien la fila más rápida en la tienda?", "Do you pick the fastest line in the shop?"),
      ],
      starters: [t("Casi siempre acierto en…", "I almost always get … right"), t("En mi familia adivina todo…", "In my family the one who guesses everything is…"), t("Conmigo siempre acierta…", "With me … is always right")],
    },
    {
      icon: "🧥", title: t("Los abrigos", "Coats"),
      questions: [
        t("¿Tu abrigo más viejo sigue en el armario?", "Is your oldest coat still in the wardrobe?"),
        t("¿Cuántos abrigos hay en tu armario?", "How many coats are there in your wardrobe?"),
        t("¿Llevas abrigo aunque haga poco frío?", "Do you wear a coat even when it's only a bit cold?"),
        t("¿Encuentras dinero olvidado en los bolsillos?", "Do you find forgotten money in your pockets?"),
        t("¿Quién te regaló un abrigo alguna vez?", "Who gave you a coat once?"),
      ],
      starters: [t("Mi abrigo favorito es…", "My favourite coat is…"), t("En los bolsillos encuentro…", "In my pockets I find…"), t("En mi armario hay…", "In my wardrobe there are…")],
    },
    {
      icon: "🍽️", title: t("La cena", "Dinner"),
      questions: [
        t("¿Qué plato de la cena nunca sobra en tu casa?", "Which dinner dish is never left over at your place?"),
        t("¿Cenas en la mesa o en el sofá?", "Do you have dinner at the table or on the sofa?"),
        t("¿Qué cena preparas en diez minutos?", "What dinner do you make in ten minutes?"),
        t("¿Quién pone la mesa en tu casa?", "Who sets the table at your place?"),
        t("¿Qué cena de tu infancia repites hoy?", "Which dinner from your childhood do you still make today?"),
      ],
      starters: [t("En mi casa nunca sobra…", "At my place there is never any … left over"), t("De niño cenaba…", "As a child I had … for dinner"), t("En mi casa pone la mesa…", "At my place the table is set by…")],
    },
    {
      icon: "🌳", title: t("Los árboles", "Trees"),
      questions: [
        t("¿Qué árbol ves al salir de tu portal?", "Which tree do you see when you leave your building?"),
        t("¿Plantaste un árbol alguna vez con tus manos?", "Have you ever planted a tree with your own hands?"),
        t("¿Subías a los árboles de pequeño?", "Did you climb trees as a child?"),
        t("¿Te sientas a la sombra de un árbol en verano?", "Do you sit in the shade of a tree in summer?"),
        t("¿Recoges fruta de los árboles en verano?", "Do you pick fruit from trees in summer?"),
      ],
      starters: [t("Cerca de mi ventana hay…", "Near my window there is…"), t("Una vez planté…", "Once I planted…"), t("De pequeño, yo…", "As a child, I…")],
    },
    {
      icon: "📚", title: t("Los libros", "Books"),
      questions: [
        t("¿Qué libro de tu casa está más usado?", "Which book in your home is the most worn?"),
        t("¿Escribes tu nombre dentro de tus libros?", "Do you write your name inside your books?"),
        t("¿Dónde lees más tranquilo?", "Where do you read most peacefully?"),
        t("¿Quién te recomienda libros?", "Who recommends books to you?"),
        t("¿Cuántas páginas lees antes de dormir?", "How many pages do you read before sleeping?"),
      ],
      starters: [t("El libro más usado de mi casa es…", "The most worn book in my home is…"), t("Leo más tranquilo en…", "I read most peacefully in…"), t("En mis libros escribo…", "In my books I write…")],
    },
    {
      icon: "🪴", title: t("El balcón", "The balcony"),
      questions: [
        t("¿Cuelgas la ropa en el balcón?", "Do you hang your washing on the balcony?"),
        t("¿Qué ves desde tu balcón?", "What do you see from your balcony?"),
        t("¿Qué planta vive en tu balcón?", "Which plant lives on your balcony?"),
        t("¿Desayunas en el balcón cuando hace sol?", "Do you have breakfast on the balcony when it's sunny?"),
        t("¿Saludas a los vecinos desde el balcón?", "Do you wave to the neighbours from the balcony?"),
      ],
      starters: [t("Desde mi balcón veo…", "From my balcony I see…"), t("En mi balcón hay…", "On my balcony there is…"), t("En el balcón me gusta…", "On the balcony I like…")],
    },
  ],
};
