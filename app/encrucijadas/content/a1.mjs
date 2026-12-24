// Encrucijadas · A1: general life topics, simple personal questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis caminos para hablar de tu vida: las decisiones rápidas, las fiestas populares, el primer día de clase, la música de tus padres, las colas y el dentista.", "Six paths to talk about your life: quick decisions, local festivals, the first day of school, your parents' music, queues and the dentist."),
  categorias: [
    {
      icon: "⚡", title: t("Decisiones rápidas", "Quick decisions"),
      questions: [
        t("¿Qué compraste sin pensarlo mucho y después te encantó?", "What did you buy without thinking much and then loved?"),
        t("¿Qué decides en un segundo y qué piensas durante días?", "What do you decide in one second and what do you think about for days?"),
        t("¿A quién llamas primero cuando tienes que decidir algo grande?", "Who do you call first when you have to decide something big?"),
        t("¿Qué viaje organizaste en el último minuto?", "Which trip did you organise at the last minute?"),
        t("¿Tiras una moneda al aire para decidir algo?", "Do you toss a coin to decide something?"),
      ],
      starters: [t("Lo compré sin pensar y…", "I bought it without thinking and…"), t("Me ayuda…", "… helps me"), t("A última hora…", "At the last minute…")],
    },
    {
      icon: "🎊", title: t("Fiestas populares", "Local festivals"),
      questions: [
        t("¿Qué fiesta de tu ciudad no te pierdes nunca?", "Which festival in your city do you never miss?"),
        t("¿Qué se come en esa fiesta?", "What do people eat at that festival?"),
        t("¿Qué fiesta de otro país te gustaría vivir una vez?", "Which festival in another country would you like to experience once?"),
        t("¿Qué ropa se pone la gente para las fiestas de tu pueblo?", "What do people wear for the festivals in your town?"),
        t("¿Qué recuerdo de niño tienes de unas fiestas en la calle?", "What childhood memory do you have of a street festival?"),
      ],
      starters: [t("En mi ciudad celebramos…", "In my city we celebrate…"), t("Me gustaría ir a…", "I would like to go to…"), t("De niño recuerdo…", "As a child I remember…")],
    },
    {
      icon: "🎒", title: t("El primer día de clase", "The first day of school"),
      questions: [
        t("¿Cómo te sentiste el primer día en un colegio nuevo?", "How did you feel on the first day at a new school?"),
        t("¿Quién te acompañó a la puerta del colegio el primer día?", "Who walked you to the school gate on the first day?"),
        t("¿A quién conociste ese día?", "Who did you meet that day?"),
        t("¿Qué llevabas en la mochila nueva?", "What did you carry in your new school bag?"),
        t("¿Qué primer día de trabajo o de curso recuerdas bien?", "Which first day at a job or a course do you remember well?"),
      ],
      starters: [t("Ese día estaba…", "That day I was…"), t("Me llevó…", "… took me"), t("Conocí a…", "I met…")],
    },
    {
      icon: "📻", title: t("La música de tus padres", "Your parents' music"),
      questions: [
        t("¿Qué canción ponían tus padres en los viajes largos en coche?", "Which song did your parents put on during long car journeys?"),
        t("¿Qué disco de tus padres escuchas todavía?", "Which of your parents' records do you still listen to?"),
        t("¿Bailan tus padres? ¿Con qué música?", "Do your parents dance? To what music?"),
        t("¿Qué cantante antiguo te gusta todavía?", "Which old singer do you still like?"),
        t("¿Qué música te pones cuando visitas a tu familia?", "What music do you put on when you visit your family?"),
      ],
      starters: [t("En el coche sonaba…", "In the car we heard…"), t("Me sé…", "I know…"), t("Todavía me gusta…", "I still like…")],
    },
    {
      icon: "🧍", title: t("Las colas", "Queues"),
      questions: [
        t("¿Cuánto tiempo esperaste en la cola más larga de tu vida?", "How long did you wait in the longest queue of your life?"),
        t("¿Qué miras en el móvil mientras haces cola?", "What do you look at on your phone while you queue?"),
        t("¿Con quién charlaste alguna vez en una cola?", "Who have you ever chatted with in a queue?"),
        t("¿Qué haces si alguien se cuela delante de ti?", "What do you do if someone cuts in front of you?"),
        t("¿Por qué cosa harías una cola de tres horas?", "What would you queue for three hours for?"),
      ],
      starters: [t("Una vez esperé…", "Once I waited…"), t("Mientras espero…", "While I wait…"), t("Si alguien se cuela…", "If someone cuts in…")],
    },
    {
      icon: "🦷", title: t("El dentista", "The dentist"),
      questions: [
        t("¿Qué te dice el dentista cada vez que vas?", "What does the dentist tell you every time you go?"),
        t("¿Qué sientes en la sala de espera del dentista?", "How do you feel in the dentist's waiting room?"),
        t("¿Cuántas veces al día te lavas los dientes?", "How many times a day do you brush your teeth?"),
        t("¿Qué dulce te prohibía tu dentista de niño?", "Which sweet did your dentist forbid when you were a child?"),
        t("¿Qué ruido de la consulta del dentista no te gusta?", "Which noise at the dentist's surgery don't you like?"),
      ],
      starters: [t("Voy al dentista…", "I go to the dentist…"), t("En la sala de espera…", "In the waiting room…"), t("No me gusta…", "I don't like…")],
    },
  ],
};
