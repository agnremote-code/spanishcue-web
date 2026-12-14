// Nadie es perfecto · A2: general life topics, open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para contar cosas de tu vida: tus manías, las primeras impresiones, los domingos, las recetas de familia, el ruido y el arte de esperar.", "Six topics to tell things about your life: your quirks, first impressions, Sundays, family recipes, noise and the art of waiting."),
  categorias: [
    {
      icon: "🌀", title: t("Tus manías", "Your quirks"),
      questions: [
        t("¿Qué manía tuya les parece rara a los demás?", "Which quirk of yours seems strange to other people?"),
        t("¿Qué manía de otra persona te pone nervioso?", "Which quirk of someone else makes you nervous?"),
        t("¿Qué manía heredaste de tus padres sin querer?", "Which quirk did you inherit from your parents without meaning to?"),
        t("¿Qué ritual pequeño tienes antes de una entrevista o un viaje?", "Which small ritual do you have before an interview or a trip?"),
        t("¿Qué manía dejaste atrás con los años?", "Which quirk have you left behind over the years?"),
      ],
      starters: [t("Tengo la manía de…", "I have the habit of…"), t("Me pone nervioso que…", "It makes me nervous when…"), t("Antes siempre…", "I used to always…")],
    },
    {
      icon: "👀", title: t("Las primeras impresiones", "First impressions"),
      questions: [
        t("¿En qué detalle de una persona nueva te fijas tú?", "Which detail do you notice in a new person?"),
        t("¿Qué vecino o colega te parecía antipático y luego no?", "Which neighbour or colleague seemed unfriendly to you and then didn't?"),
        t("¿Qué impresión crees que das el primer día de trabajo?", "What impression do you think you give on the first day at work?"),
        t("¿Qué lugar te decepcionó cuando lo viste en persona?", "Which place disappointed you when you saw it in person?"),
        t("¿Qué ropa eliges para causar buena impresión?", "What clothes do you choose to make a good impression?"),
      ],
      starters: [t("Primero miro…", "First I look at…"), t("Al principio pensé que…", "At first I thought that…"), t("Para causar buena impresión…", "To make a good impression…")],
    },
    {
      icon: "☕", title: t("Los domingos", "Sundays"),
      questions: [
        t("¿Cómo era un domingo típico en tu casa de pequeño?", "What was a typical Sunday like in your home as a child?"),
        t("¿Qué costumbre del domingo no cambias por nada?", "Which Sunday habit wouldn't you change for anything?"),
        t("¿Cómo te sientes cuando se termina el fin de semana?", "How do you feel when the weekend ends?"),
        t("¿Quién se sienta contigo a la mesa los domingos?", "Who sits at the table with you on Sundays?"),
        t("¿Cómo sería tu domingo perfecto?", "What would your perfect Sunday be like?"),
      ],
      starters: [t("Los domingos suelo…", "On Sundays I usually…"), t("De pequeño, el domingo…", "As a child, on Sundays…"), t("Mi domingo ideal…", "My ideal Sunday…")],
    },
    {
      icon: "📒", title: t("Las recetas de familia", "Family recipes"),
      questions: [
        t("¿Qué plato de tu abuela todavía se cocina en tu familia?", "Which of your grandmother's dishes is still cooked in your family?"),
        t("¿Quién cocinaba mejor en tu familia?", "Who was the best cook in your family?"),
        t("¿Qué plato te sale igual que a tu madre o tu abuela?", "Which dish comes out just like your mother's or grandmother's?"),
        t("¿Qué ingrediente secreto le pones a tu plato favorito?", "Which secret ingredient do you put in your favourite dish?"),
        t("¿Qué receta familiar quieres guardar para el futuro?", "Which family recipe do you want to keep for the future?"),
      ],
      starters: [t("En mi familia se cocina…", "In my family we cook…"), t("El secreto es…", "The secret is…"), t("Quiero aprender…", "I want to learn…")],
    },
    {
      icon: "🔊", title: t("El ruido", "Noise"),
      questions: [
        t("¿Qué sonido nocturno de tu casa no te deja dormir?", "Which night-time sound in your home keeps you awake?"),
        t("¿Qué sonido te relaja después del trabajo?", "Which sound relaxes you after work?"),
        t("¿Qué rincón tranquilo de tu ciudad conoces?", "Which quiet corner of your city do you know?"),
        t("¿Cómo resuelves un problema de ruido con los vecinos?", "How do you solve a noise problem with the neighbours?"),
        t("¿Qué sonido de cuando eras pequeño echas de menos?", "Which sound from when you were little do you miss?"),
      ],
      starters: [t("No soporto…", "I can't stand…"), t("Me relaja escuchar…", "It relaxes me to hear…"), t("Antes se oía…", "You used to hear…")],
    },
    {
      icon: "⏳", title: t("Esperar", "Waiting"),
      questions: [
        t("¿Cómo pasas el tiempo en el médico antes de entrar?", "How do you pass the time at the doctor's before going in?"),
        t("¿Qué noticia esperaste con muchos nervios?", "Which news did you wait for very nervously?"),
        t("¿Cuántos minutos aguantas en una cola antes de irte?", "How many minutes can you stand in a queue before leaving?"),
        t("¿Qué cosa vale la pena esperar, según tú?", "What, in your view, is worth waiting for?"),
        t("¿Qué persona mayor te enseñó a esperar con calma?", "Which older person taught you to wait calmly?"),
      ],
      starters: [t("Mientras espero…", "While I wait…"), t("Vale la pena esperar…", "It's worth waiting for…"), t("Me pongo nervioso cuando…", "I get nervous when…")],
    },
  ],
};
