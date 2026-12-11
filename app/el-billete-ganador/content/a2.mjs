// El billete ganador · A2: your real stories with money: first wages, best
// and worst purchases, money lost and found, lucky days. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Antes de imaginar qué harías con el billete ganador, recuerdas tu historia con el dinero: tu primer sueldo, tus compras más locas, el dinero que perdiste y los días en que tuviste suerte.", "Before imagining what you would do with the winning ticket, you remember your history with money: your first salary, your craziest purchases, the money you lost and the days when you were lucky."),
  categorias: [
    {
      icon: "💵", title: t("Tu primer dinero", "Your first money"),
      questions: [
        t("¿Cuál fue tu primer trabajo pagado y cuánto ganabas?", "What was your first paid job, and how much did you earn?"),
        t("¿En qué gastaste tu primer sueldo?", "What did you spend your first salary on?"),
        t("¿Qué te daban tus padres o tus abuelos para gastar cuando eras pequeño o pequeña?", "What did your parents or grandparents give you to spend when you were little?"),
        t("¿Qué hacías para ganar un poco de dinero de adolescente?", "What did you do to earn a little money as a teenager?"),
        t("¿Qué frase sobre el dinero repetían tus padres o tus abuelos?", "What phrase about money did your parents or grandparents repeat?"),
      ],
      starters: [t("Mi primer trabajo fue…", "My first job was…"), t("Con mi primer sueldo…", "With my first salary…"), t("En casa me decían que…", "At home they told me that…")],
    },
    {
      icon: "🛒", title: t("La mejor y la peor compra", "The best and the worst purchase"),
      questions: [
        t("¿Qué compra modesta te dio más alegría que cualquier capricho caro?", "What modest purchase gave you more joy than any expensive treat?"),
        t("¿Qué compraste en un momento de locura y después no usaste nunca?", "What did you buy in a moment of madness and then never use?"),
        t("¿Qué objeto barato te duró muchísimos años?", "What cheap object lasted you a great many years?"),
        t("¿Qué compra te hizo discutir con alguien de tu familia?", "What purchase made you argue with someone in your family?"),
        t("¿Qué cosa ahorraste meses para comprar?", "What did you save for months to buy?"),
      ],
      starters: [t("La mejor compra fue…", "The best purchase was…"), t("Me arrepentí de comprar…", "I regretted buying…"), t("Ahorré durante…", "I saved for…")],
    },
    {
      icon: "🔎", title: t("Perdido y encontrado", "Lost and found"),
      questions: [
        t("¿Qué dinero o qué objeto de valor perdiste y nunca apareció?", "What money or valuable object did you lose that never turned up?"),
        t("¿Qué encontraste en la calle o en un bolsillo viejo?", "What did you find in the street or in an old pocket?"),
        t("¿Qué hiciste la vez que alguien se equivocó y te dio más cambio?", "What did you do the time someone made a mistake and gave you too much change?"),
        t("¿Qué préstamo a un conocido terminó en olvido o en pelea?", "Which loan to an acquaintance ended up forgotten or in a fight?"),
        t("¿Qué estafa o engaño casi te pasó, o te pasó de verdad?", "What scam or trick almost happened to you, or really happened?"),
      ],
      starters: [t("Se me perdió… en…", "I lost… in…"), t("Encontré… y…", "I found… and…"), t("Casi me engañan cuando…", "I was almost tricked when…")],
    },
    {
      icon: "🎁", title: t("Regalos caros", "Expensive presents"),
      questions: [
        t("¿Cuál fue el regalo más caro que te hicieron?", "What was the most expensive present you were given?"),
        t("¿Qué joya, aparato o viaje regalaste con mucho esfuerzo?", "What jewellery, gadget or trip did you give with a lot of effort?"),
        t("¿Qué regalo barato te emocionó más que uno caro?", "What cheap present moved you more than an expensive one?"),
        t("¿Qué regalo de cumpleaños o de fiestas te pareció un error?", "Which birthday or holiday present seemed a mistake to you?"),
        t("¿Qué regalo te hiciste a ti para celebrar algo importante?", "What present did you give yourself to celebrate something important?"),
      ],
      starters: [t("Me regalaron…", "I was given…"), t("Cuando lo abrió,…", "When they opened it,…"), t("Para celebrarlo me compré…", "To celebrate, I bought myself…")],
    },
    {
      icon: "🍀", title: t("Días de suerte", "Lucky days"),
      questions: [
        t("¿Qué premio sorprendente te tocó en una tómbola, un concurso o una lotería de barrio?", "What surprising prize did you win in a raffle, a contest or a neighbourhood lottery?"),
        t("¿Qué día tuviste una suerte increíble?", "On which day did you have incredible luck?"),
        t("¿Qué juego de azar jugaba tu familia en las fiestas?", "What game of chance did your family play at holidays?"),
        t("¿Qué número o billete compraste por una corazonada?", "What number or ticket did you buy on a hunch?"),
        t("¿Qué encuentro por azar te llevó a un trabajo, una ciudad o una pareja?", "What chance encounter led you to a job, a city or a partner?"),
      ],
      starters: [t("Una vez gané…", "Once I won…"), t("Fue increíble porque…", "It was incredible because…"), t("Por casualidad…", "By chance…")],
    },
    {
      icon: "📉", title: t("Momentos difíciles", "Hard times"),
      questions: [
        t("¿Qué mes de tu vida fue el más difícil para llegar a fin de mes?", "Which month of your life was hardest for making ends meet?"),
        t("¿Qué cosa dejaste de comprar cuando tenías poco dinero?", "What did you stop buying when you had little money?"),
        t("¿Qué persona te prestó dinero o techo cuando estabas sin un euro?", "Who lent you money or a roof when you were broke?"),
        t("¿Qué aprendiste de una época con poco dinero?", "What did you learn from a time with little money?"),
        t("¿Qué truco para ahorrar aprendiste de tu familia?", "What saving trick did you learn from your family?"),
      ],
      starters: [t("Fue muy difícil cuando…", "It was very hard when…"), t("Me ayudó…", "I was helped by…"), t("Desde entonces sé…", "Since then I know…")],
    },
  ],
};
