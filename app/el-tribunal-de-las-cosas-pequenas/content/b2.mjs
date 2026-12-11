// El tribunal de las cosas pequeñas · B2: changing social norms: child-free
// spaces, dogs everywhere, calls on speaker, tourists, laptops in cafés,
// phones at concerts. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Las normas de convivencia cambian rápido, y lo que ayer era normal hoy provoca debates en las redes. El tribunal de hoy juzga casos actuales. Tú argumentas, matizas y propones soluciones.", "The rules for living together change fast, and what was normal yesterday sparks debates on social media today. Today's court judges current cases. You argue, add nuance and propose solutions."),
  categorias: [
    {
      icon: "👶", title: t("Restaurantes sin niños", "Child-free restaurants"),
      questions: [
        t("¿Qué opinas de los hoteles y restaurantes que no admiten niños: libertad del negocio o discriminación?", "What do you think of hotels and restaurants that don't allow children: freedom of business or discrimination?"),
        t("¿Qué comportamiento infantil en un lugar público te parece inaceptable, y de quién es la culpa?", "What children's behaviour in a public place seems unacceptable to you, and whose fault is it?"),
        t("¿Qué responsabilidad tienen los padres que dan una tablet con volumen alto a sus hijos en un restaurante?", "What responsibility do parents have who give their children a tablet at high volume in a restaurant?"),
        t("¿Qué espacios deberían ser siempre para todas las edades, sin excepciones?", "Which spaces should always be for all ages, with no exceptions?"),
        t("¿Cómo reaccionas cuando alguien te mira mal por algo que hace un niño a tu cargo?", "How do you react when someone gives you a dirty look for something a child in your care is doing?"),
      ],
      starters: [t("Entiendo al negocio, pero…", "I understand the business, but…"), t("La culpa no es del niño sino…", "It isn't the child's fault but…"), t("Debería ser para todos…", "… should be for everyone.")],
    },
    {
      icon: "🐕", title: t("Perros en todas partes", "Dogs everywhere"),
      questions: [
        t("¿Dónde te parece bien que entren perros y dónde no: oficinas, restaurantes, supermercados?", "Where do you think it's fine for dogs to go and where not: offices, restaurants, supermarkets?"),
        t("¿Qué opinas de las personas que tratan a su mascota exactamente como a un hijo?", "What do you think of people who treat their pet exactly like a child?"),
        t("¿Qué castigo merece quien no recoge lo que su perro deja en la acera?", "What punishment does someone deserve who doesn't pick up after their dog on the pavement?"),
        t("¿Cómo debería resolverse un conflicto entre alguien con alergia y alguien que no quiere separarse de su animal?", "How should a conflict be resolved between someone with an allergy and someone who won't be separated from their animal?"),
        t("¿Qué te parece que cada vez haya más ciudades con más perros que niños?", "What do you think of more and more cities having more dogs than children?"),
      ],
      starters: [t("Me parece bien en… pero no en…", "It seems fine to me in… but not in…"), t("Lo entiendo, aunque…", "I understand it, although…"), t("Habría que buscar un equilibrio entre…", "We should find a balance between…")],
    },
    {
      icon: "🔊", title: t("Altavoz en público", "Speakerphone in public"),
      questions: [
        t("¿Qué opinas de quienes hablan por videollamada con altavoz en el transporte público?", "What do you think of people who make video calls on speakerphone on public transport?"),
        t("¿Qué harías si alguien viera videos sin auriculares a tu lado durante un viaje largo?", "What would you do if someone watched videos without headphones next to you on a long trip?"),
        t("¿Por qué crees que este comportamiento se ha vuelto tan frecuente en los últimos años?", "Why do you think this behaviour has become so common in recent years?"),
        t("¿Qué otros ruidos de la vida moderna te parece que habría que regular?", "What other noises of modern life do you think should be regulated?"),
        t("¿Cuándo has sido tú quien molestaba sin darte cuenta?", "When have you been the one bothering others without realising?"),
      ],
      starters: [t("Me parece una falta de…", "It seems a lack of…"), t("Le diría, con calma,…", "I would calmly tell them…"), t("Creo que se debe a…", "I think it's due to…")],
    },
    {
      icon: "🧳", title: t("Turistas y vecinos", "Tourists and residents"),
      questions: [
        t("¿Qué comportamiento de los turistas te parece más irrespetuoso con la vida de los vecinos?", "Which tourist behaviour seems most disrespectful to residents' lives?"),
        t("¿Qué opinas de las ciudades que multan a los turistas por sentarse en monumentos o ir en bañador por la calle?", "What do you think of cities that fine tourists for sitting on monuments or walking around in swimwear?"),
        t("¿Qué haces tú como turista para no convertirte en el visitante que todo el mundo odia?", "What do you do as a tourist so you don't become the visitor everyone hates?"),
        t("¿Qué te parece que algunos barrios se protejan con carteles contra el turismo masivo?", "What do you think of some neighbourhoods protecting themselves with signs against mass tourism?"),
        t("¿Qué norma impondrías a los pisos turísticos de tu edificio?", "What rule would you impose on the holiday flats in your building?"),
      ],
      starters: [t("Lo que más me molesta es…", "What bothers me most is…"), t("Me parece razonable siempre que…", "It seems reasonable to me as long as…"), t("Como turista intento…", "As a tourist I try to…")],
    },
    {
      icon: "💻", title: t("El portátil en la cafetería", "The laptop in the café"),
      questions: [
        t("¿Cuántas horas puede alguien ocupar una mesa de cafetería con un solo café y su ordenador?", "How many hours can someone occupy a café table with a single coffee and their laptop?"),
        t("¿Qué opinas de los bares que prohíben los portátiles para que la gente vuelva a conversar?", "What do you think of bars that ban laptops so people start talking again?"),
        t("¿Qué te parece que haya personas que hagan reuniones de trabajo en voz alta en una cafetería?", "What do you think of people holding loud work meetings in a café?"),
        t("¿Qué lugar público has convertido tú en tu oficina, y qué normas sigues?", "What public place have you turned into your office, and what rules do you follow?"),
        t("¿Qué echas de menos de los bares antes de que se llenaran de pantallas y enchufes?", "What do you miss about bars before they filled up with screens and plugs?"),
      ],
      starters: [t("Me parece abusivo cuando…", "It seems excessive to me when…"), t("Me parece una idea…", "It seems a … idea to me."), t("Echo de menos…", "I miss…")],
    },
    {
      icon: "🎤", title: t("Móviles en los conciertos", "Phones at concerts"),
      questions: [
        t("¿Qué opinas de quienes graban un concierto entero con el móvil en alto?", "What do you think of people who film an entire concert with their phone held up high?"),
        t("¿Qué te parece que algunos artistas obliguen a guardar los teléfonos en bolsas cerradas?", "What do you think of some artists making people put their phones in sealed pouches?"),
        t("¿Qué recuerdo de un concierto o un espectáculo es mejor porque no lo grabaste?", "Which memory of a concert or show is better because you didn't film it?"),
        t("¿Qué otra costumbre moderna en espectáculos o estadios llevarías ante este tribunal?", "What other modern habit at shows or stadiums would you bring before this court?"),
        t("¿Qué derecho tienen los demás a disfrutar de un espectáculo sin pantallas delante?", "What right do others have to enjoy a show without screens in front of them?"),
      ],
      starters: [t("Me parece que se pierde…", "I think what is lost is…"), t("Lo apoyo porque…", "I support it because…"), t("Llevaría ante el tribunal a quien…", "I would bring before the court anyone who…")],
    },
  ],
};
