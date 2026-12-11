// Habla ya 2 · En el restaurante (2026-12-08). Second class of the survival series
// («Supervivencia · Intensivo»). Ale: practical travel Spanish from real life, not
// textbook dialogues; built from forum threads and travel guides about how people
// really order (notes: /mnt/project-files/habla-ya/investigacion-restaurante.md):
// «¿Me pones una caña?» at a Spanish bar, «¿Me da…?» / «joven» in Mexico, «¿Me regala…?»
// in Colombia, «Para mí, el pollo» everywhere, «la carta» vs «el menú del día».
// Everything the student says is first person and built from HIS choices.
const t = (es, en) => ({ es, en });
const o = (es, en, ella) => (ella ? { es, en, ella } : { es, en });
const d = (quien, es, en) => ({ quien, es, en });

export const CONTENT = {
  serie: t('Habla ya', 'Speak now'),
  numero: 2,
  titulo: t('En el restaurante', 'At the restaurant'),
  lema: t('Comer y beber como alguien de aquí, de la mesa a la propina.', 'Eat and drink like a local, from the table to the tip.'),
  mision: t(
    'Al final de esta clase vas solo o sola a un bar o restaurante y lo haces todo en español: pides mesa, llamas al mesero, pides bebida y comida a tu gusto, explicas una alergia o un cambio, resuelves un problema, entiendes el precio, pagas y dejas propina. Sin frases de libro: como habla la gente de verdad.',
    'By the end of this class you go to a bar or restaurant on your own and do it all in Spanish: you ask for a table, call the waiter, order drinks and food the way you like, explain an allergy or a change, sort out a problem, understand the price, pay and tip. No textbook phrases: the way people really talk.',
  ),
  paraQuien: t('Para viajeros y para quien empieza de cero. Después de «Presentarte».', 'For travellers and for anyone starting from zero. After «Introduce yourself».'),
  logros: [
    t('Entrar y pedir mesa', 'Walk in and ask for a table'),
    t('Llamar al mesero y pedir la carta', 'Call the waiter and ask for the menu'),
    t('Pedir bebidas como en la calle, no como en el libro', 'Order drinks like on the street, not like in the book'),
    t('Pedir la comida y preguntar qué lleva', 'Order food and ask what is in it'),
    t('Explicar alergias, dietas y cambios', 'Explain allergies, diets and changes'),
    t('Resolver problemas durante la comida', 'Sort out problems during the meal'),
    t('Entender precios hasta 1000, pagar y dejar propina', 'Understand prices up to 1000, pay and tip'),
    t('Pedir en una taquería, un bar de tapas o para llevar', 'Order at a taco stand, a tapas bar or to go'),
    t('Pedir sin saber cómo se llama', 'Order without knowing what it is called'),
  ],

  // «Paso a paso» (Ale 2026-12-11: «aplicá los cambios de la primera clase a la segunda»): like Presentarte,
  // the class opens with one big question per screen (what the waiter says), the student's answer pattern
  // with a blank, ready answers with audio and «Mi pedido» growing below in four paragraphs.
  pasosTexto: { caja: 'Mi pedido', tag: 'En el restaurante', final: t('¡Ahora haz todo el pedido de principio a fin!', 'Now do the whole order, start to finish!') },
  pasos: [
    // ── Párrafo 1 · Llego y me siento
    { clave: t('Greeting and table for…', 'Saludo y mesa para…'), parrafo: t('Llego y me siento', 'I arrive and sit down'), pregunta: t('¡Buenas! ¿Cuántos son?', 'Hi! How many of you?'), modelo: 'Buenas noches. Una mesa para ______, por favor.', en: 'Good evening. A table for ______, please.',
      opciones: [{ label: t('Respuestas', 'Answers'), items: [
        o('Una mesa para uno, por favor.', 'A table for one, please.'), o('Una mesa para dos, por favor.', 'A table for two, please.'),
        o('Somos cuatro.', 'There are four of us.'), o('Tengo una reserva.', 'I have a reservation.'),
      ] }],
      ejemplos: ['Buenas noches. Una mesa para dos, por favor.', 'Hola. Somos cuatro.'] },
    { clave: t('Reservation', 'Reserva'), pregunta: t('¿Tienen reserva?', 'Do you have a reservation?'), modelo: 'Sí, a nombre de ______. / No, no tenemos reserva.', en: 'Yes, under the name ______. / No, we do not have a reservation.',
      nota: t('Para decir que no, pon «no» delante del verbo: No tenemos reserva.', 'To say no, put «no» before the verb: No tenemos reserva (we do not have a reservation).'),
      ejemplos: ['Sí, a nombre de Smith.', 'No, no tenemos reserva. ¿Hay mesa?'] },
    { clave: t('Where to sit', 'Dónde sentarme'), pregunta: t('¿Dónde quieren sentarse?', 'Where do you want to sit?'), modelo: '¿Podemos sentarnos ______?', en: 'Can we sit ______?',
      opciones: [{ label: t('Lugares', 'Places'), items: [
        o('¿Podemos sentarnos afuera?', 'Can we sit outside?'), o('¿Podemos sentarnos adentro?', 'Can we sit inside?'),
        o('¿Podemos sentarnos en la terraza?', 'Can we sit on the terrace?'), o('¿Podemos sentarnos junto a la ventana?', 'Can we sit by the window?'), o('Donde sea, gracias.', 'Anywhere, thanks.'),
      ] }],
      ejemplos: ['¿Podemos sentarnos afuera?', 'Donde sea, gracias.'] },
    { clave: t('Menu', 'La carta'), pregunta: t('¿Les traigo la carta?', 'Shall I bring you the menu?'), modelo: 'Sí, la carta, por favor. ¿Tienen menú del día?', en: 'Yes, the menu, please. Do you have a set menu of the day?',
      nota: t('«La carta» es la lista de platos. «El menú del día» es un precio fijo con primero, segundo y postre.', '«La carta» is the list of dishes. «El menú del día» is a fixed price with a starter, a main and a dessert.'),
      ejemplos: ['Sí, la carta, por favor.', '¿Tienen menú del día?'] },

    // ── Párrafo 2 · Pido de beber y de comer
    { clave: t('Drink', 'Bebida'), parrafo: t('Pido de beber y de comer', 'I order drinks and food'), pregunta: t('¿Qué les traigo de tomar?', 'What can I get you to drink?'), modelo: 'Para mí, ______, por favor.', en: 'For me, ______, please.',
      opciones: [{ label: t('Bebidas', 'Drinks'), items: [
        o('Para mí, un agua sin gas, por favor.', 'For me, a still water, please.'), o('Para mí, un agua con gas, por favor.', 'For me, a sparkling water, please.'),
        o('Para mí, una cerveza, por favor.', 'For me, a beer, please.'), o('Para mí, una copa de vino tinto, por favor.', 'For me, a glass of red wine, please.'),
        o('Para mí, un refresco, por favor.', 'For me, a soft drink, please.'), o('Para mí, un café, por favor.', 'For me, a coffee, please.'),
      ] }],
      ejemplos: ['Para mí, una cerveza, por favor.', 'Para mí, un agua sin gas, por favor.'] },
    { clave: t('Ice', 'Hielo'), pregunta: t('¿Con hielo?', 'With ice?'), modelo: 'Sí, con hielo. / No, sin hielo, gracias.', en: 'Yes, with ice. / No, without ice, thank you.',
      opciones: [{ label: t('Respuestas', 'Answers'), items: [
        o('Sí, con hielo.', 'Yes, with ice.'), o('No, sin hielo, gracias.', 'No, without ice, thank you.'), o('Bien fría, por favor.', 'Nice and cold, please.'), o('Natural, por favor.', 'Room temperature, please.'),
      ] }],
      ejemplos: ['No, sin hielo, gracias.', 'Sí, con hielo. Bien fría, por favor.'] },
    { clave: t('Not yet / recommendation', 'Todavía no / recomendación'), pregunta: t('¿Ya saben qué van a pedir?', 'Do you know what you will order?'), modelo: 'Todavía no. ¿Qué me recomienda?', en: 'Not yet. What do you recommend?',
      opciones: [{ label: t('Respuestas', 'Answers'), items: [
        o('Todavía no. Un momento, por favor.', 'Not yet. One moment, please.'), o('¿Qué me recomienda?', 'What do you recommend?'),
        o('¿Cuál es el plato de la casa?', 'What is the house dish?'), o('Sí, ya sabemos.', 'Yes, we know.'),
      ] }],
      ejemplos: ['Todavía no. ¿Qué me recomienda?', '¿Cuál es el plato de la casa?'] },
    { clave: t('Starter and main', 'Primero y segundo'), pregunta: t('¿Qué le sirvo?', 'What can I serve you?'), modelo: 'De primero, ______. De segundo, ______.', en: 'As a starter, ______. As a main, ______.',
      opciones: [{ label: t('Platos', 'Dishes'), items: [
        o('De primero, una sopa.', 'As a starter, a soup.'), o('De primero, una ensalada.', 'As a starter, a salad.'),
        o('De segundo, el pollo.', 'As a main, the chicken.'), o('De segundo, el pescado.', 'As a main, the fish.'), o('De segundo, la carne.', 'As a main, the meat.'), o('Lo mismo para mí.', 'The same for me.'),
      ] }],
      ejemplos: ['De primero, una ensalada. De segundo, el pescado.', 'De primero, una sopa. De segundo, el pollo.'] },
    { clave: t('What is in it? Spicy?', '¿Qué lleva? ¿Pica?'), pregunta: t('¿Qué lleva este plato?', 'What is in this dish?'), modelo: '¿Qué lleva ______? ¿Es picante?', en: 'What is in ______? Is it spicy?',
      opciones: [{ label: t('Preguntas', 'Questions'), items: [
        o('¿Qué lleva?', 'What is in it?'), o('¿Es picante?', 'Is it spicy?'), o('¿Es grande?', 'Is it big?'), o('¿Viene con algo?', 'Does it come with anything?'),
      ] }],
      ejemplos: ['¿Qué lleva la ensalada de la casa?', '¿Es picante? No como picante.'] },
    { clave: t('Meat: how cooked', 'Punto de la carne'), pregunta: t('¿Cómo quiere la carne?', 'How would you like the meat?'), modelo: 'La carne ______, por favor.', en: 'The meat ______, please.',
      opciones: [{ label: t('Punto de la carne', 'How it is cooked'), items: [
        o('La carne poco hecha, por favor.', 'The meat rare, please.'), o('La carne en su punto, por favor.', 'The meat medium, please.'), o('La carne bien hecha, por favor.', 'The meat well done, please.'),
      ] }],
      ejemplos: ['La carne en su punto, por favor.', 'La carne bien hecha, por favor.'] },

    // ── Párrafo 3 · Durante la comida
    { clave: t('Allergies and diet', 'Alergias y dieta'), parrafo: t('Durante la comida', 'During the meal'), pregunta: t('¿Alguna alergia?', 'Any allergies?'), modelo: 'Soy alérgico / alérgica a ______. / No como ______.', en: 'I am allergic to ______. / I do not eat ______.',
      opciones: [
        { label: t('Alergias y dietas', 'Allergies and diets'), items: [
          o('Soy alérgico a los frutos secos.', 'I am allergic to nuts.', 'Soy alérgica a los frutos secos.'), o('Soy alérgico al marisco.', 'I am allergic to shellfish.', 'Soy alérgica al marisco.'),
          o('Soy vegetariano.', 'I am vegetarian.', 'Soy vegetariana.'), o('No como carne.', 'I do not eat meat.'), o('No tomo alcohol.', 'I do not drink alcohol.'), o('Sin gluten, por favor.', 'Gluten-free, please.'),
        ] },
        { label: t('Sin alergias', 'No allergies'), items: [o('No, ninguna. Gracias.', 'No, none. Thank you.')] },
      ],
      ejemplos: ['Soy alérgica a los frutos secos.', 'No, ninguna. Gracias.'] },
    { clave: t('Changes', 'Cambios'), pregunta: t('¿Algún cambio?', 'Any changes?'), modelo: '¿Me lo puede traer sin ______?', en: 'Can you bring it to me without ______?',
      opciones: [{ label: t('Cambios', 'Changes'), items: [
        o('¿Me lo puede traer sin cebolla?', 'Can you bring it without onion?'), o('¿Me lo puede traer sin picante?', 'Can you bring it without the spice?'),
        o('La salsa aparte, por favor.', 'The sauce on the side, please.'), o('¿Puedo cambiar las papas por ensalada?', 'Can I swap the fries for salad?'),
      ] }],
      ejemplos: ['¿Me lo puede traer sin cebolla?', 'La salsa aparte, por favor.'] },
    { clave: t('How the food is', 'Qué tal la comida'), pregunta: t('¿Qué tal todo?', 'How is everything?'), modelo: 'Todo muy rico, gracias. / Está ______.', en: 'Everything is delicious, thank you. / It is ______.',
      opciones: [{ label: t('Respuestas', 'Answers'), items: [
        o('Todo muy rico, gracias.', 'Everything is delicious, thank you.'), o('¡Está buenísimo!', 'It is really good!'),
        o('Está un poco frío.', 'It is a bit cold.'), o('Está muy salado.', 'It is very salty.'), o('No está muy bueno.', 'It is not very good.'),
      ] }],
      ejemplos: ['Todo muy rico, gracias.', 'Perdón, está un poco frío.'] },
    { clave: t('Ask for more', 'Pedir algo más'), pregunta: t('¿Necesitan algo más?', 'Do you need anything else?'), modelo: '¿Nos trae ______, por favor?', en: 'Could you bring us ______, please?',
      opciones: [{ label: t('Pedir algo', 'Ask for something'), items: [
        o('¿Nos trae más pan, por favor?', 'Could you bring us more bread, please?'), o('¿Nos trae otra cerveza, por favor?', 'Could you bring us another beer, please?'),
        o('¿Me trae una servilleta, por favor?', 'Could you bring me a napkin, please?'), o('Falta un tenedor.', 'A fork is missing.'), o('No, gracias. Todo bien.', 'No, thanks. All good.'),
      ] }],
      ejemplos: ['¿Nos trae más pan, por favor?', 'No, gracias. Todo bien.'] },
    { clave: t('Dessert or coffee', 'Postre o café'), pregunta: t('¿Les traigo la carta de postres?', 'Shall I bring the dessert menu?'), modelo: 'De postre, ______. / Un café, nada más.', en: 'For dessert, ______. / Just a coffee.',
      opciones: [{ label: t('Postres', 'Desserts'), items: [
        o('De postre, un flan.', 'For dessert, a flan.'), o('De postre, helado.', 'For dessert, ice cream.'), o('Un café solo, por favor.', 'An espresso, please.'), o('Nada más, gracias. Estoy lleno.', 'Nothing else, thanks. I am full.', 'Nada más, gracias. Estoy llena.'),
      ] }],
      ejemplos: ['De postre, un flan.', 'Nada más, gracias. Estoy llena.'] },

    // ── Párrafo 4 · La cuenta
    { clave: t('Ask for the bill', 'Pedir la cuenta'), parrafo: t('La cuenta', 'The bill'), pregunta: t('¿Algo más?', 'Anything else?'), modelo: 'No, gracias. La cuenta, por favor.', en: 'No, thank you. The bill, please.',
      opciones: [{ label: t('Pedir la cuenta', 'Ask for the bill'), items: [
        o('La cuenta, por favor.', 'The bill, please.'), o('¿Me cobra, por favor?', 'Can I pay, please?'), o('Disculpe, ¿cuánto es?', 'Excuse me, how much is it?'),
      ] }],
      ejemplos: ['No, gracias. La cuenta, por favor.', 'Disculpe, ¿me cobra, por favor?'] },
    { clave: t('Confirm the price', 'Confirmar el precio'), pregunta: t('Son trescientos cincuenta pesos.', 'It is three hundred and fifty pesos.'), modelo: '¿Son ______ pesos?', en: 'Is it ______ pesos?',
      nota: t('100 es «cien»; desde 101, «ciento…». Ojo: quinientos (500), setecientos (700), novecientos (900).', '100 is «cien»; from 101, «ciento…». Careful: quinientos (500), setecientos (700), novecientos (900).'),
      contador: { frase: '¿Son {n} pesos?', en: 'Is it {n} pesos?', inicial: 350 },
      ejemplos: ['¿Son trescientos cincuenta pesos?', 'Perdón, ¿cuánto es?'] },
    { clave: t('How I pay', 'Cómo pago'), pregunta: t('¿Cómo va a pagar?', 'How will you pay?'), modelo: 'Pago con ______.', en: 'I am paying ______.',
      opciones: [{ label: t('Pagar', 'Paying'), items: [
        o('Pago con tarjeta.', 'I am paying by card.'), o('Pago en efectivo.', 'I am paying cash.'), o('¿Aceptan tarjeta?', 'Do you take cards?'),
        o('¿Podemos pagar por separado?', 'Can we pay separately?'), o('Invito yo.', 'It is on me.'),
      ] }],
      ejemplos: ['Pago con tarjeta.', '¿Podemos pagar por separado?'] },
    { clave: t('Tip', 'Propina'), pregunta: t('¿Le agrego la propina?', 'Shall I add the tip?'), modelo: 'Sí, el ______ por ciento, por favor. / Quédese con el cambio.', en: 'Yes, ______ percent, please. / Keep the change.',
      opciones: [{ label: t('Propina', 'Tip'), items: [
        o('El diez por ciento de propina, por favor.', 'A ten percent tip, please.'), o('Quédese con el cambio.', 'Keep the change.'), o('¿Está incluido el servicio?', 'Is service included?'),
      ] }],
      ejemplos: ['Sí, el diez por ciento, por favor.', 'Quédese con el cambio.'] },
    { clave: t('Thank you and goodbye', 'Gracias y despedida'), pregunta: t('¡Gracias! ¡Que tengan buena noche!', 'Thank you! Have a good night!'), modelo: '¡Muchas gracias! Todo muy rico. ¡Hasta luego!', en: 'Thank you very much! Everything was delicious. See you later!',
      ejemplos: ['¡Muchas gracias! Todo muy rico.', 'Igualmente. ¡Hasta luego!'] },
  ],

  bloques: [
    {
      id: 'mesa', icon: '🚪',
      titulo: t('Entrar y pedir mesa', 'Walking in'),
      meta: t('Las primeras palabras en la puerta: cuántos son, dónde quieren sentarse.', 'The first words at the door: how many you are, where you want to sit.'),
      frases: [
        t('¡Buenas! ¿Una mesa para dos?', 'Hi! A table for two?'),
        t('¿Tienen mesa para cuatro?', 'Do you have a table for four?'),
        t('Somos tres.', 'There are three of us.'),
        t('Tengo una reserva a nombre de Miller.', 'I have a booking under Miller.'),
        t('¿Hay que esperar mucho?', 'Is there a long wait?'),
        t('¿Podemos sentarnos afuera? / ¿En la terraza?', 'Can we sit outside? / On the terrace?'),
        t('Adentro, por favor.', 'Inside, please.'),
        t('Estamos esperando a una persona más.', 'We are waiting for one more person.'),
        t('¿Está libre esta mesa?', 'Is this table free?'),
      ],
      ojo: [
        { mal: 'Una mesa por dos.', bien: 'Una mesa para dos.', por: t('Para cuántas personas: siempre «para».', 'For how many people: always «para».') },
        { mal: '¿Puedo tener una mesa?', bien: '¿Tienen mesa? / Una mesa para dos, por favor.', por: t('«¿Puedo tener…?» es una traducción de «Can I have…?»: nadie lo dice así.', '«¿Puedo tener…?» is a translation of «Can I have…?»: nobody says it like that.') },
      ],
      dato: t('En un bar de España te sientas donde quieras. En un restaurante de México o Colombia espera en la puerta: alguien te lleva a la mesa. «¡Buenas!» sirve a cualquier hora.', 'At a bar in Spain you sit wherever you like. At a restaurant in Mexico or Colombia wait at the door: someone takes you to a table. «¡Buenas!» works at any time of day.'),
      dialogo: [
        d('Mesera', '¡Buenas noches! ¿Cuántos son?', 'Good evening! How many of you?'),
        d('Tú', 'Buenas noches. Somos dos.', 'Good evening. There are two of us.'),
        d('Mesera', '¿Adentro o afuera?', 'Inside or outside?'),
        d('Tú', 'Afuera, por favor. ¿Hay que esperar?', 'Outside, please. Is there a wait?'),
        d('Mesera', 'Unos cinco minutos. ¿Les traigo algo de tomar mientras?', 'About five minutes. Shall I bring you something to drink meanwhile?'),
      ],
      arma: [
        { tipo: 'chips', id: 'entrada', label: t('Llegas. ¿Cuántos son?', 'You arrive. How many of you?'), opciones: [
          o('¡Buenas! Una mesa para uno, por favor.', 'Hi! A table for one, please.'), o('¡Buenas! Una mesa para dos, por favor.', 'Hi! A table for two, please.'),
          o('¡Buenas! ¿Tienen mesa para cuatro?', 'Hi! Do you have a table for four?'), o('¡Buenas! Tengo una reserva.', 'Hi! I have a booking.'),
        ] },
        { tipo: 'chips', id: 'lugar', label: t('¿Dónde quieres sentarte?', 'Where do you want to sit?'), opciones: [
          o('Adentro, por favor.', 'Inside, please.'), o('¿Podemos sentarnos afuera?', 'Can we sit outside?'), o('En la barra está bien.', 'At the bar is fine.'), o('Donde sea, gracias.', 'Anywhere, thanks.'),
        ] },
      ],
      habla: [
        t('Entra al restaurante del profe y pide mesa para tu grupo de siempre.', 'Walk into the teacher’s restaurant and ask for a table for your usual group.'),
        t('¿Prefieres adentro, afuera o en la barra? ¿Por qué?', 'Do you prefer inside, outside or at the bar? Why?'),
        t('¿Cuánto tiempo esperas por una mesa antes de irte?', 'How long do you wait for a table before leaving?'),
      ],
    },
    {
      id: 'carta', icon: '📖',
      titulo: t('El mesero y la carta', 'The waiter and the menu'),
      meta: t('Cómo llamar a quien atiende sin gritar, y cómo pedir que te recomienden.', 'How to call whoever serves you without shouting, and how to ask for a recommendation.'),
      frases: [
        t('Disculpe.', 'Excuse me.'),
        t('Perdón, ¿me trae la carta, por favor?', 'Excuse me, can you bring me the menu, please?'),
        t('Joven, ¿nos trae la carta? (México)', 'Excuse me, can you bring us the menu? (Mexico)'),
        t('¿Tienen menú del día?', 'Do you have a set lunch menu?'),
        t('¿Tienen la carta en inglés?', 'Do you have the menu in English?'),
        t('¿Qué me recomienda?', 'What do you recommend?'),
        t('¿Cuál es el plato típico de aquí?', 'What is the typical dish here?'),
        t('¿Qué es lo más rico?', 'What is the tastiest thing?'),
        t('Un momento, todavía no sé.', 'One moment, I do not know yet.'),
      ],
      ojo: [
        { mal: '¿Me trae el menú? (para ver todos los platos, en España)', bien: '¿Me trae la carta?', por: t('«La carta» es la lista de platos. En España y parte de Sudamérica «el menú» es el menú del día: precio fijo con primero, segundo, postre y bebida.', '«La carta» is the list of dishes. In Spain and parts of South America «el menú» is the set menu: fixed price with starter, main, dessert and a drink.') },
        { mal: '¡Camarero! (gritando) / chasquear los dedos', bien: 'Disculpe… / Perdón… (con la mano levantada)', por: t('Mano arriba, contacto visual y «disculpe» o «perdón». Gritar o chasquear los dedos queda muy mal.', 'Hand up, eye contact and «disculpe» or «perdón». Shouting or snapping your fingers looks very rude.') },
      ],
      dato: t('Quien atiende se llama distinto según el país: mesero (México, Colombia), camarero (España), mozo (Argentina, Perú, Uruguay), garzón (Chile). En México le dicen «joven» aunque tenga cincuenta años.', 'The person who serves you has a different name in each country: mesero (Mexico, Colombia), camarero (Spain), mozo (Argentina, Peru, Uruguay), garzón (Chile). In Mexico people call him «joven» even if he is fifty.'),
      dialogo: [
        d('Tú', 'Disculpe, ¿me trae la carta, por favor?', 'Excuse me, can you bring me the menu, please?'),
        d('Mesero', 'Claro, aquí tiene. Hoy tenemos menú del día: sopa, pollo y postre.', 'Sure, here you are. Today we have a set menu: soup, chicken and dessert.'),
        d('Tú', '¿Y qué me recomienda de la carta?', 'And what do you recommend from the menu?'),
        d('Mesero', 'El pescado a la plancha está buenísimo.', 'The grilled fish is really good.'),
        d('Tú', 'Perfecto. Un momento, todavía no sé.', 'Perfect. One moment, I do not know yet.'),
      ],
      arma: [
        { tipo: 'chips', id: 'llamar', label: t('Llama al mesero y pide la carta', 'Call the waiter and ask for the menu'), opciones: [
          o('Disculpe, ¿me trae la carta, por favor?', 'Excuse me, can you bring me the menu, please?'), o('Perdón, ¿tienen menú del día?', 'Excuse me, do you have a set menu?'),
          o('Joven, ¿me trae la carta, por favor?', 'Excuse me, can you bring me the menu, please? (Mexico)'), o('Disculpe, ¿tienen la carta en inglés?', 'Excuse me, do you have the menu in English?'),
        ] },
        { tipo: 'chips', id: 'recomienda', label: t('Pide una recomendación', 'Ask for a recommendation'), opciones: [
          o('¿Qué me recomienda?', 'What do you recommend?'), o('¿Cuál es el plato típico de aquí?', 'What is the typical dish here?'), o('¿Qué es lo más rico?', 'What is the tastiest thing?'), o('¿Cuál es el plato del día?', 'What is the dish of the day?'),
        ] },
      ],
      habla: [
        t('Llama al profe como si fuera el mesero: tres maneras distintas.', 'Call the teacher as if they were the waiter: three different ways.'),
        t('¿Cuál es el plato típico de tu ciudad? Recomiéndaselo al profe.', 'What is the typical dish of your city? Recommend it to the teacher.'),
        t('¿Pides siempre lo mismo o pruebas cosas nuevas?', 'Do you always order the same thing or do you try new things?'),
      ],
    },
    {
      id: 'bebidas', icon: '🥤',
      titulo: t('Pedir de tomar', 'Ordering drinks'),
      meta: t('Lo primero que te preguntan: «¿Para tomar?». Así se pide en la calle.', 'The first thing they ask: «¿Para tomar?». This is how it is done on the street.'),
      frases: [
        t('Para mí, una cerveza, por favor.', 'For me, a beer, please.'),
        t('¿Me pone una caña? (España)', 'Can I get a small draught beer? (Spain)'),
        t('¿Me da una limonada? (México)', 'Can I have a lemonade? (Mexico)'),
        t('¿Me regala un jugo de mango? (Colombia)', 'Can I have a mango juice? (Colombia)'),
        t('Un agua sin gas. / Un agua con gas.', 'A still water. / A sparkling water.'),
        t('Una copa de vino tinto.', 'A glass of red wine.'),
        t('Un café con leche.', 'A white coffee.'),
        t('Sin hielo, por favor.', 'No ice, please.'),
        t('Otra, por favor.', 'Another one, please.'),
        t('Lo mismo, por favor.', 'The same, please.'),
      ],
      ojo: [
        { mal: '¿Puedo tener una cerveza?', bien: 'Una cerveza, por favor. / ¿Me da una cerveza?', por: t('El calco de «Can I have…?» suena raro. Lo más natural: la cosa + por favor, o «¿me da…?».', 'The copy of «Can I have…?» sounds odd. Most natural: the thing + please, or «¿me da…?».') },
        { mal: 'Quiero una agua.', bien: 'Quiero un agua, por favor.', por: t('Es «un agua» (como «un arma»). Y «quiero» no es grosero, pero con «por favor» suena mucho mejor.', 'It is «un agua» (like «un arma»). And «quiero» is not rude, but with «por favor» it sounds much better.') },
        { mal: '¿Me pones una caña? (en México)', bien: '¿Me da una cerveza?', por: t('«Me pones» y «caña» son de España. En América se dice «me da», «me trae» o «me regala».', '«Me pones» and «caña» are from Spain. In Latin America you say «me da», «me trae» or «me regala».') },
      ],
      dato: t('Agua de la llave (México) o del grifo (España) es tap water: casi siempre es gratis en España, pero en México mejor pide agua embotellada. Jugo en América, zumo en España.', 'Agua de la llave (Mexico) or del grifo (Spain) is tap water: it is almost always free in Spain, but in Mexico better ask for bottled water. Jugo in Latin America, zumo in Spain.'),
      dialogo: [
        d('Mesero', '¿Qué les traigo de tomar?', 'What can I bring you to drink?'),
        d('Tú', 'Para mí, una limonada sin hielo, por favor.', 'For me, a lemonade without ice, please.'),
        d('Amiga', 'Y para mí, una cerveza.', 'And for me, a beer.'),
        d('Mesero', '¿Nacional o importada?', 'Local or imported?'),
        d('Amiga', 'Nacional. La que usted recomiende.', 'Local. Whichever you recommend.'),
      ],
      arma: [
        { tipo: 'chips', id: 'bebida', label: t('¿Qué tomas?', 'What are you drinking?'), opciones: [
          o('Para mí, una cerveza, por favor.', 'For me, a beer, please.'), o('Para mí, un agua sin gas, por favor.', 'For me, a still water, please.'),
          o('¿Me da una limonada, por favor?', 'Can I have a lemonade, please?'), o('Una copa de vino tinto, por favor.', 'A glass of red wine, please.'),
          o('Un café con leche, por favor.', 'A white coffee, please.'), o('Un jugo de naranja, por favor.', 'An orange juice, please.'), o('Un refresco sin hielo, por favor.', 'A soft drink without ice, please.'),
        ] },
      ],
      habla: [
        t('El profe es el mesero: pide tu bebida favorita de tres maneras (España, México, Colombia).', 'The teacher is the waiter: order your favourite drink three ways (Spain, Mexico, Colombia).'),
        t('¿Qué bebida es típica de tu país? ¿Cómo se la explicas a alguien de aquí?', 'Which drink is typical of your country? How do you explain it to someone from here?'),
        t('¿Café o té? ¿Cómo lo tomas?', 'Coffee or tea? How do you take it?'),
      ],
    },
    {
      id: 'comida', icon: '🍽️',
      titulo: t('Pedir la comida', 'Ordering food'),
      meta: t('«¿Ya saben qué van a pedir?»: pides tu plato y preguntas qué lleva.', '«Do you know what you will order?»: you order your dish and ask what is in it.'),
      frases: [
        t('Para mí, los tacos al pastor.', 'For me, the tacos al pastor.'),
        t('Yo quiero la ensalada, por favor.', 'I would like the salad, please.'),
        t('De primero, la sopa; de segundo, el pescado.', 'For the first course, the soup; for the main, the fish.'),
        t('¿Qué lleva?', 'What is in it?'),
        t('¿Es picante?', 'Is it spicy?'),
        t('¿Es para compartir?', 'Is it for sharing?'),
        t('Lo mismo para mí.', 'The same for me.'),
        t('Y unas papas para compartir.', 'And some fries to share.'),
        t('Nada más, gracias.', 'Nothing else, thanks.'),
        t('Todavía no, un momento.', 'Not yet, one moment.'),
      ],
      ojo: [
        { mal: 'Yo voy a tener el pollo.', bien: 'Para mí, el pollo. / Yo quiero el pollo.', por: t('Calco de «I will have the chicken». En español: «para mí…» y listo.', 'A copy of «I will have the chicken». In Spanish: «para mí…» and that is it.') },
        { mal: '¿Es caliente? (para saber si pica)', bien: '¿Es picante? / ¿Pica?', por: t('«Caliente» es la temperatura. Hot (spicy) = «picante».', '«Caliente» is temperature. Hot (spicy) = «picante».') },
        { mal: 'Estoy lleno de la sopa.', bien: 'Estoy lleno. / Estoy llena.', por: t('Para decir que ya no puedes más: «estoy lleno» o «estoy llena», sin nada más.', 'To say you cannot eat any more: «estoy lleno» or «estoy llena», with nothing else.') },
      ],
      dato: t('Papas en América, patatas en España. Y en México, «¿pica?» tiene trampa: si te dicen «poquito», para ti probablemente pica mucho.', 'Papas in Latin America, patatas in Spain. And in Mexico, «¿pica?» is a trap: if they say «poquito», for you it is probably very spicy.'),
      dialogo: [
        d('Mesero', '¿Ya saben qué van a pedir?', 'Do you know what you will order?'),
        d('Tú', 'Sí. ¿Qué lleva el plato del día?', 'Yes. What is in the dish of the day?'),
        d('Mesero', 'Pollo con arroz, frijoles y una salsa de chile.', 'Chicken with rice, beans and a chili sauce.'),
        d('Tú', '¿Es picante?', 'Is it spicy?'),
        d('Mesero', 'Un poquito nada más.', 'Just a tiny bit.'),
        d('Tú', 'Entonces, para mí, el plato del día. Y unas papas para compartir.', 'Then the dish of the day for me. And some fries to share.'),
      ],
      arma: [
        { tipo: 'chips', id: 'plato', label: t('¿Qué pides?', 'What are you ordering?'), opciones: [
          o('Para mí, los tacos al pastor.', 'For me, the tacos al pastor.'), o('Para mí, la ensalada de la casa.', 'For me, the house salad.'),
          o('Yo quiero el pollo con arroz, por favor.', 'I would like the chicken with rice, please.'), o('De primero, la sopa; de segundo, el pescado.', 'For the first course, the soup; for the main, the fish.'),
          o('Para mí, una hamburguesa con papas.', 'For me, a burger with fries.'), o('Para mí, el plato del día.', 'For me, the dish of the day.'),
        ] },
        { tipo: 'chips', id: 'pregunta', label: t('¿Preguntas algo?', 'Do you ask anything?'), opciones: [
          o('¿Qué lleva?', 'What is in it?'), o('¿Es picante?', 'Is it spicy?'), o('¿Es para compartir?', 'Is it for sharing?'), o('¿Es grande?', 'Is it big?'),
        ] },
        { tipo: 'chips', id: 'mas', label: t('¿Algo más?', 'Anything else?'), opciones: [
          o('Y unas papas para compartir.', 'And some fries to share.'), o('Y una ensalada para compartir.', 'And a salad to share.'), o('Nada más, gracias.', 'Nothing else, thanks.'),
        ] },
      ],
      habla: [
        t('Mira una carta real (en el móvil) y pide una comida completa al profe.', 'Look at a real menu (on your phone) and order a full meal from the teacher.'),
        t('¿Cuál es tu plato favorito? Explica qué lleva.', 'What is your favourite dish? Explain what is in it.'),
        t('¿Qué comida nunca pedirías? ¿Por qué?', 'Which food would you never order? Why?'),
      ],
    },
    {
      id: 'amedida', icon: '🥗',
      titulo: t('A tu gusto: alergias y cambios', 'Your way: allergies and changes'),
      meta: t('Lo que te puede salvar la noche: decir qué no comes y pedir cambios.', 'What can save your night: saying what you do not eat and asking for changes.'),
      frases: [
        t('Soy vegetariano. / Soy vegetariana.', 'I am vegetarian.'),
        t('No como carne.', 'I do not eat meat.'),
        t('Soy alérgico al maní. / Soy alérgica al maní.', 'I am allergic to peanuts.'),
        t('Soy celíaco: sin gluten, por favor.', 'I am coeliac: gluten-free, please.'),
        t('¿Lleva carne? / ¿Lleva leche?', 'Does it have meat? / Does it have milk?'),
        t('Sin cebolla, por favor.', 'No onion, please.'),
        t('Poco picante, por favor.', 'Not too spicy, please.'),
        t('La salsa aparte, por favor.', 'The sauce on the side, please.'),
        t('La carne bien cocida. / Término medio.', 'The meat well done. / Medium.'),
      ],
      ojo: [
        { mal: 'Soy alérgico a la nuez. (para todos los frutos secos)', bien: 'Soy alérgico a los frutos secos.', por: t('Nuts en general son «frutos secos». Peanuts: «maní» (América) o «cacahuete» (España).', 'Nuts in general are «frutos secos». Peanuts: «maní» (Latin America) or «cacahuete» (Spain).') },
        { mal: 'No como carne. ¿El pollo está bien?', bien: 'No como carne ni pollo ni pescado.', por: t('En muchos lugares «carne» es solo la carne roja. Si no comes nada animal, dilo todo.', 'In many places «carne» means only red meat. If you eat nothing animal, say it all.') },
      ],
      dato: t('El punto de la carne: «término medio» en México, «al punto» en España; «tres cuartos» es casi bien cocida. Para alergias serias, enséñalo también escrito en el móvil.', 'How the meat is cooked: «término medio» in Mexico, «al punto» in Spain; «tres cuartos» is almost well done. For serious allergies, also show it written on your phone.'),
      dialogo: [
        d('Tú', 'Perdón, una pregunta: ¿la ensalada lleva maní?', 'Excuse me, a question: does the salad have peanuts?'),
        d('Mesera', 'Sí, lleva un aderezo de maní.', 'Yes, it has a peanut dressing.'),
        d('Tú', 'Soy alérgica al maní. ¿Me la puede preparar sin el aderezo?', 'I am allergic to peanuts. Can you make it without the dressing?'),
        d('Mesera', 'Claro, se la traigo con aceite y limón.', 'Sure, I will bring it with oil and lemon.'),
        d('Tú', 'Perfecto, muchas gracias.', 'Perfect, thank you very much.'),
      ],
      arma: [
        { tipo: 'chips', id: 'dieta', label: t('¿Cómo comes?', 'How do you eat?'), opciones: [
          o('Como de todo.', 'I eat everything.'), o('Soy vegetariano.', 'I am vegetarian.', 'Soy vegetariana.'), o('Soy vegano.', 'I am vegan.', 'Soy vegana.'),
          o('Soy alérgico al maní.', 'I am allergic to peanuts.', 'Soy alérgica al maní.'), o('Soy alérgico a los mariscos.', 'I am allergic to shellfish.', 'Soy alérgica a los mariscos.'),
          o('Soy celíaco: sin gluten, por favor.', 'I am coeliac: gluten-free, please.', 'Soy celíaca: sin gluten, por favor.'), o('No como cerdo.', 'I do not eat pork.'),
        ] },
        { tipo: 'chips', id: 'cambio', label: t('¿Pides algún cambio?', 'Do you ask for a change?'), opciones: [
          o('Sin cebolla, por favor.', 'No onion, please.'), o('Poco picante, por favor.', 'Not too spicy, please.'), o('La salsa aparte, por favor.', 'The sauce on the side, please.'),
          o('La carne bien cocida, por favor.', 'The meat well done, please.'), o('Así está perfecto.', 'It is perfect as it is.'),
        ] },
      ],
      habla: [
        t('Cuenta qué comida no te gusta nada y pide un plato sin eso.', 'Say which food you really do not like and order a dish without it.'),
        t('Tu amigo tiene una alergia seria: explícasela al profe-mesero.', 'Your friend has a serious allergy: explain it to the teacher-waiter.'),
        t('¿Qué comida de otro país te sorprendió? ¿Qué llevaba?', 'Which food from another country surprised you? What was in it?'),
      ],
    },
    {
      id: 'durante', icon: '😋',
      titulo: t('Durante la comida', 'During the meal'),
      meta: t('Decir que está rico, pedir más cosas y quejarte con educación.', 'Say it is tasty, ask for more things and complain politely.'),
      frases: [
        t('¡Buen provecho! / ¡Provecho!', 'Enjoy your meal!'),
        t('¡Está riquísimo!', 'It is delicious!'),
        t('¿Me trae más servilletas, por favor?', 'Can you bring me more napkins, please?'),
        t('¿Me trae otra cerveza?', 'Can you bring me another beer?'),
        t('¿Dónde está el baño?', 'Where is the toilet?'),
        t('Disculpe, esto no es lo que pedimos.', 'Excuse me, this is not what we ordered.'),
        t('Falta un plato.', 'One dish is missing.'),
        t('Está un poco frío. ¿Me lo puede calentar?', 'It is a bit cold. Can you heat it up for me?'),
        t('¿Me lo pone para llevar?', 'Can you put it in a box to take away?'),
      ],
      ojo: [
        { mal: 'Es muy bueno. (hablando del plato que comes)', bien: '¡Está muy bueno! / ¡Está riquísimo!', por: t('Para lo que estás probando ahora: «está». «Es bueno» suena a opinión general.', 'For what you are tasting right now: «está». «Es bueno» sounds like a general opinion.') },
        { mal: '¿Dónde está el servicio de baño?', bien: '¿Dónde está el baño?', por: t('Simple: «el baño». En España también «el aseo» o «los servicios».', 'Simple: «el baño». In Spain also «el aseo» or «los servicios».') },
      ],
      dato: t('Si alguien pasa al lado de tu mesa y dice «¡provecho!», responde «¡gracias!». En México es muy común, incluso entre desconocidos.', 'If someone walks past your table and says «¡provecho!», answer «¡gracias!». In Mexico it is very common, even between strangers.'),
      dialogo: [
        d('Mesero', '¿Qué tal todo?', 'How is everything?'),
        d('Tú', '¡Riquísimo! Pero disculpe, falta un plato: pedimos dos sopas.', 'Delicious! But excuse me, one dish is missing: we ordered two soups.'),
        d('Mesero', '¡Ay, perdón! Ya se la traigo.', 'Oh, sorry! I will bring it right away.'),
        d('Tú', 'Gracias. ¿Y me trae más servilletas, por favor?', 'Thanks. And can you bring me more napkins, please?'),
        d('Mesero', 'Claro, enseguida.', 'Sure, right away.'),
      ],
      arma: [
        { tipo: 'chips', id: 'opinion', label: t('¿Qué tal la comida?', 'How is the food?'), opciones: [
          o('¡Está riquísimo!', 'It is delicious!'), o('Todo muy rico, gracias.', 'Everything is very tasty, thanks.'), o('Está un poco frío. ¿Me lo puede calentar?', 'It is a bit cold. Can you heat it up for me?'), o('Disculpe, esto no es lo que pedimos.', 'Excuse me, this is not what we ordered.'),
        ] },
        { tipo: 'chips', id: 'otra', label: t('¿Necesitas algo?', 'Do you need anything?'), opciones: [
          o('¿Me trae más servilletas, por favor?', 'Can you bring me more napkins, please?'), o('¿Me trae otra, por favor?', 'Can you bring me another one, please?'), o('¿Dónde está el baño?', 'Where is the toilet?'), o('¿Me lo pone para llevar?', 'Can you put it in a box to take away?'),
        ] },
      ],
      habla: [
        t('El profe te trae el plato equivocado: resuélvelo con educación.', 'The teacher brings you the wrong dish: sort it out politely.'),
        t('¿Te quejas en un restaurante o prefieres no decir nada?', 'Do you complain at a restaurant or do you prefer to say nothing?'),
        t('Describe la mejor comida de tu vida: dónde, con quién y qué era.', 'Describe the best meal of your life: where, who with and what it was.'),
      ],
    },
    {
      id: 'cuenta', icon: '💳',
      titulo: t('La cuenta y la propina', 'The bill and the tip'),
      meta: t('Pedir la cuenta, entender el precio con los números hasta 1000 y pagar como se hace en cada país.', 'Ask for the bill, understand the price with numbers up to 1000 and pay the way it is done in each country.'),
      frases: [
        t('La cuenta, por favor.', 'The bill, please.'),
        t('¿Me cobra, por favor?', 'Can I pay, please?'),
        t('¿Cuánto es?', 'How much is it?'),
        t('Son trescientos cincuenta pesos.', 'It is three hundred and fifty pesos.'),
        t('¿Aceptan tarjeta?', 'Do you take cards?'),
        t('Pago en efectivo.', 'I am paying cash.'),
        t('¿Podemos pagar por separado?', 'Can we pay separately?'),
        t('Invito yo.', 'It is on me.'),
        t('¿Está incluido el servicio?', 'Is service included?'),
        t('Quédese con el cambio.', 'Keep the change.'),
      ],
      ojo: [
        { mal: '¿Puedo tener el cheque?', bien: 'La cuenta, por favor.', por: t('«Cheque» es un cheque bancario. The check / the bill = «la cuenta».', '«Cheque» is a bank cheque. The check / the bill = «la cuenta».') },
        { mal: 'Cien cincuenta. / Ciento pesos.', bien: 'Ciento cincuenta. / Cien pesos.', por: t('100 solo es «cien»; desde 101 es «ciento…»: ciento uno, ciento cincuenta.', '100 alone is «cien»; from 101 it is «ciento…»: ciento uno, ciento cincuenta.') },
        { mal: 'Cincocientos. / Sietecientos.', bien: 'Quinientos. / Setecientos.', por: t('Tres centenas son irregulares: quinientos (500), setecientos (700), novecientos (900).', 'Three hundreds are irregular: quinientos (500), setecientos (700), novecientos (900).') },
      ],
      dato: t('Propina: en México se deja entre el 10 y el 15 %. En Colombia la cuenta suele traer el «servicio voluntario» del 10 % y te preguntan si lo incluyes. En España no es obligatoria: se redondea o se deja el cambio. El gesto de firmar en el aire significa «la cuenta» en todas partes.', 'Tipping: in Mexico people leave 10 to 15%. In Colombia the bill usually includes a 10% «voluntary service» and they ask you if you want it. In Spain it is not compulsory: people round up or leave the change. Pretending to sign in the air means «the bill» everywhere.'),
      numeros: {
        base: ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'],
        decenas: { 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa', 100: 'cien' },
        centenas: { 100: 'ciento', 200: 'doscientos', 300: 'trescientos', 400: 'cuatrocientos', 500: 'quinientos', 600: 'seiscientos', 700: 'setecientos', 800: 'ochocientos', 900: 'novecientos', 1000: 'mil' },
        max: 1000, inicial: 185, step: 5,
        reglas: [
          t('100 es «cien». Desde 101: ciento uno, ciento cincuenta, ciento noventa y nueve.', '100 is «cien». From 101: ciento uno, ciento cincuenta, ciento noventa y nueve.'),
          t('200, 300, 400, 600 y 800 son regulares: doscientos, trescientos, cuatrocientos…', '200, 300, 400, 600 and 800 are regular: doscientos, trescientos, cuatrocientos…'),
          t('Tres irregulares: quinientos (500), setecientos (700) y novecientos (900).', 'Three irregular ones: quinientos (500), setecientos (700) and novecientos (900).'),
          t('Con «y» solo entre decenas y unidades: trescientos cuarenta y cinco (nunca «trescientos y cuarenta»).', '«Y» only between tens and units: trescientos cuarenta y cinco (never «trescientos y cuarenta»).'),
          t('1000 es «mil», sin «un»: mil pesos.', '1000 is «mil», without «un»: mil pesos.'),
        ],
      },
      dialogo: [
        d('Tú', 'Disculpe, ¿me cobra, por favor?', 'Excuse me, can I pay, please?'),
        d('Mesera', 'Claro. Son cuatrocientos ochenta pesos.', 'Sure. It is four hundred and eighty pesos.'),
        d('Tú', '¿Aceptan tarjeta?', 'Do you take cards?'),
        d('Mesera', 'Sí. ¿Le agrego la propina a la tarjeta?', 'Yes. Shall I add the tip to the card?'),
        d('Tú', 'Sí, el diez por ciento, por favor.', 'Yes, ten percent, please.'),
        d('Mesera', 'Muy bien. ¡Gracias, que tengan buena noche!', 'Very good. Thank you, have a good night!'),
      ],
      arma: [
        { tipo: 'chips', id: 'pedircuenta', label: t('Pide la cuenta', 'Ask for the bill'), opciones: [
          o('La cuenta, por favor.', 'The bill, please.'), o('¿Me cobra, por favor?', 'Can I pay, please?'), o('Disculpe, ¿cuánto es?', 'Excuse me, how much is it?'),
        ] },
        { tipo: 'cantidad', id: 'precio', label: t('Te dicen el precio. Mueve el contador y confírmalo.', 'They tell you the price. Move the counter and confirm it.'), plantilla: '¿Son {n} pesos?', en: 'Is it {n} pesos?', min: 5, max: 1000, step: 5, inicial: 185 },
        { tipo: 'chips', id: 'pago', label: t('¿Cómo pagas?', 'How do you pay?'), opciones: [
          o('Pago con tarjeta.', 'I am paying by card.'), o('Pago en efectivo.', 'I am paying cash.'), o('¿Podemos pagar por separado?', 'Can we pay separately?'), o('Invito yo.', 'It is on me.'),
        ] },
        { tipo: 'chips', id: 'propina', label: t('¿Y la propina?', 'And the tip?'), opciones: [
          o('Quédese con el cambio.', 'Keep the change.'), o('¿Está incluido el servicio?', 'Is service included?'), o('El diez por ciento de propina, por favor.', 'A ten percent tip, please.'),
        ] },
      ],
      habla: [
        t('El profe dice cinco precios rápido: escríbelos con números.', 'The teacher says five prices fast: write them down in numbers.'),
        t('Ahora tú: di tres precios de cosas que compraste esta semana.', 'Now you: say three prices of things you bought this week.'),
        t('¿Cuánta propina se deja en tu país? ¿Te parece bien?', 'How much do people tip in your country? Do you think it is fair?'),
        t('Con amigos, ¿pagan por separado, a partes iguales o invita uno?', 'With friends, do you pay separately, split it equally or does one person pay?'),
      ],
    },
    {
      id: 'calle', icon: '🌮',
      titulo: t('Taquería, tapas y para llevar', 'Taco stands, tapas and take-away'),
      meta: t('Donde come la gente de verdad: la barra, el puesto de la calle y el «para llevar».', 'Where people really eat: the bar counter, the street stand and take-away.'),
      frases: [
        t('¿Me da tres de pastor con todo?', 'Can I have three al pastor with everything?'),
        t('¿Con todo? — Sí, con todo. / Sin cebolla.', 'With everything? — Yes, with everything. / Without onion.'),
        t('Para llevar, por favor.', 'To go, please.'),
        t('Para comer aquí.', 'To eat here.'),
        t('¿Me pone una caña y una tapa de tortilla? (España)', 'Can I get a small beer and a portion of tortilla? (Spain)'),
        t('Una ración de patatas bravas para compartir.', 'A big portion of patatas bravas to share.'),
        t('¿Qué tienen para picar?', 'What do you have to nibble on?'),
        t('¿Me regala una empanada? (Colombia)', 'Can I have an empanada? (Colombia)'),
        t('¿Cuánto le debo?', 'How much do I owe you?'),
      ],
      ojo: [
        { mal: 'Una tapa = un plato grande', bien: 'Una tapa (pequeña) / una ración (grande, para compartir)', por: t('En España: tapa o pincho es pequeño; media ración, mediana; ración, para compartir.', 'In Spain: a tapa or pincho is small; media ración, medium; ración, to share.') },
        { mal: '«Con todo» = con todas las salsas', bien: '«Con todo» = con cebolla y cilantro', por: t('En la taquería «con todo» es cebolla y cilantro. Las salsas te las sirves tú: ¡prueba primero!', 'At a taco stand «con todo» means onion and coriander. You add the sauces yourself: try them first!') },
      ],
      dato: t('En Granada y en partes de Castilla y León la tapa viene gratis con la bebida; en Madrid o Barcelona normalmente se paga. En la taquería se paga al final: dices cuántos comiste y te cobran.', 'In Granada and parts of Castilla y León the tapa comes free with your drink; in Madrid or Barcelona you usually pay for it. At a taco stand you pay at the end: you say how many you ate and they charge you.'),
      dialogo: [
        d('Taquero', '¿Qué va a llevar, joven?', 'What will you have?'),
        d('Tú', '¿Me da tres de pastor, por favor?', 'Can I have three al pastor, please?'),
        d('Taquero', '¿Con todo?', 'With everything?'),
        d('Tú', 'Sin cebolla, por favor. ¿Y la salsa verde pica?', 'Without onion, please. And is the green sauce spicy?'),
        d('Taquero', 'Poquito.', 'A little bit.'),
        d('Tú', 'Ah, entonces poquita. ¿Cuánto le debo?', 'Oh, then just a little. How much do I owe you?'),
      ],
      arma: [
        { tipo: 'chips', id: 'puesto', label: t('¿Dónde comes hoy?', 'Where are you eating today?'), opciones: [
          o('¿Me da tres tacos de pastor con todo?', 'Can I have three al pastor tacos with everything?'), o('¿Me pone una caña y una tapa de tortilla?', 'Can I get a small beer and a portion of tortilla?'),
          o('¿Me regala una empanada y un tinto?', 'Can I have an empanada and a black coffee?'), o('¿Qué tienen para picar?', 'What do you have to nibble on?'),
        ] },
        { tipo: 'chips', id: 'llevar', label: t('¿Aquí o para llevar?', 'Here or to go?'), opciones: [
          o('Para comer aquí.', 'To eat here.'), o('Para llevar, por favor.', 'To go, please.'),
        ] },
      ],
      habla: [
        t('El profe atiende un puesto de comida callejera: pide tu comida y paga.', 'The teacher runs a street food stand: order your food and pay.'),
        t('¿Cuál es la mejor comida callejera de tu ciudad? Véndesela al profe.', 'What is the best street food in your city? Sell it to the teacher.'),
        t('¿Prefieres un restaurante elegante o un puesto en la calle? ¿Por qué?', 'Do you prefer a fancy restaurant or a street stand? Why?'),
      ],
    },
    {
      id: 'senalar', icon: '👉',
      titulo: t('Cuando no sabes qué es', 'When you do not know what it is'),
      meta: t('No sabes el nombre del plato: señalas, preguntas y pides igual.', 'You do not know the name of the dish: point, ask and order anyway.'),
      frases: [
        t('¿Qué es esto?', 'What is this?'),
        t('Este, por favor. (señalando)', 'This one, please. (pointing)'),
        t('Lo mismo que ella. / Lo mismo que él.', 'The same as her. / The same as him.'),
        t('¿Cómo se come?', 'How do you eat it?'),
        t('¿Me lo puede mostrar en la carta?', 'Can you show it to me on the menu?'),
        t('¿Es carne, pollo o pescado?', 'Is it meat, chicken or fish?'),
        t('Quiero probar algo típico.', 'I want to try something typical.'),
        t('¿Puedo probar un poquito?', 'Can I try a little?'),
      ],
      ojo: [
        { mal: 'Quiero eso. (señalando el plato de otra mesa, con el dedo muy cerca)', bien: 'Disculpe, ¿qué es lo que están comiendo allí? Quiero lo mismo.', por: t('Señalar a la gente queda mal; pregunta al mesero y mira con discreción.', 'Pointing at people looks rude; ask the waiter and look discreetly.') },
      ],
      dato: t('En heladerías y en puestos de jugos siempre puedes pedir «¿me da a probar?». Es normal y nadie se molesta.', 'At ice-cream shops and juice stands you can always ask «¿me da a probar?» (can I taste?). It is normal and nobody minds.'),
      dialogo: [
        d('Tú', 'Disculpe, ¿qué es eso que está comiendo el señor?', 'Excuse me, what is that the gentleman is eating?'),
        d('Mesera', 'Es mole, un plato muy típico de aquí.', 'It is mole, a very typical dish here.'),
        d('Tú', '¿Es picante? ¿Lleva carne?', 'Is it spicy? Does it have meat?'),
        d('Mesera', 'Es pollo con una salsa de chiles y chocolate. No pica mucho.', 'It is chicken with a sauce of chilis and chocolate. It is not very spicy.'),
        d('Tú', '¡Qué interesante! Quiero probar algo típico: lo mismo para mí.', 'How interesting! I want to try something typical: the same for me.'),
      ],
      habla: [
        t('El profe te enseña fotos de platos que no conoces: pregunta y pide uno.', 'The teacher shows you photos of dishes you do not know: ask questions and order one.'),
        t('¿Qué plato raro probaste en un viaje? ¿Te gustó?', 'What strange dish did you try on a trip? Did you like it?'),
      ],
    },
  ],

  roleplays: [
    {
      id: 'taqueria', icon: '🌮',
      titulo: t('Taquería a medianoche en Ciudad de México', 'A taco stand at midnight in Mexico City'),
      escena: t('Es tarde, hay mucha gente y el taquero va rápido. Tienes hambre y poco efectivo.', 'It is late, it is busy and the taquero is fast. You are hungry and have little cash.'),
      profe: t('El profe es Don Beto, el taquero: habla rápido y dice «joven» a todos.', 'The teacher is Don Beto, the taquero: he talks fast and calls everyone «joven».'),
      pasos: [
        t('Pide tacos: cuántos, de qué y con todo o sin algo.', 'Order tacos: how many, what kind and with everything or without something.'),
        t('Pregunta qué salsa pica menos.', 'Ask which sauce is the least spicy.'),
        t('Pide una bebida.', 'Order a drink.'),
        t('Pide dos tacos más para llevar.', 'Order two more tacos to go.'),
        t('Pregunta cuánto debes y paga en efectivo.', 'Ask how much you owe and pay cash.'),
      ],
    },
    {
      id: 'tapas', icon: '🍷',
      titulo: t('Bar de tapas en Sevilla', 'A tapas bar in Seville'),
      escena: t('Barra llena, todos hablan alto. No hay mesas: se pide de pie en la barra.', 'The bar counter is packed, everyone talks loudly. No tables: you order standing at the bar.'),
      profe: t('El profe es Manoli, la camarera: rápida, simpática, te tutea.', 'The teacher is Manoli, the barmaid: quick, friendly, uses «tú».'),
      pasos: [
        t('Llama su atención con educación.', 'Get her attention politely.'),
        t('Pide una caña o un refresco.', 'Order a small beer or a soft drink.'),
        t('Pregunta qué tienen para picar y pide una tapa y una ración.', 'Ask what they have to nibble on and order a tapa and a ración.'),
        t('Di que está riquísimo y pide otra bebida.', 'Say it is delicious and order another drink.'),
        t('Pide que te cobre.', 'Ask her to let you pay.'),
      ],
    },
    {
      id: 'ceviche', icon: '🐟',
      titulo: t('Cevichería en Lima con una alergia', 'A ceviche place in Lima with an allergy'),
      escena: t('Almuerzo con tu pareja. Eres alérgico o alérgica a los mariscos, pero el ceviche lleva de todo.', 'Lunch with your partner. You are allergic to shellfish, but the ceviche has everything.'),
      profe: t('El profe es Julio, el mozo: orgulloso de su cocina, quiere que pruebes todo.', 'The teacher is Julio, the waiter: proud of his kitchen, he wants you to try everything.'),
      pasos: [
        t('Pide mesa y la carta.', 'Ask for a table and the menu.'),
        t('Explica tu alergia y pregunta qué lleva cada plato.', 'Explain your allergy and ask what is in each dish.'),
        t('Pide un plato seguro con un cambio.', 'Order a safe dish with a change.'),
        t('El plato llega con camarones: resuélvelo con educación.', 'The dish arrives with prawns: sort it out politely.'),
        t('Pide la cuenta y pregunta si el servicio está incluido.', 'Ask for the bill and whether service is included.'),
      ],
    },
    {
      id: 'grupo', icon: '👥',
      titulo: t('Cena de grupo en Bogotá', 'Group dinner in Bogotá'),
      escena: t('Ocho amigos, una mesa larga y una cuenta grande. Cada uno pidió cosas distintas.', 'Eight friends, a long table and a big bill. Everyone ordered different things.'),
      profe: t('El profe es Camila, la mesera: paciente, pero tiene muchas mesas.', 'The teacher is Camila, the waitress: patient, but she has many tables.'),
      pasos: [
        t('Pide la cuenta para todo el grupo.', 'Ask for the bill for the whole group.'),
        t('Pregunta si pueden pagar por separado.', 'Ask if you can pay separately.'),
        t('Confirma tu parte: «¿Son… pesos?».', 'Confirm your share: «¿Son… pesos?».'),
        t('Decide si incluyes el servicio voluntario.', 'Decide whether to include the voluntary service.'),
        t('Paga, da las gracias y despídete.', 'Pay, say thank you and say goodbye.'),
      ],
    },
  ],

  despedida: t('¡Muchas gracias, todo muy rico! Hasta luego.', 'Thank you very much, everything was delicious! See you.'),

  tuyo: {
    tag: 'Tu pedido',
    titulo: t('Esta es tu comida, de la puerta a la propina', 'This is your meal, from the door to the tip'),
    sub: t('Todo lo que elegiste, en el orden real de un restaurante. Escúchalo, léelo dos veces en voz alta y después hazlo con el profe sin mirar.', 'Everything you chose, in the real order of a restaurant. Listen to it, read it out loud twice and then do it with the teacher without looking.'),
    escuchar: 'Escuchar mi pedido',
  },

  ruleta: {
    titulo: t('Lo que te dice el mesero', 'What the waiter says to you'),
    sub: t('Gira la ruleta: suena una frase real de un mesero, un camarero o un taquero. Responde rápido, como en la vida real.', 'Spin the wheel: a real line from a waiter, a barman or a taquero plays. Answer fast, like in real life.'),
    preguntas: [
      { ...t('¿Cuántos son?', 'How many of you?'), pista: t('Somos dos. / Uno, nada más.', 'There are two of us. / Just one.') },
      { ...t('¿Adentro o afuera?', 'Inside or outside?'), pista: t('Afuera, por favor.', 'Outside, please.') },
      { ...t('¿Qué les traigo de tomar?', 'What can I bring you to drink?'), pista: t('Para mí, una limonada, por favor.', 'For me, a lemonade, please.') },
      { ...t('¿Con gas o sin gas?', 'Sparkling or still?'), pista: t('Sin gas, por favor.', 'Still, please.') },
      { ...t('¿Ya saben qué van a pedir?', 'Do you know what you will order?'), pista: t('Sí: para mí, el pollo. / Todavía no, un momento.', 'Yes: the chicken for me. / Not yet, one moment.') },
      { ...t('¿Qué te pongo? (España)', 'What can I get you? (Spain)'), pista: t('¿Me pones una caña, por favor?', 'Can I get a small beer, please?') },
      { ...t('¿Con todo?', 'With everything?'), pista: t('Sí, con todo. / Sin cebolla, por favor.', 'Yes, with everything. / Without onion, please.') },
      { ...t('¿Término de la carne?', 'How would you like the meat?'), pista: t('Término medio. / Bien cocida, por favor.', 'Medium. / Well done, please.') },
      { ...t('¿Algo más?', 'Anything else?'), pista: t('Nada más, gracias.', 'Nothing else, thanks.') },
      { ...t('¿Qué tal todo?', 'How is everything?'), pista: t('¡Riquísimo, gracias!', 'Delicious, thanks!') },
      { ...t('¿Les traigo algo de postre? ¿Un cafecito?', 'Can I bring you dessert? A coffee?'), pista: t('No, gracias, estoy lleno. / Un café, por favor.', 'No, thanks, I am full. / A coffee, please.') },
      { ...t('¿Para aquí o para llevar?', 'For here or to go?'), pista: t('Para llevar, por favor.', 'To go, please.') },
      { ...t('¿Efectivo o tarjeta?', 'Cash or card?'), pista: t('Con tarjeta. / En efectivo.', 'By card. / Cash.') },
      { ...t('¿Juntos o por separado?', 'Together or separately?'), pista: t('Por separado, por favor.', 'Separately, please.') },
      { ...t('¿Le agrego la propina?', 'Shall I add the tip?'), pista: t('Sí, el diez por ciento. / No, gracias, la dejo en efectivo.', 'Yes, ten percent. / No, thanks, I will leave it in cash.') },
      { ...t('Son doscientos setenta y cinco.', 'It is two hundred and seventy-five.'), pista: t('¿Doscientos setenta y cinco? Aquí tiene.', 'Two hundred and seventy-five? Here you are.') },
      { ...t('Se nos acabó el pescado, ¿le traigo otra cosa?', 'We have run out of fish, can I bring you something else?'), pista: t('¿Qué me recomienda?', 'What do you recommend?') },
      { ...t('¿Me permite su tarjeta?', 'May I have your card?'), pista: t('Claro, aquí tiene.', 'Sure, here you are.') },
    ],
  },

  desafio: {
    segundos: 180,
    titulo: t('Desafío final: la comida completa', 'Final challenge: the whole meal'),
    consigna: t('El profe es el mesero. Tú entras, comes y pagas en tres minutos, sin mirar la pantalla. El profe marca cada punto y mete una sorpresa.', 'The teacher is the waiter. You walk in, eat and pay in three minutes, without looking at the screen. The teacher ticks each point and throws in a surprise.'),
    checklist: [
      t('Saludar y pedir mesa', 'Say hello and ask for a table'),
      t('Llamar al mesero y pedir la carta', 'Call the waiter and ask for the menu'),
      t('Pedir una recomendación', 'Ask for a recommendation'),
      t('Pedir la bebida', 'Order the drink'),
      t('Pedir la comida', 'Order the food'),
      t('Preguntar qué lleva o si pica', 'Ask what is in it or if it is spicy'),
      t('Decir una alergia o pedir un cambio', 'Say an allergy or ask for a change'),
      t('Resolver la sorpresa del profe', 'Sort out the teacher’s surprise'),
      t('Decir que está rico y pedir algo más', 'Say it is tasty and ask for something else'),
      t('Pedir la cuenta y confirmar el precio', 'Ask for the bill and confirm the price'),
      t('Pagar y la propina', 'Pay and tip'),
      t('Despedirse', 'Say goodbye'),
    ],
    vuelta: t('Ahora al revés: tú eres el mesero y el profe es un cliente difícil. Usa estas frases.', 'Now the other way round: you are the waiter and the teacher is a difficult customer. Use these phrases.'),
    preguntas: [
      t('¿Cuántos son?', 'How many of you?'),
      t('¿Qué le traigo de tomar?', 'What can I bring you to drink?'),
      t('¿Ya sabe qué va a pedir?', 'Do you know what you will order?'),
      t('¿Algo más?', 'Anything else?'),
      t('¿Qué tal todo?', 'How is everything?'),
      t('¿Efectivo o tarjeta?', 'Cash or card?'),
    ],
  },

  siguiente: t('Próxima clase de la serie: Moverte por la ciudad (pedir direcciones, transporte, taxis).', 'Next class in the series: Getting around the city (directions, transport, taxis).'),
};
