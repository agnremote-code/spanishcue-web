// Como pez en el agua · B2: opinions, hypotheses and nuance, open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para debatir con matices: el síndrome del impostor, las amistades por interés, la oficina abierta, ser otra persona en otro idioma, compararse con los demás y el exceso de opciones.", "Six topics to debate with nuance: impostor syndrome, friendships of convenience, the open-plan office, being another person in another language, comparing yourself with others and too much choice."),
  categorias: [
    {
      icon: "🎭", title: t("El síndrome del impostor", "Impostor syndrome"),
      questions: [
        t("¿En qué momento de tu vida, aun haciéndolo bien, sentiste que en cualquier momento te iban a descubrir?", "At what moment in your life, even while doing well, did you feel you could be found out at any moment?"),
        t("¿Por qué crees que a mucha gente competente le cuesta tanto creerse sus propios logros?", "Why do you think so many competent people find it so hard to believe in their own achievements?"),
        t("¿Qué te dirías hoy a ti mismo el primer día de aquel trabajo que te quedaba grande?", "What would you tell yourself today on the first day of that job that felt too big for you?"),
        t("¿Hasta qué punto un poco de inseguridad nos hace trabajar mejor?", "To what extent does a little insecurity make us work better?"),
        t("¿Qué señales te indicaron que por fin te movías como pez en el agua en un ámbito nuevo?", "What signs told you that you were finally at home in a new field?"),
      ],
      starters: [t("Sentía que me iban a descubrir cuando…", "I felt I would be found out when…"), t("Me diría a mí mismo que…", "I would tell myself that…"), t("Supe que ya estaba cómodo porque…", "I knew I was finally comfortable because…")],
    },
    {
      icon: "🤝", title: t("Las amistades por interés", "Friendships of convenience"),
      questions: [
        t("¿Cómo te diste cuenta alguna vez de que alguien solo te buscaba cuando necesitaba algo?", "How did you once realise that someone only came to you when they needed something?"),
        t("¿Qué amistad que empezó por conveniencia acabó siendo sincera?", "What friendship that started out of convenience ended up being sincere?"),
        t("¿Dónde pones el límite entre hacer contactos y usar a la gente?", "Where do you draw the line between networking and using people?"),
        t("¿Qué esperas recibir de un amigo, aunque nunca lo digas en voz alta?", "What do you expect to receive from a friend, even though you never say it out loud?"),
        t("¿Por qué nos cuesta tanto alejarnos de una relación que solo nos quita energía?", "Why do we find it so hard to walk away from a relationship that only drains our energy?"),
      ],
      starters: [t("Me di cuenta porque…", "I realised because…"), t("Para mí el límite está en…", "For me the line is…"), t("De un amigo espero…", "From a friend I expect…")],
    },
    {
      icon: "🏢", title: t("La oficina abierta", "The open-plan office"),
      questions: [
        t("¿Cómo influye en tu concentración trabajar rodeado de conversaciones ajenas?", "How does working surrounded by other people's conversations affect your concentration?"),
        t("¿Qué ruido o costumbre de un compañero te sacaba de quicio en un espacio compartido?", "What noise or habit of a colleague drove you up the wall in a shared space?"),
        t("¿Qué ganan y qué pierden las empresas al eliminar los despachos?", "What do companies gain and lose by getting rid of private offices?"),
        t("¿Cómo sería tu lugar de trabajo ideal si pudieras diseñarlo desde cero?", "What would your ideal workplace be like if you could design it from scratch?"),
        t("¿Qué normas no escritas deberían existir en un espacio donde trabajan cuarenta personas juntas?", "What unwritten rules should exist in a space where forty people work together?"),
      ],
      starters: [t("Me concentro mejor cuando…", "I concentrate better when…"), t("Me sacaba de quicio que…", "It drove me crazy that…"), t("Mi lugar ideal tendría…", "My ideal place would have…")],
    },
    {
      icon: "🗺️", title: t("Ser otro en otro idioma", "Being another person in another language"),
      questions: [
        t("¿Qué rasgo de tu personalidad cambia cuando hablas en un idioma que no es el tuyo?", "Which trait of your personality changes when you speak a language that isn't yours?"),
        t("¿Qué emoción te resulta más fácil expresar en una lengua extranjera que en la propia?", "Which emotion do you find easier to express in a foreign language than in your own?"),
        t("¿Cómo te ve la gente que solo te conoce en tu segunda lengua?", "How do people who only know you in your second language see you?"),
        t("¿Qué perdemos de nosotros mismos cuando no encontramos la palabra exacta?", "What do we lose of ourselves when we can't find the exact word?"),
        t("¿En qué momento sentiste por primera vez que un idioma nuevo ya era un poco tuyo?", "When did you first feel that a new language was a little bit yours?"),
      ],
      starters: [t("En otro idioma soy más…", "In another language I'm more…"), t("Me resulta más fácil decir…", "I find it easier to say…"), t("El idioma empezó a ser mío cuando…", "The language started to be mine when…")],
    },
    {
      icon: "📏", title: t("Compararse", "Comparing yourself"),
      questions: [
        t("¿Con quién te comparabas en secreto cuando eras más joven y por qué con esa persona?", "Who did you secretly compare yourself with when you were younger, and why that person?"),
        t("¿Qué comparación te motivó a mejorar en lugar de hundirte?", "Which comparison motivated you to improve instead of bringing you down?"),
        t("¿Cómo han cambiado las redes nuestra costumbre de medirnos con los demás?", "How have social networks changed our habit of measuring ourselves against others?"),
        t("¿En qué ámbito has dejado por fin de compararte y qué te ayudó?", "In what area have you finally stopped comparing yourself, and what helped?"),
        t("¿Qué pasaría en una familia si los padres dejaran de comparar a los hermanos?", "What would happen in a family if parents stopped comparing siblings?"),
      ],
      starters: [t("Me comparaba con… porque…", "I compared myself with … because…"), t("Me motivó ver que…", "It motivated me to see that…"), t("Dejé de compararme cuando…", "I stopped comparing myself when…")],
    },
    {
      icon: "🧃", title: t("El exceso de opciones", "Too much choice"),
      questions: [
        t("¿Cuánto tiempo pierdes eligiendo qué ver antes de ver algo de verdad?", "How much time do you waste choosing what to watch before actually watching something?"),
        t("¿Qué decisión pequeña te agota por tener demasiadas alternativas?", "What small decision exhausts you because there are too many alternatives?"),
        t("¿Por qué a veces somos más felices cuando nos dan menos donde elegir?", "Why are we sometimes happier when we're given less to choose from?"),
        t("¿Qué parte de tu rutina has simplificado para no tener que decidir cada día?", "What part of your routine have you simplified so you don't have to decide every day?"),
        t("¿Cómo afecta el exceso de opciones a la manera de buscar pareja hoy?", "How does too much choice affect the way people look for a partner today?"),
      ],
      starters: [t("Pierdo tiempo eligiendo…", "I waste time choosing…"), t("Me agota decidir…", "It wears me out to decide…"), t("Simplifiqué… para no decidir", "I simplified … so as not to decide")],
    },
  ],
};
