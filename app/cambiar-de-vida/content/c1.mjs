// Cambiar de vida · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de fondo: empezar de cero, la identidad, tener hijos, la desigualdad, el arte y envejecer. Reflexionas, defiendes tu postura y exploras matices.", "Six deep topics: starting from scratch, identity, having children, inequality, art and growing old. You reflect, defend your position and explore nuances."),
  categorias: [
    {
      icon: "🌱", title: t("Empezar de cero", "Starting from scratch"),
      questions: [
        t("¿Qué distingue una huida de un nuevo comienzo cuando alguien lo deja todo?", "What distinguishes running away from a new beginning when someone leaves everything?"),
        t("¿Qué privilegios hacen falta para poder permitirse empezar de cero?", "What privileges do you need to be able to afford to start from scratch?"),
        t("¿Qué te costaría más soltar si mañana tuvieras que reconstruir tu vida en otro sitio?", "What would be hardest to let go of if tomorrow you had to rebuild your life somewhere else?"),
        t("¿Hasta qué punto el miedo al qué dirán frena los cambios que la gente desea?", "To what extent does fear of what people will say hold back the changes people want?"),
        t("¿Qué historia de alguien que empezó de nuevo te inspira o te inquieta?", "Whose story of starting again inspires or unsettles you?"),
      ],
      starters: [t("La diferencia está en…", "The difference lies in…"), t("Lo que más me costaría soltar…", "What would be hardest to let go of…"), t("Me inspira la historia de…", "I'm inspired by the story of…")],
    },
    {
      icon: "🪞", title: t("La identidad", "Identity"),
      questions: [
        t("¿Qué pesa más en tu identidad: tu lugar de nacimiento, tu crianza o tus propias elecciones?", "What weighs more in your identity: where you were born, how you were raised or your own choices?"),
        t("¿Cambia tu personalidad cuando hablas otro idioma?", "Does your personality change when you speak another language?"),
        t("¿Qué etiqueta te pusieron de joven que tardaste años en quitarte?", "What label were you given when you were young that took you years to shake off?"),
        t("¿En qué contextos sientes que tienes que esconder una parte de ti?", "In what contexts do you feel you have to hide a part of yourself?"),
        t("¿Puede una persona pertenecer de verdad a dos culturas a la vez?", "Can a person truly belong to two cultures at the same time?"),
      ],
      starters: [t("Creo que pesa más…", "I think what weighs more is…"), t("En otro idioma soy…", "In another language I am…"), t("Me pusieron la etiqueta de…", "I was labelled as…")],
    },
    {
      icon: "👶", title: t("Tener hijos", "Having children"),
      questions: [
        t("¿Por qué cada vez más personas deciden no tener hijos?", "Why are more and more people deciding not to have children?"),
        t("¿Qué presión social existe alrededor de la maternidad y la paternidad en tu entorno?", "What social pressure exists around motherhood and fatherhood around you?"),
        t("¿Qué repetirías y qué evitarías de la forma en que te educaron?", "What would you repeat and what would you avoid from the way you were raised?"),
        t("¿Qué se aprende de la vida cuidando a un niño, sea propio o no?", "What do you learn about life by looking after a child, whether your own or not?"),
        t("¿Qué consecuencias tiene la maternidad en la carrera de las mujeres, y qué habría que cambiar?", "What consequences does motherhood have on women's careers, and what should change?"),
      ],
      starters: [t("Cada vez más gente…", "More and more people…"), t("Repetiría…", "I would repeat…"), t("Habría que cambiar…", "What should change is…")],
    },
    {
      icon: "⚖️", title: t("La desigualdad", "Inequality"),
      questions: [
        t("¿Qué desigualdad de tu entorno te resulta más difícil de aceptar?", "What inequality around you do you find hardest to accept?"),
        t("¿Cuánto de tu éxito se debe al esfuerzo y cuánto al lugar donde naciste?", "How much of your success is due to effort and how much to where you were born?"),
        t("¿Qué hacemos con las grandes fortunas: las respetamos, las limitamos o las gravamos?", "What do we do with great fortunes: respect them, limit them or tax them?"),
        t("¿Qué medida concreta reduciría la brecha entre ricos y pobres en tu país?", "What concrete measure would narrow the gap between rich and poor in your country?"),
        t("¿Cuándo te diste cuenta por primera vez de que no todos parten del mismo punto?", "When did you first realise that not everyone starts from the same place?"),
      ],
      starters: [t("Me cuesta aceptar…", "I find it hard to accept…"), t("Mi éxito se debe…", "My success is due to…"), t("Una medida concreta sería…", "A concrete measure would be…")],
    },
    {
      icon: "🎨", title: t("El arte", "Art"),
      questions: [
        t("¿Qué obra de arte, canción o libro te removió por dentro de verdad?", "Which work of art, song or book truly stirred you inside?"),
        t("¿El arte debe incomodar o puede limitarse a ser bello?", "Should art make us uncomfortable, or can it just be beautiful?"),
        t("¿Se puede separar una obra de la conducta de quien la creó?", "Can you separate a work from the behaviour of the person who created it?"),
        t("¿Qué pasará con el valor del arte cuando la inteligencia artificial cree obras perfectas?", "What will happen to the value of art when artificial intelligence creates perfect works?"),
        t("¿Qué expresión artística practicarías si no tuvieras miedo al ridículo?", "What form of art would you practise if you weren't afraid of looking ridiculous?"),
      ],
      starters: [t("Me removió…", "What stirred me was…"), t("Para mí el arte debe…", "For me art should…"), t("Si no tuviera miedo, haría…", "If I weren't afraid, I would…")],
    },
    {
      icon: "🍂", title: t("Envejecer", "Growing old"),
      questions: [
        t("¿Qué afición nueva te gustaría empezar a los setenta?", "What new hobby would you like to start at seventy?"),
        t("¿Por qué nuestra sociedad esconde la vejez en vez de celebrarla?", "Why does our society hide old age instead of celebrating it?"),
        t("¿Qué ganas con la edad que no cambiarías por volver a tener veinte?", "What do you gain with age that you wouldn't trade to be twenty again?"),
        t("¿Quién debería cuidar a los mayores: la familia, el Estado o ellos mismos?", "Who should look after older people: the family, the state or themselves?"),
        t("¿Qué persona mayor admiras por su forma de vivir los años?", "Which older person do you admire for the way they live their years?"),
      ],
      starters: [t("A los setenta empezaría…", "At seventy I would start…"), t("Con la edad gané…", "With age I gained…"), t("Admiro a…", "I admire…")],
    },
  ],
};
