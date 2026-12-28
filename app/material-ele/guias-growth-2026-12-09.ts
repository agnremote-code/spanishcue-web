import type { GuiaPage } from "./guias";
import { actividadPages } from "./actividades";

/**
 * Guides, batch 4 (growth night, 2026-12-09). Each one answers a query where SpanishCue was absent from
 * Google's first page that night (checked live): «actividades subjuntivo B2», «juegos gramática español
 * profesores», plus three questions teachers ask before choosing material (why students quit, the
 * communicative approach in practice, Preply/italki without burning out). Same shape and rules as ./guias.
 */
const G = "/material-ele/guia";
const F = "/material-ele/ficha";
const A = "/material-ele/actividad";
const R = "/recursos";
const activities = actividadPages.length;

export const growthGuias: GuiaPage[] = [
  {
    slug: "actividades-de-subjuntivo-b2",
    path: `${G}/actividades-de-subjuntivo-b2`,
    title: "Actividades de subjuntivo B2: secuencia y 15 actividades listas",
    description: "Actividades de subjuntivo para B2: una secuencia de cinco semanas, 15 actividades orales con su objetivo, errores típicos y una clase de 45 minutos lista para dar.",
    h1: "Actividades de subjuntivo B2: de la regla a la conversación en cinco semanas",
    kicker: "Guía para profesores de ELE",
    intro:
      "En B2 el alumno ya conoce el presente de subjuntivo, pero lo usa solo cuando ve venir la regla. Esta guía ordena lo que le falta (el imperfecto, las temporales de futuro, las finales, el como si y la alternancia con el indicativo) en cinco semanas, y para cada etapa propone actividades orales en las que el subjuntivo aparece porque el alumno necesita decir algo, no porque la ficha lo pide.",
    keywords: ["actividades subjuntivo B2", "subjuntivo B2 actividades", "ejercicios subjuntivo B2 conversación", "secuencia subjuntivo ELE", "clase de subjuntivo B2"],
    published: "2026-12-09",
    lessonIds: [429, 436, 439, 440, 219, 150],
    sections: [
      {
        id: "que-falta-en-b2",
        title: "Qué le falta al alumno de B2 con el subjuntivo",
        blocks: [
          { type: "p", text: "Respuesta corta: no le falta la forma, le falta la decisión. Un alumno que llega a B2 suele conjugar bien «que vengas» y «ojalá llueva», porque lo practicó en B1 con deseos, recomendaciones y emociones. Lo que todavía no hace es elegir entre indicativo y subjuntivo mientras habla, y por eso dice «cuando llego a Madrid te llamo» para un plan futuro o «busco un piso que tiene terraza» para un piso que no conoce." },
          { type: "p", text: `El trabajo de B2 tiene tres partes: completar las formas que faltan (sobre todo el imperfecto de subjuntivo), ampliar los contextos (temporales, finales, relativas, concesivas, como si) y automatizar la elección. La teoría completa por nivel está en la página de [subjuntivo](/material-ele/subjuntivo) y en la de [indicativo o subjuntivo](/material-ele/indicativo-o-subjuntivo); esta guía se ocupa de lo que pasa en la clase.` },
          { type: "p", text: `Si el alumno todavía duda con el presente de subjuntivo, vuelve un paso atrás con la ficha de [presente de subjuntivo](${F}/presente-de-subjuntivo) y la guía de [cómo enseñar el subjuntivo](${G}/como-ensenar-el-subjuntivo) antes de empezar esta secuencia. Mezclar formas nuevas con contextos nuevos en la misma clase es la forma más rápida de que el alumno se bloquee.` },
        ],
      },
      {
        id: "secuencia",
        title: "Una secuencia de cinco semanas",
        blocks: [
          { type: "ol", items: [
            `**Semana 1: influencia en pasado.** «Me pidió que viniera», «le aconsejé que no firmara». Es la puerta natural al imperfecto de subjuntivo porque parte de algo que el alumno ya sabe (pedir que, aconsejar que) y solo cambia el tiempo. Ficha: [subjuntivo tras verbos de influencia](${F}/subjuntivo-tras-verbos-de-influencia-en). Clase: [subjuntivo tras verbos de influencia en pasado](${R}/clase-de-gramatica-b2-subjuntivo-tras-verbos-de-influencia-en-pasado).`,
            `**Semana 2: el imperfecto de subjuntivo con sentido propio.** Deseos imposibles y perspectivas del pasado: «ojalá tuviera más tiempo», «quería que fuera diferente». Ficha de [imperfecto de subjuntivo](${F}/preterito-imperfecto-subjuntivo) y clase de [imperfecto de subjuntivo](${R}/clase-de-gramatica-b2-imperfecto-de-subjuntivo-deseos-y-perspectivas-del-pasado).`,
            `**Semana 3: temporales y finales.** «Cuando termine, te aviso», «te lo explico para que no te pierdas», «sin que nadie se entere». Fichas de [temporales con subjuntivo](${F}/temporales-con-subjuntivo-para-futuro-incierto) y [finales con subjuntivo](${F}/finales-con-subjuntivo-con-el-fin).`,
            `**Semana 4: como si y condicionales.** «Habla como si fuera el jefe», «si tuviera tiempo, iría». Ficha de [como si](${F}/como-si-imperfecto-pluscuamperfecto-subjuntivo) y la clase de [si + imperfecto de subjuntivo](${R}/clase-de-gramatica-b2-si-imperfecto-de-subjuntivo-negociar-posibilidades).`,
            `**Semana 5: elegir.** Relativas con antecedente conocido o desconocido, opinión afirmada o negada, aunque con indicativo o subjuntivo. Ficha de [opinión afirmativa frente a negada](${F}/opinion-afirmativa-frente-a-opinion-negada) y el [ejercicio de indicativo o subjuntivo](/material-ele/ejercicio/indicativo-o-subjuntivo) como repaso.`,
          ] },
          { type: "p", text: "Cada semana cabe en dos clases: la primera presenta y practica con apoyo, la segunda es casi toda producción oral. Si das una sola clase semanal, alarga la secuencia a diez semanas en lugar de comprimir dos etapas en una." },
        ],
      },
      {
        id: "quince-actividades",
        title: "15 actividades de subjuntivo B2 listas para clase",
        blocks: [
          { type: "p", text: `Todas están en el banco de actividades de SpanishCue (${activities} actividades con objetivo, pasos y nivel). Abre la actividad, compártela en pantalla y empieza; no hace falta imprimir nada.` },
          { type: "ol", items: [
            `[Ojalá, ojalá](${A}/ojala-ojala): deseos posibles e imposibles por turnos; obliga a distinguir «ojalá venga» de «ojalá viniera».`,
            `[Ojalá hubiera](${A}/ojala-hubiera): arrepentimientos pequeños de la semana con pluscuamperfecto de subjuntivo.`,
            `[Antes de que sea tarde](${A}/antes-de-que-sea-tarde): planes con plazos y condiciones; temporales con subjuntivo en contexto real.`,
            `[En cuanto llegues, avísame](${A}/en-cuanto-llegues-avisame): instrucciones para un viaje o una mudanza.`,
            `[Diga lo que diga](${A}/diga-lo-que-diga): reduplicaciones concesivas para defender una postura.`,
            `[Por mucho que insistas](${A}/por-mucho-que-insistas): negociación con objeciones; ideal para alumnos de negocios.`,
            `[Sin que nadie se entere](${A}/sin-que-nadie-se-entere): planear una sorpresa con finales negativas.`,
            `[Lo hago para que](${A}/lo-hago-para-que): justificar hábitos y decisiones con para que.`,
            `[Busco a alguien que](${A}/busco-a-alguien-que): anuncios de piso, trabajo o compañero de viaje con relativas de antecedente desconocido.`,
            `[Me parece bien que](${A}/me-parece-bien-que): valoraciones de noticias y normas.`,
            `[Creo que sí, no creo que no](${A}/creo-que-si-no-creo-que-no): opinión afirmada y negada en ronda rápida.`,
            `[Verdad o posibilidad](${A}/verdad-o-posibilidad): el alumno decide qué afirma y qué solo considera posible.`,
            `[Como si nada hubiera pasado](${A}/como-si-nada-hubiera-pasado): describir comportamientos raros con como si.`,
            `[Yo que tú](${A}/yo-que-tu): consejos con condicional e imperfecto de subjuntivo.`,
            `[El debate con matices](${A}/el-debate-con-matices): cierre de la secuencia; mezcla todos los contextos en una discusión con tesis y objeciones.`,
          ] },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos de B2 y cómo corregirlos sin cortar la conversación",
        blocks: [
          { type: "ul", items: [
            "**Indicativo en temporales de futuro:** «cuando llego te llamo» para un plan. Pregunta «¿ya llegaste?»: si la respuesta es no, va subjuntivo. Funciona mejor que repetir la regla.",
            "**Presente en lugar de imperfecto tras pasado:** «me pidió que venga». En muchas variedades de América es aceptable en registro oral; decide con el alumno qué norma quiere y sé coherente.",
            "**Subjuntivo con creer que afirmativo:** «creo que sea verdad». Es el error de quien aprendió la regla al revés; contrasta en pares con la actividad de opinión afirmada y negada.",
            "**Formas del imperfecto inventadas:** «tenería», «sabiera». La raíz sale de la tercera persona plural del indefinido (tuvieron, supieron); repasa el indefinido irregular si hace falta.",
          ] },
          { type: "p", text: `Anota los errores durante la actividad y corrígelos todos juntos en los últimos cinco minutos. Para tarea, el [ejercicio de subjuntivo](/material-ele/ejercicio/subjuntivo) tiene soluciones, y las [preguntas de conversación B2](/material-ele/preguntas/b2) sirven de calentamiento para la clase siguiente.` },
        ],
      },
      {
        id: "clase-45",
        title: "Una clase de 45 minutos: temporales con subjuntivo (B2)",
        blocks: [
          { type: "ol", items: [
            "**Minutos 0 a 5: pregunta de entrada.** «¿Qué es lo primero que vas a hacer cuando termines esta clase?». El profesor responde primero, con algo concreto.",
            "**Minutos 5 a 15: contraste.** Dos frases en pantalla: «cuando llego a casa, me cambio» (hábito) y «cuando llegue a casa, me cambiaré» (plan). El alumno explica la diferencia con sus palabras antes de que el profesor la formule.",
            "**Minutos 15 a 25: práctica guiada.** La ficha de temporales con subjuntivo, con corrección inmediata, y una ronda en la que el profesor dice una situación («mudanza», «primer día de trabajo») y el alumno da tres planes con cuando, en cuanto y hasta que.",
            "**Minutos 25 a 40: producción.** La actividad «en cuanto llegues, avísame»: el alumno prepara instrucciones para alguien que va a cuidar su casa una semana.",
            "**Minutos 40 a 45: cierre.** Tres errores anotados, corregidos juntos, y una pregunta para la próxima clase: «¿qué harás cuando tengas vacaciones?».",
          ] },
        ],
      },
      {
        id: "online",
        title: "En clase online y con un solo alumno",
        blocks: [
          { type: "p", text: "Con un alumno por videollamada, el subjuntivo de B2 sale mejor cuando la conversación es sobre su vida. Pregunta por un proyecto real (un viaje, un cambio de trabajo, una mudanza) y construye toda la clase alrededor: qué hará cuando lo consiga, qué necesita para que salga bien, qué le pidieron los demás, qué haría si fallara." },
          { type: "p", text: `Si prefieres una clase entera ya armada, los mundos de conversación de SpanishCue mezclan estas estructuras con una situación que el alumno tiene que resolver; puedes probar uno gratis en [Noche abierta](/demo/noche-abierta) y ver el resto en [mundos 3D](/material-ele/formatos/mundos-3d). Para más material del mismo nivel, la página de [B2](/material-ele/b2) reúne clases, fichas y actividades.` },
        ],
      },
      {
        id: "evaluar",
        title: "Cómo saber si el alumno ya domina el subjuntivo de B2",
        blocks: [
          { type: "p", text: "El alumno domina el subjuntivo de B2 cuando puede hablar dos minutos de sus planes, deseos y arrepentimientos sin detenerse a pensar el modo. No hace falta que no se equivoque nunca: hace falta que se corrija solo cuando se oye." },
          { type: "p", text: `Para comprobarlo, empieza la clase siguiente con una pregunta abierta que pida varios contextos a la vez («¿qué tendría que pasar para que cambiaras de país?») y escucha. Si el error vuelve en un contexto concreto, repite solo esa semana con otra actividad. Cuando quieras pasar a C1, la clase de [subjuntivo en relativas no específicas](${R}/clase-de-gramatica-c1-subjuntivo-en-relativas-no-especificas-y-genericas) es el siguiente paso, y si buscas más ideas el resumen de [precios](/pricing) explica qué incluye la biblioteca completa.` },
        ],
      },
    ],
    faq: [
      { question: "¿Qué usos del subjuntivo se enseñan en B2?", answer: "El imperfecto y el pluscuamperfecto de subjuntivo, las temporales de futuro, las finales, las relativas con antecedente desconocido, las concesivas, el como si y la elección entre indicativo y subjuntivo según lo que el hablante afirma." },
      { question: "¿Cuál es la mejor actividad para practicar el subjuntivo en B2?", answer: "Las que obligan a decidir mientras se habla: planes con plazos, anuncios de lo que el alumno busca, debates con objeciones. Las fichas de huecos sirven para fijar la forma, no para automatizar la elección." },
      { question: "¿Cuánto tiempo lleva el subjuntivo de B2?", answer: "Con dos clases por semana, unas cinco semanas para recorrer todos los contextos una vez. Después conviene volver a cada uno en conversación libre durante el resto del nivel." },
      { question: "¿Es incorrecto «me pidió que venga»?", answer: "En el habla de muchas regiones de América es frecuente y aceptado. En registro formal o en exámenes se espera «me pidió que viniera». Decide con el alumno qué norma necesita." },
    ],
    related: ["subjuntivo", "indicativo-o-subjuntivo", "si-hubiera-sabido", "b2"],
  },
  {
    slug: "juegos-de-gramatica-para-clase-de-espanol",
    path: `${G}/juegos-de-gramatica-para-clase-de-espanol`,
    title: "27 juegos de gramática para clase de español, también online",
    description: "27 juegos de gramática para clase de español en persona o por videollamada: para qué punto sirve cada uno, nivel, preparación y cómo corregir sin cortar el juego.",
    h1: "27 juegos de gramática para la clase de español (presencial y online)",
    kicker: "Guía para profesores de ELE",
    intro:
      "Un buen juego de gramática no es un premio para el final de la clase: es la práctica. El alumno repite la estructura veinte veces sin darse cuenta porque quiere ganar, adivinar o convencer. Esta guía reúne 27 juegos ordenados por punto gramatical, con nivel, preparación y la versión para una videollamada con un solo alumno, que es donde casi todos los juegos de grupo dejan de funcionar.",
    keywords: ["juegos de gramática español", "juegos gramática español profesores", "juegos ELE gramática", "juegos para clase de español online", "dinámicas de gramática ELE"],
    published: "2026-12-09",
    lessonIds: [350, 137, 207, 20, 139, 11],
    sections: [
      {
        id: "que-hace-bueno",
        title: "Qué hace que un juego de gramática funcione",
        blocks: [
          { type: "p", text: "Respuesta corta: que la estructura sea la herramienta para ganar. Si el juego se puede ganar sin usar el punto gramatical, el alumno lo esquiva. En «¿Quién es quién?» con ser y estar, por ejemplo, la única forma de descubrir el personaje es preguntar «¿es alto?», «¿está triste?»: la gramática es la jugada." },
          { type: "ul", items: [
            "**Muchas repeticiones en poco tiempo.** Un turno debería durar segundos, no minutos.",
            "**Una sola estructura por juego.** Mezclar tres puntos gramaticales convierte el juego en un examen.",
            "**Reglas que se explican en una frase.** Si necesitas cinco minutos para explicar el juego, ya perdiste la mitad de la práctica.",
            "**Funciona con uno o con veinte.** En clase online casi siempre tienes un solo alumno: el profesor juega como rival.",
          ] },
          { type: "p", text: `La página de [juegos para clase de español](/material-ele/juegos-para-clase-de-espanol) reúne clases enteras pensadas como juego, y la de [juegos de conversación](/material-ele/formatos/juegos-de-conversacion) agrupa los formatos por nivel.` },
          { type: "p", text: "Para un juego de mesa de un solo punto gramatical están los [tableros para clase de ELE](/material-ele/tableros): un recorrido con dado y fichas por tema, del presente al subjuntivo, con las soluciones en hoja aparte. Se imprimen o se juegan en pantalla compartida." },
        ],
      },
      {
        id: "juegos-a1-a2",
        title: "Juegos para A1 y A2 (1 a 11)",
        blocks: [
          { type: "ol", items: [
            `**Quién es quién** (ser y estar, A1–B1): [quién es quién](${A}/quien-es-quien). El alumno adivina el personaje solo con preguntas de sí o no.`,
            `**Las 20 preguntas** (interrogativos, A1–C1): [las 20 preguntas](${A}/las-20-preguntas). Adivinar un objeto o una persona en veinte preguntas.`,
            `**Describe y adivina** (adjetivos y concordancia, A1–A2): [describe y adivina](${A}/describe-y-adivina).`,
            `**El objeto misterioso** (descripción, A1): [el objeto misterioso](${A}/el-objeto-misterioso).`,
            `**Dónde está el gato** (preposiciones de lugar, A1): [dónde está el gato](${A}/donde-esta-el-gato).`,
            `**Yo sí, yo no** (gustar y presente, A1): [yo sí, yo no](${A}/yo-si-yo-no). Encontrar coincidencias con el compañero o el profesor.`,
            `**Tres verdades de mi semana** (presente, A1): [tres verdades de mi semana](${A}/tres-verdades-de-mi-semana). Una de las cuatro frases es mentira.`,
            `**¿Alguna vez has…?** (pretérito perfecto, A1–A2): [alguna vez has](${A}/alguna-vez-has).`,
            `**Detective de la casa** (pasado y lugares, A2): [detective de la casa](${A}/detective-de-la-casa).`,
            `**Veinte preguntas con pista** (qué o cuál, A2): [veinte preguntas con pista](${A}/veinte-preguntas-con-pista).`,
            `**La nevera vacía** (cuantificadores, A1–A2): [la nevera vacía](${A}/la-nevera-vacia).`,
          ] },
        ],
      },
      {
        id: "juegos-b1",
        title: "Juegos para B1 (12 a 20)",
        blocks: [
          { type: "ol", items: [
            `**La coartada** (indefinido e imperfecto, A2–B1): [la coartada](${A}/la-coartada). Dos sospechosos, el mismo relato, preguntas para encontrar contradicciones. Es el juego de pasado que mejor funciona.`,
            `**Detective de coartadas** (pasados, A2–B1): [detective de coartadas](${A}/detective-de-coartadas), la versión con más pistas.`,
            `**La excusa perfecta** (pasado y conectores, B1): [la excusa perfecta](${A}/la-excusa-perfecta).`,
            `**Uno o el otro** (preferencias y condicional, A1–C1): [uno o el otro](${A}/uno-o-el-otro). Dilemas por turnos con justificación obligatoria.`,
            `**Red flag o no** (opinión, B1): [red flag o no](${A}/red-flag-o-no). Situaciones que el alumno califica y defiende.`,
            `**Subasta de frases** (corrección, A1–C1): [subasta de frases](${A}/subasta-de-frases). Se apuesta por las frases correctas; las incorrectas se pierden.`,
            `**Una palabra cada uno** (sintaxis, A1–C1): [una palabra cada uno](${A}/una-palabra-cada-uno). Construir frases largas de a una palabra sin que se rompan.`,
            `**La cadena de consecuencias** (condicionales reales, A2–B1): [la cadena de consecuencias](${A}/la-cadena-de-consecuencias).`,
            `**¿Qué estabas haciendo cuando…?** (estar + gerundio en pasado, B1): [qué estabas haciendo cuando](${A}/que-estabas-haciendo-cuando).`,
          ] },
        ],
      },
      {
        id: "juegos-b2-c1",
        title: "Juegos para B2 y C1 (21 a 27)",
        blocks: [
          { type: "ol", items: [
            `**Ojalá, ojalá** (subjuntivo, B1–C1): [ojalá, ojalá](${A}/ojala-ojala).`,
            `**¿Y si…?** (condicionales hipotéticas, B2): [y si](${A}/y-si). Situaciones absurdas que piden respuesta en diez segundos.`,
            `**Dilo sin decirlo** (perífrasis y reformulación, C2): [dilo sin decirlo](${A}/dilo-sin-decirlo).`,
            `**Diga lo que diga** (concesivas, B1–B2): [diga lo que diga](${A}/diga-lo-que-diga).`,
            `**Lo sé, lo dudo, lo concedo** (modalidad, C1): [lo sé, lo dudo, lo concedo](${A}/lo-se-lo-dudo-lo-concedo).`,
            `**El teléfono descompuesto** (estilo indirecto, B1–B2): [el teléfono descompuesto](${A}/el-telefono-descompuesto).`,
            `**Parafrasea sin traicionar** (registro, C2): [parafrasea sin traicionar](${A}/parafrasea-sin-traicionar).`,
          ] },
          { type: "p", text: `Para el subjuntivo de B2 hay una secuencia completa en la guía de [actividades de subjuntivo B2](${G}/actividades-de-subjuntivo-b2).` },
        ],
      },
      {
        id: "online",
        title: "Cómo jugar por videollamada con un solo alumno",
        blocks: [
          { type: "p", text: "Casi todos los juegos de esta lista nacieron para grupos. Con un alumno por Zoom, Meet o el aula de Preply, el truco es que el profesor sea el rival y que el tablero esté en pantalla compartida, no en un PDF que el alumno tiene que abrir. Tres reglas que funcionan:" },
          { type: "ul", items: [
            "**Turnos cortos y alternos.** Una pregunta tuya, una suya. Si el alumno escucha más de lo que habla, el juego no sirve.",
            "**Puntos visibles.** Anota el marcador en la pizarra compartida; los adultos compiten tanto como los niños.",
            "**El profesor también se equivoca a propósito.** Una frase incorrecta tuya que el alumno debe cazar vale más que diez correcciones.",
          ] },
          { type: "p", text: `Si quieres un juego que ya venga montado para pantalla compartida, las clases [Uno o el otro](${R}/actividad-de-conversacion-b1-uno-o-el-otro) y [Red Flag o No A2](${R}/actividad-de-conversacion-a2-red-flag-o-no-a2) son tableros completos; y la clase gratis de [indefinido e imperfecto](/material-ele/indefinido-e-imperfecto) muestra cómo se integra el juego dentro de una clase de gramática.` },
        ],
      },
      {
        id: "corregir",
        title: "Cómo corregir sin matar el juego",
        blocks: [
          { type: "p", text: "La corrección durante el juego tiene que ser mínima: una reformulación rápida («ah, ¿estaba triste?») y seguir. Los errores que se repiten se anotan y se trabajan al final, cuando el juego terminó y el alumno puede prestar atención a la forma." },
          { type: "p", text: "Una excepción: si el error impide que el juego funcione (el alumno pregunta «¿es triste?» y la respuesta cambia de sentido), detén el turno y aprovecha el momento. Es la corrección más eficaz de toda la clase, porque el alumno ve en directo que la forma cambia el resultado. Pregunta qué quiso decir, deja que encuentre la forma correcta y vuelve al juego sin más explicación. Con grupos, la regla puede ser que una pregunta mal formulada no vale y pasa el turno: los mismos alumnos empiezan a corregirse entre ellos, y la atención a la forma aparece sin que el profesor tenga que pedirla." },
          { type: "p", text: `Cinco minutos de cierre bastan: tres frases del juego en pantalla, el alumno las corrige y explica por qué. Si quieres tarea, los ejercicios con soluciones de [ser y estar](/material-ele/ejercicio/ser-y-estar), [indefinido e imperfecto](/material-ele/ejercicio/indefinido-e-imperfecto) o [subjuntivo](/material-ele/ejercicio/subjuntivo) cierran la práctica del día.` },
        ],
      },
      {
        id: "planificar",
        title: "Dónde va el juego dentro de una clase de 45 minutos",
        blocks: [
          { type: "p", text: "El lugar más rentable para un juego es justo después de la práctica guiada: el alumno ya vio la forma, ya la usó con apoyo, y ahora la necesita para ganar. Al principio de la clase el juego sirve como diagnóstico (¿qué recuerda de la semana pasada?), y al final como repaso, pero en ninguno de los dos casos sustituye la producción libre." },
          { type: "p", text: `Si te cuesta encontrar el juego adecuado cada semana, la guía de [preparar una clase de español rápido](${G}/preparar-una-clase-de-espanol-rapido) explica cómo armar la clase alrededor de una actividad, y las páginas por nivel ([A1](/material-ele/a1), [A2](/material-ele/a2), [B1](/material-ele/b1)) reúnen las actividades que encajan con cada etapa.` },
        ],
      },
    ],
    faq: [
      { question: "¿Qué juego de gramática funciona con un solo alumno online?", answer: "Los de adivinanza y deducción: quién es quién, las 20 preguntas, la coartada. El profesor hace de rival y el tablero va en pantalla compartida." },
      { question: "¿Los juegos sirven para adultos?", answer: "Sí, si el juego practica algo que el adulto necesita y las reglas son claras. Los adultos suelen competir tanto como los adolescentes; lo que no aceptan es perder tiempo." },
      { question: "¿Cuánto tiempo debe durar un juego de gramática?", answer: "Entre diez y quince minutos dentro de una clase de 45. Más tiempo cansa y deja sin espacio la producción libre." },
      { question: "¿Cuál es el mejor juego para practicar indefinido e imperfecto?", answer: "La coartada: dos personas cuentan la misma noche y el resto busca contradicciones. Obliga a usar el imperfecto para el contexto y el indefinido para los hechos." },
    ],
    related: ["juegos-para-clase-de-espanol", "ser-y-estar", "indefinido-e-imperfecto", "preguntas-de-conversacion"],
  },
  {
    slug: "por-que-abandonan-los-alumnos-de-espanol",
    path: `${G}/por-que-abandonan-los-alumnos-de-espanol`,
    title: "Por qué tu alumno de español abandona (y cómo evitarlo)",
    description: "Las siete razones por las que un alumno de español deja las clases, las señales que avisan semanas antes y qué cambiar en la clase para que siga contigo meses.",
    h1: "Por qué abandonan los alumnos de español y qué puedes hacer antes de que pase",
    kicker: "Guía para profesores de ELE",
    intro:
      "Casi ningún alumno avisa que se va. Cancela una clase, después otra, y un día deja de reservar. Si das clases particulares, cada alumno que se va es un hueco en tu agenda y en tus ingresos. Esta guía repasa las razones más frecuentes, las señales que aparecen semanas antes y los cambios concretos en la clase que hacen que un alumno siga contigo.",
    keywords: ["por qué abandonan los alumnos de español", "retener alumnos de español", "alumnos que dejan las clases", "fidelizar alumnos ELE", "abandono clases de idiomas"],
    published: "2026-12-09",
    lessonIds: [239, 223, 240, 11, 137],
    sections: [
      {
        id: "razones",
        title: "Las siete razones más frecuentes",
        blocks: [
          { type: "p", text: "Respuesta corta: el alumno se va cuando deja de notar que avanza. El precio, el horario o el trabajo son la excusa que da; la razón de fondo casi siempre es que la clase dejó de parecerle útil o se volvió previsible." },
          { type: "ol", items: [
            "**No nota progreso.** Lleva meses y sigue sin poder mantener una conversación. Nadie le mostró lo que sí avanzó.",
            "**Clases iguales.** Misma estructura, mismo tipo de ejercicio, mismas preguntas de calentamiento. Al tercer mes ya sabe lo que va a pasar.",
            "**Demasiada gramática explicada, poca usada.** Escucha al profesor más de lo que habla.",
            "**Contenido que no le sirve.** Aprende el vocabulario de la oficina cuando quiere hablar con la familia de su pareja.",
            "**Vergüenza.** Lo corrigen todo el tiempo y prefiere no hablar.",
            "**Sin objetivo.** Empezó «para mejorar» y nunca se definió qué significaba.",
            "**La vida.** Un cambio de trabajo o un viaje: esta sí es real, pero un alumno motivado suele pausar en lugar de irse.",
          ] },
          { type: "p", text: `Seis de siete razones dependen de la clase. Por eso el mejor momento para trabajar la retención es la primera clase: la guía de [la clase de prueba de español online](${G}/clase-de-prueba-de-espanol-online) explica cómo fijar un objetivo desde el primer día, y la página de [primera clase de español](/material-ele/primera-clase-de-espanol) tiene material para esa sesión.` },
        ],
      },
      {
        id: "senales",
        title: "Las señales que avisan semanas antes",
        blocks: [
          { type: "ul", items: [
            "Cancela con poca antelación dos veces en un mes.",
            "Llega sin haber hecho la tarea, cuando antes la hacía.",
            "Contesta con frases cada vez más cortas.",
            "Pregunta por paquetes más pequeños o por bajar la frecuencia.",
            "Deja de proponer temas o de contar cosas de su semana.",
          ] },
          { type: "p", text: "Cuando aparecen dos de estas señales, no esperes: en la próxima clase pregunta directamente qué le está sirviendo y qué no. La mayoría de los alumnos agradecen la pregunta y te dan la respuesta que necesitas." },
        ],
      },
      {
        id: "progreso",
        title: "Hacer visible el progreso",
        blocks: [
          { type: "p", text: "El progreso en un idioma es lento y el alumno no lo ve desde adentro. Tu trabajo es mostrárselo. Tres formas que llevan cinco minutos:" },
          { type: "ul", items: [
            "**Grabar un minuto de conversación** el primer mes y volver a grabarlo al tercero. Escucharlos juntos convence más que cualquier explicación.",
            "**Una lista de cosas que ya puede hacer**: pedir en un restaurante, contar un viaje, quejarse por teléfono. Se actualiza cada mes.",
            "**Repetir una actividad del principio** con más exigencia. Si en A1 se presentó en tres frases, en A2 lo hace en un minuto.",
          ] },
          { type: "p", text: `La actividad de [diagnóstico sin examen](${A}/diagnostico-sin-examen) sirve para el punto de partida, y [mi plan de estudio](${A}/mi-plan-de-estudio) para fijar objetivos con el alumno en sus propias palabras.` },
        ],
      },
      {
        id: "variedad",
        title: "Romper la rutina sin perder la estructura",
        blocks: [
          { type: "p", text: "La estructura de la clase puede ser siempre la misma (entrada, práctica, producción, cierre); lo que tiene que cambiar es el formato. Una semana es un juego, otra un roleplay, otra un audio real, otra un mundo de conversación donde el alumno tiene que resolver una situación." },
          { type: "ul", items: [
            `**Juegos:** la guía de [27 juegos de gramática](${G}/juegos-de-gramatica-para-clase-de-espanol) tiene uno para casi cada punto gramatical.`,
            `**Roleplays:** la página de [roleplays](/material-ele/formatos/roleplays) los agrupa por nivel y país.`,
            `**Escucha:** la página de [comprensión auditiva](/material-ele/comprension-auditiva) tiene audios con tarea.`,
            `**Mundos 3D:** [Noche abierta](/demo/noche-abierta) es una clase de conversación gratis que puedes abrir hoy con tu alumno.`,
          ] },
        ],
      },
      {
        id: "contenido-util",
        title: "Contenido que el alumno siente suyo",
        blocks: [
          { type: "p", text: "El alumno adulto sigue cuando la clase le sirve para algo concreto de su vida. Pregunta en la primera clase para qué quiere el español y vuelve a esa respuesta cada mes. Si viaja a México en marzo, la clase de febrero es sobre México; si trabaja con clientes en Colombia, practica llamadas y correos." },
          { type: "p", text: `Las [preguntas de conversación](/material-ele/preguntas-de-conversacion) por nivel sirven para descubrir temas que le interesan, y las [actividades de conversación para adultos](${G}/actividades-de-conversacion-en-espanol-para-adultos) proponen situaciones reales en lugar de temas de manual.` },
        ],
      },
      {
        id: "corregir-sin-verguenza",
        title: "Corregir sin que el alumno deje de hablar",
        blocks: [
          { type: "p", text: "Un alumno que se siente corregido todo el tiempo habla menos, y un alumno que habla menos avanza menos y se va. Separa los momentos: durante la conversación, solo reformulaciones rápidas; al final, cinco minutos con los tres errores más importantes. El alumno sabe que la corrección llega, pero no le interrumpe la idea." },
          { type: "p", text: `Si el alumno se bloquea, la guía sobre [el alumno de español que no habla](${G}/alumno-de-espanol-que-no-habla) tiene estrategias concretas para que vuelva a animarse.` },
        ],
      },
      {
        id: "si-ya-se-va",
        title: "Qué hacer cuando el alumno ya decidió irse",
        blocks: [
          { type: "p", text: "A veces las señales llegan tarde y el alumno escribe para despedirse. No insistas ni ofrezcas un descuento de inmediato: pregunta, con curiosidad real, qué le habría hecho seguir. La respuesta te sirve para los alumnos que vienen, y muchas veces abre una puerta: un alumno que se iba por falta de tiempo acepta una clase cada dos semanas, y uno que se aburría acepta probar un formato distinto durante un mes." },
          { type: "p", text: "Si se va igual, despídete bien. Ofrécele dejar la puerta abierta, envíale un resumen de lo que logró en este tiempo y una recomendación concreta para seguir solo (una serie, un pódcast, un ejercicio semanal). Un alumno que se va contento vuelve más a menudo de lo que parece, y casi siempre recomienda al profesor a un amigo o a un colega." },
          { type: "p", text: "Por último, anota la razón en una lista. Con cinco o seis despedidas aparece un patrón (horarios, aburrimiento, falta de objetivo) y sabes exactamente qué cambiar en tus clases. Si el patrón es el aburrimiento con alumnos adultos, la página de [ELE para adultos](/material-ele/formatos/ele-para-adultos) reúne clases y actividades pensadas para ellos." },
        ],
      },
      {
        id: "sin-quemarte",
        title: "Retener alumnos sin pasar el fin de semana preparando",
        blocks: [
          { type: "p", text: "Todo lo anterior pide variedad, y la variedad cuesta horas de preparación. Ese es el punto donde muchos profesores se queman: sostienen la calidad con diez alumnos y no con veinte. La salida es tener un banco de clases listas que puedas abrir en cinco minutos y adaptar al alumno, en lugar de crear cada material desde cero." },
          { type: "p", text: `La guía de [cuánto tiempo preparar una clase de español](${G}/cuanto-tiempo-preparar-una-clase-de-espanol) hace la cuenta, y la [clase inicial gratis](/gramatica/clase-inicial) de SpanishCue te deja probar cómo es dar una clase sin prepararla. Si te sirve, los [precios](/pricing) explican qué incluye la biblioteca completa.` },
        ],
      },
    ],
    faq: [
      { question: "¿Cuál es la razón principal por la que un alumno deja las clases de español?", answer: "Que deja de notar que avanza. El precio o el horario suelen ser la excusa; la razón de fondo es que la clase dejó de parecerle útil." },
      { question: "¿Cómo sé si un alumno está por abandonar?", answer: "Cancela con poca antelación, deja de hacer la tarea, contesta más corto o pide bajar la frecuencia. Con dos de estas señales, pregúntale directamente qué le sirve y qué no." },
      { question: "¿Cada cuánto debo cambiar el tipo de actividad?", answer: "Mantén la estructura de la clase fija y cambia el formato cada semana: juego, roleplay, escucha, conversación libre." },
      { question: "¿Cómo muestro el progreso a un alumno adulto?", answer: "Graba un minuto de conversación al empezar y repítelo a los tres meses, y mantén una lista de cosas que ya puede hacer en español." },
    ],
    related: ["primera-clase-de-espanol", "preguntas-de-conversacion", "juegos-para-clase-de-espanol", "a2"],
  },
  {
    slug: "metodo-comunicativo-en-clase-de-espanol",
    path: `${G}/metodo-comunicativo-en-clase-de-espanol`,
    title: "Método comunicativo en la clase de español: cómo aplicarlo de verdad",
    description: "Qué es el enfoque comunicativo en ELE sin teoría de más, cómo se ve en una clase de 45 minutos, dónde va la gramática y qué hacer con un solo alumno online.",
    h1: "El método comunicativo en la clase de español, aplicado de verdad",
    kicker: "Guía para profesores de ELE",
    intro:
      "Casi todos los profesores de español dicen que usan el enfoque comunicativo, y muchas clases siguen siendo una explicación de gramática seguida de una ficha de huecos. Esta guía baja el método a lo concreto: cómo se reparte el tiempo, dónde va la gramática, cómo se ve una tarea comunicativa y qué cambia cuando tienes un solo alumno por videollamada.",
    keywords: ["método comunicativo español", "enfoque comunicativo ELE", "clase comunicativa de español", "enfoque por tareas ELE", "enseñar gramática de forma comunicativa"],
    published: "2026-12-09",
    lessonIds: [350, 223, 148, 137, 240],
    sections: [
      {
        id: "que-es",
        title: "Qué es el enfoque comunicativo, en una frase",
        blocks: [
          { type: "p", text: "Respuesta corta: el alumno aprende la lengua usándola para hacer algo con sentido, y la gramática aparece al servicio de lo que necesita decir. No significa que no haya gramática; significa que la gramática no es el objetivo de la clase sino una herramienta para lograrlo." },
          { type: "p", text: "En la práctica, una clase es comunicativa si el alumno habla más que el profesor, si hay un vacío de información (algo que uno sabe y el otro no) y si el resultado depende de lo que el alumno dice, no de si rellenó bien los huecos. Si al terminar la clase el alumno solo practicó frases que el profesor ya sabía, no fue comunicativa, aunque fuera divertida." },
          { type: "p", text: `El Plan Curricular del Instituto Cervantes y el MCER describen los niveles en términos de lo que el alumno puede hacer, no de lo que sabe. Las páginas por nivel de SpanishCue ([A1](/material-ele/a1), [B1](/material-ele/b1), [C1](/material-ele/c1)) siguen esa lógica.` },
        ],
      },
      {
        id: "mitos",
        title: "Cuatro malentendidos frecuentes",
        blocks: [
          { type: "ul", items: [
            "**«Comunicativo es sin gramática».** No. La gramática se trabaja, pero cuando el alumno la necesita y con un objetivo de uso claro.",
            "**«Comunicativo es conversar de cualquier cosa».** Una charla libre sin objetivo es cómoda, pero el alumno repite lo que ya sabe y no avanza.",
            "**«Comunicativo es no corregir».** Se corrige, pero en el momento adecuado y sin cortar la comunicación.",
            "**«Comunicativo no sirve para principiantes».** Sirve desde la primera clase: presentarse, pedir algo, preguntar el precio ya son tareas comunicativas.",
          ] },
        ],
      },
      {
        id: "clase-45",
        title: "Cómo se ve una clase comunicativa de 45 minutos",
        blocks: [
          { type: "ol", items: [
            "**Minutos 0 a 5: entrada con sentido.** Una pregunta real que el profesor no sabe responder por el alumno: «¿qué fue lo mejor de tu fin de semana?».",
            "**Minutos 5 a 15: input.** Un texto, un audio o una situación donde aparece la estructura del día. El alumno primero entiende el contenido; después mira la forma.",
            "**Minutos 15 a 25: práctica con apoyo.** Ejercicios cortos con corrección inmediata, siempre con un contexto (no frases sueltas).",
            "**Minutos 25 a 40: tarea.** El alumno usa la estructura para resolver algo: planear un viaje, defender una opinión, resolver un misterio.",
            "**Minutos 40 a 45: cierre y corrección.** Tres errores de la tarea, corregidos juntos, y una pregunta que conecta con la próxima clase.",
          ] },
          { type: "p", text: `La guía de [planificar una clase de 45 minutos](${G}/preparar-una-clase-de-espanol-rapido) desarrolla cada bloque, y la clase gratis de [indefinido e imperfecto](/material-ele/indefinido-e-imperfecto) sigue exactamente esta estructura.` },
        ],
      },
      {
        id: "gramatica",
        title: "Dónde va la gramática",
        blocks: [
          { type: "p", text: "La gramática va después del input y antes de la tarea. El alumno ve la estructura en uso, descubre la regla (mejor si la formula él con sus palabras) y la practica lo justo para poder usarla en la tarea. La explicación del profesor debería durar minutos, no media clase." },
          { type: "p", text: `Ejemplos por punto gramatical: para el contraste de pasados, la guía de [cómo enseñar indefinido e imperfecto](${G}/como-ensenar-indefinido-e-imperfecto); para el subjuntivo, [cómo enseñar el subjuntivo](${G}/como-ensenar-el-subjuntivo); para ser y estar, [cómo enseñar ser y estar](${G}/como-ensenar-ser-y-estar). Las tres proponen la tarea antes que la lista de reglas.` },
        ],
      },
      {
        id: "tareas",
        title: "Ejemplos de tareas comunicativas por nivel",
        blocks: [
          { type: "ul", items: [
            `**A1:** [la primera misión](${A}/la-primera-mision): presentarse y conseguir información de otra persona.`,
            `**A2:** [el plan del fin de semana](${A}/el-plan-del-fin-de-semana): ponerse de acuerdo con alguien que tiene otros gustos.`,
            `**B1:** [el taller perfecto](${A}/el-taller-perfecto): proponer, comparar y decidir.`,
            `**B2:** [mejora la propuesta](${A}/mejora-la-propuesta): criticar con cortesía y negociar cambios.`,
            `**C1:** [el editor tiene que decidir](${A}/el-editor-tiene-que-decidir): argumentar con matices.`,
            `**C2:** [mismo mensaje, tres oyentes](${A}/mismo-mensaje-tres-oyentes): adaptar el registro.`,
          ] },
          { type: "p", text: "Todas comparten algo: hay un resultado (una decisión, un plan, un acuerdo) y el alumno no puede llegar a él sin hablar. Esa es la prueba más rápida para saber si una actividad es comunicativa." },
        ],
      },
      {
        id: "online",
        title: "El enfoque comunicativo con un solo alumno online",
        blocks: [
          { type: "p", text: "Muchos materiales comunicativos están pensados para parejas y grupos. Con un alumno por videollamada, el profesor ocupa el papel del compañero, y eso tiene un riesgo: que el profesor hable demasiado. La regla práctica es que el alumno hable al menos el doble que tú en la tarea." },
          { type: "ul", items: [
            "**Crea vacíos de información reales.** Tú tienes una imagen, el alumno otra; tienen que encontrar las diferencias sin verlas.",
            "**Usa la vida del alumno.** Su trabajo, su viaje, su familia son el mejor contenido comunicativo que existe.",
            "**Comparte la pantalla con la tarea.** Si el alumno tiene que abrir un PDF, pierdes dos minutos y la mitad de su atención.",
          ] },
          { type: "p", text: `Los mundos de conversación de SpanishCue están pensados para esto: una situación en pantalla compartida que el alumno resuelve hablando. Puedes probar uno gratis con [Noche abierta](/demo/noche-abierta) y ver los demás en [mundos 3D](/material-ele/formatos/mundos-3d).` },
        ],
      },
      {
        id: "materiales",
        title: "Cómo convertir un material tradicional en comunicativo",
        blocks: [
          { type: "p", text: "No hace falta tirar las fichas que ya tienes. Casi cualquier ejercicio se vuelve comunicativo si le agregas un propósito y un vacío de información. Una lista de verbos en pasado se convierte en «tres verdades y una mentira sobre mi semana»; un texto sobre una ciudad se convierte en «tienes un día libre allí: ¿qué haces y por qué?»; un ejercicio de huecos con ser y estar se convierte en una adivinanza sobre un personaje." },
          { type: "p", text: "La pregunta que conviene hacerse ante cada material es simple: ¿qué tiene que decidir, descubrir o conseguir el alumno con esto? Si la respuesta es «nada, solo completar», el material sirve para practicar la forma, pero necesita una tarea después. Si la respuesta es concreta, ya tienes la parte comunicativa de la clase." },
          { type: "p", text: `Las [fichas para imprimir y proyectar](${G}/fichas-ele-para-imprimir-y-proyectar) están pensadas con esa lógica: cada una termina con producción oral, no con la última línea de huecos.` },
        ],
      },
      {
        id: "evaluar",
        title: "Cómo evaluar en una clase comunicativa",
        blocks: [
          { type: "p", text: "Evalúa lo que el alumno puede hacer, no lo que recuerda: ¿consiguió el objetivo de la tarea?, ¿lo hizo con la estructura del día?, ¿cuántas veces necesitó ayuda? Una nota de tres líneas al final de cada clase basta para ver el progreso en un mes." },
          { type: "p", text: `Las [preguntas de conversación](/material-ele/preguntas-de-conversacion) sirven como evaluación informal al principio de cada clase, y los ejercicios con soluciones de [indefinido e imperfecto](/material-ele/ejercicio/indefinido-e-imperfecto) o [subjuntivo](/material-ele/ejercicio/subjuntivo) como tarea de control de la forma.` },
        ],
      },
    ],
    faq: [
      { question: "¿El método comunicativo enseña gramática?", answer: "Sí. La gramática se trabaja después de ver la estructura en uso y antes de una tarea que la necesita. Lo que cambia es que no es el objetivo final de la clase." },
      { question: "¿Qué diferencia hay entre enfoque comunicativo y enfoque por tareas?", answer: "El enfoque por tareas es una forma concreta de aplicar el comunicativo: la clase se organiza alrededor de una tarea final con un resultado, y todo lo anterior prepara para ella." },
      { question: "¿Sirve el método comunicativo para principiantes absolutos?", answer: "Sí. Presentarse, pedir algo o preguntar un precio son tareas comunicativas que se pueden hacer desde la primera clase con muy pocas palabras." },
      { question: "¿Cómo aplico el enfoque comunicativo con un solo alumno online?", answer: "El profesor hace de compañero, crea vacíos de información reales y se asegura de que el alumno hable al menos el doble que él en la tarea." },
    ],
    related: ["indefinido-e-imperfecto", "preguntas-de-conversacion", "ser-y-estar", "b1"],
  },
  {
    slug: "conseguir-alumnos-en-preply-e-italki-sin-quemarte",
    path: `${G}/conseguir-alumnos-en-preply-e-italki-sin-quemarte`,
    title: "Conseguir alumnos en Preply e italki sin quemarte preparando",
    description: "Cómo conseguir y mantener alumnos de español en Preply e italki: perfil, clase de prueba, primeras semanas y un sistema para no pasar el domingo preparando clases.",
    h1: "Cómo conseguir alumnos en Preply e italki sin quemarte preparando clases",
    kicker: "Guía para profesores de ELE",
    intro:
      "En Preply e italki conseguir el primer alumno es difícil, pero mantener veinte sin agotarse es más difícil todavía. Muchos profesores llenan la agenda y a los tres meses están dando clases peores porque no les da el tiempo para preparar. Esta guía cubre las dos partes: cómo conseguir alumnos en las plataformas y cómo organizar la preparación para que la agenda llena no te queme.",
    keywords: ["conseguir alumnos en Preply", "conseguir alumnos en italki", "profesor de español en Preply", "dar clases de español online", "preparar clases de español rápido"],
    published: "2026-12-09",
    lessonIds: [239, 223, 240, 28, 11],
    sections: [
      {
        id: "embudo",
        title: "Cómo llega un alumno a reservar contigo",
        blocks: [
          { type: "p", text: "Respuesta corta: foto, titular y precio deciden si abre tu perfil; el video decide si reserva la clase de prueba; la clase de prueba decide si se queda. Si fallas en uno de los tres pasos, el resto no importa." },
          { type: "ol", items: [
            "**El listado.** El alumno ve decenas de profesores. Tu foto, tu titular y tu precio tienen que decirle en dos segundos para quién eres.",
            "**El perfil.** Lee las primeras líneas de la descripción y mira el video. Busca a alguien que entienda su problema concreto.",
            "**La clase de prueba.** Decide si paga un paquete. Aquí se gana o se pierde la mayoría de los alumnos.",
            "**Las primeras cuatro semanas.** Decide si sigue o se va. La retención se construye aquí.",
          ] },
        ],
      },
      {
        id: "perfil",
        title: "Un perfil que hable a un alumno concreto",
        blocks: [
          { type: "p", text: "El error más común es escribir un perfil para todos: «enseño español a todos los niveles, de forma divertida y personalizada». No se diferencia de los otros cien. Elige un tipo de alumno (profesionales que viajan a América Latina, adolescentes que preparan un examen, parejas de hispanohablantes) y escribe para él." },
          { type: "ul", items: [
            "**Titular:** quién eres y para quién: «Español conversacional para profesionales que trabajan con México».",
            "**Primeras líneas:** el problema del alumno, no tu currículum. Tu experiencia va después.",
            "**Video:** corto, con buena luz, hablando lento y mirando a la cámara. Muestra un minuto de cómo es tu clase.",
          ] },
          { type: "p", text: `Para elegir el tipo de alumno, las páginas de [principiantes absolutos](/material-ele/formatos/principiantes-absolutos), [ELE para adultos](/material-ele/formatos/ele-para-adultos) y [fines específicos](/material-ele/formatos/fines-especificos) muestran qué material tienes disponible para cada perfil.` },
        ],
      },
      {
        id: "prueba",
        title: "La clase de prueba que convierte",
        blocks: [
          { type: "p", text: "La clase de prueba no es una clase normal más corta. Tiene tres objetivos: saber qué quiere el alumno, mostrarle que puede lograrlo contigo y proponerle un plan. Si termina sin un plan concreto, el alumno se va a probar con otro profesor." },
          { type: "ol", items: [
            "**Diagnóstico conversado (10 minutos):** por qué estudia, qué le cuesta, qué intentó antes.",
            "**Una mini clase (10 a 15 minutos):** algo que el alumno pueda usar al salir, con material visual en pantalla compartida.",
            "**El plan (5 minutos):** qué van a trabajar las próximas cuatro semanas y con qué frecuencia.",
          ] },
          { type: "p", text: `La guía completa está en [la clase de prueba de español online](${G}/clase-de-prueba-de-espanol-online), y la actividad de [diagnóstico sin examen](${A}/diagnostico-sin-examen) sirve para los primeros diez minutos. Para la mini clase, una clase visual lista (por ejemplo la [clase inicial](/gramatica/clase-inicial) en A1 o la de [indefinido e imperfecto](/material-ele/indefinido-e-imperfecto) en A2) causa mejor impresión que una ficha improvisada.` },
        ],
      },
      {
        id: "primeras-semanas",
        title: "Las primeras cuatro semanas",
        blocks: [
          { type: "p", text: "Un alumno que pasa el primer mes suele quedarse mucho tiempo. En esas semanas, cada clase tiene que dejarle algo que pueda usar y una razón para volver. Cumple el plan que le propusiste en la prueba y muéstrale el avance al final del mes." },
          { type: "p", text: `La guía [por qué tu alumno de español abandona](${G}/por-que-abandonan-los-alumnos-de-espanol) repasa las señales que avisan antes de que un alumno se vaya, y la de [cómo dar clases de español online](${G}/como-dar-clases-de-espanol-online) cubre la parte técnica y de organización.` },
        ],
      },
      {
        id: "quemarse",
        title: "Por qué los profesores de plataforma se queman",
        blocks: [
          { type: "p", text: "Las plataformas premian la disponibilidad: cuantas más horas abres, más alumnos llegan. Pero cada alumno nuevo trae una clase más que preparar, y la preparación no se cobra. Con veinte alumnos semanales, preparar media hora por clase son diez horas sin pagar, casi siempre el fin de semana." },
          { type: "p", text: `La guía de [cuánto tiempo preparar una clase de español](${G}/cuanto-tiempo-preparar-una-clase-de-espanol) hace la cuenta completa. La conclusión es simple: con la agenda llena, no puedes crear cada material desde cero y mantener la calidad. Necesitas un sistema.` },
        ],
      },
      {
        id: "sistema",
        title: "Un sistema de preparación en cinco minutos por clase",
        blocks: [
          { type: "ol", items: [
            "**Un banco de clases completas por nivel**, no de fichas sueltas: cada clase ya trae entrada, práctica, producción y cierre.",
            "**Una nota por alumno** con su objetivo, la última clase y tres errores frecuentes. Antes de cada clase la lees en un minuto.",
            "**Elegir, no crear:** el punto gramatical o el tema de la semana define la clase del banco; tú solo adaptas la entrada y la producción a la vida del alumno.",
            "**Formatos que rotan:** una semana juego, otra roleplay, otra escucha, para que el alumno no se aburra y tú no repitas.",
          ] },
          { type: "p", text: `Las fuentes para ese banco: las [actividades listas para clase](/material-ele/actividades), los [juegos de conversación](/material-ele/formatos/juegos-de-conversacion), las [preguntas de conversación](/material-ele/preguntas-de-conversacion) y, si quieres clases completas para pantalla compartida, la biblioteca de SpanishCue, que puedes probar gratis con [Noche abierta](/demo/noche-abierta) y ver en detalle en [precios](/pricing).` },
        ],
      },
      {
        id: "precio-y-agenda",
        title: "Precio y agenda: subir sin perder alumnos",
        blocks: [
          { type: "p", text: "Muchos profesores empiezan con un precio bajo para conseguir las primeras reseñas, y está bien. El problema es quedarse ahí: con un precio bajo necesitas más horas para vivir, y más horas significa más preparación y menos energía por clase. La estrategia más sana es subir el precio para los alumnos nuevos cada vez que tu agenda se llena, y mantener el precio a los alumnos que ya tienes durante unos meses." },
          { type: "p", text: "Bloquea también horas sin clases. Un profesor que acepta cualquier horario termina dando clases a las siete de la mañana y a las once de la noche, y esas son las clases que peor salen. Una agenda con bloques claros, pausas entre clases y un día libre real te permite sostener la calidad que hace que los alumnos se queden. Para las primeras clases de cada alumno nuevo, las [preguntas de conversación A1](/material-ele/preguntas/a1) y [B1](/material-ele/preguntas/b1) resuelven el calentamiento sin preparar nada." },
        ],
      },
      {
        id: "preply-italki",
        title: "Diferencias prácticas entre Preply e italki",
        blocks: [
          { type: "ul", items: [
            "**Preply** funciona con suscripciones semanales: el alumno que pasa la prueba suele comprometerse a una frecuencia fija. La retención importa todavía más.",
            "**italki** funciona con paquetes y clases sueltas: el alumno compara más y reserva con más libertad. El perfil y el precio pesan más.",
            "**En las dos**, la clase de prueba decide casi todo, y las reseñas de los primeros alumnos te dan visibilidad para los siguientes.",
          ] },
          { type: "p", text: "Las comisiones y las reglas de cada plataforma cambian con frecuencia: revisa siempre la página oficial antes de fijar tu precio. Lo que no cambia es que un alumno satisfecho que se queda seis meses vale más que diez pruebas que no siguen." },
        ],
      },
    ],
    faq: [
      { question: "¿Cómo consigo mis primeros alumnos en Preply o italki?", answer: "Con un perfil que hable a un tipo de alumno concreto, un video corto que muestre tu clase y una clase de prueba que termine con un plan de cuatro semanas." },
      { question: "¿Qué hago en la clase de prueba?", answer: "Diez minutos de diagnóstico, una mini clase con algo útil y cinco minutos para proponer un plan concreto. La prueba no es una clase normal más corta." },
      { question: "¿Cuánto tiempo debería preparar cada clase?", answer: "Con un banco de clases completas y una nota por alumno, unos cinco minutos. Crear cada material desde cero no es sostenible con la agenda llena." },
      { question: "¿Es mejor Preply o italki para profesores de español?", answer: "Depende de cómo trabajas: Preply favorece alumnos con frecuencia fija y suscripción; italki, paquetes y más libertad para el alumno. En las dos la clase de prueba decide casi todo." },
    ],
    related: ["primera-clase-de-espanol", "preguntas-de-conversacion", "a1", "b1"],
  },
];
