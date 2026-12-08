import { FREE_PLAN_3D_WORLDS, FREE_PLAN_CLASSES, LEVEL_PACK_CENTS, PRICE_LABELS, SITE_CLASS_COUNT, usd } from "../site-facts";

/**
 * Comparison pages (owner plan «máxima citabilidad», phase 4, 2026-12-02). One data file, one template.
 *
 * Rules: every statement about another site is a structural, verifiable description written by us from
 * its public pages on CHECKED (no copied text, no prices, because their own sources disagree and change),
 * never a negative claim. SpanishCue facts come from app/site-facts.ts. Every page states independence.
 */
export const COMPARATIVAS_PATH = "/comparativas";
export const COMPARATIVAS_CHECKED = "2 de diciembre de 2026";
export const COMPARATIVAS_DATE = "2026-12-02";

export type Dimension = "que" | "espanol" | "publico" | "formato" | "autor" | "pantalla" | "imprimir" | "conversacion" | "precio" | "gratis";
export const dimensions: { key: Dimension; label: string }[] = [
  { key: "que", label: "Qué es" },
  { key: "espanol", label: "Especializado en español" },
  { key: "publico", label: "Público principal" },
  { key: "formato", label: "Formato principal" },
  { key: "autor", label: "Quién crea el contenido" },
  { key: "pantalla", label: "Clase lista para compartir en pantalla" },
  { key: "imprimir", label: "Material para imprimir" },
  { key: "conversacion", label: "Conversación guiada" },
  { key: "precio", label: "Modelo de precio" },
  { key: "gratis", label: "Qué hay gratis" },
];

export type Site = { key: string; name: string; url: string; facts: Record<Dimension, string>; bestFor: string };

const p = PRICE_LABELS.es;
export const spanishcue: Site = {
  key: "spanishcue",
  name: "SpanishCue",
  url: "https://spanishcue.com",
  facts: {
    que: `Biblioteca de ${SITE_CLASS_COUNT} clases interactivas de español como lengua extranjera para profesores.`,
    espanol: "Sí: solo español (ELE), de A1 a C2.",
    publico: "Profesores de clases particulares online y de grupos pequeños de adolescentes y adultos.",
    formato: "Clases completas en el navegador (teoría, práctica con corrección, audio, conversación) y mundos 3D de conversación y comprensión auditiva.",
    autor: "Un profesor de ELE con más de diez años de clases, con referencia al MCER y al PCIC.",
    pantalla: "Sí: cada clase está pensada para compartir pantalla en Zoom, Meet, Preply o italki.",
    imprimir: "Sí: fichas ELE en PDF con soluciones, 100 de ellas completas y gratis.",
    conversacion: "Sí: tareas de conversación al final de cada clase y mundos 3D donde hablar sirve para resolver algo.",
    precio: `Suscripción para el profesor: ${p.monthly} o ${p.annual}, pase de ${p.dayPass} o pack de gramática de un nivel por ${usd(LEVEL_PACK_CENTS)}, en un solo pago.`,
    gratis: `Plan gratis con ${FREE_PLAN_CLASSES} clases y ${FREE_PLAN_3D_WORLDS} mundo 3D, sin tarjeta, más todo Material ELE.`,
  },
  bestFor: "Dar clases de español online sin preparar cada clase desde cero.",
};

export const others: Site[] = [
  {
    key: "twinkl",
    name: "Twinkl",
    url: "https://www.twinkl.com",
    facts: {
      que: "Plataforma de recursos educativos de muchas materias y etapas escolares.",
      espanol: "No: el español es una parte de un catálogo general, con versiones del sitio en varios países.",
      publico: "Docentes de infantil, primaria y secundaria, y familias.",
      formato: "Fichas, presentaciones, juegos y planificaciones para descargar, con parte interactiva.",
      autor: "El equipo editorial de la propia plataforma.",
      pantalla: "En parte: hay presentaciones y recursos digitales, organizados por materia y curso escolar.",
      imprimir: "Sí: es uno de sus formatos principales.",
      conversacion: "Recursos sueltos según el tema; no es su eje.",
      precio: "Membresía con varios niveles; los detalles están en su web.",
      gratis: "Una selección de recursos gratis con registro.",
    },
    bestFor: "Colegios que necesitan material de muchas materias en un solo sitio.",
  },
  {
    key: "tpt",
    name: "Teachers Pay Teachers (TpT)",
    url: "https://www.teacherspayteachers.com",
    facts: {
      que: "Mercado en línea donde docentes venden y comparten sus propios recursos.",
      espanol: "No: hay una sección grande de español, dentro de todas las materias.",
      publico: "Docentes de escuela, sobre todo de Estados Unidos.",
      formato: "Recursos sueltos, en su mayoría archivos descargables (PDF, presentaciones) y algunos digitales.",
      autor: "Miles de docentes vendedores; cada recurso tiene su autor.",
      pantalla: "Depende del recurso y del vendedor.",
      imprimir: "Sí: es el formato más común.",
      conversacion: "Depende del recurso y del vendedor.",
      precio: "Cada vendedor fija el precio de cada recurso; también hay una suscripción para centros.",
      gratis: "Muchos recursos gratis publicados por los vendedores.",
    },
    bestFor: "Encontrar una ficha concreta hecha por otro docente para tu propio programa.",
  },
  {
    key: "wordwall",
    name: "Wordwall",
    url: "https://wordwall.net",
    facts: {
      que: "Herramienta para crear actividades interactivas e imprimibles a partir de plantillas.",
      espanol: "No: sirve para cualquier materia e idioma.",
      publico: "Docentes de cualquier materia que crean sus propias actividades.",
      formato: "Juegos y actividades interactivas (cuestionarios, emparejar, ruletas) y su versión para imprimir.",
      autor: "El propio docente; también hay actividades públicas de otros usuarios.",
      pantalla: "Sí, para la actividad que crees; la clase completa la armas tú.",
      imprimir: "Sí: cada actividad tiene versión imprimible.",
      conversacion: "No es su eje; algunas plantillas (ruletas, tarjetas) se usan para hablar.",
      precio: "Plan gratis y planes de pago por docente.",
      gratis: "Plan básico gratis con un número limitado de actividades propias.",
    },
    bestFor: "Crear tus propios juegos de repaso con tu vocabulario.",
  },
  {
    key: "liveworksheets",
    name: "Liveworksheets",
    url: "https://www.liveworksheets.com",
    facts: {
      que: "Plataforma para convertir fichas en ejercicios interactivos que se corrigen solos.",
      espanol: "No: hay fichas de muchas materias e idiomas, español incluido.",
      publico: "Docentes de escuela y de idiomas, y sus alumnos.",
      formato: "Fichas interactivas que el alumno completa en pantalla.",
      autor: "Los docentes usuarios, que crean y comparten sus fichas.",
      pantalla: "Sí, ficha a ficha; no son clases completas.",
      imprimir: "Sí: se parte de fichas que también se imprimen.",
      conversacion: "No es su eje.",
      precio: "Plan gratis con límites y planes de pago.",
      gratis: "Uso gratis con límites y una biblioteca pública de fichas.",
    },
    bestFor: "Deberes autocorregibles a partir de tus propias fichas.",
  },
  {
    key: "senor-wooly",
    name: "Señor Wooly",
    url: "https://senorwooly.com",
    facts: {
      que: "Vídeos musicales e historias en español con actividades para el aula.",
      espanol: "Sí: solo español.",
      publico: "Docentes de español de escuela, sobre todo de Estados Unidos, y sus alumnos.",
      formato: "Canciones con vídeo, historias por capítulos y actividades sobre cada una.",
      autor: "Su creador y su equipo.",
      pantalla: "Sí: los vídeos y actividades se proyectan en clase.",
      imprimir: "Hay material de apoyo según la canción.",
      conversacion: "A partir de las historias y canciones; el foco es la comprensión.",
      precio: "Suscripción para docentes y centros; los detalles están en su web.",
      gratis: "Parte de los vídeos y algo de material abierto.",
    },
    bestFor: "Clases de español de escuela que aprenden con canciones e historias.",
  },
  {
    key: "rockalingua",
    name: "Rockalingua",
    url: "https://rockalingua.com",
    facts: {
      que: "Recursos para enseñar español a niños: canciones, juegos, vídeos y fichas.",
      espanol: "Sí: solo español.",
      publico: "Docentes de español de primaria y familias.",
      formato: "Canciones, juegos interactivos, vídeos y fichas por tema.",
      autor: "Su propio equipo.",
      pantalla: "Sí: canciones y juegos para proyectar.",
      imprimir: "Sí: fichas por tema.",
      conversacion: "Con canciones y juegos de vocabulario, a nivel inicial.",
      precio: "Suscripción con prueba gratis; los detalles están en su web.",
      gratis: "Una prueba gratis y algunos recursos abiertos.",
    },
    bestFor: "Español para niños de primaria.",
  },
  {
    key: "lesson-here",
    name: "Lesson Here",
    url: "https://lessonhere.com",
    facts: {
      que: "Biblioteca de materiales interactivos de ELE para profesores que dan clase online.",
      espanol: "Sí: solo español, de A1 a C1, con temas generales y de español para empresas.",
      publico: "Profesores de ELE online, sobre todo de clases particulares.",
      formato: "Materiales digitales para la pantalla, cada uno con un video guía y una ficha descargable para el alumno.",
      autor: "Profesores de ELE («hecho por profes para profes», según su web).",
      pantalla: "Sí: los materiales están pensados para la pantalla y no para imprimir.",
      imprimir: "En parte: la ficha del alumno, con resumen y ejercicios, se descarga.",
      conversacion: "Sí: muchos materiales giran en torno a conversar y debatir.",
      precio: "Planes de suscripción, con créditos para desbloquear materiales en uno de ellos.",
      gratis: "Cuenta gratis con algunos materiales, sin tarjeta.",
    },
    bestFor: "Profesores online que quieren materiales de pantalla con video guía y una comunidad de profes.",
  },
  {
    key: "eletutor",
    name: "ELETUTOR",
    url: "https://www.eletutor.com",
    facts: {
      que: "Plataforma de clases y materiales de ELE para profesores, que también ofrece clases individuales a estudiantes.",
      espanol: "Sí: español como lengua extranjera.",
      publico: "Profesores particulares de ELE y, por otro lado, estudiantes que buscan clases.",
      formato: "Clases semanales descargables en PDF, ejercicios interactivos y prueba de nivel.",
      autor: "Su propio equipo («clases hechas por humanos», según su web).",
      pantalla: "En parte: hay ejercicios en línea, y las clases se descargan en PDF.",
      imprimir: "Sí: descargas en PDF con la membresía.",
      conversacion: "Para estudiantes con membresía, un grupo de conversación por Zoom.",
      precio: "Membresía para profesores (plan PRO) y plan gratuito.",
      gratis: "Plan gratuito permanente, prueba de nivel y materiales sin registro.",
    },
    bestFor: "Profesores que quieren una clase en PDF cada semana y una plataforma que también atiende estudiantes.",
  },
  {
    key: "ensenar-espanol-online",
    name: "Enseñar Español Online",
    url: "https://ensenar-espanol-online.com",
    facts: {
      que: "Tienda y membresía de materiales para enseñar español a adultos.",
      espanol: "Sí: español para adultos, de A1 a C2.",
      publico: "Profesores de ELE online con alumnos adultos.",
      formato: "Guías de clases planificadas de 60 minutos paso a paso, actividades de conversación y juegos, sobre todo en PDF.",
      autor: "El equipo de la propia web, que vende paquetes y una membresía.",
      pantalla: "En parte: el material está pensado para la clase online y se entrega sobre todo en PDF.",
      imprimir: "Sí: guías y actividades en PDF.",
      conversacion: "Sí: paquetes de actividades de conversación y juegos de rol.",
      precio: "Paquetes de pago único por nivel y una membresía al catálogo.",
      gratis: "Su portada se centra en los paquetes y la membresía; no destaca un plan gratis.",
    },
    bestFor: "Profesores que prefieren planificaciones en PDF por nivel, compradas en paquete.",
  },
];

export const siteByKey = new Map([spanishcue, ...others].map((site) => [site.key, site]));

export type Comparativa = {
  slug: string;
  kind: "vs" | "alternativas";
  other: string;
  h1: string;
  title: string;
  description: string;
  answer: string;
  chooseOther: string[];
  chooseUs: string[];
  /** Alternatives pages: sites shown in the table, besides the one replaced. */
  alternatives?: string[];
};

const vs = (key: string, h1: string, answer: string, chooseOther: string[], chooseUs: string[], description: string): Comparativa => {
  const name = siteByKey.get(key)!.name.replace(/ \(.*\)$/, "");
  const short = key === "tpt" ? "tpt" : key;
  return { slug: `spanishcue-vs-${short}`, kind: "vs", other: key, h1, title: `SpanishCue vs ${name}: comparativa para profesores de ELE`, description, answer, chooseOther, chooseUs };
};

const commonUs = ["Das clases de español online y compartes pantalla.", "Tus alumnos son adolescentes o adultos, de A1 a C2.", "Quieres la clase completa, con conversación al final, sin prepararla."];

export const comparativas: Comparativa[] = [
  vs("twinkl", "SpanishCue o Twinkl: ¿qué material conviene a un profesor de español?",
    "Twinkl cubre muchas materias para colegios; SpanishCue solo enseña español a adolescentes y adultos, con clases completas para compartir en pantalla. Si das ELE online, SpanishCue encaja mejor; para primaria multimateria, Twinkl.",
    ["Trabajas en un colegio y das varias materias.", "Tus alumnos son niños de infantil o primaria.", "Buscas sobre todo fichas para imprimir."], commonUs,
    "SpanishCue y Twinkl comparados por formato, público, quién crea el contenido y qué hay gratis. Datos de sus páginas públicas, sin opiniones."),
  vs("tpt", "SpanishCue o Teachers Pay Teachers: clases completas o recursos sueltos",
    "TpT es un mercado de recursos sueltos que venden otros docentes; SpanishCue, una biblioteca de clases de español completas, hechas por un mismo profesor, para compartir en pantalla. Uno se paga por pieza; el otro, por suscripción.",
    ["Buscas una ficha concreta para completar tu programa.", "Prefieres pagar por recurso y no por suscripción.", "Das clase en una escuela de Estados Unidos."], commonUs,
    "SpanishCue y Teachers Pay Teachers comparados: recursos sueltos de otros docentes o clases de español completas. Formato, público y modelo de precio."),
  vs("wordwall", "SpanishCue o Wordwall: crear tus actividades o abrir una clase hecha",
    "Wordwall es una herramienta para crear tus propios juegos con plantillas, para cualquier materia; SpanishCue te da clases de español ya hechas, de A1 a C2, con teoría, práctica y conversación. Se combinan bien.",
    ["Quieres crear juegos con tu propio vocabulario.", "Enseñas varias materias o varios idiomas.", "Te basta con actividades sueltas de repaso."], commonUs,
    "SpanishCue y Wordwall comparados: herramienta para crear actividades o clases de español completas. Formato, quién crea el contenido y plan gratis."),
  vs("liveworksheets", "SpanishCue o Liveworksheets: fichas interactivas o clases completas",
    "Liveworksheets convierte fichas en ejercicios autocorregibles, de cualquier materia; SpanishCue ofrece clases de español completas para dar en vivo, con conversación y audio. Liveworksheets sirve para deberes; SpanishCue, para la clase.",
    ["Necesitas deberes que se corrijan solos.", "Ya tienes tus fichas y quieres hacerlas interactivas.", "Enseñas varias materias."], commonUs,
    "SpanishCue y Liveworksheets comparados: fichas interactivas autocorregibles o clases de español completas para dar en vivo."),
  vs("senor-wooly", "SpanishCue o Señor Wooly: canciones para la escuela o clases para adultos",
    "Señor Wooly enseña español con canciones e historias en vídeo para clases de escuela; SpanishCue ofrece clases completas de gramática y conversación para adolescentes y adultos, de A1 a C2, sobre todo online.",
    ["Das español en una escuela secundaria.", "Tu clase aprende con canciones e historias.", "Buscas comprensión auditiva con música."], commonUs,
    "SpanishCue y Señor Wooly comparados: canciones e historias para la escuela o clases de español completas para adultos, de A1 a C2."),
  vs("rockalingua", "SpanishCue o Rockalingua: español para niños o para adultos",
    "Rockalingua está pensada para enseñar español a niños con canciones y juegos; SpanishCue, para adolescentes y adultos, con clases completas de A1 a C2 y conversación. La edad de tus alumnos decide.",
    ["Tus alumnos son niños de primaria.", "Enseñas vocabulario básico con canciones y juegos.", "Das clase a grupos escolares."], commonUs,
    "SpanishCue y Rockalingua comparados: español para niños con canciones o clases completas para adolescentes y adultos."),
  vs("lesson-here", "SpanishCue o Lesson Here: dos bibliotecas para dar ELE online",
    "Las dos sirven para dar ELE online en pantalla. Lesson Here llega a C1 y suma español para empresas, video guía y comunidad; SpanishCue cubre A1–C2 con gramática completa, mundos 3D, audio y seguimiento de alumnos.",
    ["Buscas un video guía para cada material.", "Das muchas clases de español para empresas.", "Te interesa una comunidad y formación de profes."], commonUs,
    "SpanishCue y Lesson Here comparados por niveles, formato, conversación, impresión y plan gratis. Datos de sus páginas públicas, sin opiniones."),
  vs("eletutor", "SpanishCue o ELETUTOR: clase interactiva o PDF semanal",
    "ELETUTOR publica clases semanales en PDF para profesores y da clases a estudiantes; SpanishCue es una biblioteca de clases interactivas de A1 a C2 para abrir en el navegador y compartir pantalla, con mundos 3D y seguimiento de alumnos.",
    ["Prefieres una clase nueva en PDF cada semana.", "Imprimes o envías PDF a tus alumnos.", "Quieres también una prueba de nivel con certificado."], commonUs,
    "SpanishCue y ELETUTOR comparados: clases interactivas en el navegador o clases semanales en PDF. Formato, público y plan gratis."),
  vs("ensenar-espanol-online", "SpanishCue o Enseñar Español Online: biblioteca interactiva o paquetes en PDF",
    "Enseñar Español Online vende planificaciones de 60 minutos en PDF por nivel y una membresía; SpanishCue ofrece clases interactivas de A1 a C2 para compartir pantalla, con práctica corregida, audio y conversación, más un plan gratis.",
    ["Prefieres guías en PDF que sigues paso a paso.", "Quieres comprar un paquete por nivel y olvidarte.", "Tus alumnos son solo adultos y das clases de 60 minutos."], commonUs,
    "SpanishCue y Enseñar Español Online comparados: clases interactivas o planificaciones en PDF. Formato, modelo de precio y plan gratis."),
  {
    slug: "alternativas-a-twinkl", kind: "alternativas", other: "twinkl", alternatives: ["spanishcue", "tpt", "wordwall", "liveworksheets", "rockalingua"],
    h1: "Alternativas a Twinkl para profesores de español",
    title: "Alternativas a Twinkl para profesores de español (ELE) | SpanishCue",
    description: "Cinco alternativas a Twinkl para enseñar español, comparadas por formato, público, quién crea el contenido y qué hay gratis.",
    answer: "Las alternativas a Twinkl para enseñar español dependen de tus alumnos: SpanishCue para adolescentes y adultos online, Rockalingua para niños, TpT para fichas sueltas y Wordwall o Liveworksheets para crear tus actividades.",
    chooseOther: ["Necesitas material de muchas materias además de español.", "Tus alumnos son de infantil o primaria."], chooseUs: commonUs,
  },
  {
    slug: "alternativas-a-tpt", kind: "alternativas", other: "tpt", alternatives: ["spanishcue", "twinkl", "senor-wooly", "wordwall", "liveworksheets"],
    h1: "Alternativas a Teachers Pay Teachers para clases de español",
    title: "Alternativas a Teachers Pay Teachers para profesores de español | SpanishCue",
    description: "Alternativas a TpT para profesores de español: clases completas, recursos escolares, canciones y herramientas para crear actividades.",
    answer: "Si TpT no te encaja, SpanishCue da clases de español completas por suscripción, Twinkl reúne recursos escolares, Señor Wooly enseña con canciones y Wordwall o Liveworksheets te dejan crear tus propias actividades.",
    chooseOther: ["Prefieres pagar por recurso suelto.", "Buscas el estilo de otro docente concreto."], chooseUs: commonUs,
  },
  {
    slug: "alternativas-a-wordwall", kind: "alternativas", other: "wordwall", alternatives: ["spanishcue", "liveworksheets", "tpt", "twinkl"],
    h1: "Alternativas a Wordwall para clases de español",
    title: "Alternativas a Wordwall para profesores de español | SpanishCue",
    description: "Alternativas a Wordwall para enseñar español: clases ya hechas, fichas interactivas y recursos descargables, comparados por formato y plan gratis.",
    answer: "Las alternativas a Wordwall para clases de español son Liveworksheets si quieres seguir creando tus ejercicios, y SpanishCue si prefieres abrir una clase de español ya hecha, con teoría, práctica y conversación.",
    chooseOther: ["Quieres crear juegos con tu propio vocabulario.", "Te sirven actividades sueltas de repaso."], chooseUs: commonUs,
  },
  {
    slug: "alternativas-a-liveworksheets", kind: "alternativas", other: "liveworksheets", alternatives: ["spanishcue", "wordwall", "tpt", "twinkl"],
    h1: "Alternativas a Liveworksheets para clases de español",
    title: "Alternativas a Liveworksheets para profesores de español | SpanishCue",
    description: "Alternativas a Liveworksheets para enseñar español: clases completas, herramientas para crear actividades y recursos descargables, en una tabla.",
    answer: "Si Liveworksheets se te queda corto para la clase en vivo, SpanishCue da clases de español completas con conversación; Wordwall sirve para crear juegos propios, y TpT o Twinkl para fichas descargables.",
    chooseOther: ["Necesitas deberes que se corrijan solos.", "Ya tienes tus fichas y quieres hacerlas interactivas."], chooseUs: commonUs,
  },
  {
    slug: "alternativas-a-senor-wooly", kind: "alternativas", other: "senor-wooly", alternatives: ["spanishcue", "rockalingua", "tpt", "wordwall"],
    h1: "Alternativas a Señor Wooly para profesores de español",
    title: "Alternativas a Señor Wooly para profesores de español | SpanishCue",
    description: "Alternativas a Señor Wooly: clases de español completas para adultos, canciones para niños, recursos sueltos y juegos propios, comparados.",
    answer: "Las alternativas a Señor Wooly dependen de tus alumnos: SpanishCue para adolescentes y adultos con clases completas de A1 a C2, Rockalingua para niños con canciones, TpT para recursos sueltos y Wordwall para crear juegos.",
    chooseOther: ["Das español en una escuela secundaria.", "Tu clase aprende con canciones e historias en vídeo."], chooseUs: commonUs,
  },
  {
    slug: "alternativas-a-rockalingua", kind: "alternativas", other: "rockalingua", alternatives: ["spanishcue", "senor-wooly", "twinkl", "wordwall"],
    h1: "Alternativas a Rockalingua para clases de español",
    title: "Alternativas a Rockalingua para profesores de español | SpanishCue",
    description: "Alternativas a Rockalingua: clases de español para adolescentes y adultos, canciones para la escuela, recursos escolares y juegos propios.",
    answer: "Cuando tus alumnos dejan de ser niños, SpanishCue ofrece clases de español completas para adolescentes y adultos; Señor Wooly sigue con canciones para la escuela, Twinkl reúne recursos escolares y Wordwall crea juegos.",
    chooseOther: ["Tus alumnos son niños de primaria.", "Enseñas vocabulario básico con canciones y juegos."], chooseUs: commonUs,
  },
  {
    slug: "alternativas-a-lesson-here", kind: "alternativas", other: "lesson-here", alternatives: ["spanishcue", "eletutor", "ensenar-espanol-online", "wordwall"],
    h1: "Alternativas a Lesson Here para profesores de ELE online",
    title: "Alternativas a Lesson Here para profesores de ELE | SpanishCue",
    description: "Alternativas a Lesson Here para dar ELE online: clases interactivas de A1 a C2, clases semanales en PDF y planificaciones por nivel, comparadas.",
    answer: "Si buscas algo distinto de Lesson Here, SpanishCue da clases interactivas de A1 a C2 con mundos 3D y seguimiento de alumnos, ELETUTOR publica clases semanales en PDF y Enseñar Español Online vende planificaciones por nivel.",
    chooseOther: ["Quieres un video guía por material.", "Das muchas clases de español para empresas."], chooseUs: commonUs,
  },
  {
    slug: "alternativas-a-eletutor", kind: "alternativas", other: "eletutor", alternatives: ["spanishcue", "lesson-here", "ensenar-espanol-online", "liveworksheets"],
    h1: "Alternativas a ELETUTOR para profesores de español",
    title: "Alternativas a ELETUTOR para profesores de español | SpanishCue",
    description: "Alternativas a ELETUTOR: bibliotecas interactivas para compartir pantalla y planificaciones en PDF por nivel, en una tabla.",
    answer: "Las alternativas a ELETUTOR dependen de cómo das clase: SpanishCue y Lesson Here para abrir la clase en pantalla, Enseñar Español Online para planificaciones en PDF por nivel y Liveworksheets para deberes autocorregibles.",
    chooseOther: ["Prefieres una clase nueva en PDF cada semana.", "Quieres que la plataforma también te ofrezca estudiantes."], chooseUs: commonUs,
  },
  {
    slug: "alternativas-a-ensenar-espanol-online", kind: "alternativas", other: "ensenar-espanol-online", alternatives: ["spanishcue", "lesson-here", "eletutor", "tpt"],
    h1: "Alternativas a Enseñar Español Online para profes de ELE",
    title: "Alternativas a Enseñar Español Online para profes de ELE | SpanishCue",
    description: "Alternativas a Enseñar Español Online: clases interactivas para compartir pantalla, clases semanales en PDF y recursos sueltos, comparados.",
    answer: "Si quieres algo más que PDF, SpanishCue y Lesson Here dan clases para abrir en pantalla; ELETUTOR publica una clase en PDF cada semana y TpT vende recursos sueltos de otros docentes.",
    chooseOther: ["Prefieres guías en PDF que sigues paso a paso.", "Quieres comprar un paquete por nivel y olvidarte."], chooseUs: commonUs,
  },
];

export const comparativaBySlug = new Map(comparativas.map((page) => [page.slug, page]));
export const comparativaPath = (page: Comparativa) => `${COMPARATIVAS_PATH}/${page.slug}`;
/** «Pack de gramática o suscripción» (Ale, 2026-12-03): SpanishCue's own ways to pay, compared. */
export const PACK_VS_SUB_PATH = `${COMPARATIVAS_PATH}/pack-de-gramatica-vs-suscripcion`;
/** «SpanishCue vs crear desde cero / Word y Excel» (app/comparativas/metodos.ts; paths written here to avoid an import cycle). */
export const METODO_SLUGS = ["spanishcue-vs-crear-material-desde-cero", "spanishcue-vs-word-y-excel"];
export const comparativaPaths = [COMPARATIVAS_PATH, ...comparativas.map(comparativaPath), PACK_VS_SUB_PATH, ...METODO_SLUGS.map((slug) => `${COMPARATIVAS_PATH}/${slug}`)];
