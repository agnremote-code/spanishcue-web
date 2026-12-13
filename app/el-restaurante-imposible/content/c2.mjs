// El restaurante imposible · C2: a restaurant that serves what you never said.
// Hospitality, hunger, taste, nostalgia and power, with room for full argument. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("El último restaurante imposible no tiene carta: el maître te mira, adivina lo que nunca dijiste y te lo sirve en un plato. Las preguntas de esta noche van de la mesa a la memoria, al poder, a la lengua y al deseo.", "The last impossible restaurant has no menu: the maître d' looks at you, guesses what you never said and serves it to you on a plate. Tonight's questions go from the table to memory, power, language and desire."),
  categorias: [
    {
      icon: "🫖", title: t("La hospitalidad", "Hospitality"),
      questions: [
        t("¿Qué te enseñó tu familia sobre cómo recibir a alguien en casa, y qué de eso has decidido desaprender?", "What did your family teach you about welcoming someone into your home, and what of that have you decided to unlearn?"),
        t("¿Hasta qué punto la hospitalidad de un pueblo es genuina y hasta qué punto es una forma de controlar al forastero?", "To what extent is a people's hospitality genuine, and to what extent is it a way of controlling the outsider?"),
        t("¿Qué gesto de un anfitrión te hizo sentir bienvenido o bienvenida de verdad, más allá de la comida?", "What gesture from a host made you feel truly welcome, beyond the food?"),
        t("¿Qué ocurre con la tradición de la casa abierta en ciudades donde casi nadie puede pagar un piso con espacio para invitar?", "What happens to the open-house tradition in cities where almost nobody can afford a flat with room for guests?"),
        t("¿Qué invitado te puso en un aprieto tan grande que todavía repasas cómo deberías haber reaccionado?", "What guest put you in such a tight spot that you still go over how you should have reacted?"),
      ],
      starters: [t("En mi casa se daba por hecho que…", "At home it was taken for granted that…"), t("Sospecho que tras la generosidad hay…", "I suspect that behind the generosity there's…"), t("Todavía me pregunto si debería haber…", "I still wonder whether I should have…")],
    },
    {
      icon: "🌾", title: t("El hambre y la abundancia", "Hunger and abundance"),
      questions: [
        t("¿Cómo se explica que en un planeta que produce comida de sobra siga habiendo hambre, y quién tiene la culpa?", "How can there still be hunger on a planet that produces more than enough food, and who is to blame?"),
        t("¿Qué relación tienes con la sensación de hambre: la temes, la buscas, la ignoras o la controlas?", "What is your relationship with feeling hungry: do you fear it, seek it, ignore it or control it?"),
        t("¿Qué huella dejó en tu familia una época de escasez, aunque ya nadie hable de ella?", "What mark did a time of scarcity leave on your family, even if nobody talks about it anymore?"),
        t("¿Qué opinas de los fármacos que eliminan el apetito y que tantas personas usan hoy para adelgazar?", "What do you think of the appetite-suppressing drugs so many people use today to lose weight?"),
        t("¿En qué momento de tu vida fuiste consciente de que comer tres veces al día era un privilegio?", "At what point in your life did you realise that eating three times a day was a privilege?"),
      ],
      starters: [t("No es un problema de producción sino de…", "It's not a production problem but a problem of…"), t("Mi relación con el hambre es…", "My relationship with hunger is…"), t("Lo que me inquieta de esos fármacos es…", "What worries me about those drugs is…")],
    },
    {
      icon: "👅", title: t("El gusto, ¿se educa?", "Can taste be educated?"),
      questions: [
        t("¿Qué sabor aprendiste a disfrutar a fuerza de insistencia, y qué dice eso de la naturaleza del gusto?", "What flavour did you learn to enjoy through persistence, and what does that say about the nature of taste?"),
        t("¿Existe el buen gusto en la comida o es solo el gusto de quienes tienen el poder de definirlo?", "Is there such a thing as good taste in food, or is it just the taste of those with the power to define it?"),
        t("¿Qué placer culinario tuyo consideran vulgar los demás y defiendes sin el menor complejo?", "What food pleasure of yours do others consider vulgar that you defend without the slightest shame?"),
        t("¿Cómo cambió tu paladar al vivir en otro lugar o al convivir con alguien de otra cultura?", "How did your palate change when you lived somewhere else or lived with someone from another culture?"),
        t("¿Qué perderíamos si la industria lograra que todos los productos supieran exactamente igual en cualquier rincón del mundo?", "What would we lose if industry managed to make every product taste exactly the same anywhere in the world?"),
      ],
      starters: [t("Al principio me resultaba insoportable, pero…", "At first I found it unbearable, but…"), t("Lo que llamamos buen gusto suele ser…", "What we call good taste is usually…"), t("Lo defiendo sin complejos porque…", "I defend it unashamedly because…")],
    },
    {
      icon: "📜", title: t("Las palabras de la mesa", "The words of the table"),
      questions: [
        t("¿Qué expresión de tu idioma relacionada con la comida no tiene traducción posible y qué revela de tu cultura?", "What food-related expression in your language is impossible to translate, and what does it reveal about your culture?"),
        t("¿Qué palabra de la cocina de tu abuela ya no entiende nadie de las nuevas generaciones?", "What word from your grandmother's kitchen does nobody in the new generations understand anymore?"),
        t("¿Por qué tantas metáforas del amor y del deseo se construyen con el lenguaje de la comida?", "Why are so many metaphors for love and desire built with the language of food?"),
        t("¿Qué refrán sobre la mesa te parece de una sabiduría indiscutible y cuál de una crueldad disimulada?", "What saying about the table seems indisputably wise to you, and which seems to hide a quiet cruelty?"),
        t("¿Cómo describirías el sabor de tu infancia a alguien que nunca ha estado en tu país?", "How would you describe the taste of your childhood to someone who has never been to your country?"),
      ],
      starters: [t("No hay forma de traducir… sin perder…", "There's no way to translate … without losing…"), t("Ese refrán esconde…", "That saying hides…"), t("Para describirlo tendría que hablar de…", "To describe it I'd have to talk about…")],
    },
    {
      icon: "👑", title: t("La comida y el poder", "Food and power"),
      questions: [
        t("¿Qué te dice de una sociedad quién cocina, quién sirve y quién se sienta a la mesa?", "What does who cooks, who serves and who sits at the table tell you about a society?"),
        t("¿Qué peso deberían tener las multinacionales de la alimentación en las políticas de salud pública?", "How much weight should food multinationals have in public health policy?"),
        t("¿Qué banquete histórico o político te parece el símbolo perfecto de una época?", "What historical or political banquet seems to you the perfect symbol of an era?"),
        t("¿En qué medida decide un algoritmo de reparto lo que come hoy una ciudad entera?", "To what extent does a delivery algorithm decide what a whole city eats today?"),
        t("¿Qué cambiarías del sistema alimentario si tuvieras un poder absoluto durante un solo año?", "What would you change about the food system if you had absolute power for just one year?"),
      ],
      starters: [t("Basta con mirar quién friega los platos para…", "You only have to look at who washes the dishes to…"), t("Me parece peligroso que…", "I think it's dangerous that…"), t("Empezaría por…", "I'd start with…")],
    },
    {
      icon: "🌒", title: t("Lo que nunca dijiste", "What you never said"),
      questions: [
        t("¿Qué te gustaría que te sirvieran en un plato, si el plato pudiera contener algo que no es comida?", "What would you like to be served on a plate, if the plate could hold something that isn't food?"),
        t("¿Qué comida rechazaste por orgullo en un momento en que en realidad necesitabas que alguien te cuidara?", "What food did you turn down out of pride at a moment when you actually needed someone to take care of you?"),
        t("¿Qué cena de tu vida repetirías idéntica, aunque supieras cómo terminó?", "What dinner in your life would you repeat exactly, even knowing how it ended?"),
        t("¿Qué le dirías hoy, sentado o sentada a una mesa, a alguien con quien nunca llegaste a hacer las paces?", "What would you say today, sitting at a table, to someone you never made peace with?"),
        t("¿Qué plato dejarías como herencia si tuvieras que resumir en él tu manera de querer?", "What dish would you leave as an inheritance if you had to sum up in it your way of loving?"),
      ],
      starters: [t("Me servirían…", "They'd serve me…"), t("Por orgullo dije que no a…", "Out of pride I said no to…"), t("Lo repetiría tal cual porque…", "I'd repeat it just as it was because…")],
    },
  ],
};
