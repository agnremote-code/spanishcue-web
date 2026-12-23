import type { LiveLesson } from '../types';

/**
 * Lesson 549 · A2 · Las monedas del mundo hispano (course unit G249, renamed 2026-12-02: numbers
 * now have their own class, so this one is only about currencies; extension requested by the owner
 * on 2026-11-16; studied after G070).
 * One scene: Lucía, a Mexican traveller, crosses the Spanish-speaking world (Madrid,
 * Ciudad de México, Lima, Santiago, Buenos Aires) and has to count, pay and bargain in
 * a different currency at every stop. In the voice message Lucía (Mexican voice) tells
 * her friend Marta about her first day with Argentine pesos.
 * Content: currency words (la moneda, billetes y monedas, céntimos / centavos, plurals such as
 * soles / colones), exchanging money (cambiar a / por, ¿a cuánto está el dólar?, el tipo de cambio,
 * el cajero, la comisión), currency symbols, asking prices, paying (cash, card, phone, QR, transfer)
 * and currencies country by country, with a full step on Argentina. Number building lives in its
 * own class. Mistakes: *sols, *el Euro, *cambiar dólares en pesos, *¿cuánto está el dólar?,
 * *billetas, *¿cuánto cuesta los zapatos? Instructions use tú; the Argentine
 * lines keep vos on purpose (regional pedagogy). Prices are examples, not real quotes.
 * 2026-12-02 (owner): added a step on modern payments (Apple Pay / Google Pay, contactless
 * NFC, QR, digital wallets, transfers, cuotas) with each country's app (Bizum, CoDi/SPEI, Nequi,
 * Yape, Mercado Pago) and a vos dialogue in a Buenos Aires café; the voice message mentions QR.
 */
export const lesson: LiveLesson = {
  id: 549,
  level: 'A2',
  title: 'Las monedas del mundo hispano',
  subtitle: 'La moneda de cada país, cambiar dinero, preguntar precios y pagar en efectivo, con tarjeta, con QR o por transferencia, con una parada especial en Argentina.',
  legend: [
    { tone: 'teal', label: 'CANTIDADES · cuánto en cada moneda (amounts)' },
    { tone: 'orange', label: 'PRECIOS · ¿cuánto cuesta?, cuesta, son… (prices)' },
    { tone: 'violet', label: 'PAGAR · en efectivo, con tarjeta, el vuelto (paying)' },
    { tone: 'blue', label: 'MONEDAS · peso, euro, sol, dólar (currencies)' },
  ],
  stages: [
    {
      id: 'entender', label: 'Entender', icon: '✎', mascot: '/brand/mascot/pointing.webp',
      title: '¿Cuánto cuesta?', coach: 'Cada país, su moneda. Each country, its currency.',
      steps: [
        { title: 'El viaje de Lucía · Lucía’s trip', blocks: [
          { kind: 'lead', text: 'Lucía es mexicana y este año viaja por cinco ciudades: Madrid, Ciudad de México, Lima, Santiago y Buenos Aires. En cada lugar cambia la moneda: paga un café con **euros** en Madrid, con **pesos mexicanos** en México, con **soles** en Lima, con **pesos chilenos** en Santiago y con **pesos argentinos** en Buenos Aires. Hoy aprendes cómo se llama la moneda de cada país, cómo cambiar dinero, cómo preguntar precios y cómo pagar en cualquier país hispano.', en: 'Lucía is Mexican and this year she travels through five cities: Madrid, Mexico City, Lima, Santiago and Buenos Aires. The currency changes in each place: she pays for a coffee with euros in Madrid, Mexican pesos in Mexico, soles in Lima, Chilean pesos in Santiago and Argentine pesos in Buenos Aires. Today you learn the name of each country’s currency, how to exchange money, how to ask prices and how to pay in any Spanish-speaking country.' },
          { kind: 'tip', icon: '🧾', title: 'Precios de ejemplo · Example prices', text: 'Los precios de esta clase son **ejemplos para practicar**. Los precios reales cambian con el tiempo, sobre todo en países con inflación alta.', en: 'The prices in this class are examples for practice. Real prices change over time, especially in countries with high inflation.' },
          { kind: 'guide', text: { teacher: 'Tú lees las tres frases y tu alumno repite. Después tu alumno dice qué parte de cada frase es la moneda, cuál es el precio y cuál es la forma de pagar.', self: 'Lee las tres frases en voz alta. ¿Dónde está la moneda, dónde el precio y dónde la forma de pagar? (Find the currency, the price and the way of paying.)' } },
          { kind: 'compare', title: 'Tres cosas que necesitas · Three things you need', columns: [
            { tone: 'blue', label: 'LA MONEDA', sentence: 'En Lima pago con [[soles|blue]].', idea: 'Cada país tiene su moneda.', en: 'In Lima I pay with soles.' },
            { tone: 'orange', label: 'EL PRECIO', sentence: '¿[[Cuánto cuesta|orange]] el café?', idea: 'Preguntar y decir cuánto cuesta algo.', en: 'How much is the coffee?' },
            { tone: 'violet', label: 'EL PAGO', sentence: 'Pago [[en efectivo|violet]].', idea: 'Decir cómo pagas: en efectivo, con tarjeta.', en: 'I’m paying in cash.' },
          ] },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: '¿Con qué moneda paga Lucía en Lima?', options: ['Con soles.', 'Con euros.', 'Con pesos.'], answer: 0, why: 'En Perú la moneda es el sol: ocho soles.', en: 'Which currency does Lucía pay with in Lima?' },
            { prompt: '«Pago en efectivo» quiere decir que pago…', options: ['con billetes y monedas.', 'con la tarjeta del banco.', 'mañana.'], answer: 0, why: 'En efectivo = con billetes y monedas (cash).', en: '“Pago en efectivo” means that I pay…' },
          ] },
        ] },
        { title: 'Monedas, billetes y cambio · Currency, notes and exchange', mascot: '/brand/mascot/studying.webp', coach: '¿A cuánto está el dólar?', blocks: [
          { kind: 'link', title: 'Antes: Clase 251 · Los números cardinales: del 0 a los millones', text: 'Esta clase usa precios con números grandes. Si tu alumno todavía duda con cien, ciento, mil o un millón de, repasa antes la clase de los números cardinales.', href: '/gramatica/numeros-cardinales-del-cero-a-los-millones', label: 'Ir a la clase 251' },
          { kind: 'concept', tone: 'blue', label: 'LA MONEDA', question: '¿Qué palabras necesito para hablar de la moneda?', en: 'Which words do I need to talk about currency?', formula: ['la moneda = el dinero oficial de un país (el euro, el sol)', 'los billetes (de papel) · las monedas (de metal)', 'el euro tiene céntimos · el peso tiene centavos'],
            meaning: '**Moneda** tiene dos sentidos: el dinero oficial de un país («La moneda de Perú es **el sol**») y las piezas de metal («No tengo monedas, solo billetes»). Las monedas de otros países son **divisas** o **moneda extranjera**. Cada moneda se divide en partes pequeñas: **céntimos** en España, **centavos** en América.',
            examples: [
              { es: 'La [[moneda|blue]] de Perú es el sol.', en: 'The currency of Peru is the sol.' },
              { es: 'Solo tengo [[billetes|blue]] grandes; no tengo [[monedas|blue]].', en: 'I only have big notes; I have no coins.' },
              { es: 'El chicle cuesta cincuenta [[centavos|blue]].', en: 'The chewing gum costs fifty cents.' },
            ],
            note: 'El nombre de la moneda va con **minúscula** y hace el plural como cualquier nombre: un sol → dos **soles**, un colón → dos **colones**, un dólar → dos **dólares**, un bolívar → dos **bolívares**, un quetzal → dos **quetzales**.' },
          { kind: 'concept', tone: 'blue', label: 'CAMBIAR DINERO', question: '¿Cómo cambio dinero en otro país?', en: 'How do I exchange money in another country?', formula: ['cambiar dólares a (o por) pesos', '¿A cuánto está el dólar? → el tipo de cambio', 'la casa de cambio · el banco · el cajero automático'],
            meaning: 'Para cambiar una moneda por otra vas a una **casa de cambio** o a un banco: «Quiero **cambiar** cien dólares **a** pesos». El valor de una moneda en otra es **el tipo de cambio** (en Argentina también **la cotización**), y por eso se pregunta **¿A cuánto está el dólar?** También puedes **sacar dinero** del **cajero automático** con tu tarjeta. Lo que te cobran por el servicio es **la comisión**.',
            examples: [
              { es: 'Quiero [[cambiar|blue]] doscientos dólares [[a|blue]] soles.', en: 'I want to change two hundred dollars into soles.' },
              { es: '—¿[[A cuánto está|blue]] el euro? —Está a veinte pesos mexicanos.', en: '“What is the euro at?” “It’s at twenty Mexican pesos.”' },
              { es: 'Voy a [[sacar dinero|blue]] del [[cajero|blue]]. ¿Cobra [[comisión|blue]]?', en: 'I’m going to take money out of the cashpoint. Does it charge a fee?' },
            ],
            note: 'En México, Colombia y otros países también se dice **retirar dinero**. Atención: **el cambio** también es el dinero que te devuelven cuando pagas (en América, **el vuelto**).' },
          { kind: 'table', title: 'Símbolos de las monedas · Currency symbols', head: ['Moneda', 'Símbolo', 'Se lee…'], rows: [
            ['[[el euro|blue]]', '€', '2 € → dos euros'],
            ['[[el dólar estadounidense|blue]]', 'US$ · USD', 'US$ 50 → cincuenta dólares'],
            ['[[el peso|blue]] (México, Argentina, Chile, Colombia…)', '$', '$ 200 → doscientos pesos'],
            ['[[el sol|blue]] (Perú)', 'S/', 'S/ 8 → ocho soles'],
            ['[[el boliviano|blue]] (Bolivia)', 'Bs', 'Bs 30 → treinta bolivianos'],
            ['[[el colón|blue]] (Costa Rica)', '₡', '₡ 1.000 → mil colones'],
            ['[[el quetzal|blue]] (Guatemala)', 'Q', 'Q 25 → veinticinco quetzales'],
          ], note: 'En España el símbolo del euro va **detrás**: 2 €. En América el símbolo va **delante**: $ 200, S/ 8. Y en América **$** casi siempre quiere decir pesos, no dólares.' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: '«No tengo monedas» quiere decir…', options: ['No tengo piezas de metal.', 'No tengo cuenta en el banco.', 'No tengo pasaporte.'], answer: 0, why: 'Las monedas son las piezas de metal; los billetes son de papel.', en: '“No tengo monedas” means…' },
            { prompt: 'En la casa de cambio quieres saber el valor del dólar: «¿___ el dólar?»', options: ['A cuánto está', 'Cuánto cuesta de', 'Qué moneda es'], answer: 0, why: 'El tipo de cambio: ¿A cuánto está el dólar?', en: 'At the exchange office you want to know the value of the dollar.' },
            { prompt: 'El plural de «sol» es…', options: ['sols', 'soles', 'solos'], answer: 1, why: 'Sol → soles, como colón → colones.', en: 'The plural of “sol” is…' },
            { prompt: '«S/ 8» se lee…', options: ['ocho soles', 'ocho dólares', 'ocho pesos'], answer: 0, why: 'S/ es el símbolo del sol peruano.', en: '“S/ 8” is read…' },
          ] },
        ] },
        { title: 'Preguntar y decir precios · Asking and saying prices', mascot: '/brand/mascot/speaking.webp', coach: '¿Cuánto cuesta? ¿Cuánto cuestan?', blocks: [
          { kind: 'concept', tone: 'orange', label: 'PRECIOS', question: '¿Cómo pregunto y digo un precio?', en: 'How do I ask and say a price?', formula: ['¿Cuánto cuesta + cosa singular?', '¿Cuánto cuestan + cosas en plural?', '¿Cuánto es? → total · Son + precio'],
            meaning: 'El verbo **costar** concuerda con la cosa: «¿Cuánto **cuesta** la mochila?», «¿Cuánto **cuestan** los zapatos?». Para el total de toda la compra preguntas **¿Cuánto es?** y te responden **Son…** También oyes **¿Cuánto vale?** y **¿Qué precio tiene?**',
            examples: [
              { es: '—¿[[Cuánto cuesta|orange]] esta camiseta? —[[Cuesta|orange]] quince euros.', en: '“How much is this T-shirt?” “It’s fifteen euros.”' },
              { es: '—¿[[Cuánto cuestan|orange]] las entradas? —[[Cuestan|orange]] doscientos pesos cada una.', en: '“How much are the tickets?” “They’re two hundred pesos each.”' },
              { es: '—¿[[Cuánto es|orange]] todo? —[[Son|orange]] cuarenta soles.', en: '“How much is everything?” “It’s forty soles.”' },
            ],
            note: 'Los decimales se dicen con **con**: 2,50 € = dos euros **con** cincuenta. En la calle también oyes la forma corta: «dos cincuenta».' },
          { kind: 'table', title: 'Caro y barato · Expensive and cheap', head: ['Quieres decir…', 'Dices…'], rows: [
            ['El precio es alto.', 'Es [[caro|orange]] · Es [[cara|orange]] · Está muy caro.'],
            ['El precio es bajo.', 'Es [[barato|orange]] · Es [[barata|orange]] · Está barato.'],
            ['El precio está bien.', 'Está bien de precio · Es un buen precio.'],
            ['Tiene un precio más bajo hoy.', 'Está [[de oferta|orange]] · Tiene [[descuento|orange]].'],
          ], note: 'Caro y barato concuerdan con la cosa: la mochila es cara, los zapatos son baratos.' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: '¿Cuánto ___ estos zapatos?', options: ['cuesta', 'cuestan', 'cuestas'], answer: 1, why: 'Los zapatos: plural → cuestan.', en: 'How much are these shoes?' },
            { prompt: 'En la caja, con toda tu compra: «¿___?».', options: ['Cuánto es', 'Cuántos son', 'Cuánto está'], answer: 0, why: 'Para el total: ¿Cuánto es?', en: 'At the till, with all your shopping: “How much is it?”' },
            { prompt: '3,50 € se dice…', options: ['tres euros y cincuenta', 'tres euros con cincuenta', 'tres coma cincuenta euro'], answer: 1, why: 'Los decimales del precio van con «con»: tres euros con cincuenta.', en: '€3.50 is said…' },
          ] },
        ] },
        { title: 'Pagar y pedir descuento · Paying and asking for a discount', mascot: '/brand/mascot/standing.webp', coach: 'En efectivo, con tarjeta. Cash or card.', blocks: [
          { kind: 'concept', tone: 'violet', label: 'PAGAR', question: '¿Cómo digo cómo pago?', en: 'How do I say how I pay?', formula: ['pagar en efectivo', 'pagar con tarjeta · con el teléfono', 'pagar por transferencia'],
            meaning: 'Cada forma de pago tiene su preposición: **en** efectivo, **con** tarjeta, **por** transferencia. Para saber si puedes, preguntas **¿Aceptan tarjeta?** o **¿Se puede pagar con tarjeta?** El dinero que te devuelven es **el cambio**; en casi toda América se dice **el vuelto** y en España también **la vuelta**.',
            examples: [
              { es: '¿Puedo pagar [[con tarjeta|violet]]?', en: 'Can I pay by card?' },
              { es: 'Solo aceptamos pagos [[en efectivo|violet]].', en: 'We only take cash.' },
              { es: 'Aquí tiene [[el vuelto|violet]]: doscientos pesos.', en: 'Here is your change: two hundred pesos.' },
            ],
            note: '**Cambio** también es el dinero en billetes pequeños y monedas: «¿Tiene cambio de mil pesos?» = ¿puede darme billetes más pequeños?' },
          { kind: 'table', title: 'En la tienda y en el mercado · At the shop and the market', head: ['Situación', 'Frase útil'], rows: [
            ['Quieres pagar en un restaurante.', '[[La cuenta|violet]], por favor. · ¿Me cobra, por favor?'],
            ['Quieres un precio mejor.', '¿[[Me hace un descuento|violet]]? · ¿Es el último precio?'],
            ['Compras varias cosas.', 'Si llevo dos, ¿[[me hace precio|violet]]?'],
            ['Quieres dejar dinero extra al camarero.', 'Dejar [[propina|violet]]: «Quédese con el vuelto».'],
            ['Necesitas otra moneda.', 'Quiero [[cambiar|violet]] dólares. · ¿A cuánto está el dólar?'],
          ], note: 'Con vendedores y camareros que no conoces, **usted** es la forma más segura: ¿Me hace…?, ¿Me cobra…?, ¿Tiene…?' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'No tengo billetes. ¿Puedo pagar ___ tarjeta?', options: ['en', 'con', 'por'], answer: 1, why: 'Con tarjeta. En efectivo. Por transferencia.', en: 'I have no notes. Can I pay by card?' },
            { prompt: 'Pagas 800 pesos con un billete de mil. Te devuelven 200 pesos: es…', options: ['la propina.', 'el vuelto.', 'el descuento.'], answer: 1, why: 'El vuelto (o el cambio) es el dinero que te devuelven.', en: 'You pay 800 pesos with a 1,000 note. You get 200 pesos back: it is…' },
            { prompt: 'En un mercado quieres pagar menos. Preguntas:', options: ['¿Me hace un descuento?', '¿Me hace una cuenta?', '¿Me cambia la propina?'], answer: 0, why: 'Para pedir un precio más bajo: ¿Me hace un descuento?', en: 'At a market you want to pay less. You ask:' },
          ] },
        ] },
        { title: 'Pagos modernos: celular, QR y transferencias · Modern payments', mascot: '/brand/mascot/speaking.webp', coach: '¿Puedo pagar con QR? Can I pay by QR?', blocks: [
          { kind: 'lead', text: 'Hoy en muchos países casi nadie saca la billetera. La gente paga **con el celular** (Apple Pay, Google Pay), **acerca la tarjeta** al lector sin meterla, **escanea un código QR** o manda el dinero **por transferencia** desde la app del banco. Cada país tiene además su app favorita: Bizum en España, Yape en Perú, Nequi en Colombia, Mercado Pago en Argentina.', en: 'Today, in many countries, hardly anyone takes out their wallet. People pay with their phone (Apple Pay, Google Pay), hold their card to the reader without inserting it, scan a QR code or send the money by bank transfer from their banking app. Each country also has its favourite app: Bizum in Spain, Yape in Peru, Nequi in Colombia, Mercado Pago in Argentina.' },
          { kind: 'concept', tone: 'violet', label: 'PAGOS MODERNOS', question: '¿Cómo digo que pago con el celular, con QR o por transferencia?', en: 'How do I say I pay by phone, by QR or by bank transfer?', formula: ['pagar con el celular (América) · con el móvil (España)', 'pagar con QR → escanear el código', 'pagar sin contacto → acercar la tarjeta o el teléfono', 'hacer una transferencia · transferir el dinero'],
            meaning: 'Las preposiciones son las mismas de siempre: **con** el celular, **con** Apple Pay, **con** QR, **por** transferencia. El pago **sin contacto** (con tecnología NFC) es el que haces cuando **acercas** la tarjeta, el teléfono o el reloj al lector. Para saber si puedes, preguntas: **¿Puedo pagar con QR?**, **¿Aceptan Apple Pay?**, **¿Te hago una transferencia?**',
            examples: [
              { es: '¿Puedo pagar [[con el celular|violet]]? Tengo [[Apple Pay|violet]].', en: 'Can I pay with my phone? I have Apple Pay.' },
              { es: '[[Acerque la tarjeta|violet]] al lector, por favor.', en: 'Hold your card to the reader, please.' },
              { es: 'No tengo efectivo. ¿Te hago [[una transferencia|violet]]?', en: 'I have no cash. Shall I send you a bank transfer?' },
            ],
            note: 'Si pagas una compra grande en partes, pagas **en cuotas**. En México se dice **a meses sin intereses** y en España, **a plazos**.' },
          { kind: 'table', title: 'Palabras del pago digital · Digital payment words', head: ['Se dice…', 'Quiere decir…', 'Ejemplo'], rows: [
            ['[[Apple Pay|violet]] · [[Google Pay|violet]]', 'la tarjeta guardada en el teléfono', '¿Aceptan Apple Pay?'],
            ['[[el pago sin contacto|violet]] (NFC)', 'acercar la tarjeta o el teléfono, sin meterla', 'Acerque el teléfono, por favor.'],
            ['[[el código QR|violet]]', 'un cuadrado que escaneas con la app para pagar', 'Escanee el QR y listo.'],
            ['[[la billetera virtual|violet]]', 'una app donde tienes tu dinero', 'Pago con la billetera virtual.'],
            ['[[la transferencia|violet]]', 'enviar dinero de una cuenta a otra', 'Te hago una transferencia ahora.'],
            ['[[en cuotas|violet]] · a meses sin intereses · a plazos', 'pagar en varias partes', 'Lo pago en seis cuotas.'],
            ['[[el datáfono|violet]] · la terminal · el posnet · el POS', 'la máquina para pagar con tarjeta', 'Le traigo el datáfono.'],
          ], note: 'La máquina de la tarjeta cambia de nombre: **datáfono** en España y Colombia, **terminal** en México, **posnet** en Argentina, **POS** en Perú. Con un QR o una transferencia, al final dices: «Ya está, **ya te llegó el pago**».' },
          { kind: 'table', title: 'La app de pago de cada país · Each country’s payment app', head: ['País', 'App o sistema', 'En la calle se oye…'], rows: [
            ['España', '[[Bizum|blue]]', '«Te hago un Bizum.» · «Te lo paso por Bizum.»'],
            ['México', '[[CoDi|blue]] · transferencias SPEI', '«Te transfiero.» · «¿Me pasas tu CLABE?»'],
            ['Colombia', '[[Nequi|blue]] · Daviplata · Bre-B', '«¿Le paso por Nequi?» · «Le transfiero por Bre-B.»'],
            ['Perú', '[[Yape|blue]] · Plin', '«¿Te yapeo?» · «Yapéame.»'],
            ['Argentina', '[[Mercado Pago|blue]] · transferencia con alias', '«¿Me pasás el alias?» · «¿Puedo pagar con QR?»'],
            ['Chile', 'transferencia bancaria · Mach', '«Te transfiero altiro.» · «Pásame tus datos.»'],
          ], note: 'Algunas apps ya son verbos: en Perú **yapear** (pagar con Yape), en España **hacer un Bizum**. En Argentina el **alias** es un nombre fácil para tu cuenta: con el alias, cualquiera te transfiere.' },
          { kind: 'explore', title: 'En una cafetería de Buenos Aires', setting: 'Una cafetería en Palermo, Buenos Aires. Lucía pide un café con leche y quiere pagar sin efectivo. El mozo habla de vos. (A café in Palermo, Buenos Aires. Lucía orders a white coffee and wants to pay without cash. The waiter uses vos.)', lines: [
            { who: 'Lucía', text: 'Un café con leche y una medialuna, por favor. ¿[[Cuánto es|orange]]?', en: 'A white coffee and a croissant, please. How much is it?' },
            { who: 'Mozo', text: 'Son [[seis mil quinientos|teal]]. ¿Cómo pagás?', en: 'It’s six thousand five hundred. How are you paying?' },
            { who: 'Lucía', text: '¿[[Aceptan Apple Pay|violet]]? Tengo la tarjeta en el celular.', en: 'Do you take Apple Pay? I have my card on my phone.' },
            { who: 'Mozo', text: 'Sí, claro. [[Acercá el celular|violet]] al posnet.', en: 'Sure. Hold your phone to the card machine.' },
            { who: 'Lucía', text: 'Uy, dice «rechazada». ¿Puedo [[pagar con QR|violet]]?', en: 'Oops, it says “declined”. Can I pay by QR?' },
            { who: 'Mozo', text: 'Sí. [[Escaneá este QR|violet]] con [[Mercado Pago|blue]]. O te paso el [[alias|blue]] y me hacés una [[transferencia|violet]].', en: 'Yes. Scan this QR with Mercado Pago. Or I give you the alias and you send me a transfer.' },
            { who: 'Lucía', text: 'Con el QR es más rápido. Listo, ya está.', en: 'The QR is quicker. Done, that’s it.' },
            { who: 'Mozo', text: 'Perfecto, [[ya me llegó el pago|violet]]. ¡Gracias!', en: 'Perfect, the payment has come through. Thanks!' },
          ], notes: {
            'Cuánto es': 'Para el total de la compra: **¿Cuánto es?**',
            'seis mil quinientos': '6.500: **seis mil quinientos**.',
            'Aceptan Apple Pay': 'Lucía pregunta con **¿Aceptan…?**: sirve para tarjeta, dólares, Apple Pay o QR.',
            'Acercá el celular': 'Pago **sin contacto** (NFC): el teléfono se acerca al lector. «Acercá» es la forma de vos de «acerca».',
            'pagar con QR': 'Pagar **con** QR: escaneas el código con la app y confirmas.',
            'Escaneá este QR': '«Escaneá» es la forma de vos de «escanea». En España o México: «Escanea este QR».',
            'Mercado Pago': 'La billetera virtual más usada en Argentina. También existe en México, Chile, Colombia, Perú y Uruguay.',
            'alias': 'En Argentina, un nombre fácil para tu cuenta bancaria o virtual, por ejemplo «sol.casa.verde».',
            'transferencia': 'Enviar dinero de una cuenta a otra: hacer **una transferencia**, pagar **por** transferencia.',
            'ya me llegó el pago': 'Con QR o transferencia, el vendedor confirma: **ya me llegó** = ya tengo el dinero.',
          } },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'Acercas el teléfono al lector y pagas sin meter la tarjeta. Es un pago…', options: ['sin contacto.', 'en efectivo.', 'en cuotas.'], answer: 0, why: 'Acercar la tarjeta o el teléfono (NFC) = pago sin contacto.', en: 'You hold your phone to the reader and pay without inserting the card. It is a… payment.' },
            { prompt: 'En Lima tu amigo dice: «Te yapeo». Quiere decir…', options: ['Te pago con Yape.', 'Te pago en efectivo.', 'Te invito un café.'], answer: 0, why: 'Yapear = pagar con la app Yape.', en: 'In Lima your friend says: “Te yapeo”. It means…' },
            { prompt: 'En Madrid quieres pagarle a un amigo con el móvil: «Te hago ___».', options: ['un Bizum', 'una cuota', 'un vuelto'], answer: 0, why: 'En España: hacer un Bizum.', en: 'In Madrid you want to pay a friend by phone.' },
            { prompt: 'No tienes efectivo, pero el vendedor tiene un código. Preguntas:', options: ['¿Puedo pagar con QR?', '¿Puedo pagar en QR?', '¿Puedo pagar de QR?'], answer: 0, why: 'Pagar con QR, con tarjeta, con el celular.', en: 'You have no cash, but the seller has a code. You ask:' },
            { prompt: '«Lo pago en seis cuotas» quiere decir…', options: ['Lo pago en seis partes.', 'Lo pago seis veces más caro.', 'Lo pago con seis tarjetas.'], answer: 0, why: 'En cuotas = en varias partes (en México, a meses; en España, a plazos).', en: '“Lo pago en seis cuotas” means…' },
          ] },
          { kind: 'teacher', text: 'Pregunta extra: «¿Cómo pagas en tu país: efectivo, tarjeta, celular, QR o transferencia? ¿Qué app usas?». Tu alumno responde con dos formas de pago y una situación para cada una.' },
        ] },
        { title: 'Monedas por país · Currencies by country', mascot: '/brand/mascot/walking.webp', coach: 'Peso, euro, sol, dólar…', blocks: [
          { kind: 'guide', text: { teacher: 'Tu alumno elige tres países de la tabla y dice una frase con cada moneda: «En Perú pago con soles». Tú preguntas por el país de tu alumno y su moneda.', self: 'Elige tres países de la tabla y di una frase con cada moneda: «En Perú pago con soles». (Choose three countries and say a sentence with each currency.)' } },
          { kind: 'table', title: 'España y México · Spain and Mexico', head: ['País', 'Moneda', 'En la calle se oye…'], rows: [
            ['España', '[[el euro|blue]] (€) · 1 euro = 100 céntimos', '«¿Cuánto es?» · «¿Me cobras?» · la vuelta · «pasta» = dinero'],
            ['México', '[[el peso mexicano|blue]] ($) · 1 peso = 100 centavos', '«¿Cuánto cuesta?» · «¿A cómo está?» · el cambio · «lana» = dinero'],
          ], note: 'En México y en otros países el símbolo **$** quiere decir pesos, no dólares. Para los dólares se escribe US$ o «dólares».' },
          { kind: 'table', title: 'Sudamérica · South America', head: ['País', 'Moneda', 'En la calle se oye…'], rows: [
            ['Colombia', '[[el peso colombiano|blue]]', '«¿Cuánto vale?» · precios en miles · «plata» = dinero'],
            ['Perú', '[[el sol|blue]] · plural: soles', '«¿Cuánto está?» · el vuelto · «plata» = dinero'],
            ['Chile', '[[el peso chileno|blue]]', 'precios en miles · «una luca» = mil pesos'],
            ['Argentina', '[[el peso argentino|blue]]', '«¿Cuánto sale?» · «una luca» = mil pesos · «plata» = dinero'],
            ['Uruguay', '[[el peso uruguayo|blue]]', '«¿Cuánto sale?» · el vuelto'],
            ['Bolivia · Paraguay · Venezuela', '[[el boliviano|blue]] · [[el guaraní|blue]] · [[el bolívar|blue]]', '«plata» = dinero'],
          ] },
          { kind: 'table', title: 'Centroamérica y el Caribe · Central America and the Caribbean', head: ['País', 'Moneda'], rows: [
            ['Guatemala · Honduras · Nicaragua', '[[el quetzal|blue]] · [[el lempira|blue]] · [[el córdoba|blue]]'],
            ['Costa Rica', '[[el colón|blue]] · plural: colones'],
            ['Cuba · República Dominicana', '[[el peso cubano|blue]] · [[el peso dominicano|blue]]'],
            ['Ecuador · El Salvador · Panamá · Puerto Rico', '[[el dólar|blue]] estadounidense (en Panamá, también el balboa)'],
          ], note: '**Peso** es el nombre de la moneda en siete países hispanos, pero cada peso tiene un valor distinto: por eso se dice «pesos mexicanos», «pesos chilenos», «pesos argentinos».' },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'En Perú pagas con…', options: ['pesos.', 'soles.', 'bolívares.'], answer: 1, why: 'La moneda de Perú es el sol.', en: 'In Peru you pay with…' },
            { prompt: 'En Chile, «diez lucas» son…', options: ['diez pesos.', 'diez mil pesos.', 'diez dólares.'], answer: 1, why: 'Una luca = mil pesos: diez lucas = diez mil pesos.', en: 'In Chile, “diez lucas” is…' },
            { prompt: '¿En qué país se paga con dólares estadounidenses?', options: ['En Ecuador.', 'En Colombia.', 'En Bolivia.'], answer: 0, why: 'Ecuador usa el dólar como moneda oficial.', en: 'In which country do you pay with US dollars?' },
          ] },
        ] },
        { title: 'Argentina: pesos, billetes y lucas · Argentina', mascot: '/brand/mascot/pointing.webp', coach: '¿Cuánto sale? Son diez lucas.', blocks: [
          { kind: 'lead', text: 'En Argentina la moneda es **el peso argentino**. Los precios son números grandes: un café cuesta miles de pesos, así que casi todo se paga con **billetes** y casi no se usan monedas. Los billetes más comunes son los de **mil, dos mil, diez mil y veinte mil pesos**. Mucha gente también ahorra en **dólares** y pregunta todos los días: «¿A cuánto está el dólar?».', en: 'In Argentina the currency is the Argentine peso. Prices are big numbers: a coffee costs thousands of pesos, so almost everything is paid with notes and coins are hardly used. The most common notes are the one thousand, two thousand, ten thousand and twenty thousand peso notes. Many people also save in dollars and ask every day: “What is the dollar at?”.' },
          { kind: 'guide', text: { teacher: 'Tú lees cada palabra de la tabla y tu alumno la repite y dice el número completo: «cinco lucas» → «cinco mil pesos». Después leen juntos el diálogo del quiosco.', self: 'Lee cada palabra de la tabla en voz alta y di el número completo: «cinco lucas» → «cinco mil pesos». (Read each word aloud and say the full number.)' } },
          { kind: 'table', title: 'El dinero en la calle · Money in the street', head: ['En Argentina se dice…', 'Quiere decir…', 'Ejemplo'], rows: [
            ['[[la plata|blue]] · la guita', 'el dinero', 'No tengo plata. (I have no money.)'],
            ['[[una luca|blue]]', 'mil pesos', 'Son veinte lucas. = Son veinte mil pesos.'],
            ['[[un mango|blue]]', 'un peso', 'No tengo un mango. = No tengo nada de dinero.'],
            ['[[un palo|blue]]', 'un millón de pesos', 'El auto cuesta treinta palos.'],
            ['¿[[Cuánto sale|orange]]?', '¿Cuánto cuesta?', '¿Cuánto sale el alfajor?'],
            ['[[el vuelto|violet]]', 'el cambio que te devuelven', 'Acá tenés el vuelto.'],
          ], note: 'Estas palabras son coloquiales: se usan con amigos y en la calle. En un banco o en un texto formal se dice «dinero», «mil pesos», «un millón de pesos».' },
          { kind: 'tip', icon: '🧉', title: 'Vos en Argentina · “Vos” in Argentina', text: 'En Argentina se usa **vos** en lugar de «tú», con formas propias: **tenés** (tienes), **querés** (quieres), **pagás** (pagas). Tú puedes hablar con «tú» o «usted» y todos te entienden; lo importante es **reconocer** estas formas cuando las oyes.', en: 'In Argentina people use vos instead of tú, with its own forms: tenés (tienes), querés (quieres), pagás (pagas). You can speak with tú or usted and everyone understands you; what matters is recognising these forms when you hear them.' },
          { kind: 'explore', title: 'En el quiosco · At the kiosk', setting: 'Un quiosco en Buenos Aires. Lucía compra agua y un alfajor. (A kiosk in Buenos Aires. Lucía buys water and an alfajor.)', lines: [
            { who: 'Lucía', text: 'Hola. ¿[[Cuánto cuesta|orange]] el agua?', en: 'Hi. How much is the water?' },
            { who: 'Quiosquero', text: 'El agua [[sale|orange]] [[dos mil|teal]] y el alfajor, [[mil quinientos|teal]].', en: 'The water is two thousand and the alfajor, one thousand five hundred.' },
            { who: 'Lucía', text: 'Las dos cosas, por favor. ¿[[Cuánto es|orange]]?', en: 'Both things, please. How much is it?' },
            { who: 'Quiosquero', text: 'Son [[tres lucas y media|blue]]. ¿Pagás [[en efectivo|violet]]?', en: 'It’s three and a half “lucas”. Are you paying cash?' },
            { who: 'Lucía', text: 'Sí. Solo tengo un billete de [[diez mil|teal]].', en: 'Yes. I only have a ten thousand note.' },
            { who: 'Quiosquero', text: 'No hay problema. Acá tenés [[el vuelto|violet]]: [[seis mil quinientos|teal]].', en: 'No problem. Here is your change: six thousand five hundred.' },
          ], notes: {
            'Cuánto cuesta': 'Lucía pregunta con **¿Cuánto cuesta?**: se entiende en todos los países.',
            'sale': 'En Argentina y Uruguay **salir** se usa como «costar»: sale dos mil = cuesta dos mil.',
            'dos mil': '2.000: **dos mil**, sin plural en «mil».',
            'mil quinientos': '1.500: **mil quinientos**, sin «un» delante de mil.',
            'Cuánto es': 'El total de toda la compra: **¿Cuánto es?**',
            'tres lucas y media': 'Una luca = mil pesos. Tres lucas y media = **tres mil quinientos pesos**.',
            'en efectivo': 'Con billetes: **en** efectivo. «Pagás» es la forma de vos de «pagas».',
            'diez mil': '10.000: **diez mil**.',
            'el vuelto': 'El dinero que te devuelven. «Tenés» es la forma de vos de «tienes».',
            'seis mil quinientos': '10.000 − 3.500 = 6.500: **seis mil quinientos**.',
          } },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: '«Son quince lucas» quiere decir…', options: ['Son quince pesos.', 'Son quince mil pesos.', 'Son quince millones de pesos.'], answer: 1, why: 'Una luca = mil pesos.', en: '“Son quince lucas” means…' },
            { prompt: 'En Buenos Aires oyes: «¿Cuánto sale?». Es lo mismo que…', options: ['¿Cuánto cuesta?', '¿Cuándo sales?', '¿Cuánto tienes?'], answer: 0, why: 'En Argentina, salir = costar.', en: 'In Buenos Aires you hear: “¿Cuánto sale?”. It is the same as…' },
            { prompt: '«No tengo un mango» quiere decir…', options: ['No tengo fruta.', 'No tengo dinero.', 'No tengo cambio de mil.'], answer: 1, why: 'Un mango = un peso. No tengo un mango = no tengo nada de dinero.', en: '“No tengo un mango” means…' },
          ] },
        ] },
        { title: 'Errores frecuentes · Common mistakes', mascot: '/brand/mascot/standing-crossed.webp', coach: '¿Dónde está el error? Where is the mistake?', blocks: [
          { kind: 'guide', text: { teacher: 'Tú lees la frase con el error y tu alumno explica qué falla. Después aparece la corrección y tu alumno la lee en voz alta.', self: 'Lee cada frase y busca el error. Toca para ver la corrección y léela en voz alta. (Find the mistake, then read the correction aloud.)' } },
          { kind: 'mistakes', title: '¿Dónde está el error? · Where is the mistake?', items: [
            { wrong: 'En Perú pago con sols.', right: 'En Perú pago con soles.', why: 'El plural de sol es soles. (Plural: soles.)' },
            { wrong: 'La moneda de España es el Euro.', right: 'La moneda de España es el euro.', why: 'Las monedas van con minúscula. (Currency names are lowercase.)' },
            { wrong: 'Quiero cambiar dólares en pesos.', right: 'Quiero cambiar dólares a pesos.', why: 'Cambiar una moneda a (o por) otra. (Cambiar … a / por …)' },
            { wrong: '¿Cuánto está el dólar?', right: '¿A cuánto está el dólar?', why: 'Para el tipo de cambio: ¿A cuánto está…? (Use “a”.)' },
            { wrong: 'No tengo monedas, solo billetas.', right: 'No tengo monedas, solo billetes.', why: 'Es el billete, los billetes. (Billete, not “billeta”.)' },
            { wrong: '¿Cuánto cuesta los zapatos?', right: '¿Cuánto cuestan los zapatos?', why: 'Los zapatos → cuestan. (The verb agrees with the thing.)' },
          ] },
          { kind: 'choice', title: 'Comprueba · Check', items: [
            { prompt: 'En Costa Rica pagas con dos mil ___.', options: ['colóns', 'colones', 'colón'], answer: 1, why: 'Colón → colones, como sol → soles.', en: 'In Costa Rica you pay with two thousand colones.' },
            { prompt: 'En la casa de cambio: «Quiero cambiar cien dólares ___ euros».', options: ['a', 'en', 'de'], answer: 0, why: 'Cambiar una moneda a otra.', en: 'At the exchange office: “I want to change a hundred dollars into euros.”' },
          ] },
          { kind: 'teacher', text: 'Cierre de Entender: di tres países y tu alumno dice la moneda, su plural y su símbolo. Después tu alumno explica cómo cambiaría dinero en uno de esos países y cómo pagaría allí.' },
        ] },
      ],
    },
    {
      id: 'explorar', label: 'Explorar', icon: '🔎', mascot: '/brand/mascot/walking.webp',
      title: 'En el mercado de San Telmo', coach: 'Toca las palabras marcadas. Tap the marked words.',
      steps: [
        { title: 'Una mochila de cuero · A leather backpack', blocks: [
          { kind: 'guide', text: { teacher: 'Leen el diálogo con papeles: tú eres el vendedor y tu alumno es Lucía. Después tu alumno toca cada palabra marcada y explica el número o la frase.', self: 'Lee el diálogo en voz alta. Después toca cada palabra marcada: ¿qué número es?, ¿para qué sirve la frase? (What number is it? What is the phrase for?)' } },
          { kind: 'explore', title: 'Domingo en San Telmo', setting: 'El mercado de San Telmo, en Buenos Aires. Un puesto de mochilas y carteras de cuero. El vendedor habla de vos. (San Telmo market, Buenos Aires. A stall with leather backpacks and bags. The seller uses vos.)', lines: [
            { who: 'Lucía', text: 'Buenas tardes. ¿[[Cuánto cuesta|orange]] esta mochila?', en: 'Good afternoon. How much is this backpack?' },
            { who: 'Vendedor', text: 'Esa sale [[noventa mil|teal]] pesos. Es de cuero, hecha a mano.', en: 'That one is ninety thousand pesos. It’s leather, handmade.' },
            { who: 'Lucía', text: 'Es un poco [[cara|orange]]. ¿Y aquella pequeña?', en: 'It’s a bit expensive. And that small one?' },
            { who: 'Vendedor', text: 'La chica cuesta [[sesenta y cinco mil|teal]].', en: 'The small one costs sixty-five thousand.' },
            { who: 'Lucía', text: 'Prefiero la grande. ¿[[Me hace un descuento|violet]] si pago [[en efectivo|violet]]?', en: 'I prefer the big one. Will you give me a discount if I pay cash?' },
            { who: 'Vendedor', text: 'En efectivo te la dejo en [[ochenta lucas|blue]].', en: 'For cash you can have it for eighty “lucas”.' },
            { who: 'Lucía', text: '¿Ochenta lucas?', en: 'Eighty “lucas”?' },
            { who: 'Vendedor', text: 'Ochenta mil pesos. Una luca son mil pesos.', en: 'Eighty thousand pesos. One “luca” is a thousand pesos.' },
            { who: 'Lucía', text: 'Ah, perfecto. Aquí tiene: cuatro billetes de [[veinte mil|teal]].', en: 'Oh, perfect. Here you are: four twenty-thousand notes.' },
            { who: 'Vendedor', text: 'Justo. ¿Querés bolsa?', en: 'Exact amount. Do you want a bag?' },
            { who: 'Lucía', text: 'No, gracias. ¿[[Aceptan dólares|violet]] también?', en: 'No, thanks. Do you take dollars too?' },
            { who: 'Vendedor', text: 'Sí, pero [[el vuelto|violet]] te lo doy en pesos.', en: 'Yes, but I give you the change in pesos.' },
          ], notes: {
            'Cuánto cuesta': 'Una cosa en singular (la mochila) → **cuesta**.',
            'noventa mil': '90.000: **noventa mil**. «Mil» no cambia en plural.',
            'cara': 'La mochila → **cara** (femenino). Un poco cara = el precio es alto para mí.',
            'sesenta y cinco mil': '65.000: la **y** va entre decenas y unidades: sesenta **y** cinco mil.',
            'Me hace un descuento': 'Lucía habla de **usted** con el vendedor: ¿Me hace…? Así pide un precio más bajo.',
            'en efectivo': 'Con billetes: pagar **en** efectivo. Muchas tiendas hacen descuento en efectivo.',
            'ochenta lucas': 'Coloquial en Argentina: ochenta lucas = **ochenta mil pesos**.',
            'veinte mil': '20.000: **veinte mil**. Cuatro billetes de veinte mil = ochenta mil pesos.',
            'Aceptan dólares': 'Para saber si puedes pagar con otra moneda o con tarjeta: **¿Aceptan…?**',
            'el vuelto': 'El dinero que te devuelven. En España: el cambio o la vuelta.',
          } },
          { kind: 'choice', title: '¿Entendiste? · Did you understand?', items: [
            { prompt: '¿Cuánto cuesta la mochila grande al principio?', options: ['Sesenta y cinco mil pesos.', 'Ochenta mil pesos.', 'Noventa mil pesos.'], answer: 2, why: '«Esa sale noventa mil pesos».', en: 'How much is the big backpack at first?' },
            { prompt: '¿Cuánto paga Lucía al final?', options: ['Ochenta mil pesos.', 'Noventa mil pesos.', 'Ochenta pesos.'], answer: 0, why: '«Te la dejo en ochenta lucas» = ochenta mil pesos.', en: 'How much does Lucía pay in the end?' },
            { prompt: '¿Por qué baja el precio?', options: ['Porque Lucía compra dos mochilas.', 'Porque Lucía paga en efectivo.', 'Porque la mochila es pequeña.'], answer: 1, why: 'El vendedor hace descuento por pagar en efectivo.', en: 'Why does the price go down?' },
            { prompt: '¿Con qué billetes paga Lucía?', options: ['Con ocho billetes de mil.', 'Con cuatro billetes de veinte mil.', 'Con dos billetes de diez mil.'], answer: 1, why: '«Cuatro billetes de veinte mil».', en: 'Which notes does Lucía pay with?' },
          ] },
        ] },
        { title: '¿Para qué sirve? · What is it for?', mascot: '/brand/mascot/kneeling.webp', blocks: [
          { kind: 'classify', title: 'Precio, pago o moneda · Price, payment or currency', categories: [
            { id: 'precio', label: 'PREGUNTAR O DECIR EL PRECIO', tone: 'orange' },
            { id: 'pago', label: 'PAGAR', tone: 'violet' },
            { id: 'moneda', label: 'HABLAR DE LA MONEDA', tone: 'blue' },
          ], items: [
            { text: '¿Cuánto cuestan estas carteras?', answer: 'precio', why: 'Pregunta el precio de varias cosas.' },
            { text: '¿Aceptan tarjeta?', answer: 'pago', why: 'Pregunta por la forma de pago.' },
            { text: 'En Perú se usan soles.', answer: 'moneda', why: 'Dice cuál es la moneda del país.' },
            { text: 'Son cuarenta y cinco euros.', answer: 'precio', why: 'Dice el total.' },
            { text: 'Quédese con el vuelto.', answer: 'pago', why: 'Deja el cambio como propina.' },
            { text: 'Quiero cambiar dólares a pesos.', answer: 'moneda', why: 'Cambia una moneda por otra.' },
            { text: '¿Puedo pagar con QR?', answer: 'pago', why: 'Pregunta si puede pagar escaneando un código QR.' },
            { text: 'Te hago un Bizum.', answer: 'pago', why: 'Paga con el móvil, con la app Bizum (España).' },
          ] },
          { kind: 'teacher', text: 'Pregunta extra: «¿Qué compraste esta semana y cuánto costó?». Tu alumno dice dos compras con el precio completo en la moneda de su país.' },
        ] },
      ],
    },
    {
      id: 'practicar', label: 'Practicar', icon: '✦', mascot: '/brand/mascot/studying.webp',
      title: 'Practicar', coach: 'Números, precios y pagos.',
      steps: [
        { title: 'De ciudad en ciudad · From city to city', blocks: [
          { kind: 'choice', items: [
            { context: 'Madrid. Un bocadillo cuesta 4,50 €. (Madrid. A sandwich costs €4.50.)', prompt: '«Son cuatro euros ___ cincuenta».', options: ['y', 'con', 'de'], answer: 1, why: 'Los decimales del precio: con.', en: '“It’s four euros fifty.”' },
            { context: 'Ciudad de México. Lucía llega con dólares. (Mexico City. Lucía arrives with dollars.)', prompt: 'Quiero cambiar dólares ___ pesos mexicanos.', options: ['a', 'en', 'con'], answer: 0, why: 'Cambiar una moneda a otra.', en: 'I want to change dollars into Mexican pesos.' },
            { context: 'Lima. Lucía mira dos entradas para un museo. (Lima. Lucía looks at two museum tickets.)', prompt: '¿Cuánto ___ las entradas?', options: ['cuesta', 'cuestan', 'costar'], answer: 1, why: 'Las entradas: plural → cuestan.', en: 'How much are the tickets?' },
            { context: 'Santiago. Lucía ve un cartel: «$ 12.000». (Santiago. Lucía sees a sign.)', prompt: 'En Chile, «$ 12.000» son doce mil…', options: ['pesos chilenos', 'dólares', 'euros'], answer: 0, why: 'En Chile el símbolo $ es el peso chileno.', en: 'In Chile, “$ 12.000” is twelve thousand…' },
            { context: 'Buenos Aires. Lucía no tiene billetes. (Buenos Aires. Lucía has no notes.)', prompt: '¿Puedo pagar ___?', options: ['en tarjeta', 'con tarjeta', 'por tarjeta'], answer: 1, why: 'Con tarjeta.', en: 'Can I pay by card?' },
            { context: 'San José, Costa Rica. Lucía paga un taxi. (San José, Costa Rica. Lucía pays for a taxi.)', prompt: 'Pagó cinco mil ___.', options: ['colones', 'colóns', 'soles'], answer: 0, why: 'La moneda de Costa Rica es el colón; plural: colones.', en: 'She paid five thousand colones.' },
          ] },
        ] },
        { title: 'Encuentra el error · Find the mistake', blocks: [
          { kind: 'fix', items: [
            { sentence: 'En Perú se paga con sols.', ok: false, options: ['En Perú se paga con soles.', 'En Perú se paga con solos.', 'En Perú se paga con sol.'], answer: 0, why: 'El plural de sol es soles.' },
            { sentence: 'Las entradas cuestan doscientos pesos cada una.', ok: true, why: 'Correcta: las entradas → cuestan.' },
            { sentence: 'Quiero cambiar euros en dólares.', ok: false, options: ['Quiero cambiar euros a dólares.', 'Quiero cambiar euros de dólares.', 'Quiero cambiar euros con dólares.'], answer: 0, why: 'Cambiar una moneda a (o por) otra.' },
            { sentence: '¿Puedo pagar con tarjeta o solo en efectivo?', ok: true, why: 'Correcta: con tarjeta, en efectivo.' },
            { sentence: '¿Cuánto está el dólar hoy?', ok: false, options: ['¿A cuánto está el dólar hoy?', '¿En cuánto está el dólar hoy?', '¿Cuánto es el dólar hoy?'], answer: 0, why: 'Para el tipo de cambio: ¿A cuánto está…?' },
            { sentence: 'La moneda de Bolivia es el boliviano.', ok: true, why: 'Correcta: en Bolivia se paga con bolivianos.' },
          ] },
        ] },
        { title: 'En el restaurante · At the restaurant', blocks: [
          { kind: 'chat-fill', title: 'La cuenta, por favor · The bill, please', lines: [
            { who: 'Lucía', text: 'Perdone, ___, por favor.', options: ['la cuenta', 'el cuento', 'la cuesta'], answer: 0, why: 'Para pagar en un restaurante: la cuenta.' },
            { who: 'Camarero', text: 'Aquí tiene. ___ treinta y ocho euros.', options: ['Es', 'Son', 'Cuesta'], answer: 1, why: 'Para el total en plural: Son treinta y ocho euros.' },
            { who: 'Lucía', text: '¿Puedo pagar ___ tarjeta?', options: ['en', 'por', 'con'], answer: 2, why: 'Con tarjeta.' },
            { who: 'Camarero', text: 'Lo siento, hoy no funciona la máquina. Solo ___.', options: ['en efectivo', 'con efectivos', 'de efectivo'], answer: 0, why: 'En efectivo.' },
            { who: 'Lucía', text: 'Bueno. Tengo un billete de cincuenta. ¿Tiene ___?', options: ['cambio', 'propina', 'descuento'], answer: 0, why: 'Cambio: billetes pequeños y monedas para devolver.' },
            { who: 'Camarero', text: 'Sí, claro. Aquí tiene: ___ euros.', options: ['doce', 'veintidós', 'ocho'], answer: 0, why: '50 − 38 = 12: doce euros.' },
          ] },
        ] },
        { title: 'Construye frases · Build the sentences', mascot: '/brand/mascot/seated.webp', blocks: [
          { kind: 'build', title: 'Ordena las palabras · Put the words in order', items: [
            { tiles: ['cuestan', '¿Cuánto', 'zapatos?', 'estos'], accept: ['¿Cuánto cuestan estos zapatos?'], en: 'How much are these shoes?' },
            { tiles: ['está', '¿A', 'dólar?', 'el', 'cuánto'], accept: ['¿A cuánto está el dólar?'], en: 'What is the dollar at?' },
            { tiles: ['descuento?', '¿Me', 'un', 'hace'], accept: ['¿Me hace un descuento?'], en: 'Will you give me a discount?' },
            { tiles: ['efectivo', 'pagar', 'Prefiero', 'en'], accept: ['Prefiero pagar en efectivo'], en: 'I prefer to pay in cash.' },
            { tiles: ['a', 'dólares', 'Quiero', 'cambiar', 'soles'], accept: ['Quiero cambiar dólares a soles'], en: 'I want to change dollars into soles.' },
          ] },
        ] },
        { title: 'Del símbolo a la palabra · From symbols to words', blocks: [
          { kind: 'rewrite', title: 'Escribe la moneda con letras · Write the currency in words', items: [
            { prompt: 'Cuesta S/ 8.', instruction: 'Escribe la frase con el precio y la moneda en letras.', accept: ['Cuesta ocho soles'] },
            { prompt: 'Son 2 €.', instruction: 'Escribe la frase con el precio y la moneda en letras.', accept: ['Son dos euros'] },
            { prompt: 'Cuesta US$ 10.', instruction: 'Escribe la frase con el precio y la moneda en letras.', accept: ['Cuesta diez dólares'] },
            { prompt: 'Son Q 25.', instruction: 'Escribe la frase con el precio y la moneda en letras.', accept: ['Son veinticinco quetzales'] },
          ] },
          { kind: 'teacher', text: 'Al final de Practicar, tu alumno hace de vendedor: elige tres objetos de la mesa, les pone precio en una moneda hispana y tú preguntas, pides descuento y pagas.' },
        ] },
        { title: 'Práctica mixta', level: 'medium', coach: 'Moneda, precio y forma de pago.', blocks: [
          { kind: 'choice', title: 'Monedas y pagos', items: [
            { prompt: 'En Lima, un jugo cuesta ocho ___.', options: ['soles', 'sols', 'sol'], answer: 0, why: 'Es la moneda de Perú en plural.' },
            { prompt: '¿___ cuestan estas postales?', options: ['Cuánto', 'Cuántos', 'Cuál'], answer: 0, why: 'Preguntas por el precio total: la palabra no cambia.' },
            { prompt: 'Necesito sacar dinero. ¿Dónde hay un ___?', options: ['cambio', 'cajero', 'billete'], answer: 1, why: 'Buscas la máquina del banco.' },
            { prompt: 'El banco cobra una ___ de dos euros por cambiar.', options: ['propina', 'cuenta', 'comisión'], answer: 2, why: 'Es el dinero que pide el banco por el servicio.' },
            { prompt: 'En Argentina, Lucía paga en ___ para recibir descuento.', options: ['efectivo', 'tarjeta', 'transferencia'], answer: 0, why: 'Se refiere a billetes y monedas.' },
            { prompt: '¿A ___ está el euro hoy?', options: ['cuánta', 'cuánto', 'cuántos'], answer: 1, why: 'Pregunta por el tipo de cambio.' },
            { prompt: 'En Guatemala el dinero se llama ___.', options: ['colón', 'bolívar', 'quetzal'], answer: 2, why: 'Tiene el nombre de un ave nacional.' },
            { prompt: 'La mochila cuesta veinte euros ___ cincuenta céntimos.', options: ['con', 'por', 'de'], answer: 0, why: 'Así se unen la parte entera y la decimal del precio.' },
          ] },
        ] },
        { title: 'Completa las frases', level: 'hard', coach: 'Escribe la frase entera con las cifras en letras.', blocks: [
          { kind: 'rewrite', title: 'Escribe la frase completa', items: [
            { prompt: 'En la tienda de Santiago, el recuerdo cuesta ___ pesos. (5000, en letras)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['En la tienda de Santiago, el recuerdo cuesta cinco mil pesos.'] },
            { prompt: 'Las dos camisetas ___ treinta euros en total. (costar, presente)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['Las dos camisetas cuestan treinta euros en total.'] },
            { prompt: 'Antes de viajar a México, quiero cambiar ___ a pesos. (100 €, en letras)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['Antes de viajar a México, quiero cambiar cien euros a pesos.'] },
            { prompt: 'Si no tienes efectivo, ___ con el móvil en casi todas las tiendas. (pagar, tú, presente)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['Si no tienes efectivo, pagas con el móvil en casi todas las tiendas.', 'Si no tienes efectivo, puedes pagar con el móvil en casi todas las tiendas.'] },
            { prompt: 'En Caracas, Lucía pregunta cuántos ___ cuesta el taxi. (bolívar, plural)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['En Caracas, Lucía pregunta cuántos bolívares cuesta el taxi.'] },
            { prompt: 'La cena cuesta ___ soles y Lucía deja una propina. (45, en letras)', instruction: 'Escribe la frase completa con la forma correcta.', accept: ['La cena cuesta cuarenta y cinco soles y Lucía deja una propina.'] },
          ] },
        ] },
        { title: 'Desafío', level: 'hard', coach: 'Lee el precio y la preposición.', blocks: [
          { kind: 'fix', title: '¿Bien o mal? Corrige los errores', items: [
            { sentence: 'Aquí se puede pagar en efectivo o con tarjeta.', ok: true, why: '«En efectivo» y «con tarjeta» son las preposiciones habituales.' },
            { sentence: 'La entrada del museo cuestan quince mil pesos.', ok: false, options: ['La entrada del museo cuesta quince mil pesos.', 'La entrada del museo costar quince mil pesos.', 'La entrada del museo cuesto quince mil pesos.'], answer: 0, why: 'El sujeto es una sola entrada.' },
            { sentence: '¿Me da dos billetes y algunas monedas de cambio en colóns?', ok: false, options: ['¿Me da dos billetes y algunas monedas de cambio en colones?', '¿Me da dos billetes y algunos monedas de cambio en colones?', '¿Me da dos billetas y algunas monedas de cambio en colones?'], answer: 0, why: 'Revisa el plural de la moneda de Costa Rica.' },
            { sentence: 'Perdone, ¿se puede pagar con código QR?', ok: true, why: 'Es una pregunta natural sobre la forma de pago.' },
            { sentence: 'Voy a cambiar mis dólares en pesos en el aeropuerto.', ok: false, options: ['Voy a cambiar mis dólares de pesos en el aeropuerto.', 'Voy a cambiar mis dólares a pesos en el aeropuerto.', 'Voy a cambiar mis dólares con pesos en el aeropuerto.'], answer: 1, why: 'Mira la preposición que indica la moneda de destino.' },
            { sentence: 'Aquí son veinte euro, por favor.', ok: false, options: ['Aquí son veinte euros, por favor.', 'Aquí es veinte euro, por favor.', 'Aquí es veinte euros, por favor.'], answer: 0, why: 'El nombre de la moneda se escribe en minúscula y concuerda con el número.' },
          ] },
        ] },
      ],
    },
    {
      id: 'escuchar', label: 'Escuchar', icon: '🎧', mascot: '/brand/mascot/seated.webp',
      title: 'Un audio de Lucía', coach: 'Primero escucha sin leer. Listen first, read later.',
      steps: [
        { title: 'Primer día en Buenos Aires · First day in Buenos Aires', blocks: [
          { kind: 'guide', text: { teacher: 'Primera escucha: la idea general. Segunda escucha: tu alumno anota las monedas, los precios y las formas de pago que oye. Después, las preguntas.', self: 'Escucha una vez para la idea general y otra vez para anotar los números que oyes. (Listen once for the gist, once to write down the numbers.)' } },
          { kind: 'listen', title: 'Un audio de Lucía para Marta', channel: 'MENSAJE DE VOZ · DE LUCÍA PARA MARTA', src: '/audio/grammar-live/549.mp3',
            before: 'Lucía llega a Buenos Aires y manda un audio a su amiga Marta. ¿Qué crees que cuenta sobre el dinero? (What do you think she says about money?)',
            gist: { prompt: '¿Cuál es la idea general? · What is the main idea?', options: ['Lucía cuenta cómo usa el dinero en su primer día en Buenos Aires.', 'Lucía perdió su tarjeta en un taxi.', 'Lucía quiere volver a México porque todo es caro.'], answer: 0, why: 'Habla de cambiar dólares, de los precios, de una compra y de cómo paga.', en: 'What is the main idea?' },
            details: [
              { prompt: '¿Cuánto dinero cambió Lucía?', options: ['Cien dólares.', 'Doscientos dólares.', 'Dos mil dólares.'], answer: 1, why: '«Hoy cambié doscientos dólares».', en: 'How much money did Lucía exchange?' },
              { prompt: '¿Cuánto cuesta un café?', options: ['Tres mil quinientos pesos.', 'Quince mil pesos.', 'Trescientos cincuenta pesos.'], answer: 0, why: '«Un café cuesta tres mil quinientos pesos».', en: 'How much is a coffee?' },
              { prompt: '¿Qué es «una luca»?', options: ['Un billete de cien pesos.', 'Mil pesos.', 'Un café con leche.'], answer: 1, why: '«La gente dice luca para decir mil pesos».', en: 'What is “una luca”?' },
              { prompt: '¿Cuánto pagó Lucía por la mochila?', options: ['Noventa mil pesos.', 'Ochenta mil pesos.', 'Quince mil pesos.'], answer: 1, why: 'Costaba noventa mil, pero «la pagué ochenta mil».', en: 'How much did Lucía pay for the backpack?' },
              { prompt: '¿Cómo pagó el taxi?', options: ['En efectivo.', 'Con dólares.', 'Con tarjeta.'], answer: 2, why: '«No tenían cambio, así que pagué con tarjeta».', en: 'How did she pay for the taxi?' },
              { prompt: '¿Cómo pagó Lucía en la cafetería?', options: ['Con el celular, con un código QR.', 'En efectivo, con un billete de mil.', 'Con dólares.'], answer: 0, why: '«Pagué con el celular, con un código QR».', en: 'How did Lucía pay at the café?' },
            ],
            transcript: 'Hola, Marta, soy Lucía. Ya estoy en Buenos Aires. Hoy cambié [[doscientos|teal]] dólares en una casa de cambio y ahora tengo muchísimos billetes. Aquí todo se cuenta en miles: un café [[cuesta|orange]] [[tres mil quinientos|teal]] pesos y el almuerzo me costó [[quince mil|teal]]. La gente dice «luca» para decir mil pesos: «son [[quince lucas|blue]]». En el mercado de San Telmo vi una mochila de cuero. Costaba [[noventa mil|teal]] pesos, pero pregunté: «¿[[Me hace un descuento|violet]] si pago [[en efectivo|violet]]?». Y la pagué [[ochenta mil|teal]]. En el taxi no tenían cambio, así que pagué [[con tarjeta|violet]]. Y en una cafetería ni saqué la billetera: pagué [[con el celular|violet]], con un código QR. Aquí mucha gente paga con QR o [[por transferencia|violet]]. Mañana viajo a Montevideo y allí hay otra moneda: [[el peso uruguayo|blue]]. ¡Un beso!',
            reply: { teacher: 'Tú eres Lucía. Tu alumno es Marta y responde al audio: comenta un precio, pregunta por otro y cuenta cuánto cuesta un café en su ciudad.', self: 'Responde a Lucía en voz alta como Marta: comenta un precio, pregunta por otro y di cuánto cuesta un café en tu ciudad. (Answer as Marta: react to a price, ask about another and say how much a coffee costs in your city.)' } },
        ] },
      ],
    },
    {
      id: 'conversar', label: 'Conversar', icon: '💬', mascot: '/brand/mascot/speaking.webp',
      title: 'Tu dinero, tu moneda', coach: 'Habla de precios reales. Talk about real prices.',
      steps: [
        { title: 'Habla de tu país · Talk about your country', blocks: [
          { kind: 'guide', text: { teacher: 'Tú haces las preguntas y tu alumno responde con el nombre de la moneda y precios completos. Repite su frase con la forma correcta y sigue con la repregunta.', self: 'Lee cada pregunta, responde en voz alta con números completos y, si quieres, escribe tu respuesta. (Read each question and answer aloud with full numbers.)' } },
          { kind: 'talk', cards: [
            { q: '¿Cuál es la moneda de tu país? ¿Qué billetes y monedas hay? · What is your country’s currency? Which notes and coins are there?', followUps: ['¿Qué billete usas más? (Which note do you use most?)', '¿Usas monedas? (Do you use coins?)'], phrases: ['La moneda de mi país es [[el…|blue]]', 'Hay billetes de [[cinco, diez, veinte…|teal]]', 'Uso mucho el billete de…'], hint: 'La moneda es… · Hay billetes de…', example: 'La moneda de mi país es la libra. Hay billetes de cinco, diez, veinte y cincuenta libras. Uso mucho el billete de diez.', next: 'Ahora, los precios.' },
            { q: '¿Cuánto cuestan estas cosas en tu ciudad: un café, un menú, el transporte? · How much are these things in your city?', followUps: ['¿Es caro o barato para ti? (Is it expensive or cheap for you?)', '¿Qué es lo más caro? (What is the most expensive thing?)'], phrases: ['Un café [[cuesta|orange]]…', 'Los billetes de metro [[cuestan|orange]]…', 'Es [[caro|orange]] / [[barato|orange]] porque…'], hint: 'Cuesta + singular · Cuestan + plural.', example: 'En mi ciudad un café cuesta tres libras con cincuenta y un menú cuesta quince libras. El transporte es caro: el billete de metro cuesta casi tres libras.', next: 'Ahora, cómo pagas.' },
            { q: '¿Cómo pagas normalmente: en efectivo, con tarjeta, con el teléfono? · How do you usually pay?', followUps: ['¿Cuándo usas efectivo? (When do you use cash?)', '¿Dejas propina? ¿Cuánto? (Do you tip? How much?)'], phrases: ['Casi siempre pago [[con tarjeta|violet]].', 'Pago [[en efectivo|violet]] cuando…', 'Pago [[con el celular|violet]] / [[con QR|violet]] / con Apple Pay.', 'Dejo [[propina|violet]] de…'], hint: 'En efectivo · con tarjeta · por transferencia.', example: 'Casi siempre pago con el teléfono. Pago en efectivo solo en el mercado. En los restaurantes dejo propina del diez por ciento.', next: 'Ahora, un mercado.' },
            { q: 'Estás en un mercado de Buenos Aires y quieres un mate de recuerdo. Pregunta el precio, pide descuento y paga. · You are at a market in Buenos Aires and want a mate as a souvenir.', followUps: ['¿Y si llevas dos? (What if you take two?)', '¿Tiene cambio de veinte mil? (Do you have change for twenty thousand?)'], phrases: ['¿[[Cuánto cuesta|orange]] este mate?', '¿[[Me hace un descuento|violet]] si pago en efectivo?', 'Aquí tiene: [[diez mil|teal]] pesos.'], hint: 'Con el vendedor: usted. ¿Me hace…? ¿Tiene…?', example: 'Buenas tardes. ¿Cuánto cuesta este mate? ¿Doce mil? Es un poco caro. ¿Me hace un descuento si pago en efectivo? Perfecto, aquí tiene diez mil pesos.', teacher: 'Haz tú de vendedor: empieza con un precio alto, usa «luca» una vez y baja el precio solo si tu alumno pide descuento.' },
          ], swap: { teacher: 'Al final, cambian los papeles: tu alumno es el vendedor, pone los precios y decide si hace descuento.', self: 'Ahora haz tú de vendedor en voz alta: di tres precios y responde a un cliente que pide descuento. (Now be the seller: say three prices and answer a customer who asks for a discount.)' } },
        ] },
      ],
    },
    {
      id: 'escribir', label: 'Escribir', icon: '✍', mascot: '/autoestudio/mascot/writing.webp',
      title: 'Guía de precios', coach: 'Tu moneda, tus precios. Your currency, your prices.',
      steps: [
        { title: 'Un mensaje para un amigo que viaja · A message for a travelling friend', blocks: [
          { kind: 'guide', text: { teacher: 'Se puede escribir en clase o como tarea. Revisan juntos el nombre de la moneda, su plural y la concordancia de cuesta / cuestan.', self: 'Escribe tu mensaje y toca «Revisar mi texto». Después revisa la moneda: el nombre, el plural y la minúscula. (Write your message and tap “Revisar mi texto”.)' } },
          { kind: 'write', title: '¿Cuánto dinero necesito? · How much money do I need?', situation: 'Un amigo hispano va a visitar tu ciudad y te pregunta cuánto dinero necesita. Escríbele un mensaje con los precios. (A Spanish-speaking friend is going to visit your city and asks how much money he needs. Write him a message with the prices.)', task: [
            'Di cuál es la moneda y qué billetes hay. (Say what the currency is and which notes there are.)',
            'Di cuánto cuestan tres cosas en tu moneda. (Say how much three things cost in your currency.)',
            'Di qué es caro y qué es barato. (Say what is expensive and what is cheap.)',
            'Explica cómo se paga: en efectivo, con tarjeta, con el celular o con QR. (Explain how people pay.)',
            'Da un consejo sobre el cambio o la propina. (Give a tip about exchanging money or tipping.)',
          ], starters: ['¡Hola!', 'Aquí la moneda es…', 'Hay billetes de…', 'Un café cuesta…', 'Los taxis cuestan…', 'Es caro / barato…', 'Puedes pagar con…', 'Un consejo: …'],
            words: ['la moneda', 'los billetes', 'cambiar', 'el cajero', 'cuesta', 'cuestan', 'caro', 'barato', 'en efectivo', 'con tarjeta', 'con QR', 'la propina'],
            model: '¡Hola, Diego! Aquí la moneda es el peso mexicano. Hay billetes de [[veinte|teal]], [[cincuenta|teal]], [[cien|teal]], [[doscientos|teal]] y [[quinientos|teal]] pesos. Un café [[cuesta|orange]] [[cincuenta|teal]] pesos y unos tacos [[cuestan|orange]] [[cien|teal]] pesos. El metro es muy barato: [[cuesta|orange]] [[cinco|teal]] pesos. Los hoteles del centro son caros: una noche [[cuesta|orange]] [[mil quinientos|teal]] pesos. En los restaurantes puedes pagar [[con tarjeta|violet]], pero en los mercados solo [[en efectivo|violet]]. Un consejo: cambia dinero en el banco y deja [[propina|violet]] del diez por ciento. ¡Te espero!',
            minWords: 55,
            checks: [
              { label: 'Un precio con cuesta o cuestan (a price with cuesta / cuestan)', pattern: '(?:^|[^\\p{L}])(?:cuestan?|valen?|salen?)\\s+(?:\\p{L}+|\\d)', tip: 'Por ejemplo: «Un café cuesta cincuenta pesos».' },
              { label: 'El nombre de una moneda: el peso, el euro, el sol… (a currency name)', pattern: '(?:^|[^\\p{L}])(?:pesos?|euros?|sol(?:es)?|d[oó]lar(?:es)?|col[oó]n(?:es)?|colones|bolivianos?|quetzal(?:es)?|guaran[ií](?:es)?|lempiras?|c[oó]rdobas?|bol[ií]var(?:es)?|balboas?|libras?)(?![\\p{L}])', tip: 'Por ejemplo: «Aquí la moneda es el peso mexicano».' },
              { label: 'Una forma de pago: en efectivo, con tarjeta (a way of paying)', pattern: '(?:^|[^\\p{L}])(?:en\\s+efectivo|con\\s+(?:la\\s+)?tarjeta|con\\s+(?:el\\s+)?(?:celular|m[oó]vil|tel[eé]fono|QR)|por\\s+transferencia)(?![\\p{L}])', tip: 'Por ejemplo: «Puedes pagar con tarjeta o con QR».' },
            ],
            warnings: [
              { pattern: '(?:^|[^\\p{L}])sols(?![\\p{L}])', why: 'El plural de sol es **soles**.' },
              { pattern: '(?:^|[^\\p{L}])billetas(?![\\p{L}])', why: 'Es **el billete**, los billetes.' },
              { pattern: '(?:^|[^\\p{L}])(?:el|la)\\s+(?:Euro|Peso|Sol|Dólar|Dolar)(?![\\p{L}])', why: 'Las monedas van con minúscula: **el euro, el peso, el sol**.' },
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
            { tone: 'teal', label: 'CAMBIO', formula: 'cambiar dólares a pesos · ¿A cuánto está el dólar? · el cajero', example: 'Quiero cambiar cien dólares a soles.', caption: 'cambiar a / por; ¿a cuánto está…? para el tipo de cambio', en: 'cambiar a / por; ¿a cuánto está…? asks the exchange rate' },
            { tone: 'orange', label: 'PRECIOS', formula: '¿Cuánto cuesta / cuestan? · ¿Cuánto es? · Son…', example: '¿Cuánto cuestan los zapatos?', caption: 'costar concuerda con la cosa', en: 'costar agrees with the thing' },
            { tone: 'violet', label: 'PAGAR', formula: 'en efectivo · con tarjeta · con QR · por transferencia', example: '¿Me hace un descuento si pago en efectivo?', caption: 'cada forma de pago con su preposición', en: 'each way of paying has its preposition' },
            { tone: 'blue', label: 'MONEDAS', formula: 'el euro · el peso · el sol → soles · el colón → colones · una luca = mil pesos', example: 'En Argentina, veinte lucas son veinte mil pesos.', caption: 'cada país, su moneda y sus palabras', en: 'each country, its currency and its words' },
          ] },
          { kind: 'tip', icon: '🔑', title: 'La clave · The key', text: 'Tres pasos en cualquier país: **conoce la moneda** (el sol, el peso, el euro), **cámbiala** (¿A cuánto está el dólar?) y **paga** (en efectivo, con tarjeta, con el celular o con QR). En Argentina, además, cuenta en lucas: una luca = mil pesos.', en: 'Three steps in any country: know the currency (el sol, el peso, el euro), exchange it (¿A cuánto está el dólar?) and pay (in cash, by card, by phone or by QR). In Argentina, also count in “lucas”: una luca = a thousand pesos.' },
        ] },
        { title: 'Desafío final · Final challenge', mascot: '/brand/mascot/standing-crossed.webp', blocks: [
          { kind: 'choice', title: 'Seis frases, sin ayuda · Six sentences, no help', items: [
            { prompt: 'En Perú pagas con ___.', options: ['soles', 'sols', 'pesos peruanos'], answer: 0, why: 'La moneda de Perú es el sol; plural: soles.', en: 'In Peru you pay with…' },
            { prompt: '¿Cuánto ___ estas gafas de sol?', options: ['cuesta', 'cuestan', 'es'], answer: 1, why: 'Las gafas: plural → cuestan.', en: 'How much are these sunglasses?' },
            { prompt: 'No tengo efectivo. ¿Puedo pagar ___ el celular?', options: ['con', 'en', 'por'], answer: 0, why: 'Con el celular, con QR, con tarjeta. Por transferencia.', en: 'I have no cash. Can I pay with my phone?' },
            { prompt: 'En la casa de cambio: «¿___ está el dólar hoy?»', options: ['A cuánto', 'Cuánto', 'En cuánto'], answer: 0, why: 'Para el tipo de cambio: ¿A cuánto está…?', en: 'At the exchange office: “What is the dollar at today?”' },
            { prompt: 'En el mercado solo puedes pagar ___ efectivo.', options: ['con', 'en', 'por'], answer: 1, why: 'En efectivo.', en: 'At the market you can only pay in cash.' },
            { prompt: 'En Buenos Aires: «Son cinco lucas» = «Son ___ pesos».', options: ['cinco mil', 'quinientos', 'cinco millones de'], answer: 0, why: 'Una luca = mil pesos.', en: 'In Buenos Aires: “Son cinco lucas” = “It’s … pesos”.' },
            { prompt: 'En México ves «$ 300». Son trescientos…', options: ['pesos mexicanos', 'dólares', 'euros'], answer: 0, why: 'En México el símbolo $ son pesos.', en: 'In Mexico you see “$ 300”. That is three hundred…' },
          ] },
        ] },
        { title: 'Ampliación · Porcentajes y expresiones', mascot: '/autoestudio/mascot/noting.webp', coach: 'Opcional: un paso más. Optional: one step further.', blocks: [
          { kind: 'lead', text: 'Dos ideas para ir más lejos. Primera: los **porcentajes** se dicen con artículo y «por ciento»: «un diez **por ciento** de descuento», «el veinte por ciento de propina»; 100 % es **cien por cien** o **cien por ciento**. Segunda: hay expresiones con dinero que se oyen mucho: **costar un ojo de la cara** (ser muy caro), **estar sin un peso** (no tener dinero; en España «estar sin blanca», en Argentina «no tener un mango») y **salir regalado** (ser muy barato).', en: 'Two ideas to go further. First: percentages take an article and “por ciento”: “un diez por ciento de descuento”, “el veinte por ciento de propina”; 100% is cien por cien or cien por ciento. Second: some money expressions are very common: costar un ojo de la cara (to be very expensive), estar sin un peso (to have no money; in Spain “estar sin blanca”, in Argentina “no tener un mango”) and salir regalado (to be very cheap).' },
          { kind: 'choice', title: 'Para estudiantes rápidos · For fast learners', items: [
            { prompt: '«El hotel cuesta un ojo de la cara». ¿Qué quiere decir?', options: ['El hotel es muy caro.', 'El hotel está cerca.', 'El hotel es muy feo.'], answer: 0, why: 'Costar un ojo de la cara = ser muy caro.', en: '“El hotel cuesta un ojo de la cara”. What does it mean?' },
            { prompt: 'La tienda baja el precio un 10 %: «Hay ___ de descuento».', options: ['diez por cientos', 'un diez por ciento', 'un diez de cien'], answer: 1, why: 'Artículo + número + por ciento: un diez por ciento.', en: 'The shop lowers the price by 10%.' },
          ] },
          { kind: 'teacher', text: 'Este paso es opcional. Pregunta final: «¿Qué cosa te costó un ojo de la cara y qué cosa te salió regalada?». Tu alumno responde con dos frases y los precios completos.' },
        ] },
        { title: 'Tus errores y el siguiente paso · Your mistakes and the next step', blocks: [
          { kind: 'review' },
          { kind: 'link', title: 'Siguiente: Clase 071 · Alguno, ninguno, mucho, poco, demasiado', text: 'Ya conoces la moneda de cada país, cambias dinero y pagas en cualquier país: «¿A cuánto está el dólar?», «En Perú pago con soles», «¿Puedo pagar con QR?». La clase 071 retoma la ruta del curso: «Alguno, ninguno, mucho, poco, demasiado».', en: 'You now know each country’s currency, exchange money and pay in any country: “¿A cuánto está el dólar?”, “En Perú pago con soles”, “¿Puedo pagar con QR?”. Class 071 returns to the main route of the course: “Alguno, ninguno, mucho, poco, demasiado”.', href: '/gramatica/alguno-ninguno-mucho-poco-demasiado', label: 'Ir a la clase 071' },
          { kind: 'restart' },
          { kind: 'teacher', text: 'Pregunta de cierre: tu alumno resume en tres frases lo que se lleva de la clase y da un ejemplo propio de cada punto. Tarea: terminar o reescribir el texto de Escribir.' },
        ] },
      ],
    },
  ],
};
