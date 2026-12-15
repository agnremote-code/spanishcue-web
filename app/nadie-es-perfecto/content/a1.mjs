// Nadie es perfecto · A1: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de la vida diaria: los despistes, la puntualidad, el lugar donde naciste, las vacaciones, el orden y los gestos. Elige una carta y cuenta tu experiencia.", "Six everyday topics: absent-mindedness, punctuality, the place where you were born, holidays, tidiness and gestures. Pick a card and tell your experience."),
  categorias: [
    {
      icon: "🤦", title: t("Los despistes", "Absent-minded moments"),
      questions: [
        t("¿Qué despiste tuyo hace reír a tu familia?", "Which absent-minded moment of yours makes your family laugh?"),
        t("¿Qué olvidas meter en la maleta?", "What do you forget to put in your suitcase?"),
        t("¿A quién llamas con el nombre equivocado?", "Who do you call by the wrong name?"),
        t("¿Qué haces para no olvidar una cita?", "What do you do so you don't forget an appointment?"),
        t("¿Qué persona de tu vida es muy despistada?", "Which person in your life is very absent-minded?"),
      ],
      starters: [t("Una vez olvidé…", "Once I forgot…"), t("Para recordar, uso…", "To remember, I use…"), t("Mi familia se ríe porque…", "My family laughs because…")],
    },
    {
      icon: "⏰", title: t("La puntualidad", "Punctuality"),
      questions: [
        t("¿Cuánto tiempo esperas en la puerta antes de llamar otra vez?", "How long do you wait at the door before calling again?"),
        t("¿Qué amigo tuyo es puntual como un reloj?", "Which friend of yours is as punctual as a clock?"),
        t("¿Qué reloj usas para llegar a tiempo?", "Which watch or clock do you use to be on time?"),
        t("¿Qué transporte te hace llegar tarde a menudo?", "Which transport often makes you late?"),
        t("¿Qué evento empieza tarde en tu cultura?", "Which event starts late in your culture?"),
      ],
      starters: [t("Yo llego…", "I arrive…"), t("Espero más o menos…", "I wait more or less…"), t("Me molesta cuando…", "It annoys me when…")],
    },
    {
      icon: "📍", title: t("Donde naciste", "Where you were born"),
      questions: [
        t("¿Qué plato típico come la gente en tu ciudad natal?", "Which typical dish do people eat in your home town?"),
        t("¿Qué lugar de tu pueblo visitas siempre?", "Which place in your home town do you always visit?"),
        t("¿Qué cosa de tu ciudad natal extrañas?", "What do you miss about your home town?"),
        t("¿Cómo es la gente de tu región?", "What are the people from your region like?"),
        t("¿Qué fiesta celebra tu ciudad natal?", "Which festival does your home town celebrate?"),
      ],
      starters: [t("Nací en…", "I was born in…"), t("Allí la gente…", "There, people…"), t("Cuando vuelvo…", "When I go back…")],
    },
    {
      icon: "🏖️", title: t("Las vacaciones", "Holidays"),
      questions: [
        t("¿Qué haces la primera mañana de tus vacaciones?", "What do you do on the first morning of your holidays?"),
        t("¿Qué sitio tranquilo eliges para tus vacaciones?", "Which quiet place do you choose for your holidays?"),
        t("¿Con quién compartes tus vacaciones ideales?", "Who do you share your ideal holidays with?"),
        t("¿Qué recuerdo traes de tus vacaciones?", "Which souvenir do you bring back from your holidays?"),
        t("¿Qué cosa no haces nunca en vacaciones?", "What do you never do on holiday?"),
      ],
      starters: [t("En vacaciones prefiero…", "On holiday I prefer…"), t("Mi lugar ideal es…", "My ideal place is…"), t("Nunca…", "I never…")],
    },
    {
      icon: "🧺", title: t("El orden y el desorden", "Tidiness and mess"),
      questions: [
        t("¿Qué rincón de tu casa necesita orden?", "Which corner of your home needs tidying?"),
        t("¿Quién de tu familia es muy ordenado?", "Who in your family is very tidy?"),
        t("¿Qué día ordenas tu armario?", "Which day do you tidy your wardrobe?"),
        t("¿Qué cosas guardas y no usas?", "What things do you keep and never use?"),
        t("¿Qué hay ahora encima de tu mesa de trabajo?", "What is on your desk right now?"),
      ],
      starters: [t("Mi habitación está…", "My room is…"), t("Guardo…", "I keep…"), t("Ordeno cuando…", "I tidy up when…")],
    },
    {
      icon: "👋", title: t("Los gestos", "Gestures"),
      questions: [
        t("¿Cómo saludas a un amigo en tu país?", "How do you greet a friend in your country?"),
        t("¿Qué gesto usas mucho al hablar?", "Which gesture do you use a lot when you talk?"),
        t("¿Qué gesto de otro país te sorprende?", "Which gesture from another country surprises you?"),
        t("¿A quién abrazas cuando estás contento?", "Who do you hug when you are happy?"),
        t("¿Qué gesto de cariño te gusta recibir?", "Which gesture of affection do you like to receive?"),
      ],
      starters: [t("En mi país…", "In my country…"), t("Cuando hablo, muevo…", "When I talk, I move…"), t("Me gusta cuando…", "I like it when…")],
    },
  ],
};
