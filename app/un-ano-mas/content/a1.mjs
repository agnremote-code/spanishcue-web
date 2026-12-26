// Un año más · A1: everyday life topics, simple past and plans. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas de todos los días: este año, los mensajes de voz, las alergias, las manualidades, los mapas y los madrugones.", "Six everyday topics: this year, voice messages, allergies, crafts, maps and early starts."),
  categorias: [
    {
      icon: "📆", title: t("Este año", "This year"),
      questions: [
        t("¿Qué comida desconocida probaste en los últimos doce meses?", "What unfamiliar food did you try in the last twelve months?"),
        t("¿Cuál fue el mejor mes de tu año y qué pasó?", "What was the best month of your year and what happened?"),
        t("¿Qué vecino, colega o amigo nuevo entró en tu vida este año?", "Which new neighbour, colleague or friend came into your life this year?"),
        t("¿Qué lugar visitaste por primera vez este año?", "What place did you visit for the first time this year?"),
        t("¿Qué palabra describe tu año?", "What word describes your year?"),
      ],
      starters: [t("Este año probé…", "This year I tried…"), t("Mi mejor mes fue…", "My best month was…"), t("Mi año en una palabra es…", "My year in one word is…")],
    },
    {
      icon: "🎙️", title: t("Los mensajes de voz", "Voice messages"),
      questions: [
        t("¿Cuántos audios grabas en un día normal?", "How many voice notes do you record on a normal day?"),
        t("¿Escuchas los audios largos a velocidad rápida?", "Do you listen to long voice notes at fast speed?"),
        t("¿Cuántos minutos dura el audio más largo que recibiste?", "How many minutes long is the longest voice note you got?"),
        t("¿Dónde te da vergüenza grabar un audio?", "Where do you feel embarrassed recording a voice note?"),
        t("¿Guardas algún mensaje de voz especial?", "Do you keep a special voice message?"),
      ],
      starters: [t("Yo prefiero…", "I prefer…"), t("Los audios más largos me los manda…", "The longest voice notes come from…"), t("Me da vergüenza grabar en…", "I feel embarrassed recording in…")],
    },
    {
      icon: "🤧", title: t("Las alergias", "Allergies"),
      questions: [
        t("¿Tienes alergia a algo: al polen, al polvo, a una comida?", "Are you allergic to anything: pollen, dust, a food?"),
        t("¿En qué época del año estornudas más?", "At what time of year do you sneeze the most?"),
        t("¿Qué haces cuando tienes la nariz tapada?", "What do you do when your nose is blocked?"),
        t("¿Llevas pañuelos en el bolso en primavera?", "Do you carry tissues in your bag in spring?"),
        t("¿Preguntas por las alergias cuando cocinas para invitados?", "Do you ask about allergies when you cook for guests?"),
      ],
      starters: [t("Tengo alergia a…", "I'm allergic to…"), t("Estornudo más en…", "I sneeze more in…"), t("Cuando cocino para otros…", "When I cook for others…")],
    },
    {
      icon: "✂️", title: t("Las manualidades", "Crafts"),
      questions: [
        t("¿Qué cosa hiciste con tus manos de niño?", "What did you make with your hands as a child?"),
        t("¿Qué objeto de tu casa hiciste tú mismo?", "Which object in your home did you make yourself?"),
        t("¿Prefieres hacer un regalo o comprarlo?", "Do you prefer to make a present or to buy it?"),
        t("¿Pintar, tejer o hacer cerámica: qué eliges para un taller de sábado?", "Painting, knitting or pottery: which do you choose for a Saturday workshop?"),
        t("¿Usas pegamento, tijeras o cinta en casa a menudo?", "Do you often use glue, scissors or tape at home?"),
      ],
      starters: [t("De niño hice…", "As a child I made…"), t("Me gustaría aprender…", "I'd like to learn…"), t("Prefiero regalar algo…", "I prefer to give something…")],
    },
    {
      icon: "🗺️", title: t("Los mapas", "Maps"),
      questions: [
        t("¿Hay un mapa colgado en alguna pared de tu casa?", "Is there a map hanging on a wall in your home?"),
        t("¿Sabes dónde está el norte ahora mismo?", "Do you know where north is right now?"),
        t("¿Qué isla lejana señalas en un mapa para tus vacaciones soñadas?", "Which faraway island do you point to on a map for your dream holiday?"),
        t("¿Cómo explicas el camino a tu casa a un amigo?", "How do you explain the way to your home to a friend?"),
        t("¿Qué ciudad te parece un laberinto?", "Which city feels like a maze to you?"),
      ],
      starters: [t("Me oriento…", "I find my way…"), t("Quiero conocer…", "I want to visit…"), t("Una vez, en otra ciudad…", "Once, in another city…")],
    },
    {
      icon: "⏰", title: t("Los madrugones", "Early starts"),
      questions: [
        t("¿A qué hora te levantas los días de trabajo?", "What time do you get up on work days?"),
        t("¿Cuántas veces suena tu despertador?", "How many times does your alarm go off?"),
        t("¿Qué es lo primero que haces al levantarte?", "What's the first thing you do when you get up?"),
        t("¿Madrugarías para ver un amanecer?", "Would you get up early to see a sunrise?"),
        t("¿Qué música o radio pones mientras te vistes temprano?", "What music or radio do you put on while you get dressed early?"),
      ],
      starters: [t("Me levanto a las…", "I get up at…"), t("Lo primero que hago es…", "The first thing I do is…"), t("Mientras me visto pongo…", "While I get dressed I put on…")],
    },
  ],
};
