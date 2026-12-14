// La ruleta de tu vida · A1: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("La ruleta elige un tema de tu vida: hogar, amistades, salud, viajes, rutinas y sueños. Respondes y das un ejemplo.", "The wheel picks a topic from your life: home, friendships, health, travel, routines and dreams. You answer and give an example."),
  categorias: [
    {
      icon: "🛋️", title: t("Hogar", "Home"),
      questions: [
        t("¿Qué objeto convierte un piso vacío en tu casa?", "Which object turns an empty flat into your home?"),
        t("¿Con quién te gustaría compartir piso y con quién nunca?", "Who would you like to share a flat with, and who never?"),
        t("¿Qué tarea del hogar te ayuda a pensar?", "Which household task helps you think?"),
        t("¿Cómo es tu barrio a las ocho de la noche?", "What is your neighbourhood like at eight in the evening?"),
        t("¿Qué mueble o rincón cambiarías mañana?", "Which piece of furniture or corner would you change tomorrow?"),
      ],
      starters: [t("Un hogar necesita…", "A home needs…"), t("Odio…, pero me relaja…", "I hate…, but … relaxes me"), t("Cambiaría…", "I would change…")],
    },
    {
      icon: "🤗", title: t("Amistades", "Friendships"),
      questions: [
        t("¿Qué hacen tus amigos y tú cuando alguien está triste?", "What do you and your friends do when someone is sad?"),
        t("¿Qué amigo nuevo tienes desde hace poco?", "Which new friend have you had for a short time?"),
        t("¿Qué amistad nació en un lugar raro?", "Which friendship began in a strange place?"),
        t("¿Cada cuánto ves a tu grupo de amigos?", "How often do you see your group of friends?"),
        t("¿Qué mensaje de un amigo te alegró este mes?", "Which message from a friend made you happy this month?"),
      ],
      starters: [t("Cuando alguien está triste…", "When someone is sad…"), t("Me enseñó…", "… taught me"), t("Nos vemos…", "We see each other…")],
    },
    {
      icon: "🍎", title: t("Salud y energía", "Health and energy"),
      questions: [
        t("¿Qué te recarga las pilas un domingo?", "What recharges your batteries on a Sunday?"),
        t("¿Qué cambio pequeño mejoró tu salud?", "Which small change improved your health?"),
        t("¿Cómo te cuidas en los meses de mucho frío?", "How do you look after yourself in the very cold months?"),
        t("¿Qué deporte veías de pequeño y ya no ves?", "Which sport did you watch as a child that you do not watch anymore?"),
        t("¿Qué consejo de salud de tu abuela sigues hoy?", "Which health tip from your grandmother do you still follow?"),
      ],
      starters: [t("Me da energía…", "… gives me energy"), t("Cuando estoy enfermo o enferma…", "When I am ill…"), t("Mi abuela decía…", "My grandmother used to say…")],
    },
    {
      icon: "✈️", title: t("Viajes", "Trips"),
      questions: [
        t("¿Qué viaje te hizo extrañar tu casa?", "Which trip made you miss home?"),
        t("¿Qué historia de viaje cuentas siempre?", "Which travel story do you always tell?"),
        t("¿Qué comida de un viaje todavía recuerdas?", "Which food from a trip do you still remember?"),
        t("¿Qué tipo de viajero o viajera eres?", "What kind of traveller are you?"),
        t("¿Qué rincón de tu país te emociona?", "Which corner of your country moves you?"),
      ],
      starters: [t("El viaje más largo fue…", "The longest trip was…"), t("El primer día…", "On the first day…"), t("Siempre recomiendo…", "I always recommend…")],
    },
    {
      icon: "🔁", title: t("Rutinas", "Routines"),
      questions: [
        t("¿Qué ritual diario te hace sentir bien?", "Which daily ritual makes you feel good?"),
        t("¿Qué parte del día es tu favorita y por costumbre?", "Which part of the day is your favourite out of habit?"),
        t("¿Qué rutina de tus padres repites sin querer?", "Which of your parents' routines do you repeat without meaning to?"),
        t("¿Qué rutina tuya sorprende a tus amigos?", "Which routine of yours surprises your friends?"),
        t("¿Qué rutina nueva te gustaría probar un mes?", "Which new routine would you like to try for a month?"),
      ],
      starters: [t("No cambiaría…", "I would not change…"), t("Los lunes…", "On Mondays…"), t("En verano…", "In summer…")],
    },
    {
      icon: "🌠", title: t("Sueños", "Dreams"),
      questions: [
        t("¿Qué sueño de niño o niña cumpliste?", "Which childhood dream did you make come true?"),
        t("¿Qué te gustaría aprender aunque sea difícil?", "What would you like to learn even if it is difficult?"),
        t("¿Qué persona te anima a seguir tus metas?", "Which person encourages you to follow your goals?"),
        t("¿Qué sueño tienes para tu familia?", "What dream do you have for your family?"),
        t("¿Qué sueño tuyo parece imposible pero no lo es?", "Which dream of yours seems impossible but is not?"),
      ],
      starters: [t("Ese sueño se cumplió cuando…", "That dream came true when…"), t("Me gustaría aprender…", "I would like to learn…"), t("Con un mes libre…", "With a free month…")],
    },
  ],
};
