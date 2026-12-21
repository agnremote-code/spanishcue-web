// Pequeños placeres · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Pequeños placeres es solo el punto de partida: tu cama, la sopa, la hora, el pelo y las flores. Gira la máquina, sale una bolita y hablas de tu vida.", "Small pleasures is only the starting point: your bed, soup, time, hair and flowers. Turn the machine, a gumball comes out and you talk about your life."),
  categorias: [
    {
      icon: "🍬", title: t("Pequeños placeres", "Small pleasures"),
      questions: [
        t("¿Qué bebida caliente te hace feliz en invierno?", "Which hot drink makes you happy in winter?"),
        t("¿Qué canción pones cuando estás contento?", "Which song do you put on when you are happy?"),
        t("¿Qué pequeño placer tienes los domingos por la mañana?", "Which small pleasure do you have on Sunday mornings?"),
        t("¿Qué olor de tu casa te relaja?", "Which smell in your home relaxes you?"),
        t("¿Qué chuche o golosina compras sin pensar?", "Which sweet or treat do you buy without thinking?"),
      ],
      starters: [t("Me hace feliz…", "… makes me happy."), t("Los domingos yo…", "On Sundays I…"), t("Me relaja…", "… relaxes me.")],
    },
    {
      icon: "🛏️", title: t("La cama", "The bed"),
      questions: [
        t("¿Qué dibujo o estampado tienen tus sábanas?", "What pattern or print do your sheets have?"),
        t("¿Cuántas almohadas usas para dormir bien?", "How many pillows do you use to sleep well?"),
        t("¿Qué haces en la cama antes de apagar la luz?", "What do you do in bed before you turn off the light?"),
        t("¿Qué cama de hotel o de vacaciones recuerdas?", "Which hotel or holiday bed do you remember?"),
        t("¿Con qué ropa duermes en verano?", "What do you wear to sleep in summer?"),
      ],
      starters: [t("Mi cama es…", "My bed is…"), t("Antes de dormir, yo…", "Before sleeping, I…"), t("Uso…", "I use…")],
    },
    {
      icon: "🍲", title: t("La sopa", "Soup"),
      questions: [
        t("¿Qué sopa prepara tu madre o tu padre?", "Which soup does your mother or father make?"),
        t("¿Comes sopa también en verano o solo en invierno?", "Do you also eat soup in summer or only in winter?"),
        t("¿Qué sopa de otro país te gustaría probar?", "Which soup from another country would you like to try?"),
        t("¿Qué verduras pones en una sopa casera?", "Which vegetables do you put in a home-made soup?"),
        t("¿Qué sopa tomas cuando estás enfermo?", "Which soup do you have when you are ill?"),
      ],
      starters: [t("Mi sopa favorita es…", "My favourite soup is…"), t("En invierno…", "In winter…"), t("Pongo…", "I put…")],
    },
    {
      icon: "⏰", title: t("La hora", "Time of day"),
      questions: [
        t("¿Qué día de la semana apagas el despertador?", "Which day of the week do you switch off your alarm?"),
        t("¿A qué hora tienes más hambre?", "At what time are you hungriest?"),
        t("¿A qué hora del domingo empiezas a pensar en el lunes?", "At what time on Sunday do you start thinking about Monday?"),
        t("¿Qué hora te parece tarde para llamar a un amigo?", "What time seems too late to call a friend?"),
        t("¿Qué hora de la tarde es la más tranquila para ti?", "Which time in the afternoon is the calmest for you?"),
      ],
      starters: [t("Me levanto a las…", "I get up at…"), t("Prefiero la mañana porque…", "I prefer the morning because…"), t("En mi país cenamos…", "In my country we have dinner…")],
    },
    {
      icon: "💇", title: t("El pelo", "Hair"),
      questions: [
        t("¿Cómo llevas el pelo hoy: corto, largo o recogido?", "How is your hair today: short, long or tied up?"),
        t("¿Cada cuánto tiempo vas a cortarte el pelo?", "How often do you go for a haircut?"),
        t("¿Qué peinado tenías en las fotos del colegio?", "Which hairstyle did you have in your school photos?"),
        t("¿Qué color de pelo te gustaría probar un día?", "Which hair colour would you like to try one day?"),
        t("¿Qué famoso tiene un peinado que te encanta?", "Which famous person has a hairstyle you love?"),
      ],
      starters: [t("Hoy llevo el pelo…", "Today my hair is…"), t("Voy cada…", "I go every…"), t("De pequeño tenía…", "As a child I had…")],
    },
    {
      icon: "🌷", title: t("Las flores", "Flowers"),
      questions: [
        t("¿Qué flor amarilla, roja o blanca te recuerda a alguien?", "Which yellow, red or white flower reminds you of someone?"),
        t("¿Qué flores crecen cerca de tu casa en primavera?", "Which flowers grow near your home in spring?"),
        t("¿Quién te regaló flores por última vez?", "Who gave you flowers the last time?"),
        t("¿Prefieres flores en un jarrón o en el jardín?", "Do you prefer flowers in a vase or in the garden?"),
        t("¿Qué flor es típica de tu país o tu ciudad?", "Which flower is typical of your country or city?"),
      ],
      starters: [t("Me gusta la flor…", "I like the flower…"), t("Cerca de mi casa hay…", "Near my home there are…"), t("En mi país…", "In my country…")],
    },
  ],
};
