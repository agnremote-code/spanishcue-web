// El billete ganador · B2: money and society: ruined winners, inequality,
// investing and crypto, taxes on fortunes, money and happiness. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Un billete ganador no solo cambia una vida: dice mucho de una sociedad. Hoy hablas de ganadores que se arruinaron, de desigualdad, de inversiones arriesgadas, de impuestos y de si el dinero da la felicidad.", "A winning ticket doesn't just change a life: it says a lot about a society. Today you talk about winners who went broke, inequality, risky investments, taxes and whether money brings happiness."),
  categorias: [
    {
      icon: "📰", title: t("Ganadores arruinados", "Winners who went broke"),
      questions: [
        t("¿Por qué crees que tantos ganadores de lotería se arruinan en pocos años?", "Why do you think so many lottery winners go broke within a few years?"),
        t("¿Qué error cometerías tú con más probabilidad si te hicieras rico o rica de golpe?", "What mistake would you most likely make if you suddenly became rich?"),
        t("¿Qué consejo le daría un buen asesor a alguien que acaba de ganar millones?", "What advice would a good adviser give someone who has just won millions?"),
        t("¿Qué historia de alguien que lo perdió todo te impresionó, en la vida real o en la ficción?", "Whose story of losing everything impressed you, in real life or in fiction?"),
        t("¿Qué tipo de persona crees que maneja mejor un golpe de suerte: la ahorradora o la soñadora?", "What kind of person do you think handles a stroke of luck better: the saver or the dreamer?"),
      ],
      starters: [t("El problema de fondo es…", "The underlying problem is…"), t("Me temo que yo…", "I'm afraid that I…"), t("Le aconsejaría que…", "I would advise them to…")],
    },
    {
      icon: "⚖️", title: t("Desigualdad", "Inequality"),
      questions: [
        t("¿Qué desigualdad económica de tu ciudad te parece más visible y más injusta?", "What economic inequality in your city seems most visible and most unfair to you?"),
        t("¿Qué opinas de que una persona pueda ganar en un día lo que otra gana en toda su vida?", "What do you think of one person being able to earn in a day what another earns in a lifetime?"),
        t("¿Hasta qué punto el lugar donde naces decide el dinero que tendrás?", "To what extent does where you are born decide the money you will have?"),
        t("¿Qué medida reduciría de verdad la distancia entre ricos y pobres en tu país?", "What measure would really reduce the gap between rich and poor in your country?"),
        t("¿Qué te dice de una sociedad que tanta gente ponga su esperanza en un billete de lotería?", "What does it say about a society that so many people put their hope in a lottery ticket?"),
      ],
      starters: [t("Lo que más se nota es…", "What is most noticeable is…"), t("Me parece difícil de justificar que…", "It seems hard to justify that…"), t("Una medida eficaz sería…", "An effective measure would be…")],
    },
    {
      icon: "📈", title: t("Invertir y arriesgar", "Investing and taking risks"),
      questions: [
        t("¿Qué harías con el premio: invertirlo, comprar inmuebles o guardarlo en el banco?", "What would you do with the prize: invest it, buy property or keep it in the bank?"),
        t("¿Qué opinas de las criptomonedas y de las personas que se hicieron ricas o se arruinaron con ellas?", "What do you think of cryptocurrencies and the people who got rich or went broke with them?"),
        t("¿Qué riesgo económico tomaste alguna vez y cómo salió?", "What financial risk did you ever take, and how did it turn out?"),
        t("¿Qué te parecen los jóvenes que invierten en bolsa con aplicaciones desde su móvil?", "What do you think of young people who invest in the stock market with apps on their phone?"),
        t("¿Qué diferencia hay para ti entre invertir y apostar?", "What is the difference for you between investing and betting?"),
      ],
      starters: [t("Lo diversificaría entre…", "I would spread it between…"), t("Me parecen…", "I think they're…"), t("La diferencia es que…", "The difference is that…")],
    },
    {
      icon: "🏛️", title: t("Impuestos y fortunas", "Taxes and fortunes"),
      questions: [
        t("¿Qué parte de un premio de lotería debería quedarse el Estado en impuestos?", "What part of a lottery prize should the state keep in taxes?"),
        t("¿Qué opinas de los impuestos especiales a las grandes fortunas?", "What do you think of special taxes on great fortunes?"),
        t("¿Por qué tantos millonarios se van a vivir a países con menos impuestos, y qué te parece?", "Why do so many millionaires move to countries with lower taxes, and what do you think of it?"),
        t("¿Qué servicio público pagarías con gusto con tus impuestos si fueras millonario o millonaria?", "Which public service would you gladly pay for with your taxes if you were a millionaire?"),
        t("¿Qué te parece más justo: un impuesto igual para todos o uno que suba según lo que ganas?", "What seems fairer to you: the same tax for everyone or one that rises with what you earn?"),
      ],
      starters: [t("Me parecería razonable que…", "It would seem reasonable to me that…"), t("Lo entiendo, pero…", "I understand it, but…"), t("Pagaría con gusto…", "I would gladly pay for…")],
    },
    {
      icon: "😊", title: t("¿El dinero da la felicidad?", "Does money bring happiness?"),
      questions: [
        t("¿A partir de qué cantidad crees que más dinero ya no te haría más feliz?", "From what amount do you think more money would no longer make you happier?"),
        t("¿Qué cosa que no se compra con dinero te da más felicidad que cualquier compra?", "What thing that money can't buy gives you more happiness than any purchase?"),
        t("¿Qué problemas nuevos crees que trae el dinero a quien no estaba acostumbrado?", "What new problems do you think money brings to someone who wasn't used to it?"),
        t("¿Qué persona de tu entorno es feliz con muy poco, y qué aprendes de ella?", "Who around you is happy with very little, and what do you learn from them?"),
        t("¿Qué te preocupa más del futuro: tener poco dinero o tener poco tiempo?", "What worries you more about the future: having little money or having little time?"),
      ],
      starters: [t("A partir de…", "From… onwards…"), t("Lo que más feliz me hace es…", "What makes me happiest is…"), t("Me preocupa más… porque…", "What worries me more is… because…")],
    },
    {
      icon: "🏘️", title: t("El precio de vivir", "The cost of living"),
      questions: [
        t("¿Qué cuesta hoy en tu ciudad que hace diez años era mucho más barato?", "What costs money in your city today that was much cheaper ten years ago?"),
        t("¿Qué parte de tu sueldo, o del de alguien de tu entorno, se va solo en el alquiler?", "What part of your salary, or of someone around you, goes on rent alone?"),
        t("¿Qué harías con el premio para ayudar a resolver el problema de la vivienda?", "What would you do with the prize to help solve the housing problem?"),
        t("¿Qué opinas de los fondos de inversión que compran edificios enteros para alquilar?", "What do you think of investment funds that buy whole buildings to rent out?"),
        t("¿Qué renuncia te obliga hoy el precio de la vida que antes no tenías que hacer?", "What sacrifice does the cost of living force on you today that you didn't have to make before?"),
      ],
      starters: [t("Antes costaba… y ahora…", "It used to cost… and now…"), t("Se va casi la mitad en…", "Almost half goes on…"), t("Me obliga a renunciar a…", "It forces me to give up…")],
    },
  ],
};
