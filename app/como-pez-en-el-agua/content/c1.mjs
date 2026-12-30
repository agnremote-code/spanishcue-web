// Como pez en el agua · C1: abstract issues, argument and nuance. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para argumentar a fondo: la pertenencia, las burbujas en las que vivimos, la presión del grupo, el desarraigo, la introversión en un mundo ruidoso y la gentrificación.", "Six topics to argue in depth: belonging, the bubbles we live in, peer pressure, uprootedness, introversion in a noisy world and gentrification."),
  categorias: [
    {
      icon: "🐟", title: t("La pertenencia", "Belonging"),
      questions: [
        t("¿A qué comunidad sientes que perteneces de verdad, más allá del país donde naciste?", "Which community do you feel you truly belong to, beyond the country where you were born?"),
        t("¿Qué estarías dispuesto a sacrificar de tu forma de ser con tal de sentirte parte de un grupo?", "What would you be willing to sacrifice of your personality just to feel part of a group?"),
        t("¿Por qué el deseo de pertenecer puede ser tanto un refugio como una trampa?", "Why can the desire to belong be both a refuge and a trap?"),
        t("¿Qué lugar o grupo te hizo sentir como pez en el agua justo cuando más lo necesitabas?", "Which place or group made you feel at home just when you needed it most?"),
        t("¿Hasta qué punto es posible pertenecer a varios mundos a la vez sin sentirse dividido?", "To what extent is it possible to belong to several worlds at once without feeling divided?"),
      ],
      starters: [t("Siento que pertenezco a…", "I feel I belong to…"), t("Pertenecer puede ser una trampa cuando…", "Belonging can be a trap when…"), t("Me salvó sentirme parte de…", "What saved me was feeling part of…")],
    },
    {
      icon: "🫧", title: t("Las burbujas", "Bubbles"),
      questions: [
        t("¿Cuándo fue la última vez que conversaste en serio con alguien que piensa radicalmente distinto a ti?", "When was the last time you had a serious conversation with someone who thinks radically differently from you?"),
        t("¿Qué parte de tu visión del mundo se debe al barrio, la profesión o la generación en la que vives?", "What part of your worldview is due to the neighbourhood, profession or generation you live in?"),
        t("¿Qué responsabilidad tienen las plataformas digitales en que cada uno viva encerrado en su propia burbuja?", "What responsibility do digital platforms have for everyone living shut inside their own bubble?"),
        t("¿Qué incomodidad compensa salir de tu círculo para escuchar otras realidades?", "What discomfort is worth leaving your circle to hear other realities?"),
        t("¿Qué noticia o experiencia reciente pinchó alguna de tus certezas?", "What recent news or experience burst one of your certainties?"),
      ],
      starters: [t("La última vez que hablé con alguien muy distinto…", "The last time I talked with someone very different…"), t("Mi visión del mundo depende de…", "My worldview depends on…"), t("Una de mis certezas se rompió cuando…", "One of my certainties broke when…")],
    },
    {
      icon: "👥", title: t("La presión del grupo", "Peer pressure"),
      questions: [
        t("¿En qué situación adulta cediste a la presión del grupo aunque sabías que no estaba bien?", "In what adult situation did you give in to group pressure even though you knew it wasn't right?"),
        t("¿Por qué creemos que la presión de grupo es cosa de adolescentes cuando también rige en empresas y familias?", "Why do we think peer pressure is a teenage thing when it also rules in companies and families?"),
        t("¿Qué hace falta para ser la primera persona que dice «no» en una reunión donde todos asienten?", "What does it take to be the first person to say «no» in a meeting where everyone is nodding?"),
        t("¿Qué presión social positiva te ayudó a cambiar algo de tu vida para bien?", "What positive social pressure helped you change something in your life for the better?"),
        t("¿Hasta qué punto nuestras opiniones son nuestras y no un eco del entorno?", "To what extent are our opinions our own and not an echo of our surroundings?"),
      ],
      starters: [t("Cedí a la presión cuando…", "I gave in to pressure when…"), t("Para decir que no hace falta…", "To say no you need…"), t("Una presión positiva fue…", "A positive pressure was…")],
    },
    {
      icon: "🌱", title: t("El desarraigo", "Uprootedness"),
      questions: [
        t("¿Qué se lleva una persona consigo cuando deja el lugar donde creció y qué deja atrás para siempre?", "What does a person take with them when they leave the place where they grew up, and what do they leave behind forever?"),
        t("¿Cómo cambia la relación con tu ciudad natal cuando vuelves solo de visita?", "How does your relationship with your hometown change when you only go back to visit?"),
        t("¿Qué ritual o costumbre mantienen quienes viven lejos para no perder del todo sus raíces?", "What ritual or custom do people living far away keep so as not to lose their roots completely?"),
        t("¿Puede el desarraigo convertirse con los años en una forma de libertad?", "Can uprootedness turn into a form of freedom over the years?"),
        t("¿Qué responsabilidad tienen las sociedades de acogida para que nadie se sienta extranjero eternamente?", "What responsibility do host societies have so that nobody feels like a foreigner forever?"),
      ],
      starters: [t("Al irte te llevas…", "When you leave you take…"), t("Cuando vuelvo de visita…", "When I go back to visit…"), t("El desarraigo libera cuando…", "Uprootedness frees you when…")],
    },
    {
      icon: "🎧", title: t("La introversión", "Introversion"),
      questions: [
        t("¿Por qué tantas escuelas y empresas premian a quien habla más alto en lugar de a quien piensa mejor?", "Why do so many schools and companies reward whoever speaks loudest instead of whoever thinks best?"),
        t("¿Qué malentendidos sufren las personas introvertidas en una cultura que valora la sociabilidad constante?", "What misunderstandings do introverts suffer in a culture that values constant sociability?"),
        t("¿Cómo recargas energía después de una semana llena de gente y compromisos?", "How do you recharge after a week full of people and commitments?"),
        t("¿Qué aportan los silenciosos a un equipo que los extrovertidos no suelen ver?", "What do quiet people bring to a team that extroverts tend not to see?"),
        t("¿En qué contexto te descubres más introvertido o más extrovertido de lo que creías?", "In what context do you find yourself more introverted or more extroverted than you thought?"),
      ],
      starters: [t("Se premia a quien habla alto porque…", "The loud ones are rewarded because…"), t("Recargo energía…", "I recharge…"), t("Los silenciosos aportan…", "Quiet people bring…")],
    },
    {
      icon: "🏘️", title: t("La gentrificación", "Gentrification"),
      questions: [
        t("¿Qué ha cambiado en tu barrio en los últimos diez años y quién ha salido ganando con esos cambios?", "What has changed in your neighbourhood in the last ten years, and who has come out ahead from those changes?"),
        t("¿En qué punto la renovación de un barrio deja de ser mejora y se convierte en expulsión?", "At what point does renewing a neighbourhood stop being improvement and become expulsion?"),
        t("¿Qué responsabilidad tiene quien se muda a un barrio de moda con respecto a los vecinos de siempre?", "What responsibility does someone moving to a trendy neighbourhood have towards the long-time residents?"),
        t("¿Qué se pierde cuando las tiendas de toda la vida se sustituyen por cafeterías iguales en todas las ciudades?", "What is lost when lifelong shops are replaced by cafés that are the same in every city?"),
        t("¿Qué medidas te parecen justas para que vivir en el centro no sea un lujo de pocos?", "What measures seem fair to you so that living in the centre isn't a luxury for the few?"),
      ],
      starters: [t("En mi barrio ha cambiado…", "In my neighbourhood … has changed"), t("Deja de ser mejora cuando…", "It stops being improvement when…"), t("Una medida justa sería…", "A fair measure would be…")],
    },
  ],
};
