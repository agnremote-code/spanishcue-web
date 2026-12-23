import type { LiveLesson } from '../types';

/**
 * Lesson 550 · A2 · Todos los pronombres juntos: el gran mix (course unit G250, extension requested
 * by the owner on 2026-12-02; studied after G071, right after the possessives extension G241).
 * A review class that puts every pronoun family of A1–A2 side by side and explains why learners mix
 * them up: one master table (sujeto, OD, OI, reflexivo, tras preposición, posesivo), a decision path
 * (¿quién hace? ¿qué? ¿a quién? ¿a sí mismo?), two pronouns (OI + OD, le → se), placement (before the
 * conjugated verb, attached to infinitive, gerund and affirmative imperative), reflexive vs
 * non-reflexive, prepositional pronouns (mí, ti, vos, conmigo, contigo), possessive and demonstrative
 * pronouns, relatives and interrogatives, and an intro to verbs that change meaning with «se»
 * (ir/irse, dormir/dormirse, acordar/acordarse de, quedar/quedarse, llevar/llevarse).
 * Scene: Sofía, from Bogotá, moves into a flat in Buenos Aires with Nico, who speaks with vos.
 * Instructions use tú; vos appears in every pronoun table (owner rule 2026-12-01) and in Nico's lines.
 * Listening (Nico's voice message) is recorded with Ale's cloned voice (docs/voz-ale).
 */
export const lesson: LiveLesson = {
  id: 550,
  level: 'A2',
  title: 'Todos los pronombres juntos: el gran mix',
  subtitle: 'Sujeto, objeto directo e indirecto, reflexivos, «se lo», «conmigo», «el mío», «que» y «dónde» en una sola clase, con el porqué de cada confusión y vos en todas las tablas.',
  legend: [
    { tone: 'teal', label: 'QUIÉN · yo, vos, a mí, conmigo (subject and after prepositions)' },
    { tone: 'orange', label: 'OBJETOS · lo, la, le, se lo (direct and indirect objects)' },
    { tone: 'violet', label: 'REFLEXIVOS · me levanto, irse (reflexive and pronominal verbs)' },
    { tone: 'blue', label: 'OTROS · el mío, este, que, dónde (possessive, demonstrative, relative, question words)' },
  ],
  optionNotes: {
    'le lo': 'Dos pronombres de tercera persona no van juntos como «le lo»: **le** cambia a **se**. Se lo doy.',
    'les los': '«Les» delante de «los» cambia a **se**: se los doy.',
    'con mí': 'Con «con» se dice **conmigo**: ven conmigo.',
    'con ti': 'Con «con» se dice **contigo**: voy contigo.',
    'para yo': 'Después de preposición no va «yo»: **para mí**.',
    'el mi': 'Con artículo va la forma larga: **el mío**. «Mi» va solo delante del nombre: mi libro.',
  },
  stages: [
    {
      id: 'entender', label: 'Entender', icon: '✎', mascot: '/brand/mascot/pointing.webp',
      title: '¿Por qué los pronombres son un lío?', coach: 'Una tabla, cuatro preguntas. One table, four questions.',
      steps: [
        { title: 'La mudanza de Sofía · Sofía’s move', blocks: [
          { kind: 'lead', text: 'Sofía es de Bogotá y hoy se muda a un departamento en Buenos Aires. Comparte el piso con Nico, un chico argentino que habla de **vos**. Entre cajas, llaves y regalos, los dos usan pronombres todo el tiempo: «¿Esta caja es **tuya**?», «**Te la** llevo yo», «**Me** voy a dormir», «Vení **conmigo**». Hoy juntas **todos los pronombres** que ya conoces y aprendes a elegir el correcto sin dudar.', en: 'Sofía is from Bogotá and today she is moving into a flat in Buenos Aires. She shares it with Nico, an Argentine guy who speaks with vos. Between boxes, keys and presents, they both use pronouns all the time. Today you put together all the pronouns you already know and learn to choose the right one without hesitating.' },
          { kind: 'tip', icon: '🌀', title: '¿Por qué todos se confunden? · Why does everyone mix them up?', text: 'No es tu culpa: es el sistema. **1)** La misma palabra hace trabajos distintos: «**me**» es objeto directo (me ve), indirecto (me da) y reflexivo (me lavo). **2)** «**Se**» tiene tres trabajos: reflexivo (se ducha), «se» en lugar de «le» (se lo doy) y verbos que cambian (se va). **3)** En español el pronombre va **antes** del verbo («lo veo»), y en inglés después («I see it»). **4)** En inglés el sujeto es obligatorio; en español casi siempre desaparece: «Es caro», no «Ello es caro». **5)** «Lo/la» miran el género de la cosa; «le» no. La solución: hacerte **cuatro preguntas**.', en: 'It is not your fault: it is the system. 1) The same word does different jobs: “me” is direct object, indirect object and reflexive. 2) “Se” has three jobs: reflexive, “se” instead of “le”, and verbs that change meaning. 3) In Spanish the pronoun goes before the verb, in English after it. 4) English needs a subject; Spanish usually drops it. 5) “Lo/la” follow the gender of the thing; “le” does not. The solution: ask yourself four questions.' },
          { kind: 'guide', text: { teacher: 'Tú lees las cuatro frases y tu alumno dice qué pregunta responde cada pronombre marcado: ¿quién?, ¿qué?, ¿a quién? o ¿a sí mismo?', self: 'Lee las cuatro frases en voz alta. ¿Qué pregunta responde cada pronombre marcado: ¿quién?, ¿qué?, ¿a quién? o ¿a sí mismo? (Which question does each marked pronoun answer?)' } },
          { kind: 'compare', title: 'Cuatro preguntas, cuatro familias · Four questions, four families', columns: [
            { tone: 'teal', label: '¿QUIÉN LO HACE?', sentence: '[[Yo|teal]] cargo las cajas y [[vos|teal]] abrís la puerta.', idea: 'Sujeto: yo, tú, vos, usted, él, ella… Casi siempre se omite.', en: 'I carry the boxes and you open the door.' },
            { tone: 'orange', label: '¿QUÉ? ¿A QUIÉN?', sentence: '¿La lámpara? [[La|orange]] traigo yo. [[Le|orange]] doy la llave a Nico.', idea: 'Objeto directo (lo, la) e indirecto (le, les).', en: 'The lamp? I’ll bring it. I give Nico the key.' },
            { tone: 'violet', label: '¿A SÍ MISMO?', sentence: 'Sofía [[se|violet]] ducha y [[se|violet]] va.', idea: 'Reflexivos y verbos con «se»: me, te, se, nos, os.', en: 'Sofía has a shower and leaves.' },
          ] },
          { kind: 'table', title: 'El camino para elegir · The path to choose', head: ['Pregunta, en este orden', 'Si la respuesta es sí'], rows: [
            ['1. ¿Es la persona que hace la acción?', 'Pronombre sujeto (yo, tú, vos, él…), pero casi siempre lo omites: «Cargo las cajas».'],
            ['2. ¿Va después de una preposición (a, para, con, de, sin…)?', 'Pronombre tónico: mí, ti, vos, él, ella, nosotros… Con «con»: conmigo, contigo.'],
            ['3. ¿La acción vuelve a la misma persona que la hace?', 'Reflexivo: me, te, se, nos, os. «Me lavo», «Se ducha».'],
            ['4. ¿Responde a «¿qué?» o «¿a quién?» sin preposición en el pronombre?', '«¿Qué?» → objeto directo: lo, la, los, las. «¿A quién? / ¿para quién?» → objeto indirecto: le, les.'],
          ], note: 'Si la respuesta es no, pasa a la pregunta siguiente. Si ninguna encaja, quizás es un posesivo (el mío), un demostrativo (este) o un relativo (que).' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: '«Sofía **se** levanta temprano». ¿Qué pregunta responde «se»?', options: ['¿A sí mismo? (reflexivo)', '¿Qué? (objeto directo)', '¿Quién lo hace? (sujeto)'], answer: 0, why: 'Sofía se levanta a sí misma: es reflexivo.', en: '“Sofía gets up early.” Which question does “se” answer?' },
            { prompt: '«¿Las llaves? **Las** tengo yo». ¿Qué es «las»?', options: ['Objeto indirecto.', 'Objeto directo.', 'Sujeto.'], answer: 1, why: '¿Qué tengo? Las llaves → las: objeto directo, femenino plural.', en: '“The keys? I’ve got them.” What is “las”?' },
          ] },
        ] },
        { title: 'La gran tabla · The master table', mascot: '/brand/mascot/studying.webp', coach: 'Todos los pronombres en una tabla.', blocks: [
          { kind: 'table', title: 'Todos los pronombres personales · Every personal pronoun', head: ['Sujeto', 'Objeto directo', 'Objeto indirecto', 'Reflexivo'], rows: [
            ['[[yo|teal]]', '[[me|orange]]', '[[me|orange]]', '[[me|violet]]'],
            ['[[tú|teal]]', '[[te|orange]]', '[[te|orange]]', '[[te|violet]]'],
            ['[[vos|teal]]', '[[te|orange]]', '[[te|orange]]', '[[te|violet]]'],
            ['[[usted|teal]]', '[[lo|orange]] · [[la|orange]]', '[[le|orange]] (se)', '[[se|violet]]'],
            ['[[él|teal]] · [[ella|teal]]', '[[lo|orange]] · [[la|orange]]', '[[le|orange]] (se)', '[[se|violet]]'],
            ['[[nosotros|teal]] · nosotras', '[[nos|orange]]', '[[nos|orange]]', '[[nos|violet]]'],
            ['[[vosotros|teal]] · vosotras', '[[os|orange]]', '[[os|orange]]', '[[os|violet]]'],
            ['[[ustedes|teal]]', '[[los|orange]] · [[las|orange]]', '[[les|orange]] (se)', '[[se|violet]]'],
            ['[[ellos|teal]] · [[ellas|teal]]', '[[los|orange]] · [[las|orange]]', '[[les|orange]] (se)', '[[se|violet]]'],
          ], note: 'Mira las columnas del medio: en **yo, tú, vos, nosotros y vosotros** la forma es la misma para directo, indirecto y reflexivo (me, te, nos, os). Solo la **tercera persona** cambia: lo/la, le, se. Por eso los errores casi siempre están en la tercera persona. **Vos** usa los mismos pronombres que tú (te, el tuyo); solo cambia después de preposición: «a vos», «con vos».' },
          { kind: 'table', title: 'Después de preposición y posesivos', head: ['Sujeto', 'Tras preposición', 'Posesivo (pronombre)'], rows: [
            ['[[yo|teal]]', '[[mí|teal]] · [[conmigo|teal]]', '[[el mío|blue]] · la mía'],
            ['[[tú|teal]]', '[[ti|teal]] · [[contigo|teal]]', '[[el tuyo|blue]] · la tuya'],
            ['[[vos|teal]]', '[[vos|teal]] · [[con vos|teal]]', '[[el tuyo|blue]] · la tuya'],
            ['[[usted|teal]]', '[[usted|teal]]', '[[el suyo|blue]] · la suya'],
            ['[[él|teal]] · [[ella|teal]]', '[[él|teal]] · [[ella|teal]]', '[[el suyo|blue]] · la suya'],
            ['[[nosotros|teal]] · nosotras', '[[nosotros|teal]] · nosotras', '[[el nuestro|blue]] · la nuestra'],
            ['[[vosotros|teal]] · vosotras', '[[vosotros|teal]] · vosotras', '[[el vuestro|blue]] · la vuestra'],
            ['[[ustedes|teal]]', '[[ustedes|teal]]', '[[el suyo|blue]] · la suya'],
            ['[[ellos|teal]] · [[ellas|teal]]', '[[ellos|teal]] · [[ellas|teal]]', '[[el suyo|blue]] · la suya'],
          ], note: 'Después de preposición solo cambian **yo → mí** y **tú → ti**, más las formas especiales **conmigo** y **contigo**. El posesivo pronombre va con artículo y concuerda con la cosa: el mío, la mía, los míos, las mías.' },
          { kind: 'tip', icon: '🧉', title: 'Vos y sus pronombres · Vos and its pronouns', text: 'Con **vos** cambia el verbo, pero los pronombres son casi los de «tú»: «**Vos te** levantás temprano», «**Te** llamo mañana», «¿Este libro es **tuyo**?». La diferencia está después de preposición: «Esto es para **vos**», «Voy **con vos**», «**A vos te** gusta el mate». Nunca «a ti» con vos ni «contigo» en una frase con vos.', en: 'With vos the verb changes, but the pronouns are almost the same as with tú: te, tuyo. The difference is after a preposition: “para vos”, “con vos”, “a vos te gusta”.' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'Nico habla de vos: «Este regalo es para ___».', options: ['vos', 'ti', 'te'], answer: 0, why: 'Con vos, después de preposición: para vos.', en: 'Nico uses vos: “This present is for you.”' },
            { prompt: '¿En qué persona son iguales el objeto directo, el indirecto y el reflexivo?', options: ['En él / ella.', 'En yo (me).', 'En ellos (los, les, se).'], answer: 1, why: 'Me ve, me da, me lavo: siempre «me».', en: 'In which person are the direct object, indirect object and reflexive the same?' },
          ] },
        ] },
        { title: 'Sujeto: casi siempre invisible · The subject: almost always invisible', mascot: '/brand/mascot/speaking.webp', coach: 'Vivo en Buenos Aires. (Yo) vivo.', blocks: [
          { kind: 'concept', tone: 'teal', label: 'PRONOMBRE SUJETO', question: '¿Cuándo digo «yo», «vos» o «ella»?', en: 'When do I say “yo”, “vos” or “ella”?', formula: ['verbo solo → Vivo en Buenos Aires.', 'contraste → Yo cocino y vos lavás.', 'para aclarar → Ella es de Bogotá; él, de Rosario.'],
            meaning: 'El verbo ya dice quién es la persona: **vivo** = yo, **vivís** = vos. Por eso el pronombre sujeto se **omite** casi siempre. Lo usas para **contrastar** dos personas, para **aclarar** cuando la forma del verbo sirve para dos personas (él / ella / usted) o para dar énfasis. Para cosas y animales no hay pronombre sujeto: «¿La mesa? **Es** nueva» (no «Ella es nueva», ni «Eso es nueva»).',
            examples: [
              { es: 'Llegué ayer y hoy [[empiezo|teal]] a trabajar.', en: 'I arrived yesterday and today I start work.' },
              { es: '[[Yo|teal]] pongo los platos y [[vos|teal]] ponés los vasos.', en: 'I put out the plates and you put out the glasses.' },
              { es: '—¿Y la heladera? —[[Funciona|teal]] muy bien.', en: '“And the fridge?” “It works very well.”' },
            ],
            note: 'Repetir «yo» en cada frase suena insistente o enfadado: «Yo llegué ayer, yo busqué piso, yo…». Úsalo solo cuando aporta algo.' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'Lo más natural: «¿De dónde eres? —___ de Bogotá».', options: ['Soy', 'Yo soy yo', 'Ella soy'], answer: 0, why: 'El verbo ya dice «yo»: Soy de Bogotá.', en: 'The most natural: “Where are you from?” “I’m from Bogotá.”' },
            { prompt: '«¿El departamento? ___ muy luminoso».', options: ['Él es', 'Es', 'Lo es'], answer: 1, why: 'Para cosas no se usa pronombre sujeto: Es muy luminoso.', en: '“The flat? It’s very bright.”' },
          ] },
        ] },
        { title: 'Directo o indirecto · Direct or indirect', mascot: '/brand/mascot/standing.webp', coach: '¿Qué? → lo, la. ¿A quién? → le.', blocks: [
          { kind: 'concept', tone: 'orange', label: 'OBJETO DIRECTO', question: '¿Cómo reemplazo la cosa o la persona que recibe la acción?', en: 'How do I replace the thing or person that receives the action?', formula: ['¿Qué? / ¿A quién? (directo) → lo, la, los, las', 'masculino → lo · femenino → la', 'plural → los · las'],
            meaning: 'El objeto directo responde a **¿qué?** (o «¿a quién?» con verbos como ver, llamar, conocer). En tercera persona **mira el género y el número**: el sofá → **lo**, la lámpara → **la**, los libros → **los**, las cajas → **las**. Con personas pasa igual: «¿A Nico? **Lo** conozco», «¿A Sofía? **La** llamo mañana». Con usted: «**Lo** espero» (a un hombre), «**La** espero» (a una mujer).',
            examples: [
              { es: '—¿Dónde está el sofá? —[[Lo|orange]] dejé en el salón.', en: '“Where’s the sofa?” “I left it in the living room.”' },
              { es: '—¿Y las cajas de libros? —[[Las|orange]] subió Nico.', en: '“And the boxes of books?” “Nico took them up.”' },
              { es: '—¿Conocés a mi hermana? —Sí, [[la|orange]] conocí en tu cumpleaños.', en: '“Do you know my sister?” “Yes, I met her at your birthday.”' },
            ],
            note: '**Lo** también reemplaza una idea completa: «¿Sabés que mañana hay paro de colectivos? —Sí, **lo** sé».' },
          { kind: 'concept', tone: 'orange', label: 'OBJETO INDIRECTO', question: '¿Cómo digo a quién o para quién es algo?', en: 'How do I say to whom or for whom something is?', formula: ['¿A quién? / ¿Para quién? → le, les', 'le = a él, a ella, a usted', 'les = a ellos, a ellas, a ustedes'],
            meaning: 'El objeto indirecto es la persona que **recibe** algo o a quien le pasa algo: dar, decir, mandar, regalar, prestar, preguntar, explicar. **Le** no cambia con el género: «**Le** doy la llave a Nico» y «**Le** doy la llave a Sofía». Es muy normal decir los dos: el pronombre y la persona: «**Le** escribo **a mi madre**». No es una repetición incorrecta: en español se usa así.',
            examples: [
              { es: '[[Le|orange]] presto mi taladro al vecino.', en: 'I lend my drill to the neighbour.' },
              { es: 'Sofía [[les|orange]] manda fotos a sus padres.', en: 'Sofía sends photos to her parents.' },
              { es: 'Nico [[me|orange]] explicó cómo funciona el calefón.', en: 'Nico explained to me how the water heater works.' },
            ],
            note: 'Con **gustar, encantar, interesar, doler** la persona es indirecta: «**Le** gusta el barrio», «**Me** duele la espalda» (no «lo gusta», no «yo gusto»).' },
          { kind: 'table', title: '¿Lo o le? · Lo or le?', head: ['Frase completa', 'Pregunta', 'Con pronombre'], rows: [
            ['Veo **a Nico**.', '¿A quién veo? (directo)', '[[Lo|orange]] veo.'],
            ['Llamo **a Sofía**.', '¿A quién llamo? (directo)', '[[La|orange]] llamo.'],
            ['Doy un regalo **a Nico**.', '¿A quién doy algo? (indirecto)', '[[Le|orange]] doy un regalo.'],
            ['Escribo un mensaje **a Sofía**.', '¿A quién escribo algo? (indirecto)', '[[Le|orange]] escribo un mensaje.'],
            ['Compro **las sillas**.', '¿Qué compro? (directo)', '[[Las|orange]] compro.'],
          ], note: 'Truco: si en la frase ya hay una «cosa» que se da, se dice o se manda, la persona es **indirecta** (le). Si la persona es lo único que recibe la acción, es **directa** (lo, la).' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: '¿La mesa nueva? Sofía ___ compró ayer.', options: ['la', 'le', 'lo'], answer: 0, why: '¿Qué compró? La mesa: femenino → la.', en: 'The new table? Sofía bought it yesterday.' },
            { prompt: 'Nico ___ dice la clave del wifi a Sofía.', options: ['la', 'le', 'lo'], answer: 1, why: 'Dice algo (la clave) a una persona: indirecto → le.', en: 'Nico tells Sofía the wifi password.' },
            { prompt: 'A Sofía ___ encanta el barrio.', options: ['la', 'le', 'se'], answer: 1, why: 'Con encantar la persona es indirecta: le encanta.', en: 'Sofía loves the neighbourhood.' },
          ] },
        ] },
        { title: 'Dos pronombres juntos · Two pronouns together', mascot: '/brand/mascot/kneeling.webp', coach: 'Primero a quién, después qué.', blocks: [
          { kind: 'concept', tone: 'orange', label: 'DOS PRONOMBRES', question: '¿En qué orden van «me» y «lo»? ¿Por qué «se lo»?', en: 'In what order do “me” and “lo” go? Why “se lo”?', formula: ['indirecto + directo → me lo, te la, nos los', 'le / les + lo, la, los, las → se lo, se la, se los, se las', 'nunca «le lo» ni «les las»'],
            meaning: 'Cuando hay dos pronombres, primero va la **persona** (indirecto) y después la **cosa** (directo): «¿La llave? **Te la** doy». En tercera persona hay una regla especial: **le** y **les** se convierten en **se** delante de lo, la, los, las. «Le doy la llave» → «**Se la** doy». Así que este «se» no es reflexivo: es el «le» disfrazado.',
            examples: [
              { es: '—¿Me prestás tu taladro? —Sí, ya [[te lo|orange]] traigo.', en: '“Can you lend me your drill?” “Yes, I’ll bring it to you now.”' },
              { es: 'Sofía tiene las llaves nuevas: Nico [[se las|orange]] dio ayer.', en: 'Sofía has the new keys: Nico gave them to her yesterday.' },
              { es: '¿Las fotos? [[Nos las|orange]] mandó la dueña.', en: 'The photos? The landlady sent them to us.' },
            ],
            note: 'Como «se» puede ser a él, a ella, a usted, a ellos…, puedes aclarar con «a + persona»: «**Se lo** doy **a ella**».' },
          { kind: 'table', title: 'Del nombre al pronombre · From noun to pronoun', head: ['Frase completa', 'Paso 1: la cosa', 'Paso 2: la persona'], rows: [
            ['Te doy **el libro**.', 'Te [[lo|orange]] doy.', '[[Te lo|orange]] doy.'],
            ['Le doy **la llave** a Nico.', 'Le [[la|orange]] doy. ✗', '[[Se la|orange]] doy. ✓'],
            ['Les mando **las fotos** a mis padres.', 'Les [[las|orange]] mando. ✗', '[[Se las|orange]] mando. ✓'],
            ['Nos explican **los horarios**.', 'Nos [[los|orange]] explican.', '[[Nos los|orange]] explican.'],
          ], note: 'Orden de los pronombres juntos: **se** primero, después **te / os**, después **me / nos**, y al final **lo, la, los, las**.' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: '—¿Le diste el regalo a Nico? —Sí, ___ di.', options: ['le lo', 'se lo', 'lo le'], answer: 1, why: 'Le + lo → se lo.', en: '“Did you give Nico the present?” “Yes, I gave it to him.”' },
            { prompt: '—¿Me pasás la sal? —Sí, ya ___ paso.', options: ['te la', 'la te', 'te le'], answer: 0, why: 'Primero la persona (te), después la cosa (la): te la paso.', en: '“Can you pass me the salt?” “Yes, I’ll pass it to you.”' },
            { prompt: '¿Los libros? ___ presté a mis primos.', options: ['Les los', 'Se los', 'Los les'], answer: 1, why: 'Les + los → se los.', en: 'The books? I lent them to my cousins.' },
          ] },
        ] },
        { title: '¿Dónde va el pronombre? · Where does the pronoun go?', mascot: '/brand/mascot/pointing.webp', coach: 'Antes del verbo… o pegado.', blocks: [
          { kind: 'concept', tone: 'orange', label: 'POSICIÓN', question: '¿Va antes o después del verbo?', en: 'Does it go before or after the verb?', formula: ['verbo conjugado → antes, separado: Lo compro.', 'infinitivo · gerundio · imperativo afirmativo → después, pegado: comprarlo, comprándolo, cómpralo', 'imperativo negativo → antes: No lo compres.'],
            meaning: 'Con un verbo conjugado, el pronombre va **antes** y separado: «**Te lo** explico». Con **infinitivo** (explicar), **gerundio** (explicando) e **imperativo afirmativo** (explica, explicá) va **después** y **pegado** formando una sola palabra: «explicártelo», «explicándotelo», «explícamelo». Con dos verbos («voy a explicar», «estoy explicando», «quiero explicar») puedes elegir: **antes del primero** o **pegado al segundo**. Nunca en el medio.',
            examples: [
              { es: '[[Te lo|orange]] voy a explicar. = Voy a [[explicártelo|orange]].', en: 'I’m going to explain it to you.' },
              { es: 'Nico está [[armándola|orange]]. = Nico [[la|orange]] está armando.', en: 'Nico is putting it together.' },
              { es: '¿La caja? [[Dámela|orange]], por favor. No [[me la|orange]] des todavía.', en: 'The box? Give it to me, please. Don’t give it to me yet.' },
            ],
            note: 'Al pegar pronombres, la palabra se alarga y muchas veces necesita **tilde** para mantener el acento en su sitio: da → **dámelo**, explicar → explicár**telo**, comprando → compr**án**dolo.' },
          { kind: 'table', title: 'Imperativo con pronombres: tú, vos y usted · Imperative with pronouns', head: ['Verbo', 'tú', 'vos', 'usted', 'negativo (tú · vos)'], rows: [
            ['dar + me + lo', '[[dámelo|orange]]', '[[dámelo|orange]]', '[[démelo|orange]]', 'no me lo des'],
            ['decir + me', '[[dime|orange]]', '[[decime|orange]]', '[[dígame|orange]]', 'no me digas'],
            ['contar + me + lo', '[[cuéntamelo|orange]]', '[[contámelo|orange]]', '[[cuéntemelo|orange]]', 'no me lo cuentes'],
            ['pasar + me + la', '[[pásamela|orange]]', '[[pasámela|orange]]', '[[pásemela|orange]]', 'no me la pases'],
            ['sentarse', '[[siéntate|violet]]', '[[sentate|violet]]', '[[siéntese|violet]]', 'no te sientes'],
            ['irse', '[[vete|violet]]', '[[andate|violet]]', '[[váyase|violet]]', 'no te vayas'],
          ], note: 'El imperativo de **vos** lleva el acento en la última sílaba (contá, pasá, decí); con un pronombre pegado ese acento se mantiene: contá → **contámelo**, decí → **decime**. En negativo, vos usa la forma de tú: «No me lo cuentes».' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: '¿Cuál es correcta?', options: ['Voy lo a comprar.', 'Lo voy a comprar.', 'Voy a lo comprar.'], answer: 1, why: 'Antes del primer verbo (lo voy a comprar) o pegado al infinitivo (voy a comprarlo). Nunca en el medio.', en: 'Which one is correct?' },
            { prompt: 'Nico, a Sofía (vos): «¿La foto? ___».', options: ['Mandámela', 'Me la mandá', 'Mándamela vos no'], answer: 0, why: 'Imperativo afirmativo: pronombres pegados. Vos: mandá → mandámela.', en: 'Nico to Sofía: “The photo? Send it to me.”' },
            { prompt: 'Negativo: «No ___ todavía».', options: ['dámelo', 'me lo des', 'lo me des'], answer: 1, why: 'Imperativo negativo: pronombres antes. No me lo des.', en: 'Negative: “Don’t give it to me yet.”' },
          ] },
        ] },
        { title: 'Reflexivo o no reflexivo · Reflexive or not', mascot: '/brand/mascot/seated.webp', coach: 'Me lavo · lavo el auto · le lavo la cara.', blocks: [
          { kind: 'concept', tone: 'violet', label: 'REFLEXIVOS', question: '¿Cuándo digo «me lavo» y cuándo «lavo»?', en: 'When do I say “me lavo” and when “lavo”?', formula: ['la acción vuelve a mí → me lavo, te peinás, se ducha', 'la acción va a otra cosa → lavo el auto', 'la acción va a otra persona → le lavo la cara al nene'],
            meaning: 'Un verbo es **reflexivo** cuando la persona que hace la acción también la recibe: «Sofía **se** despierta» (se despierta a sí misma). Si la acción va a otra persona o cosa, no hay «se»: «Sofía **despierta** a Nico» → «Sofía **lo** despierta». Con partes del cuerpo y ropa, el español usa reflexivo + artículo, no posesivo: «**Me** lavo **las** manos» (no «lavo mis manos»).',
            examples: [
              { es: 'Nico [[se|violet]] levanta a las siete, pero yo [[me|violet]] levanto a las nueve.', en: 'Nico gets up at seven, but I get up at nine.' },
              { es: 'Sofía [[se|violet]] pinta las uñas. / Sofía pinta [[la|orange]] pared.', en: 'Sofía paints her nails. / Sofía paints the wall.' },
              { es: 'Vos [[te|violet]] acostás tarde y [[me|orange]] despertás con la música.', en: 'You go to bed late and wake me up with the music.' },
            ],
            note: 'Con **nos** y **se** en plural también hay acciones recíprocas (uno al otro): «Sofía y Nico **se** ayudan», «Nosotros **nos** escribimos todos los días».' },
          { kind: 'table', title: 'Levantarse: el verbo y su pronombre · Levantarse', head: ['Persona', 'Reflexivo', 'Presente'], rows: [
            ['yo', '[[me|violet]]', 'me levanto'],
            ['tú', '[[te|violet]]', 'te levantas'],
            ['vos', '[[te|violet]]', 'te levantás'],
            ['usted · él · ella', '[[se|violet]]', 'se levanta'],
            ['nosotros · nosotras', '[[nos|violet]]', 'nos levantamos'],
            ['vosotros · vosotras', '[[os|violet]]', 'os levantáis'],
            ['ustedes · ellos · ellas', '[[se|violet]]', 'se levantan'],
          ], note: 'El pronombre reflexivo siempre es de la **misma persona** que el verbo: yo → me, vos → te. «Yo se levanto» o «Nosotros se levantamos» son errores muy frecuentes.' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'Nosotros ___ duchamos por la mañana.', options: ['se', 'nos', 'os'], answer: 1, why: 'Nosotros → nos: nos duchamos.', en: 'We shower in the morning.' },
            { prompt: 'Sofía baña ___ perro de Nico. (otra persona/animal)', options: ['se al', 'al', 'se'], answer: 1, why: 'La acción va al perro, no a Sofía: no es reflexivo. Sofía baña al perro.', en: 'Sofía bathes Nico’s dog.' },
            { prompt: 'Lo natural en español:', options: ['Me lavo los dientes.', 'Lavo mis dientes.', 'Me lavo mis dientes.'], answer: 0, why: 'Partes del cuerpo: reflexivo + artículo.', en: 'The natural way in Spanish:' },
          ] },
        ] },
        { title: 'Después de preposición · After a preposition', mascot: '/brand/mascot/walking.webp', coach: 'Para mí, con vos, conmigo.', blocks: [
          { kind: 'concept', tone: 'teal', label: 'TÓNICOS', question: '¿Qué pronombre va después de «a», «para», «con», «de», «sin»?', en: 'Which pronoun goes after “a”, “para”, “con”, “de”, “sin”?', formula: ['para · de · sin · a… + mí, ti, vos, él, ella, usted, nosotros…', 'con + yo → conmigo · con + tú → contigo · con + vos → con vos', 'excepciones: entre tú y yo · según tú'],
            meaning: 'Después de preposición solo cambian **yo → mí** y **tú → ti**; el resto es igual que el sujeto: para **él**, sin **nosotros**, de **ustedes**, para **vos**. Con «con» hay formas especiales: **conmigo** y **contigo** (con vos, en cambio, es regular). **Mí** lleva tilde (pronombre); **mi** sin tilde es posesivo: «**mi** casa». «Ti» nunca lleva tilde.',
            examples: [
              { es: 'Esta habitación es para [[ti|teal]] y la otra, para [[mí|teal]].', en: 'This room is for you and the other one is for me.' },
              { es: '¿Venís [[conmigo|teal]] al supermercado? —Sí, voy [[con vos|teal]].', en: '“Are you coming to the supermarket with me?” “Yes, I’ll go with you.”' },
              { es: 'Sin [[ustedes|teal]] la mudanza es imposible.', en: 'Without you all, the move is impossible.' },
            ],
            note: '**A mí me…, a ti te…, a vos te…**: con gustar y verbos parecidos es normal decir el pronombre tónico para contrastar: «**A mí me** encanta el barrio; **a vos te** gusta más Palermo». Pero el pronombre átono (me, te, le) **no puede faltar**: «A mí gusta» es un error.' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: '¿Querés cenar ___ esta noche? (con + yo)', options: ['con mí', 'conmigo', 'con yo'], answer: 1, why: 'Con + yo = conmigo.', en: 'Do you want to have dinner with me tonight?' },
            { prompt: 'El paquete es para ___. (yo)', options: ['mí', 'mi', 'me'], answer: 0, why: 'Después de preposición: mí, con tilde.', en: 'The parcel is for me.' },
            { prompt: 'A Nico ___ gusta cocinar.', options: ['le', 'él', 'lo'], answer: 0, why: 'A Nico (tónico, opcional) + le (obligatorio): A Nico le gusta.', en: 'Nico likes cooking.' },
          ] },
        ] },
        { title: 'El mío, este, eso · Mine, this one, that', mascot: '/brand/mascot/standing-crossed.webp', coach: '¿Es tuyo? No, es el suyo.', blocks: [
          { kind: 'concept', tone: 'blue', label: 'POSESIVOS Y DEMOSTRATIVOS', question: '¿Cómo digo «el mío» o «ese» sin repetir el nombre?', en: 'How do I say “mine” or “that one” without repeating the noun?', formula: ['el mío · la tuya · los suyos · las nuestras', 'es mío · es tuya (sin artículo después de ser)', 'este · ese · aquel (cosa concreta) · esto · eso · aquello (algo sin nombre)'],
            meaning: 'Los **posesivos** y los **demostrativos** también funcionan como pronombres: reemplazan el nombre. El posesivo concuerda con **la cosa**, no con el dueño: «la caja de Nico» → «**la suya**»; «los libros de Sofía» → «**los suyos**». Después de **ser** normalmente va sin artículo: «Es **mía**». Los demostrativos **esto, eso, aquello** (neutros) se usan para algo que no tiene nombre o no sabes qué es: «¿Qué es **eso**?».',
            examples: [
              { es: '—¿Esta caja es [[tuya|blue]]? —No, es [[la de Nico|blue]]. [[La mía|blue]] es [[esa|blue]].', en: '“Is this box yours?” “No, it’s Nico’s. Mine is that one.”' },
              { es: 'Tu habitación es más grande que [[la mía|blue]].', en: 'Your room is bigger than mine.' },
              { es: '¿Qué es [[esto|blue]]? —Es un mate. ¿No conocés [[eso|blue]]?', en: '“What’s this?” “It’s a mate. Don’t you know that?”' },
            ],
            note: 'Con vos el posesivo es el de tú: «¿Es **tuyo**, Nico?». **El suyo** puede ser de él, de ella, de usted o de ellos: si no está claro, se dice «**el de él**», «**el de ella**».' },
          { kind: 'table', title: 'Posesivos tónicos: todas las formas', head: ['Dueño', 'Una cosa (m. · f.)', 'Varias cosas (m. · f.)', 'Con artículo'], rows: [
            ['yo', '[[mío|blue]] · [[mía|blue]]', '[[míos|blue]] · [[mías|blue]]', 'el mío · la mía · los míos · las mías'],
            ['tú', '[[tuyo|blue]] · [[tuya|blue]]', '[[tuyos|blue]] · [[tuyas|blue]]', 'el tuyo · la tuya · los tuyos · las tuyas'],
            ['vos', '[[tuyo|blue]] · [[tuya|blue]]', '[[tuyos|blue]] · [[tuyas|blue]]', 'el tuyo · la tuya · los tuyos · las tuyas'],
            ['usted · él · ella', '[[suyo|blue]] · [[suya|blue]]', '[[suyos|blue]] · [[suyas|blue]]', 'el suyo · la suya · los suyos · las suyas'],
            ['nosotros · nosotras', '[[nuestro|blue]] · [[nuestra|blue]]', '[[nuestros|blue]] · [[nuestras|blue]]', 'el nuestro · la nuestra · los nuestros · las nuestras'],
            ['vosotros · vosotras', '[[vuestro|blue]] · [[vuestra|blue]]', '[[vuestros|blue]] · [[vuestras|blue]]', 'el vuestro · la vuestra · los vuestros · las vuestras'],
            ['ustedes · ellos · ellas', '[[suyo|blue]] · [[suya|blue]]', '[[suyos|blue]] · [[suyas|blue]]', 'el suyo · la suya · los suyos · las suyas'],
          ], note: 'El género y el número los pone **la cosa**, no el dueño: Nico tiene dos llaves → son **suyas** (no «suyos»). Con **vos** se usa la misma forma que con tú: «Nico, ¿esta campera es **tuya**?».' },
          { kind: 'table', title: 'Mi o mío: tres lugares distintos', head: ['Dónde va', 'Forma', 'Ejemplo'], rows: [
            ['delante del nombre', 'forma corta: mi, tu, su, nuestro…', '[[mi|blue]] cuarto · [[tus|blue]] llaves · [[nuestra|blue]] casa'],
            ['después de «ser»', 'forma larga, sin artículo', 'Este cuarto es [[mío|blue]]. · ¿Las llaves son [[tuyas|blue]]?'],
            ['sin nombre (reemplaza la cosa)', 'artículo + forma larga', 'Tu cuarto es grande; [[el mío|blue]] es chico.'],
            ['detrás del nombre', 'forma larga', 'Es un amigo [[mío|blue]]. (= uno de mis amigos) · ¡Dios [[mío|blue]]!'],
          ], note: 'Nunca juntes artículo y forma corta: «el mi cuarto» ✗. Y nunca uses la forma corta sola: «es mi» ✗ → **es mío**.' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'Mi cuarto es chico; ___ es enorme. (de vos)', options: ['el tuyo', 'tu', 'el tu'], answer: 0, why: 'Sin nombre detrás: el tuyo (con vos también).', en: 'My room is small; yours is huge.' },
            { prompt: '¿De quién son estas llaves? —Son ___. (de Sofía)', options: ['suyos', 'suyas', 'sus'], answer: 1, why: 'Concuerda con «llaves» (femenino plural): suyas.', en: 'Whose keys are these? They’re hers.' },
            { prompt: '¿Qué es ___ que está en el piso?', options: ['eso', 'ese', 'esa'], answer: 0, why: 'Algo que no sabes qué es: neutro, eso.', en: 'What is that on the floor?' },
            { prompt: 'Los platos de Sofía y Nico: «Estos platos son ___».', options: ['nuestros', 'nuestras', 'nuestro'], answer: 0, why: 'Concuerda con «platos» (masculino plural): nuestros.', en: 'Sofía and Nico’s plates: “These plates are ours.”' },
            { prompt: 'Raúl es uno de mis amigos: «Raúl es un amigo ___».', options: ['mío', 'mi', 'el mío'], answer: 0, why: 'Detrás del nombre va la forma larga: un amigo mío.', en: 'Raúl is one of my friends: “Raúl is a friend of mine.”' },
            { prompt: '¿Esta mochila es tuya? —No, no es ___.', options: ['mía', 'mi', 'la mi'], answer: 0, why: 'Después de «ser», forma larga: no es mía.', en: '“Is this backpack yours?” “No, it isn’t mine.”' },
          ] },
        ] },
        { title: 'Que, quien, donde · ¿Qué?, ¿quién?, ¿dónde?', mascot: '/brand/mascot/studying.webp', coach: 'Sin tilde une; con tilde pregunta.', blocks: [
          { kind: 'concept', tone: 'blue', label: 'RELATIVOS E INTERROGATIVOS', question: '¿Cuál es la diferencia entre «que» y «qué»?', en: 'What is the difference between “que” and “qué”?', formula: ['relativo (une dos frases, sin tilde) → que · quien · donde', 'interrogativo (pregunta, con tilde) → ¿qué? · ¿quién? · ¿dónde? · ¿cuál?', 'también en preguntas indirectas → No sé dónde está.'],
            meaning: 'Los **relativos** unen dos frases y evitan repetir un nombre: «Tengo una vecina. La vecina es muy simpática» → «Tengo una vecina **que** es muy simpática». **Que** sirve para personas y cosas; **quien** solo para personas, sobre todo después de preposición (la amiga **con quien** vivo); **donde** para lugares (el barrio **donde** vivo). Los **interrogativos** preguntan y llevan tilde: **¿Qué** traés?, **¿Quién** llamó?, **¿Dónde** pongo esto?, **¿Cuál** es tu cuarto?',
            examples: [
              { es: 'Esta es la caja [[que|blue]] trajiste de Bogotá.', en: 'This is the box (that) you brought from Bogotá.' },
              { es: 'Nico es el chico [[con quien|blue]] comparto el departamento.', en: 'Nico is the guy I share the flat with.' },
              { es: '[[¿Dónde|blue]] está la panadería [[donde|blue]] compraste las medialunas?', en: 'Where is the bakery where you bought the croissants?' },
            ],
            note: 'En inglés el relativo a veces desaparece («the box you brought»); en español **nunca**: «la caja **que** trajiste».' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'Es la plaza ___ conocí a Nico.', options: ['donde', 'dónde', 'que'], answer: 0, why: 'Lugar, sin pregunta: donde, sin tilde.', en: 'It’s the square where I met Nico.' },
            { prompt: '«___ es tu cuarto, el grande o el chico?»', options: ['¿Qué', '¿Cuál', '¿Quién'], answer: 1, why: 'Elegir entre opciones: ¿cuál?', en: '“Which is your room, the big one or the small one?”' },
            { prompt: 'Busco el libro ___ me prestaste.', options: ['que', 'qué', '—'], answer: 0, why: 'El relativo no puede faltar: el libro que me prestaste.', en: 'I’m looking for the book you lent me.' },
          ] },
        ] },
        { title: 'Verbos que cambian con «se» · Verbs that change with “se” (intro)', mascot: '/brand/mascot/walking.webp', coach: 'Ir no es lo mismo que irse.', blocks: [
          { kind: 'concept', tone: 'violet', label: 'VERBOS PRONOMINALES', question: '¿Por qué «me voy» no es lo mismo que «voy»?', en: 'Why is “me voy” not the same as “voy”?', formula: ['ir (a un lugar) · irse (salir de donde estás)', 'dormir (estar dormido) · dormirse (empezar a dormir)', 'acordar (decidir juntos) · acordarse de (recordar)'],
            meaning: 'Algunos verbos cambian de significado con el pronombre. No son reflexivos de verdad (nadie se hace nada a sí mismo): el pronombre cambia **la idea** del verbo. «**Voy** al centro» dice adónde. «**Me voy**» dice que sales del lugar donde estás. «**Duermo** ocho horas» es el estado; «**Me dormí** en el sillón» es el momento de empezar. Esta es solo una introducción: en B1 verás muchos más.',
            examples: [
              { es: 'Mañana [[voy|teal]] a Rosario. — ¡Chau, [[me voy|violet]]! Nos vemos mañana.', en: 'Tomorrow I’m going to Rosario. — Bye, I’m off! See you tomorrow.' },
              { es: 'Anoche [[dormí|teal]] mal y hoy [[me dormí|violet]] en el colectivo.', en: 'Last night I slept badly and today I fell asleep on the bus.' },
              { es: 'Acordamos limpiar los sábados. ¿[[Te acordás|violet]] [[de|violet]] eso?', en: 'We agreed to clean on Saturdays. Do you remember that?' },
            ] },
          { kind: 'table', title: 'Con y sin «se» · With and without “se”', head: ['Sin pronombre', 'Con pronombre', 'Ejemplo'], rows: [
            ['[[ir|teal]] = moverse a un lugar', '[[irse|violet]] = salir, marcharse', 'Voy al súper. · Me voy a casa.'],
            ['[[dormir|teal]] = estar dormido', '[[dormirse|violet]] = empezar a dormir', 'Duermo poco. · Me dormí en el sofá.'],
            ['[[acordar|teal]] = decidir juntos', '[[acordarse de|violet]] = recordar', 'Acordamos el precio. · Me acuerdo de vos.'],
            ['[[quedar|teal]] = tener una cita / sobrar', '[[quedarse|violet]] = no moverse, permanecer', 'Quedamos a las ocho. · Me quedo en casa.'],
            ['[[llevar|teal]] = transportar', '[[llevarse|violet]] = tomar algo y irse con eso', 'Llevo las cajas. · Me llevo la lámpara.'],
            ['[[llamar|teal]] = telefonear', '[[llamarse|violet]] = tener un nombre', 'Te llamo mañana. · Me llamo Sofía.'],
          ], note: 'El pronombre sigue a la persona del verbo: me voy, te vas, vos te vas, se va, nos vamos, os vais, se van. Y se coloca como los demás: «Me voy a ir» = «Voy a irme».' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'Son las once y Sofía está cansada: «Bueno, ___ a dormir».', options: ['voy', 'me voy', 'me voy a irme'], answer: 1, why: 'Sale del salón: «me voy a dormir» (irse).', en: 'It’s eleven and Sofía is tired: “Right, I’m off to bed.”' },
            { prompt: '¿___ del nombre del portero?', options: ['Te acordás', 'Acordás', 'Te acordás de'], answer: 2, why: 'Recordar = acordarse de: ¿Te acordás del nombre…?', en: 'Do you remember the doorman’s name?' },
            { prompt: 'Estaba tan cansado que ___ viendo una película.', options: ['dormí', 'me dormí', 'se durmió'], answer: 1, why: 'El momento de empezar a dormir: me dormí (yo).', en: 'I was so tired that I fell asleep watching a film.' },
          ] },
        ] },
        { title: 'Errores frecuentes · Common mistakes', mascot: '/brand/mascot/standing-crossed.webp', coach: '¿Dónde está el error? Where is the mistake?', blocks: [
          { kind: 'guide', text: { teacher: 'Tú lees la frase con el error y tu alumno explica qué pregunta del camino falló (¿quién?, ¿qué?, ¿a quién?, ¿a sí mismo?). Después aparece la corrección y tu alumno la lee en voz alta.', self: 'Lee cada frase y busca el error. Piensa qué pregunta del camino falló. Toca para ver la corrección y léela en voz alta. (Find the mistake and read the correction aloud.)' } },
          { kind: 'mistakes', title: 'Los diez clásicos · The ten classics', items: [
            { wrong: 'Le lo doy mañana.', right: 'Se lo doy mañana.', why: 'Le + lo → se lo. (Le becomes se before lo.)' },
            { wrong: 'A Sofía la gusta el barrio.', right: 'A Sofía le gusta el barrio.', why: 'Con gustar la persona es indirecta: le. (Gustar takes le.)' },
            { wrong: 'Voy a lo comprar mañana.', right: 'Lo voy a comprar mañana. / Voy a comprarlo mañana.', why: 'Antes del primer verbo o pegado al infinitivo. (Before the first verb or attached to the infinitive.)' },
            { wrong: 'Yo se levanto a las siete.', right: 'Yo me levanto a las siete.', why: 'Reflexivo de la misma persona: yo → me. (The reflexive matches the subject.)' },
            { wrong: '¿Vienes con mí?', right: '¿Vienes conmigo?', why: 'Con + yo = conmigo. (Con + yo = conmigo.)' },
            { wrong: 'Esto es para yo.', right: 'Esto es para mí.', why: 'Después de preposición: mí. (After a preposition: mí.)' },
            { wrong: 'A mí gusta el mate.', right: 'A mí me gusta el mate.', why: '«A mí» es opcional; «me» es obligatorio. (“Me” cannot be left out.)' },
            { wrong: '¿La llave? Dame la.', right: '¿La llave? Dámela.', why: 'Imperativo afirmativo: pronombre pegado y tilde. (Attached to the affirmative imperative.)' },
            { wrong: 'Este es el mi cuarto.', right: 'Este es mi cuarto. / Este es el mío.', why: 'Mi + nombre, o el mío sin nombre. (Mi + noun, or el mío alone.)' },
            { wrong: 'La caja trajiste es esta.', right: 'La caja que trajiste es esta.', why: 'El relativo «que» no se puede omitir. (Spanish never drops “que”.)' },
          ] },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: '—¿Les mandaste las fotos a tus padres? —Sí, ___ mandé ayer.', options: ['les las', 'se las', 'las les'], answer: 1, why: 'Les + las → se las.', en: '“Did you send your parents the photos?” “Yes, I sent them yesterday.”' },
            { prompt: 'Nico (vos): «¿Venís ___ a la feria?»', options: ['conmigo', 'con mí', 'con yo'], answer: 0, why: 'Con + yo = conmigo.', en: 'Nico: “Are you coming to the market with me?”' },
          ] },
          { kind: 'teacher', text: 'Cierre de Entender: tu alumno elige tres objetos de la habitación y dice para cada uno una frase con objeto directo («La lámpara la compré en…»), una con dos pronombres («Se la regalé a…») y una con posesivo («Es mía»).' },
        ] },
      ],
    },
    {
      id: 'explorar', label: 'Explorar', icon: '🔎', mascot: '/brand/mascot/walking.webp',
      title: 'Cajas, llaves y regalos', coach: 'Toca las palabras marcadas. Tap the marked words.',
      steps: [
        { title: 'El primer día en el departamento · The first day in the flat', blocks: [
          { kind: 'guide', text: { teacher: 'Leen el diálogo con papeles: tú eres Nico y tu alumno es Sofía. Después tu alumno toca cada pronombre marcado y explica a quién o a qué se refiere.', self: 'Lee el diálogo en voz alta. Después toca cada pronombre marcado: ¿a quién o a qué se refiere? (Who or what does each pronoun refer to?)' } },
          { kind: 'explore', title: 'La mudanza', setting: 'Un departamento en Palermo, Buenos Aires. Sofía acaba de llegar con sus cajas. Nico, su compañero de piso, habla de vos. (A flat in Palermo, Buenos Aires. Sofía has just arrived with her boxes. Nico, her flatmate, uses vos.)', lines: [
            { who: 'Nico', text: '¡Bienvenida! ¿Estas cajas son [[tuyas|blue]]?', en: 'Welcome! Are these boxes yours?' },
            { who: 'Sofía', text: 'Sí, son [[mías|blue]]. Bueno, la grande no: es de mi prima. [[Se la|orange]] tengo que devolver el lunes.', en: 'Yes, they’re mine. Well, not the big one: it’s my cousin’s. I have to give it back to her on Monday.' },
            { who: 'Nico', text: 'Dale. Yo [[te|orange]] ayudo. ¿[[Dónde|blue]] [[las|orange]] ponemos?', en: 'Sure. I’ll help you. Where shall we put them?' },
            { who: 'Sofía', text: 'En mi cuarto, por favor. ¿Cuál es, el [[que|blue]] da a la calle?', en: 'In my room, please. Which one is it, the one that faces the street?' },
            { who: 'Nico', text: 'Ese mismo. El [[mío|blue]] es el chico, al lado del baño. Tomá, estas son tus llaves. [[Te las|orange]] hice copiar ayer.', en: 'That one. Mine is the small one, next to the bathroom. Here, these are your keys. I had them copied for you yesterday.' },
            { who: 'Sofía', text: '¡Gracias! Ah, traje algo para [[vos|teal]]: un café de Colombia.', en: 'Thanks! Oh, I brought something for you: coffee from Colombia.' },
            { who: 'Nico', text: '¡Qué lindo! [[A mí me|teal]] encanta el café. ¿[[Lo|orange]] probamos ahora?', en: 'How nice! I love coffee. Shall we try it now?' },
            { who: 'Sofía', text: 'Sí, pero primero [[me|violet]] quiero duchar. Estoy muerta.', en: 'Yes, but first I want to have a shower. I’m exhausted.' },
            { who: 'Nico', text: 'Tranqui. Yo [[me voy|violet]] al súper un rato. ¿Querés venir [[conmigo|teal]] después?', en: 'No worries. I’m popping out to the supermarket for a bit. Do you want to come with me later?' },
            { who: 'Sofía', text: 'Hoy no, gracias. Seguro [[me duermo|violet]] en cinco minutos.', en: 'Not today, thanks. I’ll probably fall asleep in five minutes.' },
            { who: 'Nico', text: 'Bueno. Si necesitás algo, [[decime|orange]]. Y la clave del wifi [[te la|orange]] escribo en la heladera.', en: 'OK. If you need anything, tell me. And I’ll write the wifi password on the fridge for you.' },
          ], notes: {
            'tuyas': 'Posesivo como pronombre: las cajas **de vos** → tuyas (femenino plural, como «cajas»).',
            'mías': 'Las cajas de Sofía → **mías**. Después de «ser», sin artículo.',
            'Se la': 'Le (a mi prima) + la (la caja) → **se la**. «Se la tengo que devolver» = «Tengo que devolvérsela».',
            'te': 'Objeto directo: ayudo **a vos** → te. Con vos el pronombre es el de tú.',
            'Dónde': 'Pregunta con tilde: **¿Dónde?**',
            'las': 'Las cajas → **las** (objeto directo, femenino plural), antes del verbo conjugado.',
            'que': 'Relativo sin tilde: el cuarto **que** da a la calle.',
            'mío': 'Mi cuarto → **el mío**: posesivo con artículo, sin nombre detrás.',
            'Te las': 'Te (a vos) + las (las llaves): primero la persona, después la cosa.',
            'vos': 'Después de preposición, con vos: para **vos** (no «para ti»).',
            'A mí me': 'Gustar / encantar: «a mí» es énfasis; «me» es obligatorio.',
            'Lo': 'El café → **lo**: objeto directo masculino.',
            'me': 'Reflexivo: Sofía se ducha a sí misma. «Me quiero duchar» = «Quiero ducharme».',
            'me voy': '**Irse**: Nico sale del departamento. «Me voy al súper».',
            'conmigo': 'Con + yo = **conmigo**.',
            'me duermo': '**Dormirse**: empezar a dormir, el momento exacto.',
            'decime': 'Imperativo de vos (decí) + me, pegado: **decime**. Con tú: dime.',
            'te la': 'Te (a vos) + la (la clave): **te la** escribo.',
          } },
          { kind: 'choice', title: '¿Entendiste? · Did you understand?', items: [
            { prompt: '¿De quién es la caja grande?', options: ['De Sofía.', 'De la prima de Sofía.', 'De Nico.'], answer: 1, why: '«La grande no: es de mi prima».', en: 'Whose is the big box?' },
            { prompt: 'En «Se la tengo que devolver», «se» es…', options: ['reflexivo: Sofía se devuelve a sí misma.', '«le» (a la prima) delante de «la».', 'el verbo irse.'], answer: 1, why: 'Le + la → se la. «Se» = a mi prima.', en: 'In “Se la tengo que devolver”, “se” is…' },
            { prompt: '¿Qué le regala Sofía a Nico?', options: ['Unas llaves.', 'Café de Colombia.', 'Una caja.'], answer: 1, why: '«Traje algo para vos: un café de Colombia».', en: 'What does Sofía give Nico?' },
            { prompt: '«Yo me voy al súper» quiere decir que Nico…', options: ['sale del departamento.', 'se duerme.', 'se queda en casa.'], answer: 0, why: 'Irse = salir del lugar donde estás.', en: '“Yo me voy al súper” means that Nico…' },
          ] },
        ] },
        { title: '¿Qué tipo de pronombre es? · What kind of pronoun is it?', mascot: '/brand/mascot/kneeling.webp', blocks: [
          { kind: 'classify', title: 'Clasifica la palabra marcada · Classify the marked word', categories: [
            { id: 'sujeto', label: 'SUJETO O TRAS PREPOSICIÓN', tone: 'teal' },
            { id: 'objeto', label: 'OBJETO DIRECTO O INDIRECTO', tone: 'orange' },
            { id: 'reflexivo', label: 'REFLEXIVO O VERBO CON «SE»', tone: 'violet' },
            { id: 'otro', label: 'POSESIVO, DEMOSTRATIVO O RELATIVO', tone: 'blue' },
          ], items: [
            { text: 'Esto es para **ti**.', answer: 'sujeto', why: 'Después de «para»: pronombre tónico.' },
            { text: '¿La lámpara? **La** compré ayer.', answer: 'objeto', why: '¿Qué compré? La lámpara → la (directo).' },
            { text: 'Sofía **se** ducha.', answer: 'reflexivo', why: 'Sofía se ducha a sí misma.' },
            { text: 'Ese cuarto es el **mío**.', answer: 'otro', why: 'Posesivo como pronombre.' },
            { text: '**Le** escribo a mi madre.', answer: 'objeto', why: '¿A quién escribo? A mi madre → le (indirecto).' },
            { text: 'El barrio **donde** vivo es tranquilo.', answer: 'otro', why: 'Relativo de lugar.' },
            { text: 'Mañana **me** voy temprano.', answer: 'reflexivo', why: 'Irse: verbo que cambia con el pronombre.' },
            { text: '**Yo** cocino y vos lavás.', answer: 'sujeto', why: 'Sujeto con contraste.' },
          ] },
          { kind: 'teacher', text: 'Pregunta extra: «¿Qué cosas trajiste de tu país cuando te mudaste o viajaste, y a quién se las regalaste?». Tu alumno responde con al menos dos frases con «se lo / se la».' },
        ] },
      ],
    },
    {
      id: 'practicar', label: 'Practicar', icon: '✦', mascot: '/brand/mascot/studying.webp',
      title: 'Practicar', coach: 'De un pronombre al mix completo.',
      steps: [
        { title: 'Nivel 1: un pronombre · Level 1: one pronoun', blocks: [
          { kind: 'choice', items: [
            { context: 'Sofía busca el cargador. (Sofía is looking for the charger.)', prompt: '¿El cargador? ___ tiene Nico.', options: ['Lo', 'Le', 'La'], answer: 0, why: 'El cargador (masculino, directo) → lo.', en: 'The charger? Nico has it.' },
            { context: 'Nico llama por teléfono a la dueña. (Nico phones the landlady.)', prompt: 'Nico ___ pregunta por la calefacción.', options: ['la', 'le', 'se'], answer: 1, why: 'Pregunta algo a la dueña: indirecto → le.', en: 'Nico asks her about the heating.' },
            { context: 'Es domingo. (It’s Sunday.)', prompt: 'Los domingos nosotros ___ levantamos tarde.', options: ['se', 'nos', 'os'], answer: 1, why: 'Nosotros → nos.', en: 'On Sundays we get up late.' },
            { context: 'Un regalo de cumpleaños. (A birthday present.)', prompt: 'Esta torta es para ___. (vos)', options: ['ti', 'vos', 'te'], answer: 1, why: 'Con vos, tras preposición: para vos.', en: 'This cake is for you.' },
            { context: 'Dos bicicletas en el pasillo. (Two bikes in the hall.)', prompt: 'La roja es la mía y la azul es ___. (de Nico)', options: ['la suya', 'su', 'la de él suya'], answer: 0, why: 'Sin nombre: la suya.', en: 'The red one is mine and the blue one is his.' },
            { context: 'Nico, en la puerta. (Nico, at the door.)', prompt: '¿Venís ___ al cine?', options: ['conmigo', 'con mí', 'contigo'], answer: 0, why: 'Con + yo = conmigo.', en: 'Are you coming to the cinema with me?' },
          ] },
        ] },
        { title: 'Nivel 2: dos pronombres y posición · Level 2: two pronouns and position', blocks: [
          { kind: 'choice', items: [
            { prompt: '¿El libro? Mañana ___ devuelvo a Nico.', options: ['le lo', 'se lo', 'lo le'], answer: 1, why: 'Le + lo → se lo.', en: 'The book? I’ll give it back to Nico tomorrow.' },
            { prompt: '¿Las fotos? Voy a ___ esta noche. (a ti)', options: ['mandarte las', 'mandártelas', 'te las mandar'], answer: 1, why: 'Pegadas al infinitivo y con tilde: mandártelas.', en: 'The photos? I’m going to send them to you tonight.' },
            { prompt: 'Nico está ___ ahora mismo. (armar la cama)', options: ['armándola', 'la armando', 'armandola'], answer: 0, why: 'Pegado al gerundio, con tilde: armándola.', en: 'Nico is putting it together right now.' },
            { prompt: '¿La sal? ___, por favor. (vos)', options: ['Pasámela', 'Me la pasá', 'Pasame la'], answer: 0, why: 'Imperativo afirmativo de vos: pasá + me + la = pasámela.', en: 'The salt? Pass it to me, please.' },
            { prompt: 'Es una sorpresa: ¡no ___ digas a Sofía!', options: ['se lo', 'le lo', 'díselo'], answer: 0, why: 'Imperativo negativo: pronombres antes, y le + lo → se lo.', en: 'It’s a surprise: don’t tell Sofía!' },
            { prompt: '¿Las llaves? ___ dejé en la mesa.', options: ['Se las', 'Las', 'Les'], answer: 1, why: 'Solo hay objeto directo (las llaves): las dejé.', en: 'The keys? I left them on the table.' },
          ] },
        ] },
        { title: 'Nivel 3: encuentra el error · Level 3: find the mistake', blocks: [
          { kind: 'fix', items: [
            { sentence: '¿El regalo? Le lo di ayer a Sofía.', ok: false, options: ['¿El regalo? Se lo di ayer a Sofía.', '¿El regalo? Lo le di ayer a Sofía.', '¿El regalo? Le di lo ayer a Sofía.'], answer: 0, why: 'Le + lo → se lo.' },
            { sentence: 'A Nico le encantan las empanadas.', ok: true, why: 'Correcta: con encantar, le; y «encantan» concuerda con las empanadas.' },
            { sentence: 'Mañana voy a te llamar.', ok: false, options: ['Mañana te voy a llamar.', 'Mañana voy te a llamar.', 'Mañana voy a llamar te.'], answer: 0, why: 'Antes del primer verbo (te voy a llamar) o pegado (voy a llamarte).' },
            { sentence: 'Nosotros nos acostamos tarde los viernes.', ok: true, why: 'Correcta: nosotros → nos.' },
            { sentence: 'Esta llave es para mi y esa es para vos.', ok: false, options: ['Esta llave es para mí y esa es para vos.', 'Esta llave es para yo y esa es para vos.', 'Esta llave es para me y esa es para vos.'], answer: 0, why: 'Pronombre tras preposición: mí, con tilde.' },
            { sentence: 'Es la vecina con quien hablé ayer.', ok: true, why: 'Correcta: persona después de preposición → con quien.' },
            { sentence: 'Me olvidé el paraguas, ¿me prestas el tu?', ok: false, options: ['Me olvidé el paraguas, ¿me prestas el tuyo?', 'Me olvidé el paraguas, ¿me prestas tuyo?', 'Me olvidé el paraguas, ¿me prestas el tú?'], answer: 0, why: 'Sin nombre detrás: el tuyo.' },
          ] },
        ] },
        { title: 'Nivel 4: el mix en una conversación · Level 4: the mix in a conversation', blocks: [
          { kind: 'chat-fill', title: 'La primera cena · The first dinner', lines: [
            { who: 'Nico', text: '¿Y el café de Colombia? ¿___ preparamos?', options: ['Lo', 'Le', 'La'], answer: 0, why: 'El café → lo.' },
            { who: 'Sofía', text: 'Sí. ¿Dónde están las tazas? No ___ encuentro.', options: ['les', 'las', 'se'], answer: 1, why: 'Las tazas → las (directo).' },
            { who: 'Nico', text: 'Están arriba. Esperá, ___ bajo yo.', options: ['te las', 'se las', 'te les'], answer: 0, why: 'Te (a vos) + las (las tazas).' },
            { who: 'Sofía', text: 'Gracias. Oye, ¿___ acuerdas del nombre del portero?', options: ['te', 'se', '—'], answer: 0, why: 'Tú → te acuerdas (acordarse de).' },
            { who: 'Nico', text: 'Se llama Raúl. Mañana ___ presento.', options: ['te lo', 'se lo', 'lo te'], answer: 0, why: 'Te (a vos) + lo (a Raúl): te lo presento.' },
            { who: 'Sofía', text: 'Perfecto. Bueno, ___ voy a dormir. ¡Hasta mañana!', options: ['me', 'se', 'yo'], answer: 0, why: 'Irse: me voy a dormir.' },
          ] },
        ] },
        { title: 'Construye frases · Build the sentences', mascot: '/brand/mascot/seated.webp', blocks: [
          { kind: 'build', title: 'Ordena las palabras · Put the words in order', items: [
            { tiles: ['lo', 'Se', 'mañana', 'doy'], accept: ['Se lo doy mañana'], en: 'I’ll give it to him tomorrow.' },
            { tiles: ['quiero', 'Me', 'duchar', 'ahora'], accept: ['Me quiero duchar ahora'], en: 'I want to have a shower now.' },
            { tiles: ['es', 'Ese', 'mío', 'cuarto', 'el'], accept: ['Ese cuarto es el mío'], en: 'That room is mine.' },
            { tiles: ['conmigo', '¿Venís', 'súper?', 'al'], accept: ['¿Venís conmigo al súper?'], en: 'Are you coming to the supermarket with me?' },
            { tiles: ['Vos', 'te', 'temprano', 'levantás'], accept: ['Vos te levantás temprano'], en: 'You get up early.' },
          ] },
        ] },
        { title: 'Sin repetir · Without repeating', blocks: [
          { kind: 'rewrite', title: 'Cambia las palabras marcadas por pronombres · Replace the marked words with pronouns', items: [
            { prompt: 'Doy **la llave** **a Nico**.', instruction: 'Escribe la frase con dos pronombres.', accept: ['Se la doy'] },
            { prompt: 'Te mando **las fotos** esta noche.', instruction: 'Cambia «las fotos» por un pronombre.', accept: ['Te las mando esta noche'] },
            { prompt: 'Voy a comprar **el sofá** mañana.', instruction: 'Pon el pronombre pegado al infinitivo.', accept: ['Voy a comprarlo mañana'] },
            { prompt: 'Explicale **las reglas** **a Sofía**. (vos)', instruction: 'Escribe el imperativo de vos con dos pronombres.', accept: ['Explicáselas'] },
            { prompt: 'Este cuarto es **mi cuarto**.', instruction: 'Cambia «mi cuarto» por un posesivo.', accept: ['Este cuarto es el mío', 'Este cuarto es mío'] },
          ] },
          { kind: 'teacher', text: 'Al final de Practicar, juego de los objetos: tú tomas un objeto de la mesa y preguntas «¿Me lo prestás?», «¿Es tuyo?», «¿Se lo doy a tu hermano?». Tu alumno responde siempre con pronombres, sin repetir el nombre del objeto.' },
        ] },
        { title: 'Práctica mixta', level: 'medium', coach: '¿Quién? ¿Qué? ¿A quién? ¿A sí mismo?', blocks: [
          { kind: 'choice', title: 'Todos los pronombres', items: [
            { prompt: 'Sofía compra flores y ___ pone en la mesa.', options: ['las', 'les', 'los'], answer: 0, why: 'Sustituye a un nombre femenino plural, objeto directo.' },
            { prompt: 'El casero llamó y yo ___ expliqué el problema.', options: ['lo', 'le', 'se'], answer: 1, why: 'El casero recibe la explicación: complemento indirecto.' },
            { prompt: 'Nico ___ ducha antes de cocinar.', options: ['le', 'lo', 'se'], answer: 2, why: 'La acción recae sobre el mismo sujeto.' },
            { prompt: '¿Esta taza es para ___, Nico? Vos decís que sí.', options: ['ti', 'vos', 'tú'], answer: 1, why: 'Con voseo, tras preposición se usa una forma concreta.' },
            { prompt: 'Las sábanas nuevas, ¿___ las trajiste? (a mí)', options: ['me', 'mí', 'yo'], answer: 0, why: 'Es el pronombre átono de primera persona.' },
            { prompt: 'Sofía quiere ver el piso de arriba: ¿puede ___ hoy? (el piso, a ella)', options: ['mostrarlo se', 'mostrárselo', 'se mostrarlo'], answer: 1, why: 'Con infinitivo se pegan los dos y se cambia «le».' },
            { prompt: 'Nico, me voy al súper. ¿Venís ___?', options: ['conmigo', 'con mí', 'con yo'], answer: 0, why: 'Es la forma especial de «con» más primera persona.' },
            { prompt: 'Esta es mi habitación y aquella es ___. (de ti)', options: ['la tu', 'la tuya', 'tuyo'], answer: 1, why: 'Sin repetir el nombre femenino.' },
          ] },
        ] },
        { title: 'Completa las frases', level: 'hard', coach: 'Pronombres en su sitio y con tilde si hace falta.', blocks: [
          { kind: 'rewrite', title: 'Escribe la frase completa', items: [
            { prompt: 'La cuenta de la luz llegó ayer y ___ a Nico. (mandar + se + la, indefinido, yo)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['La cuenta de la luz llegó ayer y se la mandé a Nico.', 'La cuenta de la luz llegó ayer y yo se la mandé a Nico.'] },
            { prompt: 'Sofía no encuentra sus gafas y está ___ por todo el piso. (buscar + las)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['Sofía no encuentra sus gafas y está buscándolas por todo el piso.'] },
            { prompt: '¿Los vasos? ___, por favor, que ya llegan los amigos. (limpiar, vos, afirmativo)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['¿Los vasos? Limpialos, por favor, que ya llegan los amigos.'] },
            { prompt: 'Nico y yo ___ muy bien aunque somos muy distintos. (llevarse, presente, nosotros)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['Nico y yo nos llevamos muy bien aunque somos muy distintos.'] },
            { prompt: 'Cuando el portero tiene un paquete, ___ entrega a la vecina de al lado. (se + lo, presente)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['Cuando el portero tiene un paquete, se lo entrega a la vecina de al lado.'] },
            { prompt: 'El sofá está sucio: mañana ___ a limpiar. (lo, ir, nosotros, pronombre antes)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['El sofá está sucio: mañana lo vamos a limpiar.', 'El sofá está sucio: mañana nosotros lo vamos a limpiar.'] },
          ] },
        ] },
        { title: 'Desafío', level: 'hard', coach: 'Algunas están bien. Mira el lugar de cada pronombre.', blocks: [
          { kind: 'fix', title: '¿Bien o mal? Corrige los errores', items: [
            { sentence: 'Se lo dije a mis padres ayer por teléfono.', ok: true, why: 'Ante «lo», el indirecto de tercera persona toma la forma «se».' },
            { sentence: 'No llamame a las tres de la mañana, por favor.', ok: false, options: ['No me llames a las tres de la mañana, por favor.', 'No llámeme a las tres de la mañana, por favor.', 'No llames me a las tres de la mañana, por favor.'], answer: 0, why: 'En la orden negativa el pronombre cambia de lugar y el verbo de forma.' },
            { sentence: 'A Sofía la gusta mucho el barrio.', ok: false, options: ['A Sofía le gusta mucho el barrio.', 'A Sofía se gusta mucho el barrio.', 'A Sofía gusta la mucho el barrio.'], answer: 0, why: 'Con este verbo, la persona recibe un pronombre indirecto.' },
            { sentence: '¿Me prestás tu bici? La mía está rota.', ok: true, why: '«La mía» evita repetir el nombre femenino.' },
            { sentence: 'Voy a dormirme tarde y después me despierto a las seis con ti.', ok: false, options: ['Voy a dormirme tarde y después me despierto a las seis contigo.', 'Voy a dormirme tarde y después me despierto a las seis con tú.', 'Voy a dormirme tarde y después me despierto a las seis con te.'], answer: 0, why: 'Hay una forma especial de la preposición «con» para la segunda persona.' },
            { sentence: 'El libro que te hablé está en mi cuarto.', ok: false, options: ['El libro de que te hablé está en mi cuarto.', 'El libro del que te hablé está en mi cuarto.', 'El libro quien te hablé está en mi cuarto.'], answer: 1, why: 'El verbo pide una preposición, y entre esta y el relativo va un artículo.' },
          ] },
        ] },
      ],
    },
    {
      id: 'escuchar', label: 'Escuchar', icon: '🎧', mascot: '/brand/mascot/seated.webp',
      title: 'Un audio de Nico', coach: 'Primero escucha sin leer. Listen first, read later.',
      steps: [
        { title: 'Mensaje de voz · Voice message', blocks: [
          { kind: 'guide', text: { teacher: 'Primera escucha: la idea general. Segunda escucha: tu alumno anota todos los pronombres que oye y a quién o a qué se refiere cada uno. Después, las preguntas.', self: 'Escucha una vez para la idea general y otra vez para anotar los pronombres que oyes y a qué se refieren. (Listen once for the gist, once to note the pronouns.)' } },
          { kind: 'listen', title: 'Un audio de Nico para Sofía', channel: 'MENSAJE DE VOZ · DE NICO PARA SOFÍA', src: '/audio/grammar-live/550.mp3',
            before: 'Es sábado por la mañana. Nico se fue temprano y le deja un audio a Sofía. ¿Qué crees que le dice? (What do you think he tells her?)',
            gist: { prompt: '¿Cuál es la idea general? · What is the main idea?', options: ['Nico le explica a Sofía qué hacer mientras él no está.', 'Nico se muda a otro departamento.', 'Nico perdió las llaves y no puede entrar.'], answer: 0, why: 'Habla del paquete, de las llaves, de la planta y de la cena.', en: 'What is the main idea?' },
            details: [
              { prompt: '¿Dónde está Nico?', options: ['En la casa de sus padres.', 'En el trabajo.', 'En el súper.'], answer: 0, why: '«Me fui a lo de mis viejos».', en: 'Where is Nico?' },
              { prompt: '¿Qué tiene que hacer Sofía con el paquete?', options: ['Abrirlo.', 'Recibirlo y dejarlo en el cuarto de Nico.', 'Devolvérselo al portero.'], answer: 1, why: '«¿Lo podés recibir vos? Dejámelo en mi cuarto».', en: 'What does Sofía have to do with the parcel?' },
              { prompt: '¿De quién son las llaves que están en la mesa?', options: ['De Nico.', 'De Raúl, el portero.', 'De Sofía.'], answer: 1, why: '«No son mías: son de Raúl. Dáselas cuando lo veas».', en: 'Whose are the keys on the table?' },
              { prompt: '¿Qué se olvida siempre Nico?', options: ['Regar la planta.', 'Cerrar la puerta.', 'Comprar café.'], answer: 0, why: '«Siempre me olvido de regarla».', en: 'What does Nico always forget?' },
              { prompt: '¿Qué propone Nico para la noche?', options: ['Ir al cine.', 'Cenar juntos con unas empanadas.', 'Quedarse a dormir en lo de sus padres.'], answer: 1, why: '«A la noche te invito unas empanadas».', en: 'What does Nico suggest for the evening?' },
            ],
            transcript: 'Hola, Sofi, soy Nico. [[Me fui|violet]] temprano a lo de mis viejos y vuelvo a la tarde. Tres cosas. Primero: hoy llega un paquete para [[mí|teal]]. ¿[[Lo|orange]] podés recibir [[vos|teal]]? [[Dejámelo|orange]] en mi cuarto, por favor. Segundo: las llaves [[que|blue]] están en la mesa no son [[mías|blue]], son de Raúl, el portero. [[Dáselas|orange]] cuando [[lo|orange]] veas. Tercero: la planta del balcón. Siempre [[me olvido|violet]] de [[regarla|orange]]. ¿[[Me|orange]] hacés el favor? Ah, y a la noche [[te|orange]] invito unas empanadas. [[A mí me|teal]] encantan las de carne; ¿a [[vos|teal]] cuáles [[te|orange]] gustan? Bueno, [[me|violet]] voy, que se hace tarde. ¡Chau!',
            reply: { teacher: 'Tú eres Nico. Tu alumno es Sofía y responde al audio: confirma las tres cosas con pronombres («Sí, te lo dejo…», «Se las doy…») y dice qué empanadas le gustan.', self: 'Responde a Nico en voz alta como Sofía: confirma las tres cosas con pronombres («Sí, te lo dejo en tu cuarto», «Se las doy a Raúl») y di qué empanadas te gustan. (Answer as Sofía: confirm the three things using pronouns.)' } },
        ] },
      ],
    },
    {
      id: 'conversar', label: 'Conversar', icon: '💬', mascot: '/brand/mascot/speaking.webp',
      title: 'Tu casa, tus cosas', coach: 'Habla sin repetir los nombres. Talk without repeating the nouns.',
      steps: [
        { title: 'Habla de tu casa · Talk about your home', blocks: [
          { kind: 'guide', text: { teacher: 'Tú haces las preguntas y tu alumno responde usando pronombres en vez de repetir los nombres. Repite su frase con la forma correcta y sigue con la repregunta.', self: 'Lee cada pregunta y responde en voz alta usando pronombres. Si quieres, escribe tu respuesta. (Read each question and answer aloud using pronouns.)' } },
          { kind: 'talk', cards: [
            { q: '¿Con quién vives? ¿Qué hacen juntos y qué hace cada uno? · Who do you live with? What do you do together and what does each person do?', followUps: ['¿Quién se levanta primero? (Who gets up first?)', '¿Quién cocina? ¿Para quién? (Who cooks? For whom?)'], phrases: ['Vivo [[con…|teal]] / Vivo solo.', '[[Yo|teal]] cocino y [[él / ella|teal]]…', '[[Nos|violet]] levantamos a las…'], hint: 'Pronombre sujeto solo para contrastar: Yo cocino y ella lava.', example: 'Vivo con mi pareja. Yo cocino y ella lava los platos. Ella se levanta primero, a las seis, y yo me levanto a las siete. Los domingos cocinamos juntos para mis padres.', next: 'Ahora, los objetos.' },
            { q: 'Piensa en tres objetos importantes de tu casa. ¿Dónde los compraste o quién te los regaló? · Think of three important objects in your home. Where did you buy them or who gave them to you?', followUps: ['¿Se lo prestarías a un amigo? (Would you lend it to a friend?)', '¿Cuál es el más tuyo? (Which one is most “yours”?)'], phrases: ['¿El sofá? [[Lo|orange]] compré en…', '[[Me la|orange]] regaló mi…', '[[Es mío|blue]] / [[Es nuestro|blue]].'], hint: 'Cosa → lo / la. Persona + cosa → me la, se lo.', example: 'Tengo una lámpara antigua. Me la regaló mi abuela. Es mía, pero la uso con mi hermano. ¿El sofá? Lo compramos en una tienda de segunda mano.', next: 'Ahora, favores.' },
            { q: 'Tu compañero de piso te pide cosas. Responde con pronombres: ¿Me prestás tu cargador? ¿Le das la llave a mi amiga? · Your flatmate asks you for things. Answer with pronouns.', followUps: ['¿Y si no quieres? (And if you don’t want to?)', '¿Y si te lo pide tu jefe, con usted? (And if your boss asks, with usted?)'], phrases: ['Sí, ya [[te lo|orange]] presto.', 'Sí, [[se la|orange]] doy cuando llegue.', 'Lo siento, [[lo|orange]] estoy usando.'], hint: 'Le + lo / la → se lo / se la.', example: 'Sí, claro, ya te lo presto. ¿La llave? Sí, se la doy cuando llegue. Pero el auto no te lo presto, lo estoy usando yo.', next: 'Ahora, tu rutina.' },
            { q: '¿A qué hora te vas de casa? ¿Te dormiste alguna vez en el transporte? ¿De qué te acuerdas de tu primera casa? · When do you leave home? Have you ever fallen asleep on public transport? What do you remember about your first home?', followUps: ['¿Te quedas en casa los domingos? (Do you stay home on Sundays?)', '¿Qué te llevaste cuando te mudaste? (What did you take when you moved?)'], phrases: ['[[Me voy|violet]] de casa a las…', 'Una vez [[me dormí|violet]] en…', '[[Me acuerdo de|violet]]…'], hint: 'Irse, dormirse, acordarse de, quedarse, llevarse.', example: 'Me voy de casa a las ocho. Una vez me dormí en el tren y me desperté en la última estación. Me acuerdo mucho de mi primera casa: tenía un jardín enorme.' },
          ], swap: { teacher: 'Al final, cambian los papeles: tu alumno hace las preguntas y tú respondes con algún error de pronombres a propósito («Le lo doy»). Tu alumno los detecta y los corrige.', self: 'Ahora haz tú las preguntas en voz alta y respóndelas con otra persona en mente: tu madre, un amigo, tu jefe. (Now ask the questions and answer them about someone else.)' } },
        ] },
      ],
    },
    {
      id: 'escribir', label: 'Escribir', icon: '✍', mascot: '/autoestudio/mascot/writing.webp',
      title: 'Un mensaje con favores', coach: 'Sin repetir nombres. Without repeating nouns.',
      steps: [
        { title: 'Me voy de viaje · I’m going away', blocks: [
          { kind: 'guide', text: { teacher: 'Se puede escribir en clase o como tarea. Revisan juntos cada pronombre: ¿a quién o a qué se refiere?, ¿está en el lugar correcto?', self: 'Escribe tu mensaje y toca «Revisar mi texto». Después revisa cada pronombre: ¿a quién se refiere?, ¿está en su lugar? (Write your message and tap “Revisar mi texto”.)' } },
          { kind: 'write', title: 'Instrucciones para tu compañero de piso · Instructions for your flatmate', situation: 'Te vas de viaje una semana. Escribe un mensaje a tu compañero de piso con favores y explicaciones, usando pronombres para no repetir los nombres. (You are going away for a week. Write a message to your flatmate with favours and explanations, using pronouns so you don’t repeat the nouns.)', task: [
            'Di adónde te vas y cuándo vuelves (irse). (Say where you are going and when you are back.)',
            'Pide dos favores con objetos: la planta, el correo, el gato… (Ask two favours with objects.)',
            'Usa al menos una vez dos pronombres juntos: te lo, se la… (Use two pronouns together at least once.)',
            'Explica de quién es algo: es mío, el tuyo… (Say whose something is.)',
            'Termina con un regalo o una invitación para él o ella. (End with a present or an invitation.)',
          ], starters: ['¡Hola!', 'Mañana me voy a…', 'Vuelvo el…', '¿Me haces un favor?', 'La planta…', 'Las llaves…', 'Te lo / Te la…', 'Se lo / Se la…', 'Te traigo…'],
            words: ['me voy', 'lo', 'la', 'le', 'se lo', 'te la', 'conmigo', 'para ti', 'para vos', 'el mío', 'el tuyo', 'que'],
            model: '¡Hola, Nico! Mañana [[me voy|violet]] a Bogotá y vuelvo el domingo. ¿[[Me|orange]] haces unos favores? La planta del balcón: [[riégala|orange]] el miércoles, por favor. Si llega un paquete, [[déjamelo|orange]] en mi cuarto. Las llaves [[que|blue]] están en la entrada son de Raúl: [[se las|orange]] tienes que dar el lunes. La bici azul no es [[mía|blue]], es de mi prima; si [[la|orange]] necesitas, usa [[la tuya|blue]]. [[Te|orange]] dejo dinero para el gas en la mesa. Y el domingo cenamos juntos: [[te|orange]] traigo un regalo de Colombia, solo para [[ti|teal]]. ¡Gracias!',
            minWords: 60,
            checks: [
              { label: 'El verbo irse: me voy, se va… (the verb irse)', pattern: '(?:^|[^\\p{L}])(?:me|te|se|nos|os)\\s+(?:voy|vas|va|vamos|vais|van|fui|fue|fuimos|fueron)(?![\\p{L}])', tip: 'Por ejemplo: «Mañana me voy a Bogotá».' },
              { label: 'Dos pronombres juntos: te lo, se la… (two pronouns together)', pattern: '(?:^|[^\\p{L}])(?:me|te|se|nos|os)\\s+(?:lo|la|los|las)(?![\\p{L}])|\\p{L}+(?:me|te|se|nos|os)(?:lo|la|los|las)(?![\\p{L}])', tip: 'Por ejemplo: «Se las tienes que dar a Raúl».' },
              { label: 'Un posesivo como pronombre: mío, tuyo, el suyo (a possessive pronoun)', pattern: '(?:^|[^\\p{L}])(?:m[ií][oa]s?|tuy[oa]s?|suy[oa]s?|nuestr[oa]s?|vuestr[oa]s?)(?![\\p{L}])', tip: 'Por ejemplo: «La bici no es mía».' },
            ],
            warnings: [
              { pattern: '(?:^|[^\\p{L}])les?\\s+(?:lo|la|los|las)(?![\\p{L}])', why: '«Le» y «les» cambian a **se** delante de lo, la, los, las: **se lo** doy.' },
              { pattern: '(?:^|[^\\p{L}])con\\s+(?:m[ií]|ti)(?![\\p{L}])', why: 'Con «con» se dice **conmigo** y **contigo**.' },
              { pattern: '(?:^|[^\\p{L}])para\\s+(?:yo|t[uú])(?![\\p{L}])', why: 'Después de preposición: para **mí**, para **ti** (o para **vos**).' },
            ] },
        ] },
      ],
    },
    {
      id: 'cerrar', label: 'Cerrar', icon: '✓', mascot: '/brand/mascot/standing.webp',
      title: 'Lo esencial', coach: '¿Qué te llevas hoy? What do you take with you?',
      steps: [
        { title: 'Lo esencial · The essentials', blocks: [
          { kind: 'recap', items: [
            { tone: 'teal', label: 'QUIÉN', formula: 'yo · tú · vos · él… → casi siempre se omite · tras preposición: mí, ti, vos, conmigo, contigo', example: '¿Venís conmigo? Esto es para vos.', caption: 'el verbo ya dice quién; con «con»: conmigo', en: 'the verb already says who; with “con”: conmigo' },
            { tone: 'orange', label: 'OBJETOS', formula: '¿qué? → lo, la, los, las · ¿a quién? → le, les · le + lo → se lo', example: '¿La llave? Se la doy a Nico.', caption: 'primero la persona, después la cosa; antes del verbo o pegado', en: 'person first, then the thing; before the verb or attached' },
            { tone: 'violet', label: 'REFLEXIVOS', formula: 'me, te, se, nos, os · irse, dormirse, acordarse de', example: 'Me ducho y me voy.', caption: 'el pronombre es de la misma persona que el verbo', en: 'the pronoun matches the subject of the verb' },
            { tone: 'blue', label: 'OTROS', formula: 'el mío · este / eso · que, quien, donde · ¿qué?, ¿quién?, ¿dónde?', example: 'La caja que trajiste es la mía.', caption: 'el posesivo concuerda con la cosa; la tilde pregunta', en: 'the possessive agrees with the thing; the accent asks' },
          ] },
          { kind: 'tip', icon: '🔑', title: 'La clave · The key', text: 'Cuando dudes, hazte las cuatro preguntas en orden: **¿quién lo hace?** (sujeto, casi siempre invisible), **¿va después de preposición?** (mí, ti, vos, conmigo), **¿vuelve a la misma persona?** (me, te, se), **¿qué o a quién?** (lo, la / le). Después coloca el pronombre: **antes** del verbo conjugado o **pegado** al infinitivo, al gerundio y al imperativo afirmativo.', en: 'When in doubt, ask the four questions in order: who does it? after a preposition? back to the same person? what or to whom? Then place the pronoun: before the conjugated verb or attached to the infinitive, the gerund and the affirmative imperative.' },
        ] },
        { title: 'Desafío final · Final challenge', mascot: '/brand/mascot/standing-crossed.webp', blocks: [
          { kind: 'choice', title: 'Ocho frases, sin ayuda · Eight sentences, no help', items: [
            { prompt: '¿El paquete? Ya ___ di a Raúl.', options: ['se lo', 'le lo', 'lo le'], answer: 0, why: 'Le + lo → se lo.', en: 'The parcel? I already gave it to Raúl.' },
            { prompt: 'A mis padres ___ encanta Buenos Aires.', options: ['los', 'les', 'se'], answer: 1, why: 'Encantar: persona indirecta, plural → les.', en: 'My parents love Buenos Aires.' },
            { prompt: '¿Esta campera es ___? (de vos)', options: ['tuya', 'tu', 'la tu'], answer: 0, why: 'Después de ser, sin nombre: tuya.', en: 'Is this jacket yours?' },
            { prompt: 'Quiero ___ antes de salir. (ducharse, yo)', options: ['ducharme', 'ducharse', 'me ducharme'], answer: 0, why: 'Pegado al infinitivo y de la misma persona: ducharme.', en: 'I want to have a shower before going out.' },
            { prompt: 'No sé ___ dejé el celular.', options: ['donde', 'dónde', 'que'], answer: 1, why: 'Pregunta indirecta: dónde, con tilde.', en: 'I don’t know where I left my phone.' },
            { prompt: '¿Me esperás? Voy ___. (con + tú)', options: ['con ti', 'contigo', 'con tú'], answer: 1, why: 'Con + tú = contigo.', en: 'Will you wait for me? I’m going with you.' },
            { prompt: 'Ayer estaba tan cansada que ___ en el sillón.', options: ['dormí', 'me dormí', 'la dormí'], answer: 1, why: 'Empezar a dormir: dormirse.', en: 'Yesterday I was so tired that I fell asleep on the sofa.' },
            { prompt: '¿La foto? ___, por favor. (tú)', options: ['Mándamela', 'Me la manda', 'Mándame la'], answer: 0, why: 'Imperativo afirmativo: pronombres pegados y tilde.', en: 'The photo? Send it to me, please.' },
          ] },
        ] },
        { title: 'Ampliación · Le, lo y la en España; consigo', mascot: '/autoestudio/mascot/noting.webp', coach: 'Opcional: un paso más. Optional: one step further.', blocks: [
          { kind: 'lead', text: 'Dos ideas para ir más lejos. Primera: en buena parte de **España** se oye **le** para un hombre como objeto directo: «A Nico **le** veo mañana» (en América: «**lo** veo»). Se acepta para personas masculinas, pero la forma general es **lo**. Segunda: con **se** también existe la forma especial **consigo** («con él mismo / con ella misma»): «Sofía siempre lleva el pasaporte **consigo**». En B1 verás más usos de «se» y de los verbos que cambian.', en: 'Two ideas to go further. First: in much of Spain you hear “le” for a man as a direct object (“le veo”); in Latin America “lo veo”. It is accepted for male people, but the general form is “lo”. Second: “consigo” means “with himself / herself”. In B1 you will see more uses of “se” and of verbs that change meaning.' },
          { kind: 'choice', title: 'Para estudiantes rápidos · For fast learners', items: [
            { prompt: 'En Madrid oyes: «¿A Nico? Le veo mañana». En América se dice…', options: ['Lo veo mañana.', 'Se veo mañana.', 'La veo mañana.'], answer: 0, why: 'La forma general para un hombre como objeto directo es «lo».', en: 'In Madrid you hear “Le veo mañana”. In Latin America people say…' },
            { prompt: 'Sofía siempre lleva el celular ___.', options: ['consigo', 'con sí', 'con se'], answer: 0, why: 'Con + sí (ella misma) = consigo.', en: 'Sofía always carries her phone with her.' },
          ] },
          { kind: 'teacher', text: 'Este paso es opcional. Pregunta final: «¿Qué cosa llevas siempre contigo y a quién nunca se la prestarías?». Tu alumno responde con dos frases y al menos tres pronombres.' },
        ] },
        { title: 'Tus errores y el siguiente paso · Your mistakes and the next step', blocks: [
          { kind: 'review' },
          { kind: 'link', title: 'Siguiente: Clase 072 · Doble negación: nadie, nada, nunca', text: 'Ya eliges cualquier pronombre con las cuatro preguntas: «Se la doy», «Venís conmigo», «Es la mía», «Me voy». La clase 072 retoma la ruta del curso: «Doble negación: nadie, nada, nunca».', en: 'You can now choose any pronoun with the four questions. Class 072 returns to the main route of the course: “Doble negación: nadie, nada, nunca”.', href: '/gramatica/doble-negacion-nadie-nada-nunca', label: 'Ir a la clase 072' },
          { kind: 'restart' },
          { kind: 'teacher', text: 'Pregunta de cierre: tu alumno resume en tres frases lo que se lleva de la clase, con un ejemplo propio de cada familia de pronombres. Tarea: terminar o reescribir el texto de Escribir.' },
        ] },
      ],
    },
  ],
};
