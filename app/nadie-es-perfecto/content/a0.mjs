// Nadie es perfecto · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Nadie es perfecto es solo el punto de partida: tus pequeños defectos, tu barrio, las frutas, tu cuerpo, las mañanas y las cosas que pierdes. Elige una carta y habla de tu vida.", "Nobody is perfect is only the starting point: your small flaws, your neighbourhood, fruit, your body, mornings and the things you lose. Pick a card and talk about your life."),
  categorias: [
    {
      icon: "🙈", title: t("Un defecto pequeño", "A small flaw"),
      questions: [
        t("¿Qué cosa haces mal y te da risa?", "What do you do badly that makes you laugh?"),
        t("¿Qué palabra de español te sale siempre torcida?", "Which Spanish word always comes out wrong for you?"),
        t("¿Qué plato se te quema siempre en la sartén?", "Which dish always burns in your frying pan?"),
        t("¿Qué canción de tu juventud cantas con letra inventada?", "Which song from your youth do you sing with made-up words?"),
        t("¿Qué defecto pequeño tiene tu mejor amigo?", "What small flaw does your best friend have?"),
      ],
      starters: [t("No sé…", "I don't know how to…"), t("Siempre llego tarde a…", "I'm always late for…"), t("Mi defecto es…", "My flaw is…")],
    },
    {
      icon: "🏘️", title: t("Tu barrio", "Your neighbourhood"),
      questions: [
        t("¿Qué café de tu barrio tiene el mejor ambiente?", "Which café in your neighbourhood has the best atmosphere?"),
        t("¿Qué olor sale de las cocinas de tu calle?", "What smell comes out of the kitchens in your street?"),
        t("¿Qué cosa nueva abrieron en tu barrio este año?", "What new place opened in your neighbourhood this year?"),
        t("¿Qué árbol grande hay en tu calle?", "Which big tree is there in your street?"),
        t("¿Qué esquina de tu barrio te trae recuerdos?", "Which corner of your neighbourhood brings back memories?"),
      ],
      starters: [t("En mi calle hay…", "In my street there is…"), t("Cerca de mi casa…", "Near my home…"), t("Mi barrio es…", "My neighbourhood is…")],
    },
    {
      icon: "🍎", title: t("Frutas y verduras", "Fruit and vegetables"),
      questions: [
        t("¿Qué fruta pones en tu desayuno?", "Which fruit do you have at breakfast?"),
        t("¿Qué verdura odias desde niño?", "Which vegetable have you hated since you were a child?"),
        t("¿Qué fruta extraña quieres probar un día?", "Which strange fruit do you want to try one day?"),
        t("¿Qué verdura cocinas mejor?", "Which vegetable do you cook best?"),
        t("¿Qué fruta te recuerda al verano?", "Which fruit reminds you of summer?"),
      ],
      starters: [t("Me encanta…", "I love…"), t("No como…", "I don't eat…"), t("En mi nevera hay…", "In my fridge there is…")],
    },
    {
      icon: "🖐️", title: t("Tu cuerpo", "Your body"),
      questions: [
        t("¿Qué parte de tu cuerpo necesita más descanso?", "Which part of your body needs more rest?"),
        t("¿Qué deporte suave hace bien a tu espalda?", "Which gentle sport is good for your back?"),
        t("¿Qué te duele cuando cambia el tiempo?", "What hurts when the weather changes?"),
        t("¿Cuántas veces subes escaleras en un día?", "How many times do you climb stairs in a day?"),
        t("¿Qué crema o perfume usas cada día?", "Which cream or perfume do you use every day?"),
      ],
      starters: [t("Mi espalda…", "My back…"), t("Me duele…", "My … hurts."), t("Para estar bien…", "To feel good…")],
    },
    {
      icon: "🌅", title: t("Las mañanas", "Mornings"),
      questions: [
        t("¿Qué ropa te pones los lunes por la mañana?", "What clothes do you put on on Monday mornings?"),
        t("¿Qué noticia lees al despertarte?", "Which news do you read when you wake up?"),
        t("¿Qué cosa haces rápido antes de salir?", "What do you do quickly before going out?"),
        t("¿Qué untas en el pan del desayuno?", "What do you spread on your bread at breakfast?"),
        t("¿Qué mañana de la semana es tranquila para ti?", "Which morning of the week is calm for you?"),
      ],
      starters: [t("Me despierto a las…", "I wake up at…"), t("Por la mañana…", "In the morning…"), t("Antes de salir…", "Before going out…")],
    },
    {
      icon: "🔑", title: t("Las cosas que pierdes", "The things you lose"),
      questions: [
        t("¿Qué compras dos veces porque lo pierdes?", "What do you buy twice because you lose it?"),
        t("¿Dónde aparecen tus llaves perdidas?", "Where do your lost keys turn up?"),
        t("¿Qué cosa perdida buscas todavía?", "Which lost thing are you still looking for?"),
        t("¿Quién encuentra tus cosas en casa?", "Who finds your things at home?"),
        t("¿Qué haces cuando pierdes el paraguas?", "What do you do when you lose your umbrella?"),
      ],
      starters: [t("Siempre pierdo…", "I always lose…"), t("Lo busco en…", "I look for it in…"), t("Por suerte…", "Luckily…")],
    },
  ],
};
