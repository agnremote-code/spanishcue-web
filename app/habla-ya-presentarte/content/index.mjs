// Habla ya 1 · Presentarte. The first class of the «Habla ya» series (2026-12-08):
// survival Spanish for travellers and true beginners, built around one mission the
// student really completes at the end (introduce yourself alone for 60 seconds).
// Not a grammar class: ready-made phrases, the one trap that matters, quick
// interactive practice, «tu turno» speaking, role-plays and a final challenge.
// Everything is bilingual; the English stays hidden until the EN toggle is on.
const t = (es, en) => ({ es, en });
// An option of «Arma tu frase»: a full first-person sentence, with its feminine form when it changes.
const o = (es, en, ella) => (ella ? { es, en, ella } : { es, en });

export const CONTENT = {
  serie: t('Habla ya', 'Speak now'),
  numero: 1,
  titulo: t('Presentarte', 'Introduce yourself'),
  lema: t('Tu primera conversación real en español.', 'Your first real conversation in Spanish.'),
  mision: t(
    'Al final de esta clase te presentas solo o sola durante 60 segundos, sin leer: saludas, dices tu nombre, de dónde eres, dónde vives, tu edad, a qué te dedicas y por qué aprendes español. Después haces tres preguntas a otra persona.',
    'By the end of this class you introduce yourself on your own for 60 seconds, without reading: you say hello, your name, where you are from, where you live, your age, what you do and why you are learning Spanish. Then you ask another person three questions.',
  ),
  paraQuien: t('Para viajeros y para quien empieza de cero.', 'For travellers and for anyone starting from zero.'),
  logros: [
    t('Saludar y despedirme según la hora', 'Say hello and goodbye depending on the time of day'),
    t('Decir mi nombre y deletrearlo', 'Say my name and spell it'),
    t('Decir de dónde soy y dónde vivo', 'Say where I am from and where I live'),
    t('Decir mi edad con los números del 0 al 100', 'Say my age with the numbers from 0 to 100'),
    t('Explicar a qué me dedico', 'Explain what I do'),
    t('Decir por qué aprendo español y qué me gusta', 'Say why I am learning Spanish and what I like'),
    t('Salvarme cuando no entiendo', 'Get by when I do not understand'),
  ],

  bloques: [
    {
      id: 'saludar', icon: '👋',
      titulo: t('Saludar', 'Saying hello'),
      meta: t('Abrir y cerrar una conversación como alguien de aquí.', 'Open and close a conversation like a local.'),
      frases: [
        t('¡Hola!', 'Hi! / Hello!'),
        t('Buenos días.', 'Good morning.'),
        t('Buenas tardes.', 'Good afternoon.'),
        t('Buenas noches.', 'Good evening. / Good night.'),
        t('¿Qué tal?', 'How are things?'),
        t('¿Cómo estás?', 'How are you?'),
        t('Bien, gracias. ¿Y tú?', 'Fine, thanks. And you?'),
        t('Muy bien.', 'Very well.'),
        t('Más o menos.', 'So-so.'),
        t('Adiós. / Chao.', 'Bye.'),
        t('Hasta luego.', 'See you later.'),
        t('Hasta mañana.', 'See you tomorrow.'),
      ],
      ojo: [
        { mal: 'Buenos tardes', bien: 'Buenas tardes', por: t('Días es masculino (buenos); tardes y noches, femenino (buenas).', 'Días is masculine (buenos); tardes and noches are feminine (buenas).') },
        { mal: 'Buenas noches = solo para irse a dormir', bien: 'Buenas noches = hola y adiós de noche', por: t('Al llegar a una cena a las nueve también dices «buenas noches».', 'When you arrive at a dinner at nine you also say «buenas noches».') },
      ],
      dato: t('La «tarde» va del almuerzo hasta que oscurece; en España, hasta las nueve de la noche en verano.', 'The «tarde» runs from lunch until it gets dark; in Spain, until nine at night in summer.'),
      arma: [
        { tipo: 'chips', id: 'saludo', label: t('¿Cómo saludas ahora?', 'How do you greet right now?'), opciones: [
          o('¡Hola! Buenos días.', 'Hi! Good morning.'), o('¡Hola! Buenas tardes.', 'Hi! Good afternoon.'), o('¡Hola! Buenas noches.', 'Hi! Good evening.'),
        ] },
        { tipo: 'chips', id: 'estado', label: t('¿Cómo estás hoy?', 'How are you today?'), opciones: [
          o('Estoy muy bien.', 'I am very well.'), o('Estoy bien.', 'I am fine.'), o('Estoy más o menos.', 'I am so-so.'),
          o('Estoy cansado.', 'I am tired.', 'Estoy cansada.'), o('Estoy muy contento.', 'I am very happy.', 'Estoy muy contenta.'),
        ] },
      ],
      habla: [
        t('Saluda al profe según la hora que es ahora mismo.', 'Greet the teacher according to the time it is right now.'),
        t('¿Cómo estás hoy, de verdad? Responde con una frase.', 'How are you today, really? Answer with one sentence.'),
        t('¿Cómo saludas a tus amigos en tu idioma? ¿Y en español?', 'How do you greet your friends in your language? And in Spanish?'),
      ],
    },
    {
      id: 'nombre', icon: '🪪',
      titulo: t('Tu nombre', 'Your name'),
      meta: t('Decir cómo te llamas, preguntarlo y deletrearlo en un hotel.', 'Say your name, ask for one and spell it at a hotel.'),
      frases: [
        t('Me llamo Ana.', 'My name is Ana.'),
        t('Soy Ana.', 'I am Ana.'),
        t('Mi nombre es Ana Martín.', 'My name is Ana Martín.'),
        t('¿Cómo te llamas?', 'What is your name?'),
        t('¿Cómo se llama usted?', 'What is your name? (formal)'),
        t('Mucho gusto.', 'Nice to meet you.'),
        t('Encantado. (si eres hombre)', 'Pleased to meet you. (if you are a man)'),
        t('Encantada. (si eres mujer)', 'Pleased to meet you. (if you are a woman)'),
        t('¿Cómo se escribe?', 'How do you spell it?'),
        t('Se escribe A, ene, a.', 'It is spelt A, N, A.'),
      ],
      ojo: [
        { mal: 'Estoy Ana.', bien: 'Soy Ana.', por: t('Para decir quién eres, siempre «soy».', 'To say who you are, always «soy».') },
        { mal: 'Me llamo es Ana.', bien: 'Me llamo Ana.', por: t('«Me llamo» ya es el verbo completo: no lleva «es».', '«Me llamo» is already the whole verb: no «es».') },
      ],
      alfabeto: ['a', 'be', 'ce', 'de', 'e', 'efe', 'ge', 'hache', 'i', 'jota', 'ka', 'ele', 'eme', 'ene', 'eñe', 'o', 'pe', 'cu', 'erre', 'ese', 'te', 'u', 'uve', 'uve doble', 'equis', 'ye', 'zeta'],
      arma: [
        { tipo: 'texto', id: 'nombre', deletrear: true, label: t('¿Cómo te llamas?', 'What is your name?'), plantilla: 'Me llamo {x}.', en: 'My name is {x}.', ejemplo: 'Ana Martín' },
        { tipo: 'texto', id: 'apodo', opcional: true, label: t('¿Cómo te llaman tus amigos? (opcional)', 'What do your friends call you? (optional)'), plantilla: 'Mis amigos me llaman {x}.', en: 'My friends call me {x}.', ejemplo: 'Anita' },
      ],
      habla: [
        t('Di tu nombre completo y deletrea tu apellido.', 'Say your full name and spell your surname.'),
        t('¿Quién eligió tu nombre? ¿Te gusta?', 'Who chose your name? Do you like it?'),
        t('¿Cómo te llaman tus amigos?', 'What do your friends call you?'),
        t('Pregunta el nombre al profe y responde «mucho gusto».', 'Ask the teacher their name and answer «mucho gusto».'),
      ],
    },
    {
      id: 'origen', icon: '🌎',
      titulo: t('De dónde eres', 'Where you are from'),
      meta: t('Decir tu país, tu nacionalidad y la ciudad donde vives.', 'Say your country, your nationality and the city where you live.'),
      frases: [
        t('Soy de Estados Unidos.', 'I am from the United States.'),
        t('Soy estadounidense.', 'I am American.'),
        t('Soy de Toronto, en Canadá.', 'I am from Toronto, in Canada.'),
        t('Vivo en Londres.', 'I live in London.'),
        t('Ahora vivo en Madrid.', 'Now I live in Madrid.'),
        t('¿De dónde eres?', 'Where are you from?'),
        t('¿Dónde vives?', 'Where do you live?'),
        t('¿Y tú?', 'And you?'),
      ],
      nacionalidades: [
        { pais: 'Estados Unidos', el: 'estadounidense', ella: 'estadounidense' },
        { pais: 'Canadá', el: 'canadiense', ella: 'canadiense' },
        { pais: 'Inglaterra', el: 'inglés', ella: 'inglesa' },
        { pais: 'Irlanda', el: 'irlandés', ella: 'irlandesa' },
        { pais: 'Australia', el: 'australiano', ella: 'australiana' },
        { pais: 'Alemania', el: 'alemán', ella: 'alemana' },
        { pais: 'Francia', el: 'francés', ella: 'francesa' },
        { pais: 'Italia', el: 'italiano', ella: 'italiana' },
        { pais: 'Brasil', el: 'brasileño', ella: 'brasileña' },
        { pais: 'China', el: 'chino', ella: 'china' },
        { pais: 'Japón', el: 'japonés', ella: 'japonesa' },
        { pais: 'India', el: 'indio', ella: 'india' },
      ],
      ojo: [
        { mal: 'Soy de estadounidense.', bien: 'Soy de Estados Unidos. / Soy estadounidense.', por: t('«De» va con el país, nunca con la nacionalidad.', '«De» goes with the country, never with the nationality.') },
        { mal: 'Soy Inglesa.', bien: 'Soy inglesa.', por: t('En español las nacionalidades van en minúscula.', 'In Spanish nationalities are written in lowercase.') },
      ],
      arma: [
        { tipo: 'pais', id: 'pais', label: t('¿De dónde eres?', 'Where are you from?') },
        { tipo: 'texto', id: 'ciudad', label: t('¿Dónde vives ahora?', 'Where do you live now?'), plantilla: 'Vivo en {x}.', en: 'I live in {x}.', ejemplo: 'Chicago' },
      ],
      habla: [
        t('¿De dónde eres y dónde vives ahora?', 'Where are you from and where do you live now?'),
        t('¿Qué ciudad sientes como tu casa?', 'Which city feels like home to you?'),
        t('¿Qué tiene de bonito tu ciudad? Di dos cosas.', 'What is nice about your city? Say two things.'),
      ],
    },
    {
      id: 'edad', icon: '🎂',
      titulo: t('Tu edad y los números', 'Your age and the numbers'),
      meta: t('En español la edad se «tiene». Aprendes los números del 0 al 100 para decirla.', 'In Spanish you «have» your age. You learn the numbers from 0 to 100 to say it.'),
      frases: [
        t('Tengo treinta y cuatro años.', 'I am thirty-four years old.'),
        t('¿Cuántos años tienes?', 'How old are you?'),
        t('¿Cuántos años tiene usted?', 'How old are you? (formal)'),
        t('Mi hermana tiene veinte años.', 'My sister is twenty years old.'),
        t('Prefiero no decirlo.', 'I prefer not to say.'),
      ],
      ojo: [
        { mal: 'Soy 34. / Soy 34 años.', bien: 'Tengo 34 años.', por: t('En inglés eres tu edad (I am 34); en español la tienes (tengo 34 años).', 'In English you are your age (I am 34); in Spanish you have it (tengo 34 años).') },
        { mal: 'Tengo 34 anos.', bien: 'Tengo 34 años.', por: t('Cuidado con la ñ: «años» son years; sin la ñ es otra palabra, muy distinta.', 'Careful with the ñ: «años» means years; without the ñ it is a very different word.') },
      ],
      numeros: {
        base: ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'],
        decenas: { 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa', 100: 'cien' },
        reglas: [
          t('Del 0 al 15 cada número tiene su propio nombre.', 'From 0 to 15 every number has its own name.'),
          t('Del 16 al 29 se escriben en una sola palabra: dieciséis, veintiocho.', 'From 16 to 29 they are written as one word: dieciséis, veintiocho.'),
          t('Desde el 31 se usa «y»: treinta y uno, cuarenta y cinco.', 'From 31 on you use «y»: treinta y uno, cuarenta y cinco.'),
          t('Con «años», uno se acorta: tengo veintiún años, treinta y un años.', 'With «años», uno gets shorter: tengo veintiún años, treinta y un años.'),
        ],
      },
      arma: [
        { tipo: 'edad', id: 'edad', label: t('¿Cuántos años tienes? Mueve el contador.', 'How old are you? Move the counter.') },
      ],
      habla: [
        t('¿Cuántos años tienes? Si prefieres, inventa una edad.', 'How old are you? If you prefer, make up an age.'),
        t('¿Cuántos años tienes por dentro? ¿Por qué?', 'How old are you on the inside? Why?'),
        t('Di la edad de tres personas de tu familia o de tus amigos.', 'Say the age of three people in your family or among your friends.'),
      ],
    },
    {
      id: 'trabajo', icon: '💼',
      titulo: t('A qué te dedicas', 'What you do'),
      meta: t('Decir tu trabajo o lo que estudias, sin el error típico del inglés.', 'Say your job or what you study, without the typical English mistake.'),
      frases: [
        t('Soy profesora.', 'I am a teacher. (woman)'),
        t('Soy ingeniero.', 'I am an engineer. (man)'),
        t('Trabajo en un hospital.', 'I work in a hospital.'),
        t('Trabajo en una empresa de tecnología.', 'I work at a tech company.'),
        t('Trabajo desde casa.', 'I work from home.'),
        t('Estudio Medicina.', 'I study Medicine.'),
        t('Estoy jubilado. / Estoy jubilada.', 'I am retired.'),
        t('Ahora no trabajo.', 'I am not working right now.'),
        t('¿A qué te dedicas?', 'What do you do?'),
        t('¿En qué trabajas?', 'What is your job?'),
      ],
      profesiones: [
        { el: 'profesor', ella: 'profesora', en: 'teacher' },
        { el: 'médico', ella: 'médica', en: 'doctor' },
        { el: 'enfermero', ella: 'enfermera', en: 'nurse' },
        { el: 'ingeniero', ella: 'ingeniera', en: 'engineer' },
        { el: 'abogado', ella: 'abogada', en: 'lawyer' },
        { el: 'programador', ella: 'programadora', en: 'programmer' },
        { el: 'diseñador', ella: 'diseñadora', en: 'designer' },
        { el: 'cocinero', ella: 'cocinera', en: 'cook' },
        { el: 'vendedor', ella: 'vendedora', en: 'salesperson' },
        { el: 'estudiante', ella: 'estudiante', en: 'student' },
        { el: 'contador', ella: 'contadora', en: 'accountant' },
        { el: 'empresario', ella: 'empresaria', en: 'business owner' },
      ],
      ojo: [
        { mal: 'Soy un profesor.', bien: 'Soy profesor.', por: t('Con la profesión no se dice «un» ni «una».', 'With a job you do not say «un» or «una».') },
        { mal: 'Trabajo como un médico.', bien: 'Trabajo como médico. / Soy médico.', por: t('Igual con «trabajo como»: sin artículo.', 'Same with «trabajo como»: no article.') },
      ],
      arma: [
        { tipo: 'chips', id: 'trabajo', label: t('¿A qué te dedicas?', 'What do you do?'), opciones: [
          o('Soy profesor.', 'I am a teacher.', 'Soy profesora.'), o('Soy médico.', 'I am a doctor.', 'Soy médica.'), o('Soy enfermero.', 'I am a nurse.', 'Soy enfermera.'),
          o('Soy ingeniero.', 'I am an engineer.', 'Soy ingeniera.'), o('Soy abogado.', 'I am a lawyer.', 'Soy abogada.'), o('Soy programador.', 'I am a programmer.', 'Soy programadora.'),
          o('Soy diseñador.', 'I am a designer.', 'Soy diseñadora.'), o('Soy cocinero.', 'I am a cook.', 'Soy cocinera.'), o('Soy vendedor.', 'I am a salesperson.', 'Soy vendedora.'),
          o('Soy contador.', 'I am an accountant.', 'Soy contadora.'), o('Tengo mi propia empresa.', 'I have my own business.'), o('Soy estudiante.', 'I am a student.'),
          o('Estoy jubilado.', 'I am retired.', 'Estoy jubilada.'), o('Ahora no trabajo.', 'I am not working right now.'),
        ] },
        { tipo: 'texto', id: 'lugar', opcional: true, label: t('¿Dónde trabajas o estudias? (opcional)', 'Where do you work or study? (optional)'), plantilla: 'Trabajo en {x}.', en: 'I work at {x}.', ejemplo: 'una empresa de tecnología' },
      ],
      habla: [
        t('¿A qué te dedicas? Di tu trabajo y dónde trabajas.', 'What do you do? Say your job and where you work.'),
        t('¿Qué es lo mejor de tu trabajo o de tus estudios?', 'What is the best thing about your job or your studies?'),
        t('De niño o de niña, ¿qué trabajo querías tener?', 'As a child, what job did you want to have?'),
      ],
    },
    {
      id: 'porque', icon: '❤️',
      titulo: t('Por qué español', 'Why Spanish'),
      meta: t('Contar tu razón para aprender y algo que te gusta: así la conversación sigue.', 'Tell your reason for learning and something you like: that keeps the conversation going.'),
      frases: [
        t('Aprendo español porque viajo a México en marzo.', 'I am learning Spanish because I am travelling to Mexico in March.'),
        t('Aprendo español porque mi pareja es colombiana.', 'I am learning Spanish because my partner is Colombian.'),
        t('Aprendo español para mi trabajo.', 'I am learning Spanish for my job.'),
        t('Hablo inglés y un poco de español.', 'I speak English and a little Spanish.'),
        t('Me gusta la comida peruana.', 'I like Peruvian food.'),
        t('Me gusta viajar.', 'I like travelling.'),
        t('Me encanta la música latina.', 'I love Latin music.'),
        t('No me gusta el frío.', 'I do not like the cold.'),
      ],
      ojo: [
        { mal: 'Me gusta las playas.', bien: 'Me gustan las playas.', por: t('Una cosa: me gusta. Varias cosas: me gustan.', 'One thing: me gusta. Several things: me gustan.') },
        { mal: 'Yo gusto la música.', bien: 'Me gusta la música.', por: t('«Gustar» funciona al revés: la música te gusta a ti.', '«Gustar» works the other way round: the music is pleasing to you.') },
      ],
      arma: [
        { tipo: 'chips', id: 'razon', label: t('¿Por qué aprendes español?', 'Why are you learning Spanish?'), opciones: [
          o('Aprendo español porque viajo mucho.', 'I am learning Spanish because I travel a lot.'),
          o('Aprendo español porque mi pareja habla español.', 'I am learning Spanish because my partner speaks Spanish.'),
          o('Aprendo español para mi trabajo.', 'I am learning Spanish for my job.'),
          o('Aprendo español porque vivo en un país hispano.', 'I am learning Spanish because I live in a Spanish-speaking country.'),
          o('Aprendo español porque quiero hablar con mi familia.', 'I am learning Spanish because I want to talk to my family.'),
          o('Aprendo español porque me encanta la cultura latina.', 'I am learning Spanish because I love Latin culture.'),
        ] },
        { tipo: 'gustos', id: 'gustos', label: t('¿Qué te gusta? Elige dos o tres.', 'What do you like? Choose two or three.'), opciones: [
          o('viajar', 'travelling'), o('cocinar', 'cooking'), o('leer', 'reading'), o('bailar', 'dancing'), o('caminar', 'walking'),
          o('el café', 'coffee'), o('la música', 'music'), o('el fútbol', 'football'), o('la playa', 'the beach'), o('el cine', 'films'), o('la montaña', 'the mountains'), o('la comida mexicana', 'Mexican food'),
        ] },
      ],
      habla: [
        t('¿Por qué aprendes español? Da tu razón real.', 'Why are you learning Spanish? Give your real reason.'),
        t('¿Qué país hispano quieres conocer primero?', 'Which Spanish-speaking country do you want to visit first?'),
        t('Di dos cosas que te gustan y una que no te gusta.', 'Say two things you like and one you do not like.'),
        t('¿Qué palabra en español te gusta por cómo suena?', 'Which Spanish word do you like because of how it sounds?'),
      ],
    },
    {
      id: 'salvavidas', icon: '🛟',
      titulo: t('Salvavidas', 'Lifesavers'),
      meta: t('Cuando no entiendes nada, estas frases te salvan la conversación.', 'When you understand nothing, these phrases save the conversation.'),
      frases: [
        t('Perdón, no entiendo.', 'Sorry, I do not understand.'),
        t('Más despacio, por favor.', 'More slowly, please.'),
        t('¿Puedes repetir, por favor?', 'Can you repeat, please?'),
        t('¿Cómo se dice «cheers» en español?', 'How do you say «cheers» in Spanish?'),
        t('¿Qué significa «chévere»?', 'What does «chévere» mean?'),
        t('Estoy aprendiendo español.', 'I am learning Spanish.'),
        t('¿Hablas inglés?', 'Do you speak English?'),
        t('Gracias por tu paciencia.', 'Thanks for your patience.'),
      ],
      ojo: [
        { mal: 'Estoy embarazada. (para decir que tienes vergüenza)', bien: 'Me da vergüenza. / Qué vergüenza.', por: t('«Embarazada» es pregnant. Para embarrassed: «me da vergüenza».', '«Embarazada» means pregnant. For embarrassed: «me da vergüenza».') },
      ],
      habla: [
        t('El profe habla rápido a propósito: usa un salvavidas cada vez que lo necesites.', 'The teacher speaks fast on purpose: use a lifesaver each time you need one.'),
        t('Pregunta cómo se dice en español una palabra que necesitas para tu viaje.', 'Ask how to say in Spanish a word you need for your trip.'),
      ],
    },
  ],

  roleplays: [
    {
      id: 'hostel', icon: '🛏️',
      titulo: t('El hostel en Cusco', 'The hostel in Cusco'),
      escena: t('Es tu primera noche. En la cocina del hostel hay otra viajera preparando un mate de coca.', 'It is your first night. In the hostel kitchen another traveller is making coca tea.'),
      profe: t('El profe es Valeria, chilena, de 29 años, guía de montaña.', 'The teacher is Valeria, Chilean, 29, a mountain guide.'),
      pasos: [
        t('Saluda según la hora.', 'Say hello for the time of day.'),
        t('Di tu nombre y pregunta el suyo.', 'Say your name and ask hers.'),
        t('Pregunta de dónde es y cuenta de dónde eres.', 'Ask where she is from and say where you are from.'),
        t('Cuenta qué te trae a Perú.', 'Say what brings you to Peru.'),
        t('Despídete: «Hasta mañana, buenas noches».', 'Say goodbye: «Hasta mañana, buenas noches».'),
      ],
    },
    {
      id: 'fiesta', icon: '🎉',
      titulo: t('La fiesta de cumpleaños', 'The birthday party'),
      escena: t('Un amigo te invita al cumpleaños de su prima en Ciudad de México. No conoces a nadie.', 'A friend invites you to his cousin’s birthday in Mexico City. You do not know anyone.'),
      profe: t('El profe es Rodrigo, el primo, de 41 años, cocinero, muy curioso.', 'The teacher is Rodrigo, the cousin, 41, a cook, very curious.'),
      pasos: [
        t('Preséntate y di «mucho gusto».', 'Introduce yourself and say «mucho gusto».'),
        t('Pregunta cuántos años cumple la prima.', 'Ask how old the cousin is turning.'),
        t('Responde a qué te dedicas.', 'Answer what you do.'),
        t('Di algo que te gusta de México.', 'Say something you like about Mexico.'),
        t('Usa un salvavidas cuando no entiendas.', 'Use a lifesaver when you do not understand.'),
      ],
    },
    {
      id: 'zoom', icon: '💻',
      titulo: t('Tu primer día en el equipo', 'Your first day on the team'),
      escena: t('Videollamada con tu nuevo equipo de Madrid. Te toca presentarte delante de todos.', 'A video call with your new team in Madrid. It is your turn to introduce yourself to everyone.'),
      profe: t('El profe es Marta, la jefa del equipo, de 52 años; habla de usted al principio.', 'The teacher is Marta, the team leader, 52; she uses «usted» at first.'),
      pasos: [
        t('Saluda a todos: «Buenos días a todos».', 'Greet everyone: «Buenos días a todos».'),
        t('Di tu nombre, de dónde eres y dónde vives.', 'Say your name, where you are from and where you live.'),
        t('Explica tu trabajo en el equipo.', 'Explain your job on the team.'),
        t('Di por qué aprendes español.', 'Say why you are learning Spanish.'),
        t('Pregunta algo a Marta.', 'Ask Marta something.'),
      ],
    },
  ],


  despedida: t('¡Mucho gusto! Hasta luego.', 'Nice to meet you! See you later.'),

  desafio: {
    segundos: 60,
    titulo: t('Desafío final: 60 segundos', 'Final challenge: 60 seconds'),
    consigna: t('Te presentas solo o sola, sin mirar la pantalla. El profe marca cada punto que dices.', 'You introduce yourself on your own, without looking at the screen. The teacher ticks each point you say.'),
    checklist: [
      t('Saludo', 'Greeting'),
      t('Nombre', 'Name'),
      t('De dónde soy', 'Where I am from'),
      t('Dónde vivo', 'Where I live'),
      t('Edad (tengo… años)', 'Age (tengo… años)'),
      t('A qué me dedico', 'What I do'),
      t('Por qué aprendo español', 'Why I am learning Spanish'),
      t('Algo que me gusta', 'Something I like'),
      t('Despedida', 'Goodbye'),
    ],
    vuelta: t('Ahora al revés: haz tres preguntas al profe y escucha sus respuestas.', 'Now the other way round: ask the teacher three questions and listen to the answers.'),
    preguntas: [
      t('¿Cómo te llamas?', 'What is your name?'),
      t('¿De dónde eres?', 'Where are you from?'),
      t('¿Dónde vives?', 'Where do you live?'),
      t('¿Cuántos años tienes?', 'How old are you?'),
      t('¿A qué te dedicas?', 'What do you do?'),
      t('¿Qué te gusta hacer?', 'What do you like doing?'),
    ],
  },


  siguiente: t('Próxima clase de la serie: Pedir en un bar o restaurante.', 'Next class in the series: Ordering at a bar or restaurant.'),
};
