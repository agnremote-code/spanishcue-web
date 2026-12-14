// Lo que nadie te enseña · A0: general life topics with short open questions. Bilingual.
const t = (es, en) => ({ es, en });
export default {
  intro: t("Lo que nadie te enseña es solo el punto de partida: aprender solo, tu nombre, las bebidas, los números, los días y tu mochila. Tira el dado y habla de tu vida.", "What nobody teaches you is only the starting point: learning on your own, your name, drinks, numbers, days and your bag. Roll the dice and talk about your life."),
  categorias: [
    {
      icon: "🧩", title: t("Aprender solo", "Learning on your own"),
      questions: [
        t("¿Qué cosa sabes hacer y nadie te la enseñó?", "What can you do that nobody taught you?"),
        t("¿Qué truco de cocina descubres tú solo?", "Which cooking trick do you discover on your own?"),
        t("¿Qué canal de videos te enseña cosas útiles?", "Which video channel teaches you useful things?"),
        t("¿Qué cosa aprendes de un niño?", "What do you learn from a child?"),
        t("¿Quién te enseña a usar el teléfono nuevo?", "Who teaches you to use a new phone?"),
      ],
      starters: [t("Aprendo solo a…", "I learn on my own to…"), t("Quiero aprender…", "I want to learn…"), t("Me enseña…", "… teaches me.")],
    },
    {
      icon: "🏷️", title: t("Tu nombre", "Your name"),
      questions: [
        t("¿Qué significa tu nombre?", "What does your name mean?"),
        t("¿Qué nombre bonito tiene tu abuela?", "What nice name does your grandmother have?"),
        t("¿Qué apodo tienes en tu familia?", "What nickname do you have in your family?"),
        t("¿Qué nombre pones a tu coche o a tu bici?", "What name do you give your car or bike?"),
        t("¿Qué nombre no puedes pronunciar bien?", "Which name can't you pronounce well?"),
      ],
      starters: [t("Mi nombre lo eligió…", "My name was chosen by…"), t("Mis amigos me llaman…", "My friends call me…"), t("Me gusta el nombre…", "I like the name…")],
    },
    {
      icon: "🥤", title: t("Las bebidas", "Drinks"),
      questions: [
        t("¿Qué bebes al despertarte?", "What do you drink when you wake up?"),
        t("¿Qué bebida asocias con una fiesta?", "Which drink do you associate with a party?"),
        t("¿Qué bebida no tomas nunca?", "Which drink do you never have?"),
        t("¿Qué bebida te recuerda a tu infancia?", "Which drink reminds you of your childhood?"),
        t("¿Qué bebida preparas para tus invitados?", "Which drink do you make for your guests?"),
      ],
      starters: [t("Con calor bebo…", "When it is hot I drink…"), t("En invierno prefiero…", "In winter I prefer…"), t("En mi país se bebe…", "In my country people drink…")],
    },
    {
      icon: "🔢", title: t("Los números de tu vida", "The numbers in your life"),
      questions: [
        t("¿Qué número te parece bonito?", "Which number seems pretty to you?"),
        t("¿Cuántos amigos invitas a tu cumpleaños?", "How many friends do you invite to your birthday?"),
        t("¿Cuántos cumpleaños recuerdas de memoria?", "How many birthdays do you know by heart?"),
        t("¿Cuántos minutos caminas hasta el trabajo?", "How many minutes do you walk to work?"),
        t("¿Cuántos libros hay en tu casa?", "How many books are there in your home?"),
      ],
      starters: [t("Mi número es el…", "My number is…"), t("Mi día empieza a las…", "My day starts at…"), t("Conmigo viven…", "… live with me.")],
    },
    {
      icon: "📅", title: t("Los días de la semana", "The days of the week"),
      questions: [
        t("¿Qué día de la semana lavas la ropa?", "Which day of the week do you do the laundry?"),
        t("¿Qué día de la semana llamas a tus padres?", "Which day of the week do you call your parents?"),
        t("¿Qué día de la semana sales a pasear?", "Which day of the week do you go for a walk?"),
        t("¿Qué día de la semana cocinas para otros?", "Which day of the week do you cook for others?"),
        t("¿Qué día de la semana ves una película?", "Which day of the week do you watch a film?"),
      ],
      starters: [t("Prefiero el…", "I prefer…"), t("Los lunes…", "On Mondays…"), t("Los viernes por la noche…", "On Friday nights…")],
    },
    {
      icon: "🎒", title: t("Tu mochila", "Your bag"),
      questions: [
        t("¿Qué cosa nunca sale de tu mochila?", "What never leaves your backpack?"),
        t("¿Qué cosa rara llevas en tu bolso?", "What strange thing do you carry in your bag?"),
        t("¿Qué libro llevas en el bolso ahora?", "Which book do you have in your bag now?"),
        t("¿Qué cosa de tu mochila te regaló alguien?", "Which thing in your backpack was a gift from someone?"),
        t("¿Qué llevas en el bolso para un día largo?", "What do you carry in your bag for a long day?"),
      ],
      starters: [t("Siempre llevo…", "I always carry…"), t("Muchas veces olvido…", "I often forget…"), t("En mis bolsillos hay…", "In my pockets there is…")],
    },
  ],
};
