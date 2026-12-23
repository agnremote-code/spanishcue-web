// Volver a casa · A1: general life topics, simple personal questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis destinos para hablar de tu vida: la casa de tu infancia, los parques de atracciones, los dibujos animados, la paga, las tormentas y los barcos.", "Six destinations to talk about your life: your childhood home, amusement parks, cartoons, pocket money, storms and boats."),
  categorias: [
    {
      icon: "🏠", title: t("La casa de tu infancia", "Your childhood home"),
      questions: [
        t("¿Qué olor tenía la entrada del edificio donde creciste?", "What did the entrance of the building where you grew up smell like?"),
        t("¿Qué rincón de esa casa era solo tuyo?", "Which corner of that house was only yours?"),
        t("¿Qué desconocidos viven ahora entre aquellas paredes?", "Which strangers live within those walls now?"),
        t("¿Qué mueble viejo de aquella casa recuerdas bien?", "Which old piece of furniture from that house do you remember well?"),
        t("¿Desde qué ventana de niño mirabas la calle?", "From which window did you watch the street as a child?"),
      ],
      starters: [t("La casa era…", "The house was…"), t("Mi rincón era…", "My corner was…"), t("Ahora vive allí…", "Now … lives there")],
    },
    {
      icon: "🎢", title: t("Los parques de atracciones", "Amusement parks"),
      questions: [
        t("¿En qué atracción gritaste más en tu vida?", "On which ride did you scream the most in your life?"),
        t("¿Con quién fuiste a tu primer parque de atracciones?", "Who did you go to your first amusement park with?"),
        t("¿Prefieres la montaña rusa o la noria?", "Do you prefer the roller coaster or the Ferris wheel?"),
        t("¿Qué comes cuando pasas un día en un parque así?", "What do you eat when you spend a day in a park like that?"),
        t("¿Qué atracción no quieres probar nunca?", "Which ride do you never want to try?"),
      ],
      starters: [t("Grité en…", "I screamed on…"), t("Prefiero…", "I prefer…"), t("Nunca voy a subir a…", "I'm never going on…")],
    },
    {
      icon: "📺", title: t("Los dibujos animados", "Cartoons"),
      questions: [
        t("¿Qué serie de dibujos te hacía levantarte temprano el sábado?", "Which cartoon series made you get up early on Saturday?"),
        t("¿Qué personaje de dibujos querías ser?", "Which cartoon character did you want to be?"),
        t("¿Qué canción de unos dibujos sabes cantar todavía?", "Which cartoon theme song can you still sing?"),
        t("¿Ves dibujos animados ahora de adulto?", "Do you watch cartoons now as an adult?"),
        t("¿Qué dibujos de hoy no entiendes nada?", "Which cartoons of today don't you understand at all?"),
      ],
      starters: [t("De niño veía…", "As a child I watched…"), t("Quería ser…", "I wanted to be…"), t("Todavía canto…", "I still sing…")],
    },
    {
      icon: "🪙", title: t("La paga", "Pocket money"),
      questions: [
        t("¿Cuánto dinero te daban tus padres a la semana de niño?", "How much money did your parents give you a week as a child?"),
        t("¿En qué gastabas tus primeras monedas?", "What did you spend your first coins on?"),
        t("¿Tenías una hucha en tu habitación?", "Did you have a piggy bank in your room?"),
        t("¿Qué tareas hacías para ganar unas monedas extra?", "What chores did you do to earn a few extra coins?"),
        t("¿Qué cosa compraste con dinero ahorrado de pequeño?", "What did you buy with money you saved as a child?"),
      ],
      starters: [t("Me daban…", "They gave me…"), t("Gastaba en…", "I spent it on…"), t("Compré…", "I bought…")],
    },
    {
      icon: "⛈️", title: t("Las tormentas", "Storms"),
      questions: [
        t("¿Qué haces en casa durante una tormenta fuerte?", "What do you do at home during a big storm?"),
        t("¿Cuentas los segundos entre el rayo y el trueno?", "Do you count the seconds between the lightning and the thunder?"),
        t("¿Qué tormenta de tu vida recuerdas mejor?", "Which storm in your life do you remember best?"),
        t("¿Te dan miedo los truenos de noche?", "Are you afraid of thunder at night?"),
        t("¿Dónde estabas en la última tormenta?", "Where were you during the last storm?"),
      ],
      starters: [t("Durante una tormenta…", "During a storm…"), t("Recuerdo una tormenta en…", "I remember a storm in…"), t("Los truenos me…", "Thunder makes me…")],
    },
    {
      icon: "⛴️", title: t("Los barcos", "Boats"),
      questions: [
        t("¿Cuándo subiste a un barco por primera vez?", "When did you get on a boat for the first time?"),
        t("¿Te mareas en los barcos?", "Do you get seasick on boats?"),
        t("¿A qué isla quieres ir en barco?", "Which island do you want to go to by boat?"),
        t("¿Prefieres un barco grande o una barca pequeña?", "Do you prefer a big ship or a small rowing boat?"),
        t("¿Qué ferri o lancha tomaste en unas vacaciones?", "Which ferry or motorboat did you take on a holiday?"),
      ],
      starters: [t("La primera vez fue…", "The first time was…"), t("Me mareo…", "I get seasick…"), t("Quiero ir a…", "I want to go to…")],
    },
  ],
};
