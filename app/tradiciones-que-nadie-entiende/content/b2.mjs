// Tradiciones que nadie entiende · B2: traditions in debate: mass tourism,
// controversial festivals, gender roles, religion and invented customs. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Las tradiciones no son inocentes: atraen turistas, provocan polémicas, reparten papeles entre hombres y mujeres y cambian con cada generación. Hoy debates cuáles merecen sobrevivir y cuáles no.", "Traditions aren't innocent: they attract tourists, spark controversy, assign roles to men and women and change with every generation. Today you debate which deserve to survive and which don't."),
  categorias: [
    {
      icon: "📸", title: t("Fiestas tomadas por el turismo", "Festivals taken over by tourism"),
      questions: [
        t("¿Qué fiesta local se ha convertido en un espectáculo para turistas y ha perdido su sentido original?", "Which local festival has become a show for tourists and lost its original meaning?"),
        t("¿Qué opinas de las ciudades que limitan el número de visitantes durante sus fiestas más famosas?", "What do you think of cities that limit the number of visitors during their most famous festivals?"),
        t("¿Qué diferencia notas entre vivir una fiesta como vecino o vecina y verla como turista?", "What difference do you notice between living a festival as a local and watching it as a tourist?"),
        t("¿Qué beneficios y qué perjuicios trae a un pueblo que su fiesta se vuelva viral?", "What benefits and harms does it bring to a town when its festival goes viral?"),
        t("¿Qué fiesta de tu país recomendarías a un extranjero precisamente porque todavía no es famosa?", "Which festival in your country would you recommend to a foreigner precisely because it isn't famous yet?"),
      ],
      starters: [t("Antes era…, pero ahora…", "It used to be…, but now…"), t("Lo entiendo, aunque…", "I understand it, although…"), t("Le recomendaría… precisamente porque…", "I would recommend… precisely because…")],
    },
    {
      icon: "🐂", title: t("Tradiciones polémicas", "Controversial traditions"),
      questions: [
        t("¿Qué tradición de tu país genera más debate y en qué lado te sitúas tú?", "Which tradition in your country causes the most debate, and which side are you on?"),
        t("¿Basta con que algo sea tradicional para justificarlo cuando causa sufrimiento a animales?", "Is it enough for something to be traditional to justify it when it causes animals to suffer?"),
        t("¿Qué opinas de los petardos y fuegos artificiales que aterrorizan a mascotas y personas mayores?", "What do you think of firecrackers and fireworks that terrify pets and older people?"),
        t("¿Qué tradición que de pequeño o pequeña te parecía normal hoy te incomoda?", "Which tradition that seemed normal to you as a child makes you uncomfortable today?"),
        t("¿Quién debería decidir si una tradición polémica se prohíbe: los vecinos, el gobierno o los tribunales?", "Who should decide whether a controversial tradition is banned: residents, the government or the courts?"),
      ],
      starters: [t("Me sitúo claramente en…", "I'm clearly on the side of…"), t("Que sea tradición no justifica…", "Being a tradition doesn't justify…"), t("Antes no lo veía, pero ahora…", "I didn't see it before, but now…")],
    },
    {
      icon: "⚧️", title: t("Papeles de género", "Gender roles"),
      questions: [
        t("¿Qué tradición de tu familia reparte las tareas de forma desigual entre hombres y mujeres?", "Which tradition in your family divides tasks unequally between men and women?"),
        t("¿Qué opinas de las fiestas en las que durante siglos solo podían participar los hombres?", "What do you think of festivals in which only men could take part for centuries?"),
        t("¿Qué ritual de boda o de cortejo te parece machista aunque se haga con cariño?", "Which wedding or courtship ritual seems sexist to you even though it's done with affection?"),
        t("¿Cómo cambiarías una tradición para que fuera más igualitaria sin que perdiera su esencia?", "How would you change a tradition to make it more equal without losing its essence?"),
        t("¿Qué tradición creada por mujeres o para mujeres te parece que merece más visibilidad?", "Which tradition created by or for women do you think deserves more visibility?"),
      ],
      starters: [t("En mi familia, siempre son las mujeres quienes…", "In my family, it's always the women who…"), t("Me parece injusto que…", "It seems unfair to me that…"), t("Se podría mantener la esencia si…", "The essence could be kept if…")],
    },
    {
      icon: "⛪", title: t("Religión y fiestas laicas", "Religion and secular holidays"),
      questions: [
        t("¿Qué fiestas religiosas celebras sin ser creyente, y qué significan para ti?", "Which religious holidays do you celebrate without being a believer, and what do they mean to you?"),
        t("¿Qué opinas de que los festivos oficiales de muchos países sigan siendo religiosos?", "What do you think of many countries' official holidays still being religious?"),
        t("¿Cómo se viven en tu entorno las fiestas de otras religiones que han llegado con la inmigración?", "How are the holidays of other religions that have arrived with immigration experienced around you?"),
        t("¿Qué ritual laico ha sustituido en tu vida a una celebración religiosa?", "Which secular ritual has replaced a religious celebration in your life?"),
        t("¿Qué perdería una sociedad si dejara de tener fiestas compartidas por todos?", "What would a society lose if it no longer had holidays shared by everyone?"),
      ],
      starters: [t("Las celebro porque…", "I celebrate them because…"), t("Me parece lógico que…, aunque…", "It seems logical to me that…, although…"), t("Se perdería…", "What would be lost is…")],
    },
    {
      icon: "🌐", title: t("Globalización de las costumbres", "The globalisation of customs"),
      questions: [
        t("¿Qué costumbre local de tu país crees que desaparecerá en una generación por la globalización?", "Which local custom in your country do you think will disappear within a generation because of globalisation?"),
        t("¿Qué tradición extranjera adoptó tu generación y tus padres no terminan de entender?", "Which foreign tradition did your generation adopt that your parents don't quite understand?"),
        t("¿Hasta qué punto las plataformas y las redes están uniformando cómo celebramos en todo el mundo?", "To what extent are platforms and social media making the way we celebrate the same all over the world?"),
        t("¿Qué tradición de tu país se exporta mal, convertida en un estereotipo?", "Which tradition from your country is exported badly, turned into a stereotype?"),
        t("¿Qué fusión de tradiciones de dos culturas te parece especialmente bonita?", "Which fusion of traditions from two cultures seems especially beautiful to you?"),
      ],
      starters: [t("Me temo que desaparecerá…", "I'm afraid … will disappear."), t("Mis padres no entienden que…", "My parents don't understand that…"), t("Se exporta como un tópico:…", "It's exported as a cliché:…")],
    },
    {
      icon: "✨", title: t("Inventar tradiciones", "Inventing traditions"),
      questions: [
        t("¿Qué tradición inventada por tu familia o tus amigos ya parece de toda la vida?", "Which tradition invented by your family or friends already seems to have existed forever?"),
        t("¿Qué tradición crearías para tu barrio para que los vecinos se conocieran de verdad?", "What tradition would you create for your neighbourhood so that the residents really got to know each other?"),
        t("¿Qué costumbre nueva debería existir para acompañar momentos que hoy no tienen ritual, como una mudanza o un despido?", "What new custom should exist to mark moments that have no ritual today, like a move or being fired?"),
        t("¿Qué tradición abandonarías sin pena y cuál defenderías hasta el final?", "Which tradition would you drop without regret, and which would you defend to the end?"),
        t("¿Qué tradición te gustaría que tus nietos siguieran haciendo cuando tú ya no estés?", "Which tradition would you like your grandchildren to keep doing when you're gone?"),
      ],
      starters: [t("Empezó como una broma y ahora…", "It started as a joke and now…"), t("Propondría que cada año…", "I would propose that every year…"), t("Me gustaría que siguieran…", "I would like them to keep…")],
    },
  ],
};
