import type { GuiaPage } from "./guias";

/**
 * Seasonal guides for February (2026-12-22): San Valentín (14 February) and Carnaval (Carnival Tuesday is
 * 9 February 2027). Google's autocomplete shows teachers typing «san valentín ele», «actividades de san valentín
 * para la clase de español», «vocabulario san valentín español», «carnaval ele a1/a2/b2» and «vocabulario carnaval
 * ele», and the December guides of the same shape (Reyes, año nuevo) were getting 60–86 clicks in 28 days three
 * weeks after going live. Same shape and rules as ./guias: the sections `ocho-actividades`, `por-nivel`,
 * `vocabulario`, `variedades` / `carnavales` and `sesion-45` are also the PDF of each guide
 * (scripts/descargas/build-captacion.mjs), so their ids stay.
 */
const G = "/material-ele/guia";
const published = "2026-12-22";

export const febreroGuias: GuiaPage[] = [
  {
    slug: "actividades-de-san-valentin-para-clase-de-espanol",
    path: `${G}/actividades-de-san-valentin-para-clase-de-espanol`,
    title: "San Valentín en clase de español: 8 actividades ELE (A1–C1)",
    description: "Actividades de San Valentín para clase de español, de A1 a C1: gustos, amigo secreto, consejos y debate, con vocabulario del amor por nivel. Para imprimir.",
    h1: "Actividades de San Valentín para clase de español (A1–C1)",
    kicker: "Guía estacional · Febrero",
    intro: "Ocho actividades de San Valentín para la clase de español de febrero, de A1 a C1: gustos, amigo secreto, historias de parejas, consejos, «red flags» y un debate. Con el vocabulario del amor por nivel y lo que cambia entre España y América. Esta página se imprime en PDF con el botón de arriba.",
    keywords: ["san valentín clase de español", "actividades de san valentín ELE", "san valentín ELE A1 A2", "vocabulario de san valentín en español", "día del amor y la amistad clase de español"],
    published,
    lessonIds: [251, 246, 332, 390, 350],
    sections: [
      {
        id: "por-que-funciona",
        title: "Por qué San Valentín funciona en clase (y cómo evitar que incomode)",
        blocks: [
          { type: "p", text: "El 14 de febrero se celebra en casi todo el mundo hispano, pero no con el mismo nombre ni con la misma idea. En España es San Valentín o el Día de los Enamorados; en México y en buena parte de América Latina es el Día del Amor y la Amistad, y en Guatemala, el Día del Cariño: allí se felicita también a los amigos y a la familia. Esa diferencia ya es una conversación de clase, y resuelve el problema de siempre: no todos los alumnos tienen pareja ni ganas de hablar de ella." },
          { type: "p", text: "Por eso las actividades de esta guía hablan de gustos, de amigos, de parejas famosas o inventadas y de opiniones, nunca de la vida sentimental del alumno, salvo que él la traiga. El tema recicla contenidos que ya están en el programa: gustar en A1, pasados y verbos recíprocos en A2, consejos y subjuntivo en B1, argumentación en B2 y C1. Si tienes poco tiempo para preparar la clase, empieza por la guía [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido)." },
        ],
      },
      {
        id: "ocho-actividades",
        title: "Ocho actividades de San Valentín, de A1 a C1",
        blocks: [
          { type: "ol", items: [
            "**Corazones con gustos (A1, 8 min).** Objetivo: gustar y encantar con nombres e infinitivos. Cada alumno escribe en un corazón de papel tres cosas que le encantan y una que no le gusta nada. Se mezclan, se leen en voz alta y la clase adivina de quién es cada corazón: «A esta persona le encanta el café y no le gusta nada madrugar». Actividad completa: [Gustos en común](/material-ele/actividad/gustos-en-comun).",
            "**Amigo secreto con cumplidos (A1–A2, 10 min).** Objetivo: ser + adjetivo y dar las gracias. Cada alumno saca el nombre de un compañero y le escribe una tarjeta con dos cumplidos y un agradecimiento: «Eres muy paciente. Siempre ayudas a los demás. Gracias por explicarme los deberes». Las tarjetas se entregan sin firma y cada uno adivina quién se la ha escrito. Repaso: [ejercicios de adjetivos](/material-ele/ejercicio/adjetivos).",
            "**Cómo se conocieron (A2, 12 min).** Objetivo: indefinido y verbos recíprocos (se conocieron, se escribieron, se casaron). El profesor da seis frases desordenadas con la historia de una pareja inventada; los alumnos las ordenan y después cuentan cómo se conocieron sus abuelos, dos amigos o una pareja famosa. Actividad completa: [Nos conocemos, nos escribimos](/material-ele/actividad/nos-conocemos-nos-escribimos). Repaso de los pasados: la clase [Indefinido e imperfecto](/gramatica/indefinido-e-imperfecto), que se abre entera con la cuenta gratis.",
            "**¿Te quiero o te amo? (A2–B1, 8 min).** Objetivo: el vocabulario del afecto y su intensidad. En la pizarra, seis frases: «me caes bien», «me gustas», «te quiero», «te quiero mucho», «estoy enamorado de ti» y «te amo». Los alumnos las ordenan de menos a más y deciden a quién se le puede decir cada una: a un amigo, a la familia o a la pareja. Después las comparan con las de su idioma.",
            "**Busco a alguien que… (B1–B2, 10 min).** Objetivo: relativas con subjuntivo para hablar de alguien que todavía no se conoce. Cada alumno escribe el anuncio de un personaje famoso o inventado que busca compañero de piso, de viaje o de vida: «Busco a alguien que sepa cocinar y que no ronque». La clase adivina de quién es cada anuncio. Actividad completa: [Busco a alguien que](/material-ele/actividad/busco-a-alguien-que).",
            "**El consultorio sentimental (B1, 12 min).** Objetivo: aconsejar con «yo que tú» + condicional y con «te recomiendo que» + subjuntivo. Tres cartas breves de oyentes de un programa de radio: uno ha olvidado el aniversario, otra duda entre dos ciudades y dos personas, y un tercero no soporta al mejor amigo de su pareja. En parejas, los alumnos responden como locutores. Actividades: [Yo que tú](/material-ele/actividad/yo-que-tu) y [El consultorio](/material-ele/actividad/el-consultorio).",
            "**¿Red flag o no? (B1–B2, 12 min).** Objetivo: opinar, matizar y defender una postura. El profesor lee conductas de una primera cita o de una amistad: llega veinte minutos tarde sin avisar, habla solo de su trabajo, pide por ti sin preguntar. Cada alumno vota «red flag» o «no es para tanto» y lo justifica con «depende de», «a mí me parece que» y «no creo que» + subjuntivo. Actividad completa: [¿Red flag o no?](/material-ele/actividad/red-flag-o-no).",
            "**El debate de la media naranja (B2–C1, 15 min).** Objetivo: argumentar con concesivas y conectores. Tres afirmaciones para defender o rebatir: «la media naranja existe», «las aplicaciones de citas han mejorado las relaciones» y «la amistad dura más que el amor». Cada grupo prepara dos argumentos y una concesión: «Aunque las aplicaciones faciliten conocer gente, …». Actividad base: [Debate con condiciones](/material-ele/actividad/debate-con-condiciones); práctica: [oraciones concesivas](/material-ele/ejercicio/oraciones-concesivas).",
          ] },
        ],
      },
      {
        id: "por-nivel",
        title: "Qué cambia de un nivel a otro",
        blocks: [
          { type: "ul", items: [
            "**A1:** gustos y descripción de personas con «es», «tiene» y «le gusta». Nada de pasado: el tema se queda en corazones, tarjetas y cumplidos.",
            "**A2:** la historia de una pareja en indefinido, con verbos recíprocos; buen momento para repasar los [verbos reflexivos](/material-ele/ejercicio/verbos-reflexivos).",
            "**B1:** consejos con condicional y subjuntivo, y deseos con «ojalá»: [Ojalá, ojalá](/material-ele/actividad/ojala-ojala) encaja como cierre.",
            "**B2:** opinión matizada con «no creo que» + subjuntivo y verbos con preposición (enamorarse de, soñar con, confiar en), que se practican con [¿En qué piensas?](/material-ele/actividad/en-que-piensas).",
            "**C1:** debate con concesivas, ironía y cambios de registro; para afinar el matiz, [Sí, pero...](/material-ele/actividad/si-pero).",
          ] },
          { type: "p", text: "Más material del tema por niveles en [emociones y sentimientos](/material-ele/vocabulario/emociones-y-sentimientos) y en [fiestas y tradiciones](/material-ele/cultura/fiestas-y-tradiciones)." },
        ],
      },
      {
        id: "vocabulario",
        title: "Vocabulario de San Valentín por nivel",
        blocks: [
          { type: "ul", items: [
            "**A1:** el amor, el corazón, el beso, el abrazo, la flor, la rosa, el regalo, la tarjeta, el novio y la novia, los amigos, querer.",
            "**A2:** la pareja, la cita, enamorarse de, salir con, casarse con, el aniversario, la boda, romántico, cariñoso, celoso.",
            "**B1:** el flechazo, la media naranja, llevarse bien, echar de menos o extrañar, la relación a distancia, ser fiel, romper con, hacer las paces.",
            "**B2–C1:** el desamor, el compromiso, la convivencia, el amor platónico, dejar plantado, dar calabazas, estar colado por alguien, tener mariposas en el estómago.",
          ] },
          { type: "p", text: "Las expresiones coloquiales del último grupo se oyen sobre todo en España; en clase conviene presentarlas como frases que el alumno va a oír, no como frases que tiene que usar. Para practicar el léxico por campos, los [ejercicios de vocabulario por temas](/material-ele/ejercicio/vocabulario-por-temas) siguen el mismo orden de niveles." },
        ],
      },
      {
        id: "variedades",
        title: "España y América: lo que conviene explicar",
        blocks: [
          { type: "ul", items: [
            "**El nombre del día:** San Valentín o Día de los Enamorados en España y en el Río de la Plata; Día del Amor y la Amistad en México y en buena parte de América Latina; Día del Cariño en Guatemala.",
            "**La fecha:** Colombia celebra el Día del Amor y la Amistad el tercer sábado de septiembre, con el juego del amigo secreto, y Bolivia tiene su Día del Amor el 21 de septiembre, con la llegada de la primavera.",
            "**Te quiero y te amo:** en España «te quiero» sirve para la pareja, la familia y los amigos, y «te amo» suena solemne o literario; en gran parte de América «te amo» es habitual entre parejas y, en muchos países, también con la familia.",
            "**Novio y novia:** en Chile se dice «pololo» y «polola»; en Perú, Ecuador y Bolivia, «enamorado» y «enamorada». «Pareja» sirve en todas partes.",
            "**Echar de menos y extrañar:** la primera domina en España y la segunda en América; las dos se entienden en todos los países.",
            "**Sant Jordi:** en Cataluña, el 23 de abril es costumbre regalar un libro y una rosa; para muchos es el verdadero día de los enamorados.",
          ] },
          { type: "p", text: "Para grupos avanzados, la clase de C2 [voseo, tuteo y ustedeo](/gramatica/voseo-tuteo-y-ustedeo-cambios-pragmaticos) trabaja otras diferencias de variedad y de registro." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos al hablar de amor en español",
        blocks: [
          { type: "ul", items: [
            "**«Estoy enamorado con ella».** Es «enamorado de». También «casarse con», «salir con», «romper con» y «soñar con»: cada verbo pide su preposición, y se practican en los [ejercicios de preposiciones](/material-ele/ejercicio/preposiciones).",
            "**«Me gustas» por «me caes bien».** «Me gustas» expresa atracción; a un amigo o a un compañero se le dice «me caes bien».",
            "**«Te quiero» traducido palabra por palabra.** No significa «te deseo»: es la forma más común de expresar cariño.",
            "**«Tengo una fecha el sábado».** La fecha es el día del calendario; el encuentro es una cita.",
            "**«Estoy excitado por la cita».** El adjetivo que busca el alumno es «emocionado» o «ilusionado».",
            "**«Conocí mi novio en Madrid».** Con personas, el objeto directo lleva «a»: «conocí a mi novio».",
          ] },
        ],
      },
      {
        id: "sesion-45",
        title: "Una sesión de 45 minutos con las actividades de San Valentín (A2–B1)",
        blocks: [
          { type: "ol", items: [
            "**Entrada (7 min).** Corazones con gustos: cada alumno escribe sus tres cosas favoritas y la clase adivina de quién es cada corazón.",
            "**Cultura (6 min).** El profesor cuenta en dos minutos cómo se llama el 14 de febrero en España, en México y en Guatemala, y cuándo lo celebra Colombia. Los alumnos explican cómo es en su país y a quién se felicita.",
            "**Historia (12 min).** Cómo se conocieron: ordenar la historia de la pareja inventada y contar otra en indefinido, con al menos tres verbos recíprocos.",
            "**Vocabulario (8 min).** ¿Te quiero o te amo?: ordenar las seis frases por intensidad y decidir a quién se le dice cada una.",
            "**Consejos (9 min).** Una carta del consultorio sentimental. En A2, con «tienes que» y «puedes»; en B1, con «yo que tú» y condicional.",
            "**Cierre (3 min).** Los tres errores más repetidos en la pizarra, sin nombres, y una frase correcta de cada alumno.",
          ] },
        ],
      },
      {
        id: "grupo-y-particular",
        title: "Clase particular online, grupos y adolescentes",
        blocks: [
          { type: "p", text: "Con un alumno por videollamada, el profesor hace también su corazón y su tarjeta, y el amigo secreto se convierte en una tarjeta para alguien real de la vida del alumno, que puede enviar después de clase. Con grupos grandes, las tarjetas se escriben en parejas y el debate se hace en cuatro esquinas: cada esquina del aula es una postura y los alumnos cambian de esquina cuando un argumento los convence. Con adolescentes conviene quedarse en el lado de la amistad: amigo secreto, cumplidos y «red flags» de un buen amigo, sin preguntas sobre parejas." },
        ],
      },
      {
        id: "imprimir",
        title: "Cómo imprimir y seguir después de San Valentín",
        blocks: [
          { type: "p", text: "El botón de imprimir de esta página genera el PDF con las ocho actividades. Para el resto de la semana, las [preguntas de conversación por nivel](/material-ele/preguntas-de-conversacion) y los [juegos para clase de español](/material-ele/juegos-para-clase-de-espanol) dan para varias sesiones sin preparar nada." },
          { type: "p", text: "Ese mismo mes llega el Carnaval: las [actividades de Carnaval para clase de español](/material-ele/guia/actividades-de-carnaval-para-clase-de-espanol) siguen el mismo formato." },
          { type: "p", text: "Y el 8 de marzo, el Día Internacional de la Mujer: las [actividades del Día de la Mujer para clase de español](/material-ele/guia/actividades-del-dia-de-la-mujer-para-clase-de-espanol) tienen el mismo formato y su propio PDF." },
          { type: "p", text: "Si quieres una clase entera en pantalla, [El consultorio sentimental de la radio](/recursos/actividad-de-conversacion-a0-c2-el-consultorio-sentimental-de-la-radio) convierte la actividad de los consejos en una clase de conversación completa, con cartas de oyentes y dilemas de amor, amistad y familia, y [Speed dating de personajes](/recursos/actividad-de-conversacion-a0-c2-speed-dating-de-personajes) propone citas rápidas con personajes muy distintos en cada nivel. Para la gramática, [Gustar y encantar](/gramatica/gustar-y-encantar) en A1 y [Recomendaciones: sugerir que, aconsejar que](/gramatica/recomendaciones-sugerir-que-aconsejar-que) en B1. Son clases PRO; las actividades de esta página son gratis." },
        ],
      },
    ],
    faq: [
      { question: "¿Cuándo se celebra San Valentín en los países hispanos?", answer: "El 14 de febrero en casi todos. Colombia celebra el Día del Amor y la Amistad el tercer sábado de septiembre y Bolivia tiene su Día del Amor el 21 de septiembre. En Cataluña, además, el 23 de abril (Sant Jordi) se regalan libros y rosas." },
      { question: "¿Qué actividad de San Valentín sirve para A1?", answer: "«Corazones con gustos»: cada alumno escribe tres cosas que le encantan y la clase adivina de quién es cada corazón. Solo hacen falta «me gusta», «me encanta» y vocabulario básico." },
      { question: "¿Cómo trabajar San Valentín si los alumnos no tienen pareja o son adolescentes?", answer: "Con el enfoque del Día del Amor y la Amistad: amigo secreto, cumplidos, gustos y parejas famosas o inventadas. Ninguna actividad de la guía obliga a hablar de la vida sentimental propia." },
      { question: "¿Cuál es la diferencia entre «te quiero» y «te amo»?", answer: "«Te quiero» expresa cariño y se dice a la pareja, a la familia y a los amigos. «Te amo» es más intenso: en España suena solemne y en gran parte de América es habitual entre parejas." },
      { question: "¿Las actividades de San Valentín son gratis?", answer: "Sí. La guía, las actividades enlazadas y el PDF son gratis. Las clases interactivas completas son PRO, salvo «Indefinido e imperfecto», que se abre entera con la cuenta gratis." },
    ],
    related: ["gustar", "subjuntivo", "preguntas-de-conversacion", "juegos-para-clase-de-espanol"],
  },
  {
    slug: "actividades-de-carnaval-para-clase-de-espanol",
    path: `${G}/actividades-de-carnaval-para-clase-de-espanol`,
    title: "Carnaval en clase de español: 8 actividades ELE (A1–C1)",
    description: "Actividades de Carnaval para clase de español, de A1 a C1: disfraces, el desfile, normas, hipótesis y una chirigota, con vocabulario por nivel. Para imprimir.",
    h1: "Actividades de Carnaval para clase de español (A1–C1)",
    kicker: "Guía estacional · Febrero",
    intro: "Ocho actividades de Carnaval para la clase de español, de A1 a C1: disfraces, el desfile en directo, las normas de la fiesta, hipótesis sobre quién va detrás de la máscara y una chirigota escrita en clase. Con el vocabulario por nivel y los carnavales de Cádiz, Tenerife, Barranquilla, Oruro y Montevideo. Esta página se imprime en PDF con el botón de arriba.",
    keywords: ["carnaval clase de español", "actividades de carnaval ELE", "carnaval ELE A1 A2", "vocabulario de carnaval en español", "carnaval de Cádiz clase de español"],
    published,
    lessonIds: [249, 122, 282, 341, 350],
    sections: [
      {
        id: "por-que-funciona",
        title: "Por qué el Carnaval funciona en clase (y cuándo cae)",
        blocks: [
          { type: "p", text: "El Carnaval se celebra los días anteriores al Miércoles de Ceniza, así que cambia de fecha cada año: en 2027 el martes de Carnaval es el 9 de febrero. En el mundo hispano no hay un carnaval, hay muchos: el de Cádiz se canta, el de Santa Cruz de Tenerife se desfila, el de Barranquilla se baila, el de Oruro es una procesión de danzas y el de Montevideo dura más de un mes. Esa variedad da para comparar, que es lo que más hace hablar a un grupo." },
          { type: "p", text: "Además, el tema recicla contenidos que ya están en el programa: ropa y colores en A1, estar + gerundio y el imperfecto en A2, las normas y el «se» impersonal en B1, hipótesis en B2 y sátira en C1. Y permite algo que pocas fechas permiten: que el alumno hable siendo otra persona. Si tienes poco tiempo para preparar la clase, empieza por la guía [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido)." },
        ],
      },
      {
        id: "ocho-actividades",
        title: "Ocho actividades de Carnaval, de A1 a C1",
        blocks: [
          { type: "ol", items: [
            "**¿De qué vas disfrazado? (A1, 8 min).** Objetivo: ropa, colores y el verbo llevar. Cada alumno elige un disfraz y lo describe sin nombrarlo: «Llevo un sombrero negro, una camisa blanca y una espada». La clase adivina: «¡Vas de pirata!». Actividad base: [Describe y adivina](/material-ele/actividad/describe-y-adivina).",
            "**El desfile en directo (A1–A2, 10 min).** Objetivo: estar + gerundio. Con una foto o un vídeo sin sonido de un desfile, los alumnos son locutores de radio y cuentan lo que pasa: «Están bailando en la carroza, un grupo está tocando los tambores». Actividad base: [¿Qué están haciendo?](/material-ele/actividad/que-estan-haciendo); práctica: [estar + gerundio](/material-ele/ejercicio/estar-gerundio).",
            "**De pequeño me disfrazaba de… (A2, 10 min).** Objetivo: imperfecto para hábitos del pasado. Cada alumno cuenta de qué se disfrazaba, quién le hacía el disfraz y qué fiesta le gustaba más de niño. Los compañeros le hacen dos preguntas cada uno. Actividad base: [Antes y ahora](/material-ele/actividad/antes-y-ahora).",
            "**Las normas del carnaval (A2–B1, 8 min).** Objetivo: «hay que», «no se puede» e imperativo afirmativo y negativo. En grupos, los alumnos escriben las cinco normas del carnaval de la clase: «Hay que venir disfrazado», «No se puede tirar agua a quien no quiere jugar», «Baila al menos una canción». Actividad base: [Las normas del lugar](/material-ele/actividad/las-normas-del-lugar); práctica: [imperativo](/ejercicios-de-imperativo).",
            "**Así se vive el carnaval (B1, 12 min).** Objetivo: «se» impersonal para explicar costumbres. Cada grupo recibe una tarjeta con un carnaval (Cádiz, Barranquilla, Oruro o Montevideo) y lo explica a los demás: «En Cádiz se cantan coplas con humor sobre la actualidad». Después cada alumno explica una fiesta de su país con la misma estructura. Actividad base: [En mi país se](/material-ele/actividad/en-mi-pais-se).",
            "**¿Quién va detrás de la máscara? (B1–B2, 10 min).** Objetivo: hipótesis con futuro de probabilidad, «a lo mejor» y «puede que» + subjuntivo. Con la foto de una persona con máscara, los alumnos suponen quién es, a qué se dedica y por qué ha elegido ese disfraz: «Será médico», «Puede que no quiera que lo reconozcan». Actividad base: [¿Dónde estará?](/material-ele/actividad/donde-estara).",
            "**Si pudiera ser otra persona por un día (B2, 12 min).** Objetivo: condicionales con imperfecto de subjuntivo. Cada alumno completa y defiende tres frases: «Si pudiera disfrazarme de cualquier persona, me disfrazaría de…», «Si nadie me reconociera, …» y «Si el carnaval durara todo el año, …». Actividad base: [Si tuviera, haría](/material-ele/actividad/si-tuviera-haria).",
            "**La chirigota de la clase (B2–C1, 15 min).** Objetivo: humor, rima y registro coloquial. Una chirigota es un grupo que canta coplas satíricas sobre la actualidad. En grupos de tres o cuatro, los alumnos escriben cuatro versos con rima sobre algo que haya pasado en clase o sobre una noticia de la semana, y los cantan con una melodía que todos conozcan. Para elegir el tema: [Noticias y reacciones](/material-ele/actividad/noticias-y-reacciones).",
          ] },
        ],
      },
      {
        id: "por-nivel",
        title: "Qué cambia de un nivel a otro",
        blocks: [
          { type: "ul", items: [
            "**A1:** ropa, colores y partes del cuerpo con «llevar» y «tener»; la descripción se queda en presente.",
            "**A2:** estar + gerundio para contar lo que se ve y el imperfecto para los recuerdos de la infancia; repaso en [indefinido e imperfecto](/indefinido-o-imperfecto).",
            "**B1:** normas con imperativo y costumbres con «se»; práctica en [se impersonal y pasiva](/material-ele/ejercicio/se-impersonal-y-pasiva).",
            "**B2:** hipótesis sobre el presente y condicionales irreales; práctica en los [ejercicios de condicional](/material-ele/ejercicio/condicional).",
            "**C1:** sátira, dobles sentidos y registro coloquial: la chirigota obliga a elegir cada palabra por el ritmo y por la gracia.",
          ] },
          { type: "p", text: "Más material del tema por niveles en [fiestas y tradiciones](/material-ele/cultura/fiestas-y-tradiciones) y en [ropa y descripción física](/material-ele/vocabulario/ropa-y-descripcion-fisica)." },
        ],
      },
      {
        id: "vocabulario",
        title: "Vocabulario de Carnaval por nivel",
        blocks: [
          { type: "ul", items: [
            "**A1:** el disfraz, la máscara, la fiesta, la música, bailar, cantar, el sombrero, la peluca, los colores, el desfile.",
            "**A2:** disfrazarse de, ir de (voy de pirata), maquillarse, la carroza, el tambor, el confeti, la serpentina, el antifaz, la capa, las plumas.",
            "**B1:** la comparsa, la murga, la reina del carnaval, el pregón, el concurso, el jurado, desfilar, el día festivo.",
            "**B2–C1:** la chirigota, la copla, la sátira, burlarse de, el doble sentido, la Cuaresma, el Miércoles de Ceniza, el entierro de la sardina.",
          ] },
          { type: "p", text: "Tres palabras cambian según el país: la purpurina de España es brillantina o escarcha en buena parte de América y diamantina en México; el confeti se llama papel picado en el Río de la Plata, y la murga de Uruguay y Argentina no es lo mismo que la chirigota de Cádiz, aunque las dos canten con humor. Para la ropa del disfraz, [Me duele la, me pongo el](/material-ele/actividad/me-duele-la-me-pongo-el) practica el artículo con las prendas." },
        ],
      },
      {
        id: "carnavales",
        title: "Cinco carnavales del mundo hispano para llevar a clase",
        blocks: [
          { type: "ul", items: [
            "**Cádiz (España):** el carnaval se canta. Coros, comparsas, chirigotas y cuartetos compiten en el Gran Teatro Falla con letras nuevas cada año, y después la fiesta sigue en la calle.",
            "**Santa Cruz de Tenerife (España):** desfiles, música en la calle y la gala en la que se elige a la reina, con trajes de fantasía enormes.",
            "**Barranquilla (Colombia):** empieza el sábado con la Batalla de Flores y termina el martes con el entierro de Joselito Carnaval. Su lema es «Quien lo vive es quien lo goza».",
            "**Oruro (Bolivia):** una procesión de danzas en honor de la Virgen del Socavón; la más conocida es la diablada.",
            "**Montevideo (Uruguay):** dura más de un mes. Las murgas actúan en escenarios de barrio llamados tablados y el candombe suena en el Desfile de Llamadas.",
          ] },
          { type: "p", text: "En muchas ciudades de España la fiesta termina el Miércoles de Ceniza con el entierro de la sardina, un desfile que imita un funeral. En Argentina, Bolivia y Ecuador, el lunes y el martes de Carnaval son días festivos. Para hablar de estas y de otras costumbres, la clase de conversación [Tradiciones que nadie entiende](/recursos/actividad-de-conversacion-a0-c2-tradiciones-que-nadie-entiende) trabaja las tradiciones del mundo y las de cada alumno." },
        ],
      },
      {
        id: "sesion-45",
        title: "Una sesión de 45 minutos con las actividades de Carnaval (A2–B1)",
        blocks: [
          { type: "ol", items: [
            "**Entrada (8 min).** ¿De qué vas disfrazado?: cada alumno describe un disfraz sin nombrarlo y la clase adivina.",
            "**El desfile (8 min).** Con una foto de un desfile, los alumnos cuentan en directo lo que pasa con estar + gerundio.",
            "**Cultura (10 min).** Así se vive el carnaval: cuatro tarjetas, cuatro carnavales. Cada grupo explica el suyo con «se» y la clase vota a cuál iría.",
            "**Recuerdos (10 min).** De pequeño me disfrazaba de…: cada alumno cuenta su disfraz y su fiesta favorita de la infancia en imperfecto.",
            "**Normas (6 min).** Las cinco normas del carnaval de la clase, con «hay que», «no se puede» e imperativo.",
            "**Cierre (3 min).** Los tres errores más repetidos en la pizarra, sin nombres, y una frase correcta de cada alumno.",
          ] },
        ],
      },
      {
        id: "grupo-y-particular",
        title: "Clase particular online y grupo grande",
        blocks: [
          { type: "p", text: "Con un alumno por videollamada, el disfraz se describe con una imagen que solo ve quien habla, y el desfile se comenta con un vídeo sin sonido compartido en pantalla. La chirigota se escribe a cuatro manos: el profesor propone el primer verso y el alumno busca la rima. Con grupos grandes, cada equipo prepara el carnaval de un país y lo presenta al resto; la votación final decide a cuál viajaría la clase. Si el centro celebra el Carnaval, las normas escritas en clase se cuelgan en la puerta del aula." },
        ],
      },
      {
        id: "imprimir",
        title: "Cómo imprimir y seguir después de Carnaval",
        blocks: [
          { type: "p", text: "El botón de imprimir de esta página genera el PDF con las ocho actividades. Para el resto de la semana, las [preguntas de conversación por nivel](/material-ele/preguntas-de-conversacion) y los [juegos para clase de español](/material-ele/juegos-para-clase-de-espanol) dan para varias sesiones sin preparar nada." },
          { type: "p", text: "Ese mismo mes es San Valentín: las [actividades de San Valentín para clase de español](/material-ele/guia/actividades-de-san-valentin-para-clase-de-espanol) siguen el mismo formato." },
          { type: "p", text: "Y el 8 de marzo, el Día Internacional de la Mujer: las [actividades del Día de la Mujer para clase de español](/material-ele/guia/actividades-del-dia-de-la-mujer-para-clase-de-espanol) tienen el mismo formato y su propio PDF." },
          { type: "p", text: "Si quieres una clase entera en pantalla, [El Teatro de las Coartadas](/recursos/actividad-de-conversacion-a2-el-teatro-de-las-coartadas) es un misterio de A2: los alumnos interrogan a los sospechosos, comparan sus versiones y explican qué pasó con la máscara, y los [Roleplays de Uruguay](/recursos/actividad-de-conversacion-a1-a2-roleplays-de-uruguay) incluyen una noche de murga. Para la gramática, [Estar + gerundio](/gramatica/estar-gerundio) en A1 y [Se impersonal: instrucciones](/gramatica/se-impersonal-introductorio-instrucciones) en A2. Son clases PRO; las actividades de esta página son gratis." },
        ],
      },
    ],
    faq: [
      { question: "¿Cuándo es Carnaval en 2027?", answer: "El martes de Carnaval es el 9 de febrero de 2027 y el Miércoles de Ceniza, el 10. La fecha cambia cada año porque depende de la Semana Santa, y en muchas ciudades la fiesta empieza varios días antes." },
      { question: "¿Qué actividad de Carnaval sirve para A1?", answer: "«¿De qué vas disfrazado?»: cada alumno describe un disfraz con «llevo», la ropa y los colores que conoce, y la clase adivina de qué va." },
      { question: "¿Qué carnavales del mundo hispano son los más conocidos?", answer: "Los de Cádiz y Santa Cruz de Tenerife en España, el de Barranquilla en Colombia, el de Oruro en Bolivia y el de Montevideo en Uruguay. También son famosos los de Veracruz y Mazatlán en México y el de Gualeguaychú en Argentina." },
      { question: "¿Qué es una chirigota?", answer: "Un grupo del Carnaval de Cádiz que canta coplas con humor y crítica sobre la actualidad. Cada año escribe letras nuevas y actúa disfrazado, en el teatro y en la calle." },
      { question: "¿Las actividades de Carnaval son gratis?", answer: "Sí. La guía, las actividades enlazadas y el PDF son gratis. Las clases interactivas completas son PRO, salvo «Indefinido e imperfecto», que se abre entera con la cuenta gratis." },
    ],
    related: ["imperativo", "se-impersonal-y-pasiva", "preguntas-de-conversacion", "juegos-para-clase-de-espanol"],
  },
];
