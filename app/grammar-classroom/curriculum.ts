/**
 * The grammar course: one pedagogical order, A0 → C2 (G001…G236, plus extension units G237+).
 * Public metadata only: never import a lesson body here. `sequence` is the class number; `catalogId`
 * is the stable technical key (saved progress, URLs, audio) and never changes. Existing classes keep
 * their id and URL; units still to be written reserve the id 300 + sequence. Extension units, added by
 * the coverage audit of 2026-10-20, take the next numbers so no class is renumbered, and are studied
 * right after the unit they extend: `courseUnits` lists every unit in study order.
 * Source: the course plan of 2026-10-20 (docs/curriculum/README.md).
 */
export type CourseLevel = 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
/** `live`: the class exists and opens. `planned`: in the course map, not written yet. */
export type CourseStatus = 'live' | 'planned';
export type CourseUnit = {
  sequence: number;
  code: string;
  catalogId: number;
  level: CourseLevel;
  title: string;
  /** Grammar topic id (the same list the library filters by). */
  category: string;
  /** Informative only: a teacher can open any class, self-study gets a suggestion, never a lock. */
  prerequisiteCodes: string[];
  canonicalSlug: string;
  status: CourseStatus;
  origin: 'existing' | 'new';
  /** Extension units only: the code of the unit they are studied after. */
  extends?: string;
  version: number;
};

export const COURSE_VERSION = 1;
export const courseLevels: CourseLevel[] = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

// [code, catalogId, level, category, title, canonical path, prerequisites besides the previous unit, status]
type Row = [string, number, CourseLevel, string, string, string, string[], CourseStatus];
const rows: Row[] = [
  ["G001",239,"A0","ser-estar","Tu primer «hola» y presentarte","/gramatica/clase-inicial",[],"live"],
  ["G002",40,"A1","concordancia","Sustantivos: nombrar personas, lugares y cosas","/la-fabrica-de-los-nombres",[],"live"],
  ["G003",303,"A1","concordancia","Género de sustantivos y terminaciones frecuentes","/gramatica/genero-de-sustantivos",[],"live"],
  ["G004",42,"A1","determinantes","Artículos definidos e indefinidos","/la-galeria-de-los-articulos",[],"live"],
  ["G005",305,"A1","concordancia","Plural de sustantivos y concordancia básica","/gramatica/plural-y-concordancia",["G003"],"live"],
  ["G006",41,"A1","concordancia","Adjetivos calificativos y concordancia","/el-atelier-de-la-concordancia",[],"live"],
  ["G007",307,"A1","concordancia","Posición habitual del adjetivo y sentido básico","/gramatica/posicion-del-adjetivo",[],"live"],
  ["G008",43,"A1","determinantes","Demostrativos: este, ese, aquel","/el-observatorio-de-las-distancias",[],"live"],
  ["G009",44,"A1","determinantes","Posesivos: mi, tu, su, nuestro","/la-casa-de-las-pertenencias",[],"live"],
  ["G010",46,"A1","pronombres","Pronombres sujeto y omisión del sujeto","/la-central-de-las-identidades",[],"live"],
  ["G011",311,"A1","ser-estar","Ser para identidad, profesión y procedencia","/gramatica/ser-identidad-y-origen",["G001"],"live"],
  ["G012",312,"A1","ser-estar","Estar para estados y lugares","/gramatica/estar-estados-y-lugares",[],"live"],
  ["G013",48,"A1","ser-estar","Hay frente a estar: existencia y ubicación","/la-ciudad-de-los-motores",[],"live"],
  ["G014",314,"A1","ser-estar","Tener y tener + edad / sensaciones","/gramatica/tener-edad-y-sensaciones",["G011","G012"],"live"],
  ["G015",110,"A1","concordancia","Concordancia dentro del grupo nominal","/grupos-de-palabras-con-sentido",[],"live"],
  ["G016",107,"A1","tiempos","Modo y tiempo verbal: orientarse antes de conjugar","/modo-vs-tiempo-verbal",[],"live"],
  ["G017",140,"A1","tiempos","Presente regular: -ar, -er, -ir","/sistema-verbal/presente-de-indicativo",[],"live"],
  ["G018",318,"A1","tiempos","Presente irregular: ser, estar, ir, tener","/gramatica/presente-irregular-ser-estar-ir-tener",["G011","G012"],"live"],
  ["G019",319,"A1","tiempos","Presente irregular: hacer, poner, salir, venir","/gramatica/presente-irregular-hacer-poner-salir-venir",["G017"],"live"],
  ["G020",320,"A1","tiempos","Presente con cambio vocálico: querer, poder, pedir","/gramatica/presente-con-cambio-vocalico",["G017"],"live"],
  ["G021",3,"A1","tiempos","Variantes tú, vos, usted, ustedes y vosotros","/clase/3",[],"live"],
  ["G022",111,"A1","oraciones","Preguntas sí/no y signos de interrogación","/de-palabras-a-oraciones-completas",[],"live"],
  ["G023",323,"A1","oraciones","Interrogativos con tilde: qué, quién, cuál, cuánto","/gramatica/interrogativos-con-tilde",[],"live"],
  ["G024",324,"A1","oraciones","Oraciones negativas y posición de no","/gramatica/oraciones-negativas",["G022","G017"],"live"],
  ["G025",211,"A1","oraciones","Conectores elementales: y, e, o, u, pero, ni","/conecta-la-frase",[],"live"],
  ["G026",212,"A1","oraciones","Porque y para + infinitivo: causa y finalidad","/ideas-dentro-de-ideas",[],"live"],
  ["G027",327,"A1","preposiciones","Preposiciones básicas a, de, en, con, sin","/gramatica/preposiciones-basicas",["G013"],"live"],
  ["G028",328,"A1","preposiciones","Contracciones al y del","/gramatica/contracciones-al-y-del",["G004"],"live"],
  ["G029",47,"A1","adverbios","Adverbios de lugar, tiempo y modo","/la-torre-de-las-coordenadas",[],"live"],
  ["G030",330,"A1","adverbios","Expresiones de frecuencia y hábito","/gramatica/frecuencia-y-habitos",["G017"],"live"],
  ["G031",331,"A1","pronombres","Verbos reflexivos cotidianos","/gramatica/verbos-reflexivos-cotidianos",["G010","G017"],"live"],
  ["G032",332,"A1","pronombres","Gustar y encantar + nombre / infinitivo","/gramatica/gustar-y-encantar",["G017","G010"],"live"],
  ["G033",333,"A1","pronombres","Pronombres tónicos tras preposición","/gramatica/pronombres-tras-preposicion",["G027"],"live"],
  ["G034",45,"A1","cantidad","Números, cantidades y cuantificadores básicos","/el-mercado-de-las-cantidades",[],"live"],
  ["G035",335,"A1","determinantes","Artículos con partes del cuerpo y ropa","/gramatica/articulos-cuerpo-y-ropa",["G004","G031"],"live"],
  ["G036",336,"A1","concordancia","Identificar y describir un objeto con varias pistas","/gramatica/describir-un-objeto",["G006","G007","G013"],"live"],
  ["G037",337,"A1","cantidad","Comparativos regulares: más, menos, tan ... como","/gramatica/comparativos-regulares",["G006","G034"],"live"],
  ["G038",338,"A1","adverbios","La hora, el día y la fecha","/gramatica/la-hora-el-dia-y-la-fecha",["G034","G027"],"live"],
  ["G039",339,"A1","perifrasis","Ir a + infinitivo: planes próximos","/gramatica/ir-a-infinitivo",["G018","G027"],"live"],
  ["G040",340,"A1","perifrasis","Querer, poder y tener que + infinitivo","/gramatica/querer-poder-tener-que",["G020"],"live"],
  ["G041",341,"A1","perifrasis","Estar + gerundio: acción en desarrollo","/gramatica/estar-gerundio",["G018","G017"],"live"],
  ["G042",106,"A1","pronombres","Objeto directo básico: lo, la, los, las","/la-estacion-de-los-dos-destinos",[],"live"],
  ["G043",343,"A1","oraciones","Oraciones simples: orden, afirmación y pregunta","/gramatica/oraciones-simples-orden",["G022","G024"],"live"],
  ["G044",344,"A1","oraciones","Microproducción A1: describir y pedir información","/gramatica/microproduccion-a1",["G023","G036"],"live"],
  ["G045",141,"A2","tiempos","Pretérito perfecto compuesto: experiencias","/sistema-verbal/preterito-perfecto-compuesto-indicativo",[],"live"],
  ["G046",346,"A2","tiempos","Participios regulares e irregulares frecuentes","/gramatica/participios-frecuentes",[],"live"],
  ["G047",142,"A2","tiempos","Pretérito indefinido regular","/sistema-verbal/preterito-perfecto-simple-indicativo",[],"live"],
  ["G048",348,"A2","tiempos","Pretérito indefinido irregular de alta frecuencia","/gramatica/indefinido-irregular",[],"live"],
  ["G049",143,"A2","tiempos","Imperfecto: hábitos y descripciones del pasado","/sistema-verbal/preterito-imperfecto-indicativo",[],"live"],
  ["G050",350,"A2","tiempos","Indefinido e imperfecto: evento y contexto","/gramatica/indefinido-e-imperfecto",["G048"],"live"],
  ["G051",351,"A2","tiempos","Perfecto e indefinido: variación regional","/gramatica/perfecto-e-indefinido-variacion",["G045","G047"],"live"],
  ["G052",352,"A2","perifrasis","Solía + infinitivo y costumbres antiguas","/gramatica/solia-infinitivo-y-costumbres-antiguas",[],"live"],
  ["G053",353,"A2","adverbios","Marcadores temporales: ayer, antes, ya, todavía","/gramatica/marcadores-temporales-ayer-antes-ya-todavia",[],"live"],
  ["G054",213,"A2","oraciones","Antes de, después de y cuando + indicativo","/antes-despues-cuando",[],"live"],
  ["G055",230,"A2","adverbios","Desde, desde hace, hace y llevar + gerundio","/gramatica/desde-hace-duracion",[],"live"],
  ["G056",356,"A2","perifrasis","Ir a + infinitivo frente al futuro simple","/gramatica/ir-a-infinitivo-frente-al-futuro",[],"live"],
  ["G057",144,"A2","tiempos","Futuro simple: planes, promesas y predicciones","/sistema-verbal/futuro-simple-indicativo",[],"live"],
  ["G058",358,"A2","imperativo","Imperativo afirmativo: tú, vos, usted","/gramatica/imperativo-afirmativo-tu-vos-usted",[],"live"],
  ["G059",145,"A2","imperativo","Imperativo negativo con subjuntivo de forma guiada","/sistema-verbal/imperativo",[],"live"],
  ["G060",360,"A2","pronombres","Pronombres reflexivos: rutinas y cambios de estado","/gramatica/pronombres-reflexivos-rutinas-y-cambios-de",[],"live"],
  ["G061",361,"A2","oraciones","Verbos de cambio básicos: ponerse, quedarse","/gramatica/verbos-de-cambio-basicos-ponerse-quedarse",[],"live"],
  ["G062",362,"A2","pronombres","Gustar, interesar, doler, faltar: concordancia","/gramatica/gustar-interesar-doler-faltar-concordancia",[],"live"],
  ["G063",363,"A2","pronombres","Objeto indirecto: le, les, me, te, nos","/gramatica/objeto-indirecto-le-les-me-te",[],"live"],
  ["G064",364,"A2","pronombres","Dos pronombres: se lo, me lo, te la","/gramatica/dos-pronombres-se-lo-me-lo",[],"live"],
  ["G065",365,"A2","pronombres","Posición de pronombres con infinitivo e imperativo","/gramatica/posicion-de-pronombres-con-infinitivo-e",[],"live"],
  ["G066",366,"A2","pronombres","Relativas especificativas con que","/gramatica/relativas-especificativas-con-que",[],"live"],
  ["G067",367,"A2","pronombres","Relativas con donde, cuando y lo que","/gramatica/relativas-con-donde-cuando-y-lo",[],"live"],
  ["G068",112,"A2","concordancia","Comparaciones: mejor, peor, mayor, menor","/expandir-y-precisar-descripciones",[],"live"],
  ["G069",369,"A2","cantidad","Superlativos relativos y absolutos frecuentes","/gramatica/superlativos-relativos-y-absolutos-frecuentes",[],"live"],
  ["G070",370,"A2","cantidad","Cuantificadores algo, nada, alguien, nadie","/gramatica/cuantificadores-algo-nada-alguien-nadie",[],"live"],
  ["G071",371,"A2","cantidad","Alguno, ninguno, mucho, poco, demasiado","/gramatica/alguno-ninguno-mucho-poco-demasiado",[],"live"],
  ["G072",372,"A2","oraciones","Doble negación: nadie, nada, nunca","/gramatica/doble-negacion-nadie-nada-nunca",[],"live"],
  ["G073",373,"A2","preposiciones","Preposiciones de movimiento y ubicación","/gramatica/preposiciones-de-movimiento-y-ubicacion",[],"live"],
  ["G074",374,"A2","preposiciones","Por y para: motivo y destino inicial","/gramatica/por-y-para-motivo-y-destino",[],"live"],
  ["G075",375,"A2","ser-estar","Ser, estar y llevar para descripciones cambiantes","/gramatica/ser-estar-y-llevar-para-descripciones",[],"live"],
  ["G076",376,"A2","voz","Se impersonal introductorio: instrucciones","/gramatica/se-impersonal-introductorio-instrucciones",[],"live"],
  ["G077",377,"A2","oraciones","Conectores de secuencia y explicación","/gramatica/conectores-de-secuencia-y-explicacion",[],"live"],
  ["G078",214,"A2","condicionales","Si + presente: condiciones reales","/si-pasa-esto",[],"live"],
  ["G079",379,"A2","oraciones","Preguntar sin imponer: podrías, te importaría","/gramatica/preguntar-sin-imponer-podrias-te-importaria",[],"live"],
  ["G080",380,"A2","perifrasis","Formas de obligación: hay que, deber, tener que","/gramatica/formas-de-obligacion-hay-que-deber",[],"live"],
  ["G081",113,"A2","oraciones","Orden de la frase y focalización sencilla","/una-oracion-puede-moverse",[],"live"],
  ["G082",382,"A2","tiempos","Construcciones con infinitivo, gerundio y participio","/gramatica/construcciones-con-infinitivo-gerundio-y-participio",[],"live"],
  ["G083",383,"A2","oraciones","Preguntas indirectas iniciales: no sé dónde","/gramatica/preguntas-indirectas-iniciales-no-se-donde",[],"live"],
  ["G084",384,"A2","tiempos","Expresar duración y frecuencia en pasado","/gramatica/expresar-duracion-y-frecuencia-en-pasado",[],"live"],
  ["G085",385,"A2","oraciones","Revisión narrativa A2 y mensajes prácticos","/gramatica/revision-narrativa-a2-y-mensajes-practicos",[],"live"],
  ["G086",18,"B1","tiempos","Revisión de pasados: contar y describir con intención","/past-b1",[],"live"],
  ["G087",147,"B1","tiempos","Pluscuamperfecto: hechos anteriores a otro pasado","/sistema-verbal/preterito-pluscuamperfecto-indicativo",[],"live"],
  ["G088",148,"B1","subjuntivo","Presente de subjuntivo: formación y usos esenciales","/sistema-verbal/presente-de-subjuntivo",[],"live"],
  ["G089",389,"B1","subjuntivo","Deseos: querer que, esperar que, ojalá","/gramatica/deseos-querer-que-esperar-que-ojala",[],"live"],
  ["G090",390,"B1","subjuntivo","Recomendaciones: sugerir que, aconsejar que","/gramatica/recomendaciones-sugerir-que-aconsejar-que",[],"live"],
  ["G091",391,"B1","subjuntivo","Valoraciones: es importante que, es bueno que","/gramatica/valoraciones-es-importante-que-es-bueno",[],"live"],
  ["G092",392,"B1","subjuntivo","Emociones y reacciones con que + subjuntivo","/gramatica/emociones-y-reacciones-con-que-subjuntivo",[],"live"],
  ["G093",393,"B1","subjuntivo","Opinión afirmativa frente a opinión negada","/gramatica/opinion-afirmativa-frente-a-opinion-negada",[],"live"],
  ["G094",394,"B1","subjuntivo","Duda, posibilidad y certeza en enunciados","/gramatica/duda-posibilidad-y-certeza-en-enunciados",[],"live"],
  ["G095",395,"B1","subjuntivo","Infinitivo o que + subjuntivo: mismo sujeto / otro","/gramatica/infinitivo-o-que-subjuntivo-mismo-sujeto",[],"live"],
  ["G096",396,"B1","subjuntivo","Imperativo y peticiones indirectas con subjuntivo","/gramatica/imperativo-y-peticiones-indirectas-con-subjuntivo",[],"live"],
  ["G097",149,"B1","subjuntivo","Perfecto de subjuntivo: pasado valorado desde ahora","/sistema-verbal/preterito-perfecto-subjuntivo",[],"live"],
  ["G098",398,"B1","oraciones","Temporales futuras: cuando, en cuanto, hasta que","/gramatica/temporales-futuras-cuando-en-cuanto-hasta",[],"live"],
  ["G099",399,"B1","oraciones","Finales: para que, a fin de que","/gramatica/finales-para-que-a-fin-de",[],"live"],
  ["G100",218,"B1","pronombres","Relativas con antecedente conocido o buscado","/la-persona-que-tengo-en-mente",[],"live"],
  ["G101",401,"B1","oraciones","Concesivas iniciales: aunque + indicativo","/gramatica/concesivas-iniciales-aunque-indicativo",[],"live"],
  ["G102",402,"B1","condicionales","Condiciones reales: si + presente y futuro","/gramatica/condiciones-reales-si-presente-y-futuro",[],"live"],
  ["G103",146,"B1","tiempos","Condicional simple: consejos, cortesía e hipótesis","/sistema-verbal/condicional-simple-indicativo",[],"live"],
  ["G104",31,"B1","condicionales","Condiciones y consejos en situaciones reales","/condicionales-b1",[],"live"],
  ["G105",231,"B1","preposiciones","Por y para: causa, propósito, plazo, destinatario","/gramatica/por-para-razones-objetivos",[],"live"],
  ["G106",406,"B1","perifrasis","Perífrasis incoativas: empezar a, ponerse a","/gramatica/perifrasis-incoativas-empezar-a-ponerse-a",[],"live"],
  ["G107",115,"B1","perifrasis","Perífrasis durativas: seguir + gerundio","/empezar-seguir-repetir-dejar-de-hacer",[],"live"],
  ["G108",408,"B1","perifrasis","Perífrasis terminativas: acabar de, dejar de","/gramatica/perifrasis-terminativas-acabar-de-dejar-de",[],"live"],
  ["G109",409,"B1","perifrasis","Volver a + infinitivo y repetición","/gramatica/volver-a-infinitivo-y-repeticion",[],"live"],
  ["G110",410,"B1","perifrasis","Acostumbrarse a, tratar de, pensar en","/gramatica/acostumbrarse-a-tratar-de-pensar-en",[],"live"],
  ["G111",411,"B1","pronombres","Pronombres personales y doble mención temática","/gramatica/pronombres-personales-y-doble-mencion-tematica",[],"live"],
  ["G112",412,"B1","pronombres","Relativos quien, el que, el cual introductorio","/gramatica/relativos-quien-el-que-el-cual",[],"live"],
  ["G113",413,"B1","pronombres","Lo que y lo de: referencias a ideas","/gramatica/lo-que-y-lo-de-referencias",[],"live"],
  ["G114",217,"B1","oraciones","Conectores de contraste: ni… ni, aunque, sin embargo","/pero-hay-un-matiz",[],"live"],
  ["G115",415,"B1","oraciones","Causales: ya que, puesto que, como","/gramatica/causales-ya-que-puesto-que-como",[],"live"],
  ["G116",416,"B1","oraciones","Consecutivas: así que, por eso, de modo que","/gramatica/consecutivas-asi-que-por-eso-de",[],"live"],
  ["G117",417,"B1","oraciones","Conectores argumentativos: además, incluso, en cambio","/gramatica/conectores-argumentativos-ademas-incluso-en-cambio",[],"live"],
  ["G118",418,"B1","discurso","Discurso referido introductorio: dijo que / pidió que","/gramatica/discurso-referido-introductorio-dijo-que-pidio",[],"live"],
  ["G119",419,"B1","voz","Se pasivo y se impersonal introductorio","/gramatica/se-pasivo-y-se-impersonal-introductorio",[],"live"],
  ["G120",420,"B1","ser-estar","Estar + participio para estados resultantes","/gramatica/estar-participio-para-estados-resultantes",[],"live"],
  ["G121",421,"B1","ser-estar","Diferencia entre ser + participio y estar + participio","/gramatica/diferencia-entre-ser-participio-y-estar",[],"live"],
  ["G122",422,"B1","pronombres","Orden de pronombres y clíticos más complejo","/gramatica/orden-de-pronombres-y-cliticos-mas",[],"live"],
  ["G123",423,"B1","concordancia","Concordancia compleja con colectivos y cantidades","/gramatica/concordancia-compleja-con-colectivos-y-cantidades",[],"live"],
  ["G124",114,"B1","concordancia","Elipsis y reformulación: evitar repeticiones","/decir-mas-sin-repetir",[],"live"],
  ["G125",425,"B1","oraciones","Narración de anécdotas con marcadores","/gramatica/narracion-de-anecdotas-con-marcadores",[],"live"],
  ["G126",426,"B1","condicionales","Comparar hipótesis y posibilidades","/gramatica/comparar-hipotesis-y-posibilidades",[],"live"],
  ["G127",427,"B1","oraciones","Argumentación y toma de decisiones B1","/gramatica/argumentacion-y-toma-de-decisiones-b1",[],"live"],
  ["G128",150,"B2","subjuntivo","Imperfecto de subjuntivo: formas -ra y -se","/sistema-verbal/preterito-imperfecto-subjuntivo",[],"live"],
  ["G129",429,"B2","subjuntivo","Subjuntivo tras verbos de influencia en pasado","/gramatica/subjuntivo-tras-verbos-de-influencia-en",[],"live"],
  ["G130",430,"B2","tiempos","Correlación temporal: presente, pasado y futuro","/gramatica/correlacion-temporal-presente-pasado-y-futuro",[],"live"],
  ["G131",219,"B2","condicionales","Si + imperfecto de subjuntivo + condicional","/si-fuera-distinto",[],"live"],
  ["G132",23,"B2","condicionales","Condiciones del pasado y resultados alternativos","/condicionales",[],"live"],
  ["G133",151,"B2","subjuntivo","Pluscuamperfecto de subjuntivo: pasado no realizado","/sistema-verbal/preterito-pluscuamperfecto-subjuntivo",[],"live"],
  ["G134",152,"B2","tiempos","Condicional compuesto: hipótesis y reproches","/sistema-verbal/condicional-compuesto-indicativo",[],"live"],
  ["G135",435,"B2","condicionales","Condicionales mixtas: pasado y consecuencia presente","/gramatica/condicionales-mixtas-pasado-y-consecuencia-presente",[],"live"],
  ["G136",436,"B2","subjuntivo","Como si + imperfecto / pluscuamperfecto subjuntivo","/gramatica/como-si-imperfecto-pluscuamperfecto-subjuntivo",[],"live"],
  ["G137",220,"B2","oraciones","Concesión: aunque + indicativo / subjuntivo","/aunque-cambie-el-dato",[],"live"],
  ["G138",438,"B2","oraciones","A pesar de que, por mucho que, por más que","/gramatica/a-pesar-de-que-por-mucho",[],"live"],
  ["G139",439,"B2","subjuntivo","Temporales con subjuntivo para futuro incierto","/gramatica/temporales-con-subjuntivo-para-futuro-incierto",[],"live"],
  ["G140",440,"B2","subjuntivo","Finales con subjuntivo: con el fin de que, sin que","/gramatica/finales-con-subjuntivo-con-el-fin",[],"live"],
  ["G141",441,"B2","cantidad","Subordinadas modales y comparativas irreales","/gramatica/subordinadas-modales-y-comparativas-irreales",[],"live"],
  ["G142",234,"B2","pronombres","Relativos con preposición: de quien, a quien, con el que","/gramatica/relativos-con-preposicion",[],"live"],
  ["G143",443,"B2","pronombres","Cuyo/a/os/as y relativos de posesión","/gramatica/cuyo-a-os-as-y-relativos",[],"live"],
  ["G144",444,"B2","oraciones","Referentes abstractos: lo cual, lo que, aquello que","/gramatica/referentes-abstractos-lo-cual-lo-que",[],"live"],
  ["G145",445,"B2","oraciones","Antecedentes desconocidos: dondequiera que, cualquiera que","/gramatica/antecedentes-desconocidos-dondequiera-que-cualquiera-que",[],"live"],
  ["G146",233,"B2","discurso","Estilo indirecto: afirmaciones, preguntas, mandatos","/gramatica/estilo-indirecto-transmitir",[],"live"],
  ["G147",447,"B2","discurso","Cambio de deícticos: aquí/allí, hoy/ese día","/gramatica/cambio-de-deicticos-aqui-alli-hoy",[],"live"],
  ["G148",232,"B2","voz","Pasiva perifrástica: ser + participio","/gramatica/pasiva-impersonal-informar",[],"live"],
  ["G149",449,"B2","voz","Se pasivo, se impersonal y activo contrastados","/gramatica/se-pasivo-se-impersonal-y-activo",[],"live"],
  ["G150",450,"B2","voz","Se accidental y responsabilidad atenuada","/gramatica/se-accidental-y-responsabilidad-atenuada",[],"live"],
  ["G151",117,"B2","preposiciones","Verbos que rigen preposición: confiar en, depender de","/verbos-que-piden-una-estructura",[],"live"],
  ["G152",452,"B2","concordancia","Oraciones sustantivas complejas: el hecho de que","/gramatica/oraciones-sustantivas-complejas-el-hecho-de",[],"live"],
  ["G153",453,"B2","subjuntivo","Oraciones causales avanzadas: no porque + subjuntivo","/gramatica/oraciones-causales-avanzadas-no-porque-subjuntivo",[],"live"],
  ["G154",235,"B2","oraciones","Consecutivas de intensidad: tan, tanto, tal… que","/gramatica/consecuencias-tan-tanto",[],"live"],
  ["G155",455,"B2","cantidad","Comparativas proporcionales: cuanto más, más","/gramatica/comparativas-proporcionales-cuanto-mas-mas",[],"live"],
  ["G156",456,"B2","oraciones","Conectores de concesión y objeción","/gramatica/conectores-de-concesion-y-objecion",[],"live"],
  ["G157",457,"B2","concordancia","Participios y adjetivos resultativos","/gramatica/participios-y-adjetivos-resultativos",[],"live"],
  ["G158",458,"B2","perifrasis","Perífrasis de obligación e inferencia","/gramatica/perifrasis-de-obligacion-e-inferencia",[],"live"],
  ["G159",459,"B2","perifrasis","Perífrasis aspectuales avanzadas","/gramatica/perifrasis-aspectuales-avanzadas",[],"live"],
  ["G160",153,"B2","tiempos","Futuro compuesto: anterioridad y conjetura","/sistema-verbal/futuro-compuesto-indicativo",[],"live"],
  ["G161",461,"B2","condicionales","Futuro y condicional de probabilidad","/gramatica/futuro-y-condicional-de-probabilidad",[],"live"],
  ["G162",116,"B2","concordancia","Nominalización y grupos nominales complejos","/precision-grupo-nominal-adjetival",[],"live"],
  ["G163",463,"B2","pronombres","Pronombres: redundancia, duplicación y foco","/gramatica/pronombres-redundancia-duplicacion-y-foco",[],"live"],
  ["G164",464,"B2","discurso","Registro: cortesía, distancia y mandato","/gramatica/registro-cortesia-distancia-y-mandato",[],"live"],
  ["G165",465,"B2","oraciones","Conectores para exposición y refutación","/gramatica/conectores-para-exposicion-y-refutacion",[],"live"],
  ["G166",466,"B2","oraciones","Síntesis B2: debate, explicación y texto formal","/gramatica/sintesis-b2-debate-explicacion-y-texto",[],"live"],
  ["G167",37,"C1","subjuntivo","Concordancia temporal del subjuntivo en contextos complejos","/subjuntivo-pais-maravillas",[],"live"],
  ["G168",468,"C1","subjuntivo","Alternancia de indicativo y subjuntivo según postura","/gramatica/alternancia-de-indicativo-y-subjuntivo-segun",[],"live"],
  ["G169",469,"C1","subjuntivo","Subjuntivo en relativas no específicas y genéricas","/gramatica/subjuntivo-en-relativas-no-especificas-y",[],"live"],
  ["G170",470,"C1","oraciones","Alternancias en concesivas con valor pragmático","/gramatica/alternancias-en-concesivas-con-valor-pragmatico",[],"live"],
  ["G171",471,"C1","condicionales","Hipótesis remotas y contrafactualidad retórica","/gramatica/hipotesis-remotas-y-contrafactualidad-retorica",[],"live"],
  ["G172",472,"C1","condicionales","Condicionales elípticas: de + infinitivo / gerundio","/gramatica/condicionales-elipticas-de-infinitivo-gerundio",[],"live"],
  ["G173",473,"C1","oraciones","Modalidad epistémica: evidencialidad y grados de certeza","/gramatica/modalidad-epistemica-evidencialidad-y-grados-de",[],"live"],
  ["G174",474,"C1","condicionales","Probabilidad retrospectiva y condicional compuesto","/gramatica/probabilidad-retrospectiva-y-condicional-compuesto",[],"live"],
  ["G175",119,"C1","perifrasis","Aspecto y perífrasis: duración, fase, reiteración","/la-accion-vista-desde-dentro",[],"live"],
  ["G176",476,"C1","tiempos","Valores interpretativos del gerundio y participio","/gramatica/valores-interpretativos-del-gerundio-y-participio",[],"live"],
  ["G177",477,"C1","tiempos","Absolutas de participio y reducción de subordinadas","/gramatica/absolutas-de-participio-y-reduccion-de",[],"live"],
  ["G178",478,"C1","oraciones","Infinitivos dependientes y sujetos implícitos","/gramatica/infinitivos-dependientes-y-sujetos-implicitos",[],"live"],
  ["G179",479,"C1","pronombres","Relativas complejas: cuyo, el cual, lo cual","/gramatica/relativas-complejas-cuyo-el-cual-lo",[],"live"],
  ["G180",480,"C1","oraciones","Queísmo y dequeísmo: régimen y norma","/gramatica/queismo-y-dequeismo-regimen-y-norma",[],"live"],
  ["G181",481,"C1","pronombres","Pronombres átonos: leísmo, laísmo, loísmo y variedades","/gramatica/pronombres-atonos-leismo-laismo-loismo-y",[],"live"],
  ["G182",482,"C1","voz","Se medio, se reflexivo, se dativo ético","/gramatica/se-medio-se-reflexivo-se-dativo",[],"live"],
  ["G183",483,"C1","voz","Pasiva y estructuras impersonales con foco discursivo","/gramatica/pasiva-y-estructuras-impersonales-con-foco",[],"live"],
  ["G184",484,"C1","oraciones","Cambios de orden y focalización: tema/rema","/gramatica/cambios-de-orden-y-focalizacion-tema",[],"live"],
  ["G185",485,"C1","pronombres","Anteposición, dislocación y clíticos duplicados","/gramatica/anteposicion-dislocacion-y-cliticos-duplicados",[],"live"],
  ["G186",118,"C1","concordancia","Ambigüedad sintáctica y dos interpretaciones","/cuando-una-frase-puede-significar-dos-cosas",[],"live"],
  ["G187",487,"C1","concordancia","Elipsis verbal, nominal y anafórica avanzadas","/gramatica/elipsis-verbal-nominal-y-anaforica-avanzadas",[],"live"],
  ["G188",488,"C1","concordancia","Nominalizaciones evaluativas y densidad informativa","/gramatica/nominalizaciones-evaluativas-y-densidad-informativa",[],"live"],
  ["G189",489,"C1","oraciones","Conectores de reformulación: es decir, a saber, mejor dicho","/gramatica/conectores-de-reformulacion-es-decir-a",[],"live"],
  ["G190",490,"C1","oraciones","Conectores contraargumentativos y restrictivos","/gramatica/conectores-contraargumentativos-y-restrictivos",[],"live"],
  ["G191",491,"C1","oraciones","Atenuación: en cierto modo, hasta cierto punto","/gramatica/atenuacion-en-cierto-modo-hasta-cierto",[],"live"],
  ["G192",492,"C1","oraciones","Intensificación y énfasis: ni siquiera, incluso, vaya si","/gramatica/intensificacion-y-enfasis-ni-siquiera-incluso",[],"live"],
  ["G193",493,"C1","discurso","Polifonía y atribución: según, supuestamente, se dice","/gramatica/polifonia-y-atribucion-segun-supuestamente-se",[],"live"],
  ["G194",494,"C1","discurso","Citas indirectas y distanciamiento en textos","/gramatica/citas-indirectas-y-distanciamiento-en-textos",[],"live"],
  ["G195",495,"C1","concordancia","Concordancia especial y sujetos pospuestos","/gramatica/concordancia-especial-y-sujetos-pospuestos",[],"live"],
  ["G196",496,"C1","oraciones","Interrogativas retóricas y exclamativas complejas","/gramatica/interrogativas-retoricas-y-exclamativas-complejas",[],"live"],
  ["G197",497,"C1","oraciones","Puntuación de incisos, aclaraciones y conectores","/gramatica/puntuacion-de-incisos-aclaraciones-y-conectores",[],"live"],
  ["G198",498,"C1","discurso","Estilo formal: impersonalidad, cortesía y precisión","/gramatica/estilo-formal-impersonalidad-cortesia-y-precision",[],"live"],
  ["G199",499,"C1","oraciones","Estilo coloquial: estructuras expresivas y suspensión","/gramatica/estilo-coloquial-estructuras-expresivas-y-suspension",[],"live"],
  ["G200",500,"C1","tiempos","Uso no literal de tiempos verbales","/gramatica/uso-no-literal-de-tiempos-verbales",[],"live"],
  ["G201",154,"C1","tiempos","Pretérito anterior: reconocimiento en textos literarios","/sistema-verbal/preterito-anterior-indicativo",[],"live"],
  ["G202",155,"C1","subjuntivo","Futuro de subjuntivo: uso jurídico e histórico receptivo","/sistema-verbal/futuro-simple-subjuntivo",[],"live"],
  ["G203",503,"C1","oraciones","Oraciones restrictivas, explicativas y puntuación","/gramatica/oraciones-restrictivas-explicativas-y-puntuacion",[],"live"],
  ["G204",504,"C1","oraciones","Revisión argumentativa C1: coherencia, cohesión y matiz","/gramatica/revision-argumentativa-c1-coherencia-cohesion-y",[],"live"],
  ["G205",156,"C2","subjuntivo","Futuro perfecto de subjuntivo: reconocimiento histórico","/sistema-verbal/futuro-perfecto-subjuntivo",[],"live"],
  ["G206",506,"C2","tiempos","Reformulación moderna de tiempos históricos","/gramatica/reformulacion-moderna-de-tiempos-historicos",[],"live"],
  ["G207",507,"C2","subjuntivo","Selección fina de indicativo y subjuntivo según perspectiva","/gramatica/seleccion-fina-de-indicativo-y-subjuntivo",[],"live"],
  ["G208",508,"C2","condicionales","Valores discursivos del condicional de rumor","/gramatica/valores-discursivos-del-condicional-de-rumor",[],"live"],
  ["G209",509,"C2","oraciones","Correlaciones temporales complejas y cambios de plano","/gramatica/correlaciones-temporales-complejas-y-cambios-de",[],"live"],
  ["G210",510,"C2","oraciones","Subordinación múltiple sin pérdida de referentes","/gramatica/subordinacion-multiple-sin-perdida-de-referentes",[],"live"],
  ["G211",511,"C2","oraciones","Construcciones parentéticas y anacolutos controlados","/gramatica/construcciones-parenteticas-y-anacolutos-controlados",[],"live"],
  ["G212",512,"C2","concordancia","Elipsis compleja y recuperación inferencial","/gramatica/elipsis-compleja-y-recuperacion-inferencial",[],"live"],
  ["G213",513,"C2","oraciones","Ambigüedad intencional y ambigüedad accidental","/gramatica/ambiguedad-intencional-y-ambiguedad-accidental",[],"live"],
  ["G214",514,"C2","oraciones","Gramaticalidad, aceptabilidad y variación real","/gramatica/gramaticalidad-aceptabilidad-y-variacion-real",[],"live"],
  ["G215",515,"C2","discurso","Voseo, tuteo y ustedeo: cambios pragmáticos de registro","/gramatica/voseo-tuteo-y-ustedeo-cambios-pragmaticos",[],"live"],
  ["G216",516,"C2","tiempos","Variación regional del pasado perfecto y evidencialidad","/gramatica/variacion-regional-del-pasado-perfecto-y",[],"live"],
  ["G217",517,"C2","pronombres","Leísmo y régimen pronominal en variedades cultas","/gramatica/leismo-y-regimen-pronominal-en-variedades",[],"live"],
  ["G218",518,"C2","perifrasis","Perífrasis discursivas de ironía y distanciamiento","/gramatica/perifrasis-discursivas-de-ironia-y-distanciamiento",[],"live"],
  ["G219",519,"C2","oraciones","Foco, presuposición y estructura informativa","/gramatica/foco-presuposicion-y-estructura-informativa",[],"live"],
  ["G220",520,"C2","oraciones","Tema, rema y orden marcado en textos complejos","/gramatica/tema-rema-y-orden-marcado-en",[],"live"],
  ["G221",521,"C2","oraciones","Modalización sutil: certeza, reserva e insinuación","/gramatica/modalizacion-sutil-certeza-reserva-e-insinuacion",[],"live"],
  ["G222",522,"C2","discurso","Cortesía estratégica y amenaza a la imagen","/gramatica/cortesia-estrategica-y-amenaza-a-la",[],"live"],
  ["G223",523,"C2","oraciones","Ironía, litotes y negación pragmática","/gramatica/ironia-litotes-y-negacion-pragmatica",[],"live"],
  ["G224",524,"C2","oraciones","Marcadores conversacionales de negociación fina","/gramatica/marcadores-conversacionales-de-negociacion-fina",[],"live"],
  ["G225",525,"C2","discurso","Discursos académicos: cautela metodológica","/gramatica/discursos-academicos-cautela-metodologica",[],"live"],
  ["G226",526,"C2","discurso","Discursos jurídicos y administrativos: sintaxis densa","/gramatica/discursos-juridicos-y-administrativos-sintaxis-densa",[],"live"],
  ["G227",527,"C2","discurso","Discursos periodísticos: atribución y precisión","/gramatica/discursos-periodisticos-atribucion-y-precision",[],"live"],
  ["G228",528,"C2","discurso","Reformulación entre registro técnico y cotidiano","/gramatica/reformulacion-entre-registro-tecnico-y-cotidiano",[],"live"],
  ["G229",529,"C2","oraciones","Paráfrasis avanzada preservando compromiso epistémico","/gramatica/parafrasis-avanzada-preservando-compromiso-epistemico",[],"live"],
  ["G230",530,"C2","oraciones","Conectores raros y valores específicos","/gramatica/conectores-raros-y-valores-especificos",[],"live"],
  ["G231",531,"C2","oraciones","Puntuación avanzada: punto y coma, dos puntos e incisos","/gramatica/puntuacion-avanzada-punto-y-coma-dos",[],"live"],
  ["G232",532,"C2","oraciones","Ortografía académica y variación admisible","/gramatica/ortografia-academica-y-variacion-admisible",[],"live"],
  ["G233",533,"C2","oraciones","Sintaxis textual: cohesión anafórica de largo alcance","/gramatica/sintaxis-textual-cohesion-anaforica-de-largo",[],"live"],
  ["G234",534,"C2","oraciones","Análisis crítico de sesgos sintácticos y presuposiciones","/gramatica/analisis-critico-de-sesgos-sintacticos-y",[],"live"],
  ["G235",535,"C2","oraciones","Producción y revisión de ensayo argumentativo C2","/gramatica/produccion-y-revision-de-ensayo-argumentativo",[],"live"],
  ["G236",536,"C2","oraciones","Proyecto C2: mediación, síntesis y defensa de posturas","/gramatica/proyecto-c2-mediacion-sintesis-y-defensa",[],"live"],
  // Extension units (coverage audit 2026-10-20, docs/curriculum/auditoria-cobertura-pcic-mcer-2026-10-20.md §3).
  ["G237",537,"B1","ser-estar","Ser y estar con adjetivos que cambian de significado","/gramatica/ser-y-estar-con-adjetivos-que-cambian-de-significado",[],"live"],
  ["G238",538,"B1","perifrasis","Verbos de cambio: hacerse, volverse, convertirse en, llegar a ser","/gramatica/verbos-de-cambio-hacerse-volverse-convertirse-en",[],"live"],
  ["G239",539,"B2","condicionales","Condiciones con otros nexos","/gramatica/condiciones-con-otros-nexos",[],"live"],
  ["G240",540,"A2","cantidad","Diminutivos, aumentativos y valor afectivo","/gramatica/diminutivos-aumentativos-y-valor-afectivo",[],"live"],
  ["G241",541,"A2","determinantes","Posesivos tónicos: mío, tuyo, suyo","/gramatica/posesivos-tonicos-mio-tuyo-suyo",[],"live"],
  ["G242",542,"A2","adverbios","Adverbios en -mente: decir cómo se hace algo","/gramatica/adverbios-en-mente-como-se-hace-algo",[],"live"],
  ["G243",543,"B1","cantidad","Sustantivos contables y no contables","/gramatica/sustantivos-contables-y-no-contables",[],"live"],
  ["G244",544,"B2","voz","Hablar en general: uno, tú genérico y «dicen que»","/gramatica/hablar-en-general-uno-tu-generico-y-dicen-que",[],"live"],
  ["G245",545,"C1","ser-estar","Resultar, quedar, seguir: verbos casi copulativos","/gramatica/resultar-quedar-seguir-verbos-casi-copulativos",[],"live"],
  ["G246",546,"C1","tiempos","El infinitivo como nombre y como orden","/gramatica/el-infinitivo-como-nombre-y-como-orden",[],"live"],
  ["G247",547,"C1","concordancia","Adjetivos de relación y adjetivos que funcionan como adverbios","/gramatica/adjetivos-de-relacion-y-adjetivos-adverbiales",[],"live"],
  ["G248",548,"C2","tiempos","Verbos defectivos: soler, atañer, concernir, abolir","/gramatica/verbos-defectivos-soler-ataner-concernir-abolir",[],"live"],
  ["G249",549,"A2","cantidad","Números, dinero y monedas del mundo hispano","/gramatica/numeros-dinero-y-monedas-del-mundo-hispano",[],"live"],
  ["G250",550,"A2","pronombres","Todos los pronombres juntos: el gran mix","/gramatica/mix-de-pronombres-todos-los-pronombres-juntos",["G060","G063","G064","G065","G241"],"live"],
  ["G251",551,"A1","cantidad","Los números cardinales: del 0 a los millones","/gramatica/numeros-cardinales-del-cero-a-los-millones",[],"live"],
];

/** Extension unit → the unit it is studied after. */
const extensionAfter: Record<string, string> = { G237: 'G121', G238: 'G110', G239: 'G135', G240: 'G069', G241: 'G071', G242: 'G053', G243: 'G123', G244: 'G149', G245: 'G176', G246: 'G178', G247: 'G188', G248: 'G214', G249: 'G070', G250: 'G071', G251: 'G034' };

const numbered: CourseUnit[] = rows.map(([code, catalogId, level, category, title, canonicalSlug, extra, status], index) => {
  const after = extensionAfter[code];
  return {
    sequence: index + 1, code, catalogId, level, title, category, canonicalSlug, status,
    prerequisiteCodes: after ? [after, ...extra] : index ? [rows[index - 1][0], ...extra] : [...extra],
    origin: catalogId === 300 + index + 1 ? 'new' : 'existing', ...(after ? { extends: after } : {}), version: COURSE_VERSION,
  };
});

export const courseUnits: CourseUnit[] = numbered.filter(unit => !unit.extends).flatMap(unit => [unit, ...numbered.filter(extension => extension.extends === unit.code)]);

const byCatalogId = new Map(courseUnits.map(unit => [unit.catalogId, unit]));
export const courseUnitById = (catalogId: number) => byCatalogId.get(catalogId);
/** «Clase 017»: the number the learner sees. */
export const classNumber = (sequence: number) => `Clase ${String(sequence).padStart(3, '0')}`;

export type CourseLink = { sequence: number; code: string; title: string; href: string };
const link = (unit: CourseUnit): CourseLink => ({ sequence: unit.sequence, code: unit.code, title: unit.title, href: unit.canonicalSlug });

/** Where a class sits in the course: its number and the nearest classes that already open, before and after. */
export function coursePosition(catalogId: number) {
  const unit = byCatalogId.get(catalogId);
  if (!unit) return undefined;
  const live = courseUnits.filter(u => u.status === 'live' || u === unit);
  const at = live.indexOf(unit);
  const before = live.slice(0, at).filter(u => u.status === 'live').at(-1);
  const after = live.slice(at + 1).find(u => u.status === 'live');
  return { sequence: unit.sequence, code: unit.code, level: unit.level, total: courseUnits.length, prev: before && link(before), next: after && link(after) };
}
export type CoursePosition = NonNullable<ReturnType<typeof coursePosition>>;
