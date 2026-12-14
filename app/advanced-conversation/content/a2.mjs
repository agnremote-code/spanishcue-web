// Preguntas que dan ganas de hablar · A2: recuerdos, decisiones y opiniones con ejemplos. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Recuerdos, primeras veces, amistades, costumbres y cambios: hoy cuentas historias de tu vida y comparas el antes con el ahora.", "Memories, first times, friendships, customs and changes: today you tell stories from your life and compare then and now."),
  categorias: [
    {
      icon: "📸", title: t("Recuerdos", "Memories"),
      questions: [
        t("¿Qué foto de tu infancia cuenta una historia que nadie conoce?", "Which childhood photo tells a story that nobody knows?"),
        t("¿Qué frase que te dijo un profesor sigue resonando en tu cabeza?", "What phrase a teacher said to you still echoes in your head?"),
        t("¿Cómo celebrabas tu cumpleaños cuando eras niño o niña?", "How did you celebrate your birthday when you were a child?"),
        t("¿Qué olor o sabor te lleva directamente a tu pasado?", "What smell or taste takes you straight back to your past?"),
        t("¿Cómo eran los veranos de tu infancia y con quién los pasabas?", "What were the summers of your childhood like, and who did you spend them with?"),
      ],
      starters: [t("Me acuerdo de que…", "I remember that…"), t("Cuando era niño o niña…", "When I was a child…"), t("Ese día…", "That day…")],
    },
    {
      icon: "🥇", title: t("Primeras veces", "First times"),
      questions: [
        t("¿Qué error cometiste en tu primer empleo y cómo reaccionaron los demás?", "What mistake did you make in your first job, and how did the others react?"),
        t("¿Qué sentiste la primera vez que viajaste solo o sola?", "What did you feel the first time you travelled alone?"),
        t("¿Qué plato heredado de tus abuelos te gustaría saber preparar?", "Which dish passed down from your grandparents would you like to know how to cook?"),
        t("¿Qué extrañaste la primera vez que pasaste muchos días lejos de casa?", "What did you miss the first time you spent many days away from home?"),
        t("¿Qué primera vez salió mucho mejor de lo que esperabas?", "Which first time turned out much better than you expected?"),
      ],
      starters: [t("La primera vez que…", "The first time I…"), t("Estaba muy…", "I was very…"), t("Al final…", "In the end…")],
    },
    {
      icon: "💬", title: t("Amistad", "Friendship"),
      questions: [
        t("¿Qué amistad de tu vida cambió con los años?", "Which friendship in your life changed over the years?"),
        t("¿Qué hizo un amigo o una amiga por ti en un momento difícil?", "What did a friend do for you at a difficult moment?"),
        t("¿Qué juego de la calle o del recreo te unía a otros niños?", "What street or playground game brought you together with other children?"),
        t("¿Qué discusión con un amigo terminó bien?", "Which argument with a friend ended well?"),
        t("¿Qué cualidad buscas en una buena amistad?", "What quality do you look for in a good friendship?"),
      ],
      starters: [t("Antes… pero ahora…", "Before… but now…"), t("Me ayudó cuando…", "They helped me when…"), t("Para mí, un buen amigo…", "For me, a good friend…")],
    },
    {
      icon: "🎉", title: t("Costumbres de mi país", "Customs of my country"),
      questions: [
        t("¿Qué costumbre de tu país tuviste que explicarle a un extranjero?", "Which custom from your country did you have to explain to a foreigner?"),
        t("¿Qué fiesta tradicional disfrutabas más de niño o niña?", "Which traditional festival did you enjoy most as a child?"),
        t("¿Qué comida especial preparaba tu familia para las fiestas?", "What special food did your family make for the holidays?"),
        t("¿Qué costumbre de otro país te gustaría tener en el tuyo?", "Which custom from another country would you like to have in yours?"),
        t("¿Qué tradición familiar quieres seguir en el futuro?", "Which family tradition do you want to keep in the future?"),
      ],
      starters: [t("En mi país es normal…", "In my country it's normal…"), t("En mi familia siempre…", "In my family we always…"), t("Me gustaría tener…", "I would like to have…")],
    },
    {
      icon: "🧭", title: t("Lugares que me marcaron", "Places that left a mark on me"),
      questions: [
        t("¿Qué lugar visitaste que fue muy diferente a lo que imaginabas?", "Which place you visited was very different from what you imagined?"),
        t("¿Qué descubriste un día que tomaste el camino equivocado?", "What did you discover one day when you took the wrong road?"),
        t("¿Qué casa o barrio de tu pasado extrañas?", "Which house or neighbourhood from your past do you miss?"),
        t("¿Qué viaje salió mal pero hoy recuerdas con humor?", "Which trip went wrong but you remember with humour today?"),
        t("¿Qué lugar natural que visitaste todavía aparece en tus sueños?", "Which natural place you visited still appears in your dreams?"),
      ],
      starters: [t("Pensaba que… pero…", "I thought that… but…"), t("Terminé en…", "I ended up in…"), t("Hoy me río porque…", "Today I laugh because…")],
    },
    {
      icon: "🔄", title: t("Antes y ahora", "Then and now"),
      questions: [
        t("¿Qué costumbre tuya desapareció sin que te dieras cuenta?", "Which of your habits disappeared without you noticing?"),
        t("¿Qué opinión tuya cambió con el tiempo?", "Which of your opinions changed over time?"),
        t("¿Qué tienda, bar o plaza desaparecida de tu ciudad extrañas?", "Which shop, bar or square that has disappeared from your city do you miss?"),
        t("¿Qué cosa te daba miedo antes y ahora no?", "What used to scare you that doesn't now?"),
        t("¿En qué eres mejor ahora que hace cinco años?", "What are you better at now than five years ago?"),
      ],
      starters: [t("Hace diez años…", "Ten years ago…"), t("Antes pensaba… y ahora…", "I used to think… and now…"), t("Ahora soy más…", "Now I'm more…")],
    },
  ],
};
