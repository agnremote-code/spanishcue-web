// Habla ya 3 · Moverte por la ciudad (2026-12-11). Third class of the survival series
// («Supervivencia · Intensivo»). Ale: «arrancamos la tercera» with the format of class 1:
// «Paso a paso» first (one big question per screen, the student's pattern with a blank, ready
// answers with audio, the text growing in paragraphs), then the stops, roleplays and challenge.
// Real street Spanish: «¿Me puede decir cómo llego a…?», «a dos cuadras» (Latin America) /
// «a dos calles» (Spain), «el camión» (bus, Mexico), «el boleto» / «el billete», «¿Me deja aquí?».
// Everything the student says is first person and built from HIS choices.
const t = (es, en) => ({ es, en });
const o = (es, en, ella) => (ella ? { es, en, ella } : { es, en });
const d = (quien, es, en) => ({ quien, es, en });

export const CONTENT = {
  serie: t('Habla ya', 'Speak now'),
  numero: 3,
  titulo: t('Moverte por la ciudad', 'Getting around the city'),
  lema: t('Preguntar, entender la respuesta y llegar: a pie, en metro, en autobús o en taxi.', 'Ask, understand the answer and get there: on foot, by metro, by bus or by taxi.'),
  mision: t(
    'Al final de esta clase te mueves solo o sola por una ciudad nueva en español: paras a alguien en la calle, preguntas cómo llegar, entiendes izquierda, derecha, recto, cuadras y minutos, compras un boleto, tomas el metro o el autobús, pides un taxi, dices adónde vas y qué hacer si te pierdes.',
    'By the end of this class you get around a new city on your own in Spanish: you stop someone in the street, ask how to get there, understand left, right, straight on, blocks and minutes, buy a ticket, take the metro or the bus, get a taxi, say where you are going and what to do if you get lost.',
  ),
  paraQuien: t('Para viajeros y para quien empieza de cero. Después de «En el restaurante».', 'For travellers and for anyone starting from zero. After «At the restaurant».'),
  logros: [
    t('Parar a alguien en la calle con educación', 'Stop someone in the street politely'),
    t('Preguntar dónde está un lugar y cómo llegar', 'Ask where a place is and how to get there'),
    t('Entender izquierda, derecha, recto y la esquina', 'Understand left, right, straight on and the corner'),
    t('Entender distancias: cuadras, metros y minutos', 'Understand distances: blocks, metres and minutes'),
    t('Comprar un boleto y tomar el metro', 'Buy a ticket and take the metro'),
    t('Tomar el autobús y pedir que te avisen', 'Take the bus and ask them to tell you when to get off'),
    t('Pedir un taxi o una app y decir adónde vas', 'Get a taxi or a ride app and say where you are going'),
    t('Pedir ayuda cuando te pierdes', 'Ask for help when you get lost'),
  ],

  // «Paso a paso»: what someone in the street, a driver or a ticket clerk says, and the student's answer.
  // «Mi trayecto» grows below in four paragraphs; earlier paragraphs stay one tap away.
  pasosTexto: { caja: 'Mi trayecto', tag: 'Por la ciudad', final: t('¡Ahora haz todo el trayecto de principio a fin!', 'Now do the whole journey, start to finish!') },
  pasos: [
    // ── Párrafo 1 · Pregunto
    { clave: t('Excuse me + what I am looking for', 'Perdón + lo que busco'), parrafo: t('Pregunto', 'I ask'), pregunta: t('¿Sí? ¿Te ayudo?', 'Yes? Can I help you?'), modelo: 'Perdón, ¿me puede ayudar? Busco ______.', en: 'Excuse me, can you help me? I am looking for ______.',
      opciones: [{ label: t('Lugares', 'Places'), items: [
        o('Busco el metro.', 'I am looking for the metro.'), o('Busco una farmacia.', 'I am looking for a pharmacy.'), o('Busco un cajero.', 'I am looking for a cash machine.'),
        o('Busco un baño.', 'I am looking for a toilet.'), o('Busco mi hotel.', 'I am looking for my hotel.'), o('Busco la parada del autobús.', 'I am looking for the bus stop.'),
      ] }],
      ejemplos: ['Perdón, ¿me puede ayudar? Busco el metro.', 'Disculpe, busco una farmacia.'] },
    { clave: t('Where is…? / Is there…?', '¿Dónde está…? / ¿Hay…?'), pregunta: t('¿Qué buscas?', 'What are you looking for?'), modelo: '¿Dónde está ______?', en: 'Where is ______?',
      nota: t('«Está» para un lugar concreto: ¿Dónde está el museo? «Hay» para uno cualquiera: ¿Hay un cajero por aquí?', '«Está» for a specific place: ¿Dónde está el museo? (where is the museum?). «Hay» for any one: ¿Hay un cajero por aquí? (is there a cash machine around here?).'),
      opciones: [{ label: t('Preguntas', 'Questions'), items: [
        o('¿Dónde está el museo?', 'Where is the museum?'), o('¿Dónde está la estación?', 'Where is the station?'), o('¿Hay un cajero por aquí?', 'Is there a cash machine around here?'), o('¿Hay un baño por aquí?', 'Is there a toilet around here?'),
      ] }],
      ejemplos: ['¿Dónde está la estación de tren?', '¿Hay una farmacia por aquí?'] },
    { clave: t('How do I get to…?', '¿Cómo llego a…?'), pregunta: t('¿Adónde quieres ir?', 'Where do you want to go?'), modelo: '¿Cómo llego a ______?', en: 'How do I get to ______?',
      opciones: [{ label: t('Destinos', 'Destinations'), items: [
        o('¿Cómo llego al centro?', 'How do I get to the centre?'), o('¿Cómo llego a la playa?', 'How do I get to the beach?'), o('¿Cómo llego al aeropuerto?', 'How do I get to the airport?'), o('¿Cómo llego a esta dirección?', 'How do I get to this address?'),
      ] }],
      ejemplos: ['¿Cómo llego al centro?', 'Disculpe, ¿cómo llego a esta dirección?'] },
    { clave: t('Far or near? On foot?', '¿Lejos o cerca? ¿A pie?'), pregunta: t('¿Vas a pie?', 'Are you walking?'), modelo: '¿Está lejos? ¿Se puede ir caminando?', en: 'Is it far? Can you walk there?',
      opciones: [{ label: t('Respuestas', 'Answers'), items: [
        o('¿Está lejos?', 'Is it far?'), o('¿Está cerca?', 'Is it near?'), o('¿Se puede ir caminando?', 'Can you walk there?'), o('Voy a pie.', 'I am walking.'),
      ] }],
      ejemplos: ['¿Está lejos? ¿Se puede ir caminando?', 'Voy a pie. ¿Está cerca?'] },

    // ── Párrafo 2 · Entiendo la respuesta
    { clave: t('Repeat the directions', 'Repetir la indicación'), parrafo: t('Entiendo la respuesta', 'I understand the answer'), pregunta: t('Sigue todo recto y gira a la derecha.', 'Go straight on and turn right.'), modelo: 'Entonces, todo recto y a la ______.', en: 'So, straight on and to the ______.',
      opciones: [{ label: t('Direcciones', 'Directions'), items: [
        o('Todo recto.', 'Straight on.'), o('A la derecha.', 'To the right.'), o('A la izquierda.', 'To the left.'),
        o('En la esquina.', 'On the corner.'), o('Al final de la calle.', 'At the end of the street.'), o('Enfrente del banco.', 'Opposite the bank.'),
      ] }],
      ejemplos: ['Entonces, todo recto y a la derecha.', 'Entonces, a la izquierda en la esquina.'] },
    { clave: t('Blocks', 'Cuadras'), pregunta: t('Está a tres cuadras.', 'It is three blocks away.'), modelo: '¿A ______ cuadras?', en: '______ blocks away?',
      nota: t('En América se dice «cuadra»; en España, «calle»: Está a tres cuadras. / Está a tres calles.', 'In Latin America people say «cuadra» (block); in Spain, «calle»: Está a tres cuadras. / Está a tres calles.'),
      contador: { frase: '¿A {n} cuadras?', en: '{n} blocks away?', inicial: 3 },
      ejemplos: ['¿A tres cuadras? Perfecto.', '¿A dos calles de aquí?'] },
    { clave: t('Minutes on foot', 'Minutos caminando'), pregunta: t('Son unos diez minutos.', 'It is about ten minutes.'), modelo: '¿______ minutos caminando?', en: '______ minutes on foot?',
      contador: { frase: '¿{n} minutos caminando?', en: '{n} minutes on foot?', inicial: 10 },
      ejemplos: ['¿Diez minutos caminando? Muy bien.', '¿Veinte minutos? Entonces tomo un taxi.'] },
    { clave: t('Slower, please / repeat', 'Más despacio / repetir'), pregunta: t('¿Me entendiste?', 'Did you understand me?'), modelo: 'Perdón, más despacio, por favor. ¿Me lo repite?', en: 'Sorry, more slowly, please. Can you repeat it?',
      opciones: [{ label: t('Cuando no entiendes', 'When you do not understand'), items: [
        o('Más despacio, por favor.', 'More slowly, please.'), o('¿Me lo repite, por favor?', 'Can you repeat it, please?'),
        o('¿Me lo puede mostrar en el mapa?', 'Can you show me on the map?'), o('¿Me lo escribe, por favor?', 'Can you write it down for me, please?'), o('Sí, entiendo. ¡Muchas gracias!', 'Yes, I understand. Thank you very much!'),
      ] }],
      ejemplos: ['Perdón, más despacio, por favor.', '¿Me lo puede mostrar en el mapa?'] },

    // ── Párrafo 3 · Metro y autobús
    { clave: t('Ticket', 'Boleto'), parrafo: t('Metro y autobús', 'Metro and bus'), pregunta: t('¿Qué necesita?', 'What do you need?'), modelo: 'Un boleto para ______, por favor.', en: 'A ticket to ______, please.',
      nota: t('«Boleto» en América; «billete» en España. «Ida» es solo ir; «ida y vuelta», ir y volver.', '«Boleto» in Latin America; «billete» in Spain. «Ida» is one way; «ida y vuelta» is return.'),
      opciones: [{ label: t('Boletos', 'Tickets'), items: [
        o('Un boleto, por favor.', 'One ticket, please.'), o('Dos boletos, por favor.', 'Two tickets, please.'), o('Un boleto de ida y vuelta, por favor.', 'A return ticket, please.'),
        o('Una tarjeta para el metro, por favor.', 'A metro card, please.'), o('¿Cuánto cuesta?', 'How much is it?'),
      ] }],
      ejemplos: ['Un boleto para el centro, por favor.', 'Dos billetes de ida y vuelta, por favor.'] },
    { clave: t('Confirm the price', 'Confirmar el precio'), pregunta: t('Son quince pesos.', 'It is fifteen pesos.'), modelo: '¿Son ______ pesos?', en: 'Is it ______ pesos?',
      contador: { frase: '¿Son {n} pesos?', en: 'Is it {n} pesos?', inicial: 15 },
      ejemplos: ['¿Son quince pesos? Aquí tiene.', '¿Cuánto cuesta el boleto?'] },
    { clave: t('Line and change', 'Línea y cambio'), pregunta: t('¿Qué línea tomas?', 'Which line are you taking?'), modelo: '¿Qué línea va a ______? ¿Dónde cambio?', en: 'Which line goes to ______? Where do I change?',
      opciones: [{ label: t('Preguntas', 'Questions'), items: [
        o('¿Qué línea va al centro?', 'Which line goes to the centre?'), o('¿Dónde cambio de línea?', 'Where do I change lines?'),
        o('¿En qué dirección?', 'In which direction?'), o('¿Cuántas paradas son?', 'How many stops is it?'), o('¿Este va a la estación?', 'Does this one go to the station?'),
      ] }],
      ejemplos: ['¿Qué línea va al centro?', '¿Cuántas paradas son? ¿Dónde cambio?'] },
    { clave: t('Where to get off', 'Dónde me bajo'), pregunta: t('¿Adónde va?', 'Where are you going?'), modelo: 'Voy a ______. ¿Me avisa dónde me bajo?', en: 'I am going to ______. Will you tell me where to get off?',
      nota: t('En México el autobús es «el camión»; en Argentina, «el colectivo»; en España, «el autobús» o «el bus».', 'In Mexico the bus is «el camión»; in Argentina, «el colectivo»; in Spain, «el autobús» or «el bus».'),
      opciones: [{ label: t('En el autobús', 'On the bus'), items: [
        o('¿Este autobús va al centro?', 'Does this bus go to the centre?'), o('¿Me avisa dónde me bajo, por favor?', 'Will you tell me where to get off, please?'),
        o('¿Es la próxima parada?', 'Is it the next stop?'), o('Me bajo aquí, gracias.', 'I am getting off here, thanks.'),
      ] }],
      ejemplos: ['Voy al museo. ¿Me avisa dónde me bajo?', 'Perdón, ¿es la próxima parada?'] },

    // ── Párrafo 4 · Taxi y llegada
    { clave: t('Destination', 'Destino'), parrafo: t('Taxi y llegada', 'Taxi and arrival'), pregunta: t('Buenas, ¿adónde lo llevo?', 'Hi, where can I take you?'), modelo: 'Buenas. A ______, por favor.', en: 'Hi. To ______, please.',
      opciones: [{ label: t('En el taxi', 'In the taxi'), items: [
        o('Al aeropuerto, por favor.', 'To the airport, please.'), o('A esta dirección, por favor.', 'To this address, please.'), o('Al hotel Plaza, por favor.', 'To the Plaza hotel, please.'), o('A la estación de autobuses, por favor.', 'To the bus station, please.'),
      ] }],
      ejemplos: ['Buenas. Al aeropuerto, por favor.', 'Buenas. A esta dirección, por favor.'] },
    { clave: t('Price and time', 'Precio y tiempo'), pregunta: t('¿Va con prisa?', 'Are you in a hurry?'), modelo: '¿Cuánto cuesta más o menos? ¿Cuánto se tarda?', en: 'How much is it, roughly? How long does it take?',
      opciones: [{ label: t('Preguntas', 'Questions'), items: [
        o('¿Cuánto cuesta más o menos?', 'How much is it, roughly?'), o('¿Cuánto se tarda?', 'How long does it take?'), o('¿Usa el taxímetro?', 'Do you use the meter?'),
        o('Tengo un poco de prisa.', 'I am in a bit of a hurry.'), o('No tengo prisa.', 'I am not in a hurry.'),
      ] }],
      ejemplos: ['¿Cuánto cuesta más o menos?', 'Tengo un poco de prisa. ¿Cuánto se tarda?'] },
    { clave: t('Drop me here', 'Bajarme aquí'), pregunta: t('¿Dónde lo dejo?', 'Where shall I drop you?'), modelo: '¿Me deja ______, por favor?', en: 'Can you drop me ______, please?',
      opciones: [{ label: t('Bajarte', 'Getting out'), items: [
        o('¿Me deja aquí, por favor?', 'Can you drop me here, please?'), o('¿Me deja en la esquina, por favor?', 'Can you drop me on the corner, please?'),
        o('¿Me deja en la puerta, por favor?', 'Can you drop me at the door, please?'), o('Pare aquí, por favor.', 'Stop here, please.'),
      ] }],
      ejemplos: ['¿Me deja en la esquina, por favor?', 'Aquí está bien, gracias.'] },
    { clave: t('I am lost', 'Estoy perdido'), pregunta: t('¿Estás perdido?', 'Are you lost?'), modelo: 'Sí, estoy perdido / perdida. Estoy en ______.', en: 'Yes, I am lost. I am at ______.',
      opciones: [{ label: t('Pedir ayuda', 'Asking for help'), items: [
        o('Estoy perdido.', 'I am lost.', 'Estoy perdida.'), o('¿Dónde estamos?', 'Where are we?'), o('¿Cómo se llama esta calle?', 'What is this street called?'),
        o('¿Me puede llamar un taxi?', 'Can you call me a taxi?'), o('No, gracias. Ya sé dónde estoy.', 'No, thanks. I know where I am now.'),
      ] }],
      ejemplos: ['Sí, estoy perdida. ¿Cómo se llama esta calle?', 'Estoy perdido. ¿Dónde estamos?'] },
    { clave: t('Thank you and goodbye', 'Gracias y despedida'), pregunta: t('¡Que te vaya bien!', 'All the best!'), modelo: '¡Muchas gracias por todo! ¡Muy amable!', en: 'Thank you very much for everything! Very kind!',
      ejemplos: ['¡Muchas gracias! ¡Muy amable!', 'Gracias, igualmente. ¡Hasta luego!'] },
  ],

  bloques: [
    {
      id: 'parar', icon: '🙋',
      titulo: t('Parar a alguien en la calle', 'Stopping someone in the street'),
      meta: t('Cómo empezar sin asustar a nadie: perdón, disculpe y una pregunta corta.', 'How to start without scaring anyone: perdón, disculpe and a short question.'),
      frases: [
        t('Perdón, ¿me puede ayudar?', 'Excuse me, can you help me?'),
        t('Disculpe, una pregunta.', 'Excuse me, a question.'),
        t('¿Es de aquí?', 'Are you from here?'),
        t('No soy de aquí.', 'I am not from here.'),
        t('Busco esta dirección.', 'I am looking for this address.'),
        t('¿Dónde está la estación?', 'Where is the station?'),
        t('¿Hay una farmacia por aquí?', 'Is there a pharmacy around here?'),
        t('¿Cómo llego al centro?', 'How do I get to the centre?'),
        t('Muchas gracias, muy amable.', 'Thank you very much, very kind.'),
      ],
      ojo: [
        { mal: '¿Dónde es la estación?', bien: '¿Dónde está la estación?', por: t('Para la ubicación de un lugar se usa «estar»: ¿Dónde está…?', 'For where a place is, use «estar»: ¿Dónde está…?') },
        { mal: '¿Dónde está un cajero?', bien: '¿Hay un cajero por aquí?', por: t('Con «un, una» (cualquiera) se usa «hay».', 'With «un, una» (any one) use «hay».') },
      ],
      dato: t('«Disculpe» y «perdón» abren cualquier conversación en la calle. En muchos países se usa «usted» con desconocidos mayores; con gente joven, «tú» está bien.', '«Disculpe» and «perdón» open any conversation in the street. In many countries people use «usted» with older strangers; with young people, «tú» is fine.'),
      dialogo: [
        d('Tú', 'Perdón, ¿me puede ayudar? No soy de aquí.', 'Excuse me, can you help me? I am not from here.'),
        d('Señora', 'Claro, dime.', 'Sure, tell me.'),
        d('Tú', '¿Hay una farmacia por aquí?', 'Is there a pharmacy around here?'),
        d('Señora', 'Sí, en la esquina, al lado del banco.', 'Yes, on the corner, next to the bank.'),
        d('Tú', '¡Muchas gracias, muy amable!', 'Thank you very much, very kind!'),
      ],
      arma: [
        { tipo: 'chips', id: 'abrir', label: t('¿Cómo empiezas?', 'How do you start?'), opciones: [
          o('Perdón, ¿me puede ayudar?', 'Excuse me, can you help me?'), o('Disculpe, una pregunta.', 'Excuse me, a question.'), o('Hola, perdón. No soy de aquí.', 'Hi, sorry. I am not from here.'),
        ] },
        { tipo: 'chips', id: 'busco', label: t('¿Qué buscas?', 'What are you looking for?'), opciones: [
          o('¿Dónde está la estación?', 'Where is the station?'), o('¿Hay una farmacia por aquí?', 'Is there a pharmacy around here?'), o('¿Hay un cajero por aquí?', 'Is there a cash machine around here?'), o('¿Cómo llego al centro?', 'How do I get to the centre?'),
        ] },
      ],
      habla: [
        t('El profe es un vecino en la calle: páralo y pregunta por un lugar que necesitas hoy.', 'The teacher is a local in the street: stop them and ask for a place you need today.'),
        t('¿Qué lugares buscas siempre cuando llegas a una ciudad nueva?', 'What places do you always look for when you arrive in a new city?'),
        t('¿Prefieres preguntar a una persona o mirar el mapa del teléfono? ¿Por qué?', 'Do you prefer to ask a person or look at the map on your phone? Why?'),
      ],
    },
    {
      id: 'indicaciones', icon: '🧭',
      titulo: t('Izquierda, derecha, recto', 'Left, right, straight on'),
      meta: t('Entender la respuesta: las palabras que siempre aparecen cuando alguien te explica el camino.', 'Understand the answer: the words that always come up when someone explains the way.'),
      frases: [
        t('Sigue todo recto.', 'Go straight on.'),
        t('Gira a la derecha.', 'Turn right.'),
        t('Gira a la izquierda.', 'Turn left.'),
        t('En la esquina.', 'On the corner.'),
        t('En el semáforo.', 'At the traffic lights.'),
        t('Cruza la calle.', 'Cross the street.'),
        t('Al final de la calle.', 'At the end of the street.'),
        t('Al lado del banco.', 'Next to the bank.'),
        t('Enfrente de la iglesia.', 'Opposite the church.'),
        t('Detrás del mercado.', 'Behind the market.'),
      ],
      ojo: [
        { mal: 'Gira a la directa.', bien: 'Sigue todo recto. / Sigue derecho.', por: t('«Derecha» es right; «recto» o «derecho» es straight on. ¡No las mezcles!', '«Derecha» is right; «recto» or «derecho» is straight on. Do not mix them up!') },
        { mal: 'En frente el banco.', bien: 'Enfrente del banco.', por: t('Después de «enfrente», «al lado», «detrás» va «de»: de + el = del.', 'After «enfrente», «al lado», «detrás» comes «de»: de + el = del.') },
      ],
      dato: t('En México y Colombia muchos dicen «siga derecho» para «todo recto». Si dudas, pregunta: «¿Derecho es recto o a la derecha?». Es una duda normal, también entre nativos.', 'In Mexico and Colombia many people say «siga derecho» for «straight on». If in doubt, ask: «¿Derecho es recto o a la derecha?». It is a normal doubt, even among natives.'),
      dialogo: [
        d('Tú', 'Disculpe, ¿cómo llego al museo?', 'Excuse me, how do I get to the museum?'),
        d('Señor', 'Sigue todo recto hasta el semáforo y ahí gira a la izquierda.', 'Go straight on to the traffic lights and turn left there.'),
        d('Tú', '¿A la izquierda en el semáforo?', 'Left at the traffic lights?'),
        d('Señor', 'Eso. El museo está enfrente de una plaza.', 'That is it. The museum is opposite a square.'),
        d('Tú', 'Perfecto. ¡Gracias!', 'Perfect. Thanks!'),
      ],
      arma: [
        { tipo: 'chips', id: 'repite', label: t('Repite la indicación para confirmar', 'Repeat the directions to confirm'), opciones: [
          o('Entonces, todo recto y a la derecha.', 'So, straight on and to the right.'), o('Entonces, a la izquierda en el semáforo.', 'So, left at the traffic lights.'),
          o('Entonces, cruzo la calle y está en la esquina.', 'So, I cross the street and it is on the corner.'), o('¿Derecho es recto o a la derecha?', 'Does «derecho» mean straight on or right?'),
        ] },
      ],
      habla: [
        t('El profe te da indicaciones en un mapa: síguelas con el dedo y repítelas.', 'The teacher gives you directions on a map: follow them with your finger and repeat them.'),
        t('Ahora tú: explica cómo llegar de tu casa a la panadería más cercana.', 'Now you: explain how to get from your home to the nearest bakery.'),
        t('¿Te orientas bien en una ciudad nueva o te pierdes siempre?', 'Do you find your way easily in a new city or do you always get lost?'),
      ],
    },
    {
      id: 'distancias', icon: '📏',
      titulo: t('¿Está lejos? Cuadras y minutos', 'Is it far? Blocks and minutes'),
      meta: t('Entender cuánto falta: cuadras, metros y minutos, con los números del 0 al 100.', 'Understand how far it is: blocks, metres and minutes, with the numbers from 0 to 100.'),
      frases: [
        t('¿Está lejos?', 'Is it far?'),
        t('Está muy cerca.', 'It is very near.'),
        t('Está a dos cuadras.', 'It is two blocks away.'),
        t('Está a cinco minutos caminando.', 'It is five minutes on foot.'),
        t('Está a veinte minutos en autobús.', 'It is twenty minutes by bus.'),
        t('Está a unos cien metros.', 'It is about a hundred metres away.'),
        t('¿Se puede ir caminando?', 'Can you walk there?'),
        t('Mejor toma un taxi.', 'You had better take a taxi.'),
      ],
      ojo: [
        { mal: 'Es dos cuadras.', bien: 'Está a dos cuadras.', por: t('Distancia: «estar a»: Está a dos cuadras, a diez minutos.', 'Distance: «estar a»: Está a dos cuadras, a diez minutos.') },
        { mal: 'Está diez minutos.', bien: 'Está a diez minutos.', por: t('No olvides la «a» antes de la distancia.', 'Do not forget the «a» before the distance.') },
      ],
      dato: t('En América Latina se cuentan las cuadras (blocks). En España se dice «calles»: Está a dos calles. «Ahorita» en México puede ser ahora… o dentro de un rato.', 'In Latin America people count «cuadras» (blocks). In Spain they say «calles»: Está a dos calles. «Ahorita» in Mexico can mean now… or in a while.'),
      numeros: {
        base: ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'],
        decenas: { 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa', 100: 'cien' },
        max: 100, inicial: 10, step: 1,
        reglas: [
          t('Del 0 al 15 cada número tiene su propio nombre.', 'From 0 to 15 every number has its own name.'),
          t('Del 16 al 29 se escriben en una sola palabra: dieciséis, veintiocho.', 'From 16 to 29 they are written as one word: dieciséis, veintiocho.'),
          t('Desde el 31 se usa «y»: treinta y uno, cuarenta y cinco.', 'From 31 on you use «y»: treinta y uno, cuarenta y cinco.'),
          t('Con un sustantivo, uno se acorta: un minuto, veintiún minutos.', 'Before a noun, uno gets shorter: un minuto, veintiún minutos.'),
        ],
      },
      dialogo: [
        d('Tú', 'Perdón, ¿la playa está lejos?', 'Excuse me, is the beach far?'),
        d('Chico', 'Un poco. Caminando son unos veinticinco minutos.', 'A bit. On foot it is about twenty-five minutes.'),
        d('Tú', '¿Veinticinco minutos? ¿Y en autobús?', 'Twenty-five minutes? And by bus?'),
        d('Chico', 'Diez minutos. La parada está a dos cuadras.', 'Ten minutes. The stop is two blocks away.'),
        d('Tú', 'Entonces tomo el autobús. ¡Gracias!', 'Then I will take the bus. Thanks!'),
      ],
      arma: [
        { tipo: 'cantidad', id: 'minutos', label: t('¿Cuánto te dicen? Mueve el contador y confírmalo.', 'What do they tell you? Move the counter and confirm it.'), plantilla: '¿Está a {n} minutos?', en: 'Is it {n} minutes away?', min: 1, max: 60, step: 1, inicial: 10 },
        { tipo: 'chips', id: 'decides', label: t('¿Qué decides?', 'What do you decide?'), opciones: [
          o('Entonces voy caminando.', 'Then I will walk.'), o('Entonces tomo el autobús.', 'Then I will take the bus.'), o('Entonces tomo un taxi.', 'Then I will take a taxi.'),
        ] },
      ],
      habla: [
        t('¿A cuántos minutos está tu trabajo de tu casa? ¿Cómo vas?', 'How many minutes is your work from your home? How do you get there?'),
        t('¿Cuánto caminas en un día normal? ¿Y de vacaciones?', 'How much do you walk on a normal day? And on holiday?'),
        t('¿Cuántos minutos caminas como máximo antes de tomar un taxi?', 'How many minutes do you walk at most before taking a taxi?'),
      ],
    },
    {
      id: 'metro', icon: '🚇',
      titulo: t('El metro y los boletos', 'The metro and tickets'),
      meta: t('Comprar el boleto, elegir la línea, cambiar de línea y salir por la salida correcta.', 'Buy the ticket, choose the line, change lines and leave by the right exit.'),
      frases: [
        t('Un boleto, por favor.', 'One ticket, please.'),
        t('¿Cuánto cuesta el boleto?', 'How much is the ticket?'),
        t('Una tarjeta para el metro, por favor.', 'A metro card, please.'),
        t('¿Qué línea va al centro?', 'Which line goes to the centre?'),
        t('¿En qué dirección?', 'In which direction?'),
        t('¿Dónde cambio de línea?', 'Where do I change lines?'),
        t('¿Cuántas paradas son?', 'How many stops is it?'),
        t('¿Cuál es la salida para el museo?', 'Which is the exit for the museum?'),
        t('La máquina no funciona.', 'The machine is not working.'),
      ],
      ojo: [
        { mal: 'Un tiquete para el metro. (en España)', bien: 'Un billete para el metro.', por: t('Billete (España), boleto (México, Argentina), tiquete (Colombia): todos son ticket.', 'Billete (Spain), boleto (Mexico, Argentina), tiquete (Colombia): they all mean ticket.') },
        { mal: '¿Dónde cambio el tren?', bien: '¿Dónde cambio de línea?', por: t('Cambiar de línea, cambiar de tren: con «de».', 'Change lines, change trains: with «de».') },
      ],
      dato: t('En muchas ciudades se paga con una tarjeta recargable (en Ciudad de México la «tarjeta de movilidad», en Madrid la «tarjeta transporte», en Buenos Aires la «SUBE»). Se compra una vez y se recarga.', 'In many cities you pay with a rechargeable card (in Mexico City the «tarjeta de movilidad», in Madrid the «tarjeta transporte», in Buenos Aires the «SUBE»). You buy it once and top it up.'),
      dialogo: [
        d('Tú', 'Buenas. Una tarjeta para el metro, por favor.', 'Hi. A metro card, please.'),
        d('Taquillera', 'Son quince pesos la tarjeta. ¿Cuánto le cargo?', 'The card is fifteen pesos. How much shall I put on it?'),
        d('Tú', 'Cincuenta pesos, por favor. ¿Qué línea va al centro?', 'Fifty pesos, please. Which line goes to the centre?'),
        d('Taquillera', 'La línea dos, dirección Cuatro Caminos. Son cuatro paradas.', 'Line two, towards Cuatro Caminos. It is four stops.'),
        d('Tú', 'Línea dos, cuatro paradas. ¡Gracias!', 'Line two, four stops. Thanks!'),
      ],
      arma: [
        { tipo: 'chips', id: 'compro', label: t('En la taquilla, ¿qué pides?', 'At the ticket office, what do you ask for?'), opciones: [
          o('Un boleto, por favor.', 'One ticket, please.'), o('Dos boletos, por favor.', 'Two tickets, please.'), o('Una tarjeta para el metro, por favor.', 'A metro card, please.'),
        ] },
        { tipo: 'chips', id: 'linea', label: t('Pregunta por la línea', 'Ask about the line'), opciones: [
          o('¿Qué línea va al centro?', 'Which line goes to the centre?'), o('¿Dónde cambio de línea?', 'Where do I change lines?'), o('¿Cuántas paradas son?', 'How many stops is it?'),
        ] },
      ],
      habla: [
        t('El profe es la taquillera: compra tu boleto y pregunta por la línea.', 'The teacher is the ticket clerk: buy your ticket and ask about the line.'),
        t('¿Hay metro en tu ciudad? ¿Lo usas? ¿Qué te parece?', 'Is there a metro in your city? Do you use it? What do you think of it?'),
      ],
    },
    {
      id: 'autobus', icon: '🚌',
      titulo: t('El autobús', 'The bus'),
      meta: t('Encontrar la parada, confirmar que el autobús va adonde vas y pedir que te avisen.', 'Find the stop, check the bus goes where you are going and ask them to tell you when to get off.'),
      frases: [
        t('¿Dónde está la parada del autobús?', 'Where is the bus stop?'),
        t('¿Este autobús va al centro?', 'Does this bus go to the centre?'),
        t('¿Qué autobús va a la playa?', 'Which bus goes to the beach?'),
        t('¿Cada cuánto pasa?', 'How often does it come?'),
        t('¿Puedo pagar con tarjeta?', 'Can I pay by card?'),
        t('¿Me avisa dónde me bajo, por favor?', 'Will you tell me where to get off, please?'),
        t('¿Es la próxima parada?', 'Is it the next stop?'),
        t('Me bajo aquí, gracias.', 'I am getting off here, thanks.'),
        t('Perdón, ¿está libre este asiento?', 'Excuse me, is this seat free?'),
      ],
      ojo: [
        { mal: 'Quiero salir del autobús.', bien: 'Me bajo aquí. / ¿Me bajo aquí?', por: t('Del autobús, del tren o del taxi uno «se baja»; y «se sube» al entrar.', 'You «se baja» (get off) a bus, train or taxi, and «se sube» (get on) when you go in.') },
        { mal: 'Tomo el bus 15. (diciendo «fifteen» en inglés)', bien: 'Tomo el quince.', por: t('Los autobuses se dicen con el número en español: el quince, el ciento dos.', 'Buses are called by their number in Spanish: el quince, el ciento dos.') },
      ],
      dato: t('En México el autobús de la ciudad es «el camión» y uno más pequeño, «el pesero». En Argentina es «el colectivo» o «el bondi». Para bajarte, toca el timbre o di fuerte «¡en la esquina, por favor!».', 'In Mexico the city bus is «el camión» and a smaller one «el pesero». In Argentina it is «el colectivo» or «el bondi». To get off, press the bell or say loudly «¡en la esquina, por favor!».'),
      dialogo: [
        d('Tú', 'Buenas, ¿este autobús va a la playa?', 'Hi, does this bus go to the beach?'),
        d('Chofer', 'Sí, súbase. Son doce pesos.', 'Yes, get on. It is twelve pesos.'),
        d('Tú', 'Aquí tiene. ¿Me avisa dónde me bajo, por favor?', 'Here you are. Will you tell me where to get off, please?'),
        d('Chofer', 'Sí, le aviso. Son unas seis paradas.', 'Yes, I will tell you. It is about six stops.'),
        d('Tú', '¡Muchas gracias!', 'Thank you very much!'),
      ],
      arma: [
        { tipo: 'chips', id: 'sube', label: t('Te subes al autobús. ¿Qué preguntas?', 'You get on the bus. What do you ask?'), opciones: [
          o('¿Este autobús va al centro?', 'Does this bus go to the centre?'), o('¿Puedo pagar con tarjeta?', 'Can I pay by card?'), o('¿Me avisa dónde me bajo, por favor?', 'Will you tell me where to get off, please?'),
        ] },
        { tipo: 'chips', id: 'baja', label: t('¿Cómo te bajas?', 'How do you get off?'), opciones: [
          o('¿Es la próxima parada?', 'Is it the next stop?'), o('Me bajo aquí, gracias.', 'I am getting off here, thanks.'), o('¡En la esquina, por favor!', 'At the corner, please!'),
        ] },
      ],
      habla: [
        t('El profe es el chofer: súbete, paga y pide que te avise.', 'The teacher is the driver: get on, pay and ask them to tell you when to get off.'),
        t('¿Qué transporte usas más: autobús, metro, coche o bici?', 'Which transport do you use most: bus, metro, car or bike?'),
        t('Cuenta una vez que te pasaste de parada. ¿Qué hiciste?', 'Tell about a time you missed your stop. What did you do?'),
      ],
    },
    {
      id: 'taxi', icon: '🚕',
      titulo: t('Taxi y apps', 'Taxis and ride apps'),
      meta: t('Pedir un taxi, decir adónde vas, preguntar el precio y bajarte donde quieres.', 'Get a taxi, say where you are going, ask the price and get out where you want.'),
      frases: [
        t('¿Me puede llamar un taxi?', 'Can you call me a taxi?'),
        t('Al aeropuerto, por favor.', 'To the airport, please.'),
        t('A esta dirección, por favor.', 'To this address, please.'),
        t('¿Cuánto cuesta más o menos?', 'How much is it, roughly?'),
        t('¿Usa el taxímetro?', 'Do you use the meter?'),
        t('¿Cuánto se tarda?', 'How long does it take?'),
        t('Tengo un poco de prisa.', 'I am in a bit of a hurry.'),
        t('¿Me deja en la esquina, por favor?', 'Can you drop me on the corner, please?'),
        t('Aquí está bien, gracias.', 'Here is fine, thanks.'),
        t('¿Me da un recibo, por favor?', 'Can I have a receipt, please?'),
      ],
      ojo: [
        { mal: 'Lléveme al aeropuerto rápido.', bien: 'Al aeropuerto, por favor. Tengo un poco de prisa.', por: t('Una orden directa suena brusca: «por favor» y explica la prisa.', 'A direct order sounds rude: say «por favor» and explain that you are in a hurry.') },
        { mal: '¿Cuánto es la tarifa del viaje?', bien: '¿Cuánto cuesta más o menos?', por: t('En la calle se pregunta simple: ¿cuánto cuesta?, ¿cuánto es?', 'In the street people ask simply: ¿cuánto cuesta?, ¿cuánto es?') },
      ],
      dato: t('En muchas ciudades es más seguro pedir el taxi por app o en un sitio oficial (en México, «sitio de taxis»). Antes de subir, pregunta el precio si no hay taxímetro.', 'In many cities it is safer to order a taxi with an app or at an official rank (in Mexico, «sitio de taxis»). Before getting in, ask the price if there is no meter.'),
      dialogo: [
        d('Taxista', 'Buenas noches, ¿adónde lo llevo?', 'Good evening, where can I take you?'),
        d('Tú', 'Buenas noches. A esta dirección, por favor. ¿Cuánto cuesta más o menos?', 'Good evening. To this address, please. How much is it, roughly?'),
        d('Taxista', 'Unos ciento veinte pesos. Son quince minutos.', 'About a hundred and twenty pesos. It is fifteen minutes.'),
        d('Tú', 'Perfecto. ¿Me deja en la puerta del hotel?', 'Perfect. Can you drop me at the hotel door?'),
        d('Taxista', 'Claro que sí.', 'Of course.'),
      ],
      arma: [
        { tipo: 'chips', id: 'destino', label: t('¿Adónde vas?', 'Where are you going?'), opciones: [
          o('Al aeropuerto, por favor.', 'To the airport, please.'), o('A esta dirección, por favor.', 'To this address, please.'), o('Al centro, por favor.', 'To the centre, please.'), o('A la estación de autobuses, por favor.', 'To the bus station, please.'),
        ] },
        { tipo: 'chips', id: 'precio', label: t('¿Preguntas algo?', 'Do you ask anything?'), opciones: [
          o('¿Cuánto cuesta más o menos?', 'How much is it, roughly?'), o('¿Usa el taxímetro?', 'Do you use the meter?'), o('¿Cuánto se tarda?', 'How long does it take?'),
        ] },
        { tipo: 'chips', id: 'bajar', label: t('¿Dónde te bajas?', 'Where do you get out?'), opciones: [
          o('¿Me deja aquí, por favor?', 'Can you drop me here, please?'), o('¿Me deja en la esquina, por favor?', 'Can you drop me on the corner, please?'), o('Aquí está bien, gracias.', 'Here is fine, thanks.'),
        ] },
      ],
      habla: [
        t('El profe es el taxista: dile adónde vas, pregunta el precio y bájate donde quieras.', 'The teacher is the taxi driver: tell them where you are going, ask the price and get out where you want.'),
        t('¿Usas apps de transporte cuando viajas? ¿Cuáles?', 'Do you use ride apps when you travel? Which ones?'),
        t('¿Tuviste alguna vez un problema con un taxi? Cuéntalo.', 'Have you ever had a problem with a taxi? Tell the story.'),
      ],
    },
    {
      id: 'perdido', icon: '🆘',
      titulo: t('Cuando te pierdes', 'When you get lost'),
      meta: t('Decir que estás perdido, explicar dónde estás y pedir ayuda sin pánico.', 'Say you are lost, explain where you are and ask for help without panicking.'),
      frases: [
        t('Perdón, estoy perdido. / Estoy perdida.', 'Excuse me, I am lost.'),
        t('¿Dónde estamos?', 'Where are we?'),
        t('¿Cómo se llama esta calle?', 'What is this street called?'),
        t('¿Me lo puede mostrar en el mapa?', 'Can you show me on the map?'),
        t('No tengo internet.', 'I do not have internet.'),
        t('Mi hotel está cerca de la plaza.', 'My hotel is near the square.'),
        t('Más despacio, por favor.', 'More slowly, please.'),
        t('¿Me lo escribe, por favor?', 'Can you write it down for me, please?'),
      ],
      ojo: [
        { mal: 'Estoy perdiendo.', bien: 'Estoy perdido. / Estoy perdida.', por: t('«Estoy perdiendo» es I am losing (un partido). Lost = perdido o perdida.', '«Estoy perdiendo» means I am losing (a match). Lost = perdido or perdida.') },
        { mal: 'Soy perdido.', bien: 'Estoy perdido.', por: t('Es un estado de ahora: «estar».', 'It is a state right now: «estar».') },
      ],
      dato: t('Guarda en el teléfono una foto de la tarjeta del hotel con la dirección: la enseñas al taxista o a cualquier persona y listo. Policía, farmacias y tiendas siempre pueden ayudarte.', 'Keep a photo of the hotel card with the address on your phone: you show it to the taxi driver or anyone and that is it. Police, pharmacies and shops can always help you.'),
      dialogo: [
        d('Tú', 'Perdón, estoy perdida y no tengo internet. ¿Dónde estamos?', 'Excuse me, I am lost and I do not have internet. Where are we?'),
        d('Señor', 'En la calle Bolívar. ¿Qué buscas?', 'On Bolívar street. What are you looking for?'),
        d('Tú', 'Mi hotel. Está cerca de la plaza mayor.', 'My hotel. It is near the main square.'),
        d('Señor', 'Ah, está cerca. Sigue recto tres cuadras y a la derecha.', 'Ah, it is close. Go straight on three blocks and turn right.'),
        d('Tú', '¿Me lo puede mostrar en el mapa?', 'Can you show me on the map?'),
      ],
      arma: [
        { tipo: 'chips', id: 'pierdes', label: t('Te perdiste. ¿Qué dices?', 'You got lost. What do you say?'), opciones: [
          o('Perdón, estoy perdido.', 'Excuse me, I am lost.', 'Perdón, estoy perdida.'), o('¿Dónde estamos?', 'Where are we?'), o('¿Cómo se llama esta calle?', 'What is this street called?'), o('No tengo internet.', 'I do not have internet.'),
        ] },
        { tipo: 'chips', id: 'ayuda', label: t('¿Qué pides?', 'What do you ask for?'), opciones: [
          o('¿Me lo puede mostrar en el mapa?', 'Can you show me on the map?'), o('¿Me lo escribe, por favor?', 'Can you write it down for me, please?'), o('¿Me puede llamar un taxi?', 'Can you call me a taxi?'),
        ] },
      ],
      habla: [
        t('Estás perdido o perdida en la ciudad del profe: explica dónde estás y adónde vas.', 'You are lost in the teacher’s city: explain where you are and where you are going.'),
        t('¿Te perdiste alguna vez en un viaje? ¿Cómo lo resolviste?', 'Did you ever get lost on a trip? How did you sort it out?'),
        t('¿Qué haces primero cuando no tienes internet en una ciudad nueva?', 'What do you do first when you have no internet in a new city?'),
      ],
    },
  ],

  roleplays: [
    {
      id: 'farmacia', icon: '💊',
      titulo: t('Buscando una farmacia en Madrid', 'Looking for a pharmacy in Madrid'),
      escena: t('Te duele la cabeza, es domingo y no conoces el barrio. Paras a una señora en la calle.', 'You have a headache, it is Sunday and you do not know the area. You stop a lady in the street.'),
      profe: t('El profe es Carmen, una vecina mayor: amable, pero habla rápido y da muchos detalles.', 'The teacher is Carmen, an older local: kind, but she talks fast and gives lots of details.'),
      pasos: [
        t('Párala con educación.', 'Stop her politely.'),
        t('Pregunta si hay una farmacia abierta cerca.', 'Ask if there is an open pharmacy nearby.'),
        t('Pide que hable más despacio.', 'Ask her to speak more slowly.'),
        t('Repite la indicación para confirmar.', 'Repeat the directions to confirm.'),
        t('Da las gracias y despídete.', 'Say thank you and goodbye.'),
      ],
    },
    {
      id: 'metro-cdmx', icon: '🚇',
      titulo: t('El metro de Ciudad de México en hora pico', 'The Mexico City metro at rush hour'),
      escena: t('Tienes que llegar al Zócalo. La estación está llena y no sabes qué línea tomar.', 'You have to get to the Zócalo. The station is packed and you do not know which line to take.'),
      profe: t('El profe es Lupita, la taquillera, y después un pasajero con prisa.', 'The teacher is Lupita, the ticket clerk, and then a passenger in a hurry.'),
      pasos: [
        t('Compra una tarjeta y pregunta cuánto cuesta.', 'Buy a card and ask how much it is.'),
        t('Pregunta qué línea va al Zócalo y en qué dirección.', 'Ask which line goes to the Zócalo and in which direction.'),
        t('Pregunta dónde cambias de línea.', 'Ask where you change lines.'),
        t('En el tren, pregunta a un pasajero cuántas paradas faltan.', 'On the train, ask a passenger how many stops are left.'),
        t('Pregunta cuál es la salida correcta.', 'Ask which is the right exit.'),
      ],
    },
    {
      id: 'taxi-bogota', icon: '🚕',
      titulo: t('Taxi del aeropuerto en Bogotá', 'An airport taxi in Bogotá'),
      escena: t('Llegas de noche, cansado o cansada, con la dirección del hotel en el teléfono.', 'You arrive at night, tired, with the hotel address on your phone.'),
      profe: t('El profe es don Jairo, el taxista: muy conversador, te pregunta de todo.', 'The teacher is don Jairo, the taxi driver: very chatty, he asks you about everything.'),
      pasos: [
        t('Saluda y di adónde vas.', 'Say hello and say where you are going.'),
        t('Pregunta cuánto cuesta y cuánto se tarda.', 'Ask how much it costs and how long it takes.'),
        t('Responde una pregunta personal del taxista.', 'Answer a personal question from the driver.'),
        t('Pide que te deje en la puerta del hotel.', 'Ask him to drop you at the hotel door.'),
        t('Paga y pide un recibo.', 'Pay and ask for a receipt.'),
      ],
    },
    {
      id: 'perdido-bsas', icon: '🗺️',
      titulo: t('Perdido en Buenos Aires sin internet', 'Lost in Buenos Aires without internet'),
      escena: t('Saliste a caminar por San Telmo, se te acabó la batería del mapa y no sabes volver al hotel.', 'You went for a walk in San Telmo, your map ran out of battery and you do not know how to get back to the hotel.'),
      profe: t('El profe es Facu, un chico en un kiosco: simpático, dice «colectivo» y «cuadras».', 'The teacher is Facu, a guy at a kiosk: friendly, he says «colectivo» and «cuadras».'),
      pasos: [
        t('Di que estás perdido o perdida y que no tienes internet.', 'Say you are lost and have no internet.'),
        t('Pregunta dónde estás y cómo se llama la calle.', 'Ask where you are and what the street is called.'),
        t('Explica cerca de qué está tu hotel.', 'Explain what your hotel is near.'),
        t('Pregunta si está lejos o si hay un colectivo.', 'Ask if it is far or if there is a bus.'),
        t('Pide que te lo escriba y da las gracias.', 'Ask him to write it down and say thank you.'),
      ],
    },
  ],

  despedida: t('¡Muchas gracias, muy amable! Hasta luego.', 'Thank you very much, very kind! See you.'),

  tuyo: {
    tag: 'Tu trayecto',
    titulo: t('Este es tu trayecto por la ciudad', 'This is your journey around the city'),
    sub: t('Todo lo que elegiste, en el orden real de un día en la ciudad. Escúchalo, léelo dos veces en voz alta y después hazlo con el profe sin mirar.', 'Everything you chose, in the real order of a day in the city. Listen to it, read it out loud twice and then do it with the teacher without looking.'),
    escuchar: 'Escuchar mi trayecto',
  },

  ruleta: {
    titulo: t('Lo que te dicen en la calle', 'What people say to you in the street'),
    sub: t('Gira la ruleta: suena una frase real de alguien en la calle, un chofer o un taxista. Responde rápido, como en la vida real.', 'Spin the wheel: a real line from someone in the street, a bus driver or a taxi driver plays. Answer fast, like in real life.'),
    preguntas: [
      { ...t('¿Te ayudo?', 'Can I help you?'), pista: t('Sí, por favor. Busco el metro.', 'Yes, please. I am looking for the metro.') },
      { ...t('¿Qué buscas?', 'What are you looking for?'), pista: t('Busco una farmacia.', 'I am looking for a pharmacy.') },
      { ...t('¿Vas a pie o en coche?', 'Are you on foot or by car?'), pista: t('Voy a pie.', 'I am walking.') },
      { ...t('Sigue todo recto y gira a la izquierda.', 'Go straight on and turn left.'), pista: t('Entonces, todo recto y a la izquierda. ¡Gracias!', 'So, straight on and left. Thanks!') },
      { ...t('Está a cinco cuadras.', 'It is five blocks away.'), pista: t('¿A cinco cuadras? Perfecto.', 'Five blocks? Perfect.') },
      { ...t('Son unos veinte minutos caminando.', 'It is about twenty minutes on foot.'), pista: t('Entonces mejor tomo un taxi.', 'Then I had better take a taxi.') },
      { ...t('¿De ida y vuelta?', 'Return?'), pista: t('No, solo de ida, por favor.', 'No, just one way, please.') },
      { ...t('Línea tres, dirección norte.', 'Line three, northbound.'), pista: t('¿Cuántas paradas son?', 'How many stops is it?') },
      { ...t('¿Adónde va?', 'Where are you going?'), pista: t('Voy al centro. ¿Me avisa dónde me bajo?', 'I am going to the centre. Will you tell me where to get off?') },
      { ...t('La próxima es la suya.', 'The next one is yours.'), pista: t('¡Gracias! Me bajo aquí.', 'Thanks! I am getting off here.') },
      { ...t('¿Adónde lo llevo?', 'Where can I take you?'), pista: t('A esta dirección, por favor.', 'To this address, please.') },
      { ...t('¿Por dónde quiere que vaya?', 'Which way do you want me to go?'), pista: t('Como usted quiera. No conozco la ciudad.', 'However you like. I do not know the city.') },
      { ...t('Hay mucho tráfico ahora.', 'There is a lot of traffic now.'), pista: t('No pasa nada. No tengo prisa.', 'No problem. I am not in a hurry.') },
      { ...t('¿Dónde lo dejo?', 'Where shall I drop you?'), pista: t('En la esquina, por favor.', 'On the corner, please.') },
      { ...t('Son ciento cincuenta.', 'It is a hundred and fifty.'), pista: t('¿Ciento cincuenta? Aquí tiene.', 'A hundred and fifty? Here you are.') },
      { ...t('¿Estás perdido?', 'Are you lost?'), pista: t('Sí, un poco. ¿Dónde estamos?', 'Yes, a bit. Where are we?') },
    ],
  },

  desafio: {
    segundos: 180,
    titulo: t('Desafío final: de la calle al hotel', 'Final challenge: from the street to the hotel'),
    consigna: t('El profe hace todos los papeles: una vecina, la taquillera, el chofer y el taxista. Tú vas del centro a tu hotel en tres minutos, sin mirar la pantalla. El profe marca cada punto y mete una sorpresa.', 'The teacher plays every part: a local, the ticket clerk, the bus driver and the taxi driver. You go from the centre to your hotel in three minutes, without looking at the screen. The teacher ticks each point and throws in a surprise.'),
    checklist: [
      t('Parar a alguien con educación', 'Stop someone politely'),
      t('Preguntar dónde está un lugar', 'Ask where a place is'),
      t('Preguntar cómo llegar', 'Ask how to get there'),
      t('Preguntar si está lejos', 'Ask if it is far'),
      t('Repetir la indicación para confirmar', 'Repeat the directions to confirm'),
      t('Pedir que hable más despacio', 'Ask them to speak more slowly'),
      t('Comprar un boleto', 'Buy a ticket'),
      t('Preguntar qué línea o qué autobús', 'Ask which line or which bus'),
      t('Pedir que te avisen dónde bajar', 'Ask them to tell you where to get off'),
      t('Decirle al taxista adónde vas', 'Tell the taxi driver where you are going'),
      t('Resolver la sorpresa del profe', 'Sort out the teacher’s surprise'),
      t('Dar las gracias y despedirte', 'Say thank you and goodbye'),
    ],
    vuelta: t('Ahora al revés: el profe es el turista perdido y tú eres de aquí. Usa estas frases.', 'Now the other way round: the teacher is the lost tourist and you are a local. Use these phrases.'),
    preguntas: [
      t('¿Qué buscas?', 'What are you looking for?'),
      t('Sigue todo recto.', 'Go straight on.'),
      t('Gira a la derecha en la esquina.', 'Turn right at the corner.'),
      t('Está a dos cuadras.', 'It is two blocks away.'),
      t('Mejor toma un taxi.', 'You had better take a taxi.'),
      t('¡Que te vaya bien!', 'All the best!'),
    ],
  },

  siguiente: t('Próxima clase de la serie: En el hotel (llegar, problemas en la habitación y pedir lo que necesitas).', 'Next class in the series: At the hotel (checking in, problems in the room and asking for what you need).'),
};
