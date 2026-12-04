/**
 * «Material por unidad de manual» (owner request 2026-12-02): one page per unit of the coursebooks
 * teachers already use, with what the unit covers (summarised in our own words from the book's PUBLIC
 * table of contents, source cited on every page), three of our own worksheets that practise it, a
 * conversation game and a typical mistake. Never the publisher's cover, text or exercises: series
 * cards are our own illustration (CSS), book names appear only as compatible-with, with a
 * non-affiliation note. Batch 1 (≤20 URLs, SEO plan rule): Aula Internacional Plus 1, units 1–9.
 * Unit 0 («En el aula») has no grammar of its own and stays out. Measure in Search Console, then extend.
 */
export const MANUALES_PATH = "/manuales";
export const AULA_PATH = "/aula-internacional";
export const manualesPublished = "2026-12-02";

export type ManualTable = { title: string; head: string[]; rows: string[][] };
export type ManualUnit = {
  level: string;
  levelLabel: string;
  cefr: string;
  number: number;
  slug: string;
  path: string;
  manualTitle: string;
  task: string;
  functions: string[];
  grammar: string[];
  vocabulary: string[];
  overview: string[];
  fichaIds: [number, number, number];
  table?: ManualTable;
  game: { name: string; prep: string; steps: string[]; variant: string };
  error: { wrong: string; right: string; why: string };
  tip: string;
};

export type ManualSeries = {
  slug: string;
  name: string;
  publisher: string;
  levels: { label: string; cefr: string; slug: string; live: boolean }[];
  source?: { label: string; url: string; secondary?: { label: string; url: string } };
  palette: [string, string];
  note: string;
};

export const AULA_SOURCE = {
  label: "folleto de presentación de Aula Internacional Plus 1 publicado por Klett Hellas (distribuidora de Difusión), página del índice",
  url: "https://klett.gr/img/cms/pdf/Aula_int_plus_1_sbk_broshure_WEB.pdf",
  secondary: { label: "programación de 60 sesiones de Aula Internacional Plus 1 publicada por Difusión", url: "https://difusion.com/wp-content/uploads/2026/06/auint_plus_1_prog_60h-1.docx" },
};

export const manualSeries: ManualSeries[] = [
  {
    slug: "aula-internacional-plus",
    name: "Aula Internacional Plus",
    publisher: "Difusión",
    levels: [
      { label: "Aula Internacional Plus 1", cefr: "A1", slug: "plus-1", live: true },
      { label: "Aula Internacional Plus 2", cefr: "A2", slug: "plus-2", live: false },
      { label: "Aula Internacional Plus 3", cefr: "B1", slug: "plus-3", live: false },
      { label: "Aula Internacional Plus 4", cefr: "B2.1", slug: "plus-4", live: false },
      { label: "Aula Internacional Plus 5", cefr: "B2.2", slug: "plus-5", live: false },
    ],
    source: AULA_SOURCE,
    palette: ["#ff6b4a", "#ffb547"],
    note: "Nivel 1 publicado. Los niveles 2 a 5 se publican cuando confirmemos su índice público.",
  },
  {
    slug: "nuevo-prisma",
    name: "Nuevo Prisma",
    publisher: "Edinumen",
    levels: [],
    palette: ["#3d5afe", "#7c4dff"],
    note: "En preparación: publicaremos sus unidades cuando podamos citar un índice público verificado.",
  },
  {
    slug: "bitacora",
    name: "Bitácora",
    publisher: "Difusión",
    levels: [],
    palette: ["#00a39a", "#4cd6a8"],
    note: "En preparación: publicaremos sus unidades cuando podamos citar un índice público verificado.",
  },
];

const PERSONS = ["yo", "tú", "vos", "usted, él, ella", "nosotros, nosotras", "vosotros, vosotras", "ustedes, ellos, ellas"];
const conj = (title: string, verbs: string[], forms: string[][]): ManualTable => ({ title, head: ["", ...verbs], rows: PERSONS.map((person, index) => [person, ...forms.map((verb) => verb[index]!)]) });

const unit = (number: number, data: Omit<ManualUnit, "level" | "levelLabel" | "cefr" | "number" | "slug" | "path">): ManualUnit => ({
  level: "plus-1",
  levelLabel: "Aula Internacional Plus 1",
  cefr: "A1",
  number,
  slug: `unidad-${number}`,
  path: `${AULA_PATH}/plus-1/unidad-${number}`,
  ...data,
});

export const manualUnits: ManualUnit[] = [
  unit(1, {
    manualTitle: "Nosotros y nosotras",
    task: "conocer mejor a las otras personas de la clase",
    functions: ["dar y pedir datos personales", "saludar y despedirse"],
    grammar: ["el género en nacionalidades y profesiones", "los verbos ser, tener y llamarse", "los pronombres personales de sujeto"],
    vocabulary: ["números", "nacionalidades", "profesiones y lugares de trabajo"],
    overview: [
      "Es la primera unidad con gramática del libro y todo gira alrededor de una pregunta muy sencilla: ¿quién está en esta clase? El alumno aprende a decir su nombre, su nacionalidad, su edad y su profesión, y a preguntar lo mismo a los demás. Por eso la unidad junta tres verbos que en la vida real aparecen siempre juntos: llamarse para el nombre, ser para el origen y la profesión, y tener para la edad.",
      "La otra pieza clave es el género. Las nacionalidades y las profesiones cambian de forma según la persona (italiano, italiana; profesor, profesora; estudiante no cambia), y conviene que el alumno descubra pronto qué terminaciones son regulares y cuáles no. Los pronombres de sujeto entran aquí con una idea importante: en español casi siempre se omiten, porque la terminación del verbo ya dice quién habla.",
      "Para practicarlo en clase, las tres fichas de abajo cubren ser para identidad y procedencia, el género de los sustantivos y tener con la edad. Todas tienen teoría, errores típicos, ejercicios y soluciones, y se imprimen gratis. Si tus alumnos ya conocen otra lengua romance, aprovecha para comparar: muchos errores de esta unidad vienen de traducir palabra por palabra.",
    ],
    fichaIds: [311, 303, 314],
    table: conj("Presente de ser, tener y llamarse", ["ser", "tener", "llamarse"], [
      ["soy", "eres", "sos", "es", "somos", "sois", "son"],
      ["tengo", "tienes", "tenés", "tiene", "tenemos", "tenéis", "tienen"],
      ["me llamo", "te llamas", "te llamás", "se llama", "nos llamamos", "os llamáis", "se llaman"],
    ]),
    game: {
      name: "Identidad secreta",
      prep: "Prepara una tarjeta por alumno con un personaje inventado: nombre, nacionalidad, edad y profesión.",
      steps: [
        "Cada alumno recibe una tarjeta y no se la enseña a nadie.",
        "En parejas se hacen las cuatro preguntas: ¿Cómo te llamas? ¿De dónde eres? ¿Cuántos años tienes? ¿A qué te dedicas?",
        "Cambian de pareja tres veces y anotan los datos de cada personaje.",
        "Al final, cada alumno presenta a uno de sus compañeros en tercera persona: «Se llama Lucía, es chilena, tiene treinta años y es arquitecta».",
      ],
      variant: "Para subir el reto, cada tarjeta lleva un dato falso y la clase tiene que descubrir cuál es con más preguntas.",
    },
    error: { wrong: "Soy 25 años.", right: "Tengo 25 años.", why: "En español la edad se expresa con tener, no con ser. Es un calco muy frecuente del inglés (I am 25) y de otras lenguas. Conviene fijar la pregunta y la respuesta como bloque: ¿Cuántos años tienes? Tengo veinticinco años." },
    tip: "La unidad presenta tú, vos, ustedes y vosotros. Decide desde el primer día qué formas necesitan tus alumnos para producir y cuáles solo para entender; la tabla de arriba incluye vos para que nadie se sorprenda si viaja al Río de la Plata o a Centroamérica.",
  }),
  unit(2, {
    manualTitle: "Quiero aprender español",
    task: "hablar sobre nuestra relación con el español y con la cultura hispana",
    functions: ["expresar intenciones", "explicar los motivos de lo que hacemos", "hablar de lo que sabemos hacer en distintos idiomas"],
    grammar: ["el género de los sustantivos", "los artículos determinados e indeterminados", "el presente de indicativo de los verbos regulares en -ar, -er e -ir", "algunos usos de por, para y porque"],
    vocabulary: ["idiomas", "actividades de la clase de lengua", "actividades de ocio"],
    overview: [
      "La segunda unidad le pide al alumno que explique por qué estudia español y qué quiere hacer con el idioma. Para eso necesita dos herramientas nuevas: el presente regular, con sus tres conjugaciones, y una forma de dar razones y objetivos. Por eso aparecen juntos porque (la causa) y para más infinitivo (la finalidad), con un primer contacto con por.",
      "Además, la unidad sistematiza el género y el número de los sustantivos y los artículos. Es el momento ideal para que el alumno entienda la diferencia entre presentar algo nuevo (un libro, una película) y hablar de algo que ya conocemos (el libro, la película). Esa diferencia volverá en casi todas las unidades siguientes.",
      "Las fichas propuestas cubren los artículos, el presente de indicativo y el plural con la concordancia básica. Con ellas puedes dedicar una sesión entera a la forma y dejar la conversación para el juego de abajo.",
      "En la secuencia del libro, esta unidad recoge lo que el alumno ya sabe decir de sí mismo en la unidad 1 y le añade verbos para hablar de lo que hace. Si tu grupo avanza rápido, puedes adelantar aquí algunos verbos irregulares muy frecuentes, como hacer o tener, que volverán más adelante.",
    ],
    fichaIds: [42, 140, 305],
    table: conj("Presente regular: hablar, comer y vivir", ["hablar", "comer", "vivir"], [
      ["hablo", "hablas", "hablás", "habla", "hablamos", "habláis", "hablan"],
      ["como", "comes", "comés", "come", "comemos", "coméis", "comen"],
      ["vivo", "vives", "vivís", "vive", "vivimos", "vivís", "viven"],
    ]),
    game: {
      name: "Bingo de motivos",
      prep: "Reparte un cartón de 3 × 3 con frases como «estudia español para viajar», «habla tres idiomas», «ve series en español» o «trabaja con gente de México».",
      steps: [
        "Los alumnos se levantan y buscan a un compañero para cada casilla con preguntas: ¿Por qué estudias español? ¿Hablas francés? ¿Ves series en español?",
        "Solo pueden escribir un nombre por compañero, así que tienen que hablar con muchas personas.",
        "Cuando alguien completa una línea, dice «¡Bingo!» y lo demuestra: «Ana estudia español para viajar a Perú».",
        "Termina la ronda con una puesta en común: ¿cuál es el motivo más frecuente de la clase?",
      ],
      variant: "En una clase en línea, el cartón se comparte en pantalla y las preguntas se hacen en salas de dos personas.",
    },
    error: { wrong: "Estudio español por viajar.", right: "Estudio español para viajar.", why: "Para más infinitivo expresa el objetivo, lo que queremos conseguir. Por indica la causa o el motivo que ya existe (lo hago por mi familia). Si la idea se puede reformular con «con el objetivo de», va para." },
    tip: "Pide a cada alumno una frase con porque y otra con para sobre su propia vida y escríbelas en la pizarra. Son frases reales de la clase y se recuerdan mucho mejor que los ejemplos del libro.",
  }),
  unit(3, {
    manualTitle: "¿Dónde está Santiago?",
    task: "hacer un concurso de conocimientos del mundo hispano",
    functions: ["describir lugares", "expresar existencia y ubicación", "hablar del clima y del tiempo"],
    grammar: ["algunos usos de hay", "el verbo estar", "el superlativo", "los cuantificadores muy, mucho, mucha, muchos, muchas", "los interrogativos qué, cuál, cuáles, cuántos, cuántas, dónde y cómo"],
    vocabulary: ["el tiempo y el clima", "geografía y datos sobre países", "los puntos cardinales", "las estaciones del año"],
    overview: [
      "Esta unidad viaja por el mapa: países, ciudades, montañas, ríos y climas del mundo hispano. La gramática responde a dos necesidades muy concretas. La primera es decir qué hay en un lugar y dónde está algo, y aquí aparece uno de los contrastes más rentables del nivel A1: hay frente a está.",
      "La segunda es preguntar. El concurso final obliga al alumno a formular preguntas con qué, cuál, cuántos, dónde y cómo, con su tilde, y a responder con datos. Se suman el superlativo (el río más largo, la ciudad más alta) y el contraste entre muy y mucho, que también da muchos errores en los primeros meses.",
      "Las tres fichas recomendadas trabajan ser, estar y hay para describir personas y lugares, los interrogativos con tilde y estar para estados y ubicación. Son la base perfecta para preparar el concurso.",
      "Respecto a las unidades anteriores, aquí el alumno deja de hablar solo de personas y empieza a describir lugares. Si ves que confunde ser y estar con lugares (Madrid es en España), vuelve a la ficha de ser, estar y hay antes del concurso: es el error que más se fosiliza en este nivel.",
    ],
    fichaIds: [48, 323, 312],
    table: conj("Presente de estar", ["estar"], [["estoy", "estás", "estás", "está", "estamos", "estáis", "están"]]),
    game: {
      name: "Concurso del mapa",
      prep: "Divide la clase en equipos y proyecta un mapa del mundo hispano sin nombres.",
      steps: [
        "Cada equipo escribe cinco preguntas con interrogativos distintos: ¿Dónde está Montevideo? ¿Cuál es el país más grande de Sudamérica? ¿Cuántos países tienen el español como lengua oficial?",
        "Los equipos se hacen las preguntas por turnos y responden con frases completas: «Montevideo está en Uruguay», «En Bolivia hay dos capitales».",
        "Cada respuesta correcta suma un punto y cada frase sin errores de hay o está suma otro.",
        "Gana el equipo con más puntos, que elige el tema de la siguiente ronda: clima, montañas o ciudades.",
      ],
      variant: "Con alumnos que ya conocen bien la región, cada equipo prepara pistas sobre una ciudad secreta y el resto adivina cuál es.",
    },
    error: { wrong: "Hay el museo en el centro.", right: "El museo está en el centro. / Hay un museo en el centro.", why: "Hay presenta algo nuevo y va con un, una, números o sin artículo. Está sitúa algo que ya conocemos, con el, la, los, las o un nombre propio. Si el alumno ya sabe qué museo es, la frase pide está." },
    tip: "Para practicar muy y mucho, pide a los alumnos que describan el clima de su ciudad en cada estación: hace mucho calor, es muy húmedo, llueve mucho. Salen frases reales y aparecen las dos palabras de forma natural.",
  }),
  unit(4, {
    manualTitle: "¿Cuál prefieres?",
    task: "simular compras en un mercadillo",
    functions: ["identificar objetos", "expresar necesidad", "comprar en tiendas: preguntar por productos y precios", "hablar de preferencias"],
    grammar: ["los demostrativos este, esta, estos, estas y esto", "el, la, los, las + adjetivo", "qué + sustantivo y cuál, cuáles", "tener que + infinitivo", "los verbos ir y preferir"],
    vocabulary: ["los números a partir de 100", "los colores", "ropa y accesorios", "objetos de uso cotidiano", "usos del verbo llevar"],
    overview: [
      "Ir de compras es la situación de esta unidad, y cada punto gramatical sirve para resolver un momento concreto de la compra. Los demostrativos sirven para señalar (esta camiseta, estos zapatos), el artículo con adjetivo evita repetir el sustantivo (la roja, los negros) y qué y cuál permiten preguntar y elegir.",
      "Aparecen también tener que más infinitivo, para hablar de lo que necesitamos hacer, y dos verbos muy frecuentes con irregularidades distintas: ir, que es completamente irregular, y preferir, que cambia la e por ie en casi todas las personas. Los números a partir de cien completan lo necesario para preguntar precios.",
      "Para la práctica escrita, las fichas de abajo trabajan los demostrativos, el presente con cambio vocálico y el presente irregular de ir. Después, el juego del mercadillo pone todo en una conversación de compra y venta.",
      "Esta unidad recupera el presente regular de la unidad 2 y lo amplía con irregularidades de mucho uso. Merece la pena dedicar un momento a la diferencia entre llevar ropa y llevar algo a un sitio, porque el verbo llevar aparece aquí con varios sentidos y los alumnos suelen traducirlo con un solo verbo de su lengua. Para el mercadillo, decide antes si vas a trabajar con euros, pesos u otra moneda y prepara precios realistas: así los números a partir de cien se practican con sentido.",
    ],
    fichaIds: [43, 320, 318],
    table: conj("Presente de ir y preferir", ["ir", "preferir"], [
      ["voy", "vas", "vas", "va", "vamos", "vais", "van"],
      ["prefiero", "prefieres", "preferís", "prefiere", "preferimos", "preferís", "prefieren"],
    ]),
    game: {
      name: "Mercadillo de clase",
      prep: "La mitad de la clase son vendedores con cinco objetos dibujados y sus precios; la otra mitad, compradores con una lista y un presupuesto.",
      steps: [
        "Los compradores visitan los puestos y preguntan: ¿Cuánto cuesta esta camiseta? ¿La tiene en azul? ¿Cuál es más barata?",
        "Los vendedores responden y pueden negociar: «Esta cuesta 120 pesos, pero la roja está más barata».",
        "Cada comprador tiene que conseguir todo lo de su lista sin pasarse del presupuesto y explica qué prefirió y por qué.",
        "A mitad de la actividad se cambian los papeles.",
      ],
      variant: "En línea, cada vendedor comparte una imagen con sus productos y los compradores entran en salas por turnos.",
    },
    error: { wrong: "¿Qué es tu color favorito?", right: "¿Cuál es tu color favorito?", why: "Delante del verbo ser, cuando elegimos entre opciones de un grupo, usamos cuál. Qué funciona delante de un sustantivo (¿Qué color prefieres?) o para pedir una definición (¿Qué es un mercadillo?)." },
    tip: "Lleva a clase objetos reales o fotos de ropa con colores distintos. Señalar físicamente cerca y lejos hace que la diferencia entre este y ese se entienda sin explicación.",
  }),
  unit(5, {
    manualTitle: "Tus amigos son mis amigos",
    task: "presentar y describir a una persona",
    functions: ["hablar del aspecto y del carácter", "expresar y contrastar gustos e intereses", "preguntar sobre gustos", "hablar de relaciones personales"],
    grammar: ["el verbo gustar", "los cuantificadores muy, bastante y un poco", "los posesivos", "también y tampoco", "la tilde diacrítica"],
    vocabulary: ["la familia", "adjetivos de carácter", "la música"],
    overview: [
      "La quinta unidad pasa de los datos personales a las personas de verdad: cómo son, qué les gusta y qué relación tienen con nosotros. Es la unidad de gustar, uno de los verbos que más cuesta al principio porque funciona al revés que en muchas lenguas: lo que gusta es el sujeto y la persona aparece con me, te, le, nos, os, les.",
      "Junto a gustar llegan los posesivos (mi hermana, tus amigos, nuestra profesora), los cuantificadores para matizar un adjetivo (es bastante tímido, es un poco serio) y también y tampoco para reaccionar a lo que dice otra persona. La tilde diacrítica (tú y tu, él y el, mí y mi) cierra la parte formal.",
      "Las fichas recomendadas trabajan los posesivos, la concordancia de gustar y de verbos parecidos, y ser, estar y llevar para describir a una persona. Con eso el alumno tiene todo lo necesario para la tarea final.",
      "Con esta unidad el alumno ya puede mantener una pequeña conversación social: presentarse, hablar de su familia y de lo que le gusta. Es un buen momento para grabar a los alumnos describiendo a una persona y comparar la grabación con otra al final del curso.",
    ],
    fichaIds: [44, 362, 375],
    table: { title: "Gustar con sus pronombres", head: ["", "una cosa o un infinitivo", "varias cosas"], rows: [
      ["(a mí)", "me gusta", "me gustan"],
      ["(a ti, a vos)", "te gusta", "te gustan"],
      ["(a usted, a él, a ella)", "le gusta", "le gustan"],
      ["(a nosotros, a nosotras)", "nos gusta", "nos gustan"],
      ["(a vosotros, a vosotras)", "os gusta", "os gustan"],
      ["(a ustedes, a ellos, a ellas)", "les gusta", "les gustan"],
    ] },
    game: {
      name: "Mi mapa de personas",
      prep: "Cada alumno dibuja un círculo con su nombre y alrededor cinco personas importantes de su vida, con una palabra al lado de cada una.",
      steps: [
        "En parejas, el compañero pregunta por cada persona: ¿Quién es Marta? ¿Cómo es? ¿Qué le gusta?",
        "El dueño del mapa responde con posesivos y adjetivos: «Es mi prima, es muy divertida y le encanta el reguetón».",
        "Después buscan gustos en común y reaccionan: «A mí también», «A mí no», «Yo tampoco».",
        "Cada pareja presenta a la clase una persona del mapa de su compañero.",
      ],
      variant: "Para practicar la escucha, el profesor describe a una persona de su propio mapa y la clase dibuja cómo la imagina.",
    },
    error: { wrong: "Yo gusto la música latina.", right: "Me gusta la música latina.", why: "Con gustar, lo que gusta es el sujeto (la música) y concuerda con el verbo; la persona va con el pronombre me, te, le… Por eso decimos me gustan las canciones, en plural, porque las canciones son el sujeto." },
    tip: "Para que gustar se automatice, pide reacciones rápidas en cadena: un alumno dice algo que le gusta y el siguiente reacciona con a mí también, a mí no, a mí tampoco o a mí sí, y añade un gusto propio.",
  }),
  unit(6, {
    manualTitle: "Día a día",
    task: "conocer los hábitos de las personas de la clase y dar premios",
    functions: ["hablar de hábitos", "expresar frecuencia", "preguntar y decir la hora"],
    grammar: ["el presente de indicativo de algunos verbos irregulares", "los verbos pronominales", "yo también, yo tampoco, yo sí, yo no", "primero, después y luego"],
    vocabulary: ["los días de la semana", "las partes del día", "actividades diarias"],
    overview: [
      "La rutina es el gran tema del nivel A1 y esta unidad lo trabaja a fondo: a qué hora nos levantamos, qué hacemos cada día, con qué frecuencia y en qué orden. La gramática nueva son los verbos pronominales (levantarse, ducharse, acostarse) y varios presentes irregulares de mucho uso, además de los conectores primero, después y luego para ordenar acciones.",
      "La unidad también retoma la hora y añade las reacciones yo también, yo tampoco, yo sí y yo no, que cuestan porque dependen de si la frase anterior era afirmativa o negativa. La tarea final convierte todo esto en una encuesta divertida sobre los hábitos de la clase.",
      "Las fichas de abajo cubren los verbos reflexivos cotidianos, la hora con el día y la fecha, y el presente irregular de verbos como ser, estar, ir y tener. Puedes usarlas como deberes antes de la encuesta.",
      "Si en tu clase hay personas que trabajan por turnos o estudian de noche, aprovéchalo: las rutinas distintas obligan a preguntar de verdad y a usar la hora con precisión. Recuerda también que la frecuencia (siempre, a menudo, a veces, nunca) suele ir en una posición fija, y que nunca delante del verbo no necesita no.",
    ],
    fichaIds: [331, 338, 318],
    table: conj("Presente de levantarse", ["levantarse"], [["me levanto", "te levantas", "te levantás", "se levanta", "nos levantamos", "os levantáis", "se levantan"]]),
    game: {
      name: "Premios de la clase",
      prep: "En grupos de tres, cada grupo escribe seis preguntas sobre hábitos: ¿A qué hora te levantas? ¿Cuántas veces por semana haces deporte? ¿Qué haces los domingos?",
      steps: [
        "Cada grupo entrevista a personas de otros grupos y anota las respuestas.",
        "Mientras escuchan, reaccionan con yo también, yo tampoco, yo sí o yo no.",
        "Con los datos, cada grupo inventa tres premios: «la persona más madrugadora», «el más deportista», «la reina del café».",
        "En la ceremonia final, cada grupo entrega sus premios y explica la rutina del ganador con primero, después y luego.",
      ],
      variant: "Con adolescentes, los premios pueden ser sobre el uso del móvil, las series o los videojuegos.",
    },
    error: { wrong: "—No me gusta madrugar. —Yo también no.", right: "—No me gusta madrugar. —Yo tampoco.", why: "Para estar de acuerdo con una frase negativa se usa tampoco, no también no. La regla rápida es: afirmativa más acuerdo, también; negativa más acuerdo, tampoco; desacuerdo, yo sí o yo no." },
    tip: "Pide a cada alumno que cuente su rutina de un día raro (un viaje, un examen, una boda). Las rutinas normales se parecen mucho entre sí; los días raros generan preguntas de verdad.",
  }),
  unit(7, {
    manualTitle: "¡A comer!",
    task: "crear un menú del día y elegir los platos que nos gustan",
    functions: ["desenvolverse en bares y restaurantes", "pedir y dar información sobre comida", "hablar de hábitos gastronómicos"],
    grammar: ["los verbos poner y traer", "los pronombres de objeto directo lo, la, los, las", "algunos usos de de y con"],
    vocabulary: ["alimentos", "maneras de cocinar", "utensilios y recipientes", "platos habituales en España y en América Latina"],
    overview: [
      "La unidad de la comida lleva al alumno a un bar o restaurante: pedir, preguntar qué lleva un plato, decir cómo está cocinado y hablar de lo que se come en cada país. Es una unidad con mucho vocabulario, pero también con una novedad gramatical importante: los pronombres de objeto directo lo, la, los y las.",
      "Esos pronombres aparecen de forma natural en el restaurante (¿El pescado? Lo tenemos a la plancha) y evitan repetir el sustantivo. Además, la unidad trabaja dos verbos irregulares muy útiles en la mesa, poner y traer, y los usos de de y con para describir platos (un bocadillo de jamón, café con leche).",
      "Las fichas propuestas trabajan las preposiciones básicas, la combinación de dos pronombres para quien quiera ir un poco más lejos y el presente irregular de hacer, poner, salir y venir. Esta última es una muestra: la ficha completa está en la clase.",
      "En esta unidad aparece mucha variación regional: zumo y jugo, patata y papa, camarero y mesero. No hace falta elegir una sola variante; basta con que el alumno reconozca las más frecuentes y use con seguridad las de la región que más le interesa. La sección de platos de España y América Latina es perfecta para eso.",
    ],
    fichaIds: [327, 364, 319],
    table: conj("Presente de poner y traer", ["poner", "traer"], [
      ["pongo", "pones", "ponés", "pone", "ponemos", "ponéis", "ponen"],
      ["traigo", "traes", "traés", "trae", "traemos", "traéis", "traen"],
    ]),
    game: {
      name: "El restaurante imposible",
      prep: "En grupos, cada grupo inventa un menú del día con tres primeros, tres segundos y tres postres, con algún plato muy raro.",
      steps: [
        "Un alumno de cada grupo hace de camarero y los demás visitan otros restaurantes como clientes.",
        "Los clientes piden y preguntan: ¿Qué lleva la sopa de la abuela? ¿El pollo lo hacen a la plancha?",
        "El camarero responde usando lo, la, los y las cuando puede: «Sí, lo hacemos a la plancha o al horno».",
        "Al final, cada cliente cuenta qué pidió y la clase vota el restaurante más original.",
      ],
      variant: "Para practicar platos reales, cada grupo elige un país hispano y su menú solo puede llevar platos típicos de allí.",
    },
    error: { wrong: "—¿Tienes el pan? —Sí, tengo.", right: "—¿Tienes el pan? —Sí, lo tengo.", why: "Cuando el objeto directo es algo concreto y conocido (el pan), en la respuesta se repite con el pronombre lo, la, los o las. Sin pronombre, la frase queda incompleta para un hablante nativo." },
    tip: "Lleva cartas reales de restaurantes de distintos países, sacadas de sus sitios web. Comparar un menú de Madrid con uno de Lima o de Ciudad de México da para una conversación cultural muy rica.",
  }),
  unit(8, {
    manualTitle: "El barrio ideal",
    task: "imaginar y describir un barrio ideal",
    functions: ["describir pueblos, barrios y ciudades", "hablar de lo que más nos gusta de un lugar", "pedir y dar información para llegar a un sitio", "expresar gustos y resaltar un aspecto"],
    grammar: ["los cuantificadores algún, ningún, mucho", "preposiciones y adverbios de lugar: a, en, al lado de, lejos, cerca"],
    vocabulary: ["servicios y lugares de las ciudades", "adjetivos para describir barrios y ciudades"],
    overview: [
      "En la octava unidad el alumno describe el lugar donde vive y diseña su barrio perfecto. Necesita decir qué hay y qué falta, dónde está cada cosa y cómo se llega. Por eso la gramática se centra en dos bloques: los cuantificadores (algún, ningún, mucho) y las preposiciones y adverbios de lugar (al lado de, cerca de, lejos de, enfrente de).",
      "Los cuantificadores negativos son una fuente clásica de errores, porque en español la negación se repite: no hay ningún cine. Las indicaciones para llegar a un sitio, por su parte, reactivan hay y está de la unidad 3, así que es un buen momento para repasar ese contraste.",
      "Las tres fichas recomendadas cubren las preposiciones de movimiento y ubicación, la doble negación con nadie, nada y nunca, y ser, estar y hay para describir lugares.",
      "Si tus alumnos viven en ciudades muy distintas, el contraste es la mejor herramienta: un barrio de una gran capital y un pueblo pequeño necesitan cuantificadores diferentes (muchos bares, ningún hospital). Esa diferencia hace que las frases salgan con sentido y no como un ejercicio de repetición.",
    ],
    fichaIds: [373, 372, 48],
    game: {
      name: "El plano en blanco",
      prep: "Prepara parejas de planos de un barrio: el alumno A tiene un plano con lugares marcados; el alumno B, el mismo plano vacío.",
      steps: [
        "B pregunta: ¿Hay alguna farmacia en el barrio? ¿Dónde está el banco?",
        "A responde con preposiciones de lugar: «Sí, hay una farmacia al lado del parque», «No hay ningún cine».",
        "B dibuja cada lugar en su plano; al final comparan los dos planos.",
        "En grupos, diseñan su barrio ideal y lo presentan: qué hay, qué no hay y por qué.",
      ],
      variant: "Con alumnos en línea, se usa un mapa real de un barrio hispano y se dan indicaciones para llegar de un punto a otro.",
    },
    error: { wrong: "Hay ningún cine en mi barrio.", right: "No hay ningún cine en mi barrio.", why: "Cuando ningún, nadie o nada van después del verbo, el español necesita también el no delante del verbo. Es la doble negación. Además, ningún suele ir en singular: no hay ningunos cines suena forzado." },
    tip: "Pide a los alumnos una foto de su calle o de su barrio. Describir un lugar real, propio, motiva mucho más que el barrio inventado del libro, y luego el barrio ideal sale por contraste.",
  }),
  unit(9, {
    manualTitle: "¿Sabes conducir?",
    task: "elegir a la persona ideal para realizar un trabajo",
    functions: ["hablar de experiencias pasadas", "hablar de habilidades y aptitudes", "hablar de cualidades y defectos de las personas"],
    grammar: ["el pretérito perfecto", "saber + infinitivo", "poder + infinitivo"],
    vocabulary: ["profesiones", "adjetivos de carácter", "habilidades y capacidades", "cuantificadores"],
    overview: [
      "La última unidad del nivel 1 abre la puerta al pasado con el pretérito perfecto: ¿Has trabajado alguna vez con niños? ¿Has vivido en otro país? El contexto es una entrevista de trabajo, así que las experiencias se combinan con las habilidades (sé cocinar, sé nadar) y las posibilidades (puedo trabajar los fines de semana).",
      "El contraste entre saber y poder más infinitivo es uno de los puntos más útiles de la unidad, porque en muchas lenguas se expresa con un solo verbo. El pretérito perfecto, por su parte, llega con sus participios regulares e irregulares más frecuentes y con marcadores como alguna vez, nunca, ya y todavía no.",
      "Las fichas de abajo trabajan el pretérito perfecto, los marcadores ya y todavía, y el presente con cambio vocálico de poder y querer. La ficha del perfecto es de nivel A2 y sirve como ampliación para quien termina el libro.",
      "Ten en cuenta la variación regional del pasado: en gran parte de América y en algunas zonas de España se prefiere el pretérito indefinido donde aquí aparece el perfecto (¿Ya comiste? frente a ¿Ya has comido?). Conviene explicarlo pronto para que el alumno no piense que una de las dos formas es un error. En la entrevista de trabajo, sin embargo, el perfecto con alguna vez y nunca funciona en todas partes y es una forma muy natural de preguntar por la experiencia.",
    ],
    fichaIds: [141, 353, 320],
    table: conj("Pretérito perfecto de trabajar", ["haber", "+ participio"], [
      ["he", "has", "has", "ha", "hemos", "habéis", "han"],
      ["trabajado", "trabajado", "trabajado", "trabajado", "trabajado", "trabajado", "trabajado"],
    ]),
    game: {
      name: "La entrevista absurda",
      prep: "Escribe anuncios de trabajos raros: cuidador de pingüinos, probadora de helados, guía de fantasmas, piloto de globos.",
      steps: [
        "La clase se divide en entrevistadores y candidatos; cada candidato elige un anuncio.",
        "Los entrevistadores preguntan por experiencias y habilidades: ¿Has trabajado con animales? ¿Sabes nadar? ¿Puedes trabajar de noche?",
        "Los candidatos responden con el pretérito perfecto, saber y poder, y pueden inventar todo lo que quieran.",
        "Cada grupo de entrevistadores elige a su candidato ideal y explica por qué a la clase.",
      ],
      variant: "Para un grupo de adultos que busca trabajo de verdad, se usan anuncios reales y se practica la entrevista en serio.",
    },
    error: { wrong: "No puedo nadar. (si nunca aprendiste)", right: "No sé nadar.", why: "Saber más infinitivo expresa una habilidad aprendida. Poder más infinitivo habla de la posibilidad o de las circunstancias: hoy no puedo nadar porque estoy resfriado. Si la persona nunca aprendió, la frase pide saber." },
    tip: "Termina el libro con un «currículum de la clase»: cada alumno escribe tres cosas que ha hecho en su vida y tres que sabe hacer, y la clase adivina de quién es cada lista.",
  }),
];

export const manualUnitByPath = new Map(manualUnits.map((item) => [item.path, item]));
export const manualUnitBySlug = (level: string, slug: string) => manualUnits.find((item) => item.level === level && item.slug === slug);
export const manualesTitle = "Material ELE por unidad de manual: Aula Internacional y más";
export const manualesDescription = "Fichas, juegos de conversación y errores típicos para cada unidad de los manuales de ELE más usados, empezando por Aula Internacional Plus 1. Material propio y gratis.";
