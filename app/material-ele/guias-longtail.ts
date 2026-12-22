import type { GuiaPage } from "./guias";
import { preguntasPages } from "./actividades";
import { catalogSummary } from "../growth/lessons";

/**
 * Long-tail guides of the SEO non-stop plan (2026-12-08, batch 1). Each one answers a real pain that
 * teachers write in forums («Struggling with trial lessons», «Students will not speak», «does lesson prep
 * have to take so long»: reports/voces-reales-2026-12-08.md). Same shape and rules as ./guias.
 */
const G = "/material-ele/guia";
const total = catalogSummary.total;
const questions = preguntasPages.reduce((n, page) => n + page.set.items.length, 0);

export const longtailGuias: GuiaPage[] = [
  {
    slug: "clase-de-prueba-de-espanol-online",
    path: `${G}/clase-de-prueba-de-espanol-online`,
    title: "Clase de prueba de español online: qué hacer en 30 minutos",
    description: "Cómo dar una clase de prueba de español online que convierta: guion minuto a minuto, qué preguntar, qué enseñar y cómo cerrar sin vender. De A1 a C1.",
    h1: "Clase de prueba de español online: el guion de 30 minutos",
    kicker: "Guía para profesores de ELE",
    intro:
      "La clase de prueba es la única clase que el alumno todavía no pagó, y la que más decide. Muchos profes la dan como una clase normal acortada y se quedan sin alumno; otros la convierten en una entrevista y el alumno se va sin haber aprendido nada. Esta guía propone un guion de 30 minutos que hace las dos cosas: descubre qué necesita la persona y le deja una mejora concreta que puede sentir antes de despedirse.",
    keywords: ["clase de prueba de español online", "trial lesson español", "primera clase de prueba ELE", "cómo dar una clase de prueba", "clase de prueba Preply español"],
    published: "2026-12-08",
    lessonIds: [239, 350, 28],
    sections: [
      {
        id: "por-que-falla",
        title: "Por qué fallan tantas clases de prueba",
        blocks: [
          { type: "p", text: "Una clase de prueba falla por tres motivos casi siempre. El primero es **hablar demasiado**: el profesor explica su método, su experiencia y sus precios, y el alumno escucha veinte minutos. El segundo es **no diagnosticar**: se improvisa una actividad cualquiera sin saber para qué quiere español la persona. El tercero es **no cerrar**: la clase termina con un «bueno, cualquier cosa me escribes» y el alumno no sabe qué pasaría en la clase siguiente." },
          { type: "p", text: "La solución no es vender mejor. Es darle al alumno, en media hora, tres cosas: la sensación de haber hablado mucho, una corrección que le sirva de verdad y un plan claro para las próximas semanas. Si salen esas tres cosas, la reserva llega sola." },
        ],
      },
      {
        id: "guion",
        title: "El guion minuto a minuto",
        blocks: [
          { type: "ol", items: [
            "**Minutos 0 a 3: bienvenida y objetivo.** Una frase sobre ti y una pregunta: «¿Para qué quieres el español?». Nada de presentaciones largas. Si el alumno es principiante absoluto, haz la pregunta en su idioma y pasa al español en cuanto puedas.",
            "**Minutos 3 a 10: conversación diagnóstica.** Tres o cuatro preguntas abiertas de su nivel, de lo personal a lo concreto. Usa las [preguntas de conversación por nivel](/material-ele/preguntas-de-conversacion) y repregunta siempre con «¿por qué?» o «¿y después?». Mientras habla, anota en silencio tres errores que se repitan.",
            "**Minutos 10 a 20: una mini clase sobre uno de esos errores.** Elige el error más útil, no el más grave. Si confunde pasados, abre la clase gratis de [indefinido e imperfecto](/material-ele/indefinido-e-imperfecto); si es principiante, la [clase inicial](/gramatica/clase-inicial). Explica en dos minutos y practica ocho.",
            "**Minutos 20 a 26: vuelta a la conversación.** Repite una de las preguntas del principio. El alumno nota la diferencia: ahora usa bien la forma que acaba de practicar. Ese momento es la clase de prueba.",
            "**Minutos 26 a 30: el plan.** Resume en voz alta: «Hablas con soltura, te falta X y Y. En cuatro semanas trabajaríamos esto, esto y esto». Pregunta qué días le vienen bien. No hace falta hablar de precio si la plataforma ya lo muestra.",
          ] },
          { type: "p", text: "El guion funciona igual en Preply, italki o una videollamada propia. Lo que cambia es el tiempo: si la prueba dura 25 minutos, recorta la mini clase, nunca el cierre." },
        ],
      },
      {
        id: "por-nivel",
        title: "Qué cambia según el nivel del alumno",
        blocks: [
          { type: "ul", items: [
            "**Principiante (A1):** la conversación diagnóstica es corta y la mini clase es la protagonista. Que salga diciendo su nombre, de dónde es y qué hace en español, con la [presentación en tres frases](/material-ele/actividad/presentacion-en-tres-frases).",
            "**A2:** suele traer pasados mezclados. Una mini clase de contraste de pasados o de [pretérito perfecto](/material-ele/preterito-perfecto) da un resultado visible en diez minutos.",
            "**B1:** quiere fluidez y opinar. Trabaja conectores o el [subjuntivo](/material-ele/subjuntivo) en una situación real de su trabajo o su viaje.",
            "**B2 y C1:** busca matiz. Funciona una corrección fina de registro o un mini debate con [expresar opinión](/material-ele/funciones/expresar-opinion), con notas de vocabulario preciso.",
          ] },
          { type: "p", text: "Si no sabes el nivel antes de empezar, la conversación de los primeros minutos te lo dice. Las páginas de nivel [A1](/material-ele/a1), [A2](/material-ele/a2) y [B1](/material-ele/b1) resumen qué esperar en cada uno. Si prefieres llegar con el nivel ya medido, envía antes la [prueba de nivel de español](/material-ele/prueba-de-nivel-de-espanol): 50 preguntas de A1 a C1 con soluciones, en PDF o en pantalla." },
        ],
      },
      {
        id: "que-preparar",
        title: "Qué tener preparado antes de la prueba",
        blocks: [
          { type: "p", text: "La preparación de una clase de prueba es corta si la dejas lista una vez y la reutilizas. Necesitas cuatro cosas abiertas en pestañas antes de conectarte:" },
          { type: "ul", items: [
            "Una lista de preguntas por nivel, para no improvisar la conversación.",
            "Dos o tres mini clases listas para compartir en pantalla: una de principiantes, una de pasados y una de subjuntivo.",
            "Un documento compartido para anotar los errores y la frase corregida, que el alumno se lleva.",
            "Una actividad de reserva por si la persona habla poco, como [pregunta y repregunta](/material-ele/actividad/pregunta-y-repregunta).",
          ] },
          { type: "p", text: "La guía [cómo dar clases de español online](/material-ele/guia/como-dar-clases-de-espanol-online) explica cómo ordenar la pantalla, y la checklist de [preparar una clase en 10 minutos](/descargas/checklist-clase-ele-en-10-minutos) sirve también para la prueba." },
        ],
      },
      {
        id: "cerrar",
        title: "Cómo cerrar sin sonar a vendedor",
        blocks: [
          { type: "p", text: "El cierre no es una oferta: es un diagnóstico dicho en voz alta. Di lo que viste, lo que propones y cuánto tiempo crees que lleva. «En seis clases puedes contar tu fin de semana sin mezclar pasados» es más convincente que cualquier descuento. Si el alumno duda, ofrece una alternativa concreta, como empezar con una clase por semana." },
          { type: "p", text: "Después de la prueba, manda un mensaje breve con los tres errores, la forma correcta y el plan de cuatro semanas. Es el resumen que el alumno vuelve a mirar cuando decide. Si quieres que practique antes de la primera clase pagada, las [fichas](/material-ele/fichas) con soluciones le sirven de tarea." },
        ],
      },
      {
        id: "ejemplo",
        title: "Un ejemplo completo con una alumna de A2",
        blocks: [
          { type: "p", text: "Laura trabaja en turismo y quiere hablar mejor con clientes de España. En los primeros minutos le preguntas por su último viaje y por su trabajo. Habla con ganas, pero dice «ayer fui a la playa y hacía un día bonito y comí paella y era muy rica», mezclando bien y mal los pasados, y usa «tú» con todos los clientes." },
          { type: "p", text: "Eliges el contraste de pasados porque es lo que más aparece y lo que más se nota. Explicas en dos minutos la idea de evento y contexto, haces seis frases con ella sobre su viaje y le pides que vuelva a contarlo. Esta vez separa lo que pasó de cómo era el día. Lo nota ella misma y lo dice: «ah, ahora suena mejor»." },
          { type: "p", text: "En el cierre le dices: «Te comunicas muy bien. En cuatro semanas trabajaríamos los pasados para contar, el usted para hablar con clientes y vocabulario de reservas y quejas». Ese plan es concreto, se puede medir y nace de lo que viste. No hace falta nada más para que reserve la siguiente clase." },
        ],
      },
      {
        id: "errores",
        title: "Errores frecuentes en la clase de prueba",
        blocks: [
          { type: "ul", items: [
            "**Corregir todo.** En la prueba se corrigen dos o tres cosas. Si corriges cada frase, el alumno se va sintiendo que habla mal.",
            "**Usar material de grupo.** Una ficha pensada para veinte personas no funciona con una sola. Elige actividades para clase individual, como las del [banco de actividades](/material-ele/actividades).",
            "**No mirar el reloj.** Si a los 25 minutos no has llegado al cierre, salta directamente al plan.",
            "**Prometer demasiado.** Mejor un objetivo pequeño y alcanzable que «hablarás fluido en un mes».",
          ] },
          { type: "p", text: `Si quieres tener las mini clases listas sin prepararlas, SpanishCue tiene ${total} clases para compartir en pantalla; la de indefinido e imperfecto y la clase inicial se abren gratis.` },
        ],
      },
    ],
    faq: [
      { question: "¿Cuánto debe durar una clase de prueba de español?", answer: "Entre 25 y 30 minutos. Lo suficiente para diagnosticar, enseñar una cosa y cerrar con un plan; más larga, se convierte en una clase gratis." },
      { question: "¿Qué enseño en una clase de prueba con un principiante absoluto?", answer: "Una presentación personal en tres frases. El alumno sale diciendo su nombre, de dónde es y a qué se dedica, que es una mejora que se siente." },
      { question: "¿Tengo que hablar de precios en la prueba?", answer: "Solo si el alumno pregunta o la plataforma no los muestra. El cierre funciona mejor como plan de trabajo que como oferta." },
      { question: "¿Qué hago si el alumno casi no habla?", answer: "Baja el nivel de las preguntas, comparte tu propia respuesta como modelo y usa una actividad guiada como pregunta y repregunta." },
    ],
    related: ["primera-clase-de-espanol", "preguntas-de-conversacion", "a1", "indefinido-e-imperfecto"],
  },
  {
    slug: "alumno-de-espanol-que-no-habla",
    path: `${G}/alumno-de-espanol-que-no-habla`,
    title: "Mi alumno de español no habla: qué hacer, por nivel",
    description: "Qué hacer cuando un alumno de español no habla en clase: causas reales, siete técnicas que funcionan con adultos y actividades por nivel, de A1 a C1.",
    h1: "Mi alumno de español no habla en clase: causas y soluciones",
    kicker: "Guía para profesores de ELE",
    intro:
      "«Mis alumnos no hablan» es una de las quejas más repetidas entre profes de español, en clases particulares y en grupos. Casi nunca es un problema de carácter: el alumno no habla porque la pregunta no le da nada que decir, porque le falta la lengua para decirlo o porque teme equivocarse delante de alguien. Esta guía separa esas tres causas y propone, para cada una, técnicas y actividades concretas que funcionan con adultos.",
    keywords: ["alumno de español no habla", "mis alumnos no hablan en clase", "cómo hacer hablar a los alumnos de español", "alumno tímido clase de español", "students will not speak spanish class"],
    published: "2026-12-08",
    lessonIds: [239, 350, 28],
    sections: [
      {
        id: "tres-causas",
        title: "Las tres causas por las que un alumno no habla",
        blocks: [
          { type: "ol", items: [
            "**No tiene nada que decir.** Preguntas como «¿qué opinas de la tecnología?» no le dan a nadie un motivo para hablar. El silencio no es timidez: es falta de tema.",
            "**No tiene la lengua para decirlo.** Quiere contar algo y le faltan el verbo, la estructura o el vocabulario. Se queda callado o contesta con una palabra.",
            "**Tiene miedo a equivocarse.** Sobre todo en adultos con estudios o en grupos: prefiere no hablar a hablar mal.",
          ] },
          { type: "p", text: "Antes de cambiar de actividad, observa cuál de las tres es. Si el alumno habla mucho en su idioma sobre el mismo tema, es la segunda. Si contesta bien cuando le das un modelo, es la primera. Si habla contigo a solas pero no en grupo, es la tercera." },
        ],
      },
      {
        id: "sin-tema",
        title: "Cuando no tiene nada que decir: cambia la pregunta",
        blocks: [
          { type: "p", text: "La pregunta que funciona es personal, concreta y tiene una decisión dentro. «¿Qué aplicación borrarías hoy de tu teléfono?» produce más que «¿te gusta la tecnología?». Algunas técnicas:" },
          { type: "ul", items: [
            "**Preguntas sobre su vida, no sobre el mundo.** Las [preguntas de conversación por nivel](/material-ele/preguntas-de-conversacion) están escritas así, de fácil a difícil.",
            "**Un dilema.** Dos opciones malas y una elección obligada. Los [juegos de conversación](/material-ele/formatos/juegos-de-conversacion) están construidos sobre esa idea.",
            "**Una misión.** Un [roleplay](/material-ele/formatos/roleplays) con algo que conseguir: devolver un producto, negociar un precio, convencer a un vecino.",
            "**Un mundo para resolver.** En los [mundos 3D](/material-ele/formatos/mundos-3d) el alumno habla porque quiere avanzar en la escena; la [demo de Noche abierta](/demo/noche-abierta) es gratis.",
          ] },
        ],
      },
      {
        id: "sin-lengua",
        title: "Cuando le falta la lengua: andamios antes de la pregunta",
        blocks: [
          { type: "p", text: "Si el alumno quiere hablar y no puede, la solución es darle la estructura antes de pedirle que la use. Tres andamios sencillos:" },
          { type: "ul", items: [
            "**Tu respuesta como modelo.** Contesta tú primero, con la estructura que esperas: «Yo borraría Instagram porque pierdo una hora al día». El alumno copia el molde y cambia el contenido.",
            "**Frases de arranque en pantalla.** «Yo creo que…», «Lo que más me molesta es…», «Si pudiera, …». Para B1 sirven las de [expresar opinión](/material-ele/funciones/expresar-opinion).",
            "**Practicar la forma justo antes.** Diez minutos de gramática controlada y después la pregunta abierta. Si van a contar algo pasado, antes un repaso de [indefinido e imperfecto](/material-ele/indefinido-e-imperfecto) o de [pretérito perfecto](/material-ele/preterito-perfecto).",
          ] },
          { type: "p", text: "En A1 el andamio es casi todo: listas, imágenes y frases de una línea. La [presentación en tres frases](/material-ele/actividad/presentacion-en-tres-frases) y [la pregunta prohibida](/material-ele/actividad/la-pregunta-prohibida) funcionan con muy poca lengua." },
        ],
      },
      {
        id: "miedo",
        title: "Cuando tiene miedo a equivocarse: baja el riesgo",
        blocks: [
          { type: "ul", items: [
            "**No corrijas en el momento.** Anota los errores y corrígelos al final, todos juntos y sin nombres si es un grupo.",
            "**Tiempo para pensar.** Da treinta segundos antes de contestar, o deja que escriba dos palabras clave.",
            "**Parejas antes que plenario.** En grupo, primero hablan en parejas y luego dos o tres cuentan lo que dijo el compañero, no lo suyo.",
            "**Celebra el contenido.** Reacciona a lo que dice, no a cómo lo dice. «¿En serio? ¿Y qué pasó?» vale más que «muy bien».",
          ] },
          { type: "p", text: "El miedo baja cuando la clase tiene una rutina. Empezar siempre con la misma dinámica corta, como [pregunta y repregunta](/material-ele/actividad/pregunta-y-repregunta), hace que hablar sea lo normal." },
        ],
      },
      {
        id: "por-nivel",
        title: "Actividades para hacer hablar por nivel",
        blocks: [
          { type: "ul", items: [
            "**A1:** [preguntas A1](/material-ele/preguntas/a1), [las 20 preguntas](/material-ele/actividad/las-20-preguntas) y la clase gratis de [principiantes](/gramatica/clase-inicial).",
            "**A2:** [el plan del fin de semana](/material-ele/actividad/el-plan-del-fin-de-semana) y [¿mejor o peor que hace diez años?](/material-ele/actividad/mejor-o-peor-que-hace-diez-anos).",
            "**B1:** [planes con condiciones](/material-ele/actividad/planes-con-condiciones) y las [preguntas B1](/material-ele/preguntas/b1).",
            "**B2 y C1:** debates con [argumentar y debatir](/material-ele/funciones/argumentar-y-debatir) y las [preguntas B2](/material-ele/preguntas/b2).",
          ] },
          { type: "p", text: `En total hay ${questions} preguntas de conversación ordenadas por nivel en el sitio, y un PDF gratis con [200 preguntas](/descargas/banco-de-200-preguntas-de-conversacion) para imprimir.` },
        ],
      },
      {
        id: "ejemplo",
        title: "Un ejemplo: de una palabra a tres minutos",
        blocks: [
          { type: "p", text: "Marcos es ingeniero, tiene nivel B1 y contesta todo con «sí», «no» o «más o menos». La profesora le pregunta qué opina del teletrabajo y la respuesta es «bien, me gusta». El problema no es la timidez: la pregunta es abstracta y no le pide decidir nada." },
          { type: "p", text: "La profesora cambia la pregunta: «Tu empresa te da a elegir: trabajar desde casa cobrando un diez por ciento menos o ir a la oficina cobrando lo mismo. ¿Qué eliges?». Antes de que conteste, ella da su propia respuesta con dos frases de arranque en pantalla: «Yo elegiría… porque…» y «Lo que más me importa es…». Marcos tarda unos segundos, elige, justifica y, cuando ella repregunta «¿y si tuvieras hijos pequeños?», habla casi tres minutos." },
          { type: "p", text: "Al final, la profesora repasa tres errores sin interrumpirlo durante la conversación: dos de condicional y uno de preposición. Marcos los corrige en voz alta y vuelve a contar su elección. La lengua es la misma que tenía al empezar; lo que cambió fue el motivo para usarla." },
        ],
      },
      {
        id: "lo-que-no-funciona",
        title: "Lo que no funciona (aunque parezca lógico)",
        blocks: [
          { type: "ul", items: [
            "**Insistir con la misma pregunta.** Si no hubo respuesta, repetirla más despacio no ayuda. Cámbiala por una más concreta o con opciones.",
            "**Pedir que hable «de cualquier cosa».** Sin tema, el alumno tiene que inventar contenido y lengua a la vez. Da siempre un punto de partida.",
            "**Corregir cada frase.** Cada interrupción le enseña que hablar es arriesgado. Las correcciones van al final.",
            "**Rellenar el silencio tú.** Espera unos segundos más de lo cómodo antes de ayudar; muchas respuestas llegan justo ahí.",
            "**Pasar a otro alumno enseguida.** En grupo, si alguien se bloquea, ofrécele una pista y vuelve a él más tarde en lugar de saltarlo: así aprende que su turno no desaparece.",
          ] },
        ],
      },
      {
        id: "online-y-grupo",
        title: "Clase particular online y grupos grandes",
        blocks: [
          { type: "p", text: "En una clase particular online el silencio pesa más, porque no hay nadie más que llene el hueco. Ayuda tener la pregunta escrita en pantalla, hablar tú menos de un tercio del tiempo y aceptar respuestas cortas al principio para alargarlas con repreguntas. La guía [cómo dar clases de español online](/material-ele/guia/como-dar-clases-de-espanol-online) tiene más detalle sobre el ritmo." },
          { type: "p", text: "En grupos grandes, el reparto del turno es el problema: hablan siempre los mismos. Asigna roles (el que pregunta, el que resume, el que contradice) y rota cada actividad. Las [actividades de conversación para adultos](/material-ele/guia/actividades-de-conversacion-en-espanol-para-adultos) traen variantes para grupo." },
        ],
      },
    ],
    faq: [
      { question: "¿Por qué mis alumnos adultos no hablan en clase de español?", answer: "Por una de tres causas: la pregunta no les da nada que decir, les falta la estructura para decirlo o temen equivocarse. Cada causa tiene una solución distinta." },
      { question: "¿Cómo hago hablar a un alumno tímido?", answer: "Hay que bajar el riesgo: no corregir en el momento, darle tiempo para pensar, empezar en parejas y reaccionar al contenido de lo que dice, no a sus errores." },
      { question: "¿Qué actividad funciona con un alumno de A1 que no habla?", answer: "Una presentación en tres frases o las 20 preguntas: necesitan muy poca lengua y siempre tienen una respuesta posible." },
      { question: "¿Cuánto debería hablar el profesor en una clase de conversación?", answer: "Menos de un tercio del tiempo. Tu turno sirve para dar el modelo y repreguntar; el resto es del alumno." },
    ],
    related: ["preguntas-de-conversacion", "juegos-para-clase-de-espanol", "primera-clase-de-espanol", "a1"],
  },
  {
    slug: "cuanto-tiempo-preparar-una-clase-de-espanol",
    path: `${G}/cuanto-tiempo-preparar-una-clase-de-espanol`,
    title: "¿Cuánto tiempo se tarda en preparar una clase de español?",
    description: "Cuánto tiempo lleva preparar una clase de español, en qué se va ese tiempo y cómo bajarlo sin perder calidad: buscar, adaptar, montar y una rutina de 10 minutos.",
    h1: "Cuánto tiempo lleva preparar una clase de español (y cómo bajarlo)",
    kicker: "Guía para profesores de ELE",
    intro:
      "«¿Es normal tardar tanto en preparar una clase?» es una pregunta que se repite en foros de profesores. La respuesta corta: depende de si partes de cero o de material que ya trae la secuencia. Esta guía explica en qué se va el tiempo de preparación, qué parte vale la pena y cuál se puede eliminar, y propone una rutina para preparar una clase de 45 minutos en unos diez minutos.",
    keywords: ["cuánto tiempo preparar una clase de español", "preparar clases de español lleva mucho tiempo", "tiempo de preparación de clases", "pierdo horas preparando clases", "preparar clases ELE rápido"],
    published: "2026-12-08",
    lessonIds: [350, 239, 28],
    sections: [
      {
        id: "respuesta",
        title: "Depende de dónde partas",
        blocks: [
          { type: "p", text: "Preparar una clase desde cero, buscando textos, haciendo ejercicios y montando la presentación, puede llevar más tiempo que la clase misma; muchos profes lo cuentan así en foros y grupos. Preparar una clase a partir de material que ya trae contexto, práctica y cierre lleva bastante menos: el trabajo se reduce a elegir y adaptar." },
          { type: "p", text: "La diferencia no está en la experiencia del profesor sino en la materia prima. Con piezas sueltas (una ficha por aquí, un video por allá) el tiempo se va en buscar y montar. Con clases completas, se va en decidir qué necesita el alumno, que es la parte que vale la pena." },
        ],
      },
      {
        id: "en-que-se-va",
        title: "En qué se va el tiempo de preparación",
        blocks: [
          { type: "ol", items: [
            "**Buscar.** Abrir diez pestañas para encontrar una actividad que encaje con el nivel y el tema.",
            "**Adaptar.** Recortar un material pensado para un grupo grande y hacerlo servir para una persona por videollamada, o al revés.",
            "**Montar.** Juntar explicación, ejercicios, audio y preguntas en algo que se pueda compartir en pantalla.",
            "**Decidir.** Pensar qué necesita el alumno hoy y cómo se va a notar al final de la clase.",
          ] },
          { type: "p", text: "Solo el cuarto punto es enseñar. Los otros tres se pueden reducir casi a cero con un banco de material ordenado por nivel y tema, como [Material ELE](/material-ele), organizado por [nivel](/material-ele/a2), por gramática y por [funciones](/material-ele/funciones/narrar)." },
        ],
      },
      {
        id: "rutina",
        title: "Una rutina de diez minutos",
        blocks: [
          { type: "ol", items: [
            "**Minutos 1 y 2: el objetivo en una frase.** No «el subjuntivo» sino «dar consejos a un amigo con te recomiendo que».",
            "**Minutos 3 a 6: una clase o ficha que ya traiga la secuencia.** Por ejemplo, la de [subjuntivo](/material-ele/subjuntivo) o la de [imperativo](/material-ele/imperativo), con teoría, práctica y soluciones.",
            "**Minutos 7 y 8: dos preguntas personales** para el cierre, de las [preguntas por nivel](/material-ele/preguntas-de-conversacion).",
            "**Minutos 9 y 10: una actividad de reserva** del [banco de actividades](/material-ele/actividades) y la tarea.",
          ] },
          { type: "p", text: "La versión imprimible de esta rutina está en la [checklist de 10 minutos](/descargas/checklist-clase-ele-en-10-minutos), y la guía [cómo preparar una clase de español en 10 minutos](/material-ele/guia/preparar-una-clase-de-espanol-rapido) tiene un ejemplo por nivel." },
        ],
      },
      {
        id: "ejemplo",
        title: "Un ejemplo: la misma clase preparada de dos maneras",
        blocks: [
          { type: "p", text: "Ana tiene mañana una clase con un alumno de A2 que quiere aprender a hablar de su salud en un viaje. Primera manera: busca un texto sobre el médico, encuentra uno pensado para niños, busca otro, recorta un ejercicio de un PDF, arma una presentación con imágenes, escribe las soluciones y prepara un diálogo. Cada paso es razonable; juntos se llevan buena parte de la tarde." },
          { type: "p", text: "Segunda manera: escribe el objetivo («explicar qué le duele y pedir algo en la farmacia»), abre una clase de [vocabulario por temas](/material-ele/vocabulario-por-temas) con la secuencia hecha, elige dos preguntas personales («¿cuándo fue la última vez que fuiste al médico en otro país?») y deja como reserva un [roleplay](/material-ele/formatos/roleplays) de farmacia. Diez minutos." },
          { type: "p", text: "La segunda clase no es peor que la primera: tiene contexto, práctica, corrección y conversación. La diferencia es que Ana llega descansada y con la cabeza puesta en el alumno, no en el material que acaba de montar. Ese es el tiempo que vale la pena recuperar." },
        ],
      },
      {
        id: "senales",
        title: "Señales de que estás preparando de más",
        blocks: [
          { type: "ul", items: [
            "Preparas más actividades de las que caben en la clase y la mitad queda sin usar.",
            "Pasas más tiempo dando formato a la presentación que pensando en el objetivo.",
            "Rehaces desde cero un tema que ya diste el mes pasado con otro alumno.",
            "Llegas a la clase cansado de prepararla y con poca energía para escuchar.",
          ] },
          { type: "p", text: "Si te reconoces en dos o más, prueba durante una semana la rutina de diez minutos y compara cómo salen las clases. Lo habitual es que el alumno no note la diferencia en el material y sí en tu energía." },
          { type: "p", text: "Una forma sencilla de medirlo: durante una semana, anota cuántos minutos preparas cada clase y qué parte de lo preparado usaste de verdad. Con esos dos datos ves enseguida dónde recortar." },
        ],
      },
      {
        id: "cuando-vale-la-pena",
        title: "Cuándo sí vale la pena preparar más",
        blocks: [
          { type: "p", text: "No todo se prepara en diez minutos, ni debería. Vale la pena invertir más tiempo en:" },
          { type: "ul", items: [
            "**La primera clase con un alumno nuevo**, para entender qué necesita. La guía de la [primera clase de español](/material-ele/primera-clase-de-espanol) ayuda.",
            "**Alumnos con fines específicos** (médicos, abogados, empresas), donde el vocabulario es propio. Ver [fines específicos](/material-ele/formatos/fines-especificos).",
            "**Preparación de exámenes**, donde el formato manda.",
            "**Un tema que vas a reutilizar muchas veces.** Si lo preparas bien una vez, lo usas con veinte alumnos.",
          ] },
          { type: "p", text: "Para el resto, la clase de un martes cualquiera con un alumno de A2 que quiere hablar de su fin de semana, el material listo es suficiente y deja energía para lo importante: escuchar al alumno en clase." },
        ],
      },
      {
        id: "reutilizar",
        title: "Cómo no preparar lo mismo dos veces",
        blocks: [
          { type: "ul", items: [
            "**Un banco personal.** Cada vez que una actividad funciona, anota nivel, objetivo y qué cambiaste. En unos meses tienes un repertorio probado.",
            "**Secuencias fijas por tema.** La misma estructura (calentamiento, input, práctica, producción, cierre) para todos los temas: solo cambias el contenido.",
            "**Material que sirve para varios niveles.** Una misma situación puede jugarse en A2 con frases simples y en B2 con matices, como en los [roleplays](/material-ele/formatos/roleplays).",
            "**Fichas imprimibles con soluciones**, que sirven como tarea sin trabajo extra: [fichas ELE](/material-ele/fichas).",
          ] },
          { type: "p", text: `SpanishCue nació de esta idea: ${total} clases listas para abrir y compartir en pantalla, de A1 a C2. Las clases gratis de [indefinido e imperfecto](/material-ele/indefinido-e-imperfecto) y la [clase inicial](/gramatica/clase-inicial) sirven para probar si el formato te ahorra tiempo.` },
        ],
      },
      {
        id: "online",
        title: "Clases online: preparar la pantalla también cuenta",
        blocks: [
          { type: "p", text: "En clases online hay un tiempo de preparación que no se ve: dejar las pestañas abiertas en orden, probar el audio y tener el documento compartido listo. Son cinco minutos que ahorran diez de clase perdida. La guía [cómo dar clases de español online](/material-ele/guia/como-dar-clases-de-espanol-online) tiene la lista completa." },
          { type: "p", text: "Si además das clases de prueba, el guion de la [clase de prueba de 30 minutos](/material-ele/guia/clase-de-prueba-de-espanol-online) se prepara una vez y se reutiliza siempre." },
        ],
      },
    ],
    faq: [
      { question: "¿Es normal tardar más en preparar una clase que en darla?", answer: "Es frecuente cuando se parte de cero, pero no es necesario. Con material que ya trae la secuencia, la preparación se reduce a elegir y adaptar." },
      { question: "¿Cuánto tiempo debería preparar una clase de 45 minutos?", answer: "Con material listo, unos diez minutos: objetivo, clase o ficha, dos preguntas de cierre y una actividad de reserva." },
      { question: "¿Qué parte de la preparación no conviene saltarse?", answer: "Decidir el objetivo. Es lo que hace que la clase tenga sentido para ese alumno y lo único que ningún material hace por ti." },
      { question: "¿Cómo dejo de preparar lo mismo dos veces?", answer: "Con un banco personal de actividades probadas, secuencias fijas por tema y material que sirva para varios niveles." },
    ],
    related: ["primera-clase-de-espanol", "preguntas-de-conversacion", "subjuntivo", "a2"],
  },
];
