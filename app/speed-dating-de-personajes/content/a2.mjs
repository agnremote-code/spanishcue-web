// Speed dating de personajes · A2: six people who changed their lives. Their
// questions take you to your past, your changes and your small adventures. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Tercera noche de citas rápidas. Las seis personas de hoy cambiaron de vida un día. Te preguntan por tus cambios, tus recuerdos y tus pequeñas aventuras.", "Third speed-dating night. Today's six people changed their lives one day. They ask about your changes, your memories and your little adventures."),
  categorias: [
    {
      icon: "👨‍🍳", title: t("Pablo, el oficinista que abrió un restaurante", "Pablo, the office worker who opened a restaurant"),
      questions: [
        t("¿Qué rutina de oficina, de clase o de casa cambiaste por completo?", "What office, school or home routine did you change completely?"),
        t("¿Qué plato aprendiste a cocinar solo o sola, con videos?", "What dish did you learn to cook by yourself, with videos?"),
        t("¿Qué comida rara pediste en un restaurante extranjero sin entender el menú?", "What strange food did you order in a foreign restaurant without understanding the menu?"),
        t("¿Qué negocio pequeño de tu barrio cerró y todavía echas de menos?", "Which small business in your neighbourhood closed that you still miss?"),
        t("¿Qué haces los lunes ahora que no hacías hace cinco años?", "What do you do on Mondays now that you didn't do five years ago?"),
      ],
      starters: [t("Hace unos años yo…", "A few years ago I…"), t("Al principio fue difícil porque…", "At first it was hard because…"), t("Ahora, en cambio,…", "Now, on the other hand,…")],
    },
    {
      icon: "✈️", title: t("Inés, la azafata con miedo a los aeropuertos", "Inés, the flight attendant afraid of airports"),
      questions: [
        t("¿Qué miedo pequeño tenías de niño o niña y ya no tienes?", "What small fear did you have as a child that you no longer have?"),
        t("¿Cuál fue el viaje más largo de tu vida y qué llevaste para el camino?", "What was the longest trip of your life, and what did you take for the journey?"),
        t("¿A quién conociste en un tren, un avión o una estación?", "Who did you meet on a train, a plane or at a station?"),
        t("¿Qué perdiste en un viaje y cómo terminó la historia?", "What did you lose on a trip, and how did the story end?"),
        t("¿Qué lugar visitaste con mucha ilusión y te decepcionó?", "Which place did you visit with great excitement that disappointed you?"),
      ],
      starters: [t("Cuando era pequeño o pequeña…", "When I was little…"), t("En ese viaje conocí a…", "On that trip I met…"), t("Al final…", "In the end…")],
    },
    {
      icon: "🎥", title: t("Marco, el youtuber que viaja con cincuenta euros", "Marco, the YouTuber who travels with fifty euros"),
      questions: [
        t("¿Qué hiciste el mejor fin de semana barato de tu vida?", "What did you do on the best cheap weekend of your life?"),
        t("¿Qué cosa cara compraste y después no usaste casi nunca?", "What expensive thing did you buy and then hardly ever use?"),
        t("¿Qué video viste esta semana que todavía recuerdas?", "What video did you watch this week that you still remember?"),
        t("¿Qué noche pasaste en un sofá, un coche o un aeropuerto?", "What night did you spend on a sofa, in a car or at an airport?"),
        t("¿Qué subió de precio en tu ciudad este año y cómo cambió tus planes?", "What went up in price in your city this year, and how did it change your plans?"),
      ],
      starters: [t("Gasté muy poco porque…", "I spent very little because…"), t("Me arrepiento de…", "I regret…"), t("Este año todo está más caro:…", "This year everything is more expensive:…")],
    },
    {
      icon: "🐾", title: t("Sofía, la veterinaria del pueblo", "Sofía, the village vet"),
      questions: [
        t("¿Qué perro, gato o pájaro del barrio de tu infancia tenía nombre propio?", "Which dog, cat or bird in the neighbourhood of your childhood had its own name?"),
        t("¿Qué bicho o animal entró en tu casa y cómo lo sacaste?", "What creature or animal got into your home, and how did you get it out?"),
        t("¿Cómo se llamaba la mascota de tus vecinos o de tus abuelos?", "What was the name of your neighbours' or grandparents' pet?"),
        t("¿Qué pueblo o lugar del campo visitabas en vacaciones?", "Which village or place in the countryside did you visit on holiday?"),
        t("¿Qué cambió en tu vida cuando llegó un animal a tu casa?", "What changed in your life when an animal came to your home?"),
      ],
      starters: [t("Teníamos un…", "We had a…"), t("Un día, de repente,…", "One day, suddenly,…"), t("Siempre íbamos a…", "We always went to…")],
    },
    {
      icon: "🚒", title: t("Rafa, el bombero que hace pasteles", "Rafa, the firefighter who bakes cakes"),
      questions: [
        t("¿Qué día sentiste que fuiste valiente de verdad?", "On which day did you feel you were truly brave?"),
        t("¿Qué emergencia de casa resolviste tú sin ayuda?", "What household emergency did you solve without help?"),
        t("¿Qué hobby tuyo sorprende a la gente cuando lo cuentas?", "Which of your hobbies surprises people when you tell them?"),
        t("¿A quién ayudaste esta semana, aunque fue algo pequeño?", "Who did you help this week, even if it was something small?"),
        t("¿Qué persona de tu familia siempre llega primero cuando hay un problema?", "Who in your family always arrives first when there's a problem?"),
      ],
      starters: [t("Ese día yo…", "That day I…"), t("Nadie lo sabe, pero…", "Nobody knows, but…"), t("Esta semana ayudé a…", "This week I helped…")],
    },
    {
      icon: "🌹", title: t("La última copa", "The last drink"),
      questions: [
        t("¿Qué persona de esta noche te recordó a alguien que conoces?", "Which person tonight reminded you of someone you know?"),
        t("¿Qué estaban haciendo tú y tu mejor amistad el día que se conocieron?", "What were you and your best friend doing the day you met?"),
        t("¿Qué persona te cayó mal al principio y ahora quieres mucho?", "Who did you dislike at first that you're very fond of now?"),
        t("¿Cuál fue la cita, la fiesta o la reunión más divertida de tu año?", "What was the funniest date, party or get-together of your year?"),
        t("¿Qué cambio de vida te gustaría contar en una cita dentro de diez años?", "What life change would you like to tell about on a date ten years from now?"),
      ],
      starters: [t("Me recordó a…", "They reminded me of…"), t("Nos conocimos en…", "We met at…"), t("Pensé que… pero en realidad…", "I thought that… but actually…")],
    },
  ],
};
