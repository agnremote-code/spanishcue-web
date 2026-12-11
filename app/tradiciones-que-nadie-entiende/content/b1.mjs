// Tradiciones que nadie entiende · B1: why do we keep doing them? Office
// rituals, expensive weddings, compulsory presents, global festivals. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Hacemos muchas cosas porque siempre se hicieron: el amigo invisible de la oficina, las bodas carísimas, los regalos obligatorios. Hoy te preguntas cuáles tienen sentido, cuáles no y qué harías tú.", "We do lots of things because they've always been done: the office Secret Santa, hugely expensive weddings, obligatory presents. Today you ask yourself which make sense, which don't and what you would do."),
  categorias: [
    {
      icon: "🎁", title: t("El amigo invisible y otros regalos obligatorios", "Secret Santa and other obligatory presents"),
      questions: [
        t("¿Qué regalo de amigo invisible fue el más absurdo que viste?", "What was the most absurd Secret Santa present you ever saw?"),
        t("¿Qué opinas de las fechas en que estás obligado u obligada a regalar algo?", "What do you think of dates when you're obliged to give something?"),
        t("¿Qué cara pones al abrir un regalo horrible delante de quien te lo dio?", "What face do you make when you open a horrible present in front of the person who gave it?"),
        t("¿Qué regalo hecho a mano te emocionó más que uno caro?", "Which handmade present moved you more than an expensive one?"),
        t("¿Qué tradición de regalos eliminarías si pudieras?", "Which gift-giving tradition would you get rid of if you could?"),
      ],
      starters: [t("Lo más absurdo fue…", "The most absurd was…"), t("Me parece que…", "I think that…"), t("Yo eliminaría… porque…", "I would get rid of… because…")],
    },
    {
      icon: "💒", title: t("Bodas y celebraciones carísimas", "Hugely expensive weddings and celebrations"),
      questions: [
        t("¿Cuánto crees que es razonable gastar en una boda?", "How much do you think is reasonable to spend on a wedding?"),
        t("¿Qué ritual de las bodas de tu país quitarías por anticuado?", "Which wedding ritual in your country would you remove as old-fashioned?"),
        t("¿Qué opinas de las despedidas de soltero o soltera en otras ciudades?", "What do you think of stag and hen parties in other cities?"),
        t("¿Cómo te gustaría celebrar un compromiso importante de tu vida?", "How would you like to celebrate an important commitment in your life?"),
        t("¿Qué harías si te invitaran a una boda que no puedes pagar?", "What would you do if you were invited to a wedding you can't afford?"),
      ],
      starters: [t("Me parece razonable…", "It seems reasonable to me…"), t("Me sobra…", "What I could do without is…"), t("Si no pudiera pagarla,…", "If I couldn't afford it,…")],
    },
    {
      icon: "🏢", title: t("Rituales de la oficina y de clase", "Office and classroom rituals"),
      questions: [
        t("¿Qué ritual de tu trabajo o de tu clase sorprendería a un extranjero?", "Which ritual at your work or in your class would surprise a foreigner?"),
        t("¿Qué opinas de las cenas de empresa a las que casi todos van sin ganas?", "What do you think of company dinners that almost everyone goes to reluctantly?"),
        t("¿Qué costumbre de tu lugar de trabajo cambiarías mañana mismo?", "Which custom at your workplace would you change tomorrow?"),
        t("¿Qué tradición del grupo de WhatsApp del trabajo te molesta?", "Which tradition in the work WhatsApp group bothers you?"),
        t("¿Cómo se celebran los cumpleaños donde trabajas o estudias?", "How are birthdays celebrated where you work or study?"),
      ],
      starters: [t("A un extranjero le sorprendería que…", "A foreigner would be surprised that…"), t("Cambiaría… porque…", "I would change… because…"), t("Me molesta que…", "It bothers me that…")],
    },
    {
      icon: "🎃", title: t("Fiestas que llegaron de fuera", "Festivals that came from abroad"),
      questions: [
        t("¿Qué piensas de que Halloween se celebre ahora en casi todo el mundo?", "What do you think of Halloween now being celebrated almost all over the world?"),
        t("¿Qué fiesta importada se celebra en tu país y antes no existía?", "Which imported festival is celebrated in your country that didn't exist before?"),
        t("¿Qué opinas del Black Friday y de las compras en noviembre?", "What do you think of Black Friday and shopping in November?"),
        t("¿Qué fiesta de tu país te gustaría exportar al resto del mundo?", "Which festival from your country would you like to export to the rest of the world?"),
        t("¿Crees que las fiestas importadas hacen desaparecer las tradiciones locales?", "Do you think imported festivals make local traditions disappear?"),
      ],
      starters: [t("Me parece bien siempre que…", "It seems fine to me as long as…"), t("Antes no se celebraba, pero…", "It wasn't celebrated before, but…"), t("Me gustaría exportar…", "I would like to export…")],
    },
    {
      icon: "📲", title: t("Tradiciones digitales", "Digital traditions"),
      questions: [
        t("¿Qué opinas de felicitar un cumpleaños con un simple mensaje?", "What do you think of wishing someone happy birthday with a simple message?"),
        t("¿Qué tradición nueva nació con las redes sociales?", "What new tradition was born with social media?"),
        t("¿Qué haces en las fiestas: mirar el móvil o vivir el momento?", "What do you do at parties: look at your phone or live the moment?"),
        t("¿Qué cadena de mensajes o tradición de internet te parece ridícula?", "Which chain message or internet tradition seems ridiculous to you?"),
        t("¿Cómo celebraste una fiesta a distancia por videollamada?", "How did you celebrate a holiday at a distance by video call?"),
      ],
      starters: [t("Me parece frío cuando…", "It seems cold to me when…"), t("Gracias a las redes ahora…", "Thanks to social media now…"), t("Fue raro, pero…", "It was strange, but…")],
    },
    {
      icon: "🧩", title: t("Por qué seguimos haciéndolo", "Why we keep doing it"),
      questions: [
        t("¿Qué tradición sigues solo para no decepcionar a tu familia?", "Which tradition do you follow only so as not to disappoint your family?"),
        t("¿Qué tradición defenderías aunque mucha gente la critique?", "Which tradition would you defend even though many people criticise it?"),
        t("¿Qué costumbre te parecía absurda y ahora entiendes mejor?", "Which custom seemed absurd to you that you understand better now?"),
        t("¿Qué pasaría si un año tu familia decidiera no celebrar nada?", "What would happen if one year your family decided not to celebrate anything?"),
        t("¿Qué tradición inventarías para tu grupo de amigos?", "What tradition would you invent for your group of friends?"),
      ],
      starters: [t("La sigo por…", "I follow it because…"), t("La defendería porque…", "I would defend it because…"), t("Inventaría una tradición en la que…", "I would invent a tradition in which…")],
    },
  ],
};
