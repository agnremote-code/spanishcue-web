// Lo que guardamos · C2: general adult life topics, abstract and philosophical questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar a fondo: lo que conservamos de quienes fuimos, la verdad, la gratitud, la libertad de expresión, la herencia digital y el poder.", "Six topics for deep thinking: what we keep of who we were, truth, gratitude, freedom of speech, digital legacy and power."),
  categorias: [
    {
      icon: "🗝️", title: t("Lo que conservamos de quienes fuimos", "What we keep of who we were"),
      questions: [
        t("¿Qué queda en ti del niño que fuiste, y qué traicionaste por el camino?", "What remains in you of the child you were, and what did you betray along the way?"),
        t("¿Somos la misma persona que hace veinte años o solo compartimos un nombre?", "Are we the same person as twenty years ago or do we just share a name?"),
        t("¿Conservar una convicción de juventud es coherencia o falta de crecimiento?", "Is keeping a youthful conviction consistency or a lack of growth?"),
        t("¿Hasta qué punto reescribimos nuestro pasado para soportar el presente?", "To what extent do we rewrite our past to bear the present?"),
        t("¿Qué rasgo de quien fuiste te gustaría recuperar?", "What trait of who you were would you like to get back?"),
      ],
      starters: [t("Del niño que fui queda…", "Of the child I was there remains…"), t("No somos los mismos porque…", "We're not the same because…"), t("Me gustaría recuperar…", "I'd like to recover…")],
    },
    {
      icon: "🔎", title: t("La verdad", "Truth"),
      questions: [
        t("¿Existe una verdad o solo versiones más o menos convincentes?", "Is there one truth or only more or less convincing versions?"),
        t("¿Puede una omisión ser más deshonesta que una mentira?", "Can an omission be more dishonest than a lie?"),
        t("¿Qué perdemos como sociedad cuando ya no compartimos los mismos hechos?", "What do we lose as a society when we no longer share the same facts?"),
        t("¿Preferirías una verdad que te destruye o una mentira que te sostiene?", "Would you prefer a truth that destroys you or a lie that holds you up?"),
        t("¿Quién tiene hoy autoridad para decir qué es verdad?", "Who has the authority today to say what is true?"),
      ],
      starters: [t("Creo que la verdad…", "I believe truth…"), t("Una omisión es peor cuando…", "An omission is worse when…"), t("Perdemos…", "We lose…")],
    },
    {
      icon: "🙏", title: t("La gratitud", "Gratitude"),
      questions: [
        t("¿A quién le debes algo que nunca le has agradecido de verdad?", "Who do you owe something to that you've never truly thanked?"),
        t("¿La gratitud obliga, o un regalo deja de serlo si exige algo a cambio?", "Does gratitude oblige, or does a gift stop being one if it demands something in return?"),
        t("¿Agradecer lo que tenemos nos hace felices o nos vuelve conformistas?", "Does being grateful for what we have make us happy or complacent?"),
        t("¿Se puede estar agradecido a alguien que también te hizo daño?", "Can you be grateful to someone who also hurt you?"),
        t("¿Por qué nos cuesta más agradecer a los más cercanos?", "Why do we find it harder to thank those closest to us?"),
      ],
      starters: [t("Le debo a…", "I owe…"), t("Un regalo deja de serlo si…", "A gift stops being one if…"), t("Nos cuesta porque…", "It's hard for us because…")],
    },
    {
      icon: "🗣️", title: t("La libertad de expresión", "Freedom of speech"),
      questions: [
        t("¿Pueden las palabras herir tanto como los actos y merecer castigo?", "Can words hurt as much as actions and deserve punishment?"),
        t("¿Debe una plataforma privada decidir quién puede hablar?", "Should a private platform decide who can speak?"),
        t("¿El humor tiene límites, o solo tiene públicos?", "Does humour have limits, or only audiences?"),
        t("¿Te has callado alguna opinión por miedo a las consecuencias?", "Have you ever kept an opinion to yourself for fear of the consequences?"),
        t("¿Defenderías el derecho a hablar de alguien que desprecias?", "Would you defend the right to speak of someone you despise?"),
      ],
      starters: [t("Las palabras hieren cuando…", "Words hurt when…"), t("Una plataforma debería…", "A platform should…"), t("Lo defendería porque…", "I would defend it because…")],
    },
    {
      icon: "💾", title: t("La herencia digital", "Digital legacy"),
      questions: [
        t("¿Qué debería pasar con tus redes y tus mensajes cuando mueras?", "What should happen to your accounts and messages when you die?"),
        t("¿Hablarías con una inteligencia artificial que imita a alguien que murió?", "Would you talk to an AI that imitates someone who has died?"),
        t("¿Tenemos derecho a que internet nos olvide?", "Do we have the right to be forgotten by the internet?"),
        t("¿Guardar miles de fotos nos ayuda a recordar o nos impide hacerlo?", "Does keeping thousands of photos help us remember or stop us from doing so?"),
        t("¿Qué parte de tu vida digital no querrías que leyera nadie nunca?", "What part of your digital life would you never want anyone to read?"),
      ],
      starters: [t("Me gustaría que…", "I would like…"), t("No hablaría porque…", "I wouldn't talk because…"), t("Tenemos derecho a…", "We have the right to…")],
    },
    {
      icon: "👑", title: t("El poder", "Power"),
      questions: [
        t("¿El poder corrompe o solo revela quién era ya cada uno?", "Does power corrupt or just reveal who each person already was?"),
        t("¿Qué poder tienes tú sobre otras personas y cómo lo usas?", "What power do you have over other people and how do you use it?"),
        t("¿Se puede llegar arriba sin traicionar ningún principio?", "Can you reach the top without betraying a single principle?"),
        t("¿Por qué obedecemos a quien manda aunque no estemos de acuerdo?", "Why do we obey those in charge even when we disagree?"),
        t("¿Aceptarías un gran poder sabiendo que te cambiaría?", "Would you accept great power knowing it would change you?"),
      ],
      starters: [t("Creo que el poder…", "I think power…"), t("Tengo poder sobre…", "I have power over…"), t("Obedecemos porque…", "We obey because…")],
    },
  ],
};
