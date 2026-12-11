// Un día sin pantallas · B2: debates about attention, age limits for social
// media, teenage mental health, «dumbphones», surveillance and AI. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Las pantallas ya no son un tema de hábitos personales: son un debate político, educativo y sanitario. Hoy discutes leyes, tendencias y estudios, y explicas dónde te sitúas tú.", "Screens are no longer a matter of personal habits: they are a political, educational and health debate. Today you discuss laws, trends and studies, and explain where you stand."),
  categorias: [
    {
      icon: "🎯", title: t("La economía de la atención", "The attention economy"),
      questions: [
        t("¿Qué estrategias usan las aplicaciones para que no puedas dejar de mirar, y cuál te afecta más a ti?", "What strategies do apps use so that you can't stop looking, and which affects you most?"),
        t("¿Hasta qué punto es responsabilidad del usuario controlar su uso si las aplicaciones están diseñadas para engancharlo?", "To what extent is it the user's responsibility to control their use if apps are designed to hook them?"),
        t("¿Qué opinas de que tu atención sea el producto que venden muchas empresas tecnológicas?", "What do you think of your attention being the product that many tech companies sell?"),
        t("¿Qué cambio de diseño exigirías por ley a las redes sociales para proteger a los usuarios?", "What design change would you require by law of social networks to protect users?"),
        t("¿Qué te pasa con la concentración cuando lees un libro después de horas de videos cortos?", "What happens to your concentration when you read a book after hours of short videos?"),
      ],
      starters: [t("La que más me afecta es…", "The one that affects me most is…"), t("Sería ingenuo pensar que…", "It would be naive to think that…"), t("Exigiría que…", "I would require that…")],
    },
    {
      icon: "🔞", title: t("Redes con edad mínima", "Social media with a minimum age"),
      questions: [
        t("¿Qué opinas de los países que prohíben las redes sociales a menores de dieciséis años?", "What do you think of countries that ban social media for under-sixteens?"),
        t("¿Cómo se podría comprobar la edad de los usuarios sin poner en riesgo su privacidad?", "How could users' age be checked without putting their privacy at risk?"),
        t("¿Qué perderían y qué ganarían los adolescentes si no pudieran tener redes hasta los dieciséis?", "What would teenagers lose and gain if they couldn't have social media until sixteen?"),
        t("¿Quién debería decidir sobre el móvil de un adolescente: la familia, el colegio o el Estado?", "Who should decide about a teenager's phone: the family, the school or the state?"),
        t("¿Qué te habría pasado a ti si hubieras tenido redes sociales a los doce años?", "What would have happened to you if you had had social media at twelve?"),
      ],
      starters: [t("Me parece una medida…", "It seems a … measure to me."), t("El problema práctico es…", "The practical problem is…"), t("Creo que me habría…", "I think I would have…")],
    },
    {
      icon: "🧠", title: t("Salud mental", "Mental health"),
      questions: [
        t("¿Qué relación ves entre el uso de pantallas y la ansiedad de tantos jóvenes?", "What connection do you see between screen use and the anxiety of so many young people?"),
        t("¿Qué efecto tienen en tu ánimo las comparaciones constantes con vidas ajenas en las redes?", "What effect does constant comparison with other people's lives on social media have on your mood?"),
        t("¿Qué opinas de las aplicaciones de bienestar que te piden mirar el móvil para relajarte?", "What do you think of wellbeing apps that ask you to look at your phone to relax?"),
        t("¿Qué hábito digital te ayuda de verdad y cuál te hace daño aunque te cueste admitirlo?", "Which digital habit really helps you, and which harms you even if it's hard to admit?"),
        t("¿Qué le recomendarías a un adolescente que se siente mal después de usar las redes?", "What would you recommend to a teenager who feels bad after using social media?"),
      ],
      starters: [t("Hay estudios que apuntan a…", "There are studies that point to…"), t("Me pasa que…", "What happens to me is that…"), t("Le recomendaría…", "I would recommend…")],
    },
    {
      icon: "📟", title: t("La moda de los teléfonos tontos", "The dumbphone trend"),
      questions: [
        t("¿Qué te parece que cada vez más jóvenes compren teléfonos que solo sirven para llamar y mandar mensajes?", "What do you think of more and more young people buying phones that can only make calls and send texts?"),
        t("¿Qué aplicación te resultaría imposible dejar si cambiaras a un teléfono básico?", "Which app would be impossible for you to give up if you switched to a basic phone?"),
        t("¿Hasta qué punto puede uno vivir hoy sin teléfono inteligente sin quedar excluido de servicios básicos?", "To what extent can you live today without a smartphone without being shut out of basic services?"),
        t("¿Qué otras tendencias de vuelta a lo analógico has notado, como los discos de vinilo o las cámaras de carrete?", "What other back-to-analogue trends have you noticed, like vinyl records or film cameras?"),
        t("¿Qué parte de la vida analógica te parece romantizada por quienes nunca la vivieron?", "What part of analogue life seems romanticised by those who never lived it?"),
      ],
      starters: [t("Lo entiendo como una reacción a…", "I see it as a reaction to…"), t("Me sería imposible prescindir de…", "It would be impossible for me to do without…"), t("Se romantiza mucho…", "What is very romanticised is…")],
    },
    {
      icon: "👁️", title: t("Vigilancia", "Surveillance"),
      questions: [
        t("¿Qué datos tuyos sabe tu teléfono que ni tu familia conoce?", "What data about you does your phone know that not even your family knows?"),
        t("¿Qué opinas de los padres que controlan la ubicación y los mensajes de sus hijos?", "What do you think of parents who track their children's location and messages?"),
        t("¿Qué te parece que las empresas puedan vigilar los ordenadores de quienes trabajan desde casa?", "What do you think of companies being able to monitor the computers of people working from home?"),
        t("¿Qué ajuste de privacidad cambiaste después de enterarte de algo inquietante?", "What privacy setting did you change after finding out something unsettling?"),
        t("¿Qué estarías dispuesto o dispuesta a sacrificar en comodidad para recuperar tu privacidad?", "What would you be willing to sacrifice in convenience to get your privacy back?"),
      ],
      starters: [t("Mi teléfono sabe…", "My phone knows…"), t("Lo entiendo hasta cierto punto, pero…", "I understand it up to a point, but…"), t("Sacrificaría…", "I would sacrifice…")],
    },
    {
      icon: "🤖", title: t("Inteligencia artificial en el bolsillo", "Artificial intelligence in your pocket"),
      questions: [
        t("¿Qué tarea de tu día ya delegas en un asistente de inteligencia artificial?", "What task in your day do you already hand over to an AI assistant?"),
        t("¿Qué riesgo ves en pedirle a una IA consejos personales en lugar de hablar con alguien?", "What risk do you see in asking an AI for personal advice instead of talking to someone?"),
        t("¿Qué cambiará en la forma de usar las pantallas cuando todo funcione con la voz?", "What will change in the way we use screens when everything works by voice?"),
        t("¿Qué parte de tu vida digital desconectarías antes si tuvieras que reducirla a la mitad?", "Which part of your digital life would you disconnect first if you had to cut it in half?"),
        t("¿Cómo sería para ti un equilibrio sano entre tecnología y vida real dentro de cinco años?", "What would a healthy balance between technology and real life be like for you five years from now?"),
      ],
      starters: [t("Ya la uso para…", "I already use it for…"), t("Me preocupa que…", "I'm worried that…"), t("Un equilibrio sano sería…", "A healthy balance would be…")],
    },
  ],
};
