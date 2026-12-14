// El restaurante imposible · C1: the restaurant of last suppers. Food as
// identity, class, ethics, memory and ritual. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("En el restaurante imposible de hoy solo se sirven últimas cenas. Cada mesa esconde una pregunta sobre lo que la comida dice de nosotros: de dónde venimos, cuánto tenemos, qué creemos y a quién echamos de menos.", "In today's impossible restaurant, only last suppers are served. Each table hides a question about what food says about us: where we come from, how much we have, what we believe and who we miss."),
  categorias: [
    {
      icon: "🍷", title: t("Tu última cena", "Your last supper"),
      questions: [
        t("¿Qué menú elegirías para tu última cena y quién tendría que estar sentado a tu lado?", "What menu would you choose for your last supper, and who would have to be sitting next to you?"),
        t("¿Qué comida está tan ligada a una persona que ya no puedes probarla sin pensar en ella?", "What food is so tied to a person that you can no longer taste it without thinking of them?"),
        t("¿Qué plato te reconcilia con la vida después de una semana devastadora?", "What dish reconciles you with life after a devastating week?"),
        t("¿Qué sabor de tu infancia perseguiste durante años sin volver a encontrarlo?", "What childhood flavour did you chase for years without ever finding it again?"),
        t("¿Qué conversación pendiente te gustaría tener alrededor de una mesa antes de que sea tarde?", "What unfinished conversation would you like to have around a table before it's too late?"),
      ],
      starters: [t("Sin dudarlo, serviría…", "Without hesitation, I'd serve…"), t("No puedo probarlo sin acordarme de…", "I can't taste it without remembering…"), t("Me reconcilia con la vida…", "It reconciles me with life…")],
    },
    {
      icon: "🏷️", title: t("Comida y clase social", "Food and social class"),
      questions: [
        t("¿Qué alimento que antes se consideraba de pobres hoy se vende como manjar de lujo?", "What food that used to be considered poor people's food is now sold as a luxury delicacy?"),
        t("¿Qué te revela de una persona el tipo de restaurante que elige para una primera cita?", "What does the kind of restaurant someone chooses for a first date reveal about them?"),
        t("¿Hasta qué punto es la alimentación sana un privilegio de quienes tienen tiempo y dinero?", "To what extent is healthy eating a privilege of those who have time and money?"),
        t("¿Qué te incomoda de los restaurantes de alta cocina, aunque admires su creatividad?", "What makes you uncomfortable about fine-dining restaurants, even if you admire their creativity?"),
        t("¿Qué costumbre de mesa aprendiste de adulto o adulta para encajar en otro ambiente?", "What table manners did you learn as an adult to fit into another environment?"),
      ],
      starters: [t("Paradójicamente,…", "Paradoxically,…"), t("Me parece revelador que…", "I find it revealing that…"), t("Me incomoda que, en nombre de la creatividad,…", "It bothers me that, in the name of creativity,…")],
    },
    {
      icon: "🐄", title: t("La ética del plato", "The ethics of the plate"),
      questions: [
        t("¿Qué contradicción moral asumes cada vez que comes, y cómo convives con ella?", "What moral contradiction do you accept every time you eat, and how do you live with it?"),
        t("¿Debería el Estado gravar con impuestos los ultraprocesados como hace con el tabaco?", "Should the state tax ultra-processed food the way it taxes tobacco?"),
        t("¿Qué opinas de la presión social que sufren los veganos y de la que a veces ejercen?", "What do you think of the social pressure vegans face, and the pressure they sometimes exert?"),
        t("¿Qué responsabilidad tiene el consumidor en la explotación de quienes recogen la fruta que compra?", "What responsibility do consumers have for the exploitation of the people who pick the fruit they buy?"),
        t("¿Qué sacrificio gastronómico harías por coherencia, y cuál te parecería excesivo?", "What food sacrifice would you make for the sake of consistency, and which would seem excessive?"),
      ],
      starters: [t("Asumo la contradicción de…", "I accept the contradiction of…"), t("Estaría a favor siempre y cuando…", "I'd be in favour as long as…"), t("Me parece excesivo exigir que…", "I think it's excessive to demand that…")],
    },
    {
      icon: "✈️", title: t("Turismo gastronómico", "Food tourism"),
      questions: [
        t("¿Qué viaje planificaste en torno a la comida y qué descubriste más allá del plato?", "What trip did you plan around food, and what did you discover beyond the plate?"),
        t("¿Qué opinas de los barrios donde los mercados tradicionales se convirtieron en patios gastronómicos para turistas?", "What do you think of neighbourhoods where traditional markets became food halls for tourists?"),
        t("¿Qué plato de tu cultura se vende fuera con tan poca fidelidad que te parece una caricatura?", "What dish from your culture is sold abroad so unfaithfully that it seems like a caricature?"),
        t("¿Dónde termina el homenaje y empieza la apropiación cuando alguien vende comida de una tradición ajena?", "Where does homage end and appropriation begin when someone sells food from another tradition?"),
        t("¿Qué restaurante humilde te dio una experiencia más auténtica que cualquier sitio con estrellas?", "What humble restaurant gave you a more authentic experience than any starred place?"),
      ],
      starters: [t("Fui por la comida y me encontré con…", "I went for the food and found…"), t("Lo que antes era un mercado de barrio…", "What used to be a neighbourhood market…"), t("No lo llamaría apropiación si…", "I wouldn't call it appropriation if…")],
    },
    {
      icon: "🙏", title: t("Rituales alrededor de la mesa", "Rituals around the table"),
      questions: [
        t("¿Qué ritual de tu familia en torno a la comida te parecía absurdo y ahora defiendes?", "What family food ritual seemed absurd to you and do you now defend?"),
        t("¿Qué papel juegan el ayuno, la abstinencia o la moderación en tu cultura o en tu vida?", "What role do fasting, abstinence or moderation play in your culture or your life?"),
        t("¿Por qué crees que casi todas las celebraciones humanas giran en torno a una comida compartida?", "Why do you think almost all human celebrations revolve around a shared meal?"),
        t("¿Qué sobremesa recuerdas en la que se dijo algo que nadie se había atrevido a decir antes?", "What after-dinner conversation do you remember where something was said that nobody had dared to say before?"),
        t("¿Qué ritual cotidiano con la comida te ayuda a sentir que tu vida tiene un orden?", "What everyday food ritual helps you feel that your life has some order?"),
      ],
      starters: [t("De pequeño o pequeña me parecía…, pero hoy…", "As a child it seemed … to me, but today…"), t("Supongo que compartir la mesa es…", "I suppose sharing the table is…"), t("Aquella sobremesa…", "That after-dinner chat…")],
    },
    {
      icon: "🧂", title: t("El sabor de la memoria", "The taste of memory"),
      questions: [
        t("¿Qué receta familiar se perderá si nadie de tu generación se toma el trabajo de aprenderla?", "What family recipe will be lost if nobody in your generation takes the trouble to learn it?"),
        t("¿Qué te contaron tus mayores sobre épocas de hambre o escasez que te marcó?", "What did your elders tell you about times of hunger or scarcity that stayed with you?"),
        t("¿Qué comida te hace sentir extranjero o extranjera incluso en tu propio país?", "What food makes you feel like a foreigner even in your own country?"),
        t("¿Qué dice tu manera de cocinar sobre las migraciones que hay en tu historia familiar?", "What does your way of cooking say about the migrations in your family history?"),
        t("¿Qué plato inventarías para resumir quién eres hoy?", "What dish would you invent to sum up who you are today?"),
      ],
      starters: [t("Si nadie la aprende,…", "If nobody learns it,…"), t("Me marcó saber que…", "It stayed with me to learn that…"), t("Mi plato llevaría…", "My dish would have…")],
    },
  ],
};
