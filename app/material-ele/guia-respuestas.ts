/**
 * «En pocas palabras»: the short answer shown at the top of each long guide,
 * before the full prose. It answers the guide's query in two or three
 * sentences a teacher can read in ten seconds and a search assistant can
 * quote whole. Kept apart from ./guias so the daily guide work and these
 * answers do not edit the same file. Every guide must have one (tests).
 */
export const guiaRespuestas: Record<string, { answer: string; steps: string[] }> = {
  "materiales-para-ensenar-espanol": {
    answer:
      "Un buen material para enseñar español tiene un objetivo comunicativo, una secuencia completa (presentar, practicar, producir) y un nivel MCER declarado. Lo que cambia por nivel es el apoyo: imágenes y frases mínimas en A1, textos y contraste de tiempos en B1, matiz y registro en C1.",
    steps: [
      "Elige el objetivo de la clase antes que el material.",
      "Comprueba que el material termina con producción oral o escrita, no solo con huecos.",
      "Prueba primero el material gratis de tu nivel y completa con clases interactivas cuando te falte la secuencia entera.",
    ],
  },
  "preparar-una-clase-de-espanol-rapido": {
    answer:
      "Una clase de español se prepara en diez minutos si partes de un objetivo comunicativo y de un material que ya trae la secuencia. El tiempo se va en buscar y montar piezas sueltas, no en decidir qué enseñar.",
    steps: [
      "Escribe en una frase qué podrá hacer el alumno al terminar.",
      "Elige una clase o ficha de su nivel que ya tenga contexto, práctica y cierre.",
      "Prepara dos preguntas personales para el cierre y una actividad de reserva.",
    ],
  },
  "fichas-ele-para-imprimir-y-proyectar": {
    answer:
      "Una ficha ELE útil cabe en una clase, declara su nivel y trae soluciones. Para imprimir conviene una ficha de una o dos páginas con teoría breve y ejercicios; para proyectar, una que se lea a distancia y permita corregir en pantalla con el alumno.",
    steps: [
      "Filtra por nivel y por tema antes de descargar.",
      "Revisa que incluya soluciones y un ejercicio de producción.",
      "Imprime en PDF para el aula o proyecta la misma ficha en la clase online.",
    ],
  },
  "actividades-de-conversacion-en-espanol-para-adultos": {
    answer:
      "Las actividades de conversación funcionan con adultos cuando hay un motivo real para hablar: resolver un problema, tomar una decisión o defender una postura. Una lista de preguntas sirve para calentar; una situación con desenlace sostiene la hora entera.",
    steps: [
      "Empieza con dos o tres preguntas personales del tema.",
      "Plantea una situación con un problema que resolver entre los dos.",
      "Cierra con una opinión razonada y corrige los errores al final, no durante.",
    ],
  },
  "ejercicios-ele-con-soluciones": {
    answer:
      "Los ejercicios ELE con soluciones sirven para practicar una forma y corregirla en el momento. Rinden más cuando van después de un contexto y antes de una tarea de producción: el ejercicio fija la forma, la conversación comprueba que el alumno la usa.",
    steps: [
      "Elige ejercicios del nivel y del tema que acabas de presentar.",
      "Corrige con las soluciones a la vista y pide al alumno que explique su elección.",
      "Termina con dos frases propias del alumno usando la misma estructura.",
    ],
  },
  "como-dar-clases-de-espanol-online": {
    answer:
      "Dar clases de español online funciona cuando la pantalla compartida es la pizarra y el material de la clase a la vez. Hace falta una plataforma de videollamada, un material pensado para verse en pantalla y un ritmo que cambie de actividad cada diez o quince minutos.",
    steps: [
      "Comparte pantalla con una clase interactiva en lugar de un PDF estático.",
      "Alterna explicación breve, práctica guiada y conversación.",
      "Guarda lo trabajado para retomar en la clase siguiente.",
    ],
  },
  "recursos-ele-gratis": {
    answer:
      "Hay recursos ELE gratis de calidad en cuatro formatos: fichas de gramática para imprimir, ejercicios con soluciones, preguntas de conversación por nivel y clases interactivas completas. Lo difícil no es encontrarlos, sino elegir los que tienen nivel declarado y secuencia de clase.",
    steps: [
      "Busca por nivel MCER y por objetivo, no por formato.",
      "Prefiere recursos con soluciones y con cierre de producción.",
      "Combina una ficha gratis con una clase interactiva gratis del mismo tema.",
    ],
  },
  "como-ensenar-el-subjuntivo": {
    answer:
      "El subjuntivo se enseña por usos, no por listas de verbos. Se empieza en B1 con deseos y peticiones («quiero que vengas»), se sigue con opinión negada, emoción y finalidad, y solo después se introducen el imperfecto de subjuntivo y las condicionales irreales.",
    steps: [
      "Presenta un uso a la vez dentro de una situación real.",
      "Contrasta con el indicativo en pares mínimos («creo que viene» / «no creo que venga»).",
      "Termina con una tarea en la que el alumno necesite ese uso para decir algo propio.",
    ],
  },
  "como-ensenar-ser-y-estar": {
    answer:
      "Ser y estar se enseñan por lo que hacen: ser identifica y define (quién es, qué es, cómo es), estar sitúa y describe estados (dónde está, cómo está ahora). La regla «permanente o temporal» falla pronto, así que conviene evitarla desde A1.",
    steps: [
      "Empieza con identidad, origen y profesión con ser.",
      "Añade lugar y estados de ánimo con estar.",
      "Deja para A2 y B1 los adjetivos que cambian de significado («ser listo» / «estar listo»).",
    ],
  },
  "como-ensenar-indefinido-e-imperfecto": {
    answer:
      "El indefinido cuenta lo que pasó, los hechos que hacen avanzar la historia; el imperfecto describe cómo eran las cosas, el decorado y las costumbres. Se enseñan primero por separado en A2 y después juntos, dentro de un relato.",
    steps: [
      "Practica el indefinido con una secuencia de acciones terminadas.",
      "Practica el imperfecto con descripciones y hábitos del pasado.",
      "Une los dos en una anécdota: qué pasó y cómo era la situación.",
    ],
  },
  "como-ensenar-por-y-para": {
    answer:
      "Para mira hacia delante: finalidad, destinatario, destino y plazo. Por mira hacia atrás o alrededor: causa, medio, intercambio, duración y lugar aproximado. Esa imagen sirve más que memorizar una lista de usos.",
    steps: [
      "Empieza en A1 con «para» de finalidad y destinatario.",
      "Añade «por» de causa y de medio en A2.",
      "Contrasta los dos en B1 con pares como «lo hice por ti» y «lo hice para ti».",
    ],
  },
  "como-ensenar-gustar": {
    answer:
      "Gustar no funciona como «to like»: lo que gusta es el sujeto y la persona es un complemento indirecto («me gusta el café», «me gustan los libros»). Se enseña como bloque desde A1 y se amplía después a verbos de la misma familia, como encantar, interesar o molestar.",
    steps: [
      "Presenta «me gusta» y «me gustan» con cosas reales del alumno.",
      "Añade «te», «le», «nos» y el refuerzo «a mí», «a ti».",
      "Pasa a acuerdo y desacuerdo: «a mí también», «a mí tampoco», «a mí sí», «a mí no».",
    ],
  },
  "como-ensenar-pronombres-de-objeto": {
    answer:
      "Los pronombres de objeto sustituyen algo ya mencionado: lo, la, los, las para el objeto directo; le, les para el indirecto. Se enseñan primero por separado, luego combinados («se lo doy»), y siempre a partir de una frase donde repetir el nombre suena raro.",
    steps: [
      "Empieza con el objeto directo en respuestas cortas («¿Tienes las llaves?» «Sí, las tengo»).",
      "Introduce el indirecto con verbos de dar y decir.",
      "Combina los dos y explica el cambio de «le» a «se».",
    ],
  },
  "como-ensenar-el-preterito-perfecto": {
    answer:
      "El pretérito perfecto habla de un pasado que el hablante conecta con el presente: experiencias («he estado en Perú») y acciones dentro de un tiempo que no ha terminado («hoy he trabajado mucho»). Su uso varía entre España y América, y conviene decírselo al alumno.",
    steps: [
      "Presenta la forma con haber y el participio, y los participios irregulares frecuentes.",
      "Practica con marcadores como «hoy», «esta semana», «alguna vez» y «todavía no».",
      "Contrasta con el indefinido cuando el alumno ya domine los dos por separado.",
    ],
  },
  "como-ensenar-el-imperativo": {
    answer:
      "El imperativo sirve para dar instrucciones, consejos, invitaciones y órdenes. Se empieza con el afirmativo de tú y usted en situaciones amables («pasa», «siéntate»), y se deja el negativo para cuando el alumno conoce el presente de subjuntivo, porque comparte sus formas.",
    steps: [
      "Presenta el afirmativo con instrucciones reales: una receta, una dirección.",
      "Añade los irregulares frecuentes (ven, pon, di, haz) y los pronombres pegados al verbo.",
      "Introduce el negativo junto con el subjuntivo y contrasta «hazlo» con «no lo hagas».",
    ],
  },
  "como-ensenar-los-conectores": {
    answer:
      "Un conector dice qué relación hay entre dos ideas: sumar, oponer, explicar la causa o sacar una consecuencia. Se enseña mejor partiendo de dos ideas sin unir y preguntando por esa relación, y no con una lista. En cada nivel bastan cinco o seis: de «y, pero, porque» en A1 a «ahora bien» o «es decir» en C1.",
    steps: [
      "Escribe dos ideas separadas y pregunta qué relación hay entre ellas.",
      "Presenta dos conectores para esa relación, uno conocido y uno nuevo, con su lugar y su puntuación.",
      "Cambia una de las ideas y comprueba si el conector todavía sirve.",
      "Practica hablando: una opinión, una objeción y una conclusión.",
    ],
  },
  "como-ensenar-el-futuro": {
    answer:
      "El español habla del futuro con tres formas: ir a + infinitivo para intenciones, el presente para lo ya acordado y el futuro simple para predicciones y promesas. Se enseña en ese orden: ir a en A1, el futuro simple con sus doce irregulares en A2, y en B2 el futuro de probabilidad, como en «serán las diez».",
    steps: [
      "Empieza por los planes con ir a + infinitivo y el presente con marcador de tiempo.",
      "Presenta el futuro simple con una predicción: infinitivo entero más terminaciones, y los irregulares en tres grupos.",
      "Contrasta las tres formas con frases sobre el mismo día.",
      "Practica hablando: predicciones, promesas y suposiciones sobre alguien que falta.",
    ],
  },
  "como-ensenar-el-condicional": {
    answer:
      "El condicional sirve para poner distancia: pedir con cortesía, aconsejar, imaginar algo que no es real o dar una información sin confirmarla. Se enseña por necesidad: fórmulas como «me gustaría» en A2, la conjugación completa y los consejos en B1, y las oraciones con si + imperfecto de subjuntivo en B2. Los irregulares son los del futuro.",
    steps: [
      "Empieza por fórmulas que el alumno ya usa: «me gustaría» y «¿podrías?».",
      "Presenta la forma: infinitivo entero más las terminaciones del imperfecto, con las raíces irregulares del futuro.",
      "Practica consejos e hipótesis sencillas antes de la oración con «si».",
      "Añade si + imperfecto de subjuntivo y recuerda que después de «si» nunca va condicional.",
    ],
  },
  "como-ensenar-las-preposiciones": {
    answer:
      "Las preposiciones se enseñan mejor en tres capas que con una lista de usos: primero las que tienen significado espacial, con un dibujo; después las expresiones fijas, como bloques; y por último los verbos que exigen una preposición, aprendidos como una unidad. El orden habitual va de «a, de, en, con» en A1 a los relativos con preposición en B2.",
    steps: [
      "Presenta lugar y movimiento con objetos o un plano, sin traducir.",
      "Enseña las expresiones de tiempo completas: «a las ocho», «por la mañana».",
      "Anota cada verbo con su preposición: «depender de», «pensar en».",
      "Pide una frase personal con cada verbo y repásalas en la clase siguiente.",
    ],
  },
  "ia-de-google-en-busquedas-de-profes-de-ele": {
    answer:
      "El 26 de noviembre de 2026, desde España, la vista creada con IA de Google salió en 37 de 42 búsquedas típicas de profesores de ELE: en 26 de 31 en español y en las 11 en inglés. Citó una mediana de 7 fuentes, sobre todo páginas que ya estaban en los resultados y vídeos de YouTube.",
    steps: [
      "Incluye el nivel y el formato en la búsqueda: las de ejercicios concretos fueron las que menos IA mostraron.",
      "Abre las fuentes citadas para comprobar nivel, variedad de español y soluciones.",
      "Busca en español: en inglés los resultados se inclinan hacia material escolar de Estados Unidos.",
    ],
  },
  "actividades-de-navidad-para-clase-de-espanol": {
    answer:
      "Para la última semana antes de Navidad funcionan mejor las actividades que repasan lo del trimestre con un tema que apetece: la mesa de Nochebuena con gustar en A1, regalos con pronombres en A2, deseos con subjuntivo en B1 y un debate sobre Papá Noel o los Reyes en B2.",
    steps: [
      "Elige tres actividades de tu nivel: una corta de entrada, una larga y una de cierre.",
      "Imprime la guía o comparte en pantalla la ficha de cada actividad.",
      "Dedica los tres últimos minutos a los tres errores más repetidos.",
    ],
  },
  "actividades-de-reyes-magos-en-clase-de-espanol": {
    answer:
      "El Día de Reyes, el 6 de enero, sirve para la primera clase del año: la carta a los Reyes practica deseos (quiero y me gustaría en A2, quiero que + subjuntivo en B1), el roscón y la cabalgata dan para describir, y las costumbres de España, México y Puerto Rico para comparar.",
    steps: [
      "Empieza con «¿Qué te trajeron los Reyes?» para recuperar el ritmo.",
      "Haz escribir la carta en el nivel del grupo y léanla en voz alta.",
      "Cierra comparando las costumbres de tres países con la del alumno.",
    ],
  },
  "propositos-de-ano-nuevo-actividades-ele": {
    answer:
      "Los propósitos de año nuevo son el tema ideal para practicar el futuro en enero: ir a + infinitivo en A2, futuro y condicionales reales en B1, ojalá + subjuntivo para lo que no depende del alumno, e hipótesis sobre por qué fallan los propósitos en B2 y C1.",
    steps: [
      "Haz primero el balance del año en pasado.",
      "Pide tres propósitos, cada uno con su condición.",
      "Guarda lo que escriban para recuperarlo en marzo con el pretérito perfecto.",
    ],
  },
  "actividades-de-san-valentin-para-clase-de-espanol": {
    answer:
      "Para San Valentín en clase de español funcionan las actividades que tratan el día como Día del Amor y la Amistad: gustos, amigo secreto, historias de parejas, consejos y un debate, de A1 a C1. Cada una recicla un contenido del programa: gustar en A1, indefinido y verbos recíprocos en A2, condicional y subjuntivo en B1 y concesivas en B2 y C1.",
    steps: [
      "Empieza con «Corazones con gustos» para que todos hablen sin exponerse.",
      "Elige una actividad larga del nivel del grupo: la historia, los consejos o el debate.",
      "Cierra con el vocabulario: «te quiero», «te amo» y «me caes bien» no significan lo mismo.",
    ],
  },
  "actividades-de-carnaval-para-clase-de-espanol": {
    answer:
      "Para Carnaval en clase de español funcionan las actividades de describir y comparar: adivinar disfraces, contar un desfile en directo, explicar los carnavales de Cádiz, Barranquilla, Oruro y Montevideo y escribir una chirigota, de A1 a C1. Cada una recicla un contenido del programa: ropa y colores en A1, estar + gerundio e imperfecto en A2, «se» impersonal en B1 e hipótesis en B2.",
    steps: [
      "Empieza con «¿De qué vas disfrazado?» para activar la ropa y los colores.",
      "Reparte un carnaval por grupo y pide que cada uno lo explique con «se».",
      "Cierra con las normas del carnaval de la clase o con una chirigota de cuatro versos.",
    ],
  },
  "actividades-del-dia-de-la-mujer-para-clase-de-espanol": {
    answer:
      "Para el Día de la Mujer en clase de español funcionan las actividades que parten de personas concretas: profesiones en femenino, una mujer cercana, biografías y la vida de antes y la de ahora, de A1 a C1. Las opiniones llegan al final, con valoraciones en subjuntivo en B1 y un debate sobre la lengua en C1.",
    steps: [
      "Empieza con «Profesiones en femenino» para activar el vocabulario sin exponer a nadie.",
      "Reparte una biografía por grupo y pide que la cuenten en indefinido.",
      "Cierra con «Es injusto que…» o con el debate, según el nivel del grupo.",
    ],
  },
  "clase-de-prueba-de-espanol-online": {
    answer:
      "Una buena clase de prueba de español dura unos 30 minutos y hace tres cosas: diagnostica con preguntas abiertas, enseña una sola cosa que el alumno note al momento y cierra con un plan de cuatro semanas dicho en voz alta. Hablar poco y corregir solo dos o tres errores es lo que más convierte.",
    steps: [
      "Diagnostica con tres o cuatro preguntas de su nivel y anota los errores que se repiten.",
      "Dedica diez minutos a corregir el error más útil y vuelve a la pregunta inicial.",
      "Cierra con lo que viste, lo que propones y en cuánto tiempo.",
    ],
  },
  "alumno-de-espanol-que-no-habla": {
    answer:
      "Un alumno de español no habla por una de tres causas: la pregunta no le da nada que decir, le falta la estructura para decirlo o teme equivocarse. Se resuelve cambiando a preguntas personales con una decisión, dando un modelo antes de pedir la respuesta y corrigiendo al final, no en el momento.",
    steps: [
      "Observa cuál de las tres causas es antes de cambiar de actividad.",
      "Da tu respuesta como modelo y deja frases de arranque en pantalla.",
      "Anota los errores y corrígelos todos juntos al final.",
    ],
  },
  "cuanto-tiempo-preparar-una-clase-de-espanol": {
    answer:
      "Preparar una clase de español desde cero puede llevar más tiempo que darla; con material que ya trae contexto, práctica y cierre, unos diez minutos alcanzan. El tiempo se va en buscar, adaptar y montar piezas sueltas; lo único que no conviene saltarse es decidir el objetivo.",
    steps: [
      "Escribe el objetivo de la clase en una frase.",
      "Elige una clase o ficha de su nivel que ya traiga la secuencia completa.",
      "Prepara dos preguntas de cierre y una actividad de reserva.",
    ],
  },
  "como-ensenar-los-verbos-reflexivos": {
    answer:
      "Los verbos reflexivos se enseñan en tres etapas: la rutina diaria en A1 (me levanto, me ducho), la posición del pronombre con perífrasis en A1 y A2 (voy a ducharme) y los cambios de significado en A2 y B1 (ir e irse, dormir y dormirse). Conviene presentar el pronombre como parte del verbo desde el principio.",
    steps: ["Empieza con diez verbos de rutina y una narración del día.", "Practica la posición del pronombre con ir a, tener que y estar + gerundio.", "Trabaja en B1 las parejas que cambian de significado y los verbos de cambio."],
  },
  "como-ensenar-el-presente-de-indicativo": {
    answer:
      "El presente de indicativo se enseña empezando por ser, estar, tener e ir, que el alumno necesita desde el primer día; luego los regulares en -ar, -er e -ir, y después los irregulares agrupados por patrón (cambio vocálico, primera persona irregular). Entre cada grupo, clases de conversación sobre la vida del alumno.",
    steps: ["Presenta la forma en una pregunta real antes de mostrar la tabla.", "Agrupa los irregulares por patrón, no verbo por verbo.", "Cierra cada clase con preguntas personales en presente."],
  },
  "como-ensenar-el-estilo-indirecto": {
    answer:
      "El estilo indirecto se enseña desde su función, contar lo que otra persona dijo, en tres pasos: transmitir en presente sin cambiar tiempos (B1), transmitir en pasado con los cambios básicos de tiempo (B1) y peticiones con subjuntivo (B2). La práctica funciona con mensajes de voz y recados reales.",
    steps: ["Empieza con un recado que el alumno tiene que pasar a otra persona.", "Introduce los cambios de tiempo con «dijo que» y una tabla breve.", "Termina con peticiones: «me pidió que lo llamara»."],
  },
  "como-ensenar-los-comparativos": {
    answer:
      "Los comparativos se enseñan a partir de una elección real: primero más que, menos que y tan como en A1, luego los irregulares mejor, peor, mayor y menor y el superlativo en A2, y estructuras como «cuanto más, más» en B1 y B2. Con un alumno, comparar su vida con la del profesor da práctica intensiva.",
    steps: ["Presenta dos opciones y pide al alumno que elija y justifique.", "Enseña mejor y peor junto al error típico «más bueno».", "Cierra con una comparación personal: ciudad, trabajo o costumbres."],
  },
  "como-ensenar-el-preterito-pluscuamperfecto": {
    answer:
      "El pretérito pluscuamperfecto se enseña como la herramienta que ordena una historia: marca una acción anterior a otra acción pasada («cuando llegué, el tren ya había salido»). Se presenta en B1 con una línea del tiempo, después del contraste de indefinido e imperfecto, y se practica con escenas, excusas y experiencias.",
    steps: ["Muestra dos versiones de una historia y pregunta qué pasó primero.", "Coloca frases en una línea del tiempo antes de dar la forma.", "Practica con «cuando llegué, ya…» y excusas."],
  },
  "como-ensenar-las-oraciones-condicionales": {
    answer:
      "Las oraciones condicionales se enseñan en tres etapas que dependen de la probabilidad que ve el hablante: el si real con presente en A2, el si hipotético con imperfecto de subjuntivo y condicional en B1, y el si imposible con pluscuamperfecto en B2. Cada etapa termina con decisiones, deseos o arrepentimientos reales del alumno.",
    steps: ["Empieza con planes reales: si llueve, me quedo en casa.", "Presenta el imperfecto de subjuntivo desde el indefinido (tuvieron, tuviera).", "Practica con fantasías en B1 y arrepentimientos en B2."],
  },
  "como-ensenar-los-articulos": {
    answer:
      "Los artículos se enseñan separando tres decisiones que el alumno toma a la vez: el género y el número del sustantivo, la elección entre determinado e indeterminado, y si hace falta artículo o no. En A1 se trabajan las dos primeras con descripciones de espacios; en A2, los usos con gustos, cuerpo, ropa y profesiones.",
    steps: ["Clasifica objetos por género y número con el, la, un, una.", "Contrasta «hay un banco» con «el banco está en la esquina».", "Practica gustos y cuerpo: me gusta el café, me duele la cabeza."],
  },
  "como-ensenar-las-oraciones-de-relativo": {
    answer:
      "Las oraciones de relativo se enseñan en tres etapas: que y donde para describir en A2, preposición con artículo y quien en B1 («la persona con la que trabajo»), y el contraste entre indicativo y subjuntivo, cuyo y lo cual entre B1 y B2. Se practican definiendo cosas y personas sin decir su nombre.",
    steps: ["Empieza con definiciones: es una cosa que sirve para…", "Enseña que la preposición va delante con artículo.", "Contrasta «busco un piso que tiene» y «que tenga»."],
  },
  "como-ensenar-el-se-impersonal-y-la-pasiva": {
    answer:
      "El se impersonal se enseña empezando por lo que el alumno ve en la calle: carteles, normas y recetas en A2 (se alquila, no se puede fumar). En B1 se usa para comparar costumbres con concordancia (se venden pisos) y en B2 se añade la pasiva con ser para textos formales y noticias.",
    steps: ["Muestra carteles reales con se alquila, se vende, se busca.", "Explica la concordancia con un cartel en singular y otro en plural.", "Practica recetas en A2 y costumbres del propio país en B1."],
  },
  "actividades-de-subjuntivo-b2": {
    answer:
      "En B2 el alumno ya conjuga el presente de subjuntivo; lo que le falta es elegir el modo mientras habla. Funciona una secuencia de cinco semanas: influencia en pasado, imperfecto de subjuntivo, temporales y finales, como si y condicionales, y por último la elección entre indicativo y subjuntivo, siempre con actividades orales.",
    steps: ["Completa primero la forma que falta: el imperfecto de subjuntivo.", "Dedica cada semana a un contexto nuevo con una actividad oral.", "Cierra con un debate que mezcle todos los contextos."],
  },
  "juegos-de-gramatica-para-clase-de-espanol": {
    answer:
      "Un juego de gramática funciona cuando la estructura es la única forma de ganar: adivinar con ser y estar, encontrar contradicciones con los pasados, negociar con el subjuntivo. Con un solo alumno online, el profesor hace de rival y el tablero va en pantalla compartida.",
    steps: ["Elige un juego que practique una sola estructura.", "Explica las reglas en una frase y juega diez o quince minutos.", "Corrige al final los tres errores más repetidos."],
  },
  "por-que-abandonan-los-alumnos-de-espanol": {
    answer:
      "Un alumno de español abandona sobre todo cuando deja de notar que avanza o cuando las clases se vuelven previsibles. El precio y el horario suelen ser la excusa. Se evita mostrando el progreso cada mes, variando el formato de las clases y conectando el contenido con la vida real del alumno.",
    steps: ["Fija un objetivo concreto con el alumno en la primera clase.", "Graba un minuto de conversación y repítelo a los tres meses.", "Cambia el formato cada semana manteniendo la misma estructura de clase."],
  },
  "metodo-comunicativo-en-clase-de-espanol": {
    answer:
      "El método comunicativo enseña la lengua usándola para hacer algo con sentido: el alumno habla más que el profesor, hay un vacío de información y la gramática aparece al servicio de una tarea. No elimina la gramática; la coloca después del input y antes de la tarea final.",
    steps: ["Empieza con un texto, audio o situación donde aparezca la estructura.", "Practica la forma con apoyo y en contexto, no con frases sueltas.", "Termina con una tarea que tenga un resultado: un plan, una decisión, un acuerdo."],
  },
  "conseguir-alumnos-en-preply-e-italki-sin-quemarte": {
    answer:
      "En Preply e italki el perfil decide si el alumno te abre, el video si reserva la prueba y la clase de prueba si se queda. Para no quemarte con la agenda llena, necesitas un banco de clases completas por nivel y una nota por alumno, de modo que preparar cada clase lleve cinco minutos.",
    steps: ["Escribe el perfil para un tipo de alumno concreto.", "Termina cada clase de prueba con un plan de cuatro semanas.", "Elige clases de un banco ya armado en lugar de crear cada material."],
  },
};
