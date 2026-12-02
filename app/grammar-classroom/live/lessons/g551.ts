import type { LiveLesson } from '../types';

/**
 * Lesson 551 · A1 · Los números cardinales: del 0 a los millones (course unit G251, extension
 * requested by the owner on 2026-12-02; studied after G034). It owns all the number-building
 * theory of the course; the A2 class 549 «Las monedas del mundo hispano» builds on it.
 * Scene: Javier runs a charity market at his school in Valencia (books, T-shirts, bracelets) to
 * raise money for the library; Marta orders breakfast for her office at a bakery (the «uno / un /
 * una» dialogue). In the voice message Javier gives his cousin Paula every number of the market.
 * Content, in the order of the series: 0–9, 10–19 (16–19 in one word), 20–29 (one word, accents on
 * 22, 23, 26), 30–99 (three words with «y»), tens 50–90, the «¡Atención!» cases (21, 31, 99), the
 * number one (uno → un / una; veintiún, treinta y un), hundreds (cien / ciento, 200–900 agree in
 * gender, quinientos, setecientos, novecientos), mil, un millón / dos millones (de), prices (euros,
 * céntimos, centavos, «uno con treinta»), ¿Cuánto cuesta(n)? / ¿Cuánto vale(n)?
 * Exercises: figure → word, word → figure, a 9-digit phone number in the audio, ordering, gender
 * agreement, price tags, a 10-number dictation, a guided shop dialogue, a 10-line dialogue of their
 * own and a final test across every scale. Examples and dialogues are original. Instructions use
 * tú; the age table shows vos (owner rule 2026-12-01). Prices are examples, not real quotes.
 */
export const lesson: LiveLesson = {
  id: 551,
  level: 'A1',
  title: 'Los números cardinales: del 0 a los millones',
  subtitle: 'Contar, decir tu edad y tu teléfono, leer precios con céntimos y centavos y escribir bien cada número, del cero al millón.',
  legend: [
    { tone: 'teal', label: 'SERIES · del 0 al 99 (numbers 0–99)' },
    { tone: 'orange', label: 'EL NÚMERO 1 · uno, un, una (number one)' },
    { tone: 'violet', label: 'GRANDES · cien, ciento, mil, millón (big numbers)' },
    { tone: 'blue', label: 'PRECIOS · euros, céntimos, centavos (prices)' },
  ],
  optionNotes: {
    'uno euro': 'Delante de un nombre masculino, «uno» pierde la -o: **un** euro.',
    'veintiuno euros': 'Delante de un nombre masculino: **veintiún** euros.',
    'veintiuno': 'Delante de un nombre masculino, «veintiuno» pierde la -o: **veintiún** días. Sin nombre detrás: «Somos veintiuno».',
    'treinta y uno': 'Delante de un nombre masculino: **treinta y un** días.',
    'noventa y un': 'Con un nombre femenino: **noventa y una** familias.',
    'ciento euros': 'Justo delante del nombre se dice **cien**: cien euros.',
    'cien veinte': 'Si sigue otro número, se dice **ciento**: ciento veinte.',
    'ciento y veinte': 'Entre las centenas y las decenas no va «y»: **ciento veinte**.',
    'cinco cientos': '500 es irregular: **quinientos**.',
    'cincocientas': '500 es irregular: **quinientas**.',
    'sietecientas': '700 es irregular: **setecientas**.',
    'dos cientos': 'Las centenas se escriben en una palabra: **doscientos**.',
    'tres miles': '«Mil» no tiene plural: **tres mil**.',
    'dos millón de': '«Millón» sí tiene plural: dos **millones** de.',
    'dos millones': 'Delante del nombre, «millones» necesita **de**: dos millones de habitantes.',
    'diez y seis': 'Del 16 al 29 se escribe en una palabra: **dieciséis**.',
    'veinte y tres': 'Del 16 al 29 se escribe en una palabra: **veintitrés**.',
    'cuarentaicinco': 'Desde el 31 son tres palabras: **cuarenta y cinco**.',
  },
  stages: [
    {
      id: 'entender', label: 'Entender', icon: '✎', mascot: '/brand/mascot/pointing.webp',
      title: '¿Cuántos? ¿Cuánto cuesta?', coach: 'Del cero al millón. From zero to a million.',
      steps: [
        { title: 'Los números en la vida real · Numbers in real life', blocks: [
          { kind: 'lead', text: 'Javier tiene **veintiún años** y vive en Valencia. Este sábado organiza un **mercadillo solidario** en su antiguo colegio: vende libros, camisetas y pulseras para comprar libros nuevos para la biblioteca. Todo el día usa números: su **edad**, su **teléfono**, los **precios**, el **año** y la **cantidad** de cosas que vende. Hoy aprendes a decir y a escribir todos los números, del **cero** al **millón**.', en: 'Javier is twenty-one and lives in Valencia. This Saturday he is running a charity market at his old school: he sells books, T-shirts and bracelets to buy new books for the library. All day long he uses numbers: his age, his phone number, the prices, the year and the number of things he sells. Today you learn to say and write every number, from zero to a million.' },
          { kind: 'teacher', text: 'Notas para el profesor. Duración: unos 60 minutos con toda la clase (Entender 25, Explorar 5, Practicar 15, Escuchar 8, Conversar 7; Escribir puede ser tarea). Agrupamiento: individual con profesor; en grupo, en parejas: uno dice el número y el otro lo escribe, y cambian. Con alumnos muy principiantes: en la primera sesión solo del 0 al 99 y el número 1 (los cinco primeros pasos de Entender, la clasificación de Explorar y los ejercicios 1, 2, 4 y 5); las centenas, mil, millones y precios quedan para una segunda sesión, y la Ampliación se salta.' },
          { kind: 'guide', text: { teacher: 'Tú lees las tres frases y tu alumno repite. Después tu alumno dice para qué sirve cada número: edad, teléfono o precio.', self: 'Lee las tres frases en voz alta. ¿Qué número es una edad, cuál un teléfono y cuál un precio? (Which number is an age, a phone number, a price?)' } },
          { kind: 'compare', title: 'Tres usos de todos los días · Three everyday uses', columns: [
            { tone: 'teal', label: 'LA EDAD', sentence: 'Tengo [[veintiún|orange]] años.', idea: '¿Cuántos años tienes?', en: 'I am twenty-one.' },
            { tone: 'teal', label: 'EL TELÉFONO', sentence: 'Mi número es el [[seis, cuatro, cinco, setenta y ocho…|teal]]', idea: '¿Cuál es tu número de teléfono?', en: 'My number is six, four, five, seventy-eight…' },
            { tone: 'blue', label: 'EL PRECIO', sentence: 'El libro cuesta [[un euro con treinta|blue]].', idea: '¿Cuánto cuesta?', en: 'The book costs one euro thirty.' },
          ] },
          { kind: 'table', title: '¿Cuántos años tienes? · How old are you?', head: ['Persona', 'Pregunta', 'Respuesta'], rows: [
            ['tú', '¿Cuántos años **tienes**?', 'Tengo veintiún años.'],
            ['vos', '¿Cuántos años **tenés**?', 'Tengo treinta y un años.'],
            ['usted', '¿Cuántos años **tiene**?', 'Tengo noventa y nueve años.'],
          ], note: 'La edad se dice con **tener**: tengo veintiún años (no «soy veintiún años»).' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: '¿Cuántos años tiene Javier?', options: ['Veintiún años.', 'Doce años.', 'Treinta y un años.'], answer: 0, why: '«Javier tiene veintiún años».', en: 'How old is Javier?' },
            { prompt: 'Para decir la edad en español usas el verbo…', options: ['tener.', 'ser.', 'estar.'], answer: 0, why: 'Tengo veintiún años.', en: 'To say your age in Spanish you use the verb…' },
          ] },
        ] },
        { title: 'Del 0 al 9 · From 0 to 9', mascot: '/brand/mascot/studying.webp', coach: 'Cero, uno, dos, tres…', blocks: [
          { kind: 'guide', text: { teacher: 'Tú dices los números en orden y tu alumno repite. Después tú dices un número al azar y tu alumno lo señala en la tabla.', self: 'Lee la tabla en voz alta dos veces. Después tapa la columna de las palabras y di cada número. (Read the table aloud twice, then cover the words and say each number.)' } },
          { kind: 'table', title: 'Los diez primeros · The first ten', head: ['Número', 'Se dice', 'Número', 'Se dice'], rows: [
            ['0', '[[cero|teal]]', '5', '[[cinco|teal]]'],
            ['1', '[[uno|teal]]', '6', '[[seis|teal]]'],
            ['2', '[[dos|teal]]', '7', '[[siete|teal]]'],
            ['3', '[[tres|teal]]', '8', '[[ocho|teal]]'],
            ['4', '[[cuatro|teal]]', '9', '[[nueve|teal]]'],
          ], note: 'Con estos diez números ya puedes decir un número de teléfono cifra por cifra: seis, cuatro, cinco…' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'Mi hermano pequeño tiene 7 años: «Tiene ___ años».', options: ['seis', 'siete', 'nueve'], answer: 1, why: '7 = siete.', en: 'My little brother is 7.' },
            { prompt: 'El código del portal es 0-4-8: «Cero, ___, ocho».', options: ['cuatro', 'catorce', 'cinco'], answer: 0, why: '4 = cuatro.', en: 'The door code is 0-4-8.' },
          ] },
        ] },
        { title: 'Del 10 al 19 · From 10 to 19', mascot: '/brand/mascot/studying.webp', coach: 'Once, doce… dieciséis.', blocks: [
          { kind: 'concept', tone: 'teal', label: 'DEL 10 AL 19', question: '¿Cómo digo 10, 11, 16, 19?', en: 'How do I say 10, 11, 16, 19?', formula: ['10 al 15 → una palabra propia: diez, once, doce, trece, catorce, quince', '16 al 19 → dieci + número, en una palabra: dieciséis, diecisiete…'],
            meaning: 'Del 10 al 15 cada número tiene su propia palabra y hay que aprenderla de memoria. Del 16 al 19 el número se forma con **dieci-** (diez y…) más la unidad, todo **en una palabra**: dieci**séis**, dieci**siete**, dieci**ocho**, dieci**nueve**. El **16** lleva tilde: diecis**é**is.',
            examples: [
              { es: 'Mi prima tiene [[quince|teal]] años.', en: 'My cousin is fifteen.' },
              { es: 'El colegio está en el número [[dieciséis|teal]].', en: 'The school is at number sixteen.' },
              { es: 'Hay [[doce|teal]] mesas en el patio.', en: 'There are twelve tables in the playground.' },
            ],
            note: 'No se escribe «diez y seis»: se escribe **dieciséis**, en una palabra.' },
          { kind: 'table', title: 'Del 10 al 19 · From 10 to 19', head: ['Número', 'Se dice', 'Número', 'Se dice'], rows: [
            ['10', '[[diez|teal]]', '15', '[[quince|teal]]'],
            ['11', '[[once|teal]]', '16', '[[dieciséis|teal]]'],
            ['12', '[[doce|teal]]', '17', '[[diecisiete|teal]]'],
            ['13', '[[trece|teal]]', '18', '[[dieciocho|teal]]'],
            ['14', '[[catorce|teal]]', '19', '[[diecinueve|teal]]'],
          ] },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'En el autobús hay 14 personas: «Hay ___ personas».', options: ['cuarenta', 'catorce', 'cuatro'], answer: 1, why: '14 = catorce. (40 es cuarenta.)', en: 'There are 14 people on the bus.' },
            { prompt: 'El 16 se escribe…', options: ['dieciséis', 'diez y seis', 'dieziséis'], answer: 0, why: 'Una palabra, con «c» y con tilde: dieciséis.', en: 'How do you write 16?' },
          ] },
        ] },
        { title: 'Del 20 al 29: una sola palabra · One single word', mascot: '/brand/mascot/speaking.webp', coach: 'Veintiuno, veintidós, veintitrés…', blocks: [
          { kind: 'concept', tone: 'teal', label: 'DEL 20 AL 29', question: '¿Cómo digo 21, 22, 26?', en: 'How do I say 21, 22, 26?', formula: ['20 → veinte', '21 al 29 → veinti + número, en una palabra', 'tilde en 22, 23 y 26: veintidós, veintitrés, veintiséis'],
            meaning: 'El 20 es **veinte**. Del 21 al 29 la «e» final cambia a **i** y el número va pegado: **veinti**uno, **veinti**dós, **veinti**nueve. Todo es **una sola palabra**. Tres números llevan tilde: veinti**dós** (22), veinti**trés** (23) y veinti**séis** (26).',
            examples: [
              { es: 'Mañana cumplo [[veintidós|teal]] años.', en: 'Tomorrow I turn twenty-two.' },
              { es: 'En mi clase somos [[veintiséis|teal]].', en: 'There are twenty-six of us in my class.' },
              { es: 'El autobús [[veintitrés|teal]] va a la playa.', en: 'The number twenty-three bus goes to the beach.' },
            ],
            note: 'No se escribe «veinte y dos»: se escribe **veintidós**, en una palabra.' },
          { kind: 'table', title: 'Del 20 al 29 · From 20 to 29', head: ['Número', 'Se dice', 'Número', 'Se dice'], rows: [
            ['20', '[[veinte|teal]]', '25', '[[veinticinco|teal]]'],
            ['21', '[[veintiuno|teal]]', '26', '[[veintiséis|teal]]'],
            ['22', '[[veintidós|teal]]', '27', '[[veintisiete|teal]]'],
            ['23', '[[veintitrés|teal]]', '28', '[[veintiocho|teal]]'],
            ['24', '[[veinticuatro|teal]]', '29', '[[veintinueve|teal]]'],
          ] },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'El 23 se escribe…', options: ['veinte y tres', 'veintitrés', 'veintitres'], answer: 1, why: 'Una palabra y con tilde: veintitrés.', en: 'How do you write 23?' },
            { prompt: 'El cumpleaños de Paula es el día 28: «el día ___».', options: ['veintiocho', 'dieciocho', 'veinte ocho'], answer: 0, why: '28 = veintiocho, en una palabra.', en: 'Paula’s birthday is on the 28th.' },
          ] },
        ] },
        { title: 'Del 30 al 99: tres palabras con «y» · Three words with “y”', mascot: '/brand/mascot/standing.webp', coach: 'Treinta y uno, cuarenta y dos…', blocks: [
          { kind: 'concept', tone: 'teal', label: 'DEL 30 AL 99', question: '¿Cómo digo 31, 45, 99?', en: 'How do I say 31, 45, 99?', formula: ['decena + y + unidad', '31 → treinta y uno · 45 → cuarenta y cinco', 'tres palabras separadas'],
            meaning: 'Desde el 31 el número tiene **tres palabras**: la decena, **y**, y la unidad: treinta **y** uno, cuarenta **y** cinco, noventa **y** nueve. Las decenas redondas son una sola palabra: treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa.',
            examples: [
              { es: 'El colegio tiene [[treinta y una|orange]] aulas.', en: 'The school has thirty-one classrooms.' },
              { es: 'Mi abuelo tiene [[setenta y ocho|teal]] años.', en: 'My grandfather is seventy-eight.' },
              { es: 'Llama al [[noventa y nueve|teal]], es la extensión de la biblioteca.', en: 'Call ninety-nine, it’s the library’s extension.' },
            ],
            note: 'Nunca en una palabra: no «treintaiuno», sino **treinta y uno**; y delante de un nombre masculino, **treinta y un** euros (tres palabras).' },
          { kind: 'table', title: 'Del 30 al 41… y el 99 · From 30 to 41… and 99', head: ['Número', 'Se dice', 'Número', 'Se dice'], rows: [
            ['30', '[[treinta|teal]]', '36', '[[treinta y seis|teal]]'],
            ['31', '[[treinta y uno|teal]]', '37', '[[treinta y siete|teal]]'],
            ['32', '[[treinta y dos|teal]]', '38', '[[treinta y ocho|teal]]'],
            ['33', '[[treinta y tres|teal]]', '39', '[[treinta y nueve|teal]]'],
            ['34', '[[treinta y cuatro|teal]]', '40', '[[cuarenta|teal]]'],
            ['35', '[[treinta y cinco|teal]]', '41', '[[cuarenta y uno|teal]]'],
            ['…', '…', '99', '[[noventa y nueve|teal]]'],
          ], note: 'El patrón no cambia hasta el 99: cuarenta y dos, cincuenta y tres, sesenta y cuatro…' },
          { kind: 'table', title: 'Las decenas · The tens', head: ['Número', 'Se dice'], rows: [
            ['50', '[[cincuenta|teal]]'],
            ['60', '[[sesenta|teal]]'],
            ['70', '[[setenta|teal]]'],
            ['80', '[[ochenta|teal]]'],
            ['90', '[[noventa|teal]]'],
          ], note: 'Ojo con dos parejas que suenan parecido: **sesenta** (60) y **setenta** (70).' },
          { kind: 'tip', icon: '⚠️', title: '¡Atención! · Watch out!', text: 'Tres casos que hay que mirar dos veces. **21** = veinti**uno**: una palabra. **31** = treinta **y uno**: tres palabras. **99** = noventa **y nueve**: tres palabras. Lo difícil está siempre en la **terminación** y en la **y**.', en: 'Three cases worth a second look. 21 = veintiuno: one word. 31 = treinta y uno: three words. 99 = noventa y nueve: three words. The tricky part is always the ending and the “y”.' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'El 45 se escribe…', options: ['cuarentaicinco', 'cuarenta y cinco', 'cuarenta cinco'], answer: 1, why: 'Tres palabras: cuarenta y cinco.', en: 'How do you write 45?' },
            { prompt: 'La biblioteca abre a las 9 y tiene 60 sillas: «___ sillas».', options: ['Setenta', 'Sesenta', 'Seis'], answer: 1, why: '60 = sesenta. (70 = setenta.)', en: 'The library opens at 9 and has 60 chairs.' },
            { prompt: '¿Qué número tiene tres palabras?', options: ['veintiuno', 'treinta y uno', 'dieciséis'], answer: 1, why: 'Desde el 31, tres palabras con «y».', en: 'Which number has three words?' },
          ] },
        ] },
        { title: 'El número 1: uno, un, una · The number one', mascot: '/brand/mascot/pointing.webp', coach: 'Un café, una tostada… y uno, gracias.', blocks: [
          { kind: 'concept', tone: 'orange', label: 'EL NÚMERO 1', question: '¿Uno, un o una?', en: 'Uno, un or una?', formula: ['+ nombre masculino → un: un café, veintiún años, treinta y un euros', '+ nombre femenino → una: una tostada, veintiuna sillas, treinta y una mesas', 'sin nombre → uno: «¿Cuántos quieres?» «Uno.»'],
            meaning: 'El número 1 cambia según la palabra que tiene detrás. Delante de un nombre **masculino** pierde la -o: **un** libro. Delante de un nombre **femenino** es **una**: **una** camiseta. Si no hay nombre detrás, se queda en **uno**: «Somos treinta y uno». Lo mismo pasa con 21, 31, 41… 91: veinti**ún** libros, veinti**una** camisetas, cuarenta y **un** euros, cuarenta y **una** pulseras.',
            examples: [
              { es: 'Para mí, [[un|orange]] café y [[una|orange]] tostada.', en: 'For me, a coffee and a slice of toast.' },
              { es: 'Tengo [[veintiún|orange]] años y mi hermana, [[veintiuno|orange]] también.', en: 'I am twenty-one and my sister is twenty-one too.' },
              { es: 'En mi calle viven [[noventa y una|orange]] familias.', en: 'Ninety-one families live on my street.' },
            ],
            note: '**Veintiún** lleva tilde: veinti**ú**n años. **Veintiuna** no lleva.' },
          { kind: 'explore', title: 'En la panadería · At the bakery', setting: 'Una panadería de Valencia, a las ocho de la mañana. Marta pide el desayuno para la oficina. (A bakery in Valencia at eight in the morning. Marta orders breakfast for her office.)', lines: [
            { who: 'Panadero', text: 'Buenos días. ¿Qué desea?', en: 'Good morning. What would you like?' },
            { who: 'Marta', text: 'Para mí, [[un|orange]] café con leche y [[una|orange]] tostada con mantequilla.', en: 'For me, a white coffee and a slice of buttered toast.' },
            { who: 'Panadero', text: '¿Un cruasán también? ¿Uno o dos?', en: 'A croissant too? One or two?' },
            { who: 'Marta', text: '[[Uno|orange]], gracias. Y para la oficina somos [[veintiuno|orange]]: [[veintiún|orange]] bocadillos y [[veintiuna|orange]] botellas de agua.', en: 'One, thanks. And for the office there are twenty-one of us: twenty-one sandwiches and twenty-one bottles of water.' },
            { who: 'Panadero', text: '¡Cuánta comida! ¿Algo más?', en: 'That’s a lot of food! Anything else?' },
            { who: 'Marta', text: 'Sí, para la reunión de la tarde: [[treinta y un|orange]] cafés y [[treinta y una|orange]] magdalenas.', en: 'Yes, for the afternoon meeting: thirty-one coffees and thirty-one muffins.' },
            { who: 'Panadero', text: 'Perfecto. Lo preparo todo para las once.', en: 'Perfect. I’ll have it all ready for eleven.' },
          ], notes: {
            'un': 'Café es masculino → **un** café.',
            'una': 'Tostada es femenino → **una** tostada.',
            'Uno': 'Sin nombre detrás (un cruasán, ya se sabe) → **uno**.',
            'veintiuno': 'Sin nombre detrás: «somos **veintiuno**».',
            'veintiún': 'Bocadillos es masculino → **veintiún** bocadillos, con tilde.',
            'veintiuna': 'Botellas es femenino → **veintiuna** botellas.',
            'treinta y un': 'Cafés es masculino → **treinta y un** cafés (tres palabras).',
            'treinta y una': 'Magdalenas es femenino → **treinta y una** magdalenas.',
          } },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: '—¿Cuántos hermanos tienes? —___.', options: ['Un', 'Uno', 'Una'], answer: 1, why: 'Sin nombre detrás: uno.', en: '“How many brothers and sisters do you have?” “One.”' },
            { prompt: 'Quiero ___ camiseta verde.', options: ['un', 'uno', 'una'], answer: 2, why: 'Camiseta es femenino: una.', en: 'I want a green T-shirt.' },
            { prompt: 'Mayo tiene ___ días.', options: ['treinta y uno', 'treinta y un', 'treinta y una'], answer: 1, why: 'Días es masculino: treinta y un días.', en: 'May has thirty-one days.' },
          ] },
        ] },
        { title: 'Cien, ciento y las centenas · Hundreds', mascot: '/brand/mascot/studying.webp', coach: 'Cien libros, ciento uno, doscientas camisetas.', blocks: [
          { kind: 'concept', tone: 'violet', label: 'CIEN Y CIENTO', question: '¿Cien o ciento?', en: 'Cien or ciento?', formula: ['100 solo o delante de un nombre → cien: cien libros', '100 delante de mil o millones → cien: cien mil, cien millones', '101 a 199 → ciento + número: ciento uno, ciento cincuenta'],
            meaning: '**Cien** es el 100 redondo: «Tengo **cien**», «**cien** libros», «**cien** mil personas». Si después viene otro número más pequeño, se dice **ciento**: **ciento** uno, **ciento** veinte, **ciento** noventa y nueve. Entre «ciento» y el número que sigue **no va «y»**: ciento veinte (no «ciento y veinte»).',
            examples: [
              { es: 'Este año el colegio cumple [[cien|violet]] años.', en: 'This year the school turns a hundred.' },
              { es: 'Ya tenemos [[ciento cincuenta|violet]] libros.', en: 'We already have a hundred and fifty books.' },
              { es: 'El aula [[ciento uno|violet]] está en el primer piso.', en: 'Classroom one hundred and one is on the first floor.' },
            ],
            note: 'La **y** solo va entre la decena y la unidad: ciento cuarenta **y** cinco.' },
          { kind: 'concept', tone: 'violet', label: 'LAS CENTENAS', question: '¿Cómo digo 200, 500, 700?', en: 'How do I say 200, 500, 700?', formula: ['200–900 → una palabra: doscientos, trescientos…', 'concuerdan con el nombre: doscientos niños · doscientas niñas', 'irregulares: quinientos (500), setecientos (700), novecientos (900)'],
            meaning: 'Del 200 al 900 cada centena es **una palabra** y **concuerda en género** con el nombre: doscient**os** niños, doscient**as** niñas; quinient**os** libros, quinient**as** camisetas. Casi todas se forman con el número + **-cientos**, pero tres son irregulares: **quinientos** (no «cinco cientos»), **setecientos** (no «sietecientos») y **novecientos** (no «nuevecientos»).',
            examples: [
              { es: 'En el colegio hay [[doscientos|violet]] niños y [[doscientas|violet]] niñas.', en: 'There are two hundred boys and two hundred girls at the school.' },
              { es: 'Vendemos [[quinientas|violet]] camisetas.', en: 'We are selling five hundred T-shirts.' },
              { es: 'La sala tiene [[setecientos|violet]] asientos.', en: 'The hall has seven hundred seats.' },
            ],
            note: '**Seiscientos** se escribe con dos eses: sei**s**cientos.' },
          { kind: 'table', title: 'Las centenas · The hundreds', head: ['Número', 'Se dice', 'Ejemplo'], rows: [
            ['100', '[[cien|violet]]', 'cien sillas'],
            ['⚠️ **101**', '[[ciento uno|violet]]', 'ciento un libros · ciento una mesas'],
            ['200', '[[doscientos / doscientas|violet]]', 'doscientos niños · doscientas niñas'],
            ['300', '[[trescientos / trescientas|violet]]', 'trescientas pulseras'],
            ['400', '[[cuatrocientos / cuatrocientas|violet]]', 'cuatrocientos euros'],
            ['⚠️ **500**', '[[quinientos / quinientas|violet]]', 'quinientas camisetas'],
            ['600', '[[seiscientos / seiscientas|violet]]', 'seiscientos kilómetros'],
            ['⚠️ **700**', '[[setecientos / setecientas|violet]]', 'setecientas personas'],
            ['800', '[[ochocientos / ochocientas|violet]]', 'ochocientos metros'],
            ['⚠️ **900**', '[[novecientos / novecientas|violet]]', 'novecientas páginas'],
          ], note: 'Las filas con ⚠️ son las que más se fallan: **ciento uno**, **quinientos**, **setecientos** y **novecientos**.' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'La mochila cuesta 100 euros: «Cuesta ___ euros».', options: ['ciento', 'cien', 'un ciento'], answer: 1, why: 'Justo delante del nombre: cien.', en: 'The backpack costs 100 euros.' },
            { prompt: 'Hay 200 niñas en el colegio: «Hay ___ niñas».', options: ['doscientos', 'doscientas', 'dos cientas'], answer: 1, why: 'Niñas es femenino: doscientas.', en: 'There are 200 girls at the school.' },
            { prompt: 'El 900 se dice…', options: ['nuevecientos', 'novecientos', 'nueve cientos'], answer: 1, why: '900 es irregular: novecientos.', en: 'How do you say 900?' },
          ] },
        ] },
        { title: 'Mil y millones · Thousands and millions', mascot: '/brand/mascot/walking.webp', coach: 'Mil, dos mil… un millón.', blocks: [
          { kind: 'concept', tone: 'violet', label: 'MIL Y MILLÓN', question: '¿Cómo digo 1.000, 2.000, 1.000.000?', en: 'How do I say 1,000, 2,000, 1,000,000?', formula: ['1.000 → mil (sin «un») · 2.000 → dos mil', 'mil no tiene plural: diez mil, cien mil', '1.000.000 → un millón · 2.000.000 → dos millones', 'millón / millones + de + nombre'],
            meaning: '**Mil** nunca lleva «un» y **no cambia**: mil, dos mil, diez mil, cien mil. **Millón** es diferente: lleva **un** (un millón), tiene **plural** (dos millones) y delante de un nombre necesita **de**: un millón **de** euros, dos millones **de** habitantes.',
            examples: [
              { es: 'Queremos juntar [[dos mil|violet]] euros para la biblioteca.', en: 'We want to raise two thousand euros for the library.' },
              { es: 'Valencia tiene casi [[un millón de|violet]] habitantes con su área.', en: 'Valencia has almost a million inhabitants with its surrounding area.' },
              { es: 'Mi país tiene [[cuarenta y ocho millones de|violet]] habitantes.', en: 'My country has forty-eight million inhabitants.' },
            ],
            note: 'Los años se dicen como números: 2026 = **dos mil veintiséis**; 1999 = **mil novecientos noventa y nueve**.' },
          { kind: 'table', title: 'Miles y millones · Thousands and millions', head: ['Número', 'Se dice', 'Ejemplo'], rows: [
            ['1.000', '[[mil|violet]]', 'mil personas'],
            ['2.000', '[[dos mil|violet]]', 'dos mil euros'],
            ['10.000', '[[diez mil|violet]]', 'diez mil libros'],
            ['100.000', '[[cien mil|violet]]', 'cien mil habitantes'],
            ['1.000.000', '[[un millón|violet]]', 'un millón de euros'],
            ['2.000.000', '[[dos millones|violet]]', 'dos millones de personas'],
          ], note: 'En España y en casi toda Sudamérica se escribe 1.000 (punto para los miles) y 1,30 (coma para los decimales). En México y Centroamérica, al revés: 1,000 y 1.30. En los años no se pone punto: 2026.' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'El concierto tiene 1.000 entradas: «Hay ___ entradas».', options: ['un mil', 'mil', 'miles'], answer: 1, why: 'Mil no lleva «un»: mil entradas.', en: 'The concert has 1,000 tickets.' },
            { prompt: 'La ciudad tiene 3.000 estudiantes: «Tiene ___ estudiantes».', options: ['tres miles', 'tres mil', 'tres mil de'], answer: 1, why: 'Mil no tiene plural ni «de»: tres mil.', en: 'The city has 3,000 students.' },
            { prompt: 'Madrid tiene 3.000.000 de habitantes: «Tiene tres ___ habitantes».', options: ['millón de', 'millones', 'millones de'], answer: 2, why: 'Plural y con «de»: tres millones de habitantes.', en: 'Madrid has 3,000,000 inhabitants.' },
          ] },
        ] },
        { title: 'Precios: euros, céntimos y centavos · Prices', mascot: '/brand/mascot/speaking.webp', coach: '¿Cuánto cuesta? Uno con treinta.', blocks: [
          { kind: 'concept', tone: 'blue', label: 'PRECIOS', question: '¿Cómo pregunto y digo un precio?', en: 'How do I ask and say a price?', formula: ['¿Cuánto cuesta / vale + una cosa?', '¿Cuánto cuestan / valen + varias cosas?', '1 € → un euro · 2 € → dos euros · 3 $ → tres dólares', '0,30 € → treinta céntimos · 0,30 $ → treinta centavos'],
            meaning: 'Para preguntar un precio usas **¿Cuánto cuesta?** o **¿Cuánto vale?**; con varias cosas, **¿Cuánto cuestan?** o **¿Cuánto valen?** La parte pequeña del euro se llama **céntimo**; la del dólar y del peso, **centavo**. Para decir un precio con decimales usas **con**: 1,30 € = **un euro con treinta** o, más corto, **uno con treinta**. Delante de «euro» o «dólar», el 1 es **un**: un euro, veintiún euros (nunca «uno euro» ni «veintiuno euros»).',
            examples: [
              { es: '—¿[[Cuánto cuesta|blue]] este libro? —[[Uno con treinta|blue]].', en: '“How much is this book?” “One thirty.”' },
              { es: '—¿[[Cuánto valen|blue]] las pulseras? —[[Cincuenta céntimos|blue]] cada una.', en: '“How much are the bracelets?” “Fifty cents each.”' },
              { es: 'En Quito el pan cuesta [[treinta centavos|blue]].', en: 'In Quito bread costs thirty cents.' },
            ],
            note: 'Con dos decimales: 89,90 € = **ochenta y nueve euros con noventa**.' },
          { kind: 'table', title: 'Los precios · Prices', head: ['Precio', 'Se dice'], rows: [
            ['0,30 €', '[[treinta céntimos|blue]]'],
            ['0,30 $', '[[treinta centavos|blue]]'],
            ['1 €', '[[un euro|blue]]'],
            ['1,30 €', '[[uno con treinta|blue]] · un euro con treinta'],
            ['2 €', '[[dos euros|blue]]'],
            ['3 $', '[[tres dólares|blue]]'],
            ['21 €', '[[veintiún euros|blue]]'],
            ['89,90 €', '[[ochenta y nueve con noventa|blue]]'],
          ], note: 'Los céntimos son del euro (España). Los centavos son del dólar y de los pesos (América).' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: '¿Cuánto ___ estas gafas?', options: ['cuesta', 'cuestan', 'cuestas'], answer: 1, why: 'Las gafas: plural → cuestan.', en: 'How much are these glasses?' },
            { prompt: 'Un café cuesta 1 €: «Cuesta ___».', options: ['uno euro', 'un euro', 'una euro'], answer: 1, why: 'Euro es masculino: un euro.', en: 'A coffee costs €1.' },
            { prompt: 'En Ecuador, 0,25 $ se dice…', options: ['veinticinco centavos', 'veinticinco céntimos', 'veinticinco dólares'], answer: 0, why: 'Con dólares: centavos.', en: 'In Ecuador, $0.25 is said…' },
          ] },
        ] },
        { title: 'Errores frecuentes · Common mistakes', mascot: '/brand/mascot/standing-crossed.webp', coach: '¿Dónde está el error? Where is the mistake?', blocks: [
          { kind: 'guide', text: { teacher: 'Tú lees la frase con el error y tu alumno explica qué falla. Después aparece la corrección y tu alumno la lee en voz alta.', self: 'Lee cada frase y busca el error. Toca para ver la corrección y léela en voz alta. (Find the mistake, then read the correction aloud.)' } },
          { kind: 'mistakes', title: '¿Dónde está el error? · Where is the mistake?', items: [
            { wrong: 'Tengo veintiuno años.', right: 'Tengo veintiún años.', why: 'Delante de un nombre masculino: veintiún.' },
            { wrong: 'El café cuesta uno euro.', right: 'El café cuesta un euro.', why: 'Delante de un nombre masculino: un.' },
            { wrong: 'En mi clase hay veinte y dos alumnos.', right: 'En mi clase hay veintidós alumnos.', why: 'Del 16 al 29, una palabra.' },
            { wrong: 'Son treintaiún euros.', right: 'Son treinta y un euros.', why: 'Desde el 31, tres palabras.' },
            { wrong: 'En el edificio viven noventa y un familias.', right: 'En el edificio viven noventa y una familias.', why: 'Familias es femenino: noventa y una.' },
            { wrong: 'La mochila cuesta ciento euros.', right: 'La mochila cuesta cien euros.', why: 'Justo delante del nombre: cien.' },
            { wrong: 'Tengo cinco cientos libros.', right: 'Tengo quinientos libros.', why: '500 es irregular: quinientos.' },
            { wrong: 'Hay doscientos niñas en el patio.', right: 'Hay doscientas niñas en el patio.', why: 'Las centenas concuerdan: doscientas niñas.' },
            { wrong: 'Vinieron un mil personas.', right: 'Vinieron mil personas.', why: 'Mil no lleva «un».' },
            { wrong: 'La ciudad tiene un millón habitantes.', right: 'La ciudad tiene un millón de habitantes.', why: 'Millón + de + nombre.' },
            { wrong: 'El viaje es de seicientos kilómetros.', right: 'El viaje es de seiscientos kilómetros.', why: 'Seiscientos, con dos eses.' },
            { wrong: '¿Cuánto cuesta las gafas?', right: '¿Cuánto cuestan las gafas?', why: 'Las gafas son plural: cuestan.' },
          ] },
          { kind: 'teacher', text: 'Cierre de Entender: tú dices cinco números de escalas distintas (por ejemplo 16, 31, 101, 2.000 y 1,30 €) y tu alumno los escribe en cifras. Después tu alumno dice su edad, el número de su casa y el precio de algo que lleva puesto.' },
        ] },
      ],
    },
    {
      id: 'explorar', label: 'Explorar', icon: '🔎', mascot: '/brand/mascot/walking.webp',
      title: 'El mercadillo solidario', coach: 'Toca las palabras marcadas. Tap the marked words.',
      steps: [
        { title: 'En el puesto de Javier · At Javier’s stall', blocks: [
          { kind: 'guide', text: { teacher: 'Leen el diálogo con papeles: tú eres Javier y tu alumno es Andrés. Después tu alumno toca cada palabra marcada y dice el número en cifras.', self: 'Lee el diálogo en voz alta. Después toca cada palabra marcada y di el número en cifras. (Tap each marked word and say the number in figures.)' } },
          { kind: 'explore', title: 'Sábado por la mañana', setting: 'El patio de un colegio de Valencia. Javier atiende un puesto del mercadillo solidario. Andrés, un vecino, quiere comprar. (A school playground in Valencia. Javier runs a stall at the charity market. Andrés, a neighbour, wants to buy something.)', lines: [
            { who: 'Andrés', text: 'Hola. ¿[[Cuánto cuestan|blue]] los libros?', en: 'Hi. How much are the books?' },
            { who: 'Javier', text: 'Los pequeños, [[un euro|blue]]. Los grandes, [[uno con treinta|blue]].', en: 'The small ones, one euro. The big ones, one thirty.' },
            { who: 'Andrés', text: '¿Y las camisetas?', en: 'And the T-shirts?' },
            { who: 'Javier', text: '[[Tres euros|blue]] cada una. Tenemos [[quinientas|violet]], de todas las tallas.', en: 'Three euros each. We have five hundred, in every size.' },
            { who: 'Andrés', text: 'Pues quiero [[una|orange]] camiseta verde y [[dos|teal]] libros grandes.', en: 'Then I’d like a green T-shirt and two big books.' },
            { who: 'Javier', text: 'Una camiseta y dos libros… son [[cinco euros con sesenta|blue]].', en: 'One T-shirt and two books… that’s five euros sixty.' },
            { who: 'Andrés', text: '¿Y para qué es el dinero?', en: 'And what is the money for?' },
            { who: 'Javier', text: 'Para la biblioteca. Queremos juntar [[dos mil|violet]] euros y comprar [[doscientos|violet]] libros nuevos.', en: 'For the library. We want to raise two thousand euros and buy two hundred new books.' },
            { who: 'Andrés', text: '¡Qué bien! ¿Cuántos voluntarios son?', en: 'Great! How many volunteers are there?' },
            { who: 'Javier', text: 'Somos [[veintiuno|orange]]. La mayor es la señora Ruiz: tiene [[noventa y nueve|teal]] años.', en: 'There are twenty-one of us. The oldest is Mrs Ruiz: she is ninety-nine.' },
            { who: 'Andrés', text: '¡Increíble! Aquí tienes [[diez euros|blue]]. Quédate con el cambio para la biblioteca.', en: 'Amazing! Here’s ten euros. Keep the change for the library.' },
            { who: 'Javier', text: '¡Muchas gracias! Son [[cuatro euros con cuarenta|blue]] más para los libros.', en: 'Thank you so much! That’s four euros forty more for the books.' },
          ], notes: {
            'Cuánto cuestan': 'Los libros: plural → **¿Cuánto cuestan?**',
            'un euro': '1 € → **un** euro: delante de un nombre masculino.',
            'uno con treinta': '1,30 € → **uno con treinta** (un euro con treinta céntimos).',
            'Tres euros': '3 € → **tres euros**.',
            'quinientas': '500 camisetas: irregular y en femenino → **quinientas**.',
            'una': 'Camiseta es femenino → **una** camiseta.',
            'dos': '2 → **dos** libros.',
            'cinco euros con sesenta': '3 € + 1,30 € + 1,30 € = 5,60 € → **cinco euros con sesenta**.',
            'dos mil': '2.000 → **dos mil**: «mil» no cambia en plural.',
            'doscientos': '200 libros → **doscientos**, en masculino.',
            'veintiuno': 'Sin nombre detrás: «Somos **veintiuno**».',
            'noventa y nueve': '99 → **noventa y nueve**: tres palabras.',
            'diez euros': '10 € → **diez euros**.',
            'cuatro euros con cuarenta': '10 € − 5,60 € = 4,40 € → **cuatro euros con cuarenta**.',
          } },
          { kind: 'choice', title: '¿Entendiste? · Did you understand?', items: [
            { prompt: '¿Cuánto cuesta un libro grande?', options: ['Un euro.', 'Uno con treinta.', 'Tres euros.'], answer: 1, why: '«Los grandes, uno con treinta».', en: 'How much is a big book?' },
            { prompt: '¿Cuántas camisetas tienen?', options: ['Cincuenta.', 'Quinientas.', 'Quince.'], answer: 1, why: '«Tenemos quinientas».', en: 'How many T-shirts do they have?' },
            { prompt: '¿Cuánto dinero quieren juntar?', options: ['Doscientos euros.', 'Dos mil euros.', 'Diez euros.'], answer: 1, why: '«Queremos juntar dos mil euros».', en: 'How much money do they want to raise?' },
            { prompt: '¿Cuántos años tiene la señora Ruiz?', options: ['Noventa y nueve.', 'Veintiuno.', 'Diecinueve.'], answer: 0, why: '«Tiene noventa y nueve años».', en: 'How old is Mrs Ruiz?' },
          ] },
        ] },
        { title: '¿Una palabra o varias? · One word or several?', mascot: '/brand/mascot/kneeling.webp', blocks: [
          { kind: 'classify', title: 'Clasifica cada número · Sort each number', categories: [
            { id: 'una', label: 'UNA PALABRA', tone: 'teal' },
            { id: 'varias', label: 'VARIAS PALABRAS', tone: 'violet' },
          ], items: [
            { text: 'dieciséis (16)', answer: 'una', why: 'Del 16 al 19, una palabra.' },
            { text: 'veintitrés (23)', answer: 'una', why: 'Del 21 al 29, una palabra.' },
            { text: 'treinta y uno (31)', answer: 'varias', why: 'Desde el 31, tres palabras con «y».' },
            { text: 'quinientos (500)', answer: 'una', why: 'Las centenas son una palabra.' },
            { text: 'ciento uno (101)', answer: 'varias', why: 'Ciento + número: dos palabras.' },
            { text: 'dos mil (2.000)', answer: 'varias', why: 'Mil va separado: dos mil.' },
            { text: 'seiscientos (600)', answer: 'una', why: 'Una palabra, con dos eses.' },
            { text: 'noventa y nueve (99)', answer: 'varias', why: 'Tres palabras con «y».' },
          ] },
          { kind: 'teacher', text: 'Pregunta extra: «¿Qué compras en un mercadillo y cuánto pagas?». Tu alumno dice dos cosas con su precio completo.' },
        ] },
      ],
    },
    {
      id: 'practicar', label: 'Practicar', icon: '✦', mascot: '/brand/mascot/studying.webp',
      title: 'Practicar', coach: 'Una escala en cada ejercicio.',
      steps: [
        { title: '1 · De la cifra a la palabra · From figures to words', blocks: [
          { kind: 'guide', text: { teacher: 'Tu alumno escribe cada número con letras. Las respuestas se aceptan sin tildes, pero después tú revisas las tildes de dieciséis, veintidós, veintitrés y veintiséis.', self: 'Escribe cada número con letras. Revisa las tildes al final. (Write each number in words, then check the accents.)' } },
          { kind: 'rewrite', title: 'Escribe el número con letras · Write the number in words', items: [
            { prompt: 'Mi hermana tiene 7 años.', instruction: 'Escribe el número con letras.', accept: ['siete'] },
            { prompt: 'Vivo en el piso 15.', instruction: 'Escribe el número con letras.', accept: ['quince'] },
            { prompt: 'Mañana cumplo 26 años.', instruction: 'Escribe el número con letras.', accept: ['veintiséis'] },
            { prompt: 'En mi clase hay 34 alumnos.', instruction: 'Escribe el número con letras.', accept: ['treinta y cuatro'] },
            { prompt: 'El autobús 48 va al centro.', instruction: 'Escribe el número con letras.', accept: ['cuarenta y ocho'] },
            { prompt: 'Mi padre tiene 53 años.', instruction: 'Escribe el número con letras.', accept: ['cincuenta y tres'] },
            { prompt: 'Mi teléfono termina en 62.', instruction: 'Escribe el número con letras.', accept: ['sesenta y dos'] },
            { prompt: 'La tienda está en el número 75.', instruction: 'Escribe el número con letras.', accept: ['setenta y cinco'] },
            { prompt: 'Mi abuela tiene 89 años.', instruction: 'Escribe el número con letras.', accept: ['ochenta y nueve'] },
            { prompt: 'Saqué 99 puntos en el examen.', instruction: 'Escribe el número con letras.', accept: ['noventa y nueve'] },
          ] },
        ] },
        { title: '2 · De la palabra a la cifra · From words to figures', blocks: [
          { kind: 'choice', title: '¿Qué número es? · Which number is it?', items: [
            { prompt: '«Mi aula es la ciento uno.»', options: ['101', '110', '1.001'], answer: 0, why: 'Ciento uno = 101.', en: '“My classroom is one hundred and one.”' },
            { prompt: '«La lámpara cuesta quinientos euros.»', options: ['5.000', '500', '105'], answer: 1, why: 'Quinientos = 500.', en: '“The lamp costs five hundred euros.”' },
            { prompt: '«El hotel está a setecientos metros.»', options: ['170', '7.000', '700'], answer: 2, why: 'Setecientos = 700.', en: '“The hotel is seven hundred metres away.”' },
            { prompt: '«El libro tiene novecientas páginas.»', options: ['900', '190', '9.000'], answer: 0, why: 'Novecientas = 900.', en: '“The book has nine hundred pages.”' },
            { prompt: '«Mi hijo tiene veintiún años.»', options: ['201', '21', '12'], answer: 1, why: 'Veintiún = 21.', en: '“My son is twenty-one.”' },
            { prompt: '«Mi casa es la treinta y uno.»', options: ['31', '301', '13'], answer: 0, why: 'Treinta y uno = 31.', en: '“My house is number thirty-one.”' },
            { prompt: '«Mi abuelo tiene noventa y nueve años.»', options: ['19', '909', '99'], answer: 2, why: 'Noventa y nueve = 99.', en: '“My grandfather is ninety-nine.”' },
          ] },
        ] },
        { title: '3 · Ordena de menor a mayor · Smallest to largest', mascot: '/brand/mascot/seated.webp', blocks: [
          { kind: 'build', title: 'Toca los números en orden · Tap the numbers in order', items: [
            { tiles: ['cuarenta y uno', 'doce', 'noventa y nueve', 'siete', 'veintitrés', 'treinta y uno', 'dieciséis', 'sesenta', 'ochenta'], accept: ['siete doce dieciséis veintitrés treinta y uno cuarenta y uno sesenta ochenta noventa y nueve'], en: 'From smallest to largest: numbers up to 99.' },
            { tiles: ['novecientos', 'ciento uno', 'quinientos', 'doscientos', 'setecientos', 'cien', 'trescientos', 'seiscientos'], accept: ['cien ciento uno doscientos trescientos quinientos seiscientos setecientos novecientos'], en: 'From smallest to largest: the hundreds.' },
          ] },
        ] },
        { title: '4 · Un, una, uno… y las centenas · Agreement', blocks: [
          { kind: 'choice', title: 'Mira el nombre · Look at the noun', items: [
            { prompt: 'En mi calle hay ___ farmacia.', options: ['un', 'una', 'uno'], answer: 1, why: 'Farmacia es femenino: una.', en: 'There is a pharmacy on my street.' },
            { prompt: 'El curso dura ___ días. (21)', options: ['veintiún', 'veintiuna', 'veintiuno'], answer: 0, why: 'Días es masculino: veintiún.', en: 'The course lasts 21 days.' },
            { prompt: 'En el autobús hay ___ personas. (21)', options: ['veintiún', 'veintiuna', 'veintiuno'], answer: 1, why: 'Personas es femenino: veintiuna.', en: 'There are 21 people on the bus.' },
            { prompt: 'Julio tiene ___ días. (31)', options: ['treinta y un', 'treinta y una', 'treinta y uno'], answer: 0, why: 'Días es masculino: treinta y un.', en: 'July has 31 days.' },
            { prompt: 'En el edificio viven ___ familias. (91)', options: ['noventa y un', 'noventa y una', 'noventa y uno'], answer: 1, why: 'Familias es femenino: noventa y una.', en: '91 families live in the building.' },
            { prompt: 'El colegio tiene ___ alumnos. (200)', options: ['doscientos', 'doscientas', 'dos cientos'], answer: 0, why: 'Alumnos es masculino: doscientos.', en: 'The school has 200 pupils.' },
            { prompt: 'Para el concierto hay ___ entradas. (500)', options: ['quinientos', 'quinientas', 'cincocientas'], answer: 1, why: 'Entradas es femenino: quinientas.', en: 'There are 500 tickets for the concert.' },
            { prompt: 'La biblioteca tiene ___ libros. (101)', options: ['ciento un', 'ciento una', 'cien uno'], answer: 0, why: 'Libros es masculino: ciento un libros.', en: 'The library has 101 books.' },
          ] },
        ] },
        { title: '5 · Las etiquetas de precio · Price tags', blocks: [
          { kind: 'guide', text: { teacher: 'Tu alumno lee la etiqueta en voz alta antes de elegir. Tú haces de vendedor y preguntas: «¿Lo quiere?».', self: 'Lee cada etiqueta en voz alta antes de elegir. (Read each price tag aloud before choosing.)' } },
          { kind: 'choice', title: '¿Cuánto cuesta? · How much is it?', items: [
            { context: '🏷️ Botella de agua · 0,80 €', prompt: '¿Cuánto cuesta el agua?', options: ['Ochenta céntimos.', 'Ochenta euros.', 'Ocho céntimos.'], answer: 0, why: '0,80 € = ochenta céntimos.', en: 'How much is the water?' },
            { context: '🏷️ Cuaderno · 1,30 €', prompt: '¿Cuánto cuesta el cuaderno?', options: ['Treinta con uno.', 'Uno con treinta.', 'Ciento treinta euros.'], answer: 1, why: '1,30 € = uno con treinta (un euro con treinta).', en: 'How much is the notebook?' },
            { context: '🏷️ Bolígrafo en Quito, Ecuador · 0,45 $', prompt: '¿Cuánto cuesta el bolígrafo?', options: ['Cuarenta y cinco céntimos.', 'Cuarenta y cinco centavos.', 'Cuarenta y cinco dólares.'], answer: 1, why: 'Con dólares: centavos.', en: 'How much is the pen?' },
            { context: '🏷️ Mochila · 21 €', prompt: '¿Cuánto cuesta la mochila?', options: ['Veintiún euros.', 'Veintiuno euros.', 'Veintiuna euros.'], answer: 0, why: 'Euros es masculino: veintiún euros.', en: 'How much is the backpack?' },
            { context: '🏷️ Chaqueta · 89,90 €', prompt: '¿Cuánto cuesta la chaqueta?', options: ['Ochenta y nueve euros con noventa.', 'Ochenta y nueve euros con nueve.', 'Ochocientos noventa y nueve euros.'], answer: 0, why: '89,90 € = ochenta y nueve euros con noventa.', en: 'How much is the jacket?' },
            { context: '🏷️ Bicicleta · 350 €', prompt: '¿Cuánto cuesta la bicicleta?', options: ['Trescientas cincuenta euros.', 'Trescientos cincuenta euros.', 'Treinta y cinco euros.'], answer: 1, why: 'Euros es masculino: trescientos cincuenta euros.', en: 'How much is the bike?' },
          ] },
        ] },
        { title: '6 · En la papelería · At the stationery shop', blocks: [
          { kind: 'chat-fill', title: 'Completa el diálogo · Complete the dialogue', lines: [
            { who: 'Clienta', text: '¡Hola! ¿___ cuesta esta agenda?', options: ['Cuánto', 'Cuántas', 'Cuál'], answer: 0, why: 'Para un precio: ¿Cuánto cuesta?' },
            { who: 'Vendedor', text: 'Cuesta ___. (9,50 €)', options: ['nueve euros con cincuenta', 'nueve con cincuenta euros', 'noventa y cinco euros'], answer: 0, why: '9,50 € = nueve euros con cincuenta.' },
            { who: 'Clienta', text: '¿Y cuánto ___ los bolígrafos?', options: ['valen', 'vale', 'valer'], answer: 0, why: 'Los bolígrafos: plural → valen.' },
            { who: 'Vendedor', text: 'Ochenta céntimos cada uno.' },
            { who: 'Clienta', text: 'Entonces, la agenda y ___ bolígrafo azul.', options: ['un', 'uno', 'una'], answer: 0, why: 'Bolígrafo es masculino: un bolígrafo.' },
            { who: 'Vendedor', text: 'Muy bien. Son ___. (10,30 €)', options: ['diez euros con treinta', 'diez euros y treinta', 'diez con treinta céntimos'], answer: 0, why: '9,50 + 0,80 = 10,30 €: diez euros con treinta.' },
            { who: 'Clienta', text: 'Aquí tiene un billete de veinte.' },
            { who: 'Vendedor', text: 'Gracias. Su cambio: ___. (9,70 €)', options: ['nueve euros con setenta', 'nueve euros con siete', 'noventa y siete euros'], answer: 0, why: '20 − 10,30 = 9,70 €: nueve euros con setenta.' },
          ] },
        ] },
        { title: '7 · Encuentra el error · Find the mistake', blocks: [
          { kind: 'fix', items: [
            { sentence: 'Tengo veintiuno años.', ok: false, options: ['Tengo veintiún años.', 'Tengo veinte y un años.', 'Tengo veintiuna años.'], answer: 0, why: 'Delante de «años»: veintiún.' },
            { sentence: 'En la clase hay treinta y una alumnas.', ok: true, why: 'Correcta: alumnas es femenino, treinta y una.' },
            { sentence: 'El billete cuesta uno euro.', ok: false, options: ['El billete cuesta un euro.', 'El billete cuesta una euro.', 'El billete cuesta unos euro.'], answer: 0, why: 'Delante de «euro»: un.' },
            { sentence: 'Mi ciudad tiene dos millones de habitantes.', ok: true, why: 'Correcta: millones + de + nombre.' },
            { sentence: 'Hay ciento personas en el teatro.', ok: false, options: ['Hay cien personas en el teatro.', 'Hay un cien personas en el teatro.', 'Hay cienta personas en el teatro.'], answer: 0, why: 'Justo delante del nombre: cien.' },
            { sentence: 'Compré quinientas hojas para la impresora.', ok: true, why: 'Correcta: hojas es femenino, quinientas.' },
            { sentence: 'La casa cuesta un millón euros.', ok: false, options: ['La casa cuesta un millón de euros.', 'La casa cuesta un millones de euros.', 'La casa cuesta uno millón euros.'], answer: 0, why: 'Millón + de + nombre.' },
            { sentence: 'La entrada cuesta veinte y dos euros.', ok: false, options: ['La entrada cuesta veintidós euros.', 'La entrada cuesta veintedós euros.', 'La entrada cuesta veinte dos euros.'], answer: 0, why: 'Del 16 al 29, una palabra: veintidós.' },
          ] },
          { kind: 'teacher', text: 'Al final de Practicar, tu alumno hace de vendedor: pone precio a tres objetos de la mesa (uno con céntimos) y tú preguntas «¿Cuánto cuesta?» y pagas con un billete; tu alumno dice el cambio.' },
        ] },
      ],
    },
    {
      id: 'escuchar', label: 'Escuchar', icon: '🎧', mascot: '/brand/mascot/seated.webp',
      title: 'Un audio de Javier', coach: 'Primero escucha sin leer. Listen first, read later.',
      steps: [
        { title: 'Todos los números del mercadillo · All the market’s numbers', blocks: [
          { kind: 'guide', text: { teacher: 'Primera escucha: la idea general. Segunda escucha: tu alumno anota todos los números que oye. Después, las preguntas y el dictado.', self: 'Escucha una vez para la idea general y otra vez para anotar los números que oyes. (Listen once for the gist, once to write down the numbers.)' } },
          { kind: 'listen', title: 'Un audio de Javier para Paula', channel: 'MENSAJE DE VOZ · DE JAVIER PARA PAULA', src: '/audio/grammar-live/551.mp3',
            before: 'Javier le manda un audio a su prima Paula para invitarla al mercadillo. ¿Qué números crees que dice? (Which numbers do you think he says?)',
            gist: { prompt: '¿Cuál es la idea general? · What is the main idea?', options: ['Javier le da a Paula la información del mercadillo.', 'Javier le pide dinero a Paula para un viaje.', 'Javier cuenta su cumpleaños.'], answer: 0, why: 'Dice el lugar, la hora, los precios, cuánto dinero quieren juntar y su teléfono.', en: 'What is the main idea?' },
            details: [
              { prompt: '¿En qué número de la calle Mayor está el colegio?', options: ['En el seis.', 'En el dieciséis.', 'En el sesenta.'], answer: 1, why: '«En la calle Mayor, número dieciséis».', en: 'At what number on Calle Mayor is the school?' },
              { prompt: '¿Cuántos voluntarios son?', options: ['Veintiuno.', 'Treinta y uno.', 'Once.'], answer: 0, why: '«Somos veintiún voluntarios».', en: 'How many volunteers are there?' },
              { prompt: '¿Cuánto cuesta un libro grande?', options: ['Un euro.', 'Un euro con treinta.', 'Tres euros.'], answer: 1, why: '«Un libro grande cuesta un euro con treinta».', en: 'How much is a big book?' },
              { prompt: '¿Cuánto dinero quieren juntar?', options: ['Doscientos euros.', 'Dos mil euros.', 'Veinte mil euros.'], answer: 1, why: '«Queremos juntar dos mil euros».', en: 'How much money do they want to raise?' },
              { prompt: '¿Cuál es el teléfono de Javier?', options: ['645 78 21 39', '645 87 21 39', '654 78 21 39', '645 78 21 93'], answer: 0, why: '«Seis, cuatro, cinco, setenta y ocho, veintiuno, treinta y nueve».', en: 'What is Javier’s phone number?' },
            ],
            transcript: 'Hola, Paula, soy Javier. Te llamo por el mercadillo solidario del sábado. Es en el colegio, en la calle Mayor, número [[dieciséis|teal]], y empieza a las [[diez|teal]]. Somos [[veintiún|orange]] voluntarios y tenemos [[treinta y una|orange]] mesas. Ya hay [[ciento cincuenta|violet]] libros y [[quinientas|violet]] camisetas. Los precios son fáciles: un libro grande cuesta [[un euro con treinta|blue]], una camiseta, [[tres euros|blue]], y una pulsera, [[cincuenta céntimos|blue]]. Queremos juntar [[dos mil|violet]] euros para la biblioteca. Ah, y la señora Ruiz, la vecina de [[noventa y nueve|teal]] años, viene a ayudar. ¡Este año el colegio cumple [[cien|violet]] años! Si tienes preguntas, llámame al [[seis, cuatro, cinco, setenta y ocho, veintiuno, treinta y nueve|teal]]. ¡Hasta el sábado!',
            reply: { teacher: 'Tú eres Javier. Tu alumno es Paula y responde al audio: dice a qué hora llega, qué quiere comprar y cuánto dinero lleva.', self: 'Responde a Javier en voz alta como Paula: di a qué hora llegas, qué quieres comprar y cuánto dinero llevas. (Answer as Paula: say when you arrive, what you want to buy and how much money you are bringing.)' } },
          { kind: 'guide', text: { teacher: 'Dictado: tú pones el audio otra vez (o lees los números del guion en desorden) y tu alumno escribe cada número en cifras.', self: 'Dictado: escucha el audio otra vez y escribe cada número en cifras. (Dictation: listen again and write each number in figures.)' } },
          { kind: 'rewrite', title: 'Dictado: diez números · Dictation: ten numbers', items: [
            { prompt: 'El número del colegio en la calle Mayor', instruction: 'Escribe el número en cifras.', accept: ['16'] },
            { prompt: 'Los voluntarios', instruction: 'Escribe el número en cifras.', accept: ['21'] },
            { prompt: 'Las mesas', instruction: 'Escribe el número en cifras.', accept: ['31'] },
            { prompt: 'Los libros que ya hay', instruction: 'Escribe el número en cifras.', accept: ['150'] },
            { prompt: 'Las camisetas', instruction: 'Escribe el número en cifras.', accept: ['500'] },
            { prompt: 'El precio de un libro grande, en euros', instruction: 'Escribe el número en cifras.', accept: ['1,30', '1,3'] },
            { prompt: 'El precio de una pulsera, en euros', instruction: 'Escribe el número en cifras.', accept: ['0,50', '0,5'] },
            { prompt: 'El dinero que quieren juntar', instruction: 'Escribe el número en cifras.', accept: ['2.000'] },
            { prompt: 'La edad de la señora Ruiz', instruction: 'Escribe el número en cifras.', accept: ['99'] },
            { prompt: 'Los años que cumple el colegio', instruction: 'Escribe el número en cifras.', accept: ['100'] },
          ] },
        ] },
      ],
    },
    {
      id: 'conversar', label: 'Conversar', icon: '💬', mascot: '/brand/mascot/speaking.webp',
      title: 'Tus números', coach: 'Habla con números completos. Speak with full numbers.',
      steps: [
        { title: 'Tu edad, tu teléfono, tus precios · Your age, your phone, your prices', blocks: [
          { kind: 'guide', text: { teacher: 'Tú haces las preguntas y tu alumno responde con números completos. Si se equivoca, repites su frase con la forma correcta y sigues con la repregunta. Para el teléfono, tu alumno puede inventar un número.', self: 'Lee cada pregunta y responde en voz alta con números completos. Para el teléfono, inventa un número. (Answer aloud with full numbers; make up a phone number.)' } },
          { kind: 'talk', cards: [
            { q: '¿Cuántos años tienes? ¿Y las personas de tu familia? · How old are you? And the people in your family?', followUps: ['¿Cuándo es tu cumpleaños? (When is your birthday?)', '¿Quién es la persona mayor de tu familia? (Who is the oldest person in your family?)'], phrases: ['Tengo [[veintiún|orange]] / [[treinta y un|orange]] años.', 'Mi madre tiene [[cincuenta y…|teal]]', 'La persona mayor es…'], hint: 'Tener + número + años.', example: 'Tengo treinta y un años. Mi madre tiene sesenta y dos y mi abuela, noventa y uno. Mi cumpleaños es el veintiséis de mayo.', next: 'Ahora, tu teléfono y tu dirección.' },
            { q: '¿Cuál es tu número de teléfono? ¿Y tu dirección? (Puedes inventarlos.) · What is your phone number? And your address? (You can make them up.)', followUps: ['¿En qué piso vives? (Which floor do you live on?)', '¿Cuál es el código postal? (What is the postcode?)'], phrases: ['Mi número es el [[seis, cuatro, cinco…|teal]]', 'Vivo en la calle…, número [[dieciséis|teal]].', 'Vivo en el piso…'], hint: 'Teléfono: cifra por cifra o de dos en dos.', example: 'Mi número es el seis, cuatro, cinco, setenta y ocho, veintiuno, treinta y nueve. Vivo en la calle Mayor, número dieciséis, en el tercer piso.', next: 'Ahora, los precios.' },
            { q: '¿Cuánto cuestan estas cosas en tu país: un café, un libro, una camiseta? · How much are these things in your country?', followUps: ['¿Qué es caro para ti? (What is expensive for you?)', '¿Usas céntimos o centavos? (Do you use céntimos or centavos?)'], phrases: ['Un café [[cuesta|blue]]…', 'Las camisetas [[cuestan|blue]]…', '[[Uno con treinta|blue]] · [[cincuenta céntimos|blue]]'], hint: 'Cuesta + una cosa · Cuestan + varias.', example: 'En mi país un café cuesta uno con ochenta. Un libro cuesta veinte euros y una camiseta, quince con noventa.', next: 'Ahora, números grandes.' },
            { q: '¿Cuántos habitantes tiene tu ciudad? ¿Y tu país? · How many people live in your city? And in your country?', followUps: ['¿En qué año naciste? (What year were you born?)', '¿Cuántos alumnos hay en tu escuela o empresa? (How many people are in your school or company?)'], phrases: ['Mi ciudad tiene [[doscientos mil|violet]] habitantes.', 'Mi país tiene [[cuarenta millones de|violet]] habitantes.', 'Nací en [[mil novecientos…|violet]] / [[dos mil…|violet]]'], hint: 'Mil sin «un» · millones + de.', example: 'Mi ciudad tiene quinientos mil habitantes y mi país, cuarenta y siete millones de habitantes. Nací en mil novecientos noventa y nueve.' },
          ], swap: { teacher: 'Al final, cambian los papeles: tu alumno pregunta y tú respondes con un error en cada respuesta («Tengo veintiuno años»). Tu alumno lo encuentra y lo corrige.', self: 'Ahora haz tú las preguntas en voz alta y respóndelas como otra persona: tu madre, un amigo, un famoso. (Now ask the questions aloud and answer as someone else.)' } },
        ] },
      ],
    },
    {
      id: 'escribir', label: 'Escribir', icon: '✍', mascot: '/autoestudio/mascot/writing.webp',
      title: 'Tu diálogo', coach: 'Números con letras. Numbers in words.',
      steps: [
        { title: 'Un diálogo en el mercadillo · A dialogue at the market', blocks: [
          { kind: 'guide', text: { teacher: 'Se puede escribir en clase o como tarea. Después lo leen con papeles y revisan juntos los números con letras y el un / una / uno.', self: 'Escribe tu diálogo y toca «Revisar mi texto». Después léelo en voz alta con dos voces. (Write your dialogue, tap “Revisar mi texto”, then read it aloud.)' } },
          { kind: 'write', title: 'Producción final: tu diálogo · Final task: your dialogue', situation: 'Estás en un mercadillo o en una tienda. Escribe un diálogo de **al menos 10 líneas** entre un cliente y un vendedor, con los números en letras. (You are at a market or in a shop. Write a dialogue of at least 10 lines between a customer and a seller, with the numbers in words.)', task: [
            'El cliente pregunta el precio de dos o tres cosas. (The customer asks the price of two or three things.)',
            'El vendedor responde con precios con céntimos o centavos. (The seller answers with prices that include cents.)',
            'Usa un, una y uno: un libro, una camiseta, «¿cuántos?» «uno». (Use un, una and uno.)',
            'Incluye un número grande: cien, quinientos, mil… (Include a big number.)',
            'El cliente paga y el vendedor da el cambio. (The customer pays and gets the change.)',
          ], starters: ['—Buenos días. ¿Cuánto cuesta…?', '—Cuesta…', '—¿Y cuánto valen…?', '—Quiero un… y una…', '—Son… euros con…', '—Aquí tiene…', '—Su cambio:…'],
            words: ['un', 'una', 'uno', 'veintiún', 'cien', 'ciento', 'quinientos', 'mil', 'cuesta', 'cuestan', 'vale', 'valen', 'céntimos', 'centavos', 'con'],
            model: '—Buenos días. ¿[[Cuánto cuesta|blue]] esta camiseta?\n—[[Tres euros|blue]]. Tenemos [[quinientas|violet]], de todos los colores.\n—¿Y [[cuánto valen|blue]] los libros?\n—Los pequeños, [[un euro|blue]], y los grandes, [[uno con treinta|blue]].\n—Quiero [[una|orange]] camiseta azul y [[un|orange]] libro grande.\n—¿Solo un libro?\n—Sí, solo [[uno|orange]], gracias. ¿Cuánto es?\n—Son [[cuatro euros con treinta|blue]].\n—Aquí tiene un billete de [[diez|teal]].\n—Gracias. Su cambio: [[cinco euros con setenta|blue]].\n—¿Para qué es el dinero?\n—Para la biblioteca: queremos comprar [[ciento cincuenta|violet]] libros nuevos.',
            minWords: 50,
            checks: [
              { label: 'Una pregunta de precio: cuesta, cuestan, vale, valen (a price question)', pattern: '(?:^|[^\\p{L}])(?:cuestan?|valen?)(?![\\p{L}])', tip: 'Por ejemplo: «¿Cuánto cuesta esta camiseta?».' },
              { label: 'Un precio con euros, céntimos, centavos o dólares (a price with its currency)', pattern: '(?:^|[^\\p{L}])(?:euros?|c[eé]ntimos?|centavos?|d[oó]lar(?:es)?|pesos?)(?![\\p{L}])', tip: 'Por ejemplo: «Son tres euros con cincuenta».' },
              { label: 'Un número grande con letras: cien, quinientos, mil… (a big number in words)', pattern: '(?:^|[^\\p{L}])(?:cien(?:to)?|doscient[oa]s|trescient[oa]s|cuatrocient[oa]s|quinient[oa]s|seiscient[oa]s|setecient[oa]s|ochocient[oa]s|novecient[oa]s|mil|mill[oó]n(?:es)?)(?![\\p{L}])', tip: 'Por ejemplo: «Tenemos quinientas camisetas».' },
            ],
            warnings: [
              { pattern: '(?:^|[^\\p{L}])(?:uno|veintiuno|y\\s+uno)\\s+(?:euros?|d[oó]lares|pesos|libros?|a[nñ]os|bol[ií]grafos?|cuadernos?)(?![\\p{L}])', why: 'Delante de un nombre masculino: **un** euro, **veintiún** euros, treinta y **un** libros.' },
              { pattern: '(?:^|[^\\p{L}])ciento\\s+(?:euros|d[oó]lares|pesos|libros|camisetas|personas)(?![\\p{L}])', why: 'Justo delante del nombre: **cien** euros, cien libros.' },
              { pattern: '(?:^|[^\\p{L}])un\\s+mil(?![\\p{L}])', why: 'Delante de «mil» no va «un»: **mil** euros.' },
              { pattern: '(?:^|[^\\p{L}])mill[oó]n(?:es)?\\s+(?:euros|d[oó]lares|pesos|habitantes|personas)(?![\\p{L}])', why: 'Millón + **de** + nombre: un millón **de** euros.' },
              { pattern: '(?:^|[^\\p{L}])veinte\\s+y\\s+(?:uno|un|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve)(?![\\p{L}])', why: 'Del 21 al 29, una palabra: **veintidós**, **veintitrés**.' },
              { pattern: '(?:^|[^\\p{L}])(?:cinco\\s+cient|sietecient|nuevecient|seicient)', why: 'Formas irregulares: **quinientos**, **setecientos**, **novecientos**, **seiscientos**.' },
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
            { tone: 'teal', label: 'DEL 0 AL 99', formula: 'dieciséis · veintidós · treinta y uno', example: 'Tengo veintiséis años.', caption: '16–29 en una palabra; desde el 31, tres palabras con «y»', en: '16–29 in one word; from 31, three words with “y”' },
            { tone: 'orange', label: 'EL NÚMERO 1', formula: 'un libro · una mesa · «uno»', example: 'Veintiún bocadillos y veintiuna botellas.', caption: 'un + masculino, una + femenino, uno sin nombre', en: 'un + masculine, una + feminine, uno with no noun' },
            { tone: 'violet', label: 'GRANDES', formula: 'cien · ciento uno · doscientas · mil · un millón de', example: 'Dos millones de habitantes.', caption: 'centenas con género; mil sin «un»; millón con «de»', en: 'hundreds agree; mil without “un”; millón with “de”' },
            { tone: 'blue', label: 'PRECIOS', formula: '¿Cuánto cuesta / vale? · uno con treinta', example: 'Treinta céntimos · treinta centavos.', caption: 'céntimos del euro, centavos del dólar y del peso', en: 'céntimos for euros, centavos for dollars and pesos' },
          ] },
          { kind: 'tip', icon: '🔑', title: 'La clave · The key', text: 'Tres preguntas antes de decir un número: **¿es una palabra o varias?** (16–29 juntos, desde 31 con «y»), **¿qué nombre viene detrás?** (un / una, doscientos / doscientas) y **¿es cien, mil o millón?** (cien solo, mil sin «un», millón con «de»).', en: 'Three questions before you say a number: is it one word or several? (16–29 together, from 31 with “y”), which noun comes after it? (un / una, doscientos / doscientas) and is it cien, mil or millón? (cien on its own, mil without “un”, millón with “de”).' },
        ] },
        { title: 'Desafío final: todas las escalas · Final test: every scale', mascot: '/brand/mascot/standing-crossed.webp', blocks: [
          { kind: 'choice', title: 'Once preguntas, sin ayuda · Eleven questions, no help', items: [
            { prompt: 'Mi hijo tiene 8 años: «Tiene ___ años».', options: ['seis', 'ocho', 'nueve'], answer: 1, why: '8 = ocho.', en: 'My son is 8.' },
            { prompt: 'El 16 se escribe…', options: ['diez y seis', 'dieciséis', 'dieziseis'], answer: 1, why: 'Una palabra, con tilde: dieciséis.', en: 'How do you write 16?' },
            { prompt: 'El 23 se escribe…', options: ['veinte y tres', 'veintitrés', 'veintitres'], answer: 1, why: 'Una palabra, con tilde: veintitrés.', en: 'How do you write 23?' },
            { prompt: 'El 45 se escribe…', options: ['cuarentaicinco', 'cuarenta y cinco', 'cuarenta cinco'], answer: 1, why: 'Tres palabras: cuarenta y cinco.', en: 'How do you write 45?' },
            { prompt: 'Agosto tiene ___ días. (31)', options: ['treinta y uno', 'treinta y un', 'treinta y una'], answer: 1, why: 'Días es masculino: treinta y un.', en: 'August has 31 days.' },
            { prompt: '120 € → «___ euros».', options: ['cien veinte', 'ciento veinte', 'ciento y veinte'], answer: 1, why: 'Ciento + número, sin «y».', en: '€120 → “… euros”.' },
            { prompt: 'Hay 700 sillas en el teatro: «Hay ___ sillas».', options: ['setecientos', 'setecientas', 'sietecientas'], answer: 1, why: 'Irregular y en femenino: setecientas.', en: 'There are 700 chairs in the theatre.' },
            { prompt: '3.000 personas → «___ personas».', options: ['tres mil', 'tres miles', 'tres mil de'], answer: 0, why: 'Mil no cambia: tres mil.', en: '3,000 people → “… people”.' },
            { prompt: '2.000.000 de habitantes → «___ habitantes».', options: ['dos millón de', 'dos millones', 'dos millones de'], answer: 2, why: 'Plural y con «de»: dos millones de.', en: '2,000,000 inhabitants → “… inhabitants”.' },
            { prompt: 'En Ecuador, 0,30 $ se dice…', options: ['treinta centavos', 'treinta céntimos', 'cero treinta dólares'], answer: 0, why: 'Con dólares: centavos.', en: 'In Ecuador, $0.30 is said…' },
            { prompt: '¿Cuánto ___ estas zapatillas?', options: ['cuesta', 'cuestan', 'vale'], answer: 1, why: 'Las zapatillas: plural → cuestan.', en: 'How much are these trainers?' },
          ] },
        ] },
        { title: 'Ampliación · Años y teléfonos', mascot: '/autoestudio/mascot/noting.webp', coach: 'Opcional: un paso más. Optional: one step further.', blocks: [
          { kind: 'lead', text: 'Dos usos muy frecuentes. **Los años** se dicen como un número normal: 1999 = mil novecientos noventa y nueve; 2026 = dos mil veintiséis. **Los teléfonos** se dicen cifra por cifra o en grupos de dos: 645 78 21 39 = seis, cuatro, cinco, setenta y ocho, veintiuno, treinta y nueve. Si hay un 0 delante, se dice «cero»: cero, ocho…', en: 'Two very common uses. Years are said like any other number: 1999 = mil novecientos noventa y nueve; 2026 = dos mil veintiséis. Phone numbers are said digit by digit or in pairs: 645 78 21 39 = six, four, five, seventy-eight, twenty-one, thirty-nine. If there is a 0 at the start, you say “cero”: cero, ocho…' },
          { kind: 'choice', title: 'Para estudiantes rápidos · For fast learners', items: [
            { prompt: 'Nací en 1998: «Nací en ___».', options: ['diecinueve noventa y ocho', 'mil novecientos noventa y ocho', 'mil nueve cientos noventa y ocho'], answer: 1, why: 'El año como número: mil novecientos noventa y ocho.', en: 'I was born in 1998.' },
            { prompt: 'Estamos en 2026: «Estamos en ___».', options: ['dos mil veintiséis', 'veinte veintiséis', 'dos mil y veintiséis'], answer: 0, why: 'Dos mil veintiséis, sin «y».', en: 'It is 2026.' },
          ] },
          { kind: 'teacher', text: 'Este paso es opcional; con grupos muy principiantes se salta. Pregunta final: «¿En qué año naciste y en qué año llegaste a tu ciudad?». Tu alumno responde con los dos años completos.' },
        ] },
        { title: 'Tus errores y el siguiente paso · Your mistakes and the next step', blocks: [
          { kind: 'review' },
          { kind: 'teacher', text: 'Claves. Ejercicio 1: siete, quince, veintiséis, treinta y cuatro, cuarenta y ocho, cincuenta y tres, sesenta y dos, setenta y cinco, ochenta y nueve, noventa y nueve. Ejercicio 2: 101, 500, 700, 900, 21, 31, 99. Ejercicio 3: siete, doce, dieciséis, veintitrés, treinta y uno, cuarenta y uno, sesenta, ochenta, noventa y nueve; cien, ciento uno, doscientos, trescientos, quinientos, seiscientos, setecientos, novecientos. Ejercicio 4: una, veintiún, veintiuna, treinta y un, noventa y una, doscientos, quinientas, ciento un. Ejercicio 5: ochenta céntimos, uno con treinta, cuarenta y cinco centavos, veintiún euros, ochenta y nueve euros con noventa, trescientos cincuenta euros. Ejercicio 6: Cuánto, nueve euros con cincuenta, valen, un, diez euros con treinta, nueve euros con setenta. Teléfono del audio: 645 78 21 39. Dictado: 16, 21, 31, 150, 500, 1,30, 0,50, 2.000, 99, 100.' },
          { kind: 'link', title: 'Más adelante: Clase 249 · Las monedas del mundo hispano', text: 'Con estos números ya puedes ir de compras por todo el mundo hispano. En A2, la clase 249 te enseña las **monedas** de cada país, a pagar en efectivo, con tarjeta o con QR y a pedir descuento.', en: 'With these numbers you can already go shopping all over the Spanish-speaking world. At A2, class 249 teaches you each country’s currency, how to pay in cash, by card or by QR and how to ask for a discount.', href: '/gramatica/numeros-dinero-y-monedas-del-mundo-hispano', label: 'Ver la clase de monedas' },
          { kind: 'link', title: 'Siguiente: Clase 035 · Artículos con partes del cuerpo y ropa', text: 'Ya cuentas del cero al millón, dices tu edad y tu teléfono y lees cualquier precio. La clase 035 retoma la ruta del curso: «Artículos con partes del cuerpo y ropa».', en: 'You can now count from zero to a million, say your age and phone number and read any price. Class 035 returns to the main route of the course: “Artículos con partes del cuerpo y ropa”.', href: '/gramatica/articulos-cuerpo-y-ropa', label: 'Ir a la clase 035' },
          { kind: 'restart' },
          { kind: 'teacher', text: 'Pregunta de cierre: tu alumno resume en tres frases lo que se lleva de la clase y da un ejemplo propio de cada punto. Tarea: terminar o reescribir el diálogo de Escribir.' },
        ] },
      ],
    },
  ],
};
