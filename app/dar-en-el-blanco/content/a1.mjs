// Dar en el blanco · A1: A1: everyday life in the present, short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de tu día a día: los planes que salen bien, la playa, los paquetes, las noches de verano, correr y los juegos de mesa.", "Six topics from your everyday life: plans that work out, the beach, parcels, summer nights, running and board games."),
  categorias: [
    {
      icon: "🎯", title: t("Planes que salen bien", "Plans that work out"),
      questions: [
        t("¿Qué plan de domingo nunca falla contigo?", "What Sunday plan never fails with you?"),
        t("¿Cuál fue el último plan perfecto con tus amigos?", "What was the last perfect plan with your friends?"),
        t("¿Organizas tú los planes o prefieres seguir a otros?", "Do you organise the plans or prefer to follow others?"),
        t("¿Quién cancela siempre los planes en tu grupo?", "Who always cancels plans in your group?"),
        t("¿Qué plan de martes por la tarde recomiendas?", "What Tuesday afternoon plan do you recommend?"),
      ],
      starters: [t("Conmigo nunca falla…", "With me … never fails"), t("Cuando un plan sale mal, yo…", "When a plan goes wrong, I…"), t("Un plan barato y feliz es…", "A cheap, happy plan is…")],
    },
    {
      icon: "🏖️", title: t("La playa", "The beach"),
      questions: [
        t("¿Qué llevas siempre en la bolsa de playa?", "What do you always carry in your beach bag?"),
        t("¿Prefieres la playa por la mañana o al atardecer?", "Do you prefer the beach in the morning or at sunset?"),
        t("¿Qué playa recuerdas de tu infancia?", "Which beach do you remember from your childhood?"),
        t("¿Lees, duermes o nadas cuando vas a la playa?", "Do you read, sleep or swim when you go to the beach?"),
        t("¿Qué bocadillo llevas a la arena?", "What sandwich do you take onto the sand?"),
      ],
      starters: [t("En mi bolsa de playa llevo…", "In my beach bag I carry…"), t("De niño iba a la playa de…", "As a child I went to the beach at…"), t("En la playa como…", "At the beach I eat…")],
    },
    {
      icon: "📦", title: t("Los paquetes", "Parcels"),
      questions: [
        t("¿Qué cosa compras por internet cada mes?", "What thing do you buy online every month?"),
        t("¿Qué vecino guarda tus paquetes?", "Which neighbour keeps your parcels for you?"),
        t("¿Abres los paquetes en la puerta o en la mesa?", "Do you open parcels at the door or at the table?"),
        t("¿Qué haces con las cajas vacías?", "What do you do with the empty boxes?"),
        t("¿Esperas un paquete esta semana?", "Are you waiting for a parcel this week?"),
      ],
      starters: [t("Cada mes compro…", "Every month I buy…"), t("Mis paquetes los recibe…", "My parcels are received by…"), t("Con las cajas vacías…", "With the empty boxes…")],
    },
    {
      icon: "🌙", title: t("Las noches de verano", "Summer nights"),
      questions: [
        t("¿Dónde pasas las noches de verano?", "Where do you spend summer nights?"),
        t("¿Cenas en la calle cuando hace calor?", "Do you eat dinner outside when it's hot?"),
        t("¿Qué ruido oyes en tu calle las noches de verano?", "What noise do you hear in your street on summer nights?"),
        t("¿Qué amigo te llama a medianoche en agosto?", "Which friend calls you at midnight in August?"),
        t("¿Qué bebida fresca tomas por la noche?", "What cold drink do you have at night?"),
      ],
      starters: [t("En verano, por la noche…", "In summer, at night…"), t("En mi calle se oye…", "In my street you can hear…"), t("Me quedo hablando con…", "I stay up talking with…")],
    },
    {
      icon: "🏃", title: t("Correr", "Running"),
      questions: [
        t("¿Corres para llegar al autobús o para hacer deporte?", "Do you run to catch the bus or for exercise?"),
        t("¿Qué parque eliges para salir a correr?", "Which park do you choose to go running in?"),
        t("¿Qué zapatillas usas para correr?", "Which trainers do you use for running?"),
        t("¿Cuántos minutos puedes correr sin parar?", "How many minutes can you run without stopping?"),
        t("¿Corres con amigos o prefieres ir sin nadie?", "Do you run with friends or prefer to go without anyone?"),
      ],
      starters: [t("Corro para…", "I run to…"), t("Me gusta correr en…", "I like to run in…"), t("Sin parar corro…", "Without stopping I run…")],
    },
    {
      icon: "🎲", title: t("Los juegos de mesa", "Board games"),
      questions: [
        t("¿Qué juego de mesa sacas cuando vienen amigos?", "Which board game do you get out when friends come over?"),
        t("¿Quién hace trampas cuando juegas en familia?", "Who cheats when you play with your family?"),
        t("¿Qué juego de mesa termina en discusión en tu casa?", "Which board game ends in an argument at your place?"),
        t("¿Qué juego de cartas te enseñaron de niño?", "Which card game were you taught as a child?"),
        t("¿Juegas más con cartas, con dados o con el móvil?", "Do you play more with cards, dice or your phone?"),
      ],
      starters: [t("Cuando vienen amigos, sacamos…", "When friends come over, we get out…"), t("En mi familia hace trampas…", "In my family the cheat is…"), t("Mis abuelos me enseñaron…", "My grandparents taught me…")],
    },
  ],
};
