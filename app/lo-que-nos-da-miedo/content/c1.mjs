// Lo que nos da miedo · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para argumentar a fondo: el miedo y el poder, la vivienda, el patriotismo, la adolescencia, el lujo y el humor negro.", "Six topics to argue in depth: fear and power, housing, patriotism, adolescence, luxury and black humour."),
  categorias: [
    {
      icon: "📢", title: t("El miedo y el poder", "Fear and power"),
      questions: [
        t("¿De qué manera usan el miedo los gobiernos o los medios para orientar lo que pensamos?", "How do governments or the media use fear to steer what we think?"),
        t("¿Qué miedo colectivo de tu época te parece exagerado visto con distancia?", "Which collective fear of your time seems exaggerated when you look back?"),
        t("¿Cuándo está justificado alarmar a la población para protegerla?", "When is it justified to alarm the population in order to protect it?"),
        t("¿Dónde pondrías el límite entre la cautela sensata y el pánico que paraliza a un país?", "Where would you draw the line between sensible caution and panic that paralyses a country?"),
        t("¿Qué discurso político basado en el temor te parece especialmente eficaz o peligroso?", "Which political speech based on fear seems especially effective or dangerous to you?"),
      ],
      starters: [t("Lo hacen, sobre todo, cuando…", "They do it above all when…"), t("Visto con distancia, …", "Looking back, …"), t("El límite estaría en…", "The line would be at…")],
    },
    {
      icon: "🏢", title: t("La vivienda", "Housing"),
      questions: [
        t("¿Qué consecuencias tiene para una generación no poder acceder a una vivienda propia?", "What consequences does it have for a generation not to be able to own a home?"),
        t("¿Qué pesa más para ti en la vivienda: el derecho a un techo o la libertad del mercado?", "What matters more to you in housing: the right to a roof or the freedom of the market?"),
        t("¿Qué opinas de los pisos turísticos que transforman barrios enteros?", "What do you think of holiday flats that transform whole neighbourhoods?"),
        t("¿Qué sacrificarías para vivir en el barrio que de verdad te gusta?", "What would you sacrifice to live in the neighbourhood you really like?"),
        t("¿Cómo influye el lugar donde vives en las amistades y los hábitos que tienes?", "How does where you live influence your friendships and habits?"),
      ],
      starters: [t("Una de las consecuencias es…", "One of the consequences is…"), t("Para mí pesa más…", "For me what matters more is…"), t("Estaría dispuesto a…", "I would be willing to…")],
    },
    {
      icon: "🚩", title: t("El patriotismo", "Patriotism"),
      questions: [
        t("¿Qué distingue el amor a tu tierra del nacionalismo excluyente?", "What distinguishes love for your homeland from exclusionary nationalism?"),
        t("¿Qué símbolo de tu país te emociona y cuál te resulta incómodo?", "Which symbol of your country moves you and which makes you uncomfortable?"),
        t("¿Por qué los éxitos deportivos despiertan un orgullo nacional tan intenso?", "Why do sporting victories awaken such intense national pride?"),
        t("¿Hasta qué punto se puede criticar al propio país sin que te llamen traidor?", "To what extent can you criticise your own country without being called a traitor?"),
        t("¿Qué parte de tu identidad no tiene nada que ver con tu nacionalidad?", "Which part of your identity has nothing to do with your nationality?"),
      ],
      starters: [t("La diferencia está en…", "The difference lies in…"), t("Me emociona…, pero…", "… moves me, but…"), t("Se puede criticar siempre que…", "You can criticise as long as…")],
    },
    {
      icon: "🎒", title: t("La adolescencia", "Adolescence"),
      questions: [
        t("¿Qué recuerdo de tu adolescencia explica algo de la persona que eres hoy?", "Which memory from your teenage years explains something about who you are today?"),
        t("¿Qué presiones viven los adolescentes de ahora que tú no viviste?", "What pressures do today's teenagers face that you didn't?"),
        t("¿Qué deberían entender los adultos sobre la rebeldía adolescente?", "What should adults understand about teenage rebellion?"),
        t("¿Qué adulto fue clave para ti cuando tenías quince años?", "Which adult was key for you when you were fifteen?"),
        t("¿Cómo cambia la adolescencia cuando todo queda registrado en las redes?", "How does adolescence change when everything is recorded on social media?"),
      ],
      starters: [t("A los quince años…", "At fifteen…"), t("Hoy los adolescentes tienen que…", "Today teenagers have to…"), t("Los adultos deberían entender que…", "Adults should understand that…")],
    },
    {
      icon: "💎", title: t("El lujo", "Luxury"),
      questions: [
        t("¿Qué compra de lujo te parece justificable y cuál pura ostentación?", "Which luxury purchase seems justifiable to you and which pure show-off?"),
        t("¿Por qué un bolso o un reloj caro puede significar tanto para alguien?", "Why can an expensive bag or watch mean so much to someone?"),
        t("¿Qué lujo cotidiano, que no cuesta dinero, valoras más que cualquier marca?", "Which everyday luxury that costs no money do you value more than any brand?"),
        t("¿Qué dice de una sociedad la fascinación por las vidas de los ricos en las redes?", "What does the fascination with rich people's lives on social media say about a society?"),
        t("¿Cómo ha cambiado la idea de lujo desde la generación de tus abuelos?", "How has the idea of luxury changed since your grandparents' generation?"),
      ],
      starters: [t("Me parece justificable cuando…", "It seems justifiable to me when…"), t("Para mí, el verdadero lujo es…", "For me, real luxury is…"), t("Dice que…", "It says that…")],
    },
    {
      icon: "🃏", title: t("El humor negro", "Black humour"),
      questions: [
        t("¿Qué te hace reír aunque sepas que no debería hacerte gracia?", "What makes you laugh even though you know it shouldn't be funny?"),
        t("¿Con qué temas no bromearías nunca, ni siquiera entre amigos?", "Which topics would you never joke about, not even among friends?"),
        t("¿Por qué crees que el humor negro ayuda a sobrellevar las tragedias?", "Why do you think black humour helps people cope with tragedy?"),
        t("¿Qué chiste te pareció ofensivo en un contexto y gracioso en otro?", "Which joke seemed offensive to you in one context and funny in another?"),
        t("¿Qué papel tiene el humor en los trabajos más duros, como hospitales o emergencias?", "What role does humour play in the hardest jobs, such as hospitals or emergency services?"),
      ],
      starters: [t("Me da risa, aunque…", "It makes me laugh, even though…"), t("Nunca bromearía con…", "I would never joke about…"), t("Creo que ayuda porque…", "I think it helps because…")],
    },
  ],
};
