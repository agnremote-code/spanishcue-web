// Como pez en el agua · A1: everyday life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida diaria: tu rincón favorito, el camino al trabajo, los helados, cantar, el supermercado y los lunes. Pesca un pez y cuenta cómo vives.", "Six everyday topics: your favourite corner, the way to work, ice cream, singing, the supermarket and Mondays. Catch a fish and tell how you live."),
  categorias: [
    {
      icon: "🐠", title: t("Tu rincón favorito", "Your favourite corner"),
      questions: [
        t("¿En qué rincón de tu barrio te sientes como en casa?", "In which corner of your neighbourhood do you feel at home?"),
        t("¿Qué cafetería conoce tu nombre y tu pedido?", "Which café knows your name and your order?"),
        t("¿Qué lugar de tu infancia te sigue dando paz?", "Which place from your childhood still gives you peace?"),
        t("¿Dónde lees o piensas sin que nadie te moleste?", "Where do you read or think without anyone bothering you?"),
        t("¿Qué objeto hace que tu cuarto sea tuyo de verdad?", "What object makes your room really yours?"),
      ],
      starters: [t("Me siento como en casa en…", "I feel at home in…"), t("Allí me conocen porque…", "They know me there because…"), t("Mi cuarto es mío por…", "My room is mine because of…")],
    },
    {
      icon: "🚆", title: t("El camino al trabajo", "The way to work"),
      questions: [
        t("¿Vas al trabajo andando, en bici o en transporte público?", "Do you go to work on foot, by bike or by public transport?"),
        t("¿Qué escuchas en el camino por la mañana?", "What do you listen to on the way in the morning?"),
        t("¿Qué cara conocida ves todos los días en el trayecto?", "What familiar face do you see every day on the journey?"),
        t("¿Prefieres un camino más largo pero más bonito?", "Do you prefer a longer but prettier route?"),
        t("¿Qué anécdota del autobús o del tren todavía te hace reír?", "What story from the bus or train still makes you laugh?"),
      ],
      starters: [t("Tardo más o menos…", "It takes me about…"), t("Por el camino escucho…", "On the way I listen to…"), t("Todos los días veo a…", "Every day I see…")],
    },
    {
      icon: "🍦", title: t("Los helados", "Ice cream"),
      questions: [
        t("¿Qué dos bolas de helado combinas en el mismo cucurucho?", "Which two scoops of ice cream do you combine in one cone?"),
        t("¿Con quién compartes un helado en la playa o el parque?", "Who do you share an ice cream with at the beach or in the park?"),
        t("¿Qué heladería de tu ciudad tiene cola en verano?", "Which ice cream shop in your city has a queue in summer?"),
        t("¿Cucurucho o tarrina para tu helado?", "Cone or cup for your ice cream?"),
        t("¿Qué helado de tu niñez ya no venden?", "Which ice cream from your childhood isn't sold anymore?"),
      ],
      starters: [t("Mi sabor de siempre es…", "My usual flavour is…"), t("En mi ciudad hay una heladería…", "In my city there's an ice cream shop…"), t("Una vez probé…", "Once I tried…")],
    },
    {
      icon: "🎤", title: t("Cantar", "Singing"),
      questions: [
        t("¿Qué canción cantas cuando nadie te oye?", "What song do you sing when nobody can hear you?"),
        t("¿Quién canta muy bien en tu familia?", "Who sings really well in your family?"),
        t("¿Cantaste alguna vez en un karaoke con amigos?", "Have you ever sung at karaoke with friends?"),
        t("¿Qué himno o canción del colegio recuerdas todavía?", "What school anthem or song do you still remember?"),
        t("¿Cantas en el coche con la música alta?", "Do you sing in the car with the music loud?"),
      ],
      starters: [t("Cuando nadie me oye canto…", "When nobody can hear me I sing…"), t("En mi familia canta bien…", "In my family the good singer is…"), t("En mi país cantamos…", "In my country we sing…")],
    },
    {
      icon: "🛒", title: t("El supermercado", "The supermarket"),
      questions: [
        t("¿Qué día vas al supermercado a hacer la compra grande?", "Which day do you go to the supermarket for the big shop?"),
        t("¿Llevas una lista o compras de memoria?", "Do you take a list or shop from memory?"),
        t("¿Qué producto pones siempre en el carrito sin pensar?", "What product do you always put in the trolley without thinking?"),
        t("¿Vas al súper con hambre o después de comer?", "Do you go to the supermarket hungry or after eating?"),
        t("¿En qué pasillo del súper pasas más tiempo?", "Which supermarket aisle do you spend most time in?"),
      ],
      starters: [t("Hago la compra los…", "I do the shopping on…"), t("Siempre compro…", "I always buy…"), t("La última vez compré…", "Last time I bought…")],
    },
    {
      icon: "🗓️", title: t("Los lunes", "Mondays"),
      questions: [
        t("¿Con qué cara llegas a la oficina o a clase los lunes?", "What kind of face do you arrive at the office or class with on Mondays?"),
        t("¿Qué pequeño premio te das para sobrevivir al lunes?", "What little treat do you give yourself to survive Monday?"),
        t("¿Qué cenas los lunes casi siempre?", "What do you almost always have for dinner on Mondays?"),
        t("¿Qué serie o programa esperas los lunes por la noche?", "What series or show do you look forward to on Monday nights?"),
        t("¿Qué amigo te manda memes los lunes por la mañana?", "Which friend sends you memes on Monday mornings?"),
      ],
      starters: [t("Los lunes me levanto…", "On Mondays I get up…"), t("Para empezar bien la semana…", "To start the week well…"), t("Lo mejor de mi lunes es…", "The best thing about my Monday is…")],
    },
  ],
};
