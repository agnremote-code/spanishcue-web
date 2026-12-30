import type { GuiaPage } from "./guias";

/**
 * Seasonal guide for March (2026-12-30, thread «SEO tanda 3»): Día Internacional de la Mujer, 8 March (a Monday in
 * 2027). Google's autocomplete shows teachers typing «día de la mujer clase ele», «clase sobre el día de la mujer»,
 * «plan de clases día de la mujer» and «actividades para el día de la mujer en clase», and the site had nothing on
 * it. Published in January so that it is indexed before the two weeks that lead to 8 March. Same shape and rules
 * as ./guias-febrero: the sections `ocho-actividades`, `por-nivel`, `vocabulario`, `referentes`, `errores` and
 * `sesion-45` are also the PDF of the guide (scripts/descargas/build-captacion.mjs), so their ids stay.
 */
const G = "/material-ele/guia";
const published = "2026-12-30";

export const marzoGuias: GuiaPage[] = [
  {
    slug: "actividades-del-dia-de-la-mujer-para-clase-de-espanol",
    path: `${G}/actividades-del-dia-de-la-mujer-para-clase-de-espanol`,
    title: "Día de la Mujer (8M) en clase de español: 8 actividades ELE (A1–C1)",
    description: "Actividades del Día de la Mujer para clase de español, de A1 a C1: profesiones en femenino, biografías, antes y ahora, opiniones y un debate. Para imprimir.",
    h1: "Actividades del Día de la Mujer para clase de español (A1–C1)",
    kicker: "Guía estacional · Marzo",
    intro: "Ocho actividades para trabajar el 8 de marzo en la clase de español, de A1 a C1: profesiones en femenino, una mujer importante en la vida de cada alumno, biografías de mujeres del mundo hispano, la vida de antes y la de ahora, opiniones con subjuntivo y un debate sobre el lenguaje. Con el vocabulario por nivel y una sesión de 45 minutos. Esta página se imprime en PDF con el botón de arriba.",
    keywords: ["día de la mujer clase de español", "actividades del día de la mujer ELE", "8M clase de ELE", "8 de marzo actividades español", "mujeres del mundo hispano clase de español"],
    published,
    lessonIds: [613, 348, 391, 393, 350],
    sections: [
      {
        id: "por-que-funciona",
        title: "Por qué el 8 de marzo funciona en clase (y cómo tratarlo sin sermones)",
        blocks: [
          { type: "p", text: "El 8 de marzo es el Día Internacional de la Mujer. Naciones Unidas lo celebra desde 1975, el Año Internacional de la Mujer, y en 1977 su Asamblea General invitó a todos los países a dedicar un día a los derechos de las mujeres. En 2027 cae en lunes, así que la clase de esa semana llega justo a tiempo. En España y en buena parte de América Latina el día se nombra también como 8M, la forma corta que se lee en carteles, titulares y redes, y eso ya es vocabulario real para los alumnos." },
          { type: "p", text: "Para que la clase funcione conviene partir de historias y de datos, no de consignas. Las actividades de esta guía hacen hablar de personas concretas: la abuela, una profesora que marcó al alumno, una científica, una pintora o una presidenta. Las opiniones llegan después, cuando el grupo ya tiene vocabulario para matizar. El tema recicla contenidos que ya están en el programa: el género de los sustantivos en A1, el indefinido para las biografías en A2, el contraste entre imperfecto y presente en B1, las valoraciones con subjuntivo en B1 y B2 y la argumentación en C1. Si tienes poco tiempo para preparar, empieza por la guía [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido)." },
        ],
      },
      {
        id: "ocho-actividades",
        title: "Ocho actividades del Día de la Mujer, de A1 a C1",
        blocks: [
          { type: "ol", items: [
            "**Profesiones en femenino (A1, 8 min).** Objetivo: el género de los sustantivos de profesión. El profesor dice una profesión en masculino y los alumnos dan el femenino: el médico y la médica, el profesor y la profesora, el juez y la jueza, el piloto y la piloto, el periodista y la periodista. Después cada alumno elige tres profesiones y dice qué mujer conoce que hace ese trabajo. Actividad completa: [A qué se dedica](/material-ele/actividad/a-que-se-dedica); repaso en los [ejercicios de género y número](/material-ele/ejercicio/genero-y-numero).",
            "**Una mujer importante en mi vida (A1–A2, 10 min).** Objetivo: describir a una persona con ser, tener y adjetivos. Cada alumno trae la foto de una mujer de su familia o de su entorno y la presenta en cinco frases: quién es, cómo es, a qué se dedica, qué le gusta y por qué es importante para él o para ella. La clase hace una pregunta a cada uno. Actividad base: [Describe y adivina](/material-ele/actividad/describe-y-adivina); práctica de los [adjetivos](/material-ele/ejercicio/adjetivos).",
            "**Biografías en seis tarjetas (A2, 12 min).** Objetivo: el pretérito indefinido, regular e irregular, para contar una vida. Cada grupo recibe seis tarjetas desordenadas con la vida de una mujer del mundo hispano, por ejemplo Gabriela Mistral: nació en Chile, fue maestra, escribió poesía y en 1945 ganó el Premio Nobel de Literatura. El grupo ordena las tarjetas y presenta la biografía a la clase. Repaso de las formas en los [ejercicios de pretérito indefinido](/material-ele/ejercicio/preterito-indefinido).",
            "**Adivina quién es (A2–B1, 10 min).** Objetivo: hacer preguntas cerradas en pasado y en presente. El profesor piensa en una mujer conocida y los alumnos tienen veinte preguntas de sí o no para adivinar quién es: si vivió en el siglo XX, si era artista, si nació en América. Después cada alumno piensa en otra y la clase pregunta. Actividad completa: [Veinte preguntas con pista](/material-ele/actividad/veinte-preguntas-con-pista).",
            "**La vida de mi abuela y la mía (B1, 12 min).** Objetivo: imperfecto para la vida de antes y presente para la de ahora. Cada alumno compara la vida de su abuela, o de una mujer mayor que conoce, con la suya: estudios, trabajo, casa, tiempo libre y decisiones. «Mi abuela no podía abrir una cuenta en el banco sin permiso; yo tengo la mía desde los dieciocho.» Actividad completa: [Antes y ahora](/material-ele/actividad/antes-y-ahora); práctica en los [ejercicios de pretérito imperfecto](/material-ele/ejercicio/preterito-imperfecto).",
            "**Es injusto que… (B1–B2, 10 min).** Objetivo: valorar con «es injusto que», «es lógico que» y «me parece importante que» + subjuntivo. El profesor da seis frases sobre el trabajo, los cuidados y el deporte, sin cifras para discutir: dos personas cobran distinto por el mismo puesto, un equipo femenino entrena en el peor horario, un padre pide la baja para cuidar a su hijo. Cada alumno elige tres y las valora. Clase de gramática: [Valoraciones: es importante que, es bueno que](/gramatica/valoraciones-es-importante-que-es-bueno); práctica en los [ejercicios de subjuntivo](/material-ele/ejercicio/subjuntivo).",
            "**Mejor o peor que hace veinte años (B2, 12 min).** Objetivo: comparar con matiz: mucho más, bastante menos, cada vez más. En grupos, los alumnos comparan cómo era la situación de las mujeres hace veinte años y cómo es ahora en cinco ámbitos: estudios, política, ciencia, deporte y vida en casa. Cada grupo presenta un ámbito que ha mejorado y uno en el que todavía falta camino. Actividad base: [Mejor o peor que hace diez años](/material-ele/actividad/mejor-o-peor-que-hace-diez-anos); repaso de los [comparativos](/material-ele/ejercicio/comparativos-y-superlativos).",
            "**El debate de las palabras (B2–C1, 15 min).** Objetivo: argumentar, conceder y matizar con «aunque» + subjuntivo. Tres afirmaciones para defender o rebatir: «decir la presidenta o la jueza cambia la manera de pensar», «el masculino genérico incluye a todo el mundo» y «el 8M debería ser un día festivo». Cada grupo prepara dos argumentos y una concesión: «Aunque la lengua no cambie la realidad por sí sola, …». Actividades base: [Debate con condiciones](/material-ele/actividad/debate-con-condiciones) y [Lo sé, lo dudo, lo concedo](/material-ele/actividad/lo-se-lo-dudo-lo-concedo); práctica de las [oraciones concesivas](/material-ele/ejercicio/oraciones-concesivas).",
          ] },
        ],
      },
      {
        id: "por-nivel",
        title: "Qué cambia de un nivel a otro",
        blocks: [
          { type: "ul", items: [
            "**A1:** profesiones, familia y descripción de personas con «es», «tiene» y «trabaja de». Nada de pasado: el tema se queda en presentar a una mujer cercana.",
            "**A2:** biografías breves en indefinido, con fechas y lugares; es el momento de repasar los irregulares más frecuentes, como fue, hizo, tuvo y pudo.",
            "**B1:** el contraste entre la vida de antes en imperfecto y la de ahora en presente, y las primeras valoraciones con subjuntivo.",
            "**B2:** comparaciones con matiz y opiniones negadas con «no creo que» + subjuntivo; para afinar, la clase [Opinión afirmativa frente a opinión negada](/gramatica/opinion-afirmativa-frente-a-opinion-negada).",
            "**C1:** debate sobre la lengua y sus usos, con concesivas, atenuación y cambios de registro; para el matiz, [Sí, pero...](/material-ele/actividad/si-pero).",
          ] },
          { type: "p", text: "Más material del tema por niveles en [sociedad y política](/material-ele/vocabulario/sociedad-y-politica), en [trabajo y profesiones](/material-ele/vocabulario/trabajo-y-profesiones) y en [historia](/material-ele/cultura/historia)." },
        ],
      },
      {
        id: "vocabulario",
        title: "Vocabulario del Día de la Mujer por nivel",
        blocks: [
          { type: "ul", items: [
            "**A1:** la mujer, la madre, la abuela, la hija, la amiga, el trabajo, la profesión, la médica, la profesora, la ingeniera, fuerte, inteligente, valiente.",
            "**A2:** nacer, estudiar, ganar un premio, la carrera, la escritora, la científica, la pintora, la deportista, la presidenta, famosa, importante.",
            "**B1:** la igualdad, los derechos, el voto, el sueldo, la conciliación, los cuidados, la jefa, la jueza, luchar por, conseguir, todavía falta.",
            "**B2–C1:** la brecha salarial, el techo de cristal, la paridad, la corresponsabilidad, el referente, la visibilidad, reivindicar, el masculino genérico, el lenguaje inclusivo.",
          ] },
          { type: "p", text: "Varias de estas palabras tienen más de una forma correcta: «la jueza» y «la juez», «la presidenta» y «la presidente» conviven en el uso, y la RAE recoge «jueza» y «presidenta». En clase conviene presentar la forma más frecuente en el país del profesor y decir que la otra también se oye. Para practicar el léxico por campos, los [ejercicios de vocabulario por temas](/material-ele/ejercicio/vocabulario-por-temas) siguen el mismo orden de niveles." },
        ],
      },
      {
        id: "referentes",
        title: "Seis mujeres del mundo hispano para llevar a clase",
        blocks: [
          { type: "ul", items: [
            "**Sor Juana Inés de la Cruz (México, siglo XVII):** monja, poeta y una de las grandes escritoras del barroco. Defendió el derecho de las mujeres a estudiar en su «Respuesta a sor Filotea de la Cruz».",
            "**Clara Campoamor (España):** diputada en 1931, defendió en las Cortes el voto de las mujeres, que quedó en la Constitución de ese año. Las españolas votaron por primera vez en unas elecciones generales en 1933.",
            "**Gabriela Mistral (Chile):** maestra y poeta. En 1945 fue la primera persona de América Latina que ganó el Premio Nobel de Literatura.",
            "**Frida Kahlo (México):** pintora conocida por sus autorretratos y por convertir su vida, su dolor y la cultura mexicana en tema de su obra. Su casa de Coyoacán, la Casa Azul, es hoy un museo.",
            "**Rigoberta Menchú (Guatemala):** activista maya k'iche' por los derechos de los pueblos indígenas. En 1992 recibió el Premio Nobel de la Paz.",
            "**Margarita Salas (España):** bioquímica. Su investigación sobre un virus de bacterias dio lugar a una técnica para copiar ADN que hoy se usa en laboratorios de todo el mundo.",
          ] },
          { type: "p", text: "Cada referente sirve para la actividad de las biografías: el profesor reparte una mujer por grupo y cada grupo escribe sus seis tarjetas. En América Latina, el primer voto femenino se celebró en Uruguay, en un plebiscito local de Cerro Chato, en 1927; es un buen dato para abrir la clase con una pregunta de adivinar. Más contexto cultural en [cine y literatura](/material-ele/cultura/cine-y-literatura)." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos al hablar de este tema en español",
        blocks: [
          { type: "ul", items: [
            "**«La problema de la igualdad».** «Problema», «tema» y «sistema» son masculinos aunque terminen en -a; «la mano» y «la foto» son femeninos aunque terminen en -o.",
            "**«Mi abuela tenía tres hijos en 1950».** Para un hecho terminado y fechado va el indefinido: «tuvo tres hijos», «se casó en 1950»; la descripción de fondo va en imperfecto: «vivía en un pueblo y trabajaba en una fábrica».",
            "**«Es injusto que las mujeres cobran menos».** Después de una valoración va subjuntivo: «es injusto que cobren menos».",
            "**«La mujer es más fuerte que el hombre en…» como verdad general.** En el debate conviene generalizar con prudencia: «muchas mujeres», «en muchos países», «según algunos estudios».",
            "**«Ella es una doctora muy famosa» en todos los países.** En muchos lugares «doctora» se usa para la médica, pero también es un título académico; «médica» evita la ambigüedad.",
            "**«Se luchó para los derechos».** Es «luchar por» algo: «lucharon por el derecho al voto».",
          ] },
        ],
      },
      {
        id: "sesion-45",
        title: "Una sesión de 45 minutos con las actividades del Día de la Mujer (A2–B1)",
        blocks: [
          { type: "ol", items: [
            "**Entrada (6 min).** Profesiones en femenino: el profesor dice diez profesiones en masculino y la clase da el femenino; dos de ellas tienen una sola forma.",
            "**Dato para abrir (4 min).** El profesor cuenta en un minuto por qué el 8 de marzo es el Día Internacional de la Mujer y pregunta en qué año votaron las mujeres por primera vez en el país de cada alumno.",
            "**Biografías (12 min).** Seis tarjetas por grupo con la vida de una mujer del mundo hispano: ordenarlas y contarla en indefinido.",
            "**Adivina quién es (8 min).** Un alumno piensa en una mujer de las biografías y los demás preguntan con sí o no.",
            "**Antes y ahora (12 min).** La vida de mi abuela y la mía: tres diferencias en imperfecto y presente, y una cosa que no ha cambiado.",
            "**Cierre (3 min).** Los tres errores más repetidos en la pizarra, sin nombres, y una frase correcta de cada alumno.",
          ] },
        ],
      },
      {
        id: "grupo-y-particular",
        title: "Clase particular online, grupos y adolescentes",
        blocks: [
          { type: "p", text: "Con un alumno por videollamada, las seis tarjetas de la biografía se comparten en pantalla desordenadas y el alumno las ordena en voz alta; después hace él las tarjetas de una mujer de su país y el profesor las ordena. Con grupos grandes, cada grupo trabaja una biografía distinta y la clase termina con una línea del tiempo en la pizarra con las seis. Con adolescentes funcionan mejor las deportistas, las científicas jóvenes y las creadoras de contenido que siguen, y el debate se cambia por una encuesta rápida a mano alzada con dos razones por respuesta." },
        ],
      },
      {
        id: "imprimir",
        title: "Cómo imprimir y seguir después del 8 de marzo",
        blocks: [
          { type: "p", text: "El botón de imprimir de esta página genera el PDF con las ocho actividades. Para el resto de la semana, las [preguntas de conversación por nivel](/material-ele/preguntas-de-conversacion) y los [juegos para clase de español](/material-ele/juegos-para-clase-de-espanol) dan para varias sesiones sin preparar nada." },
          { type: "p", text: "En febrero llegan San Valentín y el Carnaval: las [actividades de San Valentín para clase de español](/material-ele/guia/actividades-de-san-valentin-para-clase-de-espanol) y las [de Carnaval](/material-ele/guia/actividades-de-carnaval-para-clase-de-espanol) siguen el mismo formato." },
          { type: "p", text: "Si quieres una clase entera en pantalla, [Gente que deja huella](/gente-que-deja-huella) pone a hablar a cada nivel de las personas que marcan una vida, de los mentores al activismo y el legado, y encaja como continuación de «Una mujer importante en mi vida». Para la gramática de las biografías, [Pretérito indefinido irregular de alta frecuencia](/gramatica/indefinido-irregular) en A2, y para el contraste de pasados, [Indefinido e imperfecto](/gramatica/indefinido-e-imperfecto), que se abre entera con la cuenta gratis. Las demás son clases PRO; las actividades de esta página son gratis para todos los profesores que las necesiten." },
        ],
      },
    ],
    faq: [
      { question: "¿Desde cuándo se celebra el Día Internacional de la Mujer el 8 de marzo?", answer: "Naciones Unidas lo celebra el 8 de marzo desde 1975, el Año Internacional de la Mujer, y en 1977 su Asamblea General invitó a los países a dedicarle un día. En 2027 el 8 de marzo cae en lunes." },
      { question: "¿Qué actividad del Día de la Mujer sirve para A1?", answer: "«Profesiones en femenino»: el profesor dice una profesión en masculino, la clase da el femenino y cada alumno dice qué mujer conoce que hace ese trabajo. Solo hace falta el vocabulario de profesiones y «trabaja de»." },
      { question: "¿Cómo tratar el 8M en clase sin que se convierta en un sermón?", answer: "Partiendo de personas concretas y de datos: una mujer de la familia, biografías, la vida de antes y la de ahora. Las opiniones llegan al final, con estructuras para matizar como «es injusto que» + subjuntivo o «aunque», y siempre se puede estar de acuerdo o no." },
      { question: "¿Se dice «la jueza» o «la juez»?", answer: "Las dos formas se usan y la RAE recoge «jueza». Pasa lo mismo con «presidenta» y «presidente». En clase conviene presentar la más frecuente en tu país y decir que la otra también se oye." },
      { question: "¿Las actividades del Día de la Mujer son gratis?", answer: "Sí. La guía, las actividades enlazadas y el PDF son gratis. Las clases interactivas completas son PRO, salvo «Indefinido e imperfecto», que se abre entera con la cuenta gratis." },
    ],
    related: ["subjuntivo", "preguntas-de-conversacion", "juegos-para-clase-de-espanol"],
  },
];
