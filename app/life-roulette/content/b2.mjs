// La ruleta de tu vida · B2: general adult life topics, deep open questions. English under every line (EN toggle).
const t = (es, en) => ({ es, en });
export default {
  intro: t("La ruleta gira entre identidad, cuerpo, pertenencia, generaciones, riesgo y tiempo libre: preguntas para contrastar puntos de vista con argumentos.", "The wheel spins between identity, the body, belonging, generations, risk and free time: questions to compare points of view with arguments."),
  categorias: [
    {
      icon: "🪪", title: t("Identidad", "Identity"),
      questions: [
        t("¿Qué parte de tu identidad elegiste y qué parte te tocó?", "Which part of your identity did you choose, and which part were you given?"),
        t("¿Cuánto influye el lugar donde naciste en quién eres hoy?", "How much does the place where you were born influence who you are today?"),
        t("¿Qué etiqueta te pusieron de joven y te costó quitarte?", "What label were you given when you were young that was hard to shake off?"),
        t("¿Qué cambia en tu forma de ser cuando estás en otro país?", "What changes in the way you are when you're in another country?"),
        t("¿Qué rasgo tuyo defiendes aunque a otros les moleste?", "Which of your traits do you defend even if it bothers others?"),
      ],
      starters: [t("Eso me vino dado; lo demás fue decisión mía…", "That was given to me; the rest was my decision…"), t("Me pusieron la etiqueta de…", "I was labelled as…"), t("Lo defiendo porque…", "I defend it because…")],
    },
    {
      icon: "🧘", title: t("El cuerpo", "The body"),
      questions: [
        t("¿Qué te reconcilió con alguna parte de tu cuerpo?", "What reconciled you with some part of your body?"),
        t("¿Qué presión estética te parece más injusta hoy?", "Which aesthetic pressure seems most unfair to you today?"),
        t("¿Qué te enseña tu cuerpo cuando lo escuchas?", "What does your body teach you when you listen to it?"),
        t("¿Hasta qué punto es responsabilidad individual estar sano?", "To what extent is being healthy an individual responsibility?"),
        t("¿Qué opinas de las aplicaciones que miden cada paso y cada latido?", "What do you think of apps that measure every step and every heartbeat?"),
      ],
      starters: [t("Con los años…", "Over the years…"), t("La presión más injusta es…", "The most unfair pressure is…"), t("Mi cuerpo me avisa cuando…", "My body warns me when…")],
    },
    {
      icon: "🧭", title: t("Pertenecer", "Belonging"),
      questions: [
        t("¿Dónde sientes que perteneces de verdad?", "Where do you feel you truly belong?"),
        t("¿Qué precio pagamos por encajar en un grupo?", "What price do we pay to fit into a group?"),
        t("¿Qué grupo dejaste atrás y qué te llevaste de él?", "Which group did you leave behind, and what did you take from it?"),
        t("¿Cómo se construye un sentimiento de hogar lejos de casa?", "How do you build a feeling of home far from home?"),
        t("¿Qué hace que alguien se sienta excluido sin que nadie lo note?", "What makes someone feel excluded without anyone noticing?"),
      ],
      starters: [t("Pertenezco a…", "I belong to…"), t("Para encajar…", "To fit in…"), t("Me llevé…", "I took with me…")],
    },
    {
      icon: "👵", title: t("Generaciones", "Generations"),
      questions: [
        t("¿Qué entiende tu generación que la de tus padres no entendía?", "What does your generation understand that your parents' didn't?"),
        t("¿Qué perdimos al dejar de aprender de las personas mayores?", "What did we lose when we stopped learning from older people?"),
        t("¿Qué crítica a los jóvenes te parece injusta?", "Which criticism of young people seems unfair to you?"),
        t("¿Qué conversación pendiente tienes con alguien de otra generación?", "What pending conversation do you have with someone from another generation?"),
        t("¿Qué heredará la próxima generación de la tuya, para bien y para mal?", "What will the next generation inherit from yours, for better and for worse?"),
      ],
      starters: [t("Mi generación entiende…", "My generation understands…"), t("Me parece injusto que…", "It seems unfair to me that…"), t("Para bien…, para mal…", "For better…, for worse…")],
    },
    {
      icon: "🎢", title: t("Riesgo", "Risk"),
      questions: [
        t("¿Qué salto al vacío diste y adónde te llevó?", "What leap into the unknown did you take, and where did it lead you?"),
        t("¿Qué diferencia a quien busca emociones fuertes de quien prefiere la calma?", "What distinguishes someone who seeks thrills from someone who prefers calm?"),
        t("¿Qué riesgo no tomaste y todavía te preguntas qué habría pasado?", "What risk did you not take that still makes you wonder what would have happened?"),
        t("¿Cómo influye la educación en nuestra relación con el miedo?", "How does upbringing influence our relationship with fear?"),
        t("¿Hasta dónde llegarías por una persona que quieres?", "How far would you go for a person you love?"),
      ],
      starters: [t("Me arriesgué a…", "I took the risk of…"), t("Algunas personas…", "Some people…"), t("Me pregunto qué habría pasado si…", "I wonder what would have happened if…")],
    },
    {
      icon: "🎨", title: t("Tiempo libre", "Free time"),
      questions: [
        t("¿Qué hace que un pasatiempo te cambie la vida?", "What makes a hobby change your life?"),
        t("¿Por qué convertimos el ocio en otra obligación productiva?", "Why do we turn leisure into another productive obligation?"),
        t("¿Qué afición abandonaste y te gustaría recuperar?", "Which hobby did you give up that you would like to take up again?"),
        t("¿Qué dice de una sociedad la forma en que descansa?", "What does the way a society rests say about it?"),
        t("¿Qué aprenderías si tuvieras un año entero para ti?", "What would you learn if you had a whole year for yourself?"),
      ],
      starters: [t("Un pasatiempo te cambia cuando…", "A hobby changes you when…"), t("Convertimos el ocio en…", "We turn leisure into…"), t("Me gustaría recuperar…", "I would like to take up again…")],
    },
  ],
};
