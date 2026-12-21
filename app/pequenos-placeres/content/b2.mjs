// Pequeños placeres · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir: el placer y la culpa, los influencers, la semana laboral de cuatro días, la donación de órganos, la vida rural y la cirugía estética.", "Six topics to debate: pleasure and guilt, influencers, the four-day working week, organ donation, rural life and cosmetic surgery."),
  categorias: [
    {
      icon: "🍬", title: t("El placer y la culpa", "Pleasure and guilt"),
      questions: [
        t("¿Por qué nos sentimos obligados a justificar cada capricho que nos damos?", "Why do we feel we have to justify every treat we give ourselves?"),
        t("¿Qué placer sencillo de tus abuelos se ha perdido en tu generación?", "Which simple pleasure of your grandparents has been lost in your generation?"),
        t("¿Hasta qué punto la publicidad nos vende placer en lugar de productos?", "To what extent does advertising sell us pleasure instead of products?"),
        t("¿Qué disfrutas hoy que de joven te parecía aburridísimo?", "What do you enjoy today that seemed incredibly boring when you were young?"),
        t("¿Cómo distingues un placer que te cuida de uno que te hace daño a largo plazo?", "How do you tell apart a pleasure that looks after you from one that harms you in the long run?"),
      ],
      starters: [t("Nos sentimos culpables porque…", "We feel guilty because…"), t("Mis abuelos disfrutaban de…", "My grandparents enjoyed…"), t("Lo distingo porque…", "I can tell because…")],
    },
    {
      icon: "🤳", title: t("Los influencers", "Influencers"),
      questions: [
        t("¿Qué influencer te hizo cambiar algún hábito, para bien o para mal?", "Which influencer made you change a habit, for better or worse?"),
        t("¿Por qué confiamos en desconocidos de internet más que en expertos?", "Why do we trust strangers on the internet more than experts?"),
        t("¿Debería regularse lo que los influencers recomiendan a los adolescentes?", "Should what influencers recommend to teenagers be regulated?"),
        t("¿Qué profesión de hoy no existía cuando tus padres buscaban trabajo?", "Which job today didn't exist when your parents were looking for work?"),
        t("¿Qué opinas de los padres que publican cada día la vida de sus hijos?", "What do you think of parents who post their children's lives every day?"),
      ],
      starters: [t("Gracias a un influencer…", "Thanks to an influencer…"), t("Confiamos en ellos porque…", "We trust them because…"), t("Esos padres…", "Those parents…")],
    },
    {
      icon: "📆", title: t("La semana de cuatro días", "The four-day week"),
      questions: [
        t("¿Qué harías con un día libre más cada semana sin cobrar menos?", "What would you do with one more day off every week without earning less?"),
        t("¿Qué sectores podrían trabajar cuatro días y cuáles de ninguna manera?", "Which sectors could work four days and which ones in no way?"),
        t("¿Se trabaja mejor con más horas o con más descanso, según tu experiencia?", "Do people work better with more hours or with more rest, in your experience?"),
        t("¿Qué opinaría tu jefe o tu empresa si lo propusieras mañana?", "What would your boss or company think if you proposed it tomorrow?"),
        t("¿Cómo cambiarían las ciudades si todo el mundo tuviera libres los viernes?", "How would cities change if everyone had Fridays off?"),
      ],
      starters: [t("Con un día más…", "With one more day…"), t("Según mi experiencia…", "In my experience…"), t("Las ciudades cambiarían…", "Cities would change…")],
    },
    {
      icon: "🫀", title: t("La donación de órganos", "Organ donation"),
      questions: [
        t("¿Qué opinas de que todos seamos donantes salvo que digamos lo contrario?", "What do you think of everyone being a donor unless we say otherwise?"),
        t("¿Por qué crees que a mucha gente le cuesta hablar de este tema en familia?", "Why do you think many people find it hard to talk about this with their family?"),
        t("¿Qué papel deberían tener las creencias religiosas en esta decisión?", "What role should religious beliefs play in this decision?"),
        t("¿Qué harías si un familiar necesitara un riñón y tú fueras compatible?", "What would you do if a relative needed a kidney and you were a match?"),
        t("¿Qué otras cosas donas o donarías: sangre, tiempo, dinero, pelo?", "What else do you or would you donate: blood, time, money, hair?"),
      ],
      starters: [t("Me parece justo que…", "I think it's fair that…"), t("En mi familia, este tema…", "In my family, this topic…"), t("Si fuera compatible…", "If I were a match…")],
    },
    {
      icon: "🏞️", title: t("La vida rural", "Rural life"),
      questions: [
        t("¿Qué tendría que tener un pueblo para que te mudaras allí mañana?", "What would a village need to have for you to move there tomorrow?"),
        t("¿Por qué los jóvenes se van de los pueblos y qué los haría volver?", "Why do young people leave villages and what would make them come back?"),
        t("¿Qué idea romántica del campo tienen los que viven en la ciudad?", "Which romantic idea of the countryside do city people have?"),
        t("¿Qué se pierde cuando un pueblo se queda sin escuela o sin médico?", "What is lost when a village is left without a school or a doctor?"),
        t("¿Cómo ha cambiado el teletrabajo la vida en los pueblos de tu país?", "How has remote work changed life in the villages of your country?"),
      ],
      starters: [t("Me mudaría si…", "I would move if…"), t("Los jóvenes se van porque…", "Young people leave because…"), t("Se pierde…", "… is lost.")],
    },
    {
      icon: "🪞", title: t("La cirugía estética", "Cosmetic surgery"),
      questions: [
        t("¿Dónde pondrías el límite entre cuidarse y cambiarse la cara?", "Where would you draw the line between looking after yourself and changing your face?"),
        t("¿Por qué crees que cada vez más jóvenes se operan antes de los veinticinco?", "Why do you think more and more young people have surgery before twenty-five?"),
        t("¿Qué presión estética sientes tú o sienten las personas de tu entorno?", "Which beauty pressure do you or the people around you feel?"),
        t("¿Qué cambia en tu forma de ver a alguien cuando sabes que se ha operado?", "What changes in how you see someone when you know they've had surgery?"),
        t("¿Qué cosas del cuerpo nos enseñaron a esconder y ahora se muestran con orgullo?", "Which things about the body were we taught to hide and are now shown with pride?"),
      ],
      starters: [t("Pondría el límite en…", "I'd draw the line at…"), t("La presión viene de…", "The pressure comes from…"), t("Antes se escondía…", "We used to hide…")],
    },
  ],
};
