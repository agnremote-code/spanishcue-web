// Tradiciones que nadie entiende · C2: ritual and modernity, collective
// memory, the individual against custom, and the traditions of the future. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Hoy no explicas tradiciones: las desmontas. ¿Qué necesidad humana satisface un ritual? ¿Qué pasa cuando una sociedad se queda sin ellos? ¿Qué tradiciones estamos inventando sin darnos cuenta?", "Today you don't explain traditions: you take them apart. What human need does a ritual satisfy? What happens when a society runs out of them? What traditions are we inventing without realising?"),
  categorias: [
    {
      icon: "🔥", title: t("La necesidad del ritual", "The need for ritual"),
      questions: [
        t("¿Qué necesidad humana profunda crees que satisfacen los rituales, y qué la satisface en una vida sin ellos?", "What deep human need do you think rituals satisfy, and what satisfies it in a life without them?"),
        t("¿Hasta qué punto los rituales del deporte, los conciertos o el consumo ocupan hoy el lugar de los rituales religiosos?", "To what extent do the rituals of sport, concerts or consumption take the place of religious rituals today?"),
        t("¿Qué hábito cotidiano tuyo tiene, sin que lo hayas buscado, la estructura de un ritual?", "Which of your everyday habits has, without you looking for it, the structure of a ritual?"),
        t("¿Por qué un gesto repetido mecánicamente puede seguir emocionándonos después de cientos de veces?", "Why can a gesture repeated mechanically still move us after hundreds of times?"),
        t("¿Qué se pierde cuando un ritual se vive pendiente de grabarlo y publicarlo?", "What is lost when a ritual is lived with an eye on filming and posting it?"),
      ],
      starters: [t("Sospecho que la necesidad de fondo es…", "I suspect the underlying need is…"), t("El estadio se ha convertido en…", "The stadium has become…"), t("Sin proponérmelo, … se ha vuelto un ritual", "Without meaning to, … has become a ritual")],
    },
    {
      icon: "🧠", title: t("Memoria colectiva", "Collective memory"),
      questions: [
        t("¿Qué conmemoración oficial de tu país te parece un ejercicio de memoria y cuál uno de olvido selectivo?", "Which official commemoration in your country seems an exercise in memory to you, and which one in selective forgetting?"),
        t("¿Cómo debería una sociedad recordar los episodios vergonzosos de su historia sin convertirlos en folclore?", "How should a society remember the shameful episodes of its history without turning them into folklore?"),
        t("¿Qué tradición popular conserva una memoria que los libros de historia han preferido ignorar?", "Which popular tradition preserves a memory that history books have preferred to ignore?"),
        t("¿Qué ocurre con la memoria de un pueblo cuando sus habitantes emigran y sus fiestas se quedan sin protagonistas?", "What happens to a town's memory when its inhabitants emigrate and its festivals are left without anyone to take part?"),
        t("¿Qué tradición familiar es, en realidad, la huella de un trauma que nadie nombra?", "Which family tradition is really the trace of a trauma nobody names?"),
      ],
      starters: [t("Bajo la apariencia de homenaje se esconde…", "Behind the appearance of a tribute lies…"), t("Recordar no debería equivaler a…", "Remembering shouldn't amount to…"), t("Detrás de esa costumbre late…", "Behind that custom beats…")],
    },
    {
      icon: "🧍", title: t("El individuo frente a la costumbre", "The individual versus custom"),
      questions: [
        t("¿Qué precio social pagaste, o pagarías, por negarte públicamente a participar en una tradición de tu comunidad?", "What social price did you pay, or would you pay, for publicly refusing to take part in a tradition of your community?"),
        t("¿Cómo se concilia la libertad individual con el sentido de pertenencia que dan las tradiciones compartidas?", "How can individual freedom be reconciled with the sense of belonging that shared traditions give?"),
        t("¿Qué tradición sigues practicando por lealtad a alguien, aun considerándola indefendible?", "Which tradition do you keep practising out of loyalty to someone, even though you consider it indefensible?"),
        t("¿Por qué nos resulta más fácil criticar las tradiciones ajenas que examinar las propias?", "Why do we find it easier to criticise other people's traditions than to examine our own?"),
        t("¿Qué te diferencia de tus padres en tu relación con las costumbres, y qué te diferenciará de tus hijos?", "What sets you apart from your parents in your relationship with customs, and what will set you apart from your children?"),
      ],
      starters: [t("El precio fue…", "The price was…"), t("Existe una tensión inevitable entre…", "There is an inevitable tension between…"), t("La sigo por lealtad a…, aunque…", "I follow it out of loyalty to…, although…")],
    },
    {
      icon: "🗣️", title: t("Las palabras del rito", "The words of the rite"),
      questions: [
        t("¿Qué fórmula ritual de tu idioma, en una boda, un brindis o un pésame, pronuncias sin saber exactamente qué significa?", "Which ritual formula in your language, at a wedding, a toast or a condolence, do you say without knowing exactly what it means?"),
        t("¿Por qué en los momentos de mayor emoción recurrimos a frases hechas en lugar de a palabras propias?", "Why do we fall back on set phrases instead of our own words at the most emotional moments?"),
        t("¿Qué expresión tradicional de tu lengua resulta intraducible porque está atada a un ritual concreto?", "Which traditional expression in your language is untranslatable because it's tied to a specific ritual?"),
        t("¿Qué te parece que cada vez más ceremonias se celebren con textos escritos por los propios protagonistas?", "What do you think of more and more ceremonies being held with texts written by the people involved?"),
        t("¿Qué palabra crearías para nombrar un ritual moderno que todavía no tiene nombre?", "What word would you create to name a modern ritual that doesn't have a name yet?"),
      ],
      starters: [t("Lo digo casi sin pensar:…", "I say it almost without thinking:…"), t("Las frases hechas nos protegen de…", "Set phrases protect us from…"), t("Lo llamaría… porque…", "I would call it… because…")],
    },
    {
      icon: "🔮", title: t("Las tradiciones del futuro", "The traditions of the future"),
      questions: [
        t("¿Qué costumbre actual crees que los historiadores del siglo que viene describirán como una tradición extraña de nuestra época?", "Which current custom do you think historians of the next century will describe as a strange tradition of our time?"),
        t("¿Qué ritual surgirá en torno a la inteligencia artificial, igual que surgieron en torno al fuego o al calendario?", "What ritual will arise around artificial intelligence, just as they arose around fire or the calendar?"),
        t("¿Qué tradición nacida en las redes sociales sobrevivirá a las propias plataformas que la crearon?", "Which tradition born on social media will outlive the very platforms that created it?"),
        t("¿Cómo se celebrarán los ritos de paso en sociedades cada vez más envejecidas y con menos nacimientos?", "How will rites of passage be celebrated in increasingly ageing societies with fewer births?"),
        t("¿Qué tradición que hoy parece intocable habrá desaparecido dentro de cincuenta años, y quién la echará de menos?", "Which tradition that seems untouchable today will have disappeared fifty years from now, and who will miss it?"),
      ],
      starters: [t("Dentro de un siglo dirán que…", "In a century they will say that…"), t("Igual que antes se celebraba…, ahora…", "Just as people used to celebrate…, now…"), t("Nadie la echará de menos salvo…", "Nobody will miss it except…")],
    },
    {
      icon: "🎪", title: t("El elogio del absurdo", "In praise of the absurd"),
      questions: [
        t("¿Qué tradición te parece tan absurda que precisamente por eso merece sobrevivir?", "Which tradition seems so absurd to you that it deserves to survive precisely for that reason?"),
        t("¿Qué dice de una cultura su capacidad de tomarse en serio rituales que, vistos desde fuera, son ridículos?", "What does a culture's ability to take seriously rituals that look ridiculous from outside say about it?"),
        t("¿Qué ritual absurdo de tu vida privada defenderías con argumentos casi filosóficos?", "Which absurd ritual of your private life would you defend with almost philosophical arguments?"),
        t("¿Por qué la gente acepta pasar frío, hambre o vergüenza en nombre de una costumbre?", "Why do people accept being cold, hungry or embarrassed in the name of a custom?"),
        t("¿Qué tradición inventarías hoy sabiendo que dentro de doscientos años alguien la defenderá como sagrada?", "What tradition would you invent today knowing that two hundred years from now someone will defend it as sacred?"),
      ],
      starters: [t("Merece sobrevivir justamente porque…", "It deserves to survive precisely because…"), t("Desde fuera parece ridículo, pero…", "From outside it looks ridiculous, but…"), t("Inventaría… y dentro de dos siglos…", "I would invent… and in two centuries…")],
    },
  ],
};
