// Lo que sembramos · C2: philosophical and cultural depth, precise argument. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("Seis temas para pensar en voz alta: sembrar dudas, la tradición frente al progreso, lo que debemos a quienes vendrán, la autenticidad, el cuidado invisible y la utopía.", "Six topics to think aloud about: sowing doubt, tradition versus progress, what we owe those still to come, authenticity, invisible care and utopia."),
  categorias: [
    {
      icon: "❔", title: t("Sembrar dudas", "Sowing doubt"),
      questions: [
        t("¿Cuándo es la duda una virtud intelectual y cuándo se convierte en una excusa para no comprometerse con nada?", "When is doubt an intellectual virtue, and when does it become an excuse for not committing to anything?"),
        t("¿Qué certeza tuya ha resistido mejor el paso de los años, y por qué crees que ha sobrevivido?", "Which of your certainties has best withstood the passing years, and why do you think it has survived?"),
        t("¿Qué ocurre en una sociedad donde sembrar dudas sobre todo se vuelve una estrategia política rentable?", "What happens in a society where sowing doubt about everything becomes a profitable political strategy?"),
        t("¿Qué persona te enseñó a desconfiar de tus propias convicciones?", "Who taught you to distrust your own convictions?"),
        t("¿Qué distingue el escepticismo saludable del cinismo que lo paraliza todo?", "What distinguishes healthy scepticism from the cynicism that paralyses everything?"),
      ],
      starters: [t("La duda me parece útil cuando…", "Doubt seems useful to me when…"), t("Una certeza que conservo es…", "A certainty I still hold is…"), t("El cinismo empieza donde…", "Cynicism begins where…")],
    },
    {
      icon: "🏛️", title: t("Tradición y progreso", "Tradition and progress"),
      questions: [
        t("¿Qué tradición defenderías aunque no supieras justificarla con argumentos racionales?", "Which tradition would you defend even if you couldn't justify it with rational arguments?"),
        t("¿Qué se pierde cuando una cultura abandona sus costumbres en nombre de la modernidad?", "What is lost when a culture abandons its customs in the name of modernity?"),
        t("¿Por qué el progreso suele presentarse como inevitable, cuando en realidad es fruto de decisiones concretas?", "Why is progress usually presented as inevitable, when in fact it results from specific decisions?"),
        t("¿Qué avance de tu época te parece, en el fondo, un retroceso disfrazado?", "Which advance of your time seems to you, deep down, a disguised step backwards?"),
        t("¿Cómo puede una tradición sobrevivir sin convertirse en una pieza de museo?", "How can a tradition survive without turning into a museum piece?"),
      ],
      starters: [t("Defendería… aunque…", "I would defend… even though…"), t("La modernidad se lleva…", "Modernity takes away…"), t("Me parece un retroceso disfrazado…", "It seems a disguised step backwards to me…")],
    },
    {
      icon: "🌍", title: t("Lo que debemos a quienes vendrán", "What we owe those still to come"),
      questions: [
        t("¿Qué obligaciones morales tenemos con personas que todavía no han nacido?", "What moral obligations do we have towards people who haven't been born yet?"),
        t("¿Por qué a las democracias les cuesta tanto tomar decisiones cuyos beneficios llegarán dentro de cincuenta años?", "Why do democracies find it so hard to make decisions whose benefits will arrive in fifty years?"),
        t("¿Qué parte del mundo que heredaste te sientes obligado a devolver mejor de lo que la encontraste?", "Which part of the world you inherited do you feel obliged to hand back better than you found it?"),
        t("¿Qué juicio crees que harán las generaciones futuras de nuestra forma de vivir?", "What judgement do you think future generations will pass on the way we live?"),
        t("¿Con qué derecho se pide a una generación que se sacrifique por la siguiente?", "By what right do we ask one generation to sacrifice itself for the next?"),
      ],
      starters: [t("Les debemos al menos…", "We owe them at least…"), t("A las democracias les cuesta porque…", "Democracies struggle because…"), t("Nos juzgarán por…", "They will judge us for…")],
    },
    {
      icon: "🪞", title: t("La autenticidad", "Authenticity"),
      questions: [
        t("¿Qué significa ser auténtico en una época en la que todo el mundo cuida su imagen pública?", "What does it mean to be authentic in an age when everyone curates their public image?"),
        t("¿Hasta qué punto somos los autores de nuestra personalidad y no un producto de nuestro entorno?", "To what extent are we the authors of our personality rather than a product of our surroundings?"),
        t("¿Qué parte de ti escondes por miedo a decepcionar a quienes te quieren?", "Which part of yourself do you hide for fear of disappointing those who love you?"),
        t("¿Por qué la autenticidad se ha convertido en un valor que también se vende?", "Why has authenticity become a value that is also sold?"),
        t("¿Qué papel juegan las máscaras sociales en una convivencia civilizada?", "What role do social masks play in living together civilly?"),
      ],
      starters: [t("Para mí, ser auténtico es…", "For me, being authentic means…"), t("Escondo… porque…", "I hide… because…"), t("Las máscaras sirven para…", "Masks serve to…")],
    },
    {
      icon: "🫶", title: t("El cuidado invisible", "Invisible care"),
      questions: [
        t("¿Quién sostuvo tu vida con trabajos de cuidado que nadie llegó a pagar ni a agradecer?", "Who held up your life with care work that nobody ever paid for or thanked them for?"),
        t("¿Por qué las tareas que mantienen vivo un hogar siguen sin considerarse trabajo de verdad?", "Why are the tasks that keep a home going still not considered real work?"),
        t("¿Qué cambiaría en una economía que midiera también el valor de cuidar a otros?", "What would change in an economy that also measured the value of caring for others?"),
        t("¿Cómo se reparte el cuidado de los mayores en tu cultura, y qué tensiones genera?", "How is care for the elderly shared out in your culture, and what tensions does it create?"),
        t("¿Qué nos enseña sobre la condición humana la necesidad de ser cuidados?", "What does the need to be cared for teach us about the human condition?"),
      ],
      starters: [t("Mi vida la sostuvo…", "My life was held up by…"), t("No se considera trabajo porque…", "It isn't considered work because…"), t("Si se midiera el cuidado…", "If care were measured…")],
    },
    {
      icon: "🕊️", title: t("La utopía", "Utopia"),
      questions: [
        t("¿Para qué sirven las utopías si sabemos de antemano que nunca se harán realidad?", "What are utopias for if we know in advance they will never come true?"),
        t("¿Qué rasgo de tu sociedad ideal te parecería insoportable a quien piensa distinto?", "Which feature of your ideal society would someone who thinks differently find unbearable?"),
        t("¿Por qué las distopías nos resultan hoy mucho más creíbles que las utopías?", "Why do dystopias seem much more believable to us today than utopias?"),
        t("¿Qué utopía del pasado se ha cumplido sin que nadie lo celebre?", "Which utopia from the past has come true without anyone celebrating it?"),
        t("¿Qué pequeña utopía practicas en tu vida cotidiana?", "What small utopia do you practise in your everyday life?"),
      ],
      starters: [t("Las utopías sirven para…", "Utopias serve to…"), t("En mi sociedad ideal…", "In my ideal society…"), t("Las distopías convencen porque…", "Dystopias convince because…")],
    },
  ],
};
