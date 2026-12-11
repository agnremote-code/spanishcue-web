// El restaurante imposible · B2: the restaurant of the future. Its menu
// forces you to take a stand on technology, ethics and work in food. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Este restaurante imposible abre en 2040, aunque ya puedes reservar. La carne sale de un laboratorio, el chef es un algoritmo y los camareros cobran en tiempo libre. Cada plato te obliga a posicionarte.", "This impossible restaurant opens in 2040, but you can already book. The meat comes from a lab, the chef is an algorithm and the waiters are paid in free time. Each dish makes you take a stand."),
  categorias: [
    {
      icon: "🧪", title: t("La carne de laboratorio", "Lab-grown meat"),
      questions: [
        t("¿Probarías una hamburguesa hecha en un laboratorio sin que muriera ningún animal? ¿Qué te frenaría?", "Would you try a burger made in a lab without any animal dying? What would hold you back?"),
        t("¿Qué te parece que algunos países prohíban la carne cultivada para proteger a sus ganaderos?", "What do you think of some countries banning cultivated meat to protect their farmers?"),
        t("¿Qué cambio de alimentación hiciste por convicción y no por salud?", "What change in your diet did you make out of conviction rather than for health?"),
        t("¿Hasta qué punto te importa saber de dónde viene exactamente lo que comes?", "How much do you care about knowing exactly where what you eat comes from?"),
        t("¿Qué argumento te convencería para comer menos carne, y cuál te parece exagerado?", "What argument would convince you to eat less meat, and which one seems exaggerated to you?"),
      ],
      starters: [t("La probaría siempre que…", "I'd try it as long as…"), t("Entiendo que… pero…", "I understand that … but…"), t("Lo que me convencería es…", "What would convince me is…")],
    },
    {
      icon: "🦗", title: t("El menú de insectos", "The insect menu"),
      questions: [
        t("¿Qué comida que hoy te da asco crees que tus nietos comerán con normalidad?", "What food that disgusts you today do you think your grandchildren will eat normally?"),
        t("¿Qué alimento rechazaste durante años y ahora te encanta?", "What food did you refuse for years and now love?"),
        t("¿Por qué en algunas culturas se comen insectos con placer y en otras dan miedo?", "Why are insects eaten with pleasure in some cultures and feared in others?"),
        t("¿Qué plato de tu tierra hace que un visitante ponga cara rara en la primera prueba?", "What dish from your region makes visitors pull a face the first time they try it?"),
        t("¿Qué haría falta para que dejaras de lado un prejuicio con la comida?", "What would it take for you to drop a prejudice about food?"),
      ],
      starters: [t("Me da asco, pero reconozco que…", "It disgusts me, but I admit that…"), t("Durante años no soportaba…", "For years I couldn't stand…"), t("Depende de lo que te enseñan desde pequeño…", "It depends on what you're taught as a child…")],
    },
    {
      icon: "🤖", title: t("El chef algoritmo", "The algorithm chef"),
      questions: [
        t("¿Dejarías que una inteligencia artificial planificara todas tus comidas de la semana?", "Would you let an AI plan all your meals for the week?"),
        t("¿Qué perdería un restaurante si los robots cocinaran mejor que las personas?", "What would a restaurant lose if robots cooked better than people?"),
        t("¿Qué opinas de los supermercados sin cajeros donde pagas con la cara?", "What do you think of cashier-free supermarkets where you pay with your face?"),
        t("¿Qué receta familiar nunca dejarías en manos de una máquina?", "What family recipe would you never leave in the hands of a machine?"),
        t("¿Qué tecnología de tu cocina usas a diario y cuál compraste para nada?", "What kitchen gadget do you use every day, and which one did you buy for nothing?"),
      ],
      starters: [t("La dejaría solo para…", "I'd only let it…"), t("Se perdería…", "We'd lose…"), t("Me parece cómodo, aunque inquietante…", "It seems convenient, though unsettling…")],
    },
    {
      icon: "🧑‍🍳", title: t("Detrás de la cocina", "Behind the kitchen"),
      questions: [
        t("¿Por qué crees que cuesta tanto encontrar personas que quieran trabajar en hostelería?", "Why do you think it's so hard to find people who want to work in hospitality?"),
        t("¿Qué opinas de las propinas obligatorias que se cobran en algunos países?", "What do you think of the mandatory tips charged in some countries?"),
        t("¿Qué condiciones de trabajo de los repartidores te parecen inaceptables?", "What working conditions for delivery riders seem unacceptable to you?"),
        t("¿Qué te contaría un cocinero de tu barrio si fuera totalmente sincero?", "What would a cook in your neighbourhood tell you if they were completely honest?"),
        t("¿Cambiarías tu trabajo actual por abrir un pequeño bar? ¿Qué te da miedo?", "Would you swap your current job for opening a small bar? What scares you?"),
      ],
      starters: [t("Creo que el problema de fondo es…", "I think the underlying problem is…"), t("Me parece razonable que…, pero…", "It seems reasonable that…, but…"), t("Me daría miedo…", "I'd be afraid of…")],
    },
    {
      icon: "🛒", title: t("El carrito del supermercado", "The supermarket trolley"),
      questions: [
        t("¿Qué estrategia usas para que la inflación no destroce tu presupuesto de comida?", "What strategy do you use so inflation doesn't wreck your food budget?"),
        t("¿Qué marca de siempre cambiaste por la marca blanca y no notaste la diferencia?", "What brand you'd always bought did you swap for the store brand without noticing the difference?"),
        t("¿Qué opinas de que las grandes cadenas ganen récords mientras sube la cesta básica?", "What do you think of big chains making record profits while the basic basket goes up?"),
        t("¿Qué compra impulsiva haces cada vez que vas con hambre al supermercado?", "What impulse buy do you make every time you go to the supermarket hungry?"),
        t("¿Volverías a comprar en mercados pequeños aunque te costara más tiempo?", "Would you go back to buying at small markets even if it took you more time?"),
      ],
      starters: [t("Lo que hago es…", "What I do is…"), t("No noté la diferencia en…", "I didn't notice the difference in…"), t("Me indigna que…", "It makes me angry that…")],
    },
    {
      icon: "🕯️", title: t("La mesa familiar", "The family table"),
      questions: [
        t("¿Qué se perdió en tu familia cuando dejaron de comer todos juntos?", "What was lost in your family when you stopped eating all together?"),
        t("¿Qué tema estaba prohibido en la mesa de tu casa y por qué?", "What topic was banned at your family table, and why?"),
        t("¿Qué comida familiar recuerdas en la que alguien dijo algo que lo cambió todo?", "What family meal do you remember where someone said something that changed everything?"),
        t("¿Qué opinas de prohibir los móviles en la mesa a los adultos, no solo a los niños?", "What do you think of banning phones at the table for adults, not just children?"),
        t("¿Qué tradición de la mesa quieres conservar aunque tu vida vaya muy rápido?", "What table tradition do you want to keep even though your life moves very fast?"),
      ],
      starters: [t("Se perdió…", "What was lost was…"), t("En mi casa no se hablaba de…", "At home we didn't talk about…"), t("Quiero conservar…", "I want to keep…")],
    },
  ],
};
