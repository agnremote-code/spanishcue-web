// Lo que guardamos · C1: nuanced debate on society, values and behaviour. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para matizar: la memoria colectiva, el perdón, la meritocracia, la vergüenza, el silencio y las pantallas en la infancia.", "Six topics for nuance: collective memory, forgiveness, meritocracy, shame, silence and screens in childhood."),
  categorias: [
    {
      icon: "🏛️", title: t("La memoria colectiva", "Collective memory"),
      questions: [
        t("¿Qué debería guardar un país de su pasado y qué tendría derecho a dejar atrás?", "What should a country keep from its past and what would it have the right to leave behind?"),
        t("¿Quitar una estatua es borrar la historia o corregirla?", "Is removing a statue erasing history or correcting it?"),
        t("¿Quién decide qué se cuenta en los libros de texto?", "Who decides what is told in textbooks?"),
        t("¿Recordar una tragedia ayuda a no repetirla o mantiene las heridas abiertas?", "Does remembering a tragedy help us not to repeat it or keep wounds open?"),
        t("¿Qué recuerdo de tu generación debería conocer quien nazca hoy?", "What memory of your generation should someone born today know about?"),
      ],
      starters: [t("Un país debería guardar…", "A country should keep…"), t("Más que borrar, es…", "Rather than erasing, it's…"), t("Recordar sirve si…", "Remembering is useful if…")],
    },
    {
      icon: "🕊️", title: t("El perdón", "Forgiveness"),
      questions: [
        t("¿Qué cambia dentro de ti el día que por fin perdonas a alguien?", "What changes inside you the day you finally forgive someone?"),
        t("¿Existen cosas imperdonables, o todo depende de quién las hizo?", "Are there unforgivable things, or does it all depend on who did them?"),
        t("¿Debe el perdón ir acompañado de reparación para tener sentido?", "Must forgiveness come with reparation to make sense?"),
        t("¿Qué disculpa sigues esperando y crees que nunca llegará?", "What apology are you still waiting for that you think will never come?"),
        t("¿Un perdón público, como el de una empresa o un político, vale algo?", "Is a public apology, like a company's or a politician's, worth anything?"),
      ],
      starters: [t("Al perdonar cambia…", "When you forgive, what changes is…"), t("Para mí es imperdonable…", "For me it's unforgivable…"), t("Sigo esperando…", "I'm still waiting for…")],
    },
    {
      icon: "🏆", title: t("La meritocracia", "Meritocracy"),
      questions: [
        t("¿Cuánto de lo que lograste se debe a tu esfuerzo y cuánto a la suerte de dónde naciste?", "How much of what you've achieved is due to your effort and how much to the luck of where you were born?"),
        t("¿Creer en el mérito nos hace más justos o más crueles con quien fracasa?", "Does believing in merit make us fairer or crueller to those who fail?"),
        t("¿Las cuotas corrigen injusticias o crean otras nuevas?", "Do quotas correct injustices or create new ones?"),
        t("¿El talento sin contactos tiene hoy alguna oportunidad?", "Does talent without connections stand any chance today?"),
        t("¿Qué premiarías tú en una sociedad ideal: el esfuerzo, el resultado o la necesidad?", "What would you reward in an ideal society: effort, results or need?"),
      ],
      starters: [t("Se debe en parte a…", "It's partly down to…"), t("Nos hace más … porque…", "It makes us more … because…"), t("Yo premiaría…", "I would reward…")],
    },
    {
      icon: "😳", title: t("La vergüenza", "Shame"),
      questions: [
        t("¿La vergüenza nos protege o nos frena?", "Does shame protect us or hold us back?"),
        t("¿De qué te avergonzabas a los quince años que hoy te da igual?", "What were you ashamed of at fifteen that doesn't matter to you today?"),
        t("¿Funciona señalar en público a quien se porta mal?", "Does publicly shaming someone who behaves badly work?"),
        t("¿Existen culturas más avergonzadas que otras, o solo de cosas distintas?", "Are some cultures more prone to shame than others, or just about different things?"),
        t("¿Qué vergüenza ajena te provoca la vida en internet?", "What secondhand embarrassment does life online give you?"),
      ],
      starters: [t("Nos protege cuando…", "It protects us when…"), t("A los quince me daba vergüenza…", "At fifteen I was embarrassed about…"), t("Señalar funciona si…", "Shaming works if…")],
    },
    {
      icon: "🤐", title: t("El silencio", "Silence"),
      questions: [
        t("¿Callar a tiempo es sabiduría o cobardía?", "Is keeping quiet at the right moment wisdom or cowardice?"),
        t("¿Qué revela de una relación poder compartir un silencio cómodo?", "What does being able to share a comfortable silence reveal about a relationship?"),
        t("¿Hubo un silencio en tu familia que pesó durante años?", "Was there a silence in your family that weighed on people for years?"),
        t("¿Pasarías una semana en un retiro sin hablar?", "Would you spend a week on a silent retreat?"),
        t("¿Callar ante una injusticia te hace cómplice?", "Does staying silent in the face of injustice make you complicit?"),
      ],
      starters: [t("Depende de si…", "It depends on whether…"), t("Un silencio cómodo revela…", "A comfortable silence reveals…"), t("Callar te hace cómplice cuando…", "Silence makes you complicit when…")],
    },
    {
      icon: "📵", title: t("Las pantallas en la infancia", "Screens in childhood"),
      questions: [
        t("¿Qué norma sobre pantallas pondrías si criaras hoy a un niño?", "What screen rule would you set if you were raising a child today?"),
        t("¿Prohibir las pantallas en el colegio es proteger o quedarse atrás?", "Is banning screens at school protecting children or falling behind?"),
        t("¿Qué perdieron los niños de hoy y qué ganaron respecto a tu infancia?", "What have today's children lost and gained compared with your childhood?"),
        t("¿Los padres que comparten fotos de sus hijos en redes invaden su intimidad?", "Do parents who share photos of their children online invade their privacy?"),
        t("¿Quién es responsable del uso de las pantallas: las familias, las escuelas o las empresas?", "Who is responsible for screen use: families, schools or companies?"),
      ],
      starters: [t("Yo pondría la norma de…", "I'd set the rule that…"), t("Perdieron…, pero ganaron…", "They lost…, but gained…"), t("La responsabilidad es de…", "The responsibility lies with…")],
    },
  ],
};
