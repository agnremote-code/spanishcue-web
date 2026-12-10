// «Learn with Chunks» A0 · Para pedir (ID 601, A0): the blocks to order and buy in a café,
// a shop or a restaurant, with the price slider Ale loves.
export const CONTENT = {
  serie: { es: 'Learn with Chunks', en: 'Learn with Chunks' },
  numero: 2,
  titulo: { es: 'Para pedir', en: 'Ordering' },
  lema: { es: '12 bloques para pedir en un café, una tienda o un restaurante.', en: '12 blocks to order in a café, a shop or a restaurant.' },
  nivel: 'A0',
  duracion: '45–60 min',
  idea: { es: 'Con «¿Me da ___?» y «¿Cuánto cuesta?» ya compras en cualquier país. Cambias el final y sirve para todo.', en: 'With «¿Me da ___?» and «¿Cuánto cuesta?» you can already buy things in any country. You change the ending and it works for everything.' },
  dialogo: {
    titulo: { es: 'En un café de Bogotá', en: 'In a café in Bogotá' },
    escena: { es: 'Daniel pide el desayuno. Escucha primero sin leer. Después, otra vez, con los chunks marcados.', en: 'Daniel orders breakfast. Listen first without reading. Then again, with the chunks marked.' },
    voces: { Camarera: 'f', Daniel: 'm' },
    lineas: [
      { quien: 'Camarera', es: 'Buenos días. ¿Qué le pongo?', en: 'Good morning. What can I get you?' },
      { quien: 'Daniel', es: 'Buenos días. [[¿Me da]] un café con leche, [[por favor?]]', en: 'Good morning. Can I have a coffee with milk, please?' },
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
      es: '¿Me da ___?', en: 'Can I have …?',
      uso: { es: 'El bloque para pedir en todas partes: café, tienda, mercado. Pon lo que quieres en el medio.', en: 'The block to ask for things everywhere: café, shop, market. Put what you want in the middle.' },
      ejemplos: [
        { es: '¿Me da un agua, por favor?', en: 'Can I have a water, please?' },
        { es: '¿Me da dos, por favor?', en: 'Can I have two, please?' },
      ],
      huecos: [
        { es: 'un café', en: 'Can I have a coffee?' },
        { es: 'la carta', en: 'Can I have the menu?' },
        { es: 'una bolsa', en: 'Can I have a bag?' },
      ],
      ojo: { mal: '¿Puedo tener un café?', por: { es: 'Es una traducción de «Can I have…?». En español se dice «¿Me da…?» o «¿Me pone…?».', en: 'It is a translation of «Can I have…?». In Spanish you say «¿Me da…?» or «¿Me pone…?».' } },
    },
    {
      es: 'Quiero ___.', en: 'I want … / I’d like …',
      uso: { es: 'Directo y normal en América Latina. Con «por favor» suena amable.', en: 'Direct and normal in Latin America. With «por favor» it sounds kind.' },
      ejemplos: [
        { es: 'Quiero un jugo de naranja, por favor.', en: 'I would like an orange juice, please.' },
        { es: 'Quiero este.', en: 'I want this one.' },
      ],
      huecos: [
        { es: 'un té', en: 'I would like a tea.' },
        { es: 'esta camiseta', en: 'I want this T-shirt.' },
        { es: 'una mesa para dos', en: 'I would like a table for two.' },
      ],
    },
    {
      es: 'Para mí, ___.', en: 'For me, …',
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
    },
    {
      es: '¿Tiene ___?', en: 'Do you have …?',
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
    },
    {
      es: '¿Cuánto cuesta?', en: 'How much is it?',
      uso: { es: 'Para preguntar el precio de una cosa. Para varias: «¿Cuánto cuestan?».', en: 'To ask the price of one thing. For several: «¿Cuánto cuestan?».' },
      ejemplos: [
        { es: 'Perdón, ¿cuánto cuesta?', en: 'Excuse me, how much is it?' },
        { es: '¿Cuánto cuesta este?', en: 'How much is this one?' },
      ],
    },
    {
      es: 'Con ___', en: 'With …',
      uso: { es: 'Para decir qué quieres en tu comida o bebida. Lo contrario es «sin».', en: 'To say what you want in your food or drink. The opposite is «sin».' },
      ejemplos: [
        { es: 'Un té con limón.', en: 'A tea with lemon.' },
        { es: 'Con hielo, por favor.', en: 'With ice, please.' },
      ],
      huecos: [
        { es: 'leche', en: 'With milk.' },
        { es: 'hielo', en: 'With ice.' },
        { es: 'queso', en: 'With cheese.' },
      ],
    },
    {
      es: 'Sin ___', en: 'Without …',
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
    },
    {
      es: '¿Algo más?', en: 'Anything else?',
      uso: { es: 'Te lo preguntan siempre al final. Tienes que reconocerlo al oír.', en: 'They always ask it at the end. You have to recognise it when you hear it.' },
      ejemplos: [
        { es: '—¿Algo más? —Sí, un agua.', en: '—Anything else? —Yes, a water.' },
        { es: '¿Algo más para usted?', en: 'Anything else for you?' },
      ],
    },
    {
      es: 'Nada más, gracias.', en: 'Nothing else, thanks.',
      uso: { es: 'La respuesta para terminar el pedido.', en: 'The answer to finish your order.' },
      ejemplos: [
        { es: 'No, nada más, gracias.', en: 'No, nothing else, thanks.' },
        { es: 'Nada más. ¿Cuánto es?', en: 'Nothing else. How much is it?' },
      ],
    },
    {
      es: 'Para llevar.', en: 'To take away. / To go.',
      uso: { es: 'Cuando no comes en el lugar. Para comer allí: «para tomar aquí».', en: 'When you do not eat there. To eat there: «para tomar aquí».' },
      ejemplos: [
        { es: 'Un café para llevar, por favor.', en: 'A coffee to go, please.' },
        { es: '¿Es para llevar? —Sí, para llevar.', en: 'Is it to go? —Yes, to go.' },
      ],
    },
    {
      es: '¿Puedo pagar con tarjeta?', en: 'Can I pay by card?',
      uso: { es: 'Antes de pagar, sobre todo en lugares pequeños.', en: 'Before you pay, especially in small places.' },
      ejemplos: [
        { es: 'Perdón, ¿puedo pagar con tarjeta?', en: 'Excuse me, can I pay by card?' },
        { es: '¿Puedo pagar en efectivo?', en: 'Can I pay in cash?' },
      ],
      ojo: { mal: '¿Puedo pagar por tarjeta?', por: { es: 'En inglés es «by card»; en español la palabra es «con»: «con tarjeta».', en: 'In English it is «by card»; in Spanish the word is «con»: «con tarjeta».' } },
    },
    {
      es: 'La cuenta, por favor.', en: 'The bill, please.',
      uso: { es: 'En el restaurante, para pagar. Puedes decirlo o hacer el gesto de escribir.', en: 'In a restaurant, to pay. You can say it or mime writing.' },
      ejemplos: [
        { es: 'Perdón, la cuenta, por favor.', en: 'Excuse me, the bill, please.' },
        { es: '¿Nos trae la cuenta, por favor?', en: 'Could you bring us the bill, please?' },
      ],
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
    { situacion: { es: 'Terminaste de comer y quieres pagar.', en: 'You finished eating and want to pay.' }, opciones: ['La cuenta, por favor.', 'Para llevar.', '¿Algo más?'], ok: 0 },
    { situacion: { es: 'El camarero dice: «¿Algo más?». Ya no quieres nada.', en: 'The waiter says: «¿Algo más?». You do not want anything else.' }, opciones: ['Con leche.', 'Nada más, gracias.', '¿Tiene?'], ok: 1 },
    { situacion: { es: 'Quieres saber el precio de una camiseta.', en: 'You want to know the price of a T-shirt.' }, opciones: ['¿Tiene camiseta?', '¿Cuánto cuesta?', 'Quiero camiseta.'], ok: 1 },
    { situacion: { es: 'Quieres un café y comerlo en la calle.', en: 'You want a coffee and drink it in the street.' }, opciones: ['Un café para llevar.', 'Un café sin llevar.', 'La cuenta, por favor.'], ok: 0 },
    { situacion: { es: 'Solo tienes tarjeta, no efectivo.', en: 'You only have a card, no cash.' }, opciones: ['¿Puedo pagar por tarjeta?', '¿Puedo pagar con tarjeta?', '¿Tiene tarjeta?'], ok: 1 },
    { situacion: { es: 'Tienes alergia a la cebolla.', en: 'You are allergic to onion.' }, opciones: ['Con cebolla, por favor.', 'Sin cebolla, por favor.', 'Para mí, cebolla.'], ok: 1 },
  ],
  tareas: [
    { icon: '☕', titulo: { es: 'El café', en: 'The café' }, escena: { es: 'El profe es camarero. Pide un desayuno completo para ti, con tus gustos de verdad.', en: 'The teacher is the waiter. Order a full breakfast for yourself, with your real tastes.' }, usa: ['¿Me da ___?', 'Con ___', 'Sin ___', 'Para llevar.'] },
    { icon: '🛍️', titulo: { es: 'La tienda de ropa', en: 'The clothes shop' }, escena: { es: 'Quieres comprar algo para un regalo. Pregunta si tienen otra talla o color y el precio.', en: 'You want to buy a present. Ask if they have another size or colour, and the price.' }, usa: ['¿Tiene ___?', '¿Cuánto cuesta?', 'Quiero ___.', '¿Puedo pagar con tarjeta?'] },
    { icon: '🍽️', titulo: { es: 'La cena con amigos', en: 'Dinner with friends' }, escena: { es: 'Cenas en un restaurante. Pides para ti, el camarero pregunta y al final pagas.', en: 'You have dinner in a restaurant. You order for yourself, the waiter asks and at the end you pay.' }, usa: ['Para mí, ___.', 'Nada más, gracias.', 'La cuenta, por favor.', '¿Algo más?'] },
  ],
  preguntas: [
    { es: '¿Cuál es tu desayuno perfecto?', en: 'What is your perfect breakfast?', chunk: 'Con ___' },
    { es: '¿Qué comida no te gusta nada?', en: 'What food do you not like at all?', chunk: 'Sin ___' },
    { es: '¿Prefieres cocinar o comer fuera? ¿Por qué?', en: 'Do you prefer to cook or eat out? Why?' },
    { es: '¿Qué compraste esta semana que te hizo feliz?', en: 'What did you buy this week that made you happy?' },
    { es: '¿Qué es caro en tu país y barato en otro?', en: 'What is expensive in your country and cheap in another?', chunk: '¿Cuánto cuesta?' },
    { es: '¿Cuál es tu restaurante favorito? ¿Qué pides siempre?', en: 'What is your favourite restaurant? What do you always order?', chunk: 'Para mí, ___.' },
    { es: '¿Pagas con tarjeta, con el teléfono o en efectivo?', en: 'Do you pay by card, with your phone or in cash?', chunk: '¿Puedo pagar con tarjeta?' },
    { es: '¿Qué plato de tu infancia quieres comer hoy?', en: 'Which dish from your childhood do you want to eat today?', chunk: 'Quiero ___.' },
    { es: '¿Qué regalo te gustaría recibir?', en: 'What present would you like to get?' },
    { es: '¿Tomas café, té o nada por la mañana?', en: 'Do you drink coffee, tea or nothing in the morning?' },
    { es: '¿Con quién te gusta comer los domingos?', en: 'Who do you like to eat with on Sundays?' },
    { es: '¿Qué cosa nunca compras, aunque esté barata?', en: 'What do you never buy, even when it is cheap?', chunk: 'Nada más, gracias.' },
  ],
  siguiente: { es: 'Próxima clase: «Chunks A0 · Para hablar de mí», los bloques para contar quién eres.', en: 'Next class: «Chunks A0 · Para hablar de mí», the blocks to say who you are.' },
};
