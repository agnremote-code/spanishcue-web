// Nadie es perfecto · C2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta: la belleza de lo imperfecto, el ego, la ambigüedad moral, lo intraducible, el poder de la ficción y los límites de la tolerancia.", "Six topics to think out loud: the beauty of imperfection, the ego, moral ambiguity, the untranslatable, the power of fiction and the limits of tolerance."),
  categorias: [
    {
      icon: "🏺", title: t("La belleza de lo imperfecto", "The beauty of imperfection"),
      questions: [
        t("¿Por qué una grieta, una arruga o una cicatriz pueden volver más valioso un objeto o un rostro?", "Why can a crack, a wrinkle or a scar make an object or a face more valuable?"),
        t("¿Qué perdemos cuando los filtros y los retoques borran cualquier imperfección de las imágenes?", "What do we lose when filters and retouching erase every imperfection from images?"),
        t("¿Qué obra, canción o lugar te conmueve precisamente por sus defectos?", "Which work, song or place moves you precisely because of its flaws?"),
        t("¿Hasta qué punto la búsqueda de la perfección es un rasgo cultural más que humano?", "To what extent is the pursuit of perfection a cultural trait rather than a human one?"),
        t("¿Qué imperfección de tu propia historia has terminado viendo como parte de tu identidad?", "Which imperfection in your own story have you come to see as part of your identity?"),
      ],
      starters: [t("Lo imperfecto nos recuerda…", "Imperfection reminds us…"), t("Me conmueve justamente porque…", "It moves me precisely because…"), t("Con el tiempo he entendido que…", "Over time I have understood that…")],
    },
    {
      icon: "🦚", title: t("El ego", "The ego"),
      questions: [
        t("¿Cuándo un ego fuerte impulsa grandes obras y cuándo destruye todo lo que toca?", "When does a strong ego drive great works, and when does it destroy everything it touches?"),
        t("¿Qué discusión perdiste solo por orgullo, aun sabiendo que el otro tenía razón?", "Which argument did you lose purely out of pride, even knowing the other person was right?"),
        t("¿Qué forma de humildad te parece auténtica y cuál esconde vanidad?", "Which form of humility seems genuine to you, and which hides vanity?"),
        t("¿Qué revela de una época el tipo de egos que convierte en celebridades?", "What does the kind of egos an era turns into celebrities reveal about it?"),
        t("¿Qué experiencia te bajó los humos y te dejó una lección duradera?", "Which experience took you down a peg and left you a lasting lesson?"),
      ],
      starters: [t("El ego se vuelve tóxico cuando…", "The ego turns toxic when…"), t("Sospecho que toda humildad…", "I suspect all humility…"), t("La vida me enseñó que…", "Life taught me that…")],
    },
    {
      icon: "🌫️", title: t("La ambigüedad moral", "Moral ambiguity"),
      questions: [
        t("¿Por qué los personajes moralmente ambiguos nos fascinan más que los héroes impecables?", "Why do morally ambiguous characters fascinate us more than flawless heroes?"),
        t("¿Qué dilema real te obligó a elegir entre dos cosas igualmente defendibles?", "Which real dilemma forced you to choose between two equally defensible things?"),
        t("¿Necesitamos certezas morales firmes para vivir o podemos habitar la duda permanente?", "Do we need firm moral certainties to live, or can we dwell in permanent doubt?"),
        t("¿Qué acto aparentemente reprochable te parece justificable según las circunstancias?", "Which apparently reprehensible act seems justifiable to you depending on the circumstances?"),
        t("¿Cómo juzgarán las próximas generaciones algo que hoy consideramos perfectamente normal?", "How will future generations judge something we now consider perfectly normal?"),
      ],
      starters: [t("Lo ambiguo nos atrae porque…", "Ambiguity attracts us because…"), t("Ninguna opción era…", "Neither option was…"), t("Sospecho que dentro de cien años…", "I suspect that in a hundred years…")],
    },
    {
      icon: "🈳", title: t("Lo intraducible", "The untranslatable"),
      questions: [
        t("¿Qué palabra de tu lengua no tiene equivalente y qué dice eso de tu cultura?", "Which word in your language has no equivalent, and what does that say about your culture?"),
        t("¿Hablar otro idioma te convierte en otra persona o solo te da otra voz?", "Does speaking another language turn you into another person, or just give you another voice?"),
        t("¿Qué se pierde inevitablemente al leer un poema traducido?", "What is inevitably lost when you read a translated poem?"),
        t("¿Qué emoción sientes a menudo y no sabes nombrar en ningún idioma?", "Which emotion do you often feel but can't name in any language?"),
        t("¿Qué ocurrirá con los matices de las lenguas si la traducción automática se vuelve universal?", "What will happen to the nuances of languages if machine translation becomes universal?"),
      ],
      starters: [t("En mi lengua decimos…", "In my language we say…"), t("Cuando hablo otro idioma…", "When I speak another language…"), t("Temo que se pierda…", "I'm afraid we'll lose…")],
    },
    {
      icon: "📖", title: t("El poder de la ficción", "The power of fiction"),
      questions: [
        t("¿Qué novela, serie o película cambió tu forma de ver a un grupo de personas?", "Which novel, series or film changed the way you see a group of people?"),
        t("¿Por qué una historia inventada puede enseñarnos verdades que los datos no consiguen transmitir?", "Why can an invented story teach us truths that data fails to convey?"),
        t("¿Qué ficciones colectivas, como el dinero o las fronteras, sostienen nuestra vida en común?", "Which collective fictions, such as money or borders, hold our shared life together?"),
        t("¿Tiene la ficción alguna responsabilidad moral o debe ser completamente libre?", "Does fiction have any moral responsibility, or should it be completely free?"),
        t("¿Qué personaje de ficción conoces mejor que a algunas personas reales de tu vida?", "Which fictional character do you know better than some real people in your life?"),
      ],
      starters: [t("Después de verla, empecé a…", "After watching it, I started to…"), t("Una historia llega donde…", "A story reaches where…"), t("Creo que la ficción debería…", "I think fiction should…")],
    },
    {
      icon: "⚖️", title: t("Los límites de la tolerancia", "The limits of tolerance"),
      questions: [
        t("¿Debe una sociedad tolerante tolerar también a quienes quieren acabar con la tolerancia?", "Should a tolerant society also tolerate those who want to put an end to tolerance?"),
        t("¿Qué diferencia hay entre tolerar algo y respetarlo de verdad?", "What is the difference between tolerating something and truly respecting it?"),
        t("¿Qué costumbre ajena te costó aceptar hasta que la entendiste desde dentro?", "Which foreign custom did you find hard to accept until you understood it from the inside?"),
        t("¿Puede la tolerancia convertirse en indiferencia disfrazada de virtud?", "Can tolerance turn into indifference disguised as virtue?"),
        t("¿Qué idea ajena nunca podrías tolerar, por mucho que te la argumenten?", "Which idea of others could you never tolerate, however well it's argued?"),
      ],
      starters: [t("La paradoja está en que…", "The paradox is that…"), t("Tolerar no es lo mismo que…", "Tolerating isn't the same as…"), t("Mi límite está en…", "My limit is…")],
    },
  ],
};
