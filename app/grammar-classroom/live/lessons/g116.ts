import type { LiveLesson } from '../types';

/**
 * Lesson 116 · B2 · Precisión en el grupo nominal.
 * A neighbourhood association edits its newsletter: Sofía (editor), Nuria
 * (author), Laura (photographer) and Marta (in the portrait) run through
 * every section.
 */
export const lesson: LiveLesson = {
  id: 116,
  level: 'B2',
  title: 'Grupos nominales complejos',
  subtitle: 'Escribir con precisión: decidir cuándo omitir un nombre, controlar el alcance de una relativa y aclarar qué relación expresa «de».',
  legend: [
    { tone: 'blue', label: 'Elipsis · el nombre se recupera' },
    { tone: 'orange', label: 'Restrictivo · selecciona (sin comas)' },
    { tone: 'teal', label: 'Explicativo · comenta (entre comas)' },
    { tone: 'violet', label: 'Relación explícita · quién hace qué' },
  ],
  optionNotes: {
    'Selecciona': 'El dato restrictivo delimita el grupo: solo los que cumplen la condición. Va sin comas.',
    'Comenta': 'El dato explicativo se atribuye a todo el grupo ya identificado. Va entre comas.',
    'Repetir el nombre': 'Repetir es la mejor opción cuando detrás de la elipsis hay dos nombres posibles.',
    'Omitir el nombre': 'Omitir solo funciona si el contexto deja un único nombre posible.',
  },
  stages: [
    {
      id: 'entender', label: 'Entender', icon: '✎', mascot: '/brand/mascot/pointing.webp',
      title: 'Precisión en el grupo nominal', coach: 'Escribir breve está bien. Escribir ambiguo, no.',
      steps: [
        { title: 'Lo omitido debe recuperarse', blocks: [
          { kind: 'lead', text: 'Una asociación vecinal prepara su boletín. La autora envía esta nota: «Los informes breves están listos; revisen **los de las visitas**». En la carpeta hay **informes** y **resúmenes** de las visitas. ¿Qué hay que revisar?', en: 'A neighbourhood association is preparing its newsletter. The author sends a note asking people to review “los de las visitas”, but the folder holds both reports (informes) and summaries (resúmenes) of the visits. Which documents should be reviewed? Notice that the sentence leaves the noun out, and the reader cannot tell which one it is.' },
          { kind: 'guide', text: { teacher: 'Antes de la teoría, tu alumno dice qué documentos hay que revisar y por qué no puede saberlo con seguridad.', self: 'Antes de leer la explicación, decide: ¿qué documentos hay que revisar? ¿Puedes estar seguro?' } },
          { kind: 'concept', tone: 'blue', label: 'ELIPSIS RECUPERABLE', question: '¿Puede el lector recuperar el nombre?', en: 'Leaving out a noun after the article (“los importados”, “la extensa”) is economical and perfectly natural in Spanish, but it relies on context. It works when the reader can recover exactly one noun. If two candidates share the same gender and number, the shortcut creates confusion, so repeat or specify the noun.',
            formula: ['artículo + (Ø) + complemento', 'condición: un solo nombre posible en el contexto'],
            meaning: 'La elipsis nominal es económica y elegante, pero depende del **contexto discursivo**. Funciona cuando el lector puede recuperar **un único** núcleo. Si hay **dos candidatos** con el mismo género y número, la economía produce confusión: conviene **repetir** o **especificar** el nombre.',
            examples: [
              { es: 'Prefiero los productos locales a [[los importados|blue]].', en: 'I prefer local products to imported ones.' },
              { es: 'Elige la propuesta breve, no [[la extensa|blue]].', en: 'Choose the short proposal, not the long one.' },
              { es: '¿Los informes nuevos o [[los de ayer|blue]]?', en: 'The new reports or yesterday’s?' },
              { es: 'Hay informes y resúmenes. Revisen los [[informes de las visitas|violet]].', en: 'There are reports and summaries. Review the visit reports. (The noun is repeated because two candidates are possible.)' },
            ],
            note: 'La pregunta clave no es «¿es corto?», sino «¿hay un solo nombre posible detrás del artículo?».' },
          { kind: 'compare', title: 'La misma elipsis, dos contextos', columns: [
            { tone: 'blue', label: 'UN SOLO CANDIDATO', sentence: 'Hay imágenes actuales y antiguas. Prefiero [[las del año pasado|blue]].', idea: 'Solo «imágenes» encaja con «las»: la elipsis es clara.', en: 'Only one feminine plural noun has been mentioned, so “las del año pasado” is clear: last year’s images.' },
            { tone: 'violet', label: 'DOS CANDIDATOS', sentence: 'Hay informes y resúmenes. Revisen [[los informes|violet]] de las visitas.', idea: '«Los de las visitas» podría ser informes o resúmenes: hay que repetir el nombre.', en: 'Both nouns are masculine plural, so “los de las visitas” could be either one. Naming the noun removes the doubt.' },
          ] },
          { kind: 'choice', title: 'Comprueba', items: [
            { prompt: 'Se mencionan informes y resúmenes de las visitas. ¿Qué problema tiene «Revisen los de las visitas»?', options: ['La elipsis siempre es incorrecta.', 'Hay dos núcleos posibles y conviene decir cuál.', '«Los» solo puede referirse a personas.'], answer: 1, why: 'Los dos candidatos son masculinos plurales: el lector tiene que adivinar.', en: 'Reports and summaries are both mentioned. What is the problem with this instruction?' },
            { prompt: 'Tras mencionar imágenes actuales y antiguas, «Prefiero las del año pasado» es…', options: ['adecuada: «imágenes» se recupera sin dudas.', 'incorrecta: falta un sustantivo.', 'ambigua: puede referirse a informes.'], answer: 0, why: 'El único núcleo femenino plural es «imágenes».', en: 'After current and old images have been mentioned, how does this sentence work?' },
          ] },
        ] },
        { title: 'Restringir o comentar', mascot: '/brand/mascot/studying.webp', coach: 'Dos comas cambian a quién incluyes.', blocks: [
          { kind: 'concept', tone: 'orange', label: 'RESTRICTIVO · SIN COMAS', question: '¿Solo algunos?', en: 'A restrictive relative clause, with no commas, narrows the group down: of all the people or things, you only mean the ones that meet the condition. Remove it and the sentence refers to a different set. Compare English “the volunteers who work on Saturdays”.',
            formula: ['nombre + que + … (sin pausa)'],
            meaning: 'El modificador **delimita** el referente: de todo el grupo, solo hablamos de los que cumplen la condición. Si lo quitamos, cambia a quién se refiere la frase.',
            examples: [
              { es: 'Los voluntarios [[que trabajan los sábados|orange]] recibirán una copia.', en: 'The volunteers who work on Saturdays will get a copy (only those).' },
              { es: 'Los vecinos [[que protestaron|orange]] pidieron una reunión.', en: 'The residents who protested asked for a meeting (not all residents protested).' },
              { es: 'Las propuestas [[que llegaron tarde|orange]] no se evaluarán.', en: 'Proposals that arrived late will not be assessed.' },
            ] },
          { kind: 'concept', tone: 'teal', label: 'EXPLICATIVO · ENTRE COMAS', question: '¿Todos?', en: 'A non-restrictive clause, between commas, adds a comment about the whole group, which is already identified. In speech you pause; in writing you use commas. Remove it and the referent stays the same. Like English “the volunteers, who work on Saturdays, …”.',
            formula: ['nombre + , que + … + ,'],
            meaning: 'El modificador **añade un comentario** que se atribuye a **todo** el grupo ya identificado. Al hablar, hacemos una pausa; al escribir, ponemos comas. Si lo quitamos, el referente no cambia.',
            examples: [
              { es: 'Los voluntarios, [[que trabajan los sábados|teal]], recibirán una copia.', en: 'The volunteers, who (all) work on Saturdays, will get a copy.' },
              { es: 'Los vecinos, [[que protestaron|teal]], pidieron una reunión.', en: 'The residents, who (all) protested, asked for a meeting.' },
              { es: 'Nuestra presidenta, [[que fundó la asociación|teal]], se jubila.', en: 'Our president, who founded the association, is retiring.' },
            ],
            note: 'Con un nombre propio o un referente único (mi madre, la presidenta) casi siempre hace falta la versión explicativa.' },
          { kind: 'tip', icon: '!', title: 'Quien, el cual: solo con comas · Only with commas', text: 'Sin preposición, **quien** y **el cual** solo aparecen en las explicativas: «Los voluntarios, **quienes** trabajan los sábados, …». En una restrictiva se usa **que**: «Los voluntarios **que** trabajan los sábados…», no «los voluntarios quienes trabajan».', en: 'Without a preposition, quien and el cual only appear in non-restrictive clauses, between commas. In a restrictive clause Spanish uses que, unlike English, where “who” works in both.' },
          { kind: 'choice', title: 'Comprueba', items: [
            { prompt: 'Solo algunos voluntarios trabajan los sábados. ¿Qué frase selecciona a esos para recibir copias?', options: ['Los voluntarios, que trabajan los sábados, recibirán copias.', 'Los voluntarios recibirán copias, y todos trabajan los sábados.', 'Los voluntarios que trabajan los sábados recibirán copias.'], answer: 2, why: 'Sin comas, la relativa restringe el grupo.', en: 'Only some volunteers work on Saturdays. Which sentence picks out that group to receive copies?' },
            { prompt: '«Los vecinos, que protestaron, pidieron una reunión.» ¿Cuántos vecinos protestaron?', options: ['Todos los vecinos de los que hablamos.', 'Solo una parte.'], answer: 0, why: 'Entre comas, el dato se atribuye a todo el grupo.', en: 'How many of the residents protested?' },
          ] },
        ] },
        { title: 'Las relaciones de «de»', mascot: '/brand/mascot/speaking.webp', coach: '«De» une, pero no siempre dice cómo.', blocks: [
          { kind: 'concept', tone: 'violet', label: 'RELACIÓN CON «DE»', question: '¿Qué relación expresa «de»?', en: '“De” links two nouns but does not say how: it can mark the author, the topic, the owner, the origin or the person depicted, much like English “Laura’s portrait”. Context is often enough. When it is not, choose a more explicit phrasing: a participle with an agent (“realizado por”), a relative clause or another preposition.',
            formula: ['nombre + de + persona → ¿autor? ¿tema? ¿dueño? ¿origen?', 'si el contexto no alcanza → formulación explícita'],
            meaning: '«De» puede expresar **autor**, **tema**, **posesión**, **origen** o **persona representada**. Muchas veces el contexto basta. Cuando no basta, elegimos una formulación más explícita: un participio con agente («realizado por»), una relativa o otra preposición.',
            examples: [
              { es: 'El retrato de Laura → [[el retrato realizado por Laura|violet]].', en: 'Laura’s portrait → the portrait taken by Laura (Laura is the author).' },
              { es: 'El retrato de Laura → [[el retrato en el que aparece Laura|violet]].', en: 'Laura’s portrait → the portrait in which Laura appears (Laura is the subject).' },
              { es: 'La crítica de la directora → [[la crítica que hizo la directora|violet]].', en: 'The director’s criticism → the criticism the director made.' },
              { es: 'La crítica de la directora → [[la crítica a la directora|violet]].', en: 'The director’s criticism → the criticism of the director (she receives it).' },
            ] },
          { kind: 'table', title: 'Cómo hacer explícita la relación', head: ['Expresión ambigua', 'Relación', 'Versión precisa'], rows: [
            ['el retrato de Laura', 'autora', 'el retrato [[realizado por Laura|violet]] · el retrato [[que hizo Laura|violet]]'],
            ['el retrato de Laura', 'persona representada', 'el retrato [[en el que aparece Laura|violet]]'],
            ['el retrato de Laura', 'dueña', 'el retrato [[que tiene Laura|violet]] · el retrato [[que pertenece a Laura|violet]]'],
            ['la crítica de la directora', 'ella critica', 'la crítica [[que hizo la directora|violet]]'],
            ['la crítica de la directora', 'la critican', 'la crítica [[a la directora|violet]] · las críticas [[contra la directora|violet]]'],
            ['el libro de Cortázar', 'tema', 'el libro [[sobre Cortázar|violet]]'],
          ], note: 'Combinar dos relaciones también es posible: «el retrato **de Marta realizado por Laura**» (Marta aparece; Laura es la autora).' },
          { kind: 'tip', icon: '⚖', title: 'Precisión no es longitud · Precise is not the same as long', text: 'No añadas palabras por formalidad. Añádelas **solo donde el lector no puede recuperar la relación** con seguridad. Un texto preciso puede seguir siendo breve.', en: 'Don’t add words just to sound formal. Add them only where the reader cannot safely recover the relationship. A precise text can still be short.' },
          { kind: 'choice', title: 'Comprueba', items: [
            { prompt: 'Laura fotografió a Marta. ¿Qué pie de foto identifica a la autora y a la persona retratada?', options: ['Retrato de Marta realizado por Laura.', 'Retrato de Laura.', 'Retrato realizado por Marta.'], answer: 0, why: 'Marta es la persona representada; «realizado por» marca a la autora.', en: 'Laura photographed Marta. Which caption identifies both the photographer and the person portrayed?' },
            { prompt: 'La directora recibió muchas críticas. ¿Qué titular no es ambiguo?', options: ['Las críticas de la directora.', 'Las críticas a la directora.'], answer: 1, why: '«A la directora» marca que ella es quien recibe las críticas.', en: 'The director received a lot of criticism. Which headline is not ambiguous?' },
          ] },
        ] },
        { title: 'Género y plural: cuando la forma cambia el sentido', mascot: '/autoestudio/mascot/noting.webp', coach: 'Un artículo distinto puede ser otra palabra.', blocks: [
          { kind: 'lead', text: 'En la reunión de edición, Sofía corrige dos frases del boletín: «La orden del día» y «Dejaron dos paragua en la entrada». En el grupo nominal, el **artículo** y el **plural** también transmiten información: a veces el género distingue dos palabras distintas.', en: 'In the editing meeting, Sofía corrects two lines of the newsletter. Inside the noun phrase, the article and the plural ending carry meaning too: with some nouns, masculine and feminine are in fact two different words, and some compounds and loanwords have plurals that learners often get wrong.' },
          { kind: 'table', title: 'Mismo nombre, otro género, otro significado', head: ['Masculino', 'Femenino'], rows: [
            ['**el capital**: dinero, patrimonio («un capital inicial»)', '**la capital**: ciudad principal («la capital del país»)'],
            ['**el orden**: colocación, secuencia («por orden alfabético», «el orden del día»)', '**la orden**: mandato («dar una orden»); también una orden religiosa'],
            ['**el cometa**: astro con cola', '**la cometa**: juguete que vuela con el viento (su nombre varía mucho según el país)'],
            ['**el frente**: parte delantera («al frente del grupo»); frente frío (del tiempo)', '**la frente**: parte de la cara, sobre los ojos'],
            ['**el cura**: sacerdote', '**la cura**: curación, tratamiento («una cura de reposo»)'],
            ['**el editorial**: artículo de opinión del medio', '**la editorial**: empresa que publica libros'],
          ], note: 'No son errores de concordancia: son dos palabras. Elige el artículo por el significado, no por la terminación.' },
          { kind: 'concept', tone: 'neutral', label: 'PLURAL DE COMPUESTOS Y PRÉSTAMOS', question: '¿Cómo se forma el plural?', en: 'Compounds of verb + plural noun (paraguas, lavaplatos) already end in an unstressed -s, so they do not change in the plural: only the article shows the number. For loanwords ending in a consonant, the RAE and ASALE accept both “clubes” and “clubs”. For the CV, the recommended Spanish form is “currículo”, plural “currículos”.',
            formula: ['verbo + nombre en -s → invariable: el paraguas / los paraguas', 'préstamo en consonante → club: clubes o clubs (las dos admitidas)'],
            meaning: 'Los compuestos de verbo + nombre terminados en **-s** átona no cambian en plural: el número lo marca el artículo. En **club**, la RAE y la ASALE admiten **clubes** y **clubs**. Para el documento académico o laboral, la forma recomendada es **currículo**, con plural **currículos**.',
            examples: [
              { es: 'Alguien dejó **dos paraguas** en la sala de reuniones.', en: 'Someone left two umbrellas in the meeting room: “paraguas” is both singular and plural.' },
              { es: 'La cocina del local necesita **dos lavaplatos** nuevos.', en: 'The kitchen needs two new dishwashers: the compound does not add another -s.' },
              { es: 'Entrevistamos a **los clubes** (o **los clubs**) deportivos del barrio.', en: 'We interviewed the local sports clubs: both plurals are accepted.' },
              { es: 'Recibimos veinte **currículos** para el puesto de diseño.', en: 'We received twenty CVs for the design position: “currículo / currículos” is the recommended form.' },
            ],
            note: 'También son invariables **el / los cumpleaños**, **el / los sacacorchos**. Cuando dudes, el Diccionario panhispánico de dudas indica la forma recomendada.' },
          { kind: 'choice', title: 'Comprueba', items: [
            { prompt: 'Para abrir el nuevo local, la asociación necesita ___ inicial de los socios.', options: ['una capital', 'un capital'], answer: 1, why: 'Se habla de dinero: el capital, masculino.', en: 'To open the new premises, the association needs start-up capital from its members. Money or a city?' },
            { prompt: 'La presidenta dio ___ clara: nada se publica sin revisión.', options: ['la orden', 'el orden'], answer: 0, why: 'Es un mandato: la orden, femenino.', en: 'The president gave a clear order: nothing is published without review.' },
            { prompt: 'Antes de la reunión, Sofía envía ___ del día.', options: ['la orden', 'el orden'], answer: 1, why: '«El orden del día» es la secuencia de temas (agenda): masculino.', en: 'Before the meeting, Sofía sends out the agenda.' },
            { prompt: 'Laura se dio un golpe en ___ con la puerta del archivo.', options: ['la frente', 'el frente'], answer: 0, why: 'Es la parte de la cara: la frente, femenino.', en: 'Laura banged her forehead on the archive door.' },
            { prompt: 'En la página de opinión, Sofía firma ___ de este mes.', options: ['la editorial', 'el editorial'], answer: 1, why: 'El artículo de opinión del medio es el editorial; la editorial es la empresa que publica.', en: 'On the opinion page, Sofía signs this month’s editorial.' },
            { prompt: '«Alguien dejó dos ___ en la entrada.»', options: ['paraguas', 'paragua', 'paraguases'], answer: 0, why: 'Compuesto de verbo + nombre en -s: invariable, los paraguas.', en: 'Someone left two umbrellas at the entrance. Which plural is correct?' },
            { prompt: 'Además de «los clubes», ¿qué otro plural está admitido?', options: ['los club', 'los clubses', 'los clubs'], answer: 2, why: 'La RAE y la ASALE admiten las dos formas: clubes y clubs.', en: 'Besides “los clubes”, which other plural is accepted?' },
            { prompt: 'Recibimos veinte ___ para el puesto de diseño.', options: ['currículo', 'currículos', 'currículoses'], answer: 1, why: 'Forma recomendada: currículo; plural regular: currículos.', en: 'We received twenty CVs for the design job.' },
          ] },
        ] },
        { title: 'Errores frecuentes', mascot: '/brand/mascot/standing-crossed.webp', coach: 'Estos errores cambian el mensaje.', blocks: [
          { kind: 'guide', text: { teacher: 'Tu alumno explica qué entendería un lector con la versión errónea antes de que muestres la corrección.', self: 'Lee cada frase y pregúntate qué entendería otra persona. Después toca para ver la corrección.' } },
          { kind: 'mistakes', title: '¿Dónde está el problema?', items: [
            { wrong: 'Hay informes y resúmenes. Revisen los de las visitas.', right: 'Hay informes y resúmenes. Revisen los informes de las visitas.', why: 'Dos candidatos posibles: hay que repetir el nombre.' },
            { wrong: 'Solo aprobaron diez. Los alumnos, que aprobaron, recibirán el diploma.', right: 'Solo aprobaron diez. Los alumnos que aprobaron recibirán el diploma.', why: 'Las comas incluyen a todos los alumnos. Para seleccionar, sin comas.' },
            { wrong: 'Mi madre que vive en Quito me llamó ayer.', right: 'Mi madre, que vive en Quito, me llamó ayer.', why: 'Solo hay una madre: el dato comenta y va entre comas.' },
            { wrong: 'Los voluntarios quienes trabajan los sábados recibirán copia.', right: 'Los voluntarios que trabajan los sábados recibirán copia.', why: 'En una restrictiva sin preposición se usa «que», no «quienes».' },
            { wrong: 'Publicamos el retrato de Laura. (Laura es la fotógrafa.)', right: 'Publicamos el retrato realizado por Laura.', why: '«De Laura» puede leerse como la persona retratada. Hay que marcar la autoría.' },
            { wrong: 'Prefiero los productos locales a importados.', right: 'Prefiero los productos locales a los importados.', why: 'En la elipsis, el artículo se mantiene: es la señal que permite recuperar el nombre.' },
          ] },
          { kind: 'teacher', text: 'Pide al alumno un ejemplo real de su trabajo o estudios donde un correo breve causó confusión, y que lo reescriba con precisión.' },
        ] },
      ],
    },
    {
      id: 'explorar', label: 'Explorar', icon: '🔎', mascot: '/brand/mascot/walking.webp',
      title: 'Editar con precisión', coach: 'Toca las expresiones marcadas.',
      steps: [
        { title: 'Reunión de edición', blocks: [
          { kind: 'guide', text: { teacher: 'Lean el diálogo con papeles. Después, el alumno toca cada expresión y explica qué problema resuelve o qué decisión toma la editora.', self: 'Lee el diálogo. Después toca cada expresión marcada para descubrir por qué se usó.' } },
          { kind: 'explore', title: 'Antes de publicar el boletín', setting: 'Sofía, editora del boletín de la asociación, revisa la nota de Nuria, la autora.', lines: [
            { who: 'Sofía', text: 'Nuria, tu nota está muy bien, pero hay tres puntos que necesitan contexto.', en: 'Nuria, your note is very good, but three points need more context.' },
            { who: 'Nuria', text: 'Dime, ¿cuáles?', en: 'Go on, which ones?' },
            { who: 'Sofía', text: 'Escribes «revisen los de las visitas». En la carpeta hay informes y resúmenes. ¿Cuáles son?', en: 'You write “review the ones from the visits”. The folder has reports and summaries. Which do you mean?' },
            { who: 'Nuria', text: 'Los informes. Entonces mejor escribo «[[los informes de las visitas|violet]]».', en: 'The reports. So I’d better name them explicitly.' },
            { who: 'Sofía', text: 'Perfecto. Segundo punto: «Los voluntarios [[que trabajan los sábados|orange]] recibirán una copia». ¿Todos trabajan los sábados?', en: 'Perfect. Second point: the volunteers who work on Saturdays will get a copy. Do all of them work on Saturdays?' },
            { who: 'Nuria', text: 'No, solo un grupo. Y solo ese grupo recibe la copia.', en: 'No, only some of them. And only that group gets the copy.' },
            { who: 'Sofía', text: 'Entonces está bien sin comas. Con comas, parecería que todos trabajan ese día.', en: 'Then it’s fine without commas. With commas, it would look as if they all work that day.' },
            { who: 'Nuria', text: '¿Y el tercer punto?', en: 'And the third point?' },
            { who: 'Sofía', text: '«El retrato de Laura». ¿Laura sale en la foto o la hizo?', en: '“Laura’s portrait.” Is Laura in the photo, or did she take it?' },
            { who: 'Nuria', text: 'La hizo. Laura, [[que es nuestra fotógrafa|teal]], retrató a Marta.', en: 'She took it. Laura, who is our photographer, portrayed Marta.' },
            { who: 'Sofía', text: 'Entonces pongamos «el retrato de Marta [[realizado por Laura|violet]]».', en: 'Then let’s write “the portrait of Marta taken by Laura”.' },
            { who: 'Nuria', text: 'Y las imágenes antiguas, [[las del año pasado|blue]], las dejamos fuera.', en: 'And the old images, last year’s, we’ll leave out.' },
          ], notes: {
            'los informes de las visitas': 'Nuria **repite el nombre** porque «los de las visitas» tenía dos candidatos: informes y resúmenes.',
            'que trabajan los sábados': '**Restrictivo**: selecciona solo a los voluntarios del sábado. Sin comas.',
            'que es nuestra fotógrafa': '**Explicativo**: Laura ya está identificada; el dato solo comenta. Entre comas.',
            'realizado por Laura': 'El participio con «por» marca a la **autora**. «De Marta» queda para la persona retratada.',
            'las del año pasado': '**Elipsis clara**: acaban de mencionar «las imágenes antiguas», y no hay otro nombre femenino plural posible.',
          } },
          { kind: 'choice', title: '¿Entendiste?', items: [
            { prompt: '¿Quién recibe una copia del boletín?', options: ['Todos los voluntarios.', 'Solo los voluntarios que trabajan los sábados.', 'Solo Laura y Marta.'], answer: 1, why: '«Solo un grupo. Y solo ese grupo recibe la copia».', en: 'Who receives a copy of the newsletter?' },
            { prompt: '¿Por qué Sofía no corrige «las del año pasado»?', options: ['Porque el nombre «imágenes» se recupera sin dudas.', 'Porque es una aposición.', 'Porque no le gusta repetir.'], answer: 0, why: 'Acaban de decir «las imágenes antiguas»: un solo candidato.', en: 'Why doesn’t Sofía correct “las del año pasado”?' },
          ] },
        ] },
        { title: 'En el museo', mascot: '/brand/mascot/standing.webp', blocks: [
          { kind: 'explore', title: 'La sala tres', setting: 'Dos visitantes, Pablo y Elisa, leen las cartelas de una exposición.', lines: [
            { who: 'Pablo', text: 'Mira: «La colección de Ruiz». ¿Ruiz era el pintor?', en: 'Look: “The Ruiz collection.” Was Ruiz the painter?' },
            { who: 'Elisa', text: 'No, creo que era el coleccionista. Los cuadros son de varios artistas.', en: 'No, I think he was the collector. The paintings are by several artists.' },
            { who: 'Pablo', text: 'Pues la cartela debería decir «[[la colección reunida por Ruiz|violet]]».', en: 'Then the label should say “the collection assembled by Ruiz”.' },
            { who: 'Elisa', text: 'Es verdad. Y aquí: «Los cuadros [[que se restauraron en 2020|orange]] están en esta sala».', en: 'True. And here: the paintings that were restored in 2020 are in this room.' },
            { who: 'Pablo', text: 'Entonces hay otros cuadros, sin restaurar, en otra sala.', en: 'So there are other, unrestored paintings in another room.' },
            { who: 'Elisa', text: 'Exacto. Y mira la de al lado: «Los grabados, [[que proceden de México|teal]], son del siglo XIX».', en: 'Exactly. And look at the next one: the engravings, which come from Mexico, are from the nineteenth century.' },
            { who: 'Pablo', text: 'Ahí sí, todos vienen de México.', en: 'There, yes: they all come from Mexico.' },
            { who: 'Elisa', text: '¿Vamos a ver los paisajes o [[los de la planta baja|blue]]?', en: 'Shall we see the landscapes or the ones on the ground floor?' },
            { who: 'Pablo', text: '¿Los paisajes de la planta baja o los retratos?', en: 'The landscapes on the ground floor, or the portraits?' },
            { who: 'Elisa', text: 'Perdón: [[los retratos de la planta baja|violet]].', en: 'Sorry: the portraits on the ground floor.' },
          ], notes: {
            'la colección reunida por Ruiz': 'Pablo propone hacer explícita la relación: Ruiz **reunió** la colección; no la pintó.',
            'que se restauraron en 2020': '**Restrictivo**: selecciona una parte de los cuadros. Pablo deduce que hay otros.',
            'que proceden de México': '**Explicativo**: el dato se aplica a todos los grabados. Entre comas.',
            'los de la planta baja': 'Elipsis **ambigua**: antes se habló de paisajes, y en la planta baja hay paisajes y retratos.',
            'los retratos de la planta baja': 'Elisa **repite el nombre** para resolver la duda de Pablo.',
          } },
          { kind: 'teacher', text: 'Pide al alumno que redacte la cartela de un objeto suyo (una foto, un regalo) dejando clara la relación con «de»: quién lo hizo, a quién representa, de quién es.' },
        ] },
        { title: '¿Selecciona o comenta?', blocks: [
          { kind: 'classify', title: 'Clasifica el dato marcado en negrita', categories: [
            { id: 'selecciona', label: 'Selecciona una parte', tone: 'orange' },
            { id: 'comenta', label: 'Comenta sobre todos', tone: 'teal' },
          ], items: [
            { text: 'Los voluntarios **que trabajan los sábados** recibirán una copia.', answer: 'selecciona', why: 'Sin comas: solo ese grupo.' },
            { text: 'Laura, **que es nuestra fotógrafa**, retrató a Marta.', answer: 'comenta', why: 'Laura ya está identificada: el dato comenta.' },
            { text: 'Los cuadros **que se restauraron en 2020** están en esta sala.', answer: 'selecciona', why: 'Hay otros cuadros sin restaurar.' },
            { text: 'Los grabados, **que proceden de México**, son del siglo XIX.', answer: 'comenta', why: 'Entre comas: todos vienen de México.' },
            { text: 'Las propuestas **que llegaron tarde** no se evaluarán.', answer: 'selecciona', why: 'Solo las tardías quedan fuera.' },
            { text: 'Nuestra presidenta, **que fundó la asociación**, se jubila.', answer: 'comenta', why: 'Referente único: el dato añade información.' },
          ] },
        ] },
      ],
    },
    {
      id: 'practicar', label: 'Practicar', icon: '✦', mascot: '/brand/mascot/studying.webp',
      title: 'Practicar', coach: 'Si te equivocas, lee la pista y prueba otra vez.',
      steps: [
        { title: 'Elige según el contexto', blocks: [
          { kind: 'choice', items: [
            { context: 'Todos los empleados recibieron el correo; además, todos trabajan en remoto.', prompt: '¿Qué frase lo expresa?', options: ['Los empleados, que trabajan en remoto, recibieron el correo.', 'Los empleados que trabajan en remoto recibieron el correo.'], answer: 0, why: 'El dato se aplica a todos: entre comas.', en: 'Which sentence expresses this situation?' },
            { context: 'Solo los socios con la cuota pagada pueden votar.', prompt: '¿Qué frase dice quién puede votar?', options: ['Los socios, que pagaron la cuota, pueden votar.', 'Los socios que pagaron la cuota pueden votar.'], answer: 1, why: 'Selecciona una parte: sin comas.', en: 'Which sentence says who can vote?' },
            { context: 'En el correo se mencionan contratos y presupuestos del proveedor.', prompt: '¿Qué instrucción es precisa?', options: ['Firma los del proveedor.', 'Firma los contratos del proveedor.'], answer: 1, why: '«Los del proveedor» tiene dos candidatos: hay que repetir el nombre.', en: 'Which instruction is precise?' },
            { context: 'Ya hablamos de dos propuestas: una breve y una extensa.', prompt: '¿Qué frase es correcta y económica?', options: ['Elige la breve, no la extensa.', 'Elige la breve, no extensa.', 'Elige la propuesta breve, no la propuesta extensa propuesta.'], answer: 0, why: 'Un solo candidato y el artículo se mantiene: elipsis clara.', en: 'Which sentence is correct and economical?' },
            { context: 'García escribió un libro. El tema del libro es Neruda.', prompt: '¿Qué expresión no deja dudas?', options: ['El libro de Neruda.', 'El libro sobre Neruda escrito por García.', 'El libro de García de Neruda.'], answer: 1, why: '«Sobre» marca el tema y «escrito por» marca el autor.', en: 'Which phrase leaves no doubt?' },
            { context: 'Solo tienes una hermana.', prompt: '¿Qué frase está bien puntuada?', options: ['Mi hermana que es abogada me ayudó.', 'Mi hermana, que es abogada, me ayudó.'], answer: 1, why: 'Referente único: explicativa, entre comas.', en: 'Which sentence is correctly punctuated?' },
          ] },
        ] },
        { title: 'Compara los significados', blocks: [
          { kind: 'choice', items: [
            { prompt: '«Los vecinos que protestaron pidieron una reunión.» ¿Qué sabemos?', options: ['Que algunos vecinos no protestaron.', 'Que todos protestaron.', 'Que ningún vecino protestó.'], answer: 0, why: 'La restrictiva delimita: hay vecinos que no protestaron.', en: 'What do we know from this sentence?' },
            { prompt: '«La crítica a la directora» y «la crítica de la directora». ¿Qué diferencia hay?', options: ['En la primera, ella recibe la crítica; la segunda es ambigua.', 'Significan exactamente lo mismo.', 'En la primera, ella critica.'], answer: 0, why: '«A» marca a quien recibe; «de» puede indicar quién critica o a quién.', en: 'What is the difference between these two phrases?' },
            { prompt: '«Revisa los nuevos.» ¿Cuándo es clara esta frase?', options: ['Cuando el contexto deja un solo nombre masculino plural posible.', 'Nunca.', 'Siempre.'], answer: 0, why: 'La elipsis depende de que el núcleo sea recuperable y único.', en: 'When is this short sentence clear?' },
            { prompt: '«Los alumnos, que llegaron tarde, no entraron.» ¿Cuántos alumnos no entraron?', options: ['Todos.', 'Solo los que llegaron tarde; otros sí entraron.'], answer: 0, why: 'Entre comas: todos llegaron tarde y ninguno entró.', en: 'How many students did not get in?' },
          ] },
        ] },
        { title: 'Completa la conversación', blocks: [
          { kind: 'chat-fill', title: 'Correcciones por chat', lines: [
            { who: 'Sofía', text: 'Nuria, en la carpeta hay carteles y folletos de la fiesta. Escribiste «imprime los de la fiesta».' },
            { who: 'Nuria', text: 'Tienes razón. Mejor: «imprime ___ de la fiesta».', options: ['los carteles', 'los', 'las'], answer: 0, why: 'Carteles y folletos son masculinos plurales: «los de la fiesta» tiene dos candidatos. Hay que nombrar el documento.' },
            { who: 'Sofía', text: 'Y los socios ___ ya pagaron reciben una entrada gratis, ¿no? Solo ellos.', options: ['que', ', que', 'quienes'], answer: 0, why: 'Solo ellos: restrictiva, sin coma y con «que».' },
            { who: 'Nuria', text: 'Sí. Y Laura, ___ hizo las fotos, quiere aparecer en los créditos.', options: ['que', 'la que', 'de que'], answer: 0, why: 'Explicativa entre comas sobre una persona identificada: «Laura, que hizo las fotos, …».' },
            { who: 'Sofía', text: 'Perfecto. En el pie pondremos «Fotografía ___ Laura Gómez».', options: ['de', 'realizada por', 'a'], answer: 1, why: '«Realizada por» marca la autoría sin ambigüedad.' },
            { who: 'Nuria', text: '¿Y las fotos antiguas? ¿Las del año pasado también?' },
            { who: 'Sofía', text: 'No, solo ___ de este año.', options: ['las', 'los', 'la'], answer: 0, why: 'Elipsis clara: «las (fotos) de este año». Acaban de mencionar fotos.' },
          ] },
        ] },
        { title: 'Encuentra el error', blocks: [
          { kind: 'fix', items: [
            { sentence: 'Mi padre que trabaja en un hospital llega tarde.', ok: false, options: ['Mi padre, que trabaja en un hospital, llega tarde.', 'Mi padre, que trabaja en un hospital llega tarde.', 'Mi padre quien trabaja en un hospital llega tarde.'], answer: 0, why: 'Referente único: explicativa entre dos comas.' },
            { sentence: 'Prefiero los vinos locales a los importados.', ok: true, why: 'Correcta: elipsis con artículo y un solo candidato.' },
            { sentence: 'Los empleados quienes llegaron tarde perdieron el tren.', ok: false, options: ['Los empleados que llegaron tarde perdieron el tren.', 'Los empleados, quienes llegaron tarde perdieron el tren.', 'Los empleados los que llegaron tarde perdieron el tren.'], answer: 0, why: 'Restrictiva sin preposición: «que».' },
            { sentence: 'Publicamos el retrato de Marta realizado por Laura.', ok: true, why: 'Correcta: Marta aparece y Laura es la autora.' },
            { sentence: 'Elige la propuesta breve, no extensa.', ok: false, options: ['Elige la propuesta breve, no la extensa.', 'Elige la propuesta breve, no de extensa.', 'Elige la breve propuesta, no extensa.'], answer: 0, why: 'La elipsis conserva el artículo: «la extensa».' },
            { sentence: 'Solo cinco candidatos aprobaron. Los candidatos, que aprobaron, pasan a la entrevista.', ok: false, options: ['Solo cinco candidatos aprobaron. Los candidatos que aprobaron pasan a la entrevista.', 'Solo cinco candidatos aprobaron. Los candidatos, quienes aprobaron, pasan a la entrevista.', 'Solo cinco candidatos aprobaron. Los candidatos que, aprobaron, pasan a la entrevista.'], answer: 0, why: 'Solo una parte: restrictiva, sin comas.' },
          ] },
        ] },
        { title: 'Construye frases', blocks: [
          { kind: 'build', title: 'Ordena las palabras', items: [
            { tiles: ['Publicaremos', 'el', 'retrato', 'de', 'Marta', 'realizado', 'por', 'Laura'], accept: ['Publicaremos el retrato de Marta realizado por Laura'], en: 'We will publish the portrait of Marta taken by Laura.' },
            { tiles: ['Revisen', 'los', 'informes', 'de', 'las', 'visitas'], accept: ['Revisen los informes de las visitas'], en: 'Please review the visit reports.' },
            { tiles: ['Prefiero', 'los', 'productos', 'locales', 'a', 'los', 'importados'], accept: ['Prefiero los productos locales a los importados'], en: 'I prefer local products to imported ones.' },
          ] },
        ] },
        { title: 'Reescribe con precisión', blocks: [
          { kind: 'rewrite', items: [
            { prompt: 'Hay informes y resúmenes. «Revisen los de las visitas.» (Se refiere a los informes.)', instruction: 'Aclara la instrucción.', accept: ['Revisen los informes de las visitas'] },
            { prompt: 'Mi hermano que vive en Lisboa vendrá en Navidad. (Tengo un solo hermano.)', instruction: 'Corrige la puntuación.', accept: ['Mi hermano, que vive en Lisboa, vendrá en Navidad'] },
            { prompt: 'Laura hizo un retrato. En el retrato aparece Marta.', instruction: 'Escribe un pie de foto que empiece por «Retrato de Marta…».', accept: ['Retrato de Marta realizado por Laura', 'Retrato de Marta hecho por Laura', 'Retrato de Marta que hizo Laura', 'Retrato de Marta, realizado por Laura'] },
            { prompt: 'Muchos criticaron a la directora. «Las críticas de la directora fueron duras.»', instruction: 'Elimina la ambigüedad cambiando la preposición.', accept: ['Las críticas a la directora fueron duras', 'Las críticas contra la directora fueron duras'] },
            { prompt: 'Solo algunos socios votaron. Esos socios recibirán el acta.', instruction: 'Una sola frase con una relativa restrictiva.', accept: ['Los socios que votaron recibirán el acta'] },
          ] },
        ] },
        { title: 'Práctica mixta', level: 'medium', coach: 'Antes de elegir, pregúntate qué entenderá quien lee.', blocks: [
          { kind: 'choice', title: 'Precisión en actas, pies de foto y correos', items: [
            { prompt: 'En el trastero hay cajas de fotos y cajas de cables. Trae ___ de fotos, no las otras.', options: ['las', 'los', 'lo'], answer: 0, why: 'El nombre omitido es el mismo en los dos casos y es femenino plural.' },
            { prompt: 'Solo tengo un coche. Mi coche, ___ es muy viejo, todavía funciona.', options: ['quien', 'el que no', 'que'], answer: 2, why: 'El comentario entre comas habla de una cosa única.' },
            { prompt: 'Los inquilinos ___ tengan mascota deberán firmar un anexo. Solo ellos.', options: ['quienes', 'que', 'los cuales'], answer: 1, why: 'Es una relativa sin comas y sin preposición.' },
            { prompt: 'Para hablar del dinero invertido escribimos: «___ inicial fue de diez mil euros».', options: ['El capital', 'La capital', 'Las capitales'], answer: 0, why: 'El significado, no la terminación, decide el artículo.' },
            { prompt: 'Alguien olvidó dos ___ en la sala de reuniones.', options: ['paraguases', 'paraguas', 'paragua'], answer: 1, why: 'Este compuesto no cambia de forma en plural.' },
            { prompt: 'Ernesto salió en el cuadro; lo pintó Vera. Pie de foto: «Retrato de Ernesto ___ Vera».', options: ['sobre', 'a', 'pintado por'], answer: 2, why: 'Hay que indicar quién es el autor sin ambigüedad.' },
            { prompt: 'Nos preocupan las quejas que recibe el gerente. Escribimos: «las quejas ___ gerente».', options: ['del', 'contra el', 'por el'], answer: 1, why: 'Debe quedar claro hacia quién van.' },
            { prompt: 'Hay sillas y mesas nuevas en el almacén. Trae solo ___ nuevas: las otras no.', options: ['las sillas', 'las', 'los'], answer: 0, why: 'Dos nombres posibles del mismo género: la economía confunde.' },
          ] },
        ] },
        { title: 'Completa las frases', level: 'hard', coach: 'Escribe la versión precisa: comas, núcleo y relación con «de».', blocks: [
          { kind: 'rewrite', title: 'Escribe la frase completa', items: [
            { prompt: 'Los pacientes ___ pidieron cita esperarán en la sala B. (restrictiva: solo esos pacientes)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['Los pacientes que pidieron cita esperarán en la sala B'] },
            { prompt: 'Mi jefa, ___, aprobó el presupuesto. (explicativa: ella vive en Bogotá)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['Mi jefa, que vive en Bogotá, aprobó el presupuesto', 'Mi jefa, quien vive en Bogotá, aprobó el presupuesto'] },
            { prompt: 'Hay recibos y contratos en la mesa. Archiva ___ de este mes. (se refiere a los contratos)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['Hay recibos y contratos en la mesa. Archiva los contratos de este mes'] },
            { prompt: 'Para el pie pondremos: «Foto de Dana ___». (Dana aparece; el autor es Julio)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['Para el pie pondremos: «Foto de Dana realizada por Julio»', 'Para el pie pondremos: «Foto de Dana hecha por Julio»', 'Para el pie pondremos: «Foto de Dana tomada por Julio»'] },
            { prompt: 'Prefiero las reuniones presenciales ___ virtuales. (comparación, sin repetir «reuniones»)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['Prefiero las reuniones presenciales a las virtuales'] },
            { prompt: 'La escuela compró ___ para las dos aulas. (dos: lavaplatos)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['La escuela compró dos lavaplatos para las dos aulas'] },
          ] },
        ] },
        { title: 'Desafío', level: 'hard', coach: '¿Se entiende una sola cosa? Revisa comas, relativos y núcleos.', blocks: [
          { kind: 'fix', title: '¿Bien o mal? Corrige los errores', items: [
            { sentence: 'Los socios, que pagan una cuota anual, pueden usar la sala. (Todos pagan.)', ok: true, why: 'Correcta: el comentario entre comas se atribuye a todo el grupo.' },
            { sentence: 'Mi padre quien está jubilado cuida a sus nietos.', ok: false, options: ['Mi padre, que está jubilado, cuida a sus nietos.', 'Mi padre, cual está jubilado, cuida a sus nietos.', 'Mi padre, quien que está jubilado, cuida a sus nietos.'], answer: 0, why: 'El referente es único: la información es un comentario y necesita aislarse.' },
            { sentence: 'El director pidió un orden por escrito para cerrar la sala.', ok: false, options: ['El director pidió unos orden por escrito para cerrar la sala.', 'El director pidió una orden por escrito para cerrar la sala.', 'El director pidió la orden de lista por escrito para cerrar la sala.'], answer: 1, why: 'Aquí es un mandato, no una secuencia: cambia el género.' },
            { sentence: 'Entrevistamos a dos clubes del barrio y recibimos sus currículos.', ok: true, why: 'Correcta: «clubes» y «currículos» son plurales recomendados.' },
            { sentence: 'Prefiero el horario de tarde a la de mañana.', ok: false, options: ['Prefiero el horario de tarde que de mañana.', 'Prefiero el horario de tarde a lo de mañana.', 'Prefiero el horario de tarde al de mañana.'], answer: 2, why: 'La segunda opción va con «a» y la elipsis concuerda con el nombre omitido.' },
            { sentence: 'Los clientes quienes pagaron en efectivo reciben un descuento. (Solo ellos.)', ok: false, options: ['Los clientes, quienes pagaron en efectivo, reciben un descuento.', 'Los clientes que pagaron en efectivo reciben un descuento.', 'Los clientes cuales pagaron en efectivo reciben un descuento.'], answer: 1, why: 'En una relativa sin comas ni preposición se usa otro relativo.' },
          ] },
        ] },
      ],
    },
    {
      id: 'escuchar', label: 'Escuchar', icon: '🎧', mascot: '/brand/mascot/seated.webp',
      title: 'La aclaración de la autora', coach: 'Primero escucha sin leer.',
      steps: [
        { title: 'La aclaración de la autora', blocks: [
          { kind: 'guide', text: { teacher: 'Primera escucha para la idea general. En la segunda, el alumno anota las tres decisiones de la autora: qué nombre repite, qué relativa mantiene y cómo aclara el retrato.', self: 'Escucha una vez para la idea general. En la segunda, anota las tres decisiones de la autora. Puedes bajar la velocidad.' } },
          { kind: 'listen', title: 'Nuria responde a Sofía', channel: 'NOTA DE VOZ · BOLETÍN DE LA ASOCIACIÓN', src: '/audio/grammar-classroom/116.mp3',
            before: 'Nuria, la autora de la nota, responde a las preguntas de la editora. ¿Qué crees que va a cambiar y qué va a mantener?',
            gist: { prompt: '¿Qué busca Nuria con sus correcciones?', options: ['Un boletín breve en el que nadie tenga que adivinar a qué se refiere.', 'Un boletín más largo y formal.', 'Eliminar todas las expresiones breves.'], answer: 0, why: '«Mi objetivo es que el boletín sea breve, pero que nadie tenga que adivinar qué documento o persona estamos mencionando».', en: 'What is Nuria aiming for with her corrections?' },
            details: [
              { prompt: '¿Qué quería decir con «los de las visitas»?', options: ['Los resúmenes.', 'Los informes.', 'Las imágenes.'], answer: 1, why: '«Quería decir los informes, no los resúmenes».', en: 'What did she mean by “los de las visitas”?' },
              { prompt: '¿Por qué va a repetir el nombre?', options: ['Porque los dos documentos aparecen en la carpeta.', 'Porque la editora lo exige siempre.', 'Porque el boletín es formal.'], answer: 0, why: '«Voy a repetir el nombre porque ambos aparecen en la carpeta».', en: 'Why is she going to repeat the noun?' },
              { prompt: '¿Por qué mantiene la relativa sin comas?', options: ['Porque no todos los voluntarios trabajan los sábados.', 'Porque todos trabajan los sábados.', 'Porque las comas son incorrectas.'], answer: 0, why: '«No todos tienen ese horario, así que prefiero mantener la relativa sin comas».', en: 'Why does she keep the relative clause without commas?' },
              { prompt: '¿Quién aparece en la foto?', options: ['Laura.', 'Marta.', 'La autora.'], answer: 1, why: '«La persona que aparece en la foto es Marta».', en: 'Who appears in the photo?' },
              { prompt: '¿Por qué acepta la elipsis «las del año pasado»?', options: ['Porque el nombre se recupera bien.', 'Porque son imágenes nuevas.', 'Porque no quiere repetir «retrato».'], answer: 0, why: '«En ese caso creo que el nombre se recupera bien».', en: 'Why does she accept leaving out the noun in “las del año pasado”?' },
            ],
            transcript: 'Hola, gracias por revisar la nota. Con «[[los de las visitas|blue]]» quería decir los informes, no los resúmenes. Voy a repetir el nombre porque ambos aparecen en la carpeta. Sobre las copias, solo deben recibirlas los voluntarios [[que trabajan los sábados|orange]]. No todos tienen ese horario, así que prefiero mantener la relativa sin comas. El retrato es obra de Laura, aunque la persona que aparece en la foto es Marta. Podemos escribir «el retrato de Marta [[realizado por Laura|violet]]». También hay unas imágenes antiguas, [[las del año pasado|blue]], que no quiero incluir. En ese caso creo que el nombre se recupera bien. Mi objetivo es que el boletín sea breve, pero que nadie tenga que adivinar qué documento o persona estamos mencionando.',
            reply: { teacher: 'El alumno responde como Sofía: confirma los tres cambios y propone uno más para otra frase del boletín, justificando la decisión.', self: 'Responde a Nuria como si fueras Sofía: confirma los tres cambios y explica, con tus palabras, por qué «las del año pasado» sí funciona.' } },
        ] },
      ],
    },
    {
      id: 'conversar', label: 'Conversar', icon: '💬', mascot: '/brand/mascot/speaking.webp',
      title: 'Malentendidos y precisión', coach: '¿Lo entendería alguien que no estaba allí?',
      steps: [
        { title: 'Malentendidos y precisión', blocks: [
          { kind: 'guide', text: { teacher: 'No hace falta usar todas las preguntas. Cuando el alumno use una elipsis o una relativa, interpreta mal a propósito para que tenga que precisar.', self: 'Responde cada pregunta en voz alta, como en una conversación. Después revisa: ¿alguna frase admite dos lecturas?' } },
          { kind: 'talk', cards: [
            { q: '¿Recuerdas un correo o un mensaje que entendiste mal por una expresión ambigua?', followUps: ['¿Qué consecuencias tuvo?', '¿Cómo se aclaró?', '¿Quién tenía la culpa: quien escribió o quien leyó?'], phrases: ['El mensaje decía «[[los de|blue]]…» y había dos…', 'Pensé que…, pero en realidad…', 'Habría bastado con…'], hint: 'Explica qué dos lecturas tenía la frase y cuál era la intención.', example: 'Mi jefa me escribió «manda los de marzo». Había facturas y presupuestos de marzo. Mandé los presupuestos, pero quería las facturas. Habría bastado con repetir el nombre.', next: 'Ahora pensemos en grupos de personas.', teacher: 'Si la anécdota es corta, tu alumno reescribe el mensaje original con precisión.' },
            { q: 'En tu trabajo o en tus estudios, ¿hay instrucciones que se aplican solo a una parte del grupo? ¿Cómo se comunican?', followUps: ['¿Alguna vez alguien se sintió incluido por error?', '¿Cómo lo dirías por escrito?', '¿Y si fuera para todos?'], phrases: ['Los empleados [[que tienen hijos|orange]]…', 'Los alumnos, [[que ya conocen el sistema|teal]],…', 'Solo los que…'], hint: 'Practica las dos versiones: sin comas (una parte) y con comas (todos).', example: 'En mi empresa, los empleados que trabajan desde casa reciben un teléfono de empresa. No todos: solo ese grupo. Si dijéramos «los empleados, que trabajan desde casa», parecería que todos lo hacen.', next: 'Hablemos de autoría.' },
            { q: 'Si tuvieras que poner un pie de foto a tu imagen favorita, ¿cómo lo escribirías para que se entienda quién la hizo y quién aparece?', followUps: ['¿Quién la sacó?', '¿Dónde y cuándo?', '¿Cómo lo dirías en menos de diez palabras?'], phrases: ['Foto de… [[tomada por|violet]]…', 'Retrato de… [[realizado por|violet]]…', 'Imagen [[en la que aparece|violet]]…'], hint: 'Separa la persona representada y la autoría: «de» + persona retratada, «por» + autor.', example: 'Mi foto favorita es una de mis abuelos en la playa. Escribiría: «Mis abuelos en Mar del Plata, 1975. Foto tomada por mi tío Julio».', next: 'Ahora, sobre la brevedad.' },
            { q: '¿Prefieres escribir mensajes breves o completos? ¿Depende de la persona?', followUps: ['¿Con quién puedes ser muy breve?', '¿Con quién necesitas más precisión?', '¿Qué te molesta en los mensajes de otros?'], phrases: ['Con mis compañeros puedo decir «[[el de siempre|blue]]»…', 'Con un cliente prefiero…', 'Repito el nombre cuando…'], hint: 'Relaciona la brevedad con el contexto compartido: cuanto más saben los dos, más puedes omitir.', example: 'Con mi pareja soy muy breve: «¿Compraste el de siempre?» y los dos sabemos qué es. Con clientes repito todo, porque no compartimos el mismo contexto.', next: 'Ahora piensa en los titulares.' },
            { q: 'Piensa en un titular o un cartel ambiguo que hayas visto. ¿Qué entendiste primero?', followUps: ['¿Era un error o un juego?', '¿Cómo lo reescribirías?', '¿Por qué crees que lo escribieron así?'], phrases: ['El titular decía «[[la crítica de|violet]]…»', 'Se podía entender como… o como…', 'Yo escribiría…'], hint: 'Si no recuerdas uno, inventa uno con «de»: «La foto de Laura», «El regalo de mi madre».', example: 'Vi un cartel: «Venta de ropa de niños usada». No sabía si los niños o la ropa estaban usados. Yo escribiría: «Venta de ropa usada para niños».', next: 'Para terminar, una reflexión.' },
            { q: '¿Crees que escribir con precisión es una cuestión de gramática o de respeto por el lector?', followUps: ['¿Has cambiado tu forma de escribir con los años?', '¿Qué consejo darías a alguien que escribe correos de trabajo?', '¿Cuándo la ambigüedad es útil?'], phrases: ['Para mí, es sobre todo…', 'Quien escribe debe…', 'A veces la ambigüedad sirve para…'], hint: 'Da una opinión y justifícala con un ejemplo de la clase o de tu vida.', example: 'Creo que es respeto. Si escribo «revisen los de las visitas» y hay dos posibilidades, obligo al lector a adivinar. Prefiero escribir dos palabras más y ahorrar tiempo a todos.' },
          ], swap: { teacher: 'Al final, cambien los papeles: el profesor dice frases con elipsis o con «de» ambiguas y el alumno pregunta «¿Cuáles?», «¿Todos?» o «¿Quién lo hizo?».', self: 'Busca en tus correos o mensajes una frase ambigua (tuya o de otra persona) y reescríbela con precisión.' } },
        ] },
      ],
    },
    {
      id: 'escribir', label: 'Escribir', icon: '✍', mascot: '/autoestudio/mascot/writing.webp',
      title: 'Una nota editorial', coach: 'Justifica cada cambio.',
      steps: [
        { title: 'Una nota editorial', blocks: [
          { kind: 'guide', text: { teacher: 'Puede escribir en clase o como tarea. Usen la revisión automática y después lean juntos cada justificación: ¿explica realmente por qué la versión original era ambigua?', self: 'Escribe tu nota y toca «Revisar mi texto». Después comprueba que cada cambio tenga una razón clara.' } },
          { kind: 'write', title: 'Correcciones para el boletín', situation: 'Eres editor del boletín de tu asociación, tu empresa o tu escuela. Recibes un texto con expresiones ambiguas y escribes a la autora qué corregir y por qué.', task: [
            'Señala una **elipsis ambigua** y propón repetir o especificar el nombre.',
            'Comenta una relativa: ¿debe ir **con comas o sin comas**? Explica qué cambia en el alcance.',
            'Aclara una **relación con «de»** (autor, tema, persona representada).',
            'Indica una **elipsis que sí funciona** y explica por qué la conservas.',
          ], starters: ['Conviene repetir…, porque…', 'Mantendría… sin comas: …', 'Con comas, el mensaje…', 'En el pie de foto escribiría…', 'Podemos conservar…, porque…'],
            words: ['referente', 'candidato', 'alcance', 'selecciona', 'se atribuye', 'realizado por', 'en el que aparece', 'se recupera'],
            model: 'Conviene repetir «[[informes de las visitas|violet]]» porque también hay resúmenes en la carpeta y «los de las visitas» admite dos referentes. Mantendría «los voluntarios [[que trabajan los sábados|orange]]» sin comas: solo ese grupo recibirá las copias. Con comas, el mensaje atribuiría el horario a todos los voluntarios. En el pie de foto escribiría «retrato de Marta [[realizado por Laura|violet]]» para distinguir a la persona representada de la autora. Podemos conservar «[[las del año pasado|blue]]» después de mencionar las imágenes, porque en ese contexto el nombre se recupera sin dificultad.',
            minWords: 100 },
        ] },
      ],
    },
    {
      id: 'cerrar', label: 'Cerrar', icon: '✓', mascot: '/brand/mascot/standing.webp',
      title: 'Lo esencial', coach: '¿Qué te llevas hoy?',
      steps: [
        { title: 'Lo esencial', blocks: [
          { kind: 'recap', items: [
            { tone: 'blue', label: 'ELIPSIS', formula: 'artículo + Ø + complemento', example: 'Prefiero las del año pasado.', caption: 'Solo si hay un único nombre posible.', en: 'Leave the noun out only when just one noun can be recovered.' },
            { tone: 'orange', label: 'RESTRICTIVO', formula: 'nombre + que… (sin comas)', example: 'Los voluntarios que trabajan los sábados…', caption: 'Selecciona una parte.', en: 'No commas: it picks out part of the group.' },
            { tone: 'teal', label: 'EXPLICATIVO', formula: 'nombre, que…,', example: 'Laura, que es nuestra fotógrafa, …', caption: 'Comenta sobre todos.', en: 'Between commas: it comments on the whole group.' },
            { tone: 'violet', label: 'RELACIÓN EXPLÍCITA', formula: 'de → realizado por / sobre / a', example: 'el retrato de Marta realizado por Laura', caption: 'Cuando «de» no basta.', en: 'When “de” is not enough, say who did what.' },
          ] },
          { kind: 'tip', icon: '🔑', title: 'Tres preguntas antes de enviar · Three questions before you send', text: '¿Hay **un solo nombre** detrás de cada elipsis? ¿El dato se aplica a **todos** o a **una parte**? ¿Cada «de» deja clara la **relación**?', en: 'Is there only one possible noun behind each omitted noun? Does the added information apply to everyone or to part of the group? Does every “de” make the relationship clear?' },
        ] },
        { title: 'Desafío final', mascot: '/brand/mascot/kneeling.webp', blocks: [
          { kind: 'choice', title: 'Cuatro frases, sin ayuda', items: [
            { prompt: 'Solo los estudiantes que entregaron el trabajo aprueban. ¿Qué frase lo dice?', options: ['Los estudiantes, que entregaron el trabajo, aprueban.', 'Los estudiantes que entregaron el trabajo aprueban.'], answer: 1, why: 'Restrictiva: selecciona una parte, sin comas.', en: 'Only the students who handed in the work pass. Which sentence says so?' },
            { prompt: 'Hay facturas y recibos de enero. ¿Qué instrucción es precisa?', options: ['Archiva los de enero.', 'Archiva los recibos de enero.'], answer: 1, why: 'Dos candidatos masculinos plurales: hay que nombrar el documento.', en: 'There are invoices and receipts from January. Which instruction is precise?' },
            { prompt: 'Goya pintó a la duquesa. ¿Qué frase es precisa?', options: ['El retrato de Goya.', 'El retrato de la duquesa pintado por Goya.', 'El retrato de la duquesa de Goya.'], answer: 1, why: '«De la duquesa» = persona retratada; «pintado por» = autor.', en: 'Goya painted the duchess. Which phrase is precise?' },
            { prompt: 'Solo tengo una abuela. ¿Qué frase es correcta?', options: ['Mi abuela que vive en Cádiz cumple noventa años.', 'Mi abuela, que vive en Cádiz, cumple noventa años.', 'Mi abuela quien vive en Cádiz cumple noventa años.'], answer: 1, why: 'Referente único: explicativa entre comas.' },
          ] },
        ] },
        { title: 'Tus errores y repaso', blocks: [
          { kind: 'review' },
          { kind: 'restart' },
          { kind: 'teacher', text: 'Pregunta de cierre: «¿Cuándo repetir un nombre mejora la precisión?». Respuesta esperada: cuando el contexto deja más de un nombre posible detrás de la elipsis. Pide al alumno un ejemplo de su propia escritura.' },
        ] },
      ],
    },
  ],
};
