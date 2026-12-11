// «Learn with Chunks» A0 · Para pedir (ID 601, A0): the blocks to order and buy in a café,
// a shop or a restaurant, with the price slider Ale loves.
export const CONTENT = {
  serie: { es: 'Learn with Chunks', en: 'Learn with Chunks' },
  numero: 2,
  titulo: { es: 'Para pedir', en: 'Ordering' },
  lema: { es: '12 bloques para pedir en un café, una tienda o un restaurante.', en: '12 blocks to order in a café, a shop or a restaurant.' },
  nivel: 'A0',
  duracion: '45–60 min',
  idea: {
    es: 'Con «¿Me da ___?» y «¿Cuánto cuesta?» ya compras en cualquier país. Cambias el final y sirve para todo.',
    en: 'With «¿Me da ___?» and «¿Cuánto cuesta?» you can already buy things in any country. You change the ending and it works for everything.',
  },
  dialogo: {
    titulo: { es: 'En un café de Bogotá', en: 'In a café in Bogotá' },
    escena: {
      es: 'Daniel pide el desayuno. Escucha primero sin leer. Después, otra vez, con los chunks marcados.',
      en: 'Daniel orders breakfast. Listen first without reading. Then again, with the chunks marked.',
    },
    voces: { Camarera: 'f', Daniel: 'm' },
    lineas: [
      { quien: 'Camarera', es: 'Buenos días. ¿Qué le pongo?', en: 'Good morning. What can I get you?' },
      {
        quien: 'Daniel',
        es: 'Buenos días. [[¿Me da]] un café con leche, [[por favor?]]',
        en: 'Good morning. Can I have a coffee with milk, please?',
      },
      { quien: 'Camarera', es: 'Claro. ¿Grande o pequeño?', en: 'Sure. Large or small?' },
      { quien: 'Daniel', es: 'Grande. [[¿Tiene]] pan de queso?', en: 'Large. Do you have cheese bread?' },
      { quien: 'Camarera', es: 'Sí, recién hecho. [[¿Algo más?]]', en: 'Yes, freshly made. Anything else?' },
      { quien: 'Daniel', es: '[[Nada más, gracias.]]', en: 'Nothing else, thanks.' },
      { quien: 'Camarera', es: '¿Para tomar aquí?', en: 'To have here?' },
      { quien: 'Daniel', es: 'No, [[para llevar.]] [[¿Cuánto cuesta?]]', en: 'No, to take away. How much is it?' },
      { quien: 'Camarera', es: 'Son doce mil pesos.', en: 'That is twelve thousand pesos.' },
      { quien: 'Daniel', es: '[[¿Puedo pagar con tarjeta?]]', en: 'Can I pay by card?' },
      { quien: 'Camarera', es: 'Sí, claro. Aquí tiene.', en: 'Yes, of course. Here you are.' },
      { quien: 'Daniel', es: '¡Gracias! [[Que tenga un buen día.]]', en: 'Thanks! Have a nice day.' },
    ],
  },
  chunks: [
    {
      es: '¿Me da ___?',
      en: 'Can I have …?',
      uso: {
        es: 'El bloque para pedir en todas partes: café, tienda, mercado. Pon lo que quieres en el medio.',
        en: 'The block to ask for things everywhere: café, shop, market. Put what you want in the middle.',
      },
      ejemplos: [
        { es: '¿Me da un agua, por favor?', en: 'Can I have a water, please?' },
        { es: '¿Me da dos, por favor?', en: 'Can I have two, please?' },
      ],
      huecos: [
        { es: 'un café', en: 'Can I have a coffee?' },
        { es: 'la carta', en: 'Can I have the menu?' },
        { es: 'una bolsa', en: 'Can I have a bag?' },
      ],
      ojo: {
        mal: '¿Puedo tener un café?',
        por: {
          es: 'Es una traducción de «Can I have…?». En español se dice «¿Me da…?» o «¿Me pone…?».',
          en: 'It is a translation of «Can I have…?». In Spanish you say «¿Me da…?» or «¿Me pone…?».',
        },
      },
      practica: [
        {
          emoji: '☕',
          pista: { es: 'Quieres un café.', en: 'You want a coffee.' },
          di: { es: '¿Me da un café, por favor?', en: 'Can I have a coffee, please?' },
        },
        {
          emoji: '📋',
          pista: { es: 'Quieres ver la carta.', en: 'You want to see the menu.' },
          di: { es: '¿Me da la carta?', en: 'Can I have the menu?' },
        },
        { emoji: '🛍️', pista: { es: 'Necesitas una bolsa.', en: 'You need a bag.' }, di: { es: '¿Me da una bolsa?', en: 'Can I have a bag?' } },
        {
          emoji: '💧',
          pista: { es: 'Tienes sed.', en: 'You are thirsty.' },
          di: { es: '¿Me da un agua, por favor?', en: 'Can I have a water, please?' },
        },
      ],
      pregunta: { es: 'Hola, ¿qué le pongo?', en: 'Hi, what can I get you?', modelo: { es: '¿Me da un té, por favor?', en: 'Can I have a tea, please?' } },
    },
    {
      es: 'Quiero ___.',
      en: 'I want … / I’d like …',
      uso: {
        es: 'Directo y normal en América Latina. Con «por favor» suena amable.',
        en: 'Direct and normal in Latin America. With «por favor» it sounds kind.',
      },
      ejemplos: [
        { es: 'Quiero un jugo de naranja, por favor.', en: 'I would like an orange juice, please.' },
        { es: 'Quiero este.', en: 'I want this one.' },
      ],
      huecos: [
        { es: 'un té', en: 'I would like a tea.' },
        { es: 'esta camiseta', en: 'I want this T-shirt.' },
        { es: 'una mesa para dos', en: 'I would like a table for two.' },
      ],
      practica: [
        { emoji: '🍵', pista: { es: 'Quieres un té.', en: 'You want a tea.' }, di: { es: 'Quiero un té.', en: 'I’d like a tea.' } },
        {
          emoji: '👕',
          pista: { es: 'Te gusta una camiseta.', en: 'You like a T-shirt.' },
          di: { es: 'Quiero esta camiseta.', en: 'I’d like this T-shirt.' },
        },
        {
          emoji: '🍽️',
          pista: { es: 'Llegas al restaurante con un amigo.', en: 'You arrive at the restaurant with a friend.' },
          di: { es: 'Quiero una mesa para dos.', en: 'I’d like a table for two.' },
        },
        {
          emoji: '🍦',
          pista: { es: 'Hace calor. Ves helados.', en: 'It is hot. You see ice creams.' },
          di: { es: 'Quiero un helado, por favor.', en: 'I’d like an ice cream, please.' },
        },
      ],
      pregunta: {
        es: '¿Qué quiere tomar?',
        en: 'What would you like to drink?',
        modelo: { es: 'Quiero una limonada, por favor.', en: 'I’d like a lemonade, please.' },
      },
    },
    {
      es: 'Para mí, ___.',
      en: 'For me, …',
      uso: { es: 'En el restaurante, cuando el camarero pregunta a cada persona.', en: 'In a restaurant, when the waiter asks each person.' },
      ejemplos: [
        { es: 'Para mí, la sopa.', en: 'For me, the soup.' },
        { es: 'Y para mí, lo mismo.', en: 'And for me, the same.' },
      ],
      huecos: [
        { es: 'el pollo', en: 'For me, the chicken.' },
        { es: 'una ensalada', en: 'For me, a salad.' },
        { es: 'lo mismo', en: 'For me, the same.' },
      ],
      practica: [
        {
          emoji: '🍗',
          pista: { es: 'Eliges el pollo.', en: 'You choose the chicken.' },
          di: { es: 'Para mí, el pollo.', en: 'For me, the chicken.' },
        },
        {
          emoji: '🥗',
          pista: { es: 'Eliges una ensalada.', en: 'You choose a salad.' },
          di: { es: 'Para mí, una ensalada.', en: 'For me, a salad.' },
        },
        {
          emoji: '👯',
          pista: { es: 'Quieres lo mismo que tu amiga.', en: 'You want the same as your friend.' },
          di: { es: 'Para mí, lo mismo.', en: 'For me, the same.' },
        },
        {
          emoji: '🍝',
          pista: { es: 'Eliges la pasta.', en: 'You choose the pasta.' },
          di: { es: 'Para mí, la pasta, por favor.', en: 'For me, the pasta, please.' },
        },
      ],
      pregunta: { es: '¿Y para usted?', en: 'And for you?', modelo: { es: 'Para mí, el pescado, por favor.', en: 'For me, the fish, please.' } },
    },
    {
      es: '¿Tiene ___?',
      en: 'Do you have …?',
      uso: { es: 'Para preguntar si hay algo en la tienda o en la carta.', en: 'To ask if they have something in the shop or on the menu.' },
      ejemplos: [
        { es: '¿Tiene leche de almendra?', en: 'Do you have almond milk?' },
        { es: '¿Tiene otro color?', en: 'Do you have another colour?' },
      ],
      huecos: [
        { es: 'agua sin gas', en: 'Do you have still water?' },
        { es: 'otra talla', en: 'Do you have another size?' },
        { es: 'algo vegetariano', en: 'Do you have something vegetarian?' },
      ],
      practica: [
        {
          emoji: '💧',
          pista: { es: 'Quieres agua sin burbujas.', en: 'You want still water.' },
          di: { es: '¿Tiene agua sin gas?', en: 'Do you have still water?' },
        },
        {
          emoji: '👟',
          pista: { es: 'Los zapatos son pequeños.', en: 'The shoes are small.' },
          di: { es: '¿Tiene otra talla?', en: 'Do you have another size?' },
        },
        {
          emoji: '🥦',
          pista: { es: 'No comes carne.', en: 'You don’t eat meat.' },
          di: { es: '¿Tiene algo vegetariano?', en: 'Do you have something vegetarian?' },
        },
        {
          emoji: '📶',
          pista: { es: 'Necesitas internet en el café.', en: 'You need internet at the café.' },
          di: { es: '¿Tiene wifi?', en: 'Do you have wifi?' },
        },
      ],
      pregunta: {
        es: 'Buenas tardes, ¿qué busca?',
        en: 'Good afternoon, what are you looking for?',
        modelo: { es: '¿Tiene esta camiseta en azul?', en: 'Do you have this T-shirt in blue?' },
      },
    },
    {
      es: '¿Cuánto cuesta?',
      en: 'How much is it?',
      uso: {
        es: 'Para preguntar el precio de una cosa. Para varias: «¿Cuánto cuestan?».',
        en: 'To ask the price of one thing. For several: «¿Cuánto cuestan?».',
      },
      ejemplos: [
        { es: 'Perdón, ¿cuánto cuesta?', en: 'Excuse me, how much is it?' },
        { es: '¿Cuánto cuesta este?', en: 'How much is this one?' },
      ],
      practica: [
        {
          emoji: '👕',
          pista: { es: 'Ves una camiseta bonita.', en: 'You see a nice T-shirt.' },
          di: { es: '¿Cuánto cuesta?', en: 'How much is it?' },
        },
        {
          emoji: '🥐',
          pista: { es: 'Señalas un cruasán.', en: 'You point at a croissant.' },
          di: { es: 'Perdón, ¿cuánto cuesta?', en: 'Excuse me, how much is it?' },
        },
        {
          emoji: '🎟️',
          pista: { es: 'Quieres una entrada al museo.', en: 'You want a museum ticket.' },
          di: { es: '¿Cuánto cuesta una entrada?', en: 'How much is a ticket?' },
        },
        {
          emoji: '🚕',
          pista: { es: 'Antes de subir al taxi.', en: 'Before you get into the taxi.' },
          di: { es: '¿Cuánto cuesta al centro?', en: 'How much is it to the centre?' },
        },
      ],
      pregunta: {
        es: 'Esta mochila es muy buena.',
        en: 'This backpack is very good.',
        modelo: { es: 'Sí, es bonita. ¿Cuánto cuesta?', en: 'Yes, it is nice. How much is it?' },
      },
    },
    {
      es: 'Con ___',
      en: 'With …',
      uso: {
        es: 'Para decir qué quieres en tu comida o bebida. Lo contrario es «sin».',
        en: 'To say what you want in your food or drink. The opposite is «sin».',
      },
      ejemplos: [
        { es: 'Un té con limón.', en: 'A tea with lemon.' },
        { es: 'Con hielo, por favor.', en: 'With ice, please.' },
      ],
      huecos: [{ es: 'leche', en: 'With milk.' }, { es: 'hielo', en: 'With ice.' }, { es: 'queso', en: 'With cheese.' }],
      practica: [
        {
          emoji: '🥛',
          pista: { es: 'Quieres leche en el café.', en: 'You want milk in your coffee.' },
          di: { es: 'Un café con leche.', en: 'A coffee with milk.' },
        },
        {
          emoji: '🧊',
          pista: { es: 'Quieres la limonada muy fría.', en: 'You want your lemonade very cold.' },
          di: { es: 'Una limonada con hielo.', en: 'A lemonade with ice.' },
        },
        {
          emoji: '🧀',
          pista: { es: 'Quieres queso en la hamburguesa.', en: 'You want cheese on your burger.' },
          di: { es: 'Una hamburguesa con queso.', en: 'A burger with cheese.' },
        },
        {
          emoji: '🍋',
          pista: { es: 'Quieres limón en el té.', en: 'You want lemon in your tea.' },
          di: { es: 'Un té con limón, por favor.', en: 'A tea with lemon, please.' },
        },
      ],
      pregunta: {
        es: '¿El café, solo o con leche?',
        en: 'The coffee, black or with milk?',
        modelo: { es: 'Con leche, por favor.', en: 'With milk, please.' },
      },
    },
    {
      es: 'Sin ___',
      en: 'Without …',
      uso: { es: 'Para alergias, gustos o dietas. Muy útil en el restaurante.', en: 'For allergies, tastes or diets. Very useful in a restaurant.' },
      ejemplos: [
        { es: 'Una hamburguesa sin cebolla.', en: 'A burger without onion.' },
        { es: 'Sin azúcar, por favor.', en: 'Without sugar, please.' },
      ],
      huecos: [
        { es: 'azúcar', en: 'Without sugar.' },
        { es: 'gluten', en: 'Without gluten.' },
        { es: 'picante', en: 'Not spicy.' },
      ],
      practica: [
        {
          emoji: '🍬',
          pista: { es: 'No quieres azúcar en el té.', en: 'You don’t want sugar in your tea.' },
          di: { es: 'Un té sin azúcar.', en: 'A tea without sugar.' },
        },
        {
          emoji: '🌾',
          pista: { es: 'No puedes comer gluten.', en: 'You can’t eat gluten.' },
          di: { es: 'Una pizza sin gluten.', en: 'A gluten-free pizza.' },
        },
        {
          emoji: '🌶️',
          pista: { es: 'No te gusta el picante.', en: 'You don’t like spicy food.' },
          di: { es: 'Tacos sin picante, por favor.', en: 'Tacos, not spicy, please.' },
        },
        {
          emoji: '🧅',
          pista: { es: 'No te gusta la cebolla.', en: 'You don’t like onion.' },
          di: { es: 'Una ensalada sin cebolla.', en: 'A salad without onion.' },
        },
      ],
      pregunta: { es: '¿Con azúcar?', en: 'With sugar?', modelo: { es: 'No, sin azúcar, gracias.', en: 'No, without sugar, thanks.' } },
    },
    {
      es: '¿Algo más?',
      en: 'Anything else?',
      uso: {
        es: 'Te lo preguntan siempre al final. Tienes que reconocerlo al oír.',
        en: 'They always ask it at the end. You have to recognise it when you hear it.',
      },
      ejemplos: [
        { es: '—¿Algo más? —Sí, un agua.', en: '—Anything else? —Yes, a water.' },
        { es: '¿Algo más para usted?', en: 'Anything else for you?' },
      ],
      practica: [
        {
          emoji: '🧑‍🍳',
          pista: { es: 'Eres camarero. El cliente pide un café.', en: 'You are a waiter. The customer orders a coffee.' },
          di: { es: '¿Algo más?', en: 'Anything else?' },
        },
        {
          emoji: '🛒',
          pista: { es: 'Eres vendedora. La clienta compra pan.', en: 'You are a shop assistant. The customer buys bread.' },
          di: { es: 'Muy bien. ¿Algo más?', en: 'Very good. Anything else?' },
        },
        {
          emoji: '🍰',
          pista: { es: 'Eres camarera. Ofreces algo dulce.', en: 'You are a waitress. You offer something sweet.' },
          di: { es: '¿Algo más? ¿Un postre?', en: 'Anything else? A dessert?' },
        },
        {
          emoji: '🧾',
          pista: { es: 'Antes de cobrar al señor.', en: 'Before you charge the gentleman.' },
          di: { es: '¿Algo más, señor?', en: 'Anything else, sir?' },
        },
      ],
      pregunta: { es: 'Un café, por favor.', en: 'A coffee, please.', modelo: { es: 'Muy bien. ¿Algo más?', en: 'Very good. Anything else?' } },
    },
    {
      es: 'Nada más, gracias.',
      en: 'Nothing else, thanks.',
      uso: { es: 'La respuesta para terminar el pedido.', en: 'The answer to finish your order.' },
      ejemplos: [
        { es: 'No, nada más, gracias.', en: 'No, nothing else, thanks.' },
        { es: 'Nada más. ¿Cuánto es?', en: 'Nothing else. How much is it?' },
      ],
      practica: [
        {
          emoji: '🙅',
          pista: { es: 'El camarero pregunta «¿Algo más?». No quieres nada.', en: 'The waiter asks «Anything else?». You don’t want anything.' },
          di: { es: 'Nada más, gracias.', en: 'Nothing else, thanks.' },
        },
        {
          emoji: '🛒',
          pista: { es: 'En la tienda, ya tienes todo.', en: 'In the shop, you have everything.' },
          di: { es: 'Nada más, gracias. ¿Cuánto es?', en: 'Nothing else, thanks. How much is it?' },
        },
        {
          emoji: '🧾',
          pista: { es: 'Quieres pagar.', en: 'You want to pay.' },
          di: { es: 'Nada más, gracias. La cuenta, por favor.', en: 'Nothing else, thanks. The bill, please.' },
        },
        {
          emoji: '😊',
          pista: { es: 'La comida fue muy buena.', en: 'The food was very good.' },
          di: { es: 'Nada más, gracias. Todo muy rico.', en: 'Nothing else, thanks. Everything was delicious.' },
        },
      ],
      pregunta: { es: '¿Algo más?', en: 'Anything else?', modelo: { es: 'No, nada más, gracias.', en: 'No, nothing else, thanks.' } },
    },
    {
      es: 'Para llevar.',
      en: 'To take away. / To go.',
      uso: {
        es: 'Cuando no comes en el lugar. Para comer allí: «para tomar aquí».',
        en: 'When you do not eat there. To eat there: «para tomar aquí».',
      },
      ejemplos: [
        { es: 'Un café para llevar, por favor.', en: 'A coffee to go, please.' },
        { es: '¿Es para llevar? —Sí, para llevar.', en: 'Is it to go? —Yes, to go.' },
      ],
      practica: [
        {
          emoji: '🥡',
          pista: { es: 'Quieres comer en casa.', en: 'You want to eat at home.' },
          di: { es: 'Para llevar, por favor.', en: 'To go, please.' },
        },
        {
          emoji: '☕',
          pista: { es: 'Pides un café y te vas.', en: 'You order a coffee and leave.' },
          di: { es: 'Un café para llevar.', en: 'A coffee to go.' },
        },
        {
          emoji: '🍕',
          pista: { es: 'Quieres la pizza en casa.', en: 'You want the pizza at home.' },
          di: { es: 'Una pizza para llevar.', en: 'A pizza to take away.' },
        },
        { emoji: '🏃', pista: { es: 'Tienes prisa.', en: 'You are in a hurry.' }, di: { es: 'Para llevar, gracias.', en: 'To go, thanks.' } },
      ],
      pregunta: { es: '¿Para tomar aquí o para llevar?', en: 'For here or to go?', modelo: { es: 'Para llevar.', en: 'To go.' } },
    },
    {
      es: '¿Puedo pagar con tarjeta?',
      en: 'Can I pay by card?',
      uso: { es: 'Antes de pagar, sobre todo en lugares pequeños.', en: 'Before you pay, especially in small places.' },
      ejemplos: [
        { es: 'Perdón, ¿puedo pagar con tarjeta?', en: 'Excuse me, can I pay by card?' },
        { es: '¿Puedo pagar en efectivo?', en: 'Can I pay in cash?' },
      ],
      ojo: {
        mal: '¿Puedo pagar por tarjeta?',
        por: {
          es: 'En inglés es «by card»; en español la palabra es «con»: «con tarjeta».',
          en: 'In English it is «by card»; in Spanish the word is «con»: «con tarjeta».',
        },
      },
      practica: [
        {
          emoji: '💳',
          pista: { es: 'No tienes efectivo.', en: 'You have no cash.' },
          di: { es: '¿Puedo pagar con tarjeta?', en: 'Can I pay by card?' },
        },
        {
          emoji: '📱',
          pista: { es: 'Quieres pagar con el móvil.', en: 'You want to pay with your phone.' },
          di: { es: '¿Puedo pagar con el móvil?', en: 'Can I pay with my phone?' },
        },
        {
          emoji: '💵',
          pista: { es: 'Solo tienes dólares.', en: 'You only have dollars.' },
          di: { es: '¿Puedo pagar en dólares?', en: 'Can I pay in dollars?' },
        },
        {
          emoji: '🧾',
          pista: { es: 'Pides la cuenta.', en: 'You ask for the bill.' },
          di: { es: 'La cuenta, por favor. ¿Puedo pagar con tarjeta?', en: 'The bill, please. Can I pay by card?' },
        },
      ],
      pregunta: { es: 'Son quince euros.', en: 'That is fifteen euros.', modelo: { es: 'Vale. ¿Puedo pagar con tarjeta?', en: 'OK. Can I pay by card?' } },
    },
    {
      es: 'La cuenta, por favor.',
      en: 'The bill, please.',
      uso: {
        es: 'En el restaurante, para pagar. Puedes decirlo o hacer el gesto de escribir.',
        en: 'In a restaurant, to pay. You can say it or mime writing.',
      },
      ejemplos: [
        { es: 'Perdón, la cuenta, por favor.', en: 'Excuse me, the bill, please.' },
        { es: '¿Nos trae la cuenta, por favor?', en: 'Could you bring us the bill, please?' },
      ],
      practica: [
        {
          emoji: '🧾',
          pista: { es: 'Terminas de comer.', en: 'You finish eating.' },
          di: { es: 'La cuenta, por favor.', en: 'The bill, please.' },
        },
        {
          emoji: '🙋',
          pista: { es: 'Llamas al camarero.', en: 'You call the waiter.' },
          di: { es: 'Perdón, la cuenta, por favor.', en: 'Excuse me, the bill, please.' },
        },
        {
          emoji: '😋',
          pista: { es: 'Todo muy rico. Quieres pagar.', en: 'Everything was delicious. You want to pay.' },
          di: { es: 'Todo muy rico. La cuenta, por favor.', en: 'Everything was delicious. The bill, please.' },
        },
        {
          emoji: '⏰',
          pista: { es: 'Tienes prisa.', en: 'You are in a hurry.' },
          di: { es: 'La cuenta, por favor. Tengo prisa.', en: 'The bill, please. I’m in a hurry.' },
        },
      ],
      pregunta: {
        es: '¿Desea algo más?',
        en: 'Would you like anything else?',
        modelo: { es: 'No, gracias. La cuenta, por favor.', en: 'No, thanks. The bill, please.' },
      },
    },
  ],
  arma: [
    { es: '¿Me da | un café, | por favor?', en: 'Can I have a coffee, please?' },
    { es: 'Para mí, | una ensalada | sin cebolla.', en: 'For me, a salad without onion.' },
    { es: '¿Tiene | agua sin gas?', en: 'Do you have still water?' },
    { es: 'Nada más, gracias.', en: 'Nothing else, thanks.' },
    { es: 'Un té | con limón | para llevar.', en: 'A tea with lemon to go.' },
    { es: '¿Puedo pagar con tarjeta?', en: 'Can I pay by card?' },
  ],
  completa: [
    {
      situacion: { es: 'Terminaste de comer y quieres pagar.', en: 'You finished eating and want to pay.' },
      opciones: ['La cuenta, por favor.', 'Para llevar.', '¿Algo más?'],
      ok: 0,
    },
    {
      situacion: { es: 'El camarero dice: «¿Algo más?». Ya no quieres nada.', en: 'The waiter says: «¿Algo más?». You do not want anything else.' },
      opciones: ['Con leche.', 'Nada más, gracias.', '¿Tiene?'],
      ok: 1,
    },
    {
      situacion: { es: 'Quieres saber el precio de una camiseta.', en: 'You want to know the price of a T-shirt.' },
      opciones: ['¿Tiene camiseta?', '¿Cuánto cuesta?', 'Quiero camiseta.'],
      ok: 1,
    },
    {
      situacion: { es: 'Quieres un café y comerlo en la calle.', en: 'You want a coffee and drink it in the street.' },
      opciones: ['Un café para llevar.', 'Un café sin llevar.', 'La cuenta, por favor.'],
      ok: 0,
    },
    {
      situacion: { es: 'Solo tienes tarjeta, no efectivo.', en: 'You only have a card, no cash.' },
      opciones: ['¿Puedo pagar por tarjeta?', '¿Puedo pagar con tarjeta?', '¿Tiene tarjeta?'],
      ok: 1,
    },
    {
      situacion: { es: 'Tienes alergia a la cebolla.', en: 'You are allergic to onion.' },
      opciones: ['Con cebolla, por favor.', 'Sin cebolla, por favor.', 'Para mí, cebolla.'],
      ok: 1,
    },
  ],
  tareas: [
    {
      icon: '☕',
      titulo: { es: 'El café', en: 'The café' },
      escena: {
        es: 'El profe es camarero. Pide un desayuno completo para ti, con tus gustos de verdad.',
        en: 'The teacher is the waiter. Order a full breakfast for yourself, with your real tastes.',
      },
      usa: ['¿Me da ___?', 'Con ___', 'Sin ___', 'Para llevar.'],
    },
    {
      icon: '🛍️',
      titulo: { es: 'La tienda de ropa', en: 'The clothes shop' },
      escena: {
        es: 'Quieres comprar algo para un regalo. Pregunta si tienen otra talla o color y el precio.',
        en: 'You want to buy a present. Ask if they have another size or colour, and the price.',
      },
      usa: ['¿Tiene ___?', '¿Cuánto cuesta?', 'Quiero ___.', '¿Puedo pagar con tarjeta?'],
    },
    {
      icon: '🍽️',
      titulo: { es: 'La cena con amigos', en: 'Dinner with friends' },
      escena: {
        es: 'Cenas en un restaurante. Pides para ti, el camarero pregunta y al final pagas.',
        en: 'You have dinner in a restaurant. You order for yourself, the waiter asks and at the end you pay.',
      },
      usa: ['Para mí, ___.', 'Nada más, gracias.', 'La cuenta, por favor.', '¿Algo más?'],
    },
  ],
  preguntas: [
    {
      es: '¿Qué pides en una cafetería?',
      en: 'What do you order in a café?',
      chunk: '¿Me da ___?',
      modelo: { es: '¿Me da un café con leche, por favor?', en: 'Can I have a coffee with milk, please?' },
    },
    {
      es: '¿Qué quieres comer hoy?',
      en: 'What do you want to eat today?',
      chunk: 'Quiero ___.',
      modelo: { es: 'Quiero una pizza.', en: 'I want a pizza.' },
    },
    {
      es: '¿Qué pides en tu restaurante favorito?',
      en: 'What do you order at your favourite restaurant?',
      chunk: 'Para mí, ___.',
      modelo: { es: 'Para mí, los tacos.', en: 'For me, the tacos.' },
    },
    {
      es: '¿Tomas el café con leche o sin leche?',
      en: 'Do you have your coffee with or without milk?',
      chunk: 'Con ___',
      modelo: { es: 'Con leche y sin azúcar.', en: 'With milk and without sugar.' },
    },
    {
      es: '¿Qué ingrediente no te gusta en la comida?',
      en: 'Which ingredient don’t you like in food?',
      chunk: 'Sin ___',
      modelo: { es: 'La cebolla. Una hamburguesa sin cebolla, por favor.', en: 'Onion. A burger without onion, please.' },
    },
    {
      es: '¿Qué preguntas en una tienda de ropa?',
      en: 'What do you ask in a clothes shop?',
      chunk: '¿Tiene ___?',
      modelo: { es: '¿Tiene otra talla?', en: 'Do you have another size?' },
    },
    {
      es: '¿Qué preguntas antes de comprar algo?',
      en: 'What do you ask before you buy something?',
      chunk: '¿Cuánto cuesta?',
      modelo: { es: '¿Cuánto cuesta esta camiseta?', en: 'How much is this T-shirt?' },
    },
    {
      es: '¿Qué comida pides para llevar?',
      en: 'What food do you order to take away?',
      chunk: 'Para llevar.',
      modelo: { es: 'Una pizza para llevar.', en: 'A pizza to take away.' },
    },
    {
      es: '¿Pagas con tarjeta o en efectivo?',
      en: 'Do you pay by card or in cash?',
      chunk: '¿Puedo pagar con tarjeta?',
      modelo: { es: 'Con tarjeta. ¿Puedo pagar con tarjeta?', en: 'By card. Can I pay by card?' },
    },
    {
      es: '¿Qué dices al final de la cena?',
      en: 'What do you say at the end of dinner?',
      chunk: 'La cuenta, por favor.',
      modelo: { es: 'Nada más, gracias. La cuenta, por favor.', en: 'Nothing else, thanks. The bill, please.' },
    },
  ],
  bloques: [
    {
      despues: 3,
      titulo: { es: 'En la cafetería', en: 'At the café' },
      escena: {
        es: 'Lee en parejas: una persona es el camarero. Toca cada frase para ver el chunk.',
        en: 'Read in pairs: one person is the waiter. Tap each line to see the chunk.',
      },
      voces: { Camarero: 'm', Clienta: 'f' },
      lineas: [
        { quien: 'Camarero', es: 'Hola, buenos días. ¿Qué le pongo?', en: 'Hi, good morning. What can I get you?' },
        { quien: 'Clienta', es: '[[¿Me da]] un café, por favor?', en: 'Can I have a coffee, please?' },
        { quien: 'Camarero', es: 'Claro. ¿Y para comer?', en: 'Sure. And to eat?' },
        { quien: 'Clienta', es: '[[Quiero]] un cruasán.', en: 'I’d like a croissant.' },
        { quien: 'Camarero', es: 'Lo siento, no hay cruasanes.', en: 'Sorry, there are no croissants.' },
        { quien: 'Clienta', es: '[[¿Tiene]] pan con tomate?', en: 'Do you have bread with tomato?' },
        { quien: 'Camarero', es: 'Sí, claro.', en: 'Yes, of course.' },
        { quien: 'Clienta', es: 'Perfecto. [[Para mí,]] pan con tomate.', en: 'Perfect. For me, bread with tomato.' },
      ],
    },
    {
      despues: 7,
      titulo: { es: 'En el mercado', en: 'At the market' },
      escena: {
        es: 'Compras fruta y algo para tomar. Lee en parejas y toca cada frase.',
        en: 'You buy fruit and something to drink. Read in pairs and tap each line.',
      },
      voces: { Vendedor: 'm', Clienta: 'f' },
      lineas: [
        { quien: 'Vendedor', es: 'Buenas. ¿Qué busca?', en: 'Hello. What are you looking for?' },
        { quien: 'Clienta', es: 'Mangos. [[¿Cuánto cuesta]] el kilo?', en: 'Mangoes. How much is a kilo?' },
        { quien: 'Vendedor', es: 'Tres euros el kilo.', en: 'Three euros a kilo.' },
        { quien: 'Clienta', es: 'Un kilo, por favor. Y un zumo [[sin]] azúcar.', en: 'A kilo, please. And a juice without sugar.' },
        { quien: 'Vendedor', es: 'Aquí tiene. [[¿Algo más?]]', en: 'Here you are. Anything else?' },
        { quien: 'Clienta', es: 'Sí, un café [[con]] leche.', en: 'Yes, a coffee with milk.' },
      ],
    },
    {
      despues: 11,
      titulo: { es: 'Al final de la cena', en: 'At the end of dinner' },
      escena: {
        es: 'Terminas de cenar y quieres pagar. Lee en parejas y toca cada frase.',
        en: 'You finish dinner and want to pay. Read in pairs and tap each line.',
      },
      voces: { Camarero: 'm', Clienta: 'f' },
      lineas: [
        { quien: 'Camarero', es: '¿Algo más? ¿Un postre?', en: 'Anything else? A dessert?' },
        { quien: 'Clienta', es: '[[Nada más, gracias.]] [[La cuenta, por favor.]]', en: 'Nothing else, thanks. The bill, please.' },
        { quien: 'Camarero', es: 'Claro. Son treinta euros.', en: 'Sure. That is thirty euros.' },
        { quien: 'Clienta', es: '[[¿Puedo pagar con tarjeta?]]', en: 'Can I pay by card?' },
        { quien: 'Camarero', es: 'Sí, claro. ¿Y el pastel? ¿Para comer aquí?', en: 'Yes, of course. And the cake? To eat here?' },
        { quien: 'Clienta', es: 'No, [[para llevar]], por favor.', en: 'No, to go, please.' },
        { quien: 'Camarero', es: 'Perfecto. ¡Buenas noches!', en: 'Perfect. Good night!' },
      ],
    },
  ],
  siguiente: {
    es: 'Próxima clase: «Chunks A0 · Para hablar de mí», los bloques para contar quién eres.',
    en: 'Next class: «Chunks A0 · Para hablar de mí», the blocks to say who you are.',
  },
};
