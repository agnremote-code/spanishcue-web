import { MATERIAL_ELE_PATH } from "./data";

/**
 * Dictados por nivel (2026-12-22). Teachers search «dictados en español para extranjeros», «dictado a1 español» or
 * «dictados cortos ELE» and the site had no page for them. Thirty original dictations, six per level from A1 to C1,
 * each written around one spelling problem of that level, with the pauses of the reading marked, the words worth a
 * warning and one task for after the correction. One URL per level owns the intent; the hub lists them.
 *
 * Rules of the texts: A1 is present tense only; every text is longer than any text of the level before; people,
 * places, companies and figures are invented (nothing reads as a real statistic); the instructions speak of «el
 * alumno», never to a class in «vosotros».
 */
export const DICTADOS_PATH = `${MATERIAL_ELE_PATH}/dictados`;
/** Production day of the family (UTC), for the visible date line, the WebPage schema, the sitemap and the feed. */
export const dictadosPublished = "2026-12-22";

export type DictadoLevel = "A1" | "A2" | "B1" | "B2" | "C1";
export type Dictado = {
  /** Anchor of the dictation on its level page. */
  slug: string;
  level: DictadoLevel;
  title: string;
  /** Kind of text, as a teacher names it: presentación, diálogo, correo, noticia… */
  kind: string;
  /** Spelling, punctuation and grammar the dictation practises. */
  practises: string;
  /**
   * The text: one string per paragraph, or per turn of a dialogue. Inside it, « / » separates the groups of words the
   * teacher reads in one breath; joined with spaces, the groups are the text the student must write.
   */
  paragraphs: string[];
  /** Before dictating: words or points worth a warning, each with its reason. */
  watch: [string, string][];
  /** One task for after the correction. */
  after: string;
};

export const dictados: Dictado[] = [
  /* ------------------------------------------------------------------ A1 */
  {
    slug: "me-llamo-hugo",
    level: "A1",
    title: "Me llamo Hugo",
    kind: "Presentación personal",
    practises: "la h muda (hola, Hugo, hospital, hablo), ll y ñ, y las mayúsculas de nombres y ciudades",
    paragraphs: ["Hola, me llamo Hugo. / Tengo veintiocho años / y soy de Sevilla. / Ahora vivo en Lisboa. / Soy enfermero / y trabajo en un hospital. / Hablo español y portugués. / Mañana tengo clase de inglés."],
    watch: [
      ["Hola, Hugo, hospital, hablo, ahora", "la h no suena, pero se escribe"],
      ["veintiocho", "los números hasta el treinta se escriben en una sola palabra"],
      ["español, portugués, inglés", "los idiomas van en minúscula; portugués e inglés llevan tilde"],
    ],
    after: "Cada alumno cambia los datos de Hugo por los suyos y lee su presentación a un compañero, que anota tres datos.",
  },
  {
    slug: "mi-familia",
    level: "A1",
    title: "Mi familia",
    kind: "Descripción",
    practises: "que y qui, gue y gui (pequeña, Miguel, Raquel, guitarra, Queso), y las comas de una aclaración",
    paragraphs: ["Mi familia es pequeña. / Mi padre se llama Miguel / y es mecánico. / Mi madre, Raquel, / trabaja en un colegio. / Tengo una hermana / que toca la guitarra. / Tenemos un gato gris / que se llama Queso."],
    watch: [
      ["Miguel, guitarra", "en gue y gui la u no suena"],
      ["pequeña, Raquel, que, Queso", "el sonido de la k delante de e o de i se escribe qu"],
      ["Mi madre, Raquel,", "el nombre que aclara va entre dos comas"],
    ],
    after: "El alumno dibuja su árbol familiar con cuatro personas y dice de cada una el nombre, la profesión y una afición.",
  },
  {
    slug: "mi-piso",
    level: "A1",
    title: "Mi piso",
    kind: "Descripción de una casa",
    practises: "b y v (vivo, nuevo, biblioteca, baño, ventana, balcón), hay y está, y la tilde de salón, habitación y balcón",
    paragraphs: ["Vivo en un piso nuevo / cerca de la biblioteca. / Hay dos habitaciones, / un baño y una cocina pequeña. / En el salón hay una ventana grande. / Mi habitación está al lado del baño. / Es un piso muy bonito, / pero no tiene balcón."],
    watch: [
      ["vivo, nuevo, ventana; biblioteca, baño, bonito, balcón", "b y v suenan igual en español: cada palabra se aprende con su letra"],
      ["hay", "con h y con y griega; no es «ahí»"],
      ["salón, habitación, balcón", "terminan en -n y se pronuncian con fuerza al final: llevan tilde"],
    ],
    after: "El alumno describe su casa en cinco frases con «hay» y «está»; su compañero dibuja el plano mientras escucha.",
  },
  {
    slug: "un-dia-normal",
    level: "A1",
    title: "Un día normal",
    kind: "Rutina diaria",
    practises: "c y z (empiezo, oficina, ejercicio, cine, ceno, diez, doce), las horas con letras y la h de hago",
    paragraphs: ["Me levanto a las siete y cuarto. / Desayuno café con leche / y empiezo a trabajar a las nueve. / A las dos como en la oficina. / Por la tarde hago ejercicio / o voy al cine. / Ceno a las diez / y me acuesto a las doce."],
    watch: [
      ["empiezo, diez; oficina, ejercicio, cine, ceno, doce", "z delante de a, o, u y al final de palabra; c delante de e, i"],
      ["hago", "con h, del verbo hacer"],
      ["a las siete y cuarto", "en un texto las horas se escriben con letras"],
    ],
    after: "El alumno escribe su día con cinco horas distintas y lo cuenta; el compañero anota las horas con cifras.",
  },
  {
    slug: "en-el-mercado",
    level: "A1",
    title: "En el mercado",
    kind: "Diálogo en una tienda",
    practises: "r y rr (arroz, barras, peras, naranjas, baratas), los signos de apertura y cierre de preguntas y exclamaciones, y la raya del diálogo",
    paragraphs: [
      "—Buenos días. / ¿Qué va a llevar hoy?",
      "—Quiero un kilo de arroz, / dos barras de pan / y medio kilo de peras.",
      "—¿Le pongo también naranjas? / Hoy están muy baratas.",
      "—Sí, tres naranjas, / por favor.",
      "—Son seis euros con treinta.",
      "—Aquí tiene. / ¡Gracias!",
    ],
    watch: [
      ["arroz, barras; peras, naranjas, baratas, euros", "rr entre vocales para el sonido fuerte; una sola r para el sonido suave"],
      ["¿Qué va a llevar hoy?, ¡Gracias!", "el signo de apertura es obligatorio, y qué lleva tilde porque pregunta"],
      ["—Buenos días", "cada persona que habla empieza con una raya, sin espacio después"],
    ],
    after: "En parejas, representan el diálogo con otros productos y otras cantidades; después lo escriben de memoria.",
  },
  {
    slug: "el-fin-de-semana",
    level: "A1",
    title: "El fin de semana",
    kind: "Tiempo libre",
    practises: "g y j (juego, gente, trabajo, Julia, elijo), los días de la semana en minúscula y la tilde de sábados, fútbol y después",
    paragraphs: ["Los sábados juego al fútbol / con gente del trabajo. / Después tomamos algo / en un bar de la plaza. / Los domingos visito a mi abuela Julia. / Ella prepara tortilla / y yo llevo el postre. / Por la noche leo / y elijo la ropa del lunes."],
    watch: [
      ["gente; juego, trabajo, Julia, elijo", "ge y je suenan igual: gente va con g; elijo va con j, aunque el infinitivo es elegir"],
      ["sábados, domingos, lunes", "los días de la semana van en minúscula"],
      ["sábados, fútbol, después", "las tres llevan tilde en la sílaba que suena más fuerte"],
    ],
    after: "El alumno escribe cuatro frases sobre su fin de semana y prepara tres preguntas para su compañero.",
  },

  /* ------------------------------------------------------------------ A2 */
  {
    slug: "ayer-fue-un-dia-largo",
    level: "A2",
    title: "Ayer fue un día largo",
    kind: "Relato en pasado",
    practises: "la tilde del pretérito indefinido (levanté, terminó, volví), las formas sin tilde fue y fui, y los cambios de llegué, empecé y almorcé",
    paragraphs: ["Ayer me levanté muy temprano / porque tenía una reunión. / Llegué a la oficina a las ocho / y empecé a preparar los papeles. / La reunión fue larga, / pero terminó bien. / Después almorcé con una compañera / y hablamos de las vacaciones. / Por la tarde fui al gimnasio / y volví a casa a las nueve."],
    watch: [
      ["levanté, terminó, volví", "las formas de «yo» y de «él, ella» llevan tilde en la última sílaba"],
      ["fue, fui", "tienen una sola sílaba: no llevan tilde"],
      ["llegué, empecé, almorcé", "la letra cambia para conservar el sonido: llegar, llegué; empezar, empecé"],
    ],
    after: "El alumno cuenta por escrito su día de ayer con seis verbos en indefinido y rodea todas las tildes.",
  },
  {
    slug: "cuando-era-pequena",
    level: "A2",
    title: "Cuando era pequeña",
    kind: "Recuerdo de la infancia",
    practises: "el pretérito imperfecto: -aba con b (pescaba, esperaba, llamaba), -ía con tilde (vivía, tenía, había) y la tilde de jugábamos y estábamos",
    paragraphs: ["Cuando era pequeña, / vivía en un pueblo de la costa. / Mi abuelo tenía una barca / y pescaba todas las mañanas. / Yo lo esperaba en la playa / con mi hermano. / Por las tardes jugábamos en la calle / hasta que mi madre nos llamaba para cenar. / No había internet, / pero nunca estábamos aburridos."],
    watch: [
      ["pescaba, esperaba, llamaba", "el imperfecto de los verbos en -ar se escribe siempre con b"],
      ["vivía, tenía, había", "la í lleva tilde en todas las personas"],
      ["jugábamos, estábamos", "la forma de «nosotros» lleva tilde en la a"],
    ],
    after: "El alumno escribe cinco frases sobre su infancia que empiezan por «Cuando era pequeño» o «Cuando era pequeña» y las compara con las de un compañero.",
  },
  {
    slug: "un-correo-a-lucia",
    level: "A2",
    title: "Un correo a Lucía",
    kind: "Correo a una amiga",
    practises: "la tilde de las palabras que preguntan, con signos de interrogación o sin ellos (cuándo, qué día, a qué hora), y la puntuación del saludo y la despedida",
    paragraphs: [
      "Hola, Lucía:",
      "Te escribo desde mi casa nueva. / Estoy muy contento / porque ya tengo piso en Bilbao. / Es pequeño, / pero tiene mucha luz.",
      "¿Cuándo vienes a visitarme? / Si quieres, / puedes venir el próximo fin de semana. / Dime qué día llegas / y a qué hora / para ir a buscarte a la estación.",
      "Un abrazo,",
      "Andrés",
    ],
    watch: [
      ["Hola, Lucía:", "coma después de «Hola» y dos puntos después del nombre"],
      ["Dime qué día llegas y a qué hora", "qué lleva tilde porque pregunta, aunque no haya signos de interrogación"],
      ["porque", "junto y sin tilde cuando explica la causa"],
    ],
    after: "El alumno responde al correo como Lucía: acepta la invitación, dice qué día llega y hace dos preguntas sobre Bilbao.",
  },
  {
    slug: "en-la-consulta",
    level: "A2",
    title: "En la consulta",
    kind: "Diálogo con una médica",
    practises: "la h de hacer y de haber (hace, he tenido), g y j (garganta, jarabe, mejora, jueves), b y v (fiebre, beba, vuelva) y la raya del diálogo",
    paragraphs: [
      "—Buenos días, doctora. / No me encuentro bien.",
      "—Cuénteme qué le pasa.",
      "—Me duele la garganta / desde hace tres días / y esta noche he tenido fiebre.",
      "—¿Ha tomado alguna medicina?",
      "—Solo una pastilla.",
      "—Tiene una infección. / Tome este jarabe después de las comidas / y beba mucha agua. / Si no mejora, / vuelva el jueves.",
    ],
    watch: [
      ["hace, he tenido, ha tomado", "las formas de hacer y de haber llevan h"],
      ["jarabe, mejora, jueves", "las tres se escriben con j, no con g"],
      ["beba, vuelva", "beber se escribe con dos b; volver, con dos v"],
    ],
    after: "En parejas, escriben otro diálogo en la consulta con un síntoma distinto y dos consejos con «tome», «beba» o «descanse».",
  },
  {
    slug: "tortilla-de-patatas",
    level: "A2",
    title: "Tortilla de patatas",
    kind: "Receta",
    practises: "ll (tortilla, cebolla), la h de hacer y de huevos, los imperativos con pronombre y tilde (córtalas, fríelas, échalo) y las comas de una lista",
    paragraphs: ["Para hacer una tortilla de patatas / necesitas cuatro huevos, / medio kilo de patatas, / una cebolla, aceite y sal. / Primero pela las patatas / y córtalas en trozos pequeños. / Fríelas con la cebolla / a fuego lento. / Después bate los huevos, / mezcla todo / y échalo en la sartén. / Para darle la vuelta, / usa un plato grande."],
    watch: [
      ["hacer, huevos; échalo", "hacer y huevo llevan h; echar, no"],
      ["córtalas, fríelas, échalo", "el pronombre va pegado al imperativo y la palabra lleva tilde"],
      ["cuatro huevos, medio kilo de patatas, una cebolla, aceite y sal", "coma entre los ingredientes, pero no delante de «y»"],
    ],
    after: "El alumno dicta a su compañero los ingredientes y tres pasos de una receta de su país.",
  },
  {
    slug: "un-viaje-a-andalucia",
    level: "A2",
    title: "Un viaje a Andalucía",
    kind: "Relato de un viaje",
    practises: "la mayúscula de los nombres de lugares (Andalucía, Sevilla, Córdoba, Granada), los indefinidos irregulares (estuvimos, fuimos, hizo) y b y v",
    paragraphs: ["El verano pasado / viajé con mi hermana a Andalucía. / Primero estuvimos tres días en Sevilla / y visitamos la catedral. / Después fuimos en tren a Córdoba / y a Granada. / Hizo mucho calor, / pero comimos muy bien / y conocimos a gente simpática. / Volvimos a casa cansadas / y con ganas de repetir."],
    watch: [
      ["Andalucía, Sevilla, Córdoba, Granada", "los nombres de regiones y ciudades empiezan con mayúscula; Andalucía y Córdoba llevan tilde"],
      ["estuvimos, hizo", "estuvimos se escribe con v; hizo, con h y con z"],
      ["verano", "las estaciones del año van en minúscula"],
    ],
    after: "El alumno escribe seis frases sobre un viaje real: adónde fue, con quién, qué visitó y qué tiempo hizo.",
  },

  /* ------------------------------------------------------------------ B1 */
  {
    slug: "una-reclamacion",
    level: "B1",
    title: "Una reclamación",
    kind: "Carta formal",
    practises: "las palabras esdrújulas (teléfono, página, rápido, número, próximos), las terminadas en -ción y las fórmulas de una carta formal",
    paragraphs: [
      "Estimados señores:",
      "Les escribo para presentar una reclamación. / El lunes pasado compré un teléfono / en su página web. / El paquete llegó rápido, / pero la pantalla estaba rota / y el cargador no funcionaba. / He llamado tres veces / al número de atención al cliente / y nadie me ha dado una solución.",
      "Les pido que me envíen otro teléfono / o que me devuelvan el dinero / en los próximos días.",
      "Atentamente,",
      "Marta Ríos",
    ],
    watch: [
      ["teléfono, página, rápido, número, próximos", "la sílaba fuerte es la antepenúltima: llevan tilde siempre"],
      ["reclamación, atención, solución", "las palabras en -ción llevan tilde en singular y la pierden en plural: reclamaciones"],
      ["Estimados señores:", "el saludo de una carta termina con dos puntos, no con coma"],
    ],
    after: "El alumno escribe la respuesta de la empresa en cinco líneas: se disculpa, explica qué pasó y propone una solución.",
  },
  {
    slug: "dormir-mejor",
    level: "B1",
    title: "Dormir mejor",
    kind: "Consejos de salud",
    practises: "los hiatos con tilde (días, mediodía, todavía), las tildes que más se olvidan (médico, móvil, café, quizá) y el subjuntivo para aconsejar",
    paragraphs: ["Si duermes mal, / los médicos recomiendan cambiar algunas costumbres. / Es importante que te acuestes / todos los días a la misma hora / y que no uses el móvil en la cama. / Evita el café después del mediodía / y cena poco. / También ayuda hacer deporte, / pero no por la noche. / Si pasan varias semanas / y todavía no descansas bien, / pide cita con tu médico: / quizá necesites un tratamiento."],
    watch: [
      ["días, mediodía, todavía", "la í suena fuerte delante de la a y forma otra sílaba: lleva tilde"],
      ["médicos, móvil, café, también, quizá", "tildes que se olvidan con frecuencia"],
      ["que te acuestes, que no uses, quizá necesites", "presente de subjuntivo después de «es importante que» y de «quizá»"],
    ],
    after: "En parejas, escriben cinco consejos más para dormir bien con «es importante que», «te recomiendo que» o el imperativo.",
  },
  {
    slug: "el-puente-viejo",
    level: "B1",
    title: "El puente viejo",
    kind: "Noticia local",
    practises: "porque y por qué, la tilde del futuro (cerrará, cambiarán, volverá), los días y los meses en minúscula, y b y v",
    paragraphs: ["El puente viejo de la ciudad se cerrará / a partir del lunes 3 de marzo. / Según la alcaldesa, / las obras son necesarias / porque la estructura tiene más de cien años. / Muchos vecinos no entienden / por qué no se hicieron en verano, / cuando hay menos tráfico. / Los autobuses cambiarán de ruta / durante seis meses / y los comerciantes temen perder clientes. / El puente volverá a abrirse en septiembre, / si no hay retrasos."],
    watch: [
      ["porque; por qué", "porque explica la causa; por qué pregunta, también cuando no hay signos de interrogación"],
      ["cerrará, cambiarán, volverá", "el futuro lleva tilde en todas las personas menos en «nosotros»"],
      ["lunes 3 de marzo, septiembre", "días y meses en minúscula; el día del mes se escribe con cifra"],
    ],
    after: "El alumno escribe la carta de un vecino al periódico: está a favor o en contra de las obras y da dos razones.",
  },
  {
    slug: "el-paraguas-perdido",
    level: "B1",
    title: "El paraguas perdido",
    kind: "Diálogo en casa",
    practises: "la tilde que distingue palabras: tú y tu, mí y mi, él y el, té y te, sí y si, sé, más, y dónde y cuándo cuando preguntan",
    paragraphs: [
      "—Oye, ¿tú has visto mi paraguas negro?",
      "—No sé dónde está. / Pregúntale a tu hermano.",
      "—Ya le pregunté a él / y dice que no lo ha tocado.",
      "—Pues a mí no me mires. / Si quieres, / te ayudo a buscarlo / después de tomarme el té.",
      "—Sí, por favor. / No quiero mojarme más.",
      "—Intenta recordar cuándo lo usaste / por última vez.",
      "—Creo que el martes, / cuando fui a casa de Inés.",
    ],
    watch: [
      ["tú, tu; mí, mi; él, el", "con tilde son pronombres (tú has visto, a mí, a él); sin tilde acompañan a un nombre (tu hermano, mi paraguas, el martes)"],
      ["sé, té, sí, más", "sé del verbo saber, té para beber, sí para afirmar y más de cantidad"],
      ["dónde, cuándo; cuando", "llevan tilde si preguntan, también dentro de otra frase; en «cuando fui» no hay pregunta"],
    ],
    after: "El alumno escribe seis frases, cada una con una pareja: tú y tu, mí y mi, él y el, sé y se, sí y si, té y te.",
  },
  {
    slug: "el-tiempo-de-manana",
    level: "B1",
    title: "El tiempo de mañana",
    kind: "Pronóstico del tiempo",
    practises: "el futuro con tilde (habrá, lloverá, estará, seguirá, soplará), b y v, y los puntos cardinales en minúscula",
    paragraphs: ["Mañana habrá un cambio importante en el tiempo. / Por la mañana lloverá en el norte / y las temperaturas bajarán cinco grados. / En el centro el cielo estará cubierto, / pero no se esperan tormentas. / En el sur seguirá el calor / y los termómetros llegarán a los treinta grados. / El viento soplará con fuerza en la costa, / así que se recomienda precaución / a quienes viajen en barco. / El fin de semana volverá el sol / a todo el país."],
    watch: [
      ["habrá, lloverá, estará, seguirá, soplará, volverá", "el futuro lleva tilde en la última sílaba"],
      ["habrá, cubierto, barco; lloverá, viento, volverá, viajen", "haber, cubrir y barco se escriben con b; llover, viento, volver y viajar, con v"],
      ["norte, sur, centro", "los puntos cardinales van en minúscula"],
    ],
    after: "El alumno escribe el pronóstico de su ciudad para el fin de semana con seis verbos en futuro y lo lee como en la radio.",
  },
  {
    slug: "un-mensaje-para-daniel",
    level: "B1",
    title: "Un mensaje para Daniel",
    kind: "Nota con un recado",
    practises: "la h de haber (ha llamado, has hablado, he dicho) frente a la preposición a, «ti» sin tilde y el estilo indirecto",
    paragraphs: [
      "Daniel, ha llamado tu jefa. / Dice que la reunión de mañana / se ha cambiado a las once / y que tienes que llevar el informe impreso. / También me ha preguntado / si has hablado ya con el cliente de Valencia. / Le he dicho que no lo sabía / y que la llamarías esta tarde.",
      "Por cierto, / ha llegado un paquete para ti: / lo he dejado encima de tu mesa.",
      "Hasta luego.",
    ],
    watch: [
      ["ha llamado, has hablado, he dicho", "ha, has y he, del verbo haber, llevan h; la preposición «a» no la lleva"],
      ["para ti", "ti nunca lleva tilde, aunque mí y sí la lleven"],
      ["Dice que…, me ha preguntado si…, le he dicho que…", "así se cuentan las palabras de otra persona"],
    ],
    after: "El alumno pasa el recado a estilo directo: escribe la conversación por teléfono con la jefa de Daniel.",
  },

  /* ------------------------------------------------------------------ B2 */
  {
    slug: "a-ver-si-se-arregla",
    level: "B2",
    title: "A ver si se arregla",
    kind: "Mensaje sobre un piso alquilado",
    practises: "las palabras que suenan igual: a ver y haber, hecho y echo, vaya y valla, hay y ahí, tuvo y tubo",
    paragraphs: ["Ayer vino Sergio a ver el piso / y me dijo que debe de haber / un error en el contrato. / No creo que el dueño / lo haya hecho a propósito, / pero conviene revisarlo. / Yo siempre echo un vistazo a la letra pequeña, / y esta vez no lo hice. / ¡Vaya despiste! / Además, hay que arreglar la valla del jardín, / porque por ahí se cuelan los gatos del vecino. / Sergio tuvo un problema parecido / con un tubo de la cocina / y dice que repararlo no fue caro. / A ver si el dueño / se hace cargo de todo."],
    watch: [
      ["a ver; haber", "a ver es mirar o «veamos»; haber es el verbo: debe de haber un error"],
      ["haya hecho; echo un vistazo", "hecho, de hacer, lleva h; echo, de echar, no"],
      ["vaya, valla; hay, ahí; tuvo, tubo", "vaya es de ir o una exclamación y valla es una cerca; hay es de haber y ahí indica lugar; tuvo es de tener y tubo es un cilindro"],
    ],
    after: "El alumno inventa una frase con cada pareja de palabras que suenan igual y se las dicta a un compañero.",
  },
  {
    slug: "trabajar-desde-casa",
    level: "B2",
    title: "Trabajar desde casa",
    kind: "Texto de opinión",
    practises: "los conectores y la coma que los sigue (sin embargo, por un lado, es decir, en definitiva), el punto y coma y los dos puntos",
    paragraphs: ["El teletrabajo tiene ventajas evidentes: / se ahorra tiempo en el transporte / y se organiza mejor la jornada. / Sin embargo, / no todo el mundo lo vive / de la misma manera. / Por un lado, / hay quien rinde más en casa; / por otro, / muchas personas echan de menos a sus compañeros / y acaban trabajando más horas. / Es decir, / la libertad tiene un precio. / Por eso, / cada vez más empresas / combinan días en la oficina / con días a distancia. / En definitiva, / no existe una fórmula válida para todos."],
    watch: [
      ["Sin embargo, Por un lado, Es decir, Por eso, En definitiva", "detrás del conector va una coma"],
      ["hay quien rinde más en casa; por otro,", "el punto y coma separa dos ideas largas que se oponen"],
      ["ahorra, hay, horas; echan", "ahorrar, haber y hora llevan h; echar de menos, no"],
    ],
    after: "El alumno escribe un párrafo de opinión de ochenta palabras sobre el teletrabajo con cuatro conectores del dictado.",
  },
  {
    slug: "el-club-de-lectura",
    level: "B2",
    title: "El club de lectura",
    kind: "Crónica de barrio",
    practises: "los hiatos con tilde en los verbos (reúne, prohíbe, envía, confía, continúa, amplía, actúa, evalúa) y en los nombres (guía, cafetería)",
    paragraphs: ["El club de lectura del barrio / se reúne el primer jueves de cada mes. / La coordinadora envía antes una guía / con preguntas sobre el libro / y confía en que todos lo lean. / No se prohíbe opinar sin haberlo terminado, / pero se nota enseguida. / Cada sesión continúa en la cafetería de al lado, / donde la conversación se amplía / a películas, viajes y recuerdos. / Quien actúa como moderador / evalúa al final cómo ha ido el debate / y propone el título siguiente. / Así, el grupo no deja de crecer."],
    watch: [
      ["reúne, prohíbe", "la i y la u fuertes llevan tilde aunque haya una h entre las dos vocales"],
      ["envía, confía, amplía, continúa, actúa, evalúa", "la í y la ú suenan fuertes junto a otra vocal: siempre con tilde"],
      ["guía, cafetería; cómo ha ido", "el mismo caso en los nombres; cómo lleva tilde porque pregunta dentro de la frase"],
    ],
    after: "El alumno conjuga en presente reunir, prohibir, enviar y continuar, y escribe una frase con cada verbo sobre un grupo al que pertenece.",
  },
  {
    slug: "el-informe-de-los-comerciantes",
    level: "B2",
    title: "El informe de los comerciantes",
    kind: "Noticia con cifras",
    practises: "las mayúsculas de las instituciones y la minúscula de los cargos, las cifras y los porcentajes con letras, y las comas de una aclaración",
    paragraphs: ["Según el informe anual / de la Asociación de Comerciantes de Valdehoyos, / las tiendas del centro de la ciudad / vendieron un ocho por ciento menos / que el año anterior. / El documento, / presentado ayer ante la prensa, / señala que tres de cada diez clientes / compran ya por internet. / En cambio, / crecen las ventas en los mercados de barrio. / La portavoz de la asociación / pidió al concejal de Comercio / más aparcamiento / y horarios más amplios, / y recordó que en diciembre / se decide buena parte del año."],
    watch: [
      ["Asociación de Comerciantes de Valdehoyos", "el nombre de una institución lleva mayúscula en sus palabras importantes; «la asociación», sola, va en minúscula"],
      ["portavoz, concejal de Comercio", "los cargos van en minúscula; el área de la que se ocupan, en mayúscula"],
      ["un ocho por ciento, tres de cada diez", "en un dictado las cifras se escriben con letras; internet y diciembre van en minúscula"],
    ],
    after: "El alumno resume la noticia en dos frases y le pone un titular de menos de diez palabras.",
  },
  {
    slug: "una-oferta-de-trabajo",
    level: "B2",
    title: "Una oferta de trabajo",
    kind: "Reflexión personal",
    practises: "los adverbios en -mente con tilde y sin ella (lógicamente, prácticamente, seguramente), sino y si no, y «solo» sin tilde",
    paragraphs: ["Sinceramente, / no esperaba que me ofrecieran el puesto. / Me lo comunicaron ayer por teléfono / y, lógicamente, / solicité unos días para pensarlo. / No se trata solo del sueldo, / sino de cambiar de ciudad / y de empezar prácticamente de cero en otra empresa. / Si no acepto, / seguramente me arrepentiré dentro de unos años; / si acepto, / tendré que despedirme de mucha gente. / Mi hermana mayor opina / que debo decidir tranquilamente, / sin escuchar a nadie. / Probablemente tenga razón. / Últimamente duermo poco, / pero sé que, / pase lo que pase, / saldré adelante."],
    watch: [
      ["lógicamente, prácticamente, últimamente", "el adverbio en -mente conserva la tilde del adjetivo: lógica, práctica, última"],
      ["sinceramente, seguramente, tranquilamente, probablemente", "si el adjetivo no lleva tilde, el adverbio tampoco"],
      ["sino; si no", "sino corrige lo anterior (no se trata solo de… sino de…); si no introduce una condición negativa"],
    ],
    after: "El alumno escribe qué haría en el lugar de la narradora y por qué, con tres adverbios en -mente y una frase con «sino».",
  },
  {
    slug: "la-entrevista",
    level: "B2",
    title: "La entrevista",
    kind: "Diálogo con narrador",
    practises: "la raya del diálogo y la del narrador, por qué y porque, y la tilde del condicional (haría, preguntaría, buscaría, podría)",
    paragraphs: [
      "—Cuénteme por qué quiere trabajar con nosotros / —dijo la directora / sin levantar la vista del currículum.",
      "—Porque llevo años siguiendo sus proyectos / —respondió Elena— / y creo que puedo aportar experiencia y nuevas ideas.",
      "—Imagine que un cliente rechaza su propuesta. / Dígame qué haría.",
      "—Le preguntaría qué es lo que no le convence / y buscaría otra solución.",
      "La directora sonrió por primera vez / y cerró la carpeta.",
      "—Hasta ahora nadie me había contestado eso / —admitió—. / Explíqueme cuándo podría empezar.",
      "—Mañana mismo, / si hiciera falta.",
    ],
    watch: [
      ["—dijo la directora; —respondió Elena—", "el comentario del narrador va entre rayas pegadas a sus palabras; si después el personaje no sigue hablando, la segunda raya no se escribe"],
      ["por qué; porque", "por qué en la pregunta, directa o dentro de otra frase; porque en la respuesta"],
      ["haría, preguntaría, buscaría, podría", "el condicional lleva tilde en la í en todas las personas"],
    ],
    after: "En parejas, continúan la entrevista con cuatro intervenciones más y la escriben con todas las rayas en su sitio.",
  },

  /* ------------------------------------------------------------------ C1 */
  {
    slug: "la-memoria-de-las-ciudades",
    level: "C1",
    title: "La memoria de las ciudades",
    kind: "Fragmento de ensayo",
    practises: "la puntuación de las aclaraciones (comas y rayas), el punto y coma, y los dos puntos delante de una enumeración y de una conclusión",
    paragraphs: ["Las ciudades, / como las personas, / tienen memoria; / lo que ocurre es que la guardan / en lugares insospechados. / No está solo en los museos / ni en las placas de bronce / —que casi nadie lee—, / sino en el trazado de una calle, / en el nombre de un mercado / o en la costumbre de cerrar a mediodía. / Quien pasea con atención / descubre capas superpuestas: / la muralla que hoy sostiene un bar, / el convento convertido en biblioteca, / la fábrica que ahora aloja estudios de diseño. / Derribar un edificio, / por tanto, / no es únicamente una decisión urbanística: / equivale a arrancar una página / de un libro que seguimos escribiendo entre todos."],
    watch: [
      ["Las ciudades, como las personas, tienen memoria;", "la aclaración va entre comas y el punto y coma separa las dos mitades de la idea"],
      ["—que casi nadie lee—,", "las rayas encierran el comentario; la coma de la frase se escribe después de la raya de cierre"],
      ["capas superpuestas: la muralla…", "los dos puntos anuncian la enumeración y, al final del texto, la conclusión"],
    ],
    after: "El alumno escribe, con la misma puntuación, un párrafo de cien palabras sobre un lugar de su ciudad que guarda memoria.",
  },
  {
    slug: "nadie-sabe-por-que",
    level: "C1",
    title: "Nadie sabe por qué",
    kind: "Comentario sobre una dimisión",
    practises: "porqué, porque, por qué y por que; aún y aun; sino y si no; y la conjunción conque",
    paragraphs: ["Nadie me ha explicado todavía / el verdadero porqué de su dimisión. / Unos dicen que se fue porque estaba agotado; / otros se preguntan por qué no avisó antes. / Yo, / que aún conservo sus mensajes, / sospecho que el motivo por que luchaba / había dejado de tener sentido. / Aun así, / me cuesta entenderlo: / ni aun en los peores momentos del proyecto / se quejó. / Hay quien sostiene / que no dimitió por cansancio, / sino por coherencia, / y que, / si no lo hubiera hecho, / se lo habría reprochado siempre. / Sea como sea, / aún no han encontrado a nadie / que ocupe su lugar, / conque el debate sigue abierto en la oficina."],
    watch: [
      ["el porqué; porque; por qué; por que", "el porqué es un nombre (el motivo); porque da la causa; por qué pregunta; por que equivale a «por el que»"],
      ["aún; aun", "aún equivale a todavía; aun equivale a incluso o a siquiera: aun así, ni aun"],
      ["sino; si no; conque", "sino corrige lo anterior; si no pone una condición; conque equivale a «así que»"],
    ],
    after: "El alumno explica con sus palabras por qué cree que dimitió esa persona y usa, al menos una vez, porqué, por qué y porque.",
  },
  {
    slug: "la-exposicion",
    level: "C1",
    title: "La exposición",
    kind: "Crítica de arte",
    practises: "la h intercalada (exhibición, exhaustiva, cohesión, ahínco, vehemencia), ex- y es- (excepción, espléndido, espontaneidad) y sc (adolescencia, consciente, fascinante)",
    paragraphs: ["La exposición que se inaugura hoy en el museo / no es una exhibición más. / Tras una investigación exhaustiva, / la comisaria ha reunido obras / que el artista realizó en su adolescencia, / cuando aún no era consciente de su talento. / Los críticos más escépticos / reconocen ahora que el conjunto es espléndido / y que posee una cohesión extraordinaria. / Resulta fascinante observar / con qué ahínco deshacía y rehacía cada boceto, / convencido de que la espontaneidad / también exige disciplina. / Hay, / sin embargo, / una excepción: / un autorretrato inacabado, / de una vehemencia casi excesiva, / que nadie se atreve a interpretar / y que constituye, / quizá, / la pieza más inquietante de la sala."],
    watch: [
      ["exhibición, exhaustiva, cohesión, ahínco, vehemencia, deshacía, rehacía", "la h en medio de la palabra no suena: se recuerda por la familia (hacer, deshacer, rehacer)"],
      ["exposición, excepción, excesiva, extraordinaria; escépticos, espléndido, espontaneidad", "unas empiezan por ex- y otras por es-: espléndido y espontáneo nunca llevan x"],
      ["adolescencia, consciente, fascinante, disciplina", "se escriben con sc delante de e o de i"],
    ],
    after: "El alumno escribe la reseña de una exposición, un concierto o una película que haya visto, con ocho palabras del dictado.",
  },
  {
    slug: "los-refranes-de-mi-abuela",
    level: "C1",
    title: "Los refranes de mi abuela",
    kind: "Recuerdo con refranes",
    practises: "las comillas de las citas y el punto que las sigue, la mayúscula después de los dos puntos, y la tilde de llegábamos y repitiéndolas",
    paragraphs: ["Mi abuela resolvía cualquier discusión con un refrán. / Si alguien presumía de sus planes, / murmuraba: / «Del dicho al hecho hay mucho trecho». / Si llegábamos tarde, / nos recibía con un / «A quien madruga, Dios le ayuda», / aunque ella misma se levantaba a las diez. / Cuando me quejaba de un compañero, / sentenciaba que / «quien a hierro mata, a hierro muere», / y yo me quedaba sin saber / si me daba la razón / o me la quitaba. / Con los años he comprendido / que aquellas frases no pretendían convencer a nadie: / eran su manera de zanjar el asunto / sin levantar la voz. / Hoy, / cuando no sé qué decir, / me sorprendo repitiéndolas."],
    watch: [
      ["«Del dicho al hecho hay mucho trecho».", "el refrán va entre comillas y el punto se escribe después de las comillas de cierre"],
      ["murmuraba: «Del dicho…»", "después de los dos puntos, la cita empieza con mayúscula"],
      ["llegábamos, repitiéndolas", "la sílaba fuerte está antes de la penúltima: llevan tilde siempre"],
    ],
    after: "Cada alumno explica uno de los tres refranes con un ejemplo de su vida y traduce un refrán de su lengua.",
  },
  {
    slug: "nota-de-prensa",
    level: "C1",
    title: "Nota de prensa",
    kind: "Texto periodístico con siglas",
    practises: "las siglas (ONG, UE), los acrónimos en minúscula (pymes), los números romanos (IV) y las mayúsculas de instituciones y congresos",
    paragraphs: ["La ONG Tierra Abierta / y la Universidad de Valdehoyos / firmaron ayer un convenio de colaboración / para estudiar el impacto de la sequía / en los cultivos de la comarca. / El proyecto, / financiado en parte con fondos de la UE, / durará tres años / y dará empleo a quince investigadores. / Según la rectora, / se trata de una iniciativa pionera / que implicará también a las pymes agrícolas / y a los ayuntamientos de la zona. / Los primeros resultados / se presentarán en el IV Congreso Nacional del Agua, / previsto para el próximo otoño. / Las organizaciones ecologistas / han acogido el acuerdo con cautela / y reclaman / que los datos se publiquen íntegramente."],
    watch: [
      ["ONG, UE", "las siglas se escriben con mayúsculas, sin puntos y sin -s de plural: las ONG"],
      ["pymes", "los acrónimos que ya son palabras comunes van en minúscula"],
      ["IV Congreso Nacional del Agua", "se lee «cuarto congreso»: el número se escribe con números romanos y el nombre del congreso lleva mayúsculas"],
    ],
    after: "El alumno convierte la nota de prensa en una noticia de radio de treinta segundos y la lee en voz alta.",
  },
  {
    slug: "la-casa-del-acantilado",
    level: "C1",
    title: "La casa del acantilado",
    kind: "Fragmento narrativo",
    practises: "b y v (había, llovido, subía, cubierto, avanzaba, volvería, verja), g y j, la h, y la puntuación de las frases largas",
    paragraphs: ["Había llovido toda la noche / y, / cuando por fin amaneció, / el camino que subía hasta la casa del acantilado / estaba cubierto de barro. / Julia avanzaba despacio, / sujetando contra el pecho / la carta que le habían entregado en el pueblo / y que no se había atrevido a abrir. / Sabía que, / fuera cual fuera su contenido, / nada volvería a ser igual: / si su padre había vendido la casa, / tendría que vaciarla antes del invierno; / si no lo había hecho, / le correspondería a ella decidir / qué hacer con aquellas paredes / que guardaban, / como un cofre viejo, / los veranos de su infancia. / Se detuvo ante la verja, / respiró hondo / y rasgó el sobre."],
    watch: [
      ["había llovido, subía, cubierto; avanzaba, volvería, verja", "haber, subir y cubrir se escriben con b; llover, avanzar, volver y verja, con v"],
      ["Sabía que, fuera cual fuera su contenido, nada volvería a ser igual:", "la aclaración va entre comas y los dos puntos anuncian la explicación"],
      ["había vendido; tendría, correspondería", "tilde en la í del imperfecto y del condicional"],
    ],
    after: "El alumno escribe el final del relato en ochenta palabras: qué decía la carta y qué decide Julia.",
  },
];

/* -------------------------------------------------------------- Helpers */
export const DICTADO_LEVELS: DictadoLevel[] = ["A1", "A2", "B1", "B2", "C1"];
export const dictadosForLevel = (level: string) => dictados.filter((item) => item.level === level);
/** The groups of each paragraph, as the teacher reads them. */
export const dictadoGroups = (item: Dictado) => item.paragraphs.map((paragraph) => paragraph.split(" / "));
/** The text the student must write, one string per paragraph. */
export const dictadoText = (item: Dictado) => dictadoGroups(item).map((groups) => groups.join(" "));
export const dictadoWords = (item: Dictado) => dictadoText(item).join(" ").split(/\s+/).filter(Boolean).length;
/** How many times the teacher stops: one per group. */
export const dictadoPauses = (item: Dictado) => dictadoGroups(item).reduce((sum, groups) => sum + groups.length, 0);
export const dictadoLevelPath = (level: string) => `${DICTADOS_PATH}/${level.toLowerCase()}`;
export const dictadoPath = (item: Dictado) => `${dictadoLevelPath(item.level)}#${item.slug}`;
/** Shortest and longest dictation of a level, in words: the range a teacher reads in the title and the table. */
export function dictadoRange(level: string): [number, number] {
  const counts = dictadosForLevel(level).map(dictadoWords);
  return [Math.min(...counts), Math.max(...counts)];
}

const SIGN_NAMES: [string, string][] = [[",", "coma"], [":", "dos puntos"], [";", "punto y coma"], ["¿", "signos de interrogación"], ["¡", "signos de exclamación"], ["—", "raya"], ["«", "comillas"]];
/** The signs, besides the full stop, that the dictations of a level contain: the ones the class must know by name. */
export function dictadoSigns(level: string): string[] {
  const text = dictadosForLevel(level).flatMap(dictadoText).join(" ");
  return SIGN_NAMES.filter(([sign]) => text.includes(sign)).map(([, name]) => name);
}

/* ------------------------------------------------- Punctuation and code */
/** How each sign is said aloud in a dictation, in the order a class meets them. */
export const signosDictado: { sign: string; name: string; example: string }[] = [
  { sign: ".", name: "punto y seguido", example: "La frase termina y el texto sigue en la misma línea." },
  { sign: ".", name: "punto y aparte", example: "Termina el párrafo: el texto sigue en la línea siguiente." },
  { sign: ".", name: "punto final", example: "Termina el dictado." },
  { sign: ",", name: "coma", example: "Hola, me llamo Hugo." },
  { sign: ":", name: "dos puntos", example: "Hola, Lucía:" },
  { sign: ";", name: "punto y coma", example: "Hay quien rinde más en casa; por otro…" },
  { sign: "¿ ?", name: "se abre interrogación, se cierra interrogación", example: "¿Cuándo vienes a visitarme?" },
  { sign: "¡ !", name: "se abre exclamación, se cierra exclamación", example: "¡Gracias!" },
  { sign: "—", name: "raya", example: "—Buenos días." },
  { sign: "« »", name: "se abren comillas, se cierran comillas", example: "«Del dicho al hecho hay mucho trecho»." },
  { sign: "…", name: "puntos suspensivos", example: "No sé…" },
  { sign: "( )", name: "se abre paréntesis, se cierra paréntesis", example: "Sevilla (España)" },
];

/** Marks for correcting a dictation: the teacher writes the letter in the margin and the student finds the mistake. */
export const codigoCorreccion: { mark: string; means: string; example: string }[] = [
  { mark: "O", means: "Ortografía: una letra por otra", example: "«bolver» por volver" },
  { mark: "T", means: "Tilde: falta o sobra", example: "«dia» por día; «fué» por fue" },
  { mark: "M", means: "Mayúscula o minúscula", example: "«Lunes» por lunes; «sevilla» por Sevilla" },
  { mark: "P", means: "Puntuación: falta o sobra un signo", example: "«Hola Lucía» por Hola, Lucía:" },
  { mark: "S", means: "Separación: palabras mal unidas o mal separadas", example: "«aver» por a ver; «por que» por porque" },
  { mark: "F", means: "Falta una palabra o un grupo de palabras", example: "El alumno no oyó o no entendió" },
];

/** Six ways of dictating, from the most guided to the freest, each with the level where it works best. */
export const tiposDictado: { name: string; level: DictadoLevel; how: string }[] = [
  { name: "Dictado con huecos", level: "A1", how: "Reparte el texto con ocho palabras borradas y dicta el texto completo: el alumno solo escribe las que faltan. Sirve para empezar sin miedo." },
  { name: "Dictado en parejas", level: "A2", how: "Cada alumno recibe la mitad de las frases y se las dicta al otro, por turnos, hasta completar el texto. Los dos practican la pronunciación y la escritura." },
  { name: "Dictado a la carrera", level: "B1", how: "Pega el texto en la pared, lejos de las mesas. Un alumno de cada pareja va hasta el texto, memoriza un grupo de palabras, vuelve y se lo dicta al otro. A mitad del texto cambian los papeles." },
  { name: "Dictogloss", level: "B2", how: "Lee el texto dos veces a velocidad normal. Los alumnos solo toman notas y después reconstruyen el texto en parejas, con sus palabras, antes de compararlo con el original." },
  { name: "Dictado de puntuación", level: "C1", how: "Reparte el texto impreso sin signos de puntuación ni mayúsculas y léelo con su entonación natural. Los alumnos solo colocan los signos y después, en parejas, justifican cada uno antes de ver el original." },
  { name: "Autodictado", level: "A2", how: "El alumno lee una frase, la tapa, la escribe de memoria y la comprueba. Es la variante para casa o para el alumno que termina antes." },
];

/* ---------------------------------------------------------------- Pages */
type Faq = { question: string; answer: string };
export type DictadoLevelPage = {
  level: DictadoLevel;
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  /** Literal answer under the H1, under 40 words. */
  answer: string;
  /** What a student of the level can write from dictation, in a teacher's words. */
  writes: string;
  /** Spelling and grammar the six dictations stay within. */
  focus: string;
  /** How to read aloud at this level: speed, repetitions and whether the signs are dictated. */
  how: string;
  /** The variant of the hub's list that suits this level. */
  variant: { name: string; how: string };
  /** Class time of one dictation with its correction. */
  minutes: string;
  items: Dictado[];
  faq: Faq[];
};

const levelCopy: Record<DictadoLevel, { summary: string; writes: string; focus: string; how: string; minutes: string }> = {
  A1: {
    summary: "una presentación, la familia, el piso, la rutina, un diálogo en el mercado y el fin de semana",
    writes: "En A1 el alumno escribe al dictado frases cortas con palabras conocidas si el profesor lee despacio, repite cada grupo de palabras y deletrea los nombres propios.",
    focus: "Solo presente de indicativo. Ortografía básica: la h muda, que y qui, gue y gui, b y v, c y z, r y rr, g y j, y los signos de apertura ¿ y ¡.",
    how: "Lee cada grupo de palabras dos veces, nombra los signos de puntuación («coma», «punto») y deletrea los nombres propios.",
    minutes: "10 minutos",
  },
  A2: {
    summary: "un relato, un recuerdo de la infancia, un correo, un diálogo en la consulta, una receta y un viaje",
    writes: "En A2 el alumno escribe al dictado textos breves sobre la vida diaria y ya reconoce las formas de los pasados, aunque duda con las tildes y con las letras que no suenan.",
    focus: "Pretérito indefinido, imperfecto y perfecto, e imperativo. Ortografía: la tilde de los pasados y de las palabras que preguntan, la h de haber y de hacer, ll, y las mayúsculas de los nombres de lugares.",
    how: "Lee cada grupo de palabras dos veces y nombra los signos de puntuación. Ya no hace falta deletrear.",
    minutes: "10 a 12 minutos",
  },
  B1: {
    summary: "una reclamación, unos consejos de salud, una noticia local, un diálogo, el pronóstico del tiempo y un recado",
    writes: "En B1 el alumno sigue un dictado a ritmo pausado pero natural y escribe sin ayuda las palabras frecuentes. Los errores se concentran en las tildes y en las palabras que suenan igual.",
    focus: "Futuro, presente de subjuntivo y estilo indirecto. Ortografía: las esdrújulas, los hiatos con tilde, la tilde que distingue palabras (tú y tu, él y el, sé y se), porque y por qué, y la h de haber.",
    how: "Lee cada grupo de palabras una vez, con una repetición si la piden, y nombra solo los signos menos habituales: dos puntos, raya y punto y coma.",
    minutes: "12 a 15 minutos",
  },
  B2: {
    summary: "palabras que suenan igual, un texto de opinión, una crónica, una noticia con cifras, una reflexión y una entrevista",
    writes: "En B2 el alumno escribe al dictado textos de opinión e informativos a velocidad casi natural. Queda por afinar la puntuación y la ortografía de las palabras que suenan igual.",
    focus: "Imperfecto de subjuntivo, condicional y conectores. Ortografía: a ver y haber, hecho y echo, vaya y valla; los hiatos en los verbos (reúne, prohíbe, continúa); los adverbios en -mente; sino y si no; las mayúsculas y la raya del diálogo.",
    how: "Lee cada grupo de palabras una sola vez, a velocidad natural, y no nombres los signos: el alumno decide la puntuación por la entonación y las pausas.",
    minutes: "15 minutos",
  },
  C1: {
    summary: "un ensayo, un comentario, una crítica de arte, un recuerdo con refranes, una nota de prensa y un relato",
    writes: "En C1 el alumno escribe casi sin errores textos largos y complejos. El dictado sirve para pulir la puntuación de las frases largas y las dudas de ortografía que también tienen los hablantes nativos.",
    focus: "Frases largas con subordinadas, léxico culto y registros distintos. Ortografía: porqué, porque, por qué y por que; aun y aún; la h intercalada, ex- y es-, sc; las comillas, las rayas, el punto y coma, las siglas y los números romanos.",
    how: "Lee los grupos de dos en dos, a velocidad natural y una sola vez. El alumno decide toda la puntuación y la justifica en la corrección.",
    minutes: "15 a 20 minutos",
  },
};

const inWords = (n: number) => ["cero", "un", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"][n] ?? String(n);
const capital = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
/** The first variant of the hub's list written for this level. */
const variantFor = (level: DictadoLevel) => {
  const variant = tiposDictado.find((item) => item.level === level)!;
  return { name: variant.name, how: variant.how };
};

export const dictadoLevelPages: DictadoLevelPage[] = DICTADO_LEVELS.map((level) => {
  const items = dictadosForLevel(level);
  const [min, max] = dictadoRange(level);
  const copy = levelCopy[level];
  return {
    level,
    slug: level.toLowerCase(),
    path: dictadoLevelPath(level),
    title: `Dictados de español ${level}: ${items.length} textos cortos para clase de ELE (PDF)`,
    description: `${items.length} dictados de español ${level} para extranjeros, de ${min} a ${max} palabras, con las pausas marcadas, las palabras difíciles y la corrección. Gratis y para imprimir en PDF.`,
    h1: `Dictados de español ${level}: ${items.length} textos cortos para dictar en clase de ELE`,
    answer: `${capital(inWords(items.length))} dictados de español ${level}, de ${min} a ${max} palabras: ${copy.summary}. Con pausas marcadas, palabras difíciles y una tarea final.`,
    writes: copy.writes,
    focus: copy.focus,
    how: copy.how,
    variant: variantFor(level),
    minutes: copy.minutes,
    items,
    faq: [
      { question: `¿Cuántas palabras tiene un dictado de ${level}?`, answer: `Los dictados de ${level} de esta página tienen de ${min} a ${max} palabras y de ${Math.min(...items.map(dictadoPauses))} a ${Math.max(...items.map(dictadoPauses))} pausas. Con la preparación, las lecturas y la corrección, cada uno ocupa ${copy.minutes} de clase.` },
      { question: `¿Qué ortografía se practica en los dictados de ${level}?`, answer: copy.focus },
      { question: `¿Cómo se dicta un texto a un alumno de ${level}?`, answer: `En tres lecturas: una completa para entender, otra por grupos de palabras para escribir y una última completa para revisar. ${copy.how}` },
      { question: "¿Los dictados se pueden imprimir en PDF?", answer: "Sí. El botón «Imprimir o guardar en PDF» prepara la página para el papel: cada dictado con sus pausas, las palabras difíciles y la tarea. En el cuadro de impresión del navegador, elige «Guardar como PDF»." },
      { question: "¿Los dictados tienen audio?", answer: "No. Están pensados para que los lea el profesor, que ajusta la velocidad y las repeticiones a su alumno. Para trabajar con grabaciones, la comprensión auditiva por nivel de SpanishCue trae audios con preguntas y transcripción." },
    ],
  };
});
export const dictadoLevelBySlug = new Map(dictadoLevelPages.map((page) => [page.slug, page]));

const allWords = dictados.map(dictadoWords);
const first = DICTADO_LEVELS[0];
const last = DICTADO_LEVELS[DICTADO_LEVELS.length - 1];
export const dictadoHub = {
  path: DICTADOS_PATH,
  title: `Dictados en español para extranjeros: ${dictados.length} textos por nivel (${first}–${last})`,
  description: `Dictados de español para clase de ELE por nivel, de ${first} a ${last}: ${dictados.length} textos originales con pausas marcadas, palabras difíciles y corrección. Gratis y para imprimir.`,
  h1: `Dictados en español para extranjeros: ${dictados.length} textos por nivel, de ${first} a ${last}`,
  answer: `${capital(inWords(dictados.length / DICTADO_LEVELS.length))} dictados originales por nivel, de ${first} a ${last}, de ${Math.min(...allWords)} a ${Math.max(...allWords)} palabras. Cada uno trabaja una dificultad de ortografía, marca las pausas de la lectura y termina con una tarea. Gratis, en la web y para imprimir.`,
  faq: [
    { question: "¿Los dictados en español son gratis?", answer: `Sí. Los ${dictados.length} dictados se leen gratis en la web, con sus pausas, las palabras difíciles y la tarea final, y cada página de nivel se puede imprimir o guardar en PDF desde el navegador.` },
    { question: "¿Para qué sirve el dictado en la clase de español?", answer: "Para unir el oído y la escritura. El alumno tiene que reconocer las palabras, separarlas y decidir cómo se escriben, así que en diez minutos se practican la comprensión auditiva, la ortografía y la puntuación, y el profesor ve qué sonidos no distingue." },
    { question: "¿Cuántas veces se lee un dictado?", answer: "Tres. La primera, completa y a velocidad normal, solo para entender. La segunda, por grupos de palabras, con una pausa para escribir después de cada grupo. La tercera, completa otra vez, para que cada alumno revise lo que ha escrito." },
    { question: "¿Hay que dictar los signos de puntuación?", answer: "En A1 y A2, sí: el profesor dice «coma», «punto» o «se abre interrogación». En B1 basta con nombrar los signos menos habituales. Desde B2 es mejor no nombrarlos: decidir la puntuación por la entonación forma parte del ejercicio." },
    { question: "¿Cómo se corrige un dictado?", answer: "Primero se corrige solo: el alumno compara su texto con el original y rodea las diferencias. Después el profesor marca en el margen el tipo de error con una letra y el alumno vuelve a escribir bien cada palabra en una frase nueva." },
  ] satisfies Faq[],
};
