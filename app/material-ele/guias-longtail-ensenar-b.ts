import type { GuiaPage } from "./guias";

/**
 * Long-tail guides, batch 3 (SEO non-stop plan, 2026-12-08): «cómo enseñar…» for four grammar points that
 * had topic pages, exercises and worksheets but no teaching guide. Same shape and rules as ./guias.
 */
const G = "/material-ele/guia";
const F = "/material-ele/ficha";
const A = "/material-ele/actividad";

export const longtailGuias3: GuiaPage[] = [
  {
    slug: "como-ensenar-las-oraciones-condicionales",
    path: `${G}/como-ensenar-las-oraciones-condicionales`,
    title: "Cómo enseñar las oraciones condicionales con si (A2–B2)",
    description: "Cómo enseñar las oraciones condicionales en español: los tres tipos de si en orden, errores típicos de anglohablantes y actividades de A2 a B2 para hablar.",
    h1: "Cómo enseñar las oraciones condicionales: del si real al si imposible",
    kicker: "Guía para profesores de ELE",
    intro:
      "Las oraciones condicionales con si son de las estructuras que más se enseñan como fórmula («si + imperfecto de subjuntivo + condicional») y de las que peor salen en la conversación. El alumno recita la regla y, al hablar, dice «si tendría dinero». Esta guía ordena los tres tipos de condicional en etapas, explica qué hace fallar a los anglohablantes y propone actividades en las que el alumno imagina, negocia y se arrepiente, que es para lo que sirven estas frases.",
    keywords: ["cómo enseñar las oraciones condicionales", "oraciones condicionales ELE", "enseñar si + imperfecto de subjuntivo", "condicionales español actividades", "tipos de condicionales clase de español"],
    published: "2026-12-08",
    lessonIds: [350, 239, 28],
    sections: [
      {
        id: "por-que-cuesta",
        title: "Por qué las condicionales cuestan tanto",
        blocks: [
          { type: "p", text: "El problema no es la forma, es la elección. En inglés el alumno distingue «if I have» de «if I had» sin pensar, pero en español la segunda opción pide un tiempo que todavía no domina: el imperfecto de subjuntivo. Como el condicional (tendría) ya lo conoce, lo pone en las dos partes de la frase. Por eso el error más común, «si tendría tiempo, iría», no se corrige repitiendo la regla sino dando muchas ocasiones de usar la estructura correcta con sentido." },
          { type: "p", text: "La segunda dificultad es el significado. Muchos alumnos creen que el tipo de condicional depende del tiempo (presente, pasado) cuando en realidad depende de lo probable que le parece al hablante. «Si gano la lotería» y «si ganara la lotería» hablan del mismo futuro; cambia la confianza. Si esto queda claro desde el principio, el resto de la secuencia se entiende mucho mejor." },
        ],
      },
      {
        id: "secuencia",
        title: "Una secuencia en tres etapas",
        blocks: [
          { type: "ol", items: [
            `**Etapa 1 (A2): el si real.** Si + presente, presente o futuro o imperativo: si llueve, me quedo en casa; si tienes tiempo, llámame. No hay formas nuevas, solo una estructura. La [ficha de condicionales](${F}/condicionales) y la ficha [si pasa esto](${F}/si-pasa-esto) sirven para la primera clase.`,
            `**Etapa 2 (B1): el si hipotético.** Si + imperfecto de subjuntivo + condicional: si tuviera más tiempo, aprendería a tocar el piano. Antes conviene repasar el condicional con la [ficha de condicional simple](${F}/condicional-simple-indicativo) y presentar la forma nueva con la [ficha de imperfecto de subjuntivo](${F}/preterito-imperfecto-subjuntivo). Después, la ficha [condicionales B1](${F}/condicionales-b1) y [si fuera distinto](${F}/si-fuera-distinto).`,
            `**Etapa 3 (B2): el si imposible y las mixtas.** Si + pluscuamperfecto de subjuntivo + condicional compuesto: si hubiera salido antes, no habría perdido el tren. Y las mixtas, que mezclan un pasado con una consecuencia presente: [condicionales mixtas](${F}/condicionales-mixtas-pasado-y-consecuencia-presente). La página [si hubiera sabido](/material-ele/si-hubiera-sabido) reúne el material de esta etapa.`,
          ] },
          { type: "p", text: `Cada etapa termina con producción oral sobre la vida real del alumno: planes del fin de semana en A2, deseos y fantasías en B1, arrepentimientos y otras vidas posibles en B2. La teoría completa por nivel está en la página de [oraciones condicionales](/material-ele/gramatica/oraciones-condicionales).` },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos y cómo corregirlos",
        blocks: [
          { type: "ul", items: [
            "**Condicional detrás de si:** «si tendría dinero». Corrige con una regla corta que el alumno pueda recordar en medio de una frase: detrás de si nunca va el condicional ni el presente de subjuntivo.",
            "**Presente de subjuntivo detrás de si:** «si tenga tiempo». Aparece en alumnos que acaban de aprender el subjuntivo y lo aplican a todo; contrasta con «cuando tenga tiempo», que sí lo lleva.",
            "**Confundir probabilidad con tiempo:** el alumno usa siempre el tipo 2 para el futuro. Plantea dos situaciones del mismo futuro, una probable y otra improbable, y pide que elija.",
            "**Formas irregulares del imperfecto de subjuntivo:** «si sabiera», «si teniera». Se resuelven con la tercera persona plural del indefinido (supieron, tuvieron): de ahí sale la raíz.",
          ] },
          { type: "p", text: `Anota los errores durante la actividad y corrígelos al final, para no cortar la imaginación del alumno. El [ejercicio de condicional](/material-ele/ejercicio/condicional) y el ejercicio [si hubiera sabido](/material-ele/ejercicio/si-hubiera-sabido) tienen soluciones y sirven como tarea.` },
        ],
      },
      {
        id: "actividades",
        title: "Actividades por nivel",
        blocks: [
          { type: "ul", items: [
            `**A2:** [planes con condiciones](${A}/planes-con-condiciones): organizar el fin de semana según el tiempo, el dinero y las ganas.`,
            `**A2–B1:** [la cadena de consecuencias](${A}/la-cadena-de-consecuencias): cada frase empieza con la consecuencia de la anterior (si llueve, no salgo; si no salgo, veo una serie…).`,
            `**B1:** [si tuviera, haría](${A}/si-tuviera-haria): deseos y fantasías con preguntas que obligan a justificar.`,
            `**B1:** [¿y si…?](${A}/y-si), situaciones absurdas que piden una respuesta rápida.`,
            `**B2:** [la otra vida posible](${A}/la-otra-vida-posible) y [la vida que no fue](${A}/la-vida-que-no-fue): decisiones del pasado y lo que habría cambiado.`,
            `**B2:** [debate con condiciones](${A}/debate-con-condiciones), para negociar con «siempre que», «a menos que» y «en caso de que».`,
          ] },
          { type: "p", text: `Las [preguntas de conversación B1](/material-ele/preguntas/b1) incluyen hipótesis que sirven de calentamiento: «¿qué harías si no tuvieras que trabajar?».` },
        ],
      },
      {
        id: "online",
        title: "En clase online y con un solo alumno",
        blocks: [
          { type: "p", text: "Con un alumno por videollamada, las condicionales funcionan mejor con decisiones reales. En A2, abre el pronóstico del tiempo de su ciudad en pantalla compartida y planifiquen juntos el fin de semana: si llueve el sábado, ¿qué hacen? En B1, una lista de cinco situaciones improbables (te ofrecen trabajo en otro país, te toca un viaje para dos) y el alumno decide qué haría y por qué." },
          { type: "p", text: "Para B2, pide al alumno que cuente una decisión importante de su vida y después pregúntale qué habría pasado si hubiera elegido otra cosa. Es una conversación que suele durar más de lo previsto y en la que el condicional compuesto aparece solo, porque el alumno tiene algo que decir." },
        ],
      },
      {
        id: "relacion",
        title: "Cómo encaja con el resto de la gramática",
        blocks: [
          { type: "p", text: `Las condicionales dependen de dos tiempos que conviene tener firmes antes: el condicional simple (ver la guía de [cómo enseñar el condicional](${G}/como-ensenar-el-condicional)) y el subjuntivo (ver [cómo enseñar el subjuntivo](${G}/como-ensenar-el-subjuntivo)). Si el alumno duda con la forma, no lo mezcles todo en la misma clase: primero la forma, después la estructura.` },
          { type: "p", text: `Si buscas más material para la misma semana, las páginas de nivel [B1](/material-ele/b1) y [B2](/material-ele/b2) reúnen clases, fichas y actividades, y la página de [condicional](/material-ele/condicional) tiene el tema completo.` },
        ],
      },
      {
        id: "clase-45",
        title: "Una clase de 45 minutos sobre el si hipotético (B1)",
        blocks: [
          { type: "ol", items: [
            "**Minutos 0 a 5: pregunta de entrada.** «¿Qué harías con un mes libre y sin preocupaciones de dinero?». El profesor contesta primero, con una respuesta concreta y un poco sorprendente.",
            "**Minutos 5 a 15: presentación.** Dos frases en pantalla: «si tengo tiempo, voy al gimnasio» y «si tuviera tiempo, iría al gimnasio». El alumno explica la diferencia con sus palabras; después se presenta la forma del imperfecto de subjuntivo a partir del indefinido (tuvieron, tuviera).",
            "**Minutos 15 a 25: práctica guiada.** La ficha de condicionales B1, con corrección inmediata, y una ronda rápida en la que el profesor da la primera mitad («si viviera en la playa…») y el alumno la completa.",
            "**Minutos 25 a 40: producción.** La actividad «si tuviera, haría»: cinco situaciones, una decisión por situación y una pregunta de seguimiento del profesor para alargar cada respuesta.",
            "**Minutos 40 a 45: cierre.** Tres errores anotados, corregidos juntos, y una pregunta final: «¿qué cambiarías de tu semana si pudieras?».",
          ] },
          { type: "p", text: "La misma estructura sirve en B2 cambiando la producción por arrepentimientos: una decisión del pasado y lo que habría pasado con otra elección." },
        ],
      },
      {
        id: "evaluar",
        title: "Cómo saber si el alumno ya lo domina",
        blocks: [
          { type: "p", text: "Un alumno domina las condicionales de B1 cuando puede imaginar en voz alta durante un minuto sin poner el condicional detrás de si. En B2, cuando habla de su pasado con «si hubiera…» sin detenerse a construir la frase, y cuando elige entre «si gano» y «si ganara» según lo probable que le parece, no por costumbre." },
          { type: "p", text: "Para comprobarlo, haz una pregunta abierta al principio de la clase siguiente («¿qué harías si mañana no hubiera internet?») y escucha. Si el error de «si tendría» vuelve, repite la etapa 2 con otra actividad antes de pasar a las mixtas; las condicionales se fijan con uso repetido, no con más teoría." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseñan las oraciones condicionales?", answer: "El si real (si + presente) en A2, el hipotético (si + imperfecto de subjuntivo + condicional) en B1 y el imposible y las mixtas en B2." },
      { question: "¿Por qué mis alumnos dicen «si tendría»?", answer: "Porque ya conocen el condicional y lo copian en las dos partes de la frase. Ayuda una regla corta (detrás de si nunca va el condicional) y mucha práctica con sentido." },
      { question: "¿Cómo explico la diferencia entre «si gano» y «si ganara»?", answer: "No es una diferencia de tiempo sino de probabilidad: las dos hablan del futuro, pero la segunda dice que el hablante lo ve poco probable." },
      { question: "¿Qué actividad funciona mejor para practicar condicionales?", answer: "Decisiones reales en A2 (planes según el tiempo), fantasías con justificación en B1 y arrepentimientos o vidas alternativas en B2." },
    ],
    related: ["condicional", "si-hubiera-sabido", "subjuntivo", "b1"],
  },
  {
    slug: "como-ensenar-los-articulos",
    path: `${G}/como-ensenar-los-articulos`,
    title: "Cómo enseñar los artículos en español: el, la, un, una (A1–A2)",
    description: "Cómo enseñar los artículos determinados e indeterminados en español: orden, errores típicos de anglohablantes y actividades de A1 y A2 que se usan en clase.",
    h1: "Cómo enseñar los artículos: el, la, un, una y cuándo no poner ninguno",
    kicker: "Guía para profesores de ELE",
    intro:
      "Los artículos se enseñan en la primera semana y se siguen corrigiendo al cabo de dos años. El alumno aprende rápido que mesa es femenina y libro masculino, pero tarda mucho en saber cuándo poner el artículo, cuál de los dos y cuándo no poner ninguno. Esta guía separa esas tres decisiones, propone un orden para enseñarlas, explica los errores que más se repiten con anglohablantes y enlaza actividades listas para A1 y A2.",
    keywords: ["cómo enseñar los artículos en español", "artículos determinados e indeterminados ELE", "enseñar el la un una", "artículos español actividades A1", "errores con artículos anglohablantes"],
    published: "2026-12-08",
    lessonIds: [239, 350, 28],
    sections: [
      {
        id: "tres-decisiones",
        title: "Tres decisiones distintas, no una",
        blocks: [
          { type: "p", text: "Cada vez que el alumno pone un artículo toma tres decisiones: el género y el número del sustantivo (el libro, las mesas), si el artículo es determinado o indeterminado (el libro, un libro) y si hace falta artículo o no (tengo hermanos, me gusta el café). Los manuales suelen mezclarlas en la misma página y el alumno no sabe cuál está fallando. Si las separas, puedes corregir con precisión y el alumno entiende por qué se equivocó." },
          { type: "p", text: "La primera decisión es la más fácil de explicar y la que antes se automatiza. La segunda funciona casi como en inglés, con algunas diferencias importantes. La tercera es la que más errores provoca, porque el español pone artículo donde el inglés no lo pone (los lunes, el café en general, las manos) y lo quita donde el inglés sí lo pone (soy profesor, tengo coche)." },
        ],
      },
      {
        id: "secuencia",
        title: "Una secuencia en tres etapas",
        blocks: [
          { type: "ol", items: [
            `**Etapa 1 (A1): género, número y forma.** El, la, los, las, un, una, unos, unas, con las terminaciones más regulares y las excepciones más útiles (el día, la mano, el problema). La [ficha de género de sustantivos](${F}/genero-de-sustantivos) y la ficha [la galería de los artículos](${F}/la-galeria-de-los-articulos) bastan para empezar.`,
            `**Etapa 2 (A1–A2): determinado o indeterminado.** Un para presentar algo nuevo, el para algo que ya conocemos o que es único. El contraste más productivo es «hay un banco» frente a «el banco está en la esquina»; la página de [hay y estar](/material-ele/hay-y-estar) trabaja exactamente eso.`,
            `**Etapa 3 (A2): con artículo o sin artículo.** Gustos en general (me gusta el cine), días de la semana (el lunes), partes del cuerpo y ropa (me duele la cabeza, me pongo el abrigo), profesiones sin artículo (soy enfermera). La ficha [artículos con el cuerpo y la ropa](${F}/articulos-cuerpo-y-ropa) cubre el caso más difícil.`,
          ] },
          { type: "p", text: `Cada etapa termina con una tarea oral: describir una habitación, contar qué hay en tu barrio, hablar de gustos. La teoría completa de A1 está en la página de [artículos](/material-ele/gramatica/articulos/a1) y el tema entero en la página de [artículos](/material-ele/articulos).` },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos y cómo corregirlos",
        blocks: [
          { type: "ul", items: [
            "**Sin artículo con gustos:** «me gusta café». En inglés no se dice «I like the coffee». Corrige con una regla que se aplica siempre: con gustar, el sustantivo lleva artículo.",
            "**Posesivo con el cuerpo:** «me lavo mis manos», «me duele mi cabeza». En español se usa el artículo, porque el pronombre ya dice de quién son.",
            "**Artículo indeterminado con profesiones:** «soy un profesor». Sin adjetivo no va; con adjetivo sí («es un profesor excelente»).",
            "**Género por intuición:** «la problema», «el mano». Agrupa las excepciones en una lista corta y vuelve a ella cada semana; no hace falta enseñarlas todas el primer día.",
          ] },
          { type: "p", text: `El [ejercicio de artículos](/material-ele/ejercicio/articulos) y el [ejercicio de género y número](/material-ele/ejercicio/genero-y-numero) tienen soluciones y sirven como tarea entre clases.` },
        ],
      },
      {
        id: "actividades",
        title: "Actividades por nivel",
        blocks: [
          { type: "ul", items: [
            `**A1:** [el o la, a la carrera](${A}/el-o-la-a-la-carrera): un juego rápido de género con palabras que el alumno ya conoce.`,
            `**A1:** [mi escritorio](${A}/mi-escritorio): describir lo que hay en la mesa de trabajo, con un, una y hay.`,
            `**A1:** [¿qué hay en la foto?](${A}/que-hay-en-la-foto), para pasar de «hay una lámpara» a «la lámpara está a la derecha».`,
            `**A1–A2:** [hay un, está el](${A}/hay-un-esta-el), el contraste central de la etapa 2.`,
            `**A2:** [me duele la, me pongo el](${A}/me-duele-la-me-pongo-el): cuerpo y ropa con artículo, sin posesivo.`,
            `**A2:** [la maleta del viaje](${A}/la-maleta-del-viaje): qué llevas y qué no, con y sin artículo.`,
          ] },
          { type: "p", text: `Las [preguntas de conversación A1](/material-ele/preguntas/a1) sirven de calentamiento y obligan a usar artículos con gustos: «¿te gusta el chocolate?».` },
        ],
      },
      {
        id: "online",
        title: "En clase online y con un solo alumno",
        blocks: [
          { type: "p", text: "Con un alumno por videollamada, la cámara es el mejor material. Pídele que gire la cámara hacia su habitación y describa lo que ve: primero con hay y un, una («hay una ventana y un sofá»), después con el y la («la ventana es grande, el sofá es azul»). En cinco minutos se practica la etapa 2 con objetos reales." },
          { type: "p", text: `Para la etapa 3, un juego de un minuto: dices un sustantivo (café, lunes, médico, cabeza) y el alumno hace una frase. Si la frase pide artículo y no lo pone, se repite. Es la forma más rápida de detectar qué caso no está claro. Si el error aparece con gustos, repasa la guía de [cómo enseñar gustar](${G}/como-ensenar-gustar).` },
        ],
      },
      {
        id: "relacion",
        title: "Cómo encaja con el resto de la gramática",
        blocks: [
          { type: "p", text: `Los artículos van de la mano del [género y el número](/material-ele/genero-y-numero) y de la concordancia de los adjetivos. Conviene trabajarlos juntos en A1 y volver a ellos en A2 al llegar a los demostrativos y posesivos, que siguen la misma lógica de género.` },
          { type: "p", text: `Si buscas una clase ya montada para el resto de la semana, las páginas de nivel [A1](/material-ele/a1) y [A2](/material-ele/a2) reúnen clases, fichas y actividades del mismo tema.` },
        ],
      },
      {
        id: "clase-45",
        title: "Una clase de 45 minutos sobre los artículos (A1)",
        blocks: [
          { type: "ol", items: [
            "**Minutos 0 a 5: pregunta de entrada.** «¿Qué hay en tu mochila hoy?». El profesor contesta primero con tres objetos, dos masculinos y uno femenino.",
            "**Minutos 5 a 15: presentación.** Diez objetos en pantalla; el alumno los clasifica en dos columnas según el artículo y descubre la regla de la terminación. Después, las tres excepciones del día: el día, la mano, el mapa.",
            "**Minutos 15 a 25: práctica guiada.** La ficha de la galería de los artículos, con corrección inmediata, y una ronda rápida de singular a plural.",
            "**Minutos 25 a 40: producción.** El alumno describe su habitación con hay y un, una, y después dice dónde está cada cosa con el y la. El profesor hace preguntas para alargar: «¿y el sofá es cómodo?».",
            "**Minutos 40 a 45: cierre.** Tres errores anotados, corregidos juntos, y una pregunta final: «¿qué objeto de tu casa no tirarías nunca?».",
          ] },
          { type: "p", text: "La misma estructura sirve en A2 cambiando la producción por gustos y rutinas, que es donde aparecen los usos sin artículo y con artículo genérico." },
        ],
      },
      {
        id: "evaluar",
        title: "Cómo saber si el alumno ya lo domina",
        blocks: [
          { type: "p", text: "Un alumno domina los artículos de A1 cuando describe un espacio durante un minuto sin errores de género en palabras frecuentes y elige bien entre hay un y está el. En A2, cuando habla de gustos y del cuerpo sin omitir el artículo y sin poner posesivos de más, y cuando dice su profesión sin un." },
          { type: "p", text: "Para comprobarlo, no hace falta un examen: pide al alumno que te cuente qué le gusta hacer los domingos y escucha. Los errores de artículo con gustos y días de la semana son los últimos en desaparecer; si siguen ahí, vuelve a la etapa 3 con otra actividad antes de seguir." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseñan los artículos?", answer: "En A1 el género, el número y la diferencia entre el y un. En A2 los usos con y sin artículo: gustos, días de la semana, cuerpo, ropa y profesiones." },
      { question: "¿Por qué mis alumnos dicen «me gusta café»?", answer: "Porque en inglés el sustantivo en general no lleva artículo. En español, con gustar siempre lo lleva: me gusta el café." },
      { question: "¿Cómo explico la diferencia entre el y un?", answer: "Un presenta algo nuevo o uno cualquiera; el habla de algo ya conocido o único. El contraste «hay un banco» y «el banco está en la esquina» lo muestra bien." },
      { question: "¿Qué actividad funciona mejor para practicar artículos?", answer: "Describir un espacio real (la habitación por cámara) con hay un y está el. En A2, hablar de gustos y del cuerpo." },
    ],
    related: ["articulos", "genero-y-numero", "hay-y-estar", "a1"],
  },
  {
    slug: "como-ensenar-las-oraciones-de-relativo",
    path: `${G}/como-ensenar-las-oraciones-de-relativo`,
    title: "Cómo enseñar las oraciones de relativo en español (A2–B2)",
    description: "Cómo enseñar las oraciones de relativo: que, donde y quien en orden, preposición más artículo, subjuntivo en relativas y actividades de A2 a B2 para hablar.",
    h1: "Cómo enseñar las oraciones de relativo: de «el libro que leo» a «la persona con la que hablo»",
    kicker: "Guía para profesores de ELE",
    intro:
      "Las oraciones de relativo permiten al alumno describir sin tener la palabra exacta («es una cosa que sirve para…») y unir frases cortas en una sola. Por eso son útiles mucho antes de lo que suele pensarse. Esta guía propone una secuencia en tres etapas, desde el que de A2 hasta las relativas con preposición y con subjuntivo de B1 y B2, explica los errores que más se repiten con anglohablantes y enlaza actividades listas para cada nivel.",
    keywords: ["cómo enseñar las oraciones de relativo", "oraciones de relativo ELE", "enseñar pronombres relativos español", "relativas con subjuntivo clase", "relativos actividades B1"],
    published: "2026-12-08",
    lessonIds: [350, 239, 28],
    sections: [
      {
        id: "por-que-cuesta",
        title: "Por qué los relativos cuestan",
        blocks: [
          { type: "p", text: "En inglés el relativo se puede omitir («the book I read») y la preposición puede ir al final («the person I talk to»). En español ninguna de las dos cosas es posible: el relativo es obligatorio y la preposición va delante, normalmente con artículo («la persona con la que hablo»). El alumno anglohablante traduce y produce «el libro leo» o «la persona que hablo con»." },
          { type: "p", text: "La tercera dificultad llega en B1: el modo. «Busco un piso que tiene terraza» y «busco un piso que tenga terraza» no significan lo mismo. Si el alumno ya sabe usar los relativos con soltura en indicativo, entender este contraste es mucho más fácil; si todavía duda con la estructura, el subjuntivo lo bloquea." },
        ],
      },
      {
        id: "secuencia",
        title: "Una secuencia en tres etapas",
        blocks: [
          { type: "ol", items: [
            `**Etapa 1 (A2): que y donde.** Describir personas, cosas y lugares: el restaurante donde cenamos, la película que vi ayer. La ficha [relativas especificativas con que](${F}/relativas-especificativas-con-que) y la ficha [relativas con donde, cuando y lo que](${F}/relativas-con-donde-cuando-y-lo) son el punto de partida. La teoría de este nivel está en [oraciones de relativo A2](/material-ele/gramatica/oraciones-de-relativo/a2).`,
            `**Etapa 2 (B1): preposición + artículo + que, y quien.** La persona con la que trabajo, el tema del que te hablé, el amigo a quien llamé. Ficha: [relativos con preposición](${F}/relativos-con-preposicion) y, para ampliar, [quien, el que y el cual](${F}/relativos-quien-el-que-el-cual). La teoría por nivel está en [pronombres relativos B1](/material-ele/gramatica/pronombres-relativos/b1).`,
            `**Etapa 3 (B1–B2): indicativo o subjuntivo, cuyo y lo cual.** Busco a alguien que hable japonés; el autor cuya novela leí; llegó tarde, lo cual me molestó. Fichas: [subjuntivo en relativas](${F}/subjuntivo-en-relativas-no-especificas-y), [cuyo y relativos](${F}/cuyo-a-os-as-y-relativos) y [lo cual y lo que](${F}/referentes-abstractos-lo-cual-lo-que).`,
          ] },
          { type: "p", text: `Cada etapa termina con una tarea de conversación en la que el alumno necesita describir o definir. El tema entero, con clases y actividades, está en la página de [oraciones de relativo](/material-ele/oraciones-de-relativo).` },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos y cómo corregirlos",
        blocks: [
          { type: "ul", items: [
            "**Omitir el relativo:** «el libro leí es bueno». Corrige con una regla visual: entre las dos frases siempre hay un puente, y el puente más común es que.",
            "**Preposición al final:** «la persona que trabajo con». Practica con tarjetas: la preposición viaja delante del relativo y se lleva un artículo con ella.",
            "**Quien con cosas:** «el libro quien compré». Quien solo se usa con personas, y casi siempre detrás de preposición o entre comas.",
            "**Indicativo donde va subjuntivo:** «busco un profesor que es paciente» cuando todavía no lo conoces. Contrasta con «tengo un profesor que es paciente»: si existe y lo conoces, indicativo.",
          ] },
          { type: "p", text: `El [ejercicio de oraciones de relativo](/material-ele/ejercicio/oraciones-de-relativo) tiene soluciones y sirve como tarea. Anota los errores durante la actividad y corrígelos al final para no cortar la descripción.` },
        ],
      },
      {
        id: "actividades",
        title: "Actividades por nivel",
        blocks: [
          { type: "ul", items: [
            `**A2:** [es una cosa que…](${A}/es-una-cosa-que): definir objetos sin decir su nombre, el uso más útil de los relativos para cualquier alumno.`,
            `**A2:** [describe y adivina](${A}/describe-y-adivina) y [¿quién es quién?](${A}/quien-es-quien), con personas y lugares.`,
            `**A2–B1:** [los lugares de mi vida](${A}/los-lugares-de-mi-vida): el pueblo donde nací, la casa en la que crecí.`,
            `**B1:** [la persona con la que…](${A}/la-persona-con-la-que) y [en quién confío y con quién trabajo](${A}/en-quien-confio-y-con-quien-trabajo), para la etapa 2.`,
            `**B1–B2:** [busco a alguien que…](${A}/busco-a-alguien-que): anuncios y búsquedas con subjuntivo.`,
          ] },
          { type: "p", text: `Las [preguntas de conversación B1](/material-ele/preguntas/b1) tienen preguntas que piden relativos de forma natural: «¿cómo es la persona con la que más hablas?».` },
        ],
      },
      {
        id: "online",
        title: "En clase online y con un solo alumno",
        blocks: [
          { type: "p", text: "Con un alumno por videollamada, el juego de definir funciona muy bien: el profesor piensa en un objeto, una persona o un lugar y el alumno hace preguntas con relativos («¿es algo que se usa en la cocina?»). Luego se cambian los papeles. En diez minutos aparecen que, donde y quien sin necesidad de explicarlos otra vez." },
          { type: "p", text: "Para la etapa 3, pide al alumno que escriba en el chat un anuncio breve: busca un compañero de piso, un profesor de guitarra o una casa para las vacaciones. Después lo lee en voz alta y lo comentan. Es un formato corto, real y en el que el subjuntivo tiene sentido." },
        ],
      },
      {
        id: "relacion",
        title: "Cómo encaja con el resto de la gramática",
        blocks: [
          { type: "p", text: `Las relativas con subjuntivo son una de las primeras puertas al modo en B1, junto con los deseos y las recomendaciones. Si vas a enseñar las dos cosas, la guía de [cómo enseñar el subjuntivo](${G}/como-ensenar-el-subjuntivo) propone un orden que encaja con esta secuencia.` },
          { type: "p", text: `Si buscas más material para la misma semana, las páginas de nivel [A2](/material-ele/a2) y [B1](/material-ele/b1) reúnen clases, fichas y actividades del mismo tema.` },
        ],
      },
      {
        id: "clase-45",
        title: "Una clase de 45 minutos sobre relativos con preposición (B1)",
        blocks: [
          { type: "ol", items: [
            "**Minutos 0 a 5: pregunta de entrada.** «¿Quién es la persona con la que más hablas por teléfono?». El profesor contesta primero y repite la estructura sin explicarla.",
            "**Minutos 5 a 15: presentación.** Cuatro frases en pantalla en inglés y en español, con la preposición en lugares distintos. El alumno descubre la regla: la preposición va delante y se lleva el artículo.",
            "**Minutos 15 a 25: práctica guiada.** La ficha de relativos con preposición, con corrección inmediata, y una ronda rápida para unir dos frases en una.",
            "**Minutos 25 a 40: producción.** La actividad «la persona con la que…»: el alumno habla de personas, lugares y objetos importantes de su vida, y el profesor hace preguntas para alargar.",
            "**Minutos 40 a 45: cierre.** Tres errores anotados, corregidos juntos, y una pregunta final: «¿cuál es el lugar en el que mejor piensas?».",
          ] },
          { type: "p", text: "La misma estructura sirve en A2 con que y donde, y en B2 con cuyo y lo cual en una tarea de escritura breve." },
        ],
      },
      {
        id: "evaluar",
        title: "Cómo saber si el alumno ya lo domina",
        blocks: [
          { type: "p", text: "Un alumno domina los relativos de A2 cuando puede definir una palabra que no sabe («es una persona que arregla coches») sin omitir el que. En B1, cuando pone la preposición delante sin pensarlo y cuando elige el modo en una búsqueda («busco a alguien que sepa»). En B2, cuando usa lo cual o cuyo al escribir sin forzar la frase." },
          { type: "p", text: "Para comprobarlo, haz el juego de definir al principio de la clase siguiente y escucha. Si la preposición sigue apareciendo al final, vuelve a la etapa 2 con otra actividad antes de pasar al subjuntivo; los relativos se fijan con uso, no con más teoría." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseñan las oraciones de relativo?", answer: "Que y donde en A2; preposición con artículo y quien en B1; subjuntivo en relativas, cuyo y lo cual entre B1 y B2." },
      { question: "¿Por qué mis alumnos omiten el que?", answer: "Porque en inglés el relativo se puede omitir. En español es obligatorio; ayuda presentarlo como un puente que siempre une las dos frases." },
      { question: "¿Cómo explico «busco un piso que tiene» y «que tenga»?", answer: "Con indicativo el piso existe y lo conoces; con subjuntivo describes el piso que quieres, sin saber si existe." },
      { question: "¿Qué actividad funciona mejor para practicar relativos?", answer: "Definir objetos y personas sin decir su nombre. En B1, hablar de personas y lugares importantes con preposición." },
    ],
    related: ["oraciones-de-relativo", "subjuntivo", "indicativo-o-subjuntivo", "b1"],
  },
  {
    slug: "como-ensenar-el-se-impersonal-y-la-pasiva",
    path: `${G}/como-ensenar-el-se-impersonal-y-la-pasiva`,
    title: "Cómo enseñar el se impersonal y la pasiva refleja (A2–B2)",
    description: "Cómo enseñar el se impersonal y la pasiva refleja: secuencia de instrucciones a textos formales, errores típicos y actividades de A2 a B2 para la clase de ELE.",
    h1: "Cómo enseñar el se impersonal y la pasiva: de la receta al informe",
    kicker: "Guía para profesores de ELE",
    intro:
      "El se impersonal aparece en cuanto el alumno lee un cartel («se alquila», «se habla inglés») o una receta («se corta la cebolla»), pero muchas veces se enseña tarde y con terminología que asusta. Esta guía propone empezar por lo que el alumno ya ve en la calle, ordena los usos en tres etapas hasta la pasiva con ser de los textos formales, explica los errores más frecuentes y enlaza actividades listas para cada nivel.",
    keywords: ["cómo enseñar el se impersonal", "se impersonal y pasiva refleja ELE", "enseñar la voz pasiva en español", "se impersonal actividades", "pasiva refleja clase de español"],
    published: "2026-12-08",
    lessonIds: [350, 239, 28],
    sections: [
      {
        id: "por-que-cuesta",
        title: "Por qué el se impersonal confunde",
        blocks: [
          { type: "p", text: "El alumno ya conoce se de los verbos reflexivos (se levanta) y del pronombre de objeto indirecto (se lo doy). Cuando aparece un tercer se que no se refiere a nadie, intenta buscarle un sujeto y no lo encuentra. Además, en inglés la idea se expresa con «you», «they» o con la pasiva («English is spoken»), así que el alumno traduce y produce «tú no puedes fumar aquí» donde un hablante diría «no se puede fumar»." },
          { type: "p", text: "La segunda dificultad es la concordancia: «se vende piso» pero «se venden pisos». Es una regla sencilla, pero choca con la idea de impersonal: si no hay sujeto, ¿por qué cambia el verbo? Conviene presentarla con ejemplos visuales antes de dar la explicación gramatical, y no hace falta usar la palabra «pasiva refleja» con alumnos de A2." },
        ],
      },
      {
        id: "secuencia",
        title: "Una secuencia en tres etapas",
        blocks: [
          { type: "ol", items: [
            `**Etapa 1 (A2): carteles, normas e instrucciones.** Se alquila, se prohíbe, no se puede, se corta, se mezcla. La ficha [se impersonal en instrucciones](${F}/se-impersonal-introductorio-instrucciones) y la ficha [se pasivo y se impersonal](${F}/se-pasivo-y-se-impersonal-introductorio) bastan para empezar.`,
            `**Etapa 2 (B1): costumbres y generalizaciones.** En mi país se cena tarde, aquí se trabaja mucho, se dice que… Con la concordancia ya explicada: [se pasivo, se impersonal y activa](${F}/se-pasivo-se-impersonal-y-activo). La página de [se impersonal y pasiva](/material-ele/se-impersonal-y-pasiva) reúne el tema.`,
            `**Etapa 3 (B2): la pasiva con ser y los textos formales.** Fue construido en 1920, se informó a los vecinos, el acuerdo fue firmado ayer. Fichas: [pasiva e impersonal para informar](${F}/pasiva-impersonal-informar) y [pasiva y estructuras impersonales con foco](${F}/pasiva-y-estructuras-impersonales-con-foco). La teoría de este nivel está en [voz pasiva e impersonal B2](/material-ele/gramatica/voz-pasiva-e-impersonal/b2).`,
          ] },
          { type: "p", text: `Cada etapa termina con una tarea de producción: escribir las normas de un lugar, explicar costumbres de tu país o redactar una noticia breve.` },
        ],
      },
      {
        id: "errores",
        title: "Errores típicos y cómo corregirlos",
        blocks: [
          { type: "ul", items: [
            "**Tú o ellos genérico en lugar de se:** «aquí tú no puedes aparcar». No es un error grave al hablar, pero en carteles y normas suena raro. Muestra fotos de carteles reales y pide que los reescriba.",
            "**Falta de concordancia:** «se vende casas». Corrige con dos fotos: un cartel con un objeto y otro con varios.",
            "**Se impersonal con un verbo reflexivo:** «se se levanta temprano». No se puede; hay que cambiar a «uno se levanta» o «la gente se levanta».",
            "**Pasiva con ser en la conversación:** «la cena fue preparada por mi madre». Es correcta pero muy formal; en la conversación se prefiere la activa o el se.",
          ] },
          { type: "p", text: `El [ejercicio de se impersonal y pasiva](/material-ele/ejercicio/se-impersonal-y-pasiva) tiene soluciones y sirve como tarea. Para B2, la ficha [se accidental](${F}/se-accidental-y-responsabilidad-atenuada) («se me cayó el vaso») suele generar una conversación divertida sobre culpas y excusas.` },
        ],
      },
      {
        id: "actividades",
        title: "Actividades por nivel",
        blocks: [
          { type: "ul", items: [
            `**A2:** [carteles de la ciudad](${A}/carteles-de-la-ciudad): leer y crear carteles con se alquila, se vende, se busca.`,
            `**A2:** [así se hace una tortilla](${A}/asi-se-hace-una-tortilla) y [la receta en directo](${A}/la-receta-en-directo): instrucciones de cocina con se.`,
            `**A2–B1:** [las normas del lugar](${A}/las-normas-del-lugar) y [las reglas de la casa](${A}/las-reglas-de-la-casa): qué se puede y qué no se puede hacer.`,
            `**B1:** [en mi país se…](${A}/en-mi-pais-se): costumbres comparadas, una de las mejores actividades interculturales.`,
            `**B2:** [no fue culpa de nadie](${A}/no-fue-culpa-de-nadie), con el se accidental, y [el informe formal](${A}/el-informe-formal), con la pasiva con ser.`,
          ] },
          { type: "p", text: `Las [preguntas de conversación B1](/material-ele/preguntas/b1) sirven de calentamiento: «¿qué se hace en tu país el fin de año?».` },
        ],
      },
      {
        id: "online",
        title: "En clase online y con un solo alumno",
        blocks: [
          { type: "p", text: "Con un alumno por videollamada, la etapa 1 funciona muy bien con una receta que el alumno conozca: la explica paso a paso mientras el profesor escribe en el chat los verbos con se. Después el alumno los lee y corrige las concordancias. Si el alumno cocina, puede hacerlo con la cámara en la cocina." },
          { type: "p", text: "Para la etapa 2, la comparación de costumbres es casi infinita en clases individuales: a qué hora se cena, cómo se saluda, qué se regala en un cumpleaños. El profesor cuenta las de su país y el alumno las del suyo. Es una conversación que no se agota y en la que el se aparece en cada frase." },
        ],
      },
      {
        id: "relacion",
        title: "Cómo encaja con el resto de la gramática",
        blocks: [
          { type: "p", text: `El se impersonal comparte forma con el reflexivo, así que conviene enseñarlo cuando los [verbos reflexivos](/material-ele/verbos-reflexivos) ya están firmes. La guía de [cómo enseñar los verbos reflexivos](${G}/como-ensenar-los-verbos-reflexivos) termina justo donde empieza esta. En B2, la ficha [se medio, se reflexivo y se dativo](${F}/se-medio-se-reflexivo-se-dativo) ayuda a ordenar todos los usos.` },
          { type: "p", text: `Si buscas más material para la misma semana, las páginas de nivel [B1](/material-ele/b1) y [B2](/material-ele/b2) reúnen clases, fichas y actividades.` },
        ],
      },
      {
        id: "clase-45",
        title: "Una clase de 45 minutos sobre el se impersonal (A2)",
        blocks: [
          { type: "ol", items: [
            "**Minutos 0 a 5: pregunta de entrada.** Una foto de un cartel real con «se alquila». «¿Qué significa? ¿Dónde lo has visto?».",
            "**Minutos 5 a 15: presentación.** Seis carteles en pantalla (se vende, se busca camarero, no se puede fumar, se habla inglés). El alumno los agrupa y descubre la concordancia con singular y plural.",
            "**Minutos 15 a 25: práctica guiada.** La ficha de se impersonal en instrucciones, con corrección inmediata.",
            "**Minutos 25 a 40: producción.** El alumno explica una receta de su país con se, paso a paso. El profesor hace preguntas para alargar: «¿y cuánto tiempo se deja en el horno?».",
            "**Minutos 40 a 45: cierre.** Tres errores anotados, corregidos juntos, y una pregunta final: «¿qué norma de tu ciudad cambiarías?».",
          ] },
          { type: "p", text: "La misma estructura sirve en B1 cambiando la receta por las costumbres de su país, y en B2 por una noticia breve con pasiva." },
        ],
      },
      {
        id: "evaluar",
        title: "Cómo saber si el alumno ya lo domina",
        blocks: [
          { type: "p", text: "Un alumno domina el se impersonal de A2 cuando puede explicar una receta o unas normas sin usar tú genérico y sin errores de concordancia en palabras frecuentes. En B1, cuando compara costumbres con se de forma natural. En B2, cuando escribe una noticia breve eligiendo entre se y la pasiva con ser según el registro." },
          { type: "p", text: "Para comprobarlo, pide al principio de la clase siguiente que explique cómo se prepara su desayuno favorito y escucha. Si la concordancia sigue fallando, vuelve a los carteles con otra actividad antes de pasar a la pasiva con ser; el se impersonal se fija con uso, no con más teoría." },
        ],
      },
    ],
    faq: [
      { question: "¿En qué nivel se enseña el se impersonal?", answer: "En A2 con carteles, normas e instrucciones. En B1 con costumbres y generalizaciones, y en B2 junto con la pasiva con ser de los textos formales." },
      { question: "¿Cuál es la diferencia entre se impersonal y pasiva refleja?", answer: "En la pasiva refleja el verbo concuerda con un sustantivo (se venden pisos); en la impersonal no hay sustantivo con el que concordar (se vive bien aquí)." },
      { question: "¿Por qué mis alumnos dicen «se vende casas»?", answer: "Porque piensan que si no hay sujeto el verbo no cambia. Dos carteles, uno en singular y otro en plural, lo aclaran mejor que la explicación." },
      { question: "¿Qué actividad funciona mejor para practicar el se impersonal?", answer: "Explicar una receta en A2 y comparar costumbres del propio país en B1. En B2, redactar una noticia breve." },
    ],
    related: ["se-impersonal-y-pasiva", "verbos-reflexivos", "b1", "b2"],
  },
];
