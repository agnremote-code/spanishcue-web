// El consultorio sentimental de la radio · B2: modern love and friendship:
// app fatigue, loneliness, adult friendship, family boundaries, fairness. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("El consultorio de esta noche habla del amor y la amistad en tiempos de aplicaciones, trabajo sin horarios y ciudades llenas de gente sola. Los oyentes preguntan; tú opinas, matizas y cuentas lo que has vivido.", "Tonight's advice show talks about love and friendship in times of apps, work without fixed hours and cities full of lonely people. Listeners ask; you give your opinion, add nuance and tell what you've lived through."),
  categorias: [
    {
      icon: "📱", title: t("Cansados de deslizar", "Tired of swiping"),
      questions: [
        t("¿Por qué crees que tanta gente dice estar agotada de las aplicaciones de citas?", "Why do you think so many people say they are exhausted by dating apps?"),
        t("¿Qué cambia en la forma de enamorarse cuando siempre parece haber una opción mejor a un clic?", "What changes in the way we fall in love when there always seems to be a better option one click away?"),
        t("¿Qué te parece que algunas aplicaciones usen inteligencia artificial para escribir los mensajes de ligue?", "What do you think of some apps using artificial intelligence to write flirting messages?"),
        t("¿Dónde crees que se conoce hoy a alguien de verdad, fuera de las pantallas?", "Where do you think you really get to know someone today, away from screens?"),
        t("¿Qué consejo le darías a alguien que vuelve a buscar pareja después de quince años?", "What advice would you give someone who is looking for a partner again after fifteen years?"),
      ],
      starters: [t("El cansancio viene de…", "The tiredness comes from…"), t("Cuando hay tantas opciones,…", "When there are so many options,…"), t("Le recomendaría que…", "I would recommend that they…")],
    },
    {
      icon: "🪟", title: t("La soledad", "Loneliness"),
      questions: [
        t("¿Por qué crees que en las ciudades grandes tanta gente se siente sola aunque esté rodeada de personas?", "Why do you think so many people in big cities feel lonely even though they are surrounded by people?"),
        t("¿Qué diferencia hay para ti entre estar solo o sola y sentirse solo o sola?", "What is the difference for you between being alone and feeling lonely?"),
        t("¿Qué haces cuando notas que llevas demasiado tiempo sin hablar de verdad con nadie?", "What do you do when you notice you've gone too long without really talking to anyone?"),
        t("¿Qué opinas de los países que han creado ministerios o programas contra la soledad?", "What do you think of countries that have created ministries or programmes against loneliness?"),
        t("¿Qué pequeño gesto podrías hacer esta semana por alguien de tu entorno que vive solo?", "What small gesture could you make this week for someone around you who lives alone?"),
      ],
      starters: [t("Creo que influye mucho…", "I think what matters a lot is…"), t("Estar solo no es lo mismo que…", "Being alone isn't the same as…"), t("Podría…", "I could…")],
    },
    {
      icon: "🧑‍🤝‍🧑", title: t("Amistad adulta", "Adult friendship"),
      questions: [
        t("¿Por qué cuesta tanto hacer amigos nuevos después de los treinta?", "Why is it so hard to make new friends after thirty?"),
        t("¿Qué amistad tuya sobrevive aunque se vean solo una vez al año?", "Which of your friendships survives even though you only see each other once a year?"),
        t("¿Qué te parece más importante en un amigo: la lealtad, la sinceridad o el sentido del humor?", "What seems more important to you in a friend: loyalty, sincerity or a sense of humour?"),
        t("¿Cómo reaccionas cuando un amigo cambia de vida y ya no encaja contigo?", "How do you react when a friend changes their life and no longer fits with you?"),
        t("¿Qué amistad terminarías si fueras totalmente honesto u honesta contigo?", "Which friendship would you end if you were totally honest with yourself?"),
      ],
      starters: [t("Después de los treinta…", "After thirty…"), t("Lo que más valoro es…", "What I value most is…"), t("Siendo honesto u honesta,…", "To be honest,…")],
    },
    {
      icon: "🚧", title: t("Límites con la familia", "Boundaries with family"),
      questions: [
        t("¿Qué límite te costó poner con tu familia y cómo reaccionaron?", "What boundary was hard for you to set with your family, and how did they react?"),
        t("¿Hasta qué punto deberían los hijos adultos cuidar de padres que no los trataron bien?", "To what extent should adult children look after parents who didn't treat them well?"),
        t("¿Qué opinas de cortar el contacto con un familiar tóxico?", "What do you think of cutting off contact with a toxic relative?"),
        t("¿Qué costumbre familiar aceptas por cariño aunque te incomode?", "Which family custom do you accept out of affection even though it makes you uncomfortable?"),
        t("¿Cómo manejas las preguntas incómodas de la familia sobre pareja, hijos o dinero?", "How do you handle awkward family questions about partners, children or money?"),
      ],
      starters: [t("Me costó decirles que…", "It was hard for me to tell them that…"), t("Depende mucho de…", "It depends a lot on…"), t("Suelo responder con…", "I usually answer with…")],
    },
    {
      icon: "⚖️", title: t("Pareja e igualdad", "Couples and equality"),
      questions: [
        t("¿Cómo se reparten de forma justa las tareas en una pareja cuando uno trabaja mucho más que el otro?", "How do you share tasks fairly in a couple when one person works much more than the other?"),
        t("¿Qué opinas de la idea de la «carga mental» que muchas mujeres dicen soportar en casa?", "What do you think of the idea of the \"mental load\" many women say they carry at home?"),
        t("¿Qué conversación sobre dinero debería tener toda pareja antes de vivir junta?", "What conversation about money should every couple have before living together?"),
        t("¿Qué roles tradicionales ves todavía en las parejas jóvenes de tu entorno?", "What traditional roles do you still see in young couples around you?"),
        t("¿Qué haría falta para que una pareja se sintiera realmente en igualdad?", "What would it take for a couple to feel truly equal?"),
      ],
      starters: [t("Lo justo sería…", "The fair thing would be…"), t("Me parece que es real porque…", "I think it's real because…"), t("Deberían hablar de…", "They should talk about…")],
    },
    {
      icon: "🌙", title: t("La llamada de las dos de la mañana", "The 2 a.m. call"),
      questions: [
        t("¿Qué te quita el sueño de tu vida sentimental en este momento, aunque sea algo pequeño?", "What about your love life is keeping you awake at the moment, even if it's something small?"),
        t("¿A quién llamarías a las dos de la mañana si te pasara algo grave?", "Who would you call at two in the morning if something serious happened to you?"),
        t("¿Qué te habría gustado preguntar a un consultorio sentimental hace diez años?", "What would you have liked to ask a relationship advice show ten years ago?"),
        t("¿Qué secreto sentimental has guardado durante mucho tiempo?", "What romantic secret have you kept for a long time?"),
        t("¿Qué consejo le darías hoy a la persona que eras en tu peor momento sentimental?", "What advice would you give today to the person you were at your lowest point in love?"),
      ],
      starters: [t("Últimamente me preocupa…", "Lately I'm worried about…"), t("Llamaría sin dudar a…", "I would call … without hesitating."), t("Le diría que…", "I would tell them that…")],
    },
  ],
};
