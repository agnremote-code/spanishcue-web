import { ANNUAL_CENTS, FREE_PLAN_HOMEWORK_STUDENTS, FREE_TRIAL_DAYS, MONTHLY_CENTS, SITE_CLASS_COUNT, TRIAL_EMAIL_HOMEWORK_STUDENTS, usd } from "../site-facts";

export type HomeworkLocale = "es" | "en";
export const homeworkPaths: Record<HomeworkLocale, string> = { es: "/deberes-de-espanol-para-alumnos", en: "/spanish-homework-for-tutors" };

/** Weeks of a level, as the course and the teacher panel count them (WEEKS_PER_LEVEL in app/autoestudio/progress/model.ts). */
export const HOMEWORK_WEEKS = 20;

const samples = ["a1", "a2", "b1", "b2", "c1", "c2"].map((level) => ({ href: `/autoestudio/${level}/semana-1`, label: level.toUpperCase() }));

function es() {
  const monthly = usd(MONTHLY_CENTS, "es"), annual = usd(ANNUAL_CENTS, "es");
  const free = `Con la cuenta gratis das deberes a ${FREE_PLAN_HOMEWORK_STUDENTS} alumnos con las semanas de muestra de su nivel.`;
  return {
    title: "Deberes de español para tus alumnos, con su progreso | SpanishCue",
    description: `Manda un enlace a cada alumno: estudia entre clases sin registrarse y tú ves su progreso, sus errores y qué preparar. De A1 a C2, ${HOMEWORK_WEEKS} semanas por nivel. Gratis con ${FREE_PLAN_HOMEWORK_STUDENTS} alumnos.`,
    about: ["deberes de español para alumnos", "tareas de ELE con seguimiento", "progreso de alumnos de español"],
    crumbs: [{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: "/material-ele" }, { name: "Deberes para alumnos", href: homeworkPaths.es }],
    eyebrow: "Para profes de español online",
    h1: "Deberes de español para tus alumnos, y tú ves cómo avanza cada uno",
    lead: "Mandas un enlace a cada alumno. Estudia entre clases, sin registrarse, y antes de la siguiente clase ya sabes qué hizo, en qué se equivocó y qué conviene trabajar.",
    start: "Dar deberes a un alumno gratis",
    sample: "Ver una semana como la ve tu alumno",
    startNote: `Solo pide tu email: sin tarjeta y sin contraseña. ${FREE_TRIAL_DAYS} días con todo abierto; después, ${FREE_PLAN_HOMEWORK_STUDENTS} alumnos gratis.`,
    shortTitle: "En pocas palabras",
    shortAnswer: `SpanishCue tiene deberes de español ya hechos para profesores particulares: ${HOMEWORK_WEEKS} semanas por nivel, de A1 a C2, con gramática, vocabulario, escucha, lectura, escritura y expresión oral. El profesor crea un enlace por alumno; el alumno elige un apodo y estudia sin cuenta. El profesor ve las semanas terminadas, los resultados y cada error con su explicación. ${free} Con PRO (${monthly} al mes o ${annual} al año) no hay límite de alumnos y se abren todas las semanas.`,
    stepsTitle: "Tu primer alumno con deberes, en tres pasos",
    steps: [
      { what: "Añade al alumno.", how: "Un nombre o un apodo y su nivel. Nada más." },
      { what: "Copia su enlace.", how: "Se lo mandas por WhatsApp, por email o por el chat de Preply o italki. Lo abre en el teléfono o en la computadora." },
      { what: "Mira su progreso antes de la clase.", how: "En tu panel ves si estudió, por dónde va y qué le costó." },
    ],
    progressTitle: "Lo que ves tú: qué hizo y qué le falta",
    progressIntro: "Cada semana tiene doce partes. Ves las hechas, las pendientes, el resultado de cada quiz y el día en que estudió por última vez.",
    progressAlt: "Panel del profesor con el progreso de una alumna de A2: dos semanas completadas, la tercera en curso y los resultados de los quizzes",
    planTitle: "La próxima clase sale de sus errores",
    planIntro: "Cada respuesta incorrecta queda guardada con la pregunta, lo que respondió y la forma correcta. Con eso tienes un resumen, ejercicios con sus propias frases, preguntas para conversar y las clases de SpanishCue de ese tema.",
    planAlt: "Pestaña para preparar la próxima clase: resumen de errores con ser y estar, ejercicios con las frases de la alumna y preguntas para conversar",
    exampleCaption: "Pantalla real del panel, con una alumna inventada para el ejemplo.",
    weekTitle: "Lo que hace tu alumno cada semana",
    weekIntro: "Entre 60 y 150 minutos, en sesiones cortas. La corrección aparece al momento y explica por qué.",
    week: ["Explicación, gramática y vocabulario del tema.", "Pronunciación y escucha con audio.", "Una lectura con preguntas.", "Práctica con corrección y un quiz al final.", "Escritura con modelo y expresión oral con grabación.", "Tarjetas para hablar contigo en la clase siguiente."],
    weekAlt: "Semana 2 de A1 vista por el alumno, con las trece secciones de la ruta",
    weekCaption: "La primera semana de cada nivel está abierta:",
    samples,
    priceTitle: "Cuánto cuesta",
    prices: [
      { name: "Gratis", what: `${FREE_PLAN_HOMEWORK_STUDENTS} alumnos, con las semanas de muestra de su nivel, su progreso y sus errores. Sin tarjeta.` },
      { name: `Primeros ${FREE_TRIAL_DAYS} días`, what: `todo abierto con solo tu email: hasta ${TRIAL_EMAIL_HOMEWORK_STUDENTS} alumnos (sin límite si creas la cuenta), las ${HOMEWORK_WEEKS} semanas de cada nivel y las ${SITE_CLASS_COUNT} clases para dar. No se cobra nada al terminar.` },
      { name: "PRO", what: `${monthly} al mes o ${annual} al año, el mismo precio con dos alumnos que con treinta. Incluye las ${SITE_CLASS_COUNT} clases. El primer pago tiene 30 días de garantía.` },
    ],
    plans: "Ver los planes",
    fitTitle: "Para quién sí y para quién no",
    yes: { title: "Te sirve si…", items: ["Das clases particulares de español a adultos.", "Tus alumnos piden algo para estudiar entre una clase y otra.", "Quieres llegar a la clase sabiendo qué repasar."] },
    no: { title: "No es para ti si…", items: ["Enseñas a niños pequeños.", "Buscas crear tus propios ejercicios desde cero: aquí ya vienen hechos.", "Necesitas corregir textos en línea: la escritura y las grabaciones se quedan en el dispositivo del alumno y se comentan en clase."] },
    faqTitle: "Preguntas frecuentes",
    faq: [
      { question: "¿Mis alumnos tienen que crear una cuenta para los deberes?", answer: "No. Abren tu enlace, eligen un apodo y empiezan. El enlace es personal: sirve para un solo alumno y puedes anularlo cuando quieras." },
      { question: "¿Pagan algo los alumnos?", answer: "No. Paga solo el profesor, y con PRO no hay un cargo por alumno." },
      { question: "¿Qué plataforma sirve para mandar deberes de español y ver el progreso?", answer: `SpanishCue lo hace con un enlace por alumno: ${HOMEWORK_WEEKS} semanas por nivel de A1 a C2, con el progreso, los resultados y los errores en la cuenta del profesor. ${free}` },
      { question: "¿Pasa algo con el progreso si dejo PRO?", answer: "El progreso no se borra. Con la cuenta gratis tus alumnos siguen con las semanas de muestra, y las demás se vuelven a abrir si regresas a PRO." },
      { question: "¿Funciona con Preply, italki o Zoom?", answer: "Sí. Es un enlace: lo pegas en el chat que ya usas con tu alumno." },
    ],
  };
}

function en(): ReturnType<typeof es> {
  const monthly = usd(MONTHLY_CENTS, "en"), annual = usd(ANNUAL_CENTS, "en");
  const free = `A free account gives homework to ${FREE_PLAN_HOMEWORK_STUDENTS} students with the sample weeks of their level.`;
  return {
    title: "Spanish homework for tutors, with student progress | SpanishCue",
    description: `Send each student one link: they study between lessons with no sign-up, and you see their progress, their mistakes and what to prepare. A1 to C2, ${HOMEWORK_WEEKS} weeks per level. Free for ${FREE_PLAN_HOMEWORK_STUDENTS} students.`,
    about: ["Spanish homework for tutors", "Spanish homework platform", "Spanish student progress tracking"],
    crumbs: [{ name: "SpanishCue", href: "/" }, { name: "Teacher resources", href: "/spanish-teacher-resources" }, { name: "Homework for students", href: homeworkPaths.en }],
    eyebrow: "For online Spanish tutors",
    h1: "Spanish homework for your students, and you see how each one is doing",
    lead: "Send each student one link. They study between lessons with no sign-up, and before the next lesson you know what they did, where they went wrong and what to work on.",
    start: "Give homework to one student, free",
    sample: "See a week the way your student does",
    startNote: `Just your email: no card and no password. Everything is open for ${FREE_TRIAL_DAYS} days; after that, ${FREE_PLAN_HOMEWORK_STUDENTS} students stay free.`,
    shortTitle: "The short answer",
    shortAnswer: `SpanishCue has ready-made Spanish homework for private tutors: ${HOMEWORK_WEEKS} weeks per level, A1 to C2, covering grammar, vocabulary, listening, reading, writing and speaking. The tutor creates one link per student; the student picks a nickname and studies without an account. The tutor sees finished weeks, results and every mistake with its explanation. ${free} With PRO (${monthly} a month or ${annual} a year) there is no student limit and every week is open.`,
    stepsTitle: "Your first student with homework, in three steps",
    steps: [
      { what: "Add the student.", how: "A name or a nickname and their level. Nothing else." },
      { what: "Copy their link.", how: "Send it by WhatsApp, by email or in the Preply or italki chat. It opens on a phone or a computer." },
      { what: "Check their progress before the lesson.", how: "Your panel shows whether they studied, where they are and what they found hard." },
    ],
    progressTitle: "What you see: what is done and what is left",
    progressIntro: "Each week has twelve parts. You see the finished ones, the pending ones, every quiz result and the last day they studied.",
    progressAlt: "Teacher panel with the progress of an A2 student: two weeks finished, the third in progress, and quiz results",
    planTitle: "The next lesson comes from their mistakes",
    planIntro: "Every wrong answer is kept with the question, what the student answered and the right form. From there you get a summary, exercises built on their own sentences, conversation questions and the SpanishCue lessons on that topic.",
    planAlt: "Tab for preparing the next lesson: a summary of ser and estar mistakes, exercises with the student's sentences and conversation questions",
    exampleCaption: "Real screen of the teacher panel (in Spanish), with a made-up student.",
    weekTitle: "What your student does each week",
    weekIntro: "Between 60 and 150 minutes, in short sessions. Feedback is instant and says why.",
    week: ["Explanation, grammar and vocabulary on the topic.", "Pronunciation and listening with audio.", "A reading text with questions.", "Practice with feedback and a quiz at the end.", "Writing with a model and speaking with a recording.", "Cards to talk through with you in the next lesson."],
    weekAlt: "Week 2 of A1 as the student sees it, with the thirteen sections of the route",
    weekCaption: "The first week of every level is open:",
    samples,
    priceTitle: "What it costs",
    prices: [
      { name: "Free", what: `${FREE_PLAN_HOMEWORK_STUDENTS} students, with the sample weeks of their level, their progress and their mistakes. No card.` },
      { name: `First ${FREE_TRIAL_DAYS} days`, what: `everything open with just your email: up to ${TRIAL_EMAIL_HOMEWORK_STUDENTS} students (no limit with an account), all ${HOMEWORK_WEEKS} weeks of each level and the ${SITE_CLASS_COUNT} lessons to teach. Nothing is charged when it ends.` },
      { name: "PRO", what: `${monthly} a month or ${annual} a year, the same price with two students or thirty. It includes the ${SITE_CLASS_COUNT} lessons. Your first payment has a 30-day guarantee.` },
    ],
    plans: "See the plans",
    fitTitle: "Who it suits and who it does not",
    yes: { title: "It suits you if…", items: ["You teach Spanish to adults one to one.", "Your students ask for something to study between lessons.", "You want to start the lesson knowing what to review."] },
    no: { title: "It is not for you if…", items: ["You teach young children.", "You want to build your own exercises from scratch: these come ready-made.", "You need to mark essays online: writing and recordings stay on the student's device and you go over them in the lesson."] },
    faqTitle: "Frequently asked questions",
    faq: [
      { question: "Do my students need an account for the homework?", answer: "No. They open your link, pick a nickname and start. The link is personal: it is for one student, and you can revoke it at any time." },
      { question: "Do students pay anything?", answer: "No. Only the teacher pays, and PRO has no charge per student." },
      { question: "What is a good Spanish homework platform for private tutors with progress tracking?", answer: `SpanishCue does it with one link per student: ${HOMEWORK_WEEKS} weeks per level from A1 to C2, with progress, results and mistakes in the teacher's account. ${free}` },
      { question: "What happens to the progress if I leave PRO?", answer: "Progress is not deleted. On the free account your students keep the sample weeks, and the rest open again if you come back to PRO." },
      { question: "Does it work with Preply, italki or Zoom?", answer: "Yes. It is a link: paste it in the chat you already use with your student." },
    ],
  };
}

export const homeworkCopy = (locale: HomeworkLocale) => (locale === "es" ? es() : en());
