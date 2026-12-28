// Encrucijadas · B1: general adult life topics, experiences, plans and reasons. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis caminos para contar y razonar: el corazón o la cabeza, el orden entre hermanos, comprar o alquilar, aprender un instrumento, decir «te quiero» y el miedo a perderse algo.", "Six paths to tell stories and give reasons: heart or head, birth order, buying or renting, learning an instrument, saying «I love you» and the fear of missing out."),
  categorias: [
    {
      icon: "❤️", title: t("¿Corazón o cabeza?", "Heart or head?"),
      questions: [
        t("¿Qué decisión importante seguiste con el corazón contra todos los consejos?", "Which important decision did you follow with your heart against everyone's advice?"),
        t("¿En qué áreas de tu vida mandas tú con la cabeza y en cuáles manda el impulso?", "In which areas of your life does your head rule, and in which does impulse take over?"),
        t("¿Qué haces cuando tu intuición y tus amigos te dicen cosas opuestas?", "What do you do when your gut and your friends tell you opposite things?"),
        t("¿Cómo cambia tu forma de decidir cuando estás cansado o triste?", "How does your way of deciding change when you are tired or sad?"),
        t("¿Qué decisión pensaste tanto que al final la perdiste?", "Which decision did you think about so much that in the end you missed the chance?"),
      ],
      starters: [t("Hice caso al corazón cuando…", "I followed my heart when…"), t("En el trabajo mando con…", "At work I go by…"), t("Pensé tanto que…", "I thought so much that…")],
    },
    {
      icon: "👨‍👩‍👧‍👦", title: t("El orden entre hermanos", "Birth order"),
      questions: [
        t("¿Qué lugar ocupas entre tus hermanos y cómo te marcó?", "Where are you in the birth order among your siblings, and how did it shape you?"),
        t("¿Qué privilegios tenía el hermano pequeño de tu casa que el mayor no tuvo?", "What privileges did the youngest sibling in your home have that the eldest didn't?"),
        t("¿Qué responsabilidad tuviste demasiado pronto por ser el mayor, el del medio o el pequeño?", "What responsibility did you have too early because you were the eldest, the middle or the youngest child?"),
        t("¿Qué papel sigues teniendo en tu familia aunque ya seas adulto?", "Which role do you still play in your family even though you are an adult?"),
        t("¿En qué se parecen los hijos mayores que conoces?", "How are the eldest children you know alike?"),
      ],
      starters: [t("Soy el … de … hermanos", "I'm the … of … siblings"), t("Al pequeño le dejaban…", "The youngest was allowed to…"), t("Todavía soy el que…", "I'm still the one who…")],
    },
    {
      icon: "🔑", title: t("Comprar o alquilar", "Buying or renting"),
      questions: [
        t("¿Qué te parece más sensato hoy en tu ciudad: comprar una casa o alquilar?", "What seems more sensible today in your city: buying a home or renting?"),
        t("¿Qué piso o casa de alquiler te dejó un buen o un mal recuerdo?", "Which rented flat or house left you a good or bad memory?"),
        t("¿Qué sacrificarías para poder comprarte una casa?", "What would you sacrifice to be able to buy a home?"),
        t("¿Cómo cambia la vida de alguien que nunca va a poder comprar una vivienda?", "How does life change for someone who will never be able to buy a home?"),
        t("¿Qué opinaban tus abuelos sobre tener una casa propia?", "What did your grandparents think about owning a home?"),
      ],
      starters: [t("Hoy me parece mejor…", "Today I think it's better to…"), t("Sacrificaría…", "I would sacrifice…"), t("Mis abuelos decían que…", "My grandparents used to say that…")],
    },
    {
      icon: "🎸", title: t("Aprender un instrumento", "Learning an instrument"),
      questions: [
        t("¿Qué instrumento te habría gustado dominar de joven?", "Which instrument would you have liked to master when you were young?"),
        t("¿Por qué dejamos tantas veces un instrumento a los pocos meses?", "Why do we so often give up an instrument after a few months?"),
        t("¿Qué sientes cuando alguien toca en directo muy cerca de ti?", "How do you feel when someone plays live very close to you?"),
        t("¿Qué instrumento tocarías en una banda con tus amigos?", "Which instrument would you play in a band with your friends?"),
        t("¿Cómo sería tu vida si hubieras estudiado música en serio?", "What would your life be like if you had studied music seriously?"),
      ],
      starters: [t("De joven quería tocar…", "When I was young I wanted to play…"), t("Lo dejamos porque…", "We give it up because…"), t("En la banda yo tocaría…", "In the band I would play…")],
    },
    {
      icon: "💌", title: t("Decir «te quiero»", "Saying «I love you»"),
      questions: [
        t("¿A quién te cuesta decirle «te quiero» aunque lo sientas?", "Who do you find it hard to say «I love you» to, even though you feel it?"),
        t("¿Cómo se demostraba el cariño en la casa donde creciste?", "How was affection shown in the home where you grew up?"),
        t("¿Qué gesto pequeño te dice más que un «te quiero»?", "Which small gesture tells you more than an «I love you»?"),
        t("¿Cómo cambia el cariño entre amigos con los años?", "How does affection between friends change over the years?"),
        t("¿Qué opinas de la gente que dice «te quiero» muy rápido?", "What do you think of people who say «I love you» very quickly?"),
      ],
      starters: [t("Me cuesta decírselo a…", "I find it hard to say it to…"), t("En mi casa el cariño era…", "At home affection was…"), t("Un gesto que me encanta es…", "A gesture I love is…")],
    },
    {
      icon: "📲", title: t("El miedo a perderse algo", "Fear of missing out"),
      questions: [
        t("¿Qué plan aceptaste solo por miedo a perderte algo?", "Which plan did you accept only because you were afraid of missing out?"),
        t("¿Cómo te sientes al ver en las redes una fiesta a la que no te invitaron?", "How do you feel when you see on social media a party you weren't invited to?"),
        t("¿Qué cosa te perdiste y al final te alegró no haber ido?", "What did you miss that, in the end, you were glad not to have gone to?"),
        t("¿Qué es el placer de quedarse en casa cuando todos salen?", "What is the pleasure of staying home when everyone else goes out?"),
        t("¿Cómo eliges entre tantos planes, cursos y viajes posibles?", "How do you choose among so many possible plans, courses and trips?"),
      ],
      starters: [t("Fui solo porque…", "I only went because…"), t("Me alegró no ir porque…", "I was glad I didn't go because…"), t("Para elegir, yo…", "To choose, I…")],
    },
  ],
};
