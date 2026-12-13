// El billete ganador · C1: money and identity, merit, inheritance, the limits
// of philanthropy and the taboo of talking about money. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Hoy el billete ganador es una excusa para hablar de lo que casi nunca hablamos: cuánto dinero tenemos, de dónde viene, qué nos debe y qué nos exige. Las preguntas van al hueso.", "Today the winning ticket is an excuse to talk about what we almost never talk about: how much money we have, where it comes from, what it owes us and what it demands of us. The questions go to the bone."),
  categorias: [
    {
      icon: "🪪", title: t("Dinero e identidad", "Money and identity"),
      questions: [
        t("¿Qué parte de tu identidad depende de tu situación económica, aunque te cueste reconocerlo?", "What part of your identity depends on your economic situation, even if it's hard to admit?"),
        t("¿Qué te revela de alguien la manera en que gasta, más que la cantidad que tiene?", "What does the way someone spends reveal about them, more than the amount they have?"),
        t("¿Cómo cambiaría tu forma de relacionarte con los demás si pasaras de golpe a otra clase social?", "How would the way you relate to others change if you suddenly moved to another social class?"),
        t("¿Qué hábito de consumo de tu infancia delata todavía tu origen?", "Which consumer habit from your childhood still gives away your background?"),
        t("¿Qué te incomoda de tu propia relación con el dinero cuando la miras con honestidad?", "What makes you uncomfortable about your own relationship with money when you look at it honestly?"),
      ],
      starters: [t("Me cuesta reconocerlo, pero…", "It's hard to admit, but…"), t("Me dice mucho que…", "It tells me a lot that…"), t("Todavía me delata…", "It still gives me away…")],
    },
    {
      icon: "🏅", title: t("Mérito y suerte", "Merit and luck"),
      questions: [
        t("¿Qué parte de lo que tienes atribuyes a tu esfuerzo y qué parte a circunstancias que no elegiste?", "How much of what you have do you put down to your effort, and how much to circumstances you didn't choose?"),
        t("¿Qué te parece el discurso de que cualquiera puede hacerse rico si trabaja lo suficiente?", "What do you think of the message that anyone can get rich if they work hard enough?"),
        t("¿Merece menos admiración una fortuna ganada en la lotería que una heredada o una construida?", "Does a fortune won in the lottery deserve less admiration than one inherited or one built?"),
        t("¿Qué éxito económico de tu entorno consideras inmerecido, y por qué te molesta?", "Which economic success around you do you consider undeserved, and why does it bother you?"),
        t("¿Cómo cambiaría la sociedad si todos reconociéramos el peso real de la suerte en nuestras vidas?", "How would society change if we all recognised the real weight of luck in our lives?"),
      ],
      starters: [t("Si soy sincero o sincera,…", "If I'm honest,…"), t("Ese discurso olvida que…", "That message forgets that…"), t("Me molesta porque…", "It bothers me because…")],
    },
    {
      icon: "🏚️", title: t("Herencias", "Inheritances"),
      questions: [
        t("¿Qué herencia, material o no, has recibido de tu familia y qué peso tiene en tu vida?", "What inheritance, material or not, have you received from your family, and how much weight does it have in your life?"),
        t("¿Qué opinas de los impuestos sobre las herencias: justicia social o castigo al ahorro familiar?", "What do you think of inheritance taxes: social justice or a punishment for family savings?"),
        t("¿Qué conflicto familiar por una herencia conoces de cerca, y qué revela de las relaciones?", "What family conflict over an inheritance do you know closely, and what does it reveal about relationships?"),
        t("¿Qué dejarías tú en herencia si pudieras elegir libremente, sin pensar en el dinero?", "What would you leave as an inheritance if you could choose freely, without thinking about money?"),
        t("¿Hasta qué punto una herencia grande puede convertirse en una carga para quien la recibe?", "To what extent can a large inheritance become a burden for the person who receives it?"),
      ],
      starters: [t("Heredé… y eso…", "I inherited… and that…"), t("Me inclino a pensar que…", "I'm inclined to think that…"), t("Dejaría…", "I would leave…")],
    },
    {
      icon: "🎗️", title: t("Los límites de la filantropía", "The limits of philanthropy"),
      questions: [
        t("¿Qué te parece que los grandes millonarios decidan con sus donaciones qué problemas del mundo merecen atención?", "What do you think of the super-rich deciding with their donations which of the world's problems deserve attention?"),
        t("¿Cuánto tiene la filantropía de devolver a la sociedad y cuánto de comprar una imagen y pagar menos impuestos?", "How much of philanthropy is giving back to society, and how much is buying an image and paying less tax?"),
        t("¿Qué causa apoyarías con una fortuna sabiendo que no te daría ninguna visibilidad?", "What cause would you support with a fortune knowing it would give you no visibility at all?"),
        t("¿Qué diferencia moral hay entre donar en secreto y donar delante de las cámaras?", "What moral difference is there between donating in secret and donating in front of the cameras?"),
        t("¿Qué obligación tiene quien gana un premio enorme con la comunidad que le vendió el billete?", "What obligation does someone who wins a huge prize have to the community that sold them the ticket?"),
      ],
      starters: [t("Me inquieta que…", "It worries me that…"), t("Puede ser las dos cosas a la vez:…", "It can be both things at once:…"), t("Moralmente, la diferencia está en…", "Morally, the difference lies in…")],
    },
    {
      icon: "🛍️", title: t("Consumir para ser", "Consuming in order to be"),
      questions: [
        t("¿Qué compra reciente hiciste más por cómo te hace sentir que por lo que realmente necesitabas?", "Which recent purchase did you make more for how it makes you feel than for what you really needed?"),
        t("¿Por qué crees que los objetos de lujo siguen siendo símbolos de éxito en plena crisis climática?", "Why do you think luxury goods are still symbols of success in the middle of the climate crisis?"),
        t("¿Qué tendencia de consumo de tu generación te parece más absurda, y en cuál caes tú?", "Which consumer trend of your generation seems most absurd to you, and which do you fall for?"),
        t("¿Qué te dejaría de interesar si te tocara la lotería, precisamente porque ya podrías tenerlo?", "What would stop interesting you if you won the lottery, precisely because you could already have it?"),
        t("¿Qué te parece el movimiento de quienes deciden vivir con lo mínimo por convicción?", "What do you think of the movement of people who choose to live with the minimum out of conviction?"),
      ],
      starters: [t("La compré porque me hacía sentir…", "I bought it because it made me feel…"), t("Caigo, sin ir más lejos, en…", "I fall for, to give an example,…"), t("Dejaría de interesarme…", "I would stop being interested in…")],
    },
    {
      icon: "🤐", title: t("El tabú del dinero", "The money taboo"),
      questions: [
        t("¿Por qué en tu cultura es de mala educación preguntar cuánto gana alguien, y a quién beneficia ese silencio?", "Why is it rude in your culture to ask how much someone earns, and who benefits from that silence?"),
        t("¿Qué conversación sobre dinero te ha resultado más incómoda con tu familia o tu pareja?", "Which conversation about money has been most uncomfortable for you with your family or partner?"),
        t("¿Qué opinas de las empresas que publican los sueldos de todos sus empleados?", "What do you think of companies that publish the salaries of all their employees?"),
        t("¿Qué secreto económico guardan muchas familias, aunque todos lo intuyan?", "What financial secret do many families keep, even though everyone suspects it?"),
        t("¿Qué cambiaría en tu entorno si todos supiéramos lo que ganan los demás?", "What would change around you if we all knew what others earn?"),
      ],
      starters: [t("Ese silencio beneficia sobre todo a…", "That silence benefits above all…"), t("La más incómoda fue…", "The most uncomfortable one was…"), t("Si lo supiéramos,…", "If we knew,…")],
    },
  ],
};
