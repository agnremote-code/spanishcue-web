// Vivir en la ciudad · A2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Historias de tu vida: una mudanza, tu primer trabajo, las vacaciones de niño, un error divertido, un profesor especial y una fiesta inolvidable.", "Stories from your life: a move, your first job, childhood holidays, a funny mistake, a special teacher and an unforgettable party."),
  categorias: [
    {
      icon: "📦", title: t("Una mudanza", "A move"),
      questions: [
        t("¿Cómo fue la última vez que cambiaste de casa?", "What was it like the last time you moved house?"),
        t("¿Qué cosa perdiste o rompiste en una mudanza?", "What did you lose or break during a move?"),
        t("¿Qué amigo te ayudó a cargar cajas aquel día?", "Which friend helped you carry boxes that day?"),
        t("¿Qué echabas de menos de tu casa anterior?", "What did you miss about your previous home?"),
        t("¿Qué te pareció más difícil: empacar o empezar de nuevo?", "What did you find harder: packing or starting again?"),
      ],
      starters: [t("La última vez que me mudé…", "The last time I moved…"), t("Me ayudó…", "I was helped by…"), t("Echaba de menos…", "I missed…")],
    },
    {
      icon: "💼", title: t("Mi primer trabajo", "My first job"),
      questions: [
        t("¿De qué trabajabas a los dieciocho o veinte años?", "What did you work as at eighteen or twenty?"),
        t("¿En qué gastaste tu primera paga de verdad?", "What did you spend your first real pay on?"),
        t("¿Qué compañero de trabajo te enseñó algo útil?", "Which co-worker taught you something useful?"),
        t("¿Qué error cometiste en tus primeros días?", "What mistake did you make in your first days?"),
        t("¿Qué recuerdo bueno te dejó ese trabajo?", "What good memory did that job leave you with?"),
      ],
      starters: [t("Mi primer trabajo fue…", "My first job was…"), t("Con mi primer sueldo…", "With my first salary…"), t("Un compañero me enseñó…", "A co-worker taught me…")],
    },
    {
      icon: "🏖️", title: t("Vacaciones de niño", "Childhood holidays"),
      questions: [
        t("¿En qué coche, tren o autobús viajaba tu familia en verano?", "What car, train or bus did your family travel in during the summer?"),
        t("¿Qué hacían durante el viaje para no aburrirse?", "What did you do during the trip so you didn't get bored?"),
        t("¿Qué lugar de esas vacaciones te gustaría volver a ver?", "Which place from those holidays would you like to see again?"),
        t("¿Qué comida comías solo en vacaciones?", "What food did you only eat on holiday?"),
        t("¿Qué amigo de vacaciones nunca volviste a ver?", "Which holiday friend did you never see again?"),
      ],
      starters: [t("De niño íbamos a…", "As a child we used to go to…"), t("En el viaje…", "On the trip…"), t("Me gustaría volver a…", "I would like to go back to…")],
    },
    {
      icon: "🙈", title: t("Un error divertido", "A funny mistake"),
      questions: [
        t("¿Qué palabra extranjera pronunciaste mal delante de mucha gente?", "What foreign word did you mispronounce in front of lots of people?"),
        t("¿Cuándo te equivocaste de persona, de lugar o de día?", "When did you get the wrong person, place or day?"),
        t("¿Qué regalo compraste que resultó ser un desastre?", "What present did you buy that turned out to be a disaster?"),
        t("¿Qué error tuyo hace reír a tu familia todavía?", "Which of your mistakes still makes your family laugh?"),
        t("¿Cómo reaccionaste después de ese error?", "How did you react after that mistake?"),
      ],
      starters: [t("Una vez dije…", "Once I said…"), t("Me equivoqué de…", "I got the wrong…"), t("Al final todos…", "In the end everyone…")],
    },
    {
      icon: "🍎", title: t("Un profesor especial", "A special teacher"),
      questions: [
        t("¿Qué maestro o maestra cambió tu manera de estudiar?", "Which teacher changed the way you study?"),
        t("¿Qué hacía esa persona diferente a los demás?", "What did that person do differently from the others?"),
        t("¿Qué asignatura odiabas en el colegio?", "Which subject did you hate at school?"),
        t("¿Qué consejo de un profesor usas todavía?", "What advice from a teacher do you still use?"),
        t("¿Qué le dirías hoy a ese profesor si lo vieras?", "What would you say to that teacher today if you saw them?"),
      ],
      starters: [t("Recuerdo a…", "I remember…"), t("Era diferente porque…", "They were different because…"), t("Le diría…", "I would tell them…")],
    },
    {
      icon: "🎉", title: t("Una fiesta inolvidable", "An unforgettable party"),
      questions: [
        t("¿Qué celebración de tu juventud todavía comentan tus amigos?", "Which celebration from your youth do your friends still talk about?"),
        t("¿Qué invitado sorpresa apareció aquella vez?", "What surprise guest turned up that time?"),
        t("¿Cómo terminó aquella noche tan especial?", "How did that very special night end?"),
        t("¿Qué música sonaba aquella noche?", "What music was playing that night?"),
        t("¿Qué fiesta preparaste tú para otra persona?", "What party did you prepare for someone else?"),
      ],
      starters: [t("La mejor fiesta fue…", "The best party was…"), t("Nadie esperaba que…", "Nobody expected that…"), t("Preparé una fiesta para…", "I prepared a party for…")],
    },
  ],
};
