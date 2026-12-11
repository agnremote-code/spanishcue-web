// La ruleta de tu vida · B1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis casillas de la vida adulta: hogar, salud, amor, tecnología, viajes y comunidad. La ruleta elige y tú opinas, explicas y das ejemplos.", "Six squares of adult life: home, health, love, technology, travel and community. The wheel chooses and you give your opinion, explain and give examples."),
  categorias: [
    {
      icon: "🏡", title: t("Dónde vivir", "Where to live"),
      questions: [
        t("¿Qué ganarías y qué perderías mudándote al campo?", "What would you gain and what would you lose by moving to the countryside?"),
        t("¿Qué hace que un barrio sea un buen lugar para envejecer?", "What makes a neighbourhood a good place to grow old?"),
        t("¿Qué opinas de vivir con amigos después de los treinta?", "What do you think about living with friends after thirty?"),
        t("¿Por qué tanta gente vuelve a vivir con sus padres?", "Why do so many people move back in with their parents?"),
        t("¿Qué ciudad elegirías si pudieras trabajar desde cualquier lugar?", "Which city would you choose if you could work from anywhere?"),
      ],
      starters: [t("En el campo ganaría…", "In the countryside I would gain…"), t("Un buen barrio tiene…", "A good neighbourhood has…"), t("Elegiría… porque…", "I would choose… because…")],
    },
    {
      icon: "🩺", title: t("Salud y bienestar", "Health and wellbeing"),
      questions: [
        t("¿Qué cambiarías de tu vida para estar más sano o sana?", "What would you change in your life to be healthier?"),
        t("¿Qué opinas de la obsesión actual por la vida sana?", "What do you think of today's obsession with healthy living?"),
        t("¿Por qué nos cuesta tanto cuidar la salud mental?", "Why do we find it so hard to look after our mental health?"),
        t("¿Qué aprendiste de una enfermedad o de una lesión?", "What did you learn from an illness or an injury?"),
        t("¿Qué costumbre de salud de tu país te parece muy buena?", "Which health habit in your country seems very good to you?"),
      ],
      starters: [t("Para estar más sano o sana…", "To be healthier…"), t("Me parece exagerado que…", "It seems exaggerated to me that…"), t("Nos cuesta porque…", "We find it hard because…")],
    },
    {
      icon: "💘", title: t("Amor y pareja", "Love and relationships"),
      questions: [
        t("¿Qué es lo más importante en una pareja después de muchos años?", "What is most important in a couple after many years?"),
        t("¿Qué opinas de conocer a alguien por una aplicación?", "What do you think about meeting someone through an app?"),
        t("¿Qué hábito de pareja te parece romántico y cuál te parece excesivo?", "Which couple habit seems romantic to you, and which seems excessive?"),
        t("¿Qué ideas sobre el amor aprendiste en casa?", "What ideas about love did you learn at home?"),
        t("¿Qué película o canción explica bien el amor para ti?", "Which film or song explains love well for you?"),
      ],
      starters: [t("Después de muchos años…", "After many years…"), t("Conocer a alguien por internet…", "Meeting someone online…"), t("En mi familia…", "In my family…")],
    },
    {
      icon: "📲", title: t("Vida conectada", "Connected life"),
      questions: [
        t("¿Qué te preocupa de la vida que llevamos con el móvil en la mano?", "What worries you about the life we lead with a phone in our hand?"),
        t("¿Qué ventaja de internet cambió tu vida para bien?", "Which advantage of the internet changed your life for the better?"),
        t("¿Qué normas pondrías para usar el móvil en una cena?", "What rules would you set for using phones at dinner?"),
        t("¿Qué información personal nunca publicarías?", "What personal information would you never post?"),
        t("¿Cómo será la comunicación entre amigos dentro de veinte años?", "What will communication between friends be like in twenty years?"),
      ],
      starters: [t("Me preocupa que…", "It worries me that…"), t("Para bien…", "For the better…"), t("Nunca publicaría…", "I would never post…")],
    },
    {
      icon: "🧳", title: t("Viajar y aprender", "Travelling and learning"),
      questions: [
        t("¿Qué viaje te hizo ver tu propio país con otros ojos?", "Which trip made you see your own country through different eyes?"),
        t("¿Qué te molesta de cómo viajamos hoy?", "What bothers you about the way we travel today?"),
        t("¿Qué debería hacer una ciudad cuando los turistas expulsan a los vecinos?", "What should a city do when tourists push out local residents?"),
        t("¿Qué aprendiste de convivir con gente de otra cultura?", "What did you learn from living with people from another culture?"),
        t("¿Qué país visitarías para entender algo nuevo del mundo?", "Which country would you visit to understand something new about the world?"),
      ],
      starters: [t("Ese viaje me hizo pensar…", "That trip made me think…"), t("Un turista…, en cambio un viajero…", "A tourist…, whereas a traveller…"), t("Visitaría… para entender…", "I would visit… to understand…")],
    },
    {
      icon: "🏘️", title: t("Comunidad", "Community"),
      questions: [
        t("¿Qué pequeña acción tuya mejora la vida de tus vecinos?", "What small action of yours improves your neighbours' lives?"),
        t("¿Qué opinas del voluntariado como parte de la educación?", "What do you think of volunteering as part of education?"),
        t("¿Qué se perdió cuando dejamos de conocer a los vecinos?", "What was lost when we stopped knowing our neighbours?"),
        t("¿Qué lugar de encuentro hace falta en tu ciudad?", "What meeting place does your city need?"),
        t("¿Qué persona de tu comunidad merece un reconocimiento?", "Who in your community deserves recognition?"),
      ],
      starters: [t("Por mi barrio…", "For my neighbourhood…"), t("Creo que el voluntariado…", "I think volunteering…"), t("Hace falta…", "What we need is…")],
    },
  ],
};
