// Lo que nadie te enseña · C1: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para argumentar con matices: aprender a perder, la autoridad, la vulnerabilidad, la duda científica, el poder de las palabras y lo que heredamos.", "Six topics to argue with nuance: learning to lose, authority, vulnerability, scientific doubt, the power of words and what we inherit."),
  categorias: [
    {
      icon: "🏳️", title: t("Aprender a perder", "Learning to lose"),
      questions: [
        t("¿Qué derrota te enseñó más sobre ti que cualquier victoria que recuerdes?", "Which defeat taught you more about yourself than any victory you remember?"),
        t("¿Por qué crees que en tantos países se esconde el fracaso en vez de contarlo?", "Why do you think so many countries hide failure instead of talking about it?"),
        t("¿Qué diferencia hay entre saber perder y resignarse demasiado pronto?", "What is the difference between knowing how to lose and giving up too soon?"),
        t("¿Cómo debería un padre enseñar a perder sin apagar las ganas de competir?", "How should a parent teach a child to lose without killing the desire to compete?"),
        t("¿Qué abandono a tiempo te parece hoy una de tus mejores decisiones?", "Which timely withdrawal now seems one of your best decisions?"),
      ],
      starters: [t("Esa derrota me enseñó que…", "That defeat taught me that…"), t("Saber perder no es lo mismo que…", "Knowing how to lose is not the same as…"), t("Dejarlo a tiempo fue…", "Quitting in time was…")],
    },
    {
      icon: "🏛️", title: t("La autoridad", "Authority"),
      questions: [
        t("¿Qué tiene que hacer una persona para que respetes su autoridad sin cuestionarla?", "What does a person have to do for you to respect their authority without questioning it?"),
        t("¿Cómo ha cambiado la autoridad de médicos, profesores y padres en las últimas décadas?", "How has the authority of doctors, teachers and parents changed in recent decades?"),
        t("¿Cuándo desobedecer una norma injusta se convierte en una obligación moral?", "When does disobeying an unjust rule become a moral obligation?"),
        t("¿Qué jefe o figura de poder te enseñó cómo no quieres liderar nunca?", "Which boss or figure of power taught you how you never want to lead?"),
        t("¿Qué pesa más en la autoridad: lo que uno se gana o lo que da el cargo?", "What weighs more in authority: what you earn or what the position gives you?"),
      ],
      starters: [t("Respeto la autoridad de quien…", "I respect the authority of someone who…"), t("Desobedecer es legítimo cuando…", "Disobeying is legitimate when…"), t("Un mal ejemplo de liderazgo fue…", "A bad example of leadership was…")],
    },
    {
      icon: "🫂", title: t("La vulnerabilidad", "Vulnerability"),
      questions: [
        t("¿Con quién te permites mostrarte frágil sin miedo a que te juzguen?", "With whom do you allow yourself to look fragile without fear of being judged?"),
        t("¿Por qué mostrar debilidad sigue considerándose un riesgo en el trabajo?", "Why is showing weakness still considered a risk at work?"),
        t("¿Qué confesión tuya fortaleció una relación en lugar de debilitarla?", "Which confession of yours strengthened a relationship instead of weakening it?"),
        t("¿Dónde termina la sinceridad emocional y empieza la exposición excesiva en redes?", "Where does emotional honesty end and oversharing online begin?"),
        t("¿Qué educación emocional recibieron los hombres de tu familia y qué costo tuvo?", "What emotional education did the men in your family receive, and what did it cost?"),
      ],
      starters: [t("Me permito mostrarme frágil con…", "I let myself look fragile with…"), t("Contarlo nos acercó porque…", "Telling it brought us closer because…"), t("El costo fue…", "The cost was…")],
    },
    {
      icon: "🔬", title: t("La duda científica", "Scientific doubt"),
      questions: [
        t("¿Qué idea que dabas por cierta resultó ser un mito cuando la investigaste?", "Which idea you took for granted turned out to be a myth when you looked into it?"),
        t("¿Por qué tanta gente desconfía hoy de los expertos aunque viva mejor gracias a ellos?", "Why do so many people distrust experts today even though they live better thanks to them?"),
        t("¿Cómo distingues una fuente fiable cuando dos estudios dicen cosas opuestas?", "How do you tell a reliable source when two studies say opposite things?"),
        t("¿Qué lugar debería ocupar la intuición frente a los datos al tomar decisiones?", "What place should intuition have compared with data when making decisions?"),
        t("¿Qué pregunta sin respuesta de la ciencia te gustaría ver resuelta en vida?", "Which unanswered scientific question would you like to see solved in your lifetime?"),
      ],
      starters: [t("Daba por cierto que…", "I took it for granted that…"), t("Desconfiamos porque…", "We distrust because…"), t("Para mí, la intuición…", "For me, intuition…")],
    },
    {
      icon: "🖋️", title: t("El poder de las palabras", "The power of words"),
      questions: [
        t("¿Qué frase que te dijeron de niño todavía resuena en tu cabeza?", "Which sentence you were told as a child still echoes in your head?"),
        t("¿Hasta qué punto el idioma que hablas condiciona tu forma de pensar?", "To what extent does the language you speak shape the way you think?"),
        t("¿Qué palabra de tu lengua no tiene traducción y explica algo de tu cultura?", "Which word in your language has no translation and explains something about your culture?"),
        t("¿Cómo cambia un debate público cuando alguien elige un nombre nuevo para un problema?", "How does a public debate change when someone chooses a new name for a problem?"),
        t("¿Qué palabras deberían dejar de usarse y cuáles no deberíamos perder nunca?", "Which words should stop being used, and which should we never lose?"),
      ],
      starters: [t("Todavía resuena…", "… still echoes."), t("En mi lengua existe la palabra…", "In my language there is the word…"), t("Deberíamos dejar de decir…", "We should stop saying…")],
    },
    {
      icon: "🧬", title: t("Lo que heredamos", "What we inherit"),
      questions: [
        t("¿Qué rasgo de carácter heredaste y luchas por no repetir?", "Which character trait did you inherit that you fight not to repeat?"),
        t("¿Qué herencia invisible, como un miedo o un valor, recibiste de tus abuelos?", "Which invisible inheritance, like a fear or a value, did you receive from your grandparents?"),
        t("¿Qué responsabilidad tenemos con los errores históricos de nuestras generaciones anteriores?", "What responsibility do we have for the historical mistakes of earlier generations?"),
        t("¿Qué objeto heredado guardas aunque no sea bonito ni útil?", "Which inherited object do you keep even though it is neither pretty nor useful?"),
        t("¿Qué te gustaría dejar como herencia que no sea dinero ni propiedades?", "What would you like to leave as a legacy that isn't money or property?"),
      ],
      starters: [t("Heredé…", "I inherited…"), t("De mis abuelos me llegó…", "From my grandparents I got…"), t("Me gustaría dejar…", "I would like to leave…")],
    },
  ],
};
