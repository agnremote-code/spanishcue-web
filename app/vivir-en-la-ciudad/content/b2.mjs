// Vivir en la ciudad · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Desigualdad, educación, noticias, consumo, pareja y humor: preguntas para defender una postura y contrastar puntos de vista.", "Inequality, education, news, consumption, relationships and humour: questions to defend a position and compare points of view."),
  categorias: [
    {
      icon: "⚖️", title: t("Desigualdad", "Inequality"),
      questions: [
        t("¿Qué diferencia entre ricos y pobres te parece más injusta?", "What difference between rich and poor seems most unfair to you?"),
        t("¿Cuánto pesa el barrio de origen en las oportunidades de alguien?", "How much does the neighbourhood you come from weigh on someone's opportunities?"),
        t("¿Qué medida concreta reduciría la desigualdad en tu país?", "What concrete measure would reduce inequality in your country?"),
        t("¿Cómo se nota la desigualdad en lo cotidiano?", "How can you see inequality in everyday life?"),
        t("¿Qué papel deberían asumir los grandes patrimonios?", "What role should the great fortunes take on?"),
      ],
      starters: [t("Lo más injusto es…", "The most unfair thing is…"), t("Depende mucho de…", "It depends a lot on…"), t("Una medida útil sería…", "A useful measure would be…")],
    },
    {
      icon: "🎓", title: t("Educación", "Education"),
      questions: [
        t("¿Qué debería enseñar la escuela que hoy no enseña?", "What should school teach that it doesn't teach today?"),
        t("¿Qué te enseñó la vida que ninguna clase te dio?", "What did life teach you that no class gave you?"),
        t("¿Sirven los exámenes para medir lo que sabemos?", "Are exams useful for measuring what we know?"),
        t("¿Cómo sería tu escuela ideal?", "What would your ideal school be like?"),
        t("¿Qué valor tiene un título universitario hoy?", "What is a university degree worth today?"),
      ],
      starters: [t("La escuela debería…", "School should…"), t("La vida me enseñó…", "Life taught me…"), t("Mi escuela ideal…", "My ideal school…")],
    },
    {
      icon: "📰", title: t("Noticias", "News"),
      questions: [
        t("¿Qué medio de comunicación te merece más confianza?", "Which news outlet do you trust most?"),
        t("¿Qué titular te dejó pensando durante días?", "Which headline left you thinking for days?"),
        t("¿Por qué las malas noticias venden más?", "Why does bad news sell more?"),
        t("¿Cómo distingues una noticia falsa de una verdadera?", "How do you tell fake news from real news?"),
        t("¿Qué tema importante casi no aparece en los medios?", "What important topic hardly appears in the media?"),
      ],
      starters: [t("Me informo con…", "I get my news from…"), t("Confío en… porque…", "I trust… because…"), t("Casi nadie habla de…", "Hardly anyone talks about…")],
    },
    {
      icon: "🛍️", title: t("Consumo", "Consumption"),
      questions: [
        t("¿Qué compras por impulso y luego no usas?", "What do you buy on impulse and then never use?"),
        t("¿Qué marca te hace pagar más solo por el nombre?", "Which brand makes you pay more just for the name?"),
        t("¿Qué opinas de alquilar ropa en lugar de comprarla?", "What do you think about renting clothes instead of buying them?"),
        t("¿Qué objeto te ha durado más de diez años?", "What object has lasted you more than ten years?"),
        t("¿Qué cambiarías de tu forma de consumir?", "What would you change about the way you consume?"),
      ],
      starters: [t("Compro por impulso…", "I buy on impulse…"), t("Pago más por…", "I pay more for…"), t("Cambiaría…", "I would change…")],
    },
    {
      icon: "💞", title: t("Pareja hoy", "Relationships today"),
      questions: [
        t("¿Qué ha cambiado en la forma de conocer pareja?", "What has changed in the way people meet a partner?"),
        t("¿Qué hace que una relación dure en estos tiempos?", "What makes a relationship last these days?"),
        t("¿Qué opinas de vivir juntos antes de casarse?", "What do you think about living together before getting married?"),
        t("¿Qué cosas no negociarías nunca en una pareja?", "What would you never negotiate in a relationship?"),
        t("¿Por qué hay personas que prefieren no tener pareja?", "Why do some people prefer not to have a partner?"),
      ],
      starters: [t("Antes la gente…", "In the past people…"), t("Una relación dura si…", "A relationship lasts if…"), t("Nunca negociaría…", "I would never negotiate…")],
    },
    {
      icon: "😂", title: t("Humor", "Humour"),
      questions: [
        t("¿De qué te ríes que a otros no les hace gracia?", "What do you laugh at that others don't find funny?"),
        t("¿Sobre qué asuntos prefieres no bromear nunca?", "What subjects do you prefer never to joke about?"),
        t("¿Qué humorista o serie te hace reír siempre?", "Which comedian or series always makes you laugh?"),
        t("¿Cómo cambia el humor de un país a otro?", "How does humour change from one country to another?"),
        t("¿Qué broma rompió la tensión en una situación tensa que viviste?", "What joke broke the tension in a tense situation you lived through?"),
      ],
      starters: [t("Me río de…", "I laugh at…"), t("El límite está en…", "The limit is…"), t("El humor me ayudó cuando…", "Humour helped me when…")],
    },
  ],
};
