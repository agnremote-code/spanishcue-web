// Cambiar de vida · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas filosóficos y cotidianos: si la gente cambia, la prisa, la tecnología y lo humano, las mentiras, la felicidad y lo trascendente. Matizas, argumentas y te contradices con elegancia.", "Six philosophical and everyday topics: whether people change, hurry, technology and what is human, lies, happiness and the transcendent. You add nuance, argue and contradict yourself elegantly."),
  categorias: [
    {
      icon: "🌀", title: t("¿Cambia la gente?", "Do people change?"),
      questions: [
        t("¿La gente cambia de verdad o solo aprende a disimular mejor quién es?", "Do people really change, or do they just learn to hide who they are better?"),
        t("¿Qué rasgo de tu carácter ha resistido todos tus intentos de cambiarlo?", "Which trait of your character has resisted all your attempts to change it?"),
        t("¿Qué exige más valor: cambiar de opinión en público o mantenerla contra todos?", "What takes more courage: changing your mind in public or holding your view against everyone?"),
        t("¿Qué hace falta para que un cambio interior se sostenga en el tiempo y no sea un arrebato?", "What does it take for an inner change to last over time and not be a passing impulse?"),
        t("¿Tiene sentido exigirle a alguien que cambie por amor?", "Does it make sense to demand that someone change for love?"),
      ],
      starters: [t("Creo que la gente…", "I think people…"), t("Mi carácter no cede en…", "My character won't budge on…"), t("Exigir un cambio por amor…", "Demanding change for love…")],
    },
    {
      icon: "⏳", title: t("La prisa", "Hurry"),
      questions: [
        t("¿De qué huimos cuando llenamos la agenda hasta el último minuto?", "What are we running away from when we fill our diary down to the last minute?"),
        t("¿Por qué estar ocupado se ha vuelto un símbolo de estatus?", "Why has being busy become a status symbol?"),
        t("¿Qué perderíamos como sociedad si todos trabajáramos cuatro días a la semana?", "What would we lose as a society if we all worked four days a week?"),
        t("¿Qué momento de tu vida viviste tan rápido que casi no lo recuerdas?", "Which moment of your life did you live so fast that you hardly remember it?"),
        t("¿Se puede vivir despacio en una gran ciudad sin quedarse atrás?", "Can you live slowly in a big city without falling behind?"),
      ],
      starters: [t("Huimos de…", "We run away from…"), t("Estar ocupado significa…", "Being busy means…"), t("Viviendo despacio…", "Living slowly…")],
    },
    {
      icon: "🤖", title: t("Tecnología y humanidad", "Technology and humanity"),
      questions: [
        t("¿Qué capacidad humana se está atrofiando por delegarla en las máquinas?", "What human ability is withering because we hand it over to machines?"),
        t("¿Aceptarías que un algoritmo tomara una decisión importante de tu vida si acertara más que tú?", "Would you accept an algorithm making an important decision in your life if it got it right more often than you?"),
        t("¿Qué no debería automatizarse nunca, aunque fuera más eficiente?", "What should never be automated, even if it were more efficient?"),
        t("¿Nos acerca o nos aísla vivir permanentemente conectados?", "Does living permanently connected bring us closer or isolate us?"),
        t("¿Cómo explicarías a alguien del siglo XIX lo que hoy llamamos intimidad?", "How would you explain what we call privacy today to someone from the 19th century?"),
      ],
      starters: [t("Se está perdiendo…", "What is being lost is…"), t("Nunca automatizaría…", "I would never automate…"), t("La intimidad hoy…", "Privacy today…")],
    },
    {
      icon: "🎭", title: t("Las mentiras", "Lies"),
      questions: [
        t("¿Qué mentirijillas diarias evitan peleas en casa o en la oficina?", "What little everyday fibs prevent arguments at home or at the office?"),
        t("¿Qué mentira te contaste a ti mismo durante años?", "What lie did you tell yourself for years?"),
        t("¿Dónde está el límite entre la discreción y el engaño?", "Where is the line between discretion and deceit?"),
        t("¿Preferirías saber siempre la verdad aunque te destrozara?", "Would you always prefer to know the truth even if it destroyed you?"),
        t("¿Por qué toleramos ciertas mentiras en política que no perdonaríamos en casa?", "Why do we tolerate certain lies in politics that we wouldn't forgive at home?"),
      ],
      starters: [t("Una mentirijilla útil…", "A useful little fib…"), t("Me mentí sobre…", "I lied to myself about…"), t("El límite está en…", "The line is…")],
    },
    {
      icon: "✨", title: t("La felicidad", "Happiness"),
      questions: [
        t("¿La felicidad es un estado que se alcanza o una forma de mirar lo que ya se tiene?", "Is happiness a state you reach or a way of looking at what you already have?"),
        t("¿Qué te hacía feliz hace diez años y hoy te deja indiferente?", "What made you happy ten years ago and leaves you indifferent today?"),
        t("¿Cuándo es egoísmo y cuándo es salud poner la propia felicidad primero?", "When is putting your own happiness first selfish, and when is it healthy?"),
        t("¿Por qué la obsesión por ser feliz puede producir el efecto contrario?", "Why can the obsession with being happy have the opposite effect?"),
        t("¿Qué país, época o forma de vida te parece que entendió mejor la felicidad?", "Which country, era or way of life do you think understood happiness best?"),
      ],
      starters: [t("Para mí la felicidad…", "For me happiness…"), t("Antes me hacía feliz…", "I used to be made happy by…"), t("Obsesionarse con ser feliz…", "Being obsessed with happiness…")],
    },
    {
      icon: "🌌", title: t("Lo trascendente", "The transcendent"),
      questions: [
        t("¿Qué te da sentido cuando las cosas pierden sentido?", "What gives you meaning when things lose their meaning?"),
        t("¿Puede una persona sin creencias religiosas tener una vida espiritual plena?", "Can a person without religious beliefs have a full spiritual life?"),
        t("¿Qué rituales necesitamos los seres humanos aunque no creamos en nada?", "What rituals do human beings need even if we believe in nothing?"),
        t("¿Qué recuerdo quieres que tengan de ti tus amigos dentro de cincuenta años?", "How do you want your friends to remember you fifty years from now?"),
        t("¿Qué experiencia te hizo sentir parte de algo mucho más grande que tú?", "What experience made you feel part of something much bigger than yourself?"),
      ],
      starters: [t("Me da sentido…", "What gives me meaning is…"), t("Una vida espiritual…", "A spiritual life…"), t("Me gustaría dejar…", "I would like to leave…")],
    },
  ],
};
