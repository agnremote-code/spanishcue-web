// El tribunal de las cosas pequeñas · C1: civility, white lies, implicit
// norms, social punishments and the small injustices of daily life. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Las cosas pequeñas no son tan pequeñas: en ellas se juegan el respeto, la confianza y la convivencia. Hoy el tribunal analiza el civismo, las mentiras piadosas, las normas no escritas y los castigos sociales.", "Small things aren't so small: respect, trust and living together are at stake in them. Today the court examines civility, white lies, unwritten rules and social punishments."),
  categorias: [
    {
      icon: "🤝", title: t("El civismo", "Civility"),
      questions: [
        t("¿Qué gesto cotidiano de civismo ha desaparecido de tu entorno y qué revela esa desaparición?", "Which everyday gesture of civility has disappeared around you, and what does its disappearance reveal?"),
        t("¿Por qué crees que la gente es más educada con desconocidos en unos países que en otros?", "Why do you think people are more polite to strangers in some countries than in others?"),
        t("¿Hasta qué punto la mala educación de los demás justifica responder con la misma moneda?", "To what extent does other people's rudeness justify paying them back in the same coin?"),
        t("¿Qué responsabilidad tiene la arquitectura de una ciudad en la manera en que sus habitantes se tratan?", "What responsibility does a city's architecture have in the way its inhabitants treat each other?"),
        t("¿Qué pequeño acto de civismo practicas aunque nadie te vea?", "What small act of civility do you practise even when nobody sees you?"),
      ],
      starters: [t("Ya casi nadie…, y eso indica…", "Hardly anyone… any more, and that shows…"), t("Influye mucho…", "What matters a lot is…"), t("Por mucho que me provoquen,…", "However much they provoke me,…")],
    },
    {
      icon: "🤥", title: t("Mentiras piadosas", "White lies"),
      questions: [
        t("¿Qué mentira piadosa dices con tanta frecuencia que ya no la sientes como mentira?", "What white lie do you tell so often that you no longer feel it as a lie?"),
        t("¿Dónde está el límite entre una mentira piadosa que protege y una que infantiliza a quien la recibe?", "Where is the line between a white lie that protects and one that treats the person like a child?"),
        t("¿Qué verdad pequeña preferirías que te dijeran aunque te doliera?", "What small truth would you rather be told even if it hurt?"),
        t("¿Qué mentira piadosa de un familiar descubriste años después y cómo te sentó?", "Which white lie from a relative did you discover years later, and how did you take it?"),
        t("¿Qué opinas de quienes presumen de decir siempre la verdad, sin filtro?", "What do you think of people who boast of always telling the truth, with no filter?"),
      ],
      starters: [t("Lo digo casi en automático:…", "I say it almost automatically:…"), t("El límite está en…", "The line is…"), t("Preferiría que me dijeran…", "I would rather be told…")],
    },
    {
      icon: "📜", title: t("Normas no escritas", "Unwritten rules"),
      questions: [
        t("¿Qué norma no escrita de tu cultura descubriste rompiéndola sin querer?", "Which unwritten rule of your culture did you discover by breaking it accidentally?"),
        t("¿Qué regla implícita de la oficina, la familia o el grupo de amigos te parece absurda pero respetas?", "Which implicit rule at the office, in the family or in your group of friends seems absurd to you but you respect?"),
        t("¿Qué norma de cortesía de otra cultura te gustaría importar a la tuya?", "Which rule of courtesy from another culture would you like to import into yours?"),
        t("¿Cómo aprende una persona migrante las normas que nadie explica en voz alta?", "How does a migrant learn the rules that nobody explains out loud?"),
        t("¿Qué norma no escrita de tu generación desconcierta a las personas mayores?", "Which unwritten rule of your generation puzzles older people?"),
      ],
      starters: [t("Me di cuenta cuando…", "I realised when…"), t("La respeto, aunque…", "I respect it, although…"), t("Importaría la costumbre de…", "I would import the custom of…")],
    },
    {
      icon: "🧊", title: t("Castigos sociales", "Social punishments"),
      questions: [
        t("¿Qué castigo social, como dejar de invitar o retirar el saludo, te parece más cruel que una discusión abierta?", "Which social punishment, like not inviting someone any more or no longer saying hello, seems crueller to you than an open argument?"),
        t("¿Hasta qué punto es justo excluir de un grupo a alguien por un comportamiento molesto pero no grave?", "To what extent is it fair to exclude someone from a group for behaviour that is annoying but not serious?"),
        t("¿Qué opinas de las personas que exponen en las redes a un desconocido por una falta de educación?", "What do you think of people who expose a stranger on social media for being rude?"),
        t("¿Qué castigo social sufriste tú y qué aprendiste de esa experiencia?", "What social punishment did you suffer, and what did you learn from it?"),
        t("¿Qué alternativa propondrías a la vergüenza pública para corregir comportamientos incívicos?", "What alternative to public shaming would you propose to correct antisocial behaviour?"),
      ],
      starters: [t("Me parece más cruel porque…", "It seems crueller to me because…"), t("Solo sería justo si…", "It would only be fair if…"), t("Propondría, en cambio,…", "Instead, I would propose…")],
    },
    {
      icon: "⚖️", title: t("Pequeñas injusticias", "Small injustices"),
      questions: [
        t("¿Qué pequeña injusticia cotidiana te indigna aunque a los demás les parezca una tontería?", "Which small everyday injustice outrages you even though others think it's silly?"),
        t("¿Qué privilegio pequeño disfrutas sin haberlo pedido y que otros no tienen?", "What small privilege do you enjoy without having asked for it that others don't have?"),
        t("¿Cuándo te has quedado callado o callada ante una injusticia menor y te has arrepentido?", "When have you kept quiet in the face of a minor injustice and regretted it?"),
        t("¿Por qué nos cuesta tanto reaccionar ante pequeñas faltas de respeto hacia otras personas?", "Why do we find it so hard to react to small acts of disrespect towards other people?"),
        t("¿Qué te parece la idea de que la convivencia se construye o se destruye en los detalles?", "What do you think of the idea that living together is built or destroyed in the details?"),
      ],
      starters: [t("Me indigna que…", "It outrages me that…"), t("Disfruto, sin merecerlo especialmente,…", "I enjoy, without especially deserving it,…"), t("Me quedé callado o callada cuando…", "I kept quiet when…")],
    },
    {
      icon: "🪞", title: t("Ante tu propio tribunal", "Before your own court"),
      questions: [
        t("¿Qué manía tuya defiendes con argumentos sofisticados aunque sabes que molesta?", "Which of your quirks do you defend with sophisticated arguments even though you know it annoys people?"),
        t("¿Qué pequeño defecto de los demás te irrita precisamente porque también lo tienes?", "What small flaw in others irritates you precisely because you have it too?"),
        t("¿Qué falta de educación tuya te avergüenza recordar?", "What rudeness of yours are you ashamed to remember?"),
        t("¿Qué cambio pequeño de comportamiento te ha costado más que cualquier gran decisión?", "What small change in behaviour has cost you more than any big decision?"),
        t("¿Qué sentencia te impondrías hoy si fueras a la vez juez, fiscal y acusado?", "What sentence would you impose on yourself today if you were judge, prosecutor and defendant all at once?"),
      ],
      starters: [t("La defiendo diciendo que…", "I defend it by saying that…"), t("Me irrita porque me reconozco en…", "It irritates me because I recognise myself in…"), t("Me impondría…", "I would sentence myself to…")],
    },
  ],
};
