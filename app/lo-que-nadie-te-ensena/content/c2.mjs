// Lo que nadie te enseña · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta: si la sabiduría se puede enseñar, la ironía, el silencio, la justicia, la lealtad y la idea de progreso.", "Six topics to think out loud: whether wisdom can be taught, irony, silence, justice, loyalty and the idea of progress."),
  categorias: [
    {
      icon: "🦉", title: t("¿Se puede enseñar la sabiduría?", "Can wisdom be taught?"),
      questions: [
        t("¿Qué distingue a una persona sabia de una simplemente culta o muy informada?", "What distinguishes a wise person from one who is simply cultured or well informed?"),
        t("¿Qué lecciones crees que solo se aprenden sufriendo, o romantizamos el dolor como maestro?", "Which lessons do you think are only learned through suffering, or do we romanticise pain as a teacher?"),
        t("¿Qué sabiduría de las personas mayores está desapareciendo sin que nadie la recoja?", "What wisdom of older people is disappearing without anyone collecting it?"),
        t("¿Por qué los consejos más sensatos suelen llegar justo cuando no estamos preparados para oírlos?", "Why does the most sensible advice usually come just when we aren't ready to hear it?"),
        t("¿Qué verdad sobre la vida intuías de joven y solo ahora podrías formular con palabras?", "Which truth about life did you sense when young that only now you could put into words?"),
      ],
      starters: [t("La sabiduría no consiste en…", "Wisdom doesn't consist in…"), t("Sospecho que romantizamos…", "I suspect we romanticise…"), t("Hoy podría formularlo así…", "Today I could put it like this…")],
    },
    {
      icon: "🎭", title: t("La ironía", "Irony"),
      questions: [
        t("¿Cuándo la ironía es una forma de inteligencia y cuándo un escudo para no comprometerse?", "When is irony a form of intelligence, and when is it a shield to avoid commitment?"),
        t("¿Qué se pierde en una conversación cuando todo se dice a medias y con distancia irónica?", "What is lost in a conversation when everything is said half-seriously and with ironic distance?"),
        t("¿Por qué la ironía viaja tan mal entre culturas e incluso entre generaciones?", "Why does irony travel so badly between cultures and even between generations?"),
        t("¿Qué ironía del destino en tu propia vida te sigue pareciendo digna de una novela?", "Which twist of fate in your own life still seems worthy of a novel?"),
        t("¿Puede una sociedad saturada de sarcasmo tomarse en serio sus propios problemas?", "Can a society saturated with sarcasm take its own problems seriously?"),
      ],
      starters: [t("La ironía me sirve para…", "Irony helps me to…"), t("Entre culturas se pierde porque…", "Between cultures it gets lost because…"), t("Una ironía del destino fue…", "A twist of fate was…")],
    },
    {
      icon: "🤫", title: t("El silencio", "Silence"),
      questions: [
        t("¿Qué silencio incómodo aprendiste a sostener en lugar de llenarlo con palabras?", "Which awkward silence have you learned to hold instead of filling it with words?"),
        t("¿En qué circunstancias guardar silencio te convierte en cómplice de lo que pasa?", "In what circumstances does keeping silent make you complicit in what is happening?"),
        t("¿Qué lugar tiene el silencio en una vida llena de notificaciones, ruido y pantallas?", "What place does silence have in a life full of notifications, noise and screens?"),
        t("¿Qué cosas importantes de tu familia se transmitieron precisamente a través de lo que nunca se dijo?", "Which important things in your family were passed on precisely through what was never said?"),
        t("¿Por qué ciertas culturas valoran el silencio en una conversación y otras lo viven como un fracaso?", "Why do some cultures value silence in a conversation while others experience it as a failure?"),
      ],
      starters: [t("Sostener un silencio sirve cuando…", "Holding a silence helps when…"), t("Callar es complicidad si…", "Keeping quiet is complicity if…"), t("En mi familia nunca se dijo…", "In my family it was never said…")],
    },
    {
      icon: "⚖️", title: t("La justicia", "Justice"),
      questions: [
        t("¿Qué injusticia presenciaste de niño que todavía influye en tu manera de ver el mundo?", "Which injustice did you witness as a child that still shapes the way you see the world?"),
        t("¿Qué debería pesar más en una sentencia: reparar a la víctima o transformar al culpable?", "What should weigh more in a sentence: making amends to the victim or transforming the offender?"),
        t("¿Hasta qué punto lo legal y lo justo se han separado en el mundo en que vivimos?", "To what extent have the legal and the just drifted apart in the world we live in?"),
        t("¿Cómo afecta a la convivencia que la gente sienta que la justicia es lenta o selectiva?", "How does it affect coexistence when people feel that justice is slow or selective?"),
        t("¿Qué sería para ti una sociedad justa, más allá de las leyes que tenga escritas?", "What would a fair society be for you, beyond the laws it has written down?"),
      ],
      starters: [t("De niño vi que…", "As a child I saw that…"), t("Debería pesar más…", "… should weigh more."), t("Una sociedad justa sería…", "A fair society would be…")],
    },
    {
      icon: "🛡️", title: t("La lealtad", "Loyalty"),
      questions: [
        t("¿Hasta dónde llega tu lealtad con un amigo que ha hecho algo que desapruebas?", "How far does your loyalty go with a friend who has done something you disapprove of?"),
        t("¿Tiene sentido hablar de lealtad hacia una empresa en un mercado laboral tan cambiante?", "Does it make sense to talk about loyalty to a company in such a changing job market?"),
        t("¿Qué conflicto entre lealtad y honestidad te tocó vivir y cómo lo resolviste?", "Which conflict between loyalty and honesty did you have to live through, and how did you resolve it?"),
        t("¿Por qué la traición de alguien cercano duele más que cualquier ataque de un enemigo?", "Why does betrayal by someone close hurt more than any attack by an enemy?"),
        t("¿Qué lealtades heredadas, a un club, un partido o una tierra, decidiste romper?", "Which inherited loyalties, to a club, a party or a homeland, did you decide to break?"),
      ],
      starters: [t("Mi lealtad llega hasta…", "My loyalty goes as far as…"), t("La honestidad ganó cuando…", "Honesty won when…"), t("Hay lealtades que conviene romper, como…", "Some loyalties are worth breaking, like…")],
    },
    {
      icon: "🚀", title: t("La idea de progreso", "The idea of progress"),
      questions: [
        t("¿En qué aspectos crees que vivimos mejor que nuestros abuelos y en cuáles claramente peor?", "In what ways do you think we live better than our grandparents, and in which clearly worse?"),
        t("¿Qué relación ves entre el progreso técnico y el progreso moral: van juntos o en direcciones opuestas?", "What relationship do you see between technical and moral progress: do they go together or in opposite directions?"),
        t("¿Qué avance celebrado hoy podría ser visto como un error dentro de cien años?", "Which advance celebrated today could be seen as a mistake a hundred years from now?"),
        t("¿Quién decide qué cuenta como progreso cuando los intereses de los países chocan?", "Who decides what counts as progress when countries' interests clash?"),
        t("¿Qué renunciarías a tener si eso garantizara un mundo más habitable para tus nietos?", "What would you give up having if it guaranteed a more liveable world for your grandchildren?"),
      ],
      starters: [t("Vivimos mejor en…", "We live better in…"), t("Dentro de cien años…", "A hundred years from now…"), t("Estaría dispuesto a renunciar a…", "I'd be willing to give up…")],
    },
  ],
};
