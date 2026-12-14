// Reseñas de una estrella · A2: real stories of terrible (and wonderful)
// service, told in the past. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Todos tenemos una experiencia de una estrella: un hotel horrible, un paquete que nunca llegó, un camarero imposible. Y también alguna de cinco estrellas. Hoy las cuentas como si escribieras la reseña.", "We all have a one-star experience: a horrible hotel, a parcel that never arrived, an impossible waiter. And a five-star one too. Today you tell them as if you were writing the review."),
  categorias: [
    {
      icon: "🛏️", title: t("El peor alojamiento", "The worst place to stay"),
      questions: [
        t("¿Cuál fue el peor hotel, hostal o apartamento donde dormiste?", "What was the worst hotel, hostel or flat you ever slept in?"),
        t("¿Qué encontraste en la habitación que no esperabas?", "What did you find in the room that you didn't expect?"),
        t("¿Qué le dijiste a la recepción y cómo reaccionaron?", "What did you say to reception, and how did they react?"),
        t("¿Qué parte del anuncio era completamente falsa?", "What part of the advert was completely false?"),
        t("¿Qué nota le pusiste o le pondrías hoy a ese sitio?", "What rating did you give that place, or would you give it today?"),
      ],
      starters: [t("El peor fue…", "The worst was…"), t("Al entrar en la habitación, vi…", "When I walked into the room, I saw…"), t("Le pondría… porque…", "I would give it… because…")],
    },
    {
      icon: "🍽️", title: t("La comida que no olvidas", "The food you can't forget"),
      questions: [
        t("¿En qué restaurante comiste tan mal que no volviste nunca?", "In which restaurant did you eat so badly that you never went back?"),
        t("¿Qué camarero o camarera te trató especialmente mal o especialmente bien?", "Which waiter or waitress treated you especially badly or especially well?"),
        t("¿Qué plato pediste por la foto del menú y llegó muy diferente?", "What dish did you order because of the photo on the menu that arrived very different?"),
        t("¿Qué te cobraron en la cuenta que no habías pedido?", "What did they charge you on the bill that you hadn't ordered?"),
        t("¿En qué restaurante pequeño comiste mejor que en uno caro?", "In which small restaurant did you eat better than in an expensive one?"),
      ],
      starters: [t("La comida estaba tan mal que…", "The food was so bad that…"), t("El camarero nos…", "The waiter…"), t("En la foto parecía…, pero…", "In the photo it looked…, but…")],
    },
    {
      icon: "📦", title: t("Compras que salieron mal", "Purchases that went wrong"),
      questions: [
        t("¿Qué compraste por internet que llegó roto, equivocado o diminuto?", "What did you buy online that arrived broken, wrong or tiny?"),
        t("¿Qué paquete esperaste semanas y qué pasó al final?", "Which parcel did you wait weeks for, and what happened in the end?"),
        t("¿Qué producto compraste por un anuncio y te decepcionó?", "What product did you buy because of an advert that disappointed you?"),
        t("¿Cómo conseguiste que te devolvieran el dinero de algo?", "How did you manage to get your money back for something?"),
        t("¿Qué compra de segunda mano fue un gran acierto?", "Which second-hand purchase was a great success?"),
      ],
      starters: [t("Compré… y me llegó…", "I bought… and what arrived was…"), t("Al final…", "In the end…"), t("Fue un acierto porque…", "It was a success because…")],
    },
    {
      icon: "🧳", title: t("Viajes con empresas de una estrella", "Trips with one-star companies"),
      questions: [
        t("¿Qué aerolínea, autobús o tren te dejó una mala experiencia?", "Which airline, bus or train left you with a bad experience?"),
        t("¿Cuántas horas de retraso tuviste en el peor viaje de tu vida?", "How many hours' delay did you have on the worst trip of your life?"),
        t("¿Qué te dieron, o no te dieron, para compensar un problema?", "What were you given, or not given, to make up for a problem?"),
        t("¿Qué empleado te ayudó de verdad en un viaje complicado?", "Which employee really helped you on a complicated trip?"),
        t("¿Qué empresa de transporte de tu país recomendarías a un turista?", "Which transport company in your country would you recommend to a tourist?"),
      ],
      starters: [t("La peor fue…", "The worst was…"), t("Tuvimos… horas de retraso y…", "We had a… hour delay and…"), t("Una empleada nos ayudó cuando…", "An employee helped us when…")],
    },
    {
      icon: "📝", title: t("Tus reclamaciones", "Your complaints"),
      questions: [
        t("¿Cuál fue la última vez que te quejaste en una tienda o un restaurante?", "When was the last time you complained in a shop or a restaurant?"),
        t("¿Qué reclamación escribiste y qué respuesta recibiste?", "What complaint did you write, and what answer did you get?"),
        t("¿Qué problema no reclamaste por vergüenza o por pereza?", "What problem didn't you complain about out of embarrassment or laziness?"),
        t("¿Qué te dijo alguien de tu familia que sabe quejarse muy bien?", "What did someone in your family who is very good at complaining tell you?"),
        t("¿Qué queja tuya terminó con una sorpresa buena?", "Which complaint of yours ended with a nice surprise?"),
      ],
      starters: [t("La última vez me quejé porque…", "The last time I complained because…"), t("Me respondieron que…", "They answered that…"), t("No dije nada porque…", "I didn't say anything because…")],
    },
    {
      icon: "🌟", title: t("Cinco estrellas de verdad", "Real five stars"),
      questions: [
        t("¿Qué servicio te sorprendió tanto que se lo contaste a todo el mundo?", "What service surprised you so much that you told everyone about it?"),
        t("¿Qué persona de una tienda o un bar recuerda tu nombre y tus gustos?", "Who in a shop or a bar remembers your name and what you like?"),
        t("¿Qué detalle de un hotel o un restaurante te emocionó?", "What detail in a hotel or a restaurant moved you?"),
        t("¿Qué negocio de tu barrio cerró y merecía cinco estrellas?", "Which business in your neighbourhood closed that deserved five stars?"),
        t("¿Qué reseña bonita escribiste o te gustaría escribir?", "What lovely review did you write, or would you like to write?"),
      ],
      starters: [t("Me sorprendió muchísimo que…", "I was really surprised that…"), t("Siempre se acuerda de…", "They always remember…"), t("Escribiría que…", "I would write that…")],
    },
  ],
};
