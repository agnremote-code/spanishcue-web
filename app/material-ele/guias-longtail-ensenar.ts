import type { GuiaPage } from "./guias";

/**
 * Long-tail guides, batch 2 (SEO non-stop plan, 2026-12-08): «cómo enseñar…» for five grammar points that
 * had topic pages, exercises and worksheets but no teaching guide. Same shape and rules as ./guias.
 */
const G = "/material-ele/guia";

export const longtailGuias2: GuiaPage[] = [
  {
    slug: "como-ensenar-los-verbos-reflexivos",
    path: `${G}/como-ensenar-los-verbos-reflexivos`,
    title: "Cómo enseñar los verbos reflexivos en clase de español (A1–B1)",
    description: "Cómo enseñar los verbos reflexivos en español: secuencia de rutina a cambio de significado, errores típicos de anglohablantes y actividades por nivel, de A1 a B1.",
    h1: "Cómo enseñar los verbos reflexivos: de la rutina al cambio de significado",
    kicker: "Guía para profesores de ELE",
    intro:
      "Los verbos reflexivos parecen fáciles en A1 (me levanto, me ducho, me acuesto) y se complican en cuanto aparecen los verbos que cambian de significado (ir e irse, dormir y dormirse) o los usos sin reflexividad real (me como una pizza). Esta guía propone una secuencia en tres etapas, explica los errores que más se repiten con alumnos anglohablantes y enlaza actividades listas para cada nivel.",
    keywords: ["cómo enseñar los verbos reflexivos", "verbos reflexivos ELE", "enseñar reflexivos español A1", "rutina diaria verbos reflexivos clase", "verbos reflexivos actividades"],
    published: "2026-12-08",
    lessonIds: [350, 239, 28],
    sections: [
      {
        id: "por-que-cuesta",
        title: "Por qué los reflexivos cuestan más de lo que parece",
        blocks: [
          { type: "p", text: "En inglés la acción sobre uno mismo casi nunca se marca: «I get up», «I shower». El alumno anglohablante no siente la necesidad del pronombre y lo olvida, o lo pone donde no va. A eso se suma la posición: antes del verbo conjugado (me levanto) pero pegado al infinitivo o al gerundio (voy a levantarme, estoy duchándome)." },
          { type: "p", text: "La segunda dificultad llega en A2 y B1: el pronombre no siempre significa «a mí mismo». En «me voy», «me duermo» o «me como todo el pastel» cambia el matiz o el significado. Si en A1 se enseñó el reflexivo solo como «acción sobre uno mismo», el alumno no entiende estos usos. Por eso conviene presentar desde el principio el pronombre como parte del verbo." },
        ],
      },
      {
        id: "secuencia",
        title: "Una secuencia en tres etapas",
        blocks: [
          { type: "ol", items: [
            "**Etapa 1 (A1): la rutina.** Diez verbos de la mañana y la noche con el pronombre como parte fija: levantarse, ducharse, vestirse, acostarse. La [ficha de verbos reflexivos cotidianos](/material-ele/ficha/verbos-reflexivos-cotidianos) y la actividad [mi mañana en seis pasos](/material-ele/actividad/mi-manana-en-seis-pasos) bastan para la primera clase.",
            "**Etapa 2 (A1–A2): la posición del pronombre.** Con perífrasis: voy a ducharme, tengo que levantarme, estoy vistiéndome. Se practica contando planes y obligaciones; ver [perífrasis verbales](/material-ele/perifrasis-verbales).",
            "**Etapa 3 (A2–B1): cambio de significado y matiz.** Parejas como ir/irse, dormir/dormirse, quedar/quedarse, llamar/llamarse, y los verbos de cambio (ponerse nervioso, volverse loco). La página de [verbos de cambio](/material-ele/verbos-de-cambio) tiene la secuencia completa.",
          ] },
          { type: "p", text: "Cada etapa termina con producción oral: contar tu día, comparar tu rutina con la de otra persona o narrar una mañana desastrosa. La teoría completa por nivel está en la página de [verbos reflexivos](/material-ele/verbos-reflexivos)." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos y cómo corregirlos",
        blocks: [
          { type: "ul", items: [
            "**Olvidar el pronombre:** «yo levanto a las siete». Corrige con contraste: «levanto a mi hijo» frente a «me levanto».",
            "**Pronombre repetido o mal colocado:** «me voy a me duchar». Practica con dos tarjetas que se pueden mover: el pronombre va delante o pegado al final, nunca en los dos sitios.",
            "**Posesivo en vez de artículo:** «me lavo mis manos». Con reflexivos, las partes del cuerpo llevan artículo: me lavo las manos.",
            "**Reflexivo donde no va:** «me gusto el café». Aquí el problema es gustar, no el reflexivo; repasa la estructura con la guía de [cómo enseñar gustar](/material-ele/guia/como-ensenar-gustar).",
          ] },
          { type: "p", text: "Para corregir sin cortar la conversación, anota los errores durante la actividad y revísalos al final. El [ejercicio de verbos reflexivos](/material-ele/ejercicio/verbos-reflexivos) con soluciones sirve como tarea." },
        ],
      },
      {
        id: "actividades",
        title: "Actividades por nivel",
        blocks: [
          { type: "ul", items: [
            "**A1:** [la rutina de otra persona](/material-ele/actividad/la-rutina-de-otra-persona): el alumno describe el día de un personaje y lo compara con el suyo.",
            "**A1:** [mi semana en cinco frases](/material-ele/actividad/mi-semana-en-cinco-frases), con un reflexivo por frase.",
            "**A2:** [la mañana del desastre](/material-ele/actividad/la-manana-del-desastre): narrar en pasado una mañana en la que todo salió mal (me dormí, no me duché, me fui sin desayunar).",
            "**A2:** [mi día de principio a fin](/material-ele/actividad/mi-dia-de-principio-a-fin), para conectar rutinas con marcadores de tiempo.",
            "**B1:** [antes y después de la foto](/material-ele/actividad/antes-y-despues-de-la-foto), con verbos de cambio (se puso, se volvió, se quedó).",
          ] },
          { type: "p", text: "Las [preguntas de conversación A1](/material-ele/preguntas/a1) incluyen preguntas de rutina que sirven de calentamiento: «¿a qué hora te levantas el domingo?»." },
        ],
      },
      {
        id: "online",
        title: "En clase online y con un solo alumno",
        blocks: [
          { type: "p", text: "Con un alumno por videollamada, la rutina funciona mejor con imágenes en pantalla compartida: una secuencia de seis fotos de una mañana que el alumno ordena y narra. Después cuenta la suya y tú cuentas la tuya, con algún dato sorprendente que provoque preguntas («me levanto a las cinco para nadar»)." },
          { type: "p", text: "Para la etapa 3, un juego rápido: dices un verbo sin pronombre y el alumno inventa una frase con y sin él (duermo ocho horas / me duermo en el sofá). Es una actividad de cinco minutos que revela enseguida si entendió el cambio de significado." },
        ],
      },
      {
        id: "relacion",
        title: "Cómo encaja con el resto de la gramática",
        blocks: [
          { type: "p", text: "Los reflexivos comparten pronombres con el objeto directo e indirecto, así que conviene enseñarlos antes de los [pronombres de objeto](/material-ele/pronombres-de-objeto) y volver a ellos al llegar a «se lo». También preparan el terreno para el [se impersonal y pasivo](/material-ele/se-impersonal-y-pasiva) de B1." },
          { type: "p", text: "Si buscas una clase ya montada para el resto de la semana, las páginas de nivel [A1](/material-ele/a1) y [A2](/material-ele/a2) reúnen clases, fichas y actividades del mismo tema." },
        ],
      },
      {
        id: "clase-45",
        title: "Una clase de 45 minutos sobre la rutina (A1)",
        blocks: [
          { type: "ol", items: [
            "**Minutos 0 a 5: pregunta de entrada.** «¿A qué hora te levantas los lunes? ¿Y los domingos?». El profesor contesta primero para dar el modelo con el pronombre.",
            "**Minutos 5 a 15: presentación.** Seis imágenes de una mañana en pantalla; el alumno ordena la secuencia y el profesor pone el verbo debajo de cada una: me despierto, me levanto, me ducho, me visto, desayuno, salgo. Se marca que desayunar y salir no llevan pronombre.",
            "**Minutos 15 a 25: práctica guiada.** La ficha de reflexivos cotidianos, con corrección inmediata. Después, preguntas rápidas en las que solo cambia la persona: ¿y tu pareja?, ¿y tus hijos?",
            "**Minutos 25 a 40: producción.** El alumno cuenta su mañana real y luego la de una persona famosa o un compañero inventado; el profesor hace preguntas para alargar cada respuesta.",
            "**Minutos 40 a 45: cierre.** Tres errores anotados durante la conversación, corregidos juntos, y una pregunta final: «¿qué cambiarías de tu rutina?».",
          ] },
          { type: "p", text: "La misma estructura sirve en A2 cambiando la producción por una narración en pasado: la mañana en la que todo salió mal." },
        ],
      },
      {
        id: "evaluar",
        title: "Cómo saber si el alumno ya lo domina",
        blocks: [
          { type: "p", text: "Un alumno domina los reflexivos de A1 cuando puede contar su rutina durante un minuto sin olvidar el pronombre y sin ponerlo en verbos que no lo llevan. En A2, cuando lo coloca bien con perífrasis sin pensarlo («tengo que levantarme temprano»). En B1, cuando elige entre dormir y dormirse, o ir e irse, según lo que quiere decir y no por azar." },
          { type: "p", text: "Para comprobarlo no hace falta un examen: basta con una pregunta abierta al principio de la clase siguiente («cuéntame tu fin de semana») y escuchar. Si los errores vuelven, repite la etapa anterior con otra actividad antes de avanzar; los reflexivos se fijan con uso repetido, no con más teoría." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseñan los verbos reflexivos?", answer: "En A1, con la rutina diaria. En A2 se trabaja la posición del pronombre con perífrasis y en B1 los cambios de significado y los verbos de cambio." },
      { question: "¿Por qué mis alumnos olvidan el pronombre reflexivo?", answer: "Porque en inglés la acción sobre uno mismo no se marca. Ayuda presentar el pronombre como parte fija del verbo y contrastar «levanto a mi hijo» con «me levanto»." },
      { question: "¿Cómo explico la diferencia entre ir e irse?", answer: "Con situaciones: «voy al trabajo» dice el destino; «me voy» pone el foco en salir del lugar donde estás. Practícalo con despedidas reales." },
      { question: "¿Qué actividad funciona mejor para practicar reflexivos?", answer: "Contar la rutina propia y compararla con la de otra persona. En A2, narrar una mañana en la que todo salió mal." },
    ],
    related: ["verbos-reflexivos", "presente-de-indicativo", "verbos-de-cambio", "a1"],
  },
  {
    slug: "como-ensenar-el-presente-de-indicativo",
    path: `${G}/como-ensenar-el-presente-de-indicativo`,
    title: "Cómo enseñar el presente de indicativo en español (A1)",
    description: "Cómo enseñar el presente de indicativo a principiantes: orden de regulares e irregulares, errores típicos y actividades de A1 para hablar desde el primer día.",
    h1: "Cómo enseñar el presente de indicativo: regulares, irregulares y conversación",
    kicker: "Guía para profesores de ELE",
    intro:
      "El presente de indicativo es el primer tiempo que aprende un alumno y el que más va a usar durante meses. Si se enseña como una tabla que hay que memorizar, el alumno conjuga bien en un ejercicio y se bloquea al hablar. Esta guía propone un orden que va de lo regular a lo irregular en pasos pequeños, siempre con una tarea de conversación al final, y señala los errores que aparecen en casi todos los grupos.",
    keywords: ["cómo enseñar el presente de indicativo", "presente de indicativo ELE A1", "enseñar verbos irregulares presente", "presente de indicativo actividades", "clase de presente para principiantes"],
    published: "2026-12-08",
    lessonIds: [239, 350, 28],
    sections: [
      {
        id: "orden",
        title: "En qué orden enseñar el presente",
        blocks: [
          { type: "ol", items: [
            "**Ser, estar, tener e ir**, aunque sean irregulares, porque el alumno los necesita para presentarse desde el primer día. Ficha: [ser, estar, ir y tener](/material-ele/ficha/presente-irregular-ser-estar-ir-tener).",
            "**Regulares en -ar**, los más frecuentes: hablar, trabajar, estudiar, vivir llega después. La [ficha de presente de indicativo](/material-ele/ficha/presente-de-indicativo) tiene la tabla con vos incluido.",
            "**Regulares en -er e -ir**, juntos, porque solo se diferencian en nosotros y vosotros.",
            "**Verbos con cambio vocálico** (e>ie, o>ue, e>i): querer, poder, pedir. Ficha: [presente con cambio vocálico](/material-ele/ficha/presente-con-cambio-vocalico).",
            "**Irregulares en la primera persona**: hago, pongo, salgo, vengo. Ficha: [hacer, poner, salir, venir](/material-ele/ficha/presente-irregular-hacer-poner-salir-venir).",
          ] },
          { type: "p", text: "Entre paso y paso, varias clases de uso real. No hace falta terminar la tabla de irregulares para empezar a conversar: con veinte verbos frecuentes el alumno ya puede hablar de su vida. La teoría completa está en la página de [presente de indicativo](/material-ele/presente-de-indicativo)." },
        ],
      },
      {
        id: "presentar",
        title: "Cómo presentar cada grupo sin perder la clase en la tabla",
        blocks: [
          { type: "p", text: "Empieza siempre por el uso. Antes de mostrar la conjugación de trabajar, pregunta «¿dónde trabajas?» y responde tú: «Yo trabajo en casa». El alumno oye la forma en contexto, luego ve la tabla y enseguida la usa para preguntarte a ti. La tabla aparece como confirmación de algo que ya entendió." },
          { type: "p", text: "Con los irregulares, agrupa por patrón y no por verbo. Los verbos e>ie forman una «bota» en la tabla (cambian todas las personas menos nosotros y vosotros); dibujarla en pantalla ayuda a recordarlo más que una lista de excepciones." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos de principiantes",
        blocks: [
          { type: "ul", items: [
            "**Infinitivo en vez de forma conjugada:** «yo trabajar en un banco». Corrige con preguntas rápidas en las que solo cambia la persona.",
            "**Cambio vocálico en nosotros:** «nosotros queremos» bien, pero «nosotros pueremos» o «quieremos». La imagen de la bota lo resuelve.",
            "**Pronombre sujeto siempre:** «yo trabajo, yo vivo, yo tengo». No es un error grave, pero suena poco natural; muestra que la terminación ya dice la persona.",
            "**Ser y estar mezclados** desde la primera clase. Conviene dedicarles una clase propia; ver [cómo enseñar ser y estar](/material-ele/guia/como-ensenar-ser-y-estar).",
          ] },
          { type: "p", text: "El [ejercicio de presente de indicativo](/material-ele/ejercicio/presente-de-indicativo) con soluciones sirve para detectar cuál de estos errores tiene cada alumno." },
        ],
      },
      {
        id: "actividades",
        title: "Actividades para practicar el presente hablando",
        blocks: [
          { type: "ul", items: [
            "[Presentación en tres frases](/material-ele/actividad/presentacion-en-tres-frases): nombre, lugar y trabajo con ser, vivir y trabajar.",
            "[La oficina compartida](/material-ele/actividad/la-oficina-compartida): describir qué hace cada persona de un equipo.",
            "[La agenda de otra persona](/material-ele/actividad/la-agenda-de-otra-persona): preguntar y contar la semana de alguien con horarios.",
            "[Hábito o ahora](/material-ele/actividad/habito-o-ahora): distinguir el presente de costumbre del «estar + gerundio», ver [estar + gerundio](/material-ele/estar-gerundio).",
            "[La escala de la semana](/material-ele/actividad/la-escala-de-la-semana), con [adverbios de frecuencia](/material-ele/adverbios-de-frecuencia).",
          ] },
          { type: "p", text: "Las [preguntas de conversación A1](/material-ele/preguntas/a1) están escritas en presente y sirven para abrir y cerrar cada clase de esta etapa." },
        ],
      },
      {
        id: "primera-clase",
        title: "El presente en la primera clase",
        blocks: [
          { type: "p", text: "En la primera clase con un principiante absoluto no se enseña «el presente»: se enseña a decir quién eres. Soy, vivo, trabajo y me llamo bastan. El alumno sale hablando en presente sin saber todavía que existe una tabla. La [clase inicial](/gramatica/clase-inicial), gratis, sigue exactamente esa idea." },
          { type: "p", text: "Para el resto de la primera semana, la guía de la [primera clase de español](/material-ele/primera-clase-de-espanol) y la página de nivel [A1](/material-ele/a1) reúnen material del mismo nivel." },
        ],
      },
      {
        id: "despues",
        title: "Qué viene después del presente",
        blocks: [
          { type: "p", text: "Con el presente consolidado, el siguiente paso natural es el futuro con «ir a + infinitivo», que se apoya en un verbo que el alumno ya conoce, y después el [pretérito perfecto](/material-ele/preterito-perfecto) o el indefinido, según la variedad. Los verbos reflexivos de rutina encajan en medio; la guía de [cómo enseñar los verbos reflexivos](/material-ele/guia/como-ensenar-los-verbos-reflexivos) propone cuándo introducirlos." },
          { type: "p", text: "Si el alumno quiere repasar solo entre clases, el entrenador de conjugación del sitio practica el presente gratis con repetición espaciada, y las [fichas](/material-ele/fichas) con soluciones sirven de tarea en papel." },
        ],
      },
      {
        id: "clase-45",
        title: "Una clase de 45 minutos sobre verbos regulares",
        blocks: [
          { type: "ol", items: [
            "**Minutos 0 a 5: entrada.** «¿Dónde trabajas? ¿Dónde vives?». El profesor responde primero y escribe sus respuestas en pantalla.",
            "**Minutos 5 a 15: descubrir la regla.** Con tres verbos (trabajar, comer, vivir) en frases sobre el profesor y el alumno, se completan juntos las terminaciones. La tabla aparece al final, como resumen.",
            "**Minutos 15 a 25: práctica controlada.** La ficha de presente con soluciones, más un juego rápido de dados: un dado para la persona y otro para el verbo.",
            "**Minutos 25 a 40: conversación.** La agenda de otra persona o la oficina compartida: el alumno pregunta, responde y cuenta en tercera persona lo que escuchó.",
            "**Minutos 40 a 45: cierre.** Corrección de los errores anotados y tres preguntas de las preguntas A1 para la próxima clase.",
          ] },
          { type: "p", text: "Con irregulares la estructura es la misma, pero la fase de descubrimiento se apoya en el patrón visual (la bota) en lugar de en las terminaciones." },
        ],
      },
      {
        id: "evaluar",
        title: "Cómo saber si el alumno ya lo domina",
        blocks: [
          { type: "p", text: "La señal más clara es que el alumno deja de pensar la terminación antes de hablar. Cuando puede presentarse, hablar de su semana y hacer preguntas a otra persona durante dos o tres minutos con pocos errores de persona, el presente regular está consolidado. Con los irregulares, la prueba es que use quiero, puedo, hago o salgo en conversación libre sin regularizarlos." },
          { type: "p", text: "Un ejercicio escrito ayuda a ver errores de forma, pero no dice si el alumno usa el presente al hablar. Por eso conviene evaluar siempre con una tarea oral breve al empezar la clase siguiente: contar su día, describir a su familia o explicar su trabajo." },
          { type: "p", text: "Un último consejo: no esperes a que el alumno conjugue perfecto para pedirle que hable. Los errores de persona en A1 son normales y desaparecen con el uso, no con más ejercicios de tabla. Es más útil una conversación de diez minutos con cinco errores corregidos al final que veinte frases perfectas en un ejercicio. Lo que sí conviene corregir desde el principio es el infinitivo en lugar de la forma conjugada («yo trabajar»), porque si se fija es difícil de quitar después. Para eso funcionan las preguntas rápidas en cadena: el profesor pregunta, el alumno responde con frase completa y devuelve la pregunta. Cinco minutos al empezar cada clase durante las primeras semanas bastan para que la forma conjugada salga sola." },
        ],
      },
    ],
    faq: [
      { question: "¿Enseño primero los regulares o los irregulares?", answer: "Ser, estar, tener e ir primero, porque se necesitan desde el día uno. Después regulares en -ar, -er e -ir, y luego los irregulares agrupados por patrón." },
      { question: "¿Cuántas clases lleva el presente de indicativo?", answer: "Se presenta en pocas clases, pero se consolida durante todo A1. Lo importante es intercalar clases de conversación entre cada grupo de verbos." },
      { question: "¿Incluyo vos y vosotros en la tabla?", answer: "Muéstralos como variantes según el país del alumno. SpanishCue incluye vos en todas sus tablas de conjugación." },
      { question: "¿Qué actividad funciona para la primera clase?", answer: "Una presentación en tres frases: nombre, dónde vives y a qué te dedicas. El alumno habla en presente sin estudiar la tabla." },
    ],
    related: ["presente-de-indicativo", "a1", "ser-y-estar", "verbos-reflexivos"],
  },
  {
    slug: "como-ensenar-el-estilo-indirecto",
    path: `${G}/como-ensenar-el-estilo-indirecto`,
    title: "Cómo enseñar el estilo indirecto en español (B1–B2)",
    description: "Cómo enseñar el estilo indirecto en clase de español: transmitir mensajes en presente y pasado, cambios de tiempo, pronombres y actividades de B1 a B2.",
    h1: "Cómo enseñar el estilo indirecto: de «dice que» a «me dijo que había»",
    kicker: "Guía para profesores de ELE",
    intro:
      "El estilo indirecto se presenta muchas veces como una tabla de transformaciones de tiempos, y el alumno termina haciendo ejercicios de conversión sin saber para qué sirve. En la vida real se usa para algo muy concreto: contar lo que otra persona dijo, pidió o preguntó. Esta guía parte de esa función, propone una secuencia en tres pasos y enlaza actividades donde transmitir un mensaje tiene una razón.",
    keywords: ["cómo enseñar el estilo indirecto", "estilo indirecto ELE", "enseñar estilo indirecto B1", "actividades estilo indirecto español", "me dijo que había clase de español"],
    published: "2026-12-08",
    lessonIds: [350, 239, 28],
    sections: [
      {
        id: "funcion",
        title: "Empieza por la función, no por la tabla",
        blocks: [
          { type: "p", text: "Transmitimos mensajes todo el tiempo: «mi jefe dice que mañana no hay reunión», «el médico me dijo que tenía que descansar», «mi madre me pidió que la llamara». El alumno ya hace esto en su idioma. La clase empieza con una situación en la que alguien tiene que pasar un recado, y la gramática aparece porque hace falta." },
          { type: "p", text: "La teoría completa, con todos los cambios de tiempo, está en la página de [estilo indirecto](/material-ele/estilo-indirecto). Aquí nos centramos en el orden para enseñarla y en cómo practicarla hablando." },
        ],
      },
      {
        id: "secuencia",
        title: "Una secuencia en tres pasos",
        blocks: [
          { type: "ol", items: [
            "**Paso 1 (B1): transmitir en presente.** «Dice que…», «pregunta si…». No cambian los tiempos, solo los pronombres y los posesivos: «estoy cansado» pasa a «dice que está cansado». Funciona con mensajes de voz y chats.",
            "**Paso 2 (B1): transmitir en pasado.** «Dijo que…». Aparecen los cambios de tiempo básicos: presente a imperfecto, indefinido a pluscuamperfecto, futuro a condicional. Repasa antes el [pretérito pluscuamperfecto](/material-ele/preterito-pluscuamperfecto) y el [condicional](/material-ele/condicional).",
            "**Paso 3 (B2): peticiones y órdenes.** «Me pidió que lo llamara». El imperativo pasa a subjuntivo, presente o imperfecto según el verbo introductor. Requiere tener trabajado el [subjuntivo](/material-ele/subjuntivo).",
          ] },
          { type: "p", text: "En cada paso, la práctica controlada dura poco y la mayor parte de la clase es transmitir mensajes reales o inventados con un objetivo." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos y cómo tratarlos",
        blocks: [
          { type: "ul", items: [
            "**No cambiar los pronombres:** «Ana dice que yo estoy cansada» cuando la cansada es Ana. Practica con mensajes en primera persona que el alumno transmite a un tercero.",
            "**Cambiar tiempos cuando no hace falta:** si el mensaje sigue vigente, se puede mantener el presente («me dijo que vive en Lima»). Muéstralo como opción, no como error.",
            "**Olvidar el «si» en preguntas sí/no:** «me preguntó que si venía» es coloquial; «me preguntó si venía» es la forma estándar.",
            "**Imperativo transmitido en indicativo:** «me dijo que lo llamo». Requiere contrastar informar y pedir: decir que + indicativo frente a decir que + subjuntivo; ver [indicativo o subjuntivo](/material-ele/indicativo-o-subjuntivo).",
          ] },
          { type: "p", text: "El [ejercicio de estilo indirecto](/material-ele/ejercicio/estilo-indirecto) con soluciones sirve para revisar estos cuatro puntos como tarea." },
        ],
      },
      {
        id: "actividades",
        title: "Actividades donde transmitir tiene sentido",
        blocks: [
          { type: "ul", items: [
            "[Transmite el mensaje](/material-ele/actividad/transmite-el-mensaje): cada alumno recibe un recado y tiene que pasarlo a otra persona sin perder información.",
            "[El buzón de voz](/material-ele/actividad/el-buzon-de-voz): escuchar mensajes de voz y contar a un compañero qué decían.",
            "[¿Qué te dijo?](/material-ele/actividad/que-te-dijo): reconstruir una conversación a partir de lo que cada uno recuerda.",
            "[El teléfono descompuesto](/material-ele/actividad/el-telefono-descompuesto): una frase pasa por varias personas y se compara con la original.",
            "[Me dijo que había](/material-ele/actividad/me-dijo-que-habia), para B2, con pluscuamperfecto y condicional.",
          ] },
          { type: "p", text: "Para clases individuales, el profesor manda un audio antes de la clase y el alumno lo cuenta al empezar. Las [preguntas B2](/material-ele/preguntas/b2) dan temas para que el alumno transmita opiniones de terceros." },
        ],
      },
      {
        id: "verbos",
        title: "Más allá de «decir»: los verbos introductores",
        blocks: [
          { type: "p", text: "En B2 el alumno debería poder elegir el verbo que resume la intención: explicar, aclarar, quejarse, recomendar, prometer, negar, reconocer. Esto convierte el estilo indirecto en una herramienta de resumen, útil para el trabajo y para exámenes como el DELE." },
          { type: "p", text: "Una actividad sencilla: leer una noticia breve con declaraciones y resumir quién dijo qué con un verbo distinto cada vez. Funciona con [expresar opinión](/material-ele/funciones/expresar-opinion) y con [argumentar y debatir](/material-ele/funciones/argumentar-y-debatir)." },
        ],
      },
      {
        id: "relacion",
        title: "Qué conviene tener trabajado antes",
        blocks: [
          { type: "p", text: "El estilo indirecto en pasado combina casi todos los tiempos del indicativo, así que llega bien después del contraste de pasados; ver [cómo enseñar indefinido e imperfecto](/material-ele/guia/como-ensenar-indefinido-e-imperfecto). Para las peticiones del paso 3 hace falta el subjuntivo; la guía de [cómo enseñar el subjuntivo](/material-ele/guia/como-ensenar-el-subjuntivo) propone el orden." },
          { type: "p", text: "Las páginas de nivel [B1](/material-ele/b1) y [B2](/material-ele/b2) reúnen las clases y fichas que encajan con esta etapa." },
        ],
      },
      {
        id: "clase-45",
        title: "Una clase de 45 minutos sobre transmitir en pasado (B1)",
        blocks: [
          { type: "ol", items: [
            "**Minutos 0 a 5: entrada.** «¿Qué te dijo alguien esta semana que te sorprendió?». El profesor cuenta primero una anécdota con «me dijo que…».",
            "**Minutos 5 a 15: presentación.** Tres mensajes en pantalla en estilo directo y su versión transmitida. El alumno descubre qué cambió: pronombres, tiempos y expresiones de tiempo (mañana pasa a al día siguiente).",
            "**Minutos 15 a 25: práctica controlada.** El ejercicio de estilo indirecto con soluciones, centrado en los cambios de tiempo.",
            "**Minutos 25 a 40: producción.** El buzón de voz o transmite el mensaje: el alumno recibe recados y los cuenta sin perder información; el profesor hace de destinatario y pide aclaraciones.",
            "**Minutos 40 a 45: cierre.** Revisión de errores y una pregunta final: «¿qué te pidió alguien que hicieras esta semana?», que prepara el paso 3.",
          ] },
          { type: "p", text: "En una clase individual, los recados pueden ser audios reales que el profesor graba antes de la clase." },
        ],
      },
      {
        id: "evaluar",
        title: "Cómo saber si el alumno ya lo domina",
        blocks: [
          { type: "p", text: "El alumno domina el estilo indirecto de B1 cuando puede contar una conversación de la semana sin detenerse a calcular cada cambio de tiempo, y sin mezclar los pronombres de quien habla y de quien escucha. En B2, cuando además elige verbos introductores que resumen la intención (me aconsejó, se quejó de, reconoció que) y usa el subjuntivo en peticiones." },
          { type: "p", text: "La mejor prueba es oral y real: pedirle que cuente lo que le dijo su jefe, su médico o un amigo. Si al hablar evita el estilo indirecto y vuelve al directo («me dijo: mañana vengo»), todavía necesita práctica guiada antes de pasar al paso siguiente." },
          { type: "p", text: "Un último consejo: no conviertas la clase en una lista de transformaciones de tiempos. Los alumnos que aprenden el estilo indirecto como tabla tienden a aplicarla de forma mecánica incluso cuando no hace falta, y producen frases correctas pero raras. Es mejor que primero oigan muchos ejemplos en historias reales (el profesor contando lo que le dijo su vecino, su médico o su jefe) y que la tabla llegue como resumen de lo que ya notaron. Si el alumno prepara un examen como el DELE, la transformación escrita sí merece práctica específica, pero siempre después de que el uso oral esté claro y pueda contar una conversación sin detenerse en cada verbo." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseña el estilo indirecto?", answer: "En B1 se trabaja transmitir en presente y en pasado con los cambios básicos de tiempo. En B2 llegan las peticiones con subjuntivo y los verbos introductores variados." },
      { question: "¿Siempre hay que cambiar el tiempo en estilo indirecto?", answer: "No. Si lo dicho sigue siendo verdad, se puede mantener: «me dijo que vive en Lima». El cambio es obligatorio cuando la información ya no es actual." },
      { question: "¿Cómo practico el estilo indirecto en una clase individual?", answer: "Con mensajes de voz: el profesor manda un audio y el alumno lo cuenta. También resumiendo noticias con declaraciones." },
      { question: "¿Qué error es el más frecuente?", answer: "No cambiar pronombres y posesivos. Se corrige transmitiendo mensajes en primera persona a una tercera persona." },
    ],
    related: ["estilo-indirecto", "preterito-pluscuamperfecto", "subjuntivo", "b1"],
  },
  {
    slug: "como-ensenar-los-comparativos",
    path: `${G}/como-ensenar-los-comparativos`,
    title: "Cómo enseñar los comparativos y superlativos en español",
    description: "Cómo enseñar comparativos y superlativos en clase de español: más/menos que, tan como, irregulares y superlativo, con errores típicos y actividades de A1 a B1.",
    h1: "Cómo enseñar los comparativos y superlativos: comparar para opinar",
    kicker: "Guía para profesores de ELE",
    intro:
      "Comparar es una de las primeras cosas que un alumno quiere hacer con el español: su ciudad con la tuya, su trabajo de antes con el de ahora, un producto con otro. Los comparativos tienen pocas formas y mucho uso, así que se pueden practicar hablando desde la primera clase. Esta guía propone el orden de presentación, señala los errores que se repiten y enlaza actividades listas por nivel.",
    keywords: ["cómo enseñar los comparativos", "comparativos y superlativos ELE", "enseñar comparativos español A1", "actividades comparativos español", "más que menos que tan como clase"],
    published: "2026-12-08",
    lessonIds: [350, 239, 28],
    sections: [
      {
        id: "orden",
        title: "El orden de presentación",
        blocks: [
          { type: "ol", items: [
            "**Más… que / menos… que** con adjetivos: «Madrid es más grande que Valencia». Es la forma más frecuente y la más fácil de usar.",
            "**Tan… como** para la igualdad con adjetivos, y **tanto/a/os/as… como** con sustantivos: «tengo tantos hermanos como tú».",
            "**Irregulares:** mejor, peor, mayor, menor. Se presentan juntos porque el error típico es «más bueno».",
            "**Superlativo relativo:** «el más alto de la clase». Y después el **absoluto** con -ísimo: «carísimo».",
            "**B1 en adelante:** «cuanto más…, más…», comparaciones con oraciones («es más caro de lo que pensaba») y matices de registro.",
          ] },
          { type: "p", text: "La teoría completa y los ejemplos están en la página de [comparativos y superlativos](/material-ele/comparativos-y-superlativos); la [ficha de comparativos regulares](/material-ele/ficha/comparativos-regulares) sirve para la primera clase." },
        ],
      },
      {
        id: "presentar",
        title: "Cómo presentarlos con una tarea real",
        blocks: [
          { type: "p", text: "Empieza con dos fotos o dos datos que el alumno tenga que elegir: dos pisos para alquilar, dos ciudades para vivir, dos trabajos. Primero decide en su idioma o con gestos, luego le das las tres estructuras básicas en pantalla y vuelve a explicar su decisión en español. La comparación nace de una elección, no de una tabla." },
          { type: "p", text: "Con un solo alumno, compara su vida con la tuya: ciudad, trabajo, familia, costumbres. Es conversación personal y práctica intensiva a la vez. En grupo, cada pareja compara dos opciones y defiende una ante el resto, que conecta con [expresar opinión](/material-ele/funciones/expresar-opinion)." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos de comparativos",
        blocks: [
          { type: "ul", items: [
            "**«Más bueno» y «más malo»** en lugar de mejor y peor. Muéstralo como excepción y practica con valoraciones: películas, restaurantes, ciudades.",
            "**«Más que» con números:** «tengo más que tres hermanos». Con cantidades va «más de»: más de tres.",
            "**«Tan» con sustantivos:** «tan dinero como». Con sustantivos es tanto, que concuerda: tanto dinero, tantas horas.",
            "**Superlativo con «en»:** «el más alto en la clase». En español va «de»: el más alto de la clase.",
          ] },
          { type: "p", text: "El [ejercicio de comparativos y superlativos](/material-ele/ejercicio/comparativos-y-superlativos) con soluciones revisa los cuatro puntos." },
        ],
      },
      {
        id: "actividades",
        title: "Actividades por nivel",
        blocks: [
          { type: "ul", items: [
            "**A1–A2:** [uno o el otro](/material-ele/actividad/uno-o-el-otro): elegir entre dos opciones y justificar.",
            "**A2:** [el tuyo o el mío](/material-ele/actividad/el-tuyo-o-el-mio), con posesivos y comparativos a la vez; ver [demostrativos y posesivos](/material-ele/demostrativos-y-posesivos).",
            "**A2–B1:** [¿mejor o peor que hace diez años?](/material-ele/actividad/mejor-o-peor-que-hace-diez-anos): comparar el pasado con el presente, con imperfecto.",
            "**B2:** [cuanto más, más](/material-ele/actividad/cuanto-mas-mas): estructuras correlativas para argumentar.",
          ] },
          { type: "p", text: "Para cerrar la clase, las [preguntas A2](/material-ele/preguntas/a2) incluyen comparaciones personales: «¿qué es mejor, vivir en el centro o en las afueras?»." },
        ],
      },
      {
        id: "cultura",
        title: "Comparar sin estereotipos",
        blocks: [
          { type: "p", text: "Comparar países y culturas es tentador y da mucha conversación, pero puede derivar en estereotipos. Funciona mejor comparar experiencias concretas («en mi ciudad las tiendas cierran a las ocho; aquí, más tarde») que generalizar sobre «los españoles» o «los mexicanos». Es también una forma de practicar matices como «en general», «depende» o «no siempre»." },
          { type: "p", text: "La sección de [cultura](/material-ele/cultura) tiene temas que dan pie a comparar costumbres con datos, y los juegos de [juegos para clase de español](/material-ele/juegos-para-clase-de-espanol) incluyen dinámicas de elegir entre dos." },
        ],
      },
      {
        id: "relacion",
        title: "Cómo encaja con el resto del programa",
        blocks: [
          { type: "p", text: "Los comparativos se apoyan en [adjetivos](/material-ele/adjetivos) y concordancia, así que conviene revisar género y número antes. Combinados con el imperfecto, permiten hablar del cambio («antes era más tranquilo»), que es una tarea típica de A2–B1." },
          { type: "p", text: "Las páginas de nivel [A1](/material-ele/a1), [A2](/material-ele/a2) y [B1](/material-ele/b1) reúnen las clases que trabajan comparativos dentro de temas como vivienda, viajes y trabajo." },
        ],
      },
      {
        id: "clase-45",
        title: "Una clase de 45 minutos sobre comparativos (A1–A2)",
        blocks: [
          { type: "ol", items: [
            "**Minutos 0 a 5: entrada.** Dos fotos de pisos para alquilar con precio, tamaño y barrio. «¿Cuál eliges?».",
            "**Minutos 5 a 15: presentación.** El profesor explica su elección con más que, menos que y tan como; el alumno identifica las tres estructuras y las anota.",
            "**Minutos 15 a 25: práctica controlada.** La ficha de comparativos regulares y diez frases rápidas sobre dos ciudades que el alumno conoce.",
            "**Minutos 25 a 40: producción.** Uno o el otro: el alumno elige entre pares de opciones (playa o montaña, ciudad o pueblo, trabajar en casa o en la oficina) y justifica; el profesor contradice para provocar más comparaciones.",
            "**Minutos 40 a 45: cierre.** Corrección de errores y una pregunta para la próxima clase: «¿tu vida es mejor o peor que hace cinco años?», que prepara el uso con imperfecto.",
          ] },
          { type: "p", text: "En grupo, la fase de producción se hace en parejas y cada pareja presenta su elección al resto, que vota." },
        ],
      },
      {
        id: "evaluar",
        title: "Cómo saber si el alumno ya lo domina",
        blocks: [
          { type: "p", text: "Un alumno domina los comparativos básicos cuando compara dos opciones durante un minuto usando las tres estructuras sin pensarlas y sin decir «más bueno». En A2, cuando usa el superlativo con «de» y distingue «más de» con cantidades. En B1, cuando compara con oraciones («es más difícil de lo que pensaba») y matiza («bastante más», «un poco menos»)." },
          { type: "p", text: "Para comprobarlo, basta con una tarea de elección al empezar la clase siguiente: dos opciones nuevas y un minuto para decidir y explicar. Si los errores son de concordancia (tantos horas), el problema está en los adjetivos y el género, no en el comparativo." },
          { type: "p", text: "Un último consejo: los comparativos son una buena excusa para hablar de temas personales sin que el alumno sienta que lo interrogan. Comparar su ciudad actual con la de su infancia, su trabajo de ahora con el anterior o sus fines de semana de antes con los de ahora genera conversación larga y natural, y además prepara el uso del imperfecto. Con alumnos que preparan viajes, comparar destinos, hoteles o medios de transporte tiene una utilidad inmediata. Con alumnos de empresa, comparar proveedores, ofertas o propuestas de trabajo acerca la clase a lo que necesitan en su día a día. En todos los casos, la estructura es la misma: dos opciones, una decisión y razones. Así el alumno practica la gramática sin darse cuenta, porque toda su atención está puesta en decidir y convencer, que es exactamente lo que hará fuera de clase." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseñan los comparativos?", answer: "Las formas básicas (más que, menos que, tan como) en A1; irregulares y superlativos en A2; estructuras como «cuanto más, más» en B1 y B2." },
      { question: "¿Cuándo se dice «más de» y cuándo «más que»?", answer: "Más de con cantidades y números (más de tres horas); más que para comparar dos elementos (trabaja más que yo)." },
      { question: "¿Cómo practico comparativos con un solo alumno?", answer: "Comparando su vida con la tuya: ciudad, trabajo, costumbres. Es conversación personal y práctica intensiva a la vez." },
      { question: "¿Qué error es el más frecuente?", answer: "«Más bueno» en vez de mejor. Se corrige practicando valoraciones de películas, ciudades o restaurantes." },
    ],
    related: ["comparativos-y-superlativos", "adjetivos", "a1", "a2"],
  },
  {
    slug: "como-ensenar-el-preterito-pluscuamperfecto",
    path: `${G}/como-ensenar-el-preterito-pluscuamperfecto`,
    title: "Cómo enseñar el pretérito pluscuamperfecto en español (B1)",
    description: "Cómo enseñar el pretérito pluscuamperfecto en clase de español: cuándo se usa, línea del tiempo, errores típicos y actividades de B1 para contar historias con orden.",
    h1: "Cómo enseñar el pretérito pluscuamperfecto: lo que ya había pasado",
    kicker: "Guía para profesores de ELE",
    intro:
      "El pluscuamperfecto es fácil de formar (había + participio) y difícil de usar con naturalidad. El alumno lo entiende en la explicación y luego no lo usa al contar, porque no siente la necesidad de marcar que algo pasó antes que otra cosa del pasado. Esta guía propone enseñarlo como la herramienta que ordena una historia, con una línea del tiempo, y enlaza actividades donde sin él la historia no se entiende.",
    keywords: ["cómo enseñar el pretérito pluscuamperfecto", "pluscuamperfecto ELE B1", "enseñar había + participio", "actividades pluscuamperfecto español", "pluscuamperfecto clase de español"],
    published: "2026-12-08",
    lessonIds: [350, 239, 28],
    sections: [
      {
        id: "funcion",
        title: "Para qué sirve el pluscuamperfecto",
        blocks: [
          { type: "p", text: "El pluscuamperfecto marca que una acción pasada ocurrió antes que otra acción pasada: «cuando llegué a la estación, el tren ya había salido». Sin él, el oyente entiende que las dos cosas pasaron en orden («llegué y el tren salió»), que es justo lo contrario. Esa es la razón para enseñarlo: evitar malentendidos al contar." },
          { type: "p", text: "También aparece en experiencias («nunca había visto el mar hasta los veinte años»), en excusas y explicaciones («no fui porque me había quedado dormido») y en el [estilo indirecto](/material-ele/estilo-indirecto) en pasado. La teoría completa está en la página de [pretérito pluscuamperfecto](/material-ele/preterito-pluscuamperfecto)." },
        ],
      },
      {
        id: "secuencia",
        title: "Una secuencia para presentarlo",
        blocks: [
          { type: "ol", items: [
            "**Una historia con un malentendido.** Cuenta dos versiones de la misma escena, una con indefinido y otra con pluscuamperfecto, y pregunta qué pasó primero en cada una.",
            "**La línea del tiempo.** Dibuja en pantalla el momento de referencia en pasado y la acción anterior a la izquierda. El alumno coloca frases en la línea.",
            "**La forma.** Había, habías, había, habíamos, habíais, habían + participio, con los participios irregulares más frecuentes (hecho, dicho, visto, puesto, vuelto, escrito). Ficha: [pluscuamperfecto de indicativo](/material-ele/ficha/preterito-pluscuamperfecto-indicativo).",
            "**Práctica controlada breve** con «cuando llegué, ya…».",
            "**Narración libre:** el alumno cuenta una historia propia en la que algo ya había pasado.",
          ] },
          { type: "p", text: "Conviene que el contraste de indefinido e imperfecto esté consolidado antes; la guía de [cómo enseñar indefinido e imperfecto](/material-ele/guia/como-ensenar-indefinido-e-imperfecto) y la clase gratis de [indefinido e imperfecto](/material-ele/indefinido-e-imperfecto) sirven de repaso." },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos",
        blocks: [
          { type: "ul", items: [
            "**No usarlo cuando hace falta:** «cuando llegué, el tren salió». Corrige preguntando «¿lo viste salir o ya no estaba?».",
            "**Usarlo para todo lo lejano:** «en 1990 había nacido mi hermano». La distancia no importa; importa que haya otra acción pasada de referencia.",
            "**Participios irregulares regularizados:** «había hacido», «había ponido». Repaso rápido con tarjetas.",
            "**Confusión con el pretérito perfecto:** «he ido» frente a «había ido». Repasa el [pretérito perfecto](/material-ele/preterito-perfecto) en paralelo con dos líneas del tiempo.",
          ] },
          { type: "p", text: "El [ejercicio de pretérito pluscuamperfecto](/material-ele/ejercicio/preterito-pluscuamperfecto) con soluciones revisa forma y uso." },
        ],
      },
      {
        id: "actividades",
        title: "Actividades donde hace falta",
        blocks: [
          { type: "ul", items: [
            "[Cuando llegó, ya había](/material-ele/actividad/cuando-llego-ya-habia): escenas en las que el alumno explica qué había pasado antes de que alguien llegara.",
            "[La excusa perfecta](/material-ele/actividad/la-excusa-perfecta): justificar por qué no hiciste algo («no pude porque se me había olvidado»).",
            "[La primera vez que](/material-ele/actividad/la-primera-vez-que): experiencias con «nunca había…».",
            "[La experiencia que me cambió](/material-ele/actividad/la-experiencia-que-me-cambio), para narrar con orden.",
            "[Me dijo que había](/material-ele/actividad/me-dijo-que-habia), para enlazar con el estilo indirecto en B2.",
          ] },
          { type: "p", text: "Las [preguntas B1](/material-ele/preguntas/b1) incluyen experiencias y anécdotas que piden pluscuamperfecto de forma natural." },
        ],
      },
      {
        id: "online",
        title: "En clase online",
        blocks: [
          { type: "p", text: "La línea del tiempo funciona muy bien en pantalla compartida: el alumno arrastra frases a su lugar o escribe en un documento compartido. Un juego breve: el profesor muestra una foto de una escena después de algo (una cocina desordenada, una oficina vacía) y el alumno propone qué había pasado antes. Es práctica de hipótesis y de pluscuamperfecto a la vez." },
          { type: "p", text: "Para una clase completa con narración y escucha, la guía de [cómo dar clases de español online](/material-ele/guia/como-dar-clases-de-espanol-online) propone el reparto de los 45 minutos." },
        ],
      },
      {
        id: "despues",
        title: "Qué viene después",
        blocks: [
          { type: "p", text: "Con el pluscuamperfecto, el alumno tiene todo el sistema de pasados del indicativo. Lo siguiente es el estilo indirecto en pasado y, en B2, el pluscuamperfecto de subjuntivo en las condicionales irreales: ver [si hubiera sabido](/material-ele/si-hubiera-sabido)." },
          { type: "p", text: "Las páginas de nivel [B1](/material-ele/b1) y [B2](/material-ele/b2) reúnen las clases y fichas de esta etapa, y el banco de [actividades](/material-ele/actividades) tiene más dinámicas de narración." },
        ],
      },
      {
        id: "clase-45",
        title: "Una clase de 45 minutos sobre el pluscuamperfecto (B1)",
        blocks: [
          { type: "ol", items: [
            "**Minutos 0 a 5: entrada.** «¿Alguna vez llegaste tarde a algo importante? ¿Qué había pasado?». El profesor cuenta primero una anécdota.",
            "**Minutos 5 a 15: presentación.** Dos versiones de la misma historia y la línea del tiempo en pantalla. El alumno decide en cada versión qué pasó primero.",
            "**Minutos 15 a 25: práctica controlada.** La ficha de pluscuamperfecto con los participios irregulares y frases con «cuando llegué, ya…».",
            "**Minutos 25 a 40: producción.** Cuando llegó, ya había: el alumno describe escenas y propone qué había pasado; después cuenta una historia propia con un antes y un después.",
            "**Minutos 40 a 45: cierre.** Corrección de errores y la pregunta para la próxima clase: «¿qué nunca habías hecho antes de este año?».",
          ] },
          { type: "p", text: "En grupo, la fase de producción funciona como juego de detectives: cada equipo recibe una escena y reconstruye qué había pasado antes." },
        ],
      },
      {
        id: "evaluar",
        title: "Cómo saber si el alumno ya lo domina",
        blocks: [
          { type: "p", text: "La señal de dominio no es que forme bien el pluscuamperfecto, sino que lo use solo cuando cuenta una historia y lo necesita. Si al narrar una anécdota marca espontáneamente lo que había pasado antes («cuando llegué, ya se habían ido todos»), el uso está adquirido. Si solo lo produce en ejercicios, todavía falta práctica de narración." },
          { type: "p", text: "También conviene vigilar el exceso: algunos alumnos, después de la clase, lo usan para todo lo que pasó hace mucho. Una pregunta de control sirve en los dos casos: «¿antes de qué?». Si no hay otra acción pasada de referencia, el tiempo que corresponde es el indefinido o el imperfecto." },
          { type: "p", text: "Un último consejo: el pluscuamperfecto se fija con historias, no con frases sueltas. Si cada clase de B1 termina con una anécdota breve del alumno, el tiempo aparece cada vez que la historia lo pide, y el profesor puede corregirlo en contexto. Funcionan bien las anécdotas de viajes que salieron mal, las primeras veces y los malentendidos, porque en todas hay algo que ya había pasado cuando ocurrió lo importante. Con alumnos que leen, un cuento corto o una noticia con antecedentes ofrece muchos ejemplos reales para analizar antes de producir. Y con alumnos de examen, la redacción narrativa es el lugar donde más se nota la diferencia entre un B1 sólido y uno que todavía no ordena bien los hechos." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseña el pluscuamperfecto?", answer: "En B1, cuando el contraste de indefinido e imperfecto ya está consolidado. En B2 vuelve en el estilo indirecto y en las condicionales irreales." },
      { question: "¿Cómo explico cuándo usar el pluscuamperfecto?", answer: "Con una línea del tiempo: se usa para una acción anterior a otra acción pasada que sirve de referencia, no para cualquier cosa lejana." },
      { question: "¿Qué actividad funciona mejor?", answer: "Escenas de «cuando llegué, ya había…» y excusas. En las dos, sin pluscuamperfecto la historia no se entiende." },
      { question: "¿Cuáles son los participios irregulares que hay que repasar?", answer: "Hecho, dicho, visto, puesto, vuelto, escrito, abierto, roto y muerto son los más frecuentes." },
    ],
    related: ["preterito-pluscuamperfecto", "indefinido-e-imperfecto", "estilo-indirecto", "b1"],
  },
];
