// Un año más · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Un año más es solo el punto de partida: las velas, los paraguas, los calcetines, la sal, las gafas y el pijama. Sopla una vela y habla de tu vida.", "One more year is only the starting point: candles, umbrellas, socks, salt, glasses and pyjamas. Blow out a candle and talk about your life."),
  categorias: [
    {
      icon: "🕯️", title: t("Las velas", "Candles"),
      questions: [
        t("¿Cuántas velas tiene tu próxima tarta?", "How many candles will your next cake have?"),
        t("¿Soplas las velas con los ojos cerrados?", "Do you blow out the candles with your eyes closed?"),
        t("¿Enciendes velas en tu casa por la noche?", "Do you light candles at home at night?"),
        t("¿Quién canta más fuerte cuando hay velas en tu casa?", "Who sings the loudest when there are candles at your house?"),
        t("¿Prefieres velas blancas o de colores?", "Do you prefer white or coloured candles?"),
      ],
      starters: [t("Mi próxima tarta tiene…", "My next cake has…"), t("En mi casa canta más…", "At my house the loudest singer is…"), t("En casa enciendo velas…", "At home I light candles…")],
    },
    {
      icon: "☂️", title: t("Los paraguas", "Umbrellas"),
      questions: [
        t("¿Tu paraguas es grande, pequeño o plegable?", "Is your umbrella big, small or folding?"),
        t("¿Compras un paraguas nuevo cuando llueve de sorpresa?", "Do you buy a new umbrella when it rains by surprise?"),
        t("¿Cuántos paraguas hay en tu casa?", "How many umbrellas are there in your home?"),
        t("¿Caminas bajo la lluvia sin paraguas?", "Do you walk in the rain without an umbrella?"),
        t("¿Olvidas el paraguas en los sitios?", "Do you leave your umbrella behind in places?"),
      ],
      starters: [t("Mi paraguas es…", "My umbrella is…"), t("En mi casa hay…", "In my home there are…"), t("Cuando llueve, yo…", "When it rains, I…")],
    },
    {
      icon: "🧦", title: t("Los calcetines", "Socks"),
      questions: [
        t("¿Llevas calcetines de colores o lisos?", "Do you wear colourful or plain socks?"),
        t("¿Tienes calcetines con dibujos de animales?", "Do you have socks with animal pictures on them?"),
        t("¿Qué haces con un calcetín sin pareja?", "What do you do with a sock without a pair?"),
        t("¿Quién te regala calcetines?", "Who gives you socks as a present?"),
        t("¿Cuántos pares de calcetines tienes más o menos?", "Roughly how many pairs of socks do you have?"),
      ],
      starters: [t("Mis calcetines son…", "My socks are…"), t("En invierno duermo…", "In winter I sleep…"), t("Un calcetín solo…", "A single sock…")],
    },
    {
      icon: "🧂", title: t("La sal", "Salt"),
      questions: [
        t("¿Pones mucha sal en la comida?", "Do you put a lot of salt on your food?"),
        t("¿Qué aperitivo salado compras para una fiesta?", "What salty snack do you buy for a party?"),
        t("¿Echas sal a la fruta, como el mango o la sandía?", "Do you put salt on fruit, like mango or watermelon?"),
        t("¿Dónde está la sal en tu cocina?", "Where is the salt in your kitchen?"),
        t("¿Pruebas la comida antes de echar sal?", "Do you taste the food before adding salt?"),
      ],
      starters: [t("Yo pongo… sal", "I put… salt"), t("Me encanta comer…", "I love eating…"), t("A la fruta le pongo…", "On fruit I put…")],
    },
    {
      icon: "👓", title: t("Las gafas", "Glasses"),
      questions: [
        t("¿Usas gafas para leer o para ver de lejos?", "Do you wear glasses to read or to see far away?"),
        t("¿Quién usa gafas en tu familia?", "Who wears glasses in your family?"),
        t("¿Cuántas veces al día limpias tus gafas?", "How many times a day do you clean your glasses?"),
        t("¿Dónde dejas las gafas por la noche?", "Where do you leave your glasses at night?"),
        t("¿Qué forma de gafas te queda bien?", "What shape of glasses suits you?"),
      ],
      starters: [t("Uso gafas para…", "I wear glasses to…"), t("En mi familia…", "In my family…"), t("Por la noche las dejo…", "At night I leave them…")],
    },
    {
      icon: "🛌", title: t("El pijama", "Pyjamas"),
      questions: [
        t("¿Cómo es tu pijama favorito?", "What are your favourite pyjamas like?"),
        t("¿Te pones el pijama nada más llegar a casa?", "Do you put on your pyjamas as soon as you get home?"),
        t("¿Cuántos pijamas hay en tu armario?", "How many pairs of pyjamas are there in your wardrobe?"),
        t("¿Tu pijama de invierno es largo o corto?", "Are your winter pyjamas long or short?"),
        t("¿Abres la puerta en pijama?", "Do you open the door in your pyjamas?"),
      ],
      starters: [t("Mi pijama es…", "My pyjamas are…"), t("Llego a casa y…", "I get home and…"), t("En mi armario hay…", "In my wardrobe there are…")],
    },
  ],
};
