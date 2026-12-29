// Dar en el blanco · C1: C1: abstract issues, argument and nuance. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para argumentar a fondo: la obsesión por acertar, la vocación tardía, la justicia restaurativa, los genes y el destino, el populismo y el cosmopolitismo.", "Six topics to argue in depth: the obsession with getting it right, late vocations, restorative justice, genes and destiny, populism and cosmopolitanism."),
  categorias: [
    {
      icon: "🎯", title: t("La obsesión por acertar", "The obsession with getting it right"),
      questions: [
        t("¿Qué decisiones has aplazado durante años por miedo a no dar en el blanco a la primera?", "Which decisions have you put off for years for fear of not hitting the mark the first time?"),
        t("¿En qué ámbitos de la vida el miedo a equivocarse resulta más paralizante que el propio error?", "In which areas of life is the fear of being wrong more paralysing than the mistake itself?"),
        t("¿Qué cultura de trabajo conoces que premie probar y fallar en lugar de castigarlo?", "What work culture do you know that rewards trying and failing instead of punishing it?"),
        t("¿Hasta qué punto las redes sociales han convertido cada elección personal en un examen público?", "To what extent have social media turned every personal choice into a public exam?"),
        t("¿Qué acierto tuyo fue en realidad un error con buena suerte?", "Which of your successes was really a mistake with good luck?"),
      ],
      starters: [t("Lo aplacé por miedo a…", "I put it off for fear of…"), t("El miedo paraliza más cuando…", "Fear paralyses more when…"), t("En realidad fue suerte porque…", "It was really luck because…")],
    },
    {
      icon: "🧭", title: t("La vocación tardía", "Late vocations"),
      questions: [
        t("¿Qué te parece que alguien deje una carrera estable a los cincuenta para dedicarse a lo que siempre quiso?", "What do you think of someone leaving a stable career at fifty to do what they always wanted?"),
        t("¿Por qué seguimos asociando la vocación con una llamada temprana y clara?", "Why do we still associate vocation with an early, clear calling?"),
        t("¿Qué vocación descubriste tarde, aunque sea como afición?", "What vocation did you discover late, even if only as a hobby?"),
        t("¿Cuánto pesa el qué dirán en quien quiere cambiar de rumbo profesional pasados los cuarenta?", "How much does what people will say weigh on someone who wants to change career after forty?"),
        t("¿Qué le debe una sociedad a quien quiere volver a formarse en mitad de su vida?", "What does a society owe someone who wants to retrain in the middle of their life?"),
      ],
      starters: [t("Me parece valiente porque…", "I think it's brave because…"), t("Lo encontré tarde, pero…", "I found it late, but…"), t("La sociedad debería…", "Society should…")],
    },
    {
      icon: "⚖️", title: t("La justicia restaurativa", "Restorative justice"),
      questions: [
        t("¿Qué opinas de que la víctima y el responsable de un daño se sienten a hablar cara a cara?", "What do you think of the victim and the person responsible for harm sitting down to talk face to face?"),
        t("¿Qué necesita una persona herida para sentir que se ha hecho justicia de verdad?", "What does a hurt person need in order to feel that justice has really been done?"),
        t("¿En qué conflictos cotidianos reparar sirve más que castigar?", "In which everyday conflicts is repairing more useful than punishing?"),
        t("¿Cómo se repara un daño que no tiene precio?", "How do you repair harm that has no price?"),
        t("¿Qué riesgos ves en sustituir la sanción por el diálogo en los colegios?", "What risks do you see in replacing punishment with dialogue in schools?"),
      ],
      starters: [t("Lo que de verdad necesita es…", "What they really need is…"), t("Reparar sirve más cuando…", "Repairing works better when…"), t("El riesgo es que…", "The risk is that…")],
    },
    {
      icon: "🧬", title: t("Genes y destino", "Genes and destiny"),
      questions: [
        t("¿Qué rasgo de tu carácter atribuyes a la herencia y cuál a lo que viviste?", "Which trait of your character do you put down to heredity, and which to what you lived through?"),
        t("¿Querrías conocer por un test genético las enfermedades que podrías tener dentro de veinte años?", "Would you want a genetic test to tell you the illnesses you might have in twenty years?"),
        t("¿Qué peligros ves en que las aseguradoras o las empresas accedan a nuestro ADN?", "What dangers do you see in insurers or companies having access to our DNA?"),
        t("¿Hasta dónde llega la responsabilidad personal si buena parte de lo que somos viene dado?", "How far does personal responsibility go if much of what we are is given to us?"),
        t("¿Por qué nos tranquiliza tanto explicar una conducta por los genes?", "Why does it reassure us so much to explain behaviour through genes?"),
      ],
      starters: [t("Lo atribuyo a la herencia porque…", "I put it down to heredity because…"), t("Querría saberlo si…", "I would want to know if…"), t("La responsabilidad llega hasta…", "Responsibility goes as far as…")],
    },
    {
      icon: "📣", title: t("El populismo", "Populism"),
      questions: [
        t("¿Por qué los mensajes simples convencen más que los argumentos complejos en tiempos de crisis?", "Why do simple messages convince more than complex arguments in times of crisis?"),
        t("¿Qué diferencia hay entre escuchar el enfado de la gente y aprovecharse de él?", "What is the difference between listening to people's anger and exploiting it?"),
        t("¿Qué responsabilidad tienen los medios en el auge de los líderes que prometen soluciones mágicas?", "What responsibility do the media have in the rise of leaders who promise magic solutions?"),
        t("¿Cómo se habla de política en tu familia sin que la comida termine en pelea?", "How do you talk about politics in your family without the meal ending in a fight?"),
        t("¿Qué tendría que cambiar para que la gente vuelva a confiar en sus instituciones?", "What would have to change for people to trust their institutions again?"),
      ],
      starters: [t("Convencen porque…", "They convince because…"), t("Aprovecharse sería…", "Exploiting it would be…"), t("En mi familia hablamos de política…", "In my family we talk about politics…")],
    },
    {
      icon: "🌐", title: t("El cosmopolitismo", "Cosmopolitanism"),
      questions: [
        t("¿Se puede ser ciudadano del mundo sin perder el apego a un lugar concreto?", "Can you be a citizen of the world without losing your attachment to a particular place?"),
        t("¿Qué privilegios esconde la idea de sentirse en casa en cualquier parte?", "What privileges are hidden in the idea of feeling at home anywhere?"),
        t("¿Qué te enseñó convivir con alguien de una cultura muy distinta a la tuya?", "What did living with someone from a very different culture teach you?"),
        t("¿Por qué en algunos lugares el viajero es bienvenido y el migrante, sospechoso?", "Why in some places is the traveller welcome and the migrant suspect?"),
        t("¿Qué perdemos y qué ganamos cuando todas las ciudades empiezan a parecerse?", "What do we lose and gain when all cities start to look alike?"),
      ],
      starters: [t("Se puede, siempre que…", "You can, as long as…"), t("Esa idea esconde…", "That idea hides…"), t("Convivir con alguien así me enseñó…", "Living with someone like that taught me…")],
    },
  ],
};
