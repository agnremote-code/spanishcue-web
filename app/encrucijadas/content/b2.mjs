// Encrucijadas · B2: general adult life topics, argued opinions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis caminos para argumentar: decidir sin saber, la adopción, el servicio militar, la vigilancia en la calle, los deportes extremos y la lealtad a la empresa.", "Six paths to argue about: deciding without knowing, adoption, military service, surveillance in the street, extreme sports and loyalty to your company."),
  categorias: [
    {
      icon: "🌫️", title: t("Decidir sin saber", "Deciding without knowing"),
      questions: [
        t("¿Cómo se toma una decisión importante cuando falta información y no hay tiempo?", "How do you make an important decision when information is missing and there is no time?"),
        t("¿Qué parte de tus decisiones más grandes dependió del azar y no de tu análisis?", "How much of your biggest decisions depended on chance rather than on your analysis?"),
        t("¿Por qué preferimos a veces un mal conocido a un futuro incierto?", "Why do we sometimes prefer a known evil to an uncertain future?"),
        t("¿Qué opinas de quienes necesitan diez opiniones antes de decidir cualquier cosa?", "What do you think of people who need ten opinions before deciding anything?"),
        t("¿En qué casos conviene no decidir y dejar que las cosas pasen?", "In which cases is it better not to decide and let things happen?"),
      ],
      starters: [t("Sin información, yo…", "Without information, I…"), t("Preferimos lo conocido porque…", "We prefer the familiar because…"), t("Conviene esperar cuando…", "It's better to wait when…")],
    },
    {
      icon: "🤲", title: t("La adopción", "Adoption"),
      questions: [
        t("¿Por qué crees que adoptar un niño sigue siendo tan difícil en muchos países?", "Why do you think adopting a child is still so difficult in many countries?"),
        t("¿Qué derecho debería tener una persona adoptada a conocer su origen?", "What right should an adopted person have to know their origins?"),
        t("¿Qué cambia en una familia cuando los hijos llegan por adopción?", "What changes in a family when the children arrive through adoption?"),
        t("¿Qué opinas de la adopción por parte de personas solteras o mayores?", "What do you think about adoption by single or older people?"),
        t("¿Cómo debería hablarse de la adopción en la escuela?", "How should adoption be talked about at school?"),
      ],
      starters: [t("Es difícil porque…", "It's difficult because…"), t("Tendría derecho a…", "They should have the right to…"), t("En la escuela se debería…", "At school they should…")],
    },
    {
      icon: "🎖️", title: t("El servicio militar", "Military service"),
      questions: [
        t("¿Qué opinas de volver a hacer obligatorio el servicio militar o un servicio civil?", "What do you think about making military or civil service compulsory again?"),
        t("¿Qué aprendieron los hombres de tu familia que hicieron la mili?", "What did the men in your family who did military service learn?"),
        t("¿Qué servicio a la sociedad debería hacer todo joven antes de los veinticinco?", "What service to society should every young person do before twenty-five?"),
        t("¿Cómo se justifica que un país obligue a sus ciudadanos a defenderlo?", "How can a country justify forcing its citizens to defend it?"),
        t("¿Qué diferencia hay entre disciplina útil y obediencia sin sentido?", "What is the difference between useful discipline and pointless obedience?"),
      ],
      starters: [t("Estoy a favor de … porque…", "I'm in favour of … because…"), t("Mi abuelo contaba que…", "My grandfather used to say that…"), t("Todo joven debería…", "Every young person should…")],
    },
    {
      icon: "📹", title: t("La vigilancia en la calle", "Surveillance in the street"),
      questions: [
        t("¿Cuántas cámaras crees que te graban en un día normal y cómo te sienta saberlo?", "How many cameras do you think record you on a normal day, and how do you feel about it?"),
        t("¿Qué ganamos y qué perdemos con el reconocimiento facial en las ciudades?", "What do we gain and what do we lose with facial recognition in cities?"),
        t("¿Quién debería poder ver las grabaciones de las cámaras públicas?", "Who should be able to see the recordings of public cameras?"),
        t("¿Por qué mucha gente acepta la vigilancia a cambio de sentirse segura?", "Why do many people accept surveillance in exchange for feeling safe?"),
        t("¿Qué opinas de los vecinos que graban la calle con sus timbres inteligentes?", "What do you think of neighbours who record the street with their smart doorbells?"),
      ],
      starters: [t("Ganamos … pero perdemos…", "We gain … but we lose…"), t("Solo deberían verlas…", "Only … should see them"), t("Lo aceptamos porque…", "We accept it because…")],
    },
    {
      icon: "🪂", title: t("Los deportes extremos", "Extreme sports"),
      questions: [
        t("¿Qué empuja a alguien a saltar en paracaídas o escalar sin cuerda?", "What drives someone to skydive or climb without a rope?"),
        t("¿Quién debería pagar el rescate de un montañero imprudente?", "Who should pay for the rescue of a reckless mountaineer?"),
        t("¿Qué riesgo físico asumiste por pura adrenalina?", "What physical risk have you taken just for the adrenaline?"),
        t("¿Cómo influyen los vídeos en las redes en los riesgos que corre la gente?", "How do social media videos influence the risks people take?"),
        t("¿Dónde pondrías el límite entre la libertad de arriesgarse y la protección de la vida?", "Where would you draw the line between the freedom to take risks and protecting life?"),
      ],
      starters: [t("Lo hacen porque…", "They do it because…"), t("Debería pagar…", "… should pay"), t("El límite estaría en…", "The line would be…")],
    },
    {
      icon: "🏢", title: t("La lealtad a la empresa", "Loyalty to your company"),
      questions: [
        t("¿Qué le debe un trabajador a la empresa que le paga y qué le debe la empresa a él?", "What does a worker owe the company that pays them, and what does the company owe the worker?"),
        t("¿Por qué ya casi nadie trabaja cuarenta años en el mismo sitio?", "Why does almost nobody work forty years in the same place any more?"),
        t("¿Qué opinas de cambiar de trabajo cada dos años para ganar más?", "What do you think about changing jobs every two years to earn more?"),
        t("¿Cuándo te sentiste parte de un equipo de verdad en un trabajo?", "When did you feel truly part of a team at work?"),
        t("¿Qué haría falta para que te quedaras toda la vida en una empresa?", "What would it take for you to stay at one company your whole life?"),
      ],
      starters: [t("La empresa le debe…", "The company owes…"), t("Antes la gente se quedaba porque…", "People used to stay because…"), t("Me quedaría si…", "I would stay if…")],
    },
  ],
};
