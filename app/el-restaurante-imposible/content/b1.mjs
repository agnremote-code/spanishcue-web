// El restaurante imposible · B1: a restaurant without prices, where every
// course is an opinion about how we eat today. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("El restaurante imposible de esta noche no tiene precios: aquí se paga con opiniones. Cada plato abre un debate sobre cómo comemos hoy, y tú cuentas qué haces, qué piensas y qué harías.", "Tonight's impossible restaurant has no prices: here you pay with opinions. Each dish opens a debate about how we eat today, and you say what you do, what you think and what you would do."),
  categorias: [
    {
      icon: "🥗", title: t("Comer bien sin arruinarse", "Eating well without going broke"),
      questions: [
        t("¿Qué truco usas para comer sano cuando tienes poco tiempo y poco dinero?", "What trick do you use to eat healthily when you're short on time and money?"),
        t("¿Qué producto básico subió tanto de precio que dejaste de comprarlo?", "What basic product went up so much that you stopped buying it?"),
        t("¿Qué piensas de que comer fruta y verdura sea más caro que comer comida procesada?", "What do you think about fruit and vegetables costing more than processed food?"),
        t("¿Qué plato barato de tu país alimenta a una familia entera?", "What cheap dish from your country feeds a whole family?"),
        t("¿Cómo organizas la compra de la semana para no tirar comida?", "How do you organise the weekly shopping so you don't throw food away?"),
      ],
      starters: [t("Mi truco es…", "My trick is…"), t("Dejé de comprar… porque…", "I stopped buying … because…"), t("Me parece injusto que…", "I think it's unfair that…")],
    },
    {
      icon: "💪", title: t("Las modas de la alimentación", "Food trends"),
      questions: [
        t("¿Qué moda de alimentación probaste y qué resultado te dio?", "What diet trend did you try, and what result did it give you?"),
        t("¿Por qué crees que ahora todo el mundo habla de proteínas en las redes?", "Why do you think everyone talks about protein on social media now?"),
        t("¿Qué consejo de nutrición de tu infancia hoy dicen que era un error?", "What nutrition advice from your childhood do people now say was a mistake?"),
        t("¿Qué opinas de las personas que cuentan cada caloría que comen?", "What do you think of people who count every calorie they eat?"),
        t("¿Qué alimento consideras sagrado y no dejarías por ninguna dieta?", "What food do you consider sacred and would never give up for any diet?"),
      ],
      starters: [t("La probé durante… y…", "I tried it for … and…"), t("Creo que se habla tanto porque…", "I think people talk about it so much because…"), t("No lo dejaría nunca porque…", "I'd never give it up because…")],
    },
    {
      icon: "📷", title: t("La comida en las redes", "Food on social media"),
      questions: [
        t("¿Qué restaurante visitaste porque lo viste en un video y valió la pena?", "What restaurant did you visit because you saw it in a video, and was it worth it?"),
        t("¿Qué te parece la gente que fotografía cada plato antes de comer?", "What do you think of people who photograph every dish before eating?"),
        t("¿Qué receta viral intentaste hacer y cómo te salió?", "What viral recipe did you try to make, and how did it turn out?"),
        t("¿Te fías de las reseñas de restaurantes en internet o de lo que dicen tus amigos?", "Do you trust online restaurant reviews or what your friends say?"),
        t("¿Qué comida de tu país se volvió famosa en internet y te sorprendió?", "What food from your country became famous online and surprised you?"),
      ],
      starters: [t("Lo vi en… y fui porque…", "I saw it on … and went because…"), t("Me parece bien siempre que…", "I think it's fine as long as…"), t("Me fío más de…", "I trust … more.")],
    },
    {
      icon: "🗑️", title: t("Lo que tiramos", "What we throw away"),
      questions: [
        t("¿Qué haces con las sobras de una comida grande?", "What do you do with the leftovers from a big meal?"),
        t("¿Qué opinas de las aplicaciones que venden comida que sobra en restaurantes y panaderías?", "What do you think of apps that sell leftover food from restaurants and bakeries?"),
        t("¿Qué comida tiraste esta semana y qué podrías haber hecho con ella?", "What food did you throw away this week, and what could you have done with it?"),
        t("¿Qué reglas sobre la comida tenían en tu casa cuando eras pequeño o pequeña?", "What rules about food did your family have when you were little?"),
        t("¿Qué le dirías a un restaurante que tira kilos de comida cada noche?", "What would you say to a restaurant that throws away kilos of food every night?"),
      ],
      starters: [t("Con las sobras hago…", "With leftovers I make…"), t("Me parece una buena idea porque…", "I think it's a good idea because…"), t("En mi casa no se podía…", "At home we weren't allowed to…")],
    },
    {
      icon: "🌍", title: t("Comida y cultura", "Food and culture"),
      questions: [
        t("¿Qué costumbre en la mesa de otro país te pareció extraña al principio?", "What table custom from another country seemed strange to you at first?"),
        t("¿Qué plato típico de tu tierra te ofende ver mal preparado en el extranjero?", "What typical dish from your region offends you when it's badly made abroad?"),
        t("¿Qué cocina extranjera se puso de moda en tu ciudad en los últimos años?", "What foreign cuisine became trendy in your city in recent years?"),
        t("¿Qué dice de tus raíces el plato que cocinas cuando tienes nostalgia?", "What does the dish you cook when you feel homesick say about your roots?"),
        t("¿Cómo cambiarías la forma de comer de tu país si pudieras?", "How would you change the way people eat in your country if you could?"),
      ],
      starters: [t("Al principio me pareció raro que…", "At first it seemed strange to me that…"), t("Lo defendería diciendo que…", "I'd defend it by saying that…"), t("Yo cambiaría…", "I would change…")],
    },
    {
      icon: "👨‍👩‍👧", title: t("Cocinar para otros", "Cooking for others"),
      questions: [
        t("¿Qué plato preparas cuando quieres impresionar a alguien?", "What dish do you make when you want to impress someone?"),
        t("¿Qué haces cuando un invitado no come lo que cocinaste?", "What do you do when a guest doesn't eat what you cooked?"),
        t("¿Quién debería cocinar en una casa donde todos trabajan?", "Who should cook in a home where everyone works?"),
        t("¿Qué comida preparaste para consolar a alguien que estaba mal?", "What food did you make to comfort someone who was having a hard time?"),
        t("¿Qué cena con amigos organizarías si tuvieras un presupuesto ilimitado?", "What dinner with friends would you organise if you had an unlimited budget?"),
      ],
      starters: [t("Para impresionar preparo…", "To impress, I make…"), t("Me sentiría… y le diría…", "I'd feel … and I'd tell them…"), t("Si no hubiera límite, haría…", "If there were no limit, I'd…")],
    },
  ],
};
