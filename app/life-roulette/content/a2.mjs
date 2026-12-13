// La ruleta de tu vida · A2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("La ruleta decide: infancia, amistades, planes que salieron mal, recuerdos, cambios de opinión y tu cultura. Cuentas historias y comparas antes y ahora.", "The wheel decides: childhood, friendships, plans that went wrong, memories, changes of opinion and your culture. You tell stories and compare then and now."),
  categorias: [
    {
      icon: "🤨", title: t("No entiendo la fama", "I don't get the hype"),
      questions: [
        t("¿Qué serie que todos recomiendan no pudiste terminar?", "Which series that everyone recommends could you not finish?"),
        t("¿Qué tendencia de las redes te parece absurda?", "Which social media trend seems absurd to you?"),
        t("¿Qué sitio que todos visitan no te impresionó nada?", "Which place that everyone visits didn't impress you at all?"),
        t("¿Qué artista que todos adoran te deja indiferente?", "Which artist that everyone adores leaves you cold?"),
        t("¿Qué cosa poco conocida merece mucha más fama?", "What little-known thing deserves much more fame?"),
      ],
      starters: [t("Todo el mundo dice que…, pero…", "Everyone says that…, but…"), t("No entiendo por qué…", "I don't understand why…"), t("Merece más fama…", "… deserves more fame.")],
    },
    {
      icon: "🫠", title: t("Planes que salieron mal", "Plans that went wrong"),
      questions: [
        t("¿Qué plan reciente no salió como esperabas?", "What recent plan didn't turn out as you expected?"),
        t("¿Qué hiciste para resolver el problema?", "What did you do to solve the problem?"),
        t("¿Qué celebración terminó de una manera inesperada?", "Which celebration ended in an unexpected way?"),
        t("¿Qué viaje cambió de rumbo por culpa del clima o del transporte?", "Which trip changed course because of the weather or transport?"),
        t("¿Qué aprendiste de un plan que salió fatal?", "What did you learn from a plan that went terribly?"),
      ],
      starters: [t("La idea era…, pero…", "The idea was…, but…"), t("Al final…", "In the end…"), t("Desde entonces…", "Since then…")],
    },
    {
      icon: "🤝", title: t("Amistades reales", "Real friendships"),
      questions: [
        t("¿Qué plan simple es perfecto con un buen amigo?", "What simple plan is perfect with a good friend?"),
        t("¿Qué pequeño gesto demuestra amistad?", "What small gesture shows friendship?"),
        t("¿Qué amigo o amiga te aguanta en tus peores días?", "Which friend puts up with you on your worst days?"),
        t("¿Qué amigo de la infancia sigue en tu vida?", "Which childhood friend is still in your life?"),
        t("¿Qué hiciste por un amigo que te costó mucho?", "What did you do for a friend that cost you a lot?"),
      ],
      starters: [t("Un buen amigo…", "A good friend…"), t("Lo conocí cuando…", "I met them when…"), t("Para mí cuenta mucho…", "For me what counts a lot is…")],
    },
    {
      icon: "📼", title: t("Recuerdos que vuelven", "Memories that come back"),
      questions: [
        t("¿Qué música te devuelve a una etapa lejana?", "What music takes you back to a distant time?"),
        t("¿Qué carta, nota o mensaje viejo guardas todavía?", "What old letter, note or message do you still keep?"),
        t("¿Qué olor te devuelve a la casa de tus abuelos?", "What smell takes you back to your grandparents' house?"),
        t("¿Qué día de tu adolescencia recuerdas con detalle?", "Which day of your teens do you remember in detail?"),
        t("¿Qué foto vieja te da risa cuando la ves?", "Which old photo makes you laugh when you see it?"),
      ],
      starters: [t("Cada vez que escucho…, recuerdo…", "Every time I hear…, I remember…"), t("Todavía guardo… porque…", "I still keep… because…"), t("Me da risa porque…", "It makes me laugh because…")],
    },
    {
      icon: "🔄", title: t("Cambié de opinión", "I changed my mind"),
      questions: [
        t("¿Qué comida o música rechazabas de joven y ahora disfrutas?", "What food or music did you reject when you were young and enjoy now?"),
        t("¿Qué costumbre dejaste atrás y no extrañas?", "What habit did you leave behind and not miss?"),
        t("¿Qué consejo ignoraste y después entendiste?", "What advice did you ignore and understand later?"),
        t("¿Qué primera impresión tuya resultó totalmente equivocada?", "Which of your first impressions turned out to be totally wrong?"),
        t("¿Qué idea de tus padres compartes ahora?", "Which of your parents' ideas do you share now?"),
      ],
      starters: [t("Antes pensaba que…, ahora…", "I used to think that…, now…"), t("Hoy veo que…", "Today I see that…"), t("Al principio…, pero…", "At first…, but…")],
    },
    {
      icon: "🌍", title: t("Reglas de tu cultura", "Rules of your culture"),
      questions: [
        t("¿Qué horario de tu país desconcierta a los visitantes?", "Which daily schedule in your country puzzles visitors?"),
        t("¿Qué regla no escrita conoce todo el mundo?", "What unwritten rule does everyone know?"),
        t("¿Qué celebración local debería vivir un visitante?", "Which local celebration should a visitor experience?"),
        t("¿Qué gesto de tu cultura se malinterpreta fuera?", "Which gesture from your culture is misunderstood abroad?"),
        t("¿Qué tradición de tu cultura te parece anticuada?", "Which tradition of your culture seems old-fashioned to you?"),
      ],
      starters: [t("En mi país es normal…", "In my country it's normal…"), t("Aunque nadie lo dice…", "Although nobody says it…"), t("Me gustaría cambiar…", "I would like to change…")],
    },
  ],
};
