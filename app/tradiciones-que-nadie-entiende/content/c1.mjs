// Tradiciones que nadie entiende · C1: invented traditions, heritage, rites
// of passage, mourning and who decides what counts as tradition. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Muchas tradiciones que creemos milenarias se inventaron hace poco, y otras milenarias desaparecen sin hacer ruido. Hoy te preguntas qué es de verdad una tradición, a quién sirve y quién tiene derecho a cambiarla.", "Many traditions we think are ancient were invented recently, and other ancient ones disappear without a sound. Today you ask yourself what a tradition really is, who it serves and who has the right to change it."),
  categorias: [
    {
      icon: "🏺", title: t("Tradiciones inventadas", "Invented traditions"),
      questions: [
        t("¿Qué tradición que creías ancestral descubriste que tenía apenas unas décadas, y cómo cambió eso tu manera de verla?", "Which tradition you thought was ancient did you discover was only a few decades old, and how did that change the way you see it?"),
        t("¿Por qué crees que los Estados y las marcas necesitan fabricar tradiciones para generar sentimiento de pertenencia?", "Why do you think states and brands need to manufacture traditions to create a sense of belonging?"),
        t("¿Qué tradición comercial, nacida para vender, ha terminado teniendo un significado sincero para ti?", "Which commercial tradition, born to sell, has ended up having a sincere meaning for you?"),
        t("¿Hasta qué punto importa que una tradición sea antigua si cumple bien su función hoy?", "To what extent does it matter that a tradition is old if it serves its purpose well today?"),
        t("¿Qué falso mito sobre el origen de una costumbre de tu país se repite sin que nadie lo cuestione?", "What false myth about the origin of a custom in your country is repeated without anyone questioning it?"),
      ],
      starters: [t("Me sorprendió descubrir que…", "I was surprised to discover that…"), t("Toda comunidad necesita…", "Every community needs…"), t("Poco importa su antigüedad si…", "Its age hardly matters if…")],
    },
    {
      icon: "🏛️", title: t("Patrimonio y museo", "Heritage and museums"),
      questions: [
        t("¿Qué tradición de tu entorno merecería ser declarada patrimonio cultural, y qué riesgo correría al conseguirlo?", "Which tradition around you would deserve to be declared cultural heritage, and what risk would it run by getting that status?"),
        t("¿Se puede proteger una tradición sin convertirla en una pieza de museo que ya nadie vive de verdad?", "Can you protect a tradition without turning it into a museum piece that nobody really lives any more?"),
        t("¿Qué oficio artesano ligado a una tradición está desapareciendo, y qué se pierde con él?", "Which craft linked to a tradition is disappearing, and what is lost with it?"),
        t("¿Quién debería financiar la conservación de tradiciones que ya no atraen a los jóvenes?", "Who should pay to preserve traditions that no longer attract young people?"),
        t("¿Qué te parece que algunas comunidades cobren por fotografiar o presenciar sus rituales?", "What do you think of some communities charging to photograph or watch their rituals?"),
      ],
      starters: [t("El riesgo sería que…", "The risk would be that…"), t("Protegerla no debería significar…", "Protecting it shouldn't mean…"), t("Con ese oficio se perdería…", "With that craft we would lose…")],
    },
    {
      icon: "🚪", title: t("Ritos de paso", "Rites of passage"),
      questions: [
        t("¿Qué rito de paso marcó tu entrada en la vida adulta, aunque nadie lo llamara así?", "Which rite of passage marked your entry into adult life, even if nobody called it that?"),
        t("¿Qué momentos vitales carecen hoy de un rito que los acompañe y deberían tenerlo?", "Which life moments lack a rite to mark them today and should have one?"),
        t("¿Qué opinas de las celebraciones de divorcio o de despedida de un trabajo que se han puesto de moda?", "What do you think of divorce parties or job farewell celebrations that have become fashionable?"),
        t("¿Qué ritual de tu cultura para dar la bienvenida a un recién nacido te parece especialmente sabio?", "Which ritual in your culture for welcoming a newborn seems especially wise to you?"),
        t("¿Qué significó para ti el primer ritual que viviste lejos de tu familia o de tu país?", "What did the first ritual you experienced far from your family or your country mean to you?"),
      ],
      starters: [t("Sin saberlo, aquel fue mi rito de paso:…", "Without knowing it, that was my rite of passage:…"), t("Echo de menos un ritual para…", "I miss a ritual for…"), t("Me parece una forma sana de…", "It seems a healthy way of…")],
    },
    {
      icon: "🖤", title: t("El duelo", "Mourning"),
      questions: [
        t("¿Qué ritual de despedida de los muertos te parece más humano, de tu cultura o de otra?", "Which ritual for saying goodbye to the dead seems most human to you, from your culture or another?"),
        t("¿Qué opinas de los funerales retransmitidos o de los perfiles de redes que siguen activos tras una muerte?", "What do you think of livestreamed funerals or social media profiles that stay active after a death?"),
        t("¿Qué tradición de luto de tus abuelos hoy se considera exagerada y qué tenía de sabia?", "Which of your grandparents' mourning traditions is considered excessive today, and what was wise about it?"),
        t("¿Cómo te gustaría que te despidieran, y en qué te apartarías de lo que se espera?", "How would you like to be sent off, and in what would you depart from what's expected?"),
        t("¿Por qué crees que las sociedades modernas esconden tanto la muerte y el duelo?", "Why do you think modern societies hide death and mourning so much?"),
      ],
      starters: [t("Me parece especialmente humano…", "What seems especially human to me is…"), t("Me inquieta que…", "It worries me that…"), t("Me gustaría que, en lugar de…", "I would like, instead of…")],
    },
    {
      icon: "🗳️", title: t("¿Quién decide?", "Who decides?"),
      questions: [
        t("¿Quién tiene legitimidad para modificar una tradición: los mayores, los jóvenes o quienes la practican?", "Who has the legitimacy to change a tradition: the old, the young or those who practise it?"),
        t("¿Dónde está el límite entre adaptar una tradición a los nuevos tiempos y traicionarla?", "Where is the line between adapting a tradition to new times and betraying it?"),
        t("¿Qué tradición se ha transformado en tu entorno gracias a la presión de colectivos que antes estaban excluidos?", "Which tradition around you has changed thanks to pressure from groups that used to be excluded?"),
        t("¿Qué responsabilidad tienen las personas migrantes y las de acogida a la hora de compartir tradiciones?", "What responsibility do migrants and host communities have when it comes to sharing traditions?"),
        t("¿Cuándo es la apelación a la tradición una forma de impedir cambios necesarios?", "When is appealing to tradition a way of preventing necessary changes?"),
      ],
      starters: [t("La legitimidad, para mí, corresponde a…", "For me, legitimacy belongs to…"), t("Adaptar no es traicionar mientras…", "Adapting isn't betraying as long as…"), t("A menudo se invoca la tradición para…", "Tradition is often invoked to…")],
    },
    {
      icon: "🪞", title: t("Tú y la tradición", "You and tradition"),
      questions: [
        t("¿Qué tradición rompiste conscientemente y qué consecuencias tuvo en tu familia?", "Which tradition did you consciously break, and what consequences did it have in your family?"),
        t("¿Qué parte de tu identidad sostienen las tradiciones que practicas, aunque no seas consciente?", "What part of your identity is held up by the traditions you practise, even if you're not aware of it?"),
        t("¿Qué costumbre extranjera has hecho tan tuya que ya forma parte de quién eres?", "Which foreign custom have you made so much your own that it's now part of who you are?"),
        t("¿Qué te provoca más nostalgia: las tradiciones en sí o las personas con quienes las vivías?", "What makes you more nostalgic: the traditions themselves or the people you shared them with?"),
        t("¿Qué ritual privado, que nadie más conoce, te ayuda a dar sentido a tu año?", "What private ritual, which nobody else knows about, helps you make sense of your year?"),
      ],
      starters: [t("Me negué a… y…", "I refused to… and…"), t("Sin darme cuenta, me sostienen…", "Without realising it, I'm held up by…"), t("En el fondo, echo de menos…", "Deep down, I miss…")],
    },
  ],
};
