// Mercado Central de Almadena · who is who. One Saturday morning in October
// in Almadena, an (invented) old city on the río Tormesa, in its great covered
// food market: an iron and glass hall of 1906 with sixty stalls, which turns
// one hundred and twenty this year. The shutters go up at half past six, the
// public comes in from seven and the market closes at two. The student works
// at the information desk for the day, with no gender: «quien atiende hoy el
// mostrador de información». Rosario, the market manager, keeps the morning
// going; at two, when the iron shutter comes down, she reads tonight's page of
// the desk notebook. Every answer writes one line on that page. Every
// character keeps one voice for the whole class (scenes and the listenings of
// every level), taken from app/escucha-3d/voices.json. The 18 white circles
// are listed in the order the morning walks them, each with its own time.

export const CAST = {
  rosario: { name: 'Rosario', full: 'Rosario Benítez', role: 'Administradora del mercado; esta mañana lo organiza todo', gender: 'f', voice: 'es-ES-ElviraNeural', country: 'España' },
  benito: { name: 'Benito', full: 'Benito Carmona', role: 'Pescadero desde hace treinta y un años; nunca ha comido pescado', gender: 'm', voice: 'es-CU-ManuelNeural', country: 'Cuba' },
  wilson: { name: 'Wilson', full: 'Wilson Quishpe', role: 'Mozo del muelle de carga; cuida al perro que todos alimentan', gender: 'm', voice: 'es-EC-LuisNeural', country: 'Ecuador' },
  ezequiel: { name: 'Ezequiel', full: 'Ezequiel Ferraro', role: 'Panadero; alguien ha tirado su masa madre de ochenta años', gender: 'm', voice: 'es-AR-TomasNeural', country: 'Argentina' },
  consuelo: { name: 'Consuelo', full: 'Consuelo Rangel', role: 'Frutera del puesto veintidós; fue pareja del frutero de enfrente', gender: 'f', voice: 'es-MX-DaliaNeural', country: 'México' },
  teodoro: { name: 'Teodoro', full: 'Teodoro Vidal', role: 'Frutero del puesto veintitrés; fue pareja de la frutera de enfrente', gender: 'm', voice: 'es-CL-LorenzoNeural', country: 'Chile' },
  dolores: { name: 'Dolores', full: 'Doña Dolores Arango', role: 'Abuela que elige los tomates por el olor', gender: 'f', voice: 'es-CO-SalomeNeural', country: 'Colombia' },
  iker: { name: 'Iker', full: 'Iker Arango', role: 'El nieto de Dolores; le lee los precios', gender: 'm', voice: 'es-PE-AlexNeural', country: 'Perú' },
  gilberto: { name: 'Gilberto', full: 'Gilberto Saldaña', role: 'Turista de un crucero; lo fotografía todo y no compra nada', gender: 'm', voice: 'es-PA-RobertoNeural', country: 'Panamá' },
  itziar: { name: 'Itziar', full: 'Itziar Olmedo', role: 'Vegana atrapada en el pasillo de los jamones; hija del carnicero', gender: 'f', voice: 'es-ES-XimenaNeural', country: 'España' },
  fausto: { name: 'Fausto', full: 'Fausto Irigoyen', role: 'Quesero; perdió el olfato y es jurado del queso con más carácter', gender: 'm', voice: 'es-UY-MateoNeural', country: 'Uruguay' },
  leandro: { name: 'Leandro', full: 'Leandro Mijares', role: 'Cocinero de la tele; dice que todo sale de su huerto', gender: 'm', voice: 'es-VE-SebastianNeural', country: 'Venezuela' },
  remigio: { name: 'Remigio', full: 'Don Remigio Tzul', role: 'Melonero; perdió el décimo de lotería en una caja de melones', gender: 'm', voice: 'es-GT-AndresNeural', country: 'Guatemala' },
  prudencio: { name: 'Prudencio', full: 'Don Prudencio Lemus', role: 'Inspector de pesas jubilado; lo pesa todo dos veces', gender: 'm', voice: 'es-SV-RodrigoNeural', country: 'El Salvador' },
  azucena: { name: 'Azucena', full: 'Azucena Peralta', role: 'Florista; hoy no le han llegado las rosas blancas', gender: 'f', voice: 'es-DO-RamonaNeural', country: 'República Dominicana' },
  saturnino: { name: 'Saturnino', full: 'Don Saturnino Ayala', role: 'Cliente de los sábados a las once; hoy cumple noventa años', gender: 'm', voice: 'es-PY-MarioNeural', country: 'Paraguay' },
  matias: { name: 'Matías', full: 'Matías Olmedo', role: 'Carnicero; hoy se jubila después de cincuenta años', gender: 'm', voice: 'es-ES-AlvaroNeural', country: 'España' },
  lidia: { name: 'Lidia', full: 'Lidia Zabala', role: 'Cuarta generación del puesto de encurtidos; quiere otra vida', gender: 'f', voice: 'es-AR-ElenaNeural', country: 'Argentina' },
  chelo: { name: 'Chelo', full: 'Chelo Montoya', role: 'Dueña del bar del mercado; hoy no ha venido su cocinero', gender: 'f', voice: 'es-CR-MariaNeural', country: 'Costa Rica' },
  oscar: { name: 'Óscar', full: 'Óscar Rentería', role: 'Arquitecto del ayuntamiento; trae un plan para cambiar el mercado', gender: 'm', voice: 'es-PR-VictorNeural', country: 'Puerto Rico' },
};

// The 18 circles: sector, the time each one happens (at) and who is there
// (first = the person you talk to).
export const STORY = [
  { id: 'apertura', at: '06:30', sector: 'La entrada principal, bajo el reloj', cast: ['rosario'] },
  { id: 'pescado', at: '06:55', sector: 'La pescadería, junto al hielo', cast: ['benito'] },
  { id: 'muelle', at: '07:20', sector: 'El muelle de carga', cast: ['wilson'] },
  { id: 'pan', at: '07:45', sector: 'La panadería', cast: ['ezequiel'] },
  { id: 'rivales', at: '08:10', sector: 'El pasillo de la fruta', cast: ['consuelo', 'teodoro'] },
  { id: 'tomates', at: '08:35', sector: 'El pasillo de las verduras', cast: ['dolores', 'iker'] },
  { id: 'turista', at: '09:00', sector: 'La calle de los puestos, fuera', cast: ['gilberto'] },
  { id: 'vegana', at: '09:25', sector: 'La charcutería, el pasillo de los jamones', cast: ['itziar'] },
  { id: 'queso', at: '09:50', sector: 'Los quesos', cast: ['fausto'] },
  { id: 'chef', at: '10:15', sector: 'El puesto de especias y frutos secos', cast: ['leandro'] },
  { id: 'loteria', at: '10:40', sector: 'El puesto de los melones', cast: ['remigio'] },
  { id: 'bascula', at: '11:05', sector: 'La báscula pública, junto a la entrada', cast: ['prudencio'] },
  { id: 'flores', at: '11:30', sector: 'El puesto de las flores', cast: ['azucena', 'saturnino'] },
  { id: 'carnicero', at: '11:55', sector: 'La carnicería', cast: ['matias'] },
  { id: 'aceitunas', at: '12:20', sector: 'El puesto de encurtidos y aceitunas', cast: ['lidia'] },
  { id: 'bar', at: '12:45', sector: 'El bar del centro del mercado', cast: ['chelo'] },
  { id: 'oficina', at: '13:15', sector: 'La oficina de la administradora, arriba', cast: ['oscar', 'rosario'] },
  { id: 'cierre', at: '14:00', sector: 'La entrada principal, la persiana de hierro', cast: ['rosario', 'matias'] },
];
export const STORY_IDS = STORY.map((s) => s.id);
export const castByName = (name) => Object.entries(CAST).find(([, c]) => c.name === name)?.[0] ?? null;

export const LEVEL_IDS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
// Words of situation + dialogue + question for each level (A0 counts the Spanish half).
export const SCENE_WORDS = { A0: [20, 75], A1: [35, 100], A2: [55, 135], B1: [75, 170], B2: [95, 205], C1: [110, 240], C2: [125, 275] };
// What the white circle can show after a choice: the person's face changes.
export const MOODS = ['neutral', 'smile', 'love', 'sad', 'scared', 'angry', 'surprised', 'worried', 'pain', 'tipsy', 'sleepy', 'smitten', 'laugh', 'terror', 'furious'];

// One table of facts, so that no level and no listening contradicts another.
// Read as a story: at half past six the shutters go up under the great clock,
// which someone «repaired» last night; the morning fills the aisles until
// noon, the vermouth hour fills the bar, and at two Rosario and Matías pull
// the iron shutter down together, on Matías's last day.
export const DAY = {
  mercado: 'Mercado Central de Almadena',
  ciudad: 'Almadena',
  built: 1906,
  years: 120,
  stalls: 60,
  start: [6, 30],
  open: '07:00',
  close: '14:00',
  customers: 8000,
  facts: {
    mercado: 'el Mercado Central de Almadena se inauguró en 1906; este año cumple ciento veinte años; tiene techo de hierro y cristal y sesenta puestos; los sábados pasan unas ocho mil personas',
    horario: 'un sábado de octubre; las persianas suben a las seis y media para los vendedores; el público entra desde las siete; el mercado cierra a las dos de la tarde',
    reloj: 'el gran reloj de la entrada siempre fue siete minutos atrasado, desde 1906, para que ningún cliente rezagado se quedara sin comprar; anoche un técnico del ayuntamiento lo puso en hora y esta mañana todos creen que llegan tarde',
    rosario: '58 años; administradora del mercado desde 2009; su madre vendía huevos en el puesto doce y ella hacía los deberes debajo del mostrador',
    benito: '61 años; pescadero desde 1995, treinta y un años; nunca ha probado el pescado porque no le gusta el sabor; todas las recetas que recomienda son de su mujer, Marta',
    wilson: '35 años; de Quito; mozo del muelle de carga desde 2019; el perro Lucero (marrón, con una oreja blanca) llega cada mañana a las siete; catorce puestos le dan de comer; pesa diecinueve kilos y debería pesar catorce; en el collar lleva una nota: «Me llamo Lucero. Ya he desayunado. No me crean»; vive con Doña Petra, en la calle del Pozo',
    ezequiel: '66 años; panadero de La Espiga desde 1974; la masa madre era de su abuelo, de 1946 (ochenta años); anoche su aprendiz, Nacho, de diecinueve años, la tiró creyendo que estaba podrida; Ezequiel lleva cuarenta años regalando trocitos a los vecinos, y once vecinos le traen un poco de vuelta',
    rivales: 'Consuelo (63) tiene el puesto veintidós y Teodoro (65) el veintitrés, frente a frente; fueron pareja doce años y se separaron en 1996; hoy queda libre el puesto cuarenta y uno, el de la esquina, porque Matías se jubila; los dos han pedido por escrito que se lo den al otro',
    tomates: 'Doña Dolores (79) ve muy poco por un glaucoma; elige los tomates por el olor del tallo; su nieto Iker (10) le lee los precios; el puesto de verduras ha puesto un cartel nuevo: «Se ruega no tocar el género»',
    turista: 'Gilberto (44), de Panamá, baja de un crucero que sale a las seis de la tarde; no puede subir comida fresca al barco; hace más de trescientas fotos; son para su madre, Nidia (82), que vendió fruta cuarenta años en un mercado de Panamá y ya no puede viajar; a las nueve y media la llama por videollamada',
    vegana: 'Itziar (32), hija de Matías, vegana desde hace doce años; tiene un restaurante vegano, La Acelga; trae a su padre un regalo: una foto enmarcada de su primer día en el mercado, en 1976, con veintidós años; el pasillo central está cerrado por pintura y el único camino pasa entre doscientos jamones',
    fausto: '57 años; quesero; hace dos años perdió el olfato después de una enfermedad y no se lo ha dicho a nadie; a las doce es jurado del concurso «el queso con más carácter» de los ciento veinte años del mercado',
    chef: 'Leandro (48), cocinero del programa de televisión «Del huerto a la mesa»; compra cada sábado con gafas de sol y gorra; a las once llega un equipo de televisión a grabar «su huerto»; su huerto es un balcón con una albahaca seca',
    loteria: 'Don Remigio (70), melonero desde 1981; la peña de ocho vendedores juega cada semana el mismo décimo, el 19060, para el sorteo de esta noche; lo guardó en una caja de melones para que no se mojara; a las nueve y media vendió la caja a Leandro, el cocinero de la tele',
    bascula: 'Don Prudencio (81), inspector de pesas y medidas del ayuntamiento de 1965 a 2005; cada sábado pesa su compra en la báscula pública; dice que a la merluza de Benito le faltan veinte gramos; la báscula pública la «arregló» anoche el mismo técnico del reloj, y ahora marca veinte gramos de menos',
    flores: 'Azucena (50), florista desde 2001; Don Saturnino (90) compra cada sábado a las once y media un ramo de rosas blancas para la foto de su mujer, Amelia, que murió en 2019; se casaron un sábado de 1958; hoy no han llegado las rosas blancas porque el camión se averió; hoy Saturnino cumple noventa años y pide, por primera vez, un ramo para él',
    carnicero: 'Matías (72) empezó en 1976, con veintidós años; hoy es su último día, después de cincuenta años; la despedida es a las doce y él se ha escondido en la cámara frigorífica; allí guarda una caja con más de tres mil listas de la compra que los clientes le dejaron en cincuenta años',
    aceitunas: 'Lidia (27), cuarta generación de Encurtidos Zabala, el puesto uno, desde 1906; a la una y media tiene que firmar en la oficina el traspaso de la licencia; quiere ser técnica de sonido; lleva seis años grabando los sonidos del mercado; su abuela Pura (88) tampoco quería el puesto en 1962: quería ser locutora de radio',
    bar: 'Chelo (54), dueña del bar El Reloj, en el centro del mercado, desde 1999; hoy su cocinero, Paco, está enfermo; a la una menos cuarto es la hora del vermú y hay ochenta clientes; cada puesto le manda una tapa con su producto',
    oficina: 'Óscar (36), arquitecto del ayuntamiento; trae un plan para convertir el mercado en una zona de comida para turistas, con veinte barras de tapas en lugar de sesenta puestos; su abuelo tuvo el puesto treinta y siete, de aves, y él creció debajo de ese mostrador; el plan es de su jefe, y viene a pedirle a Rosario ayuda para defender otro',
    cierre: 'a las dos, Rosario y Matías bajan juntos la persiana de hierro; es el último cierre de Matías; Rosario lee la página del día del cuaderno del mostrador',
  },
};

// The morning follows the circles' own times: the clock shows the latest circle
// played (06:30 with nothing played, 14:00 when the shutter comes down), so it
// never goes back and every circle's text agrees with the hour on the HUD.
const minutesOf = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const START = DAY.start[0] * 60 + DAY.start[1];
const LAST = minutesOf(STORY.at(-2).at);
export const FINAL_ID = STORY.at(-1).id;
export const sceneTime = (id) => STORY.find((s) => s.id === id)?.at ?? null;
export const sceneMinutes = (id) => { const at = sceneTime(id); return at ? minutesOf(at) : null; };
function lateness(done) {
  const list = Array.isArray(done) ? done : [];
  return list.reduce((m, id) => { const at = sceneTime(id); return at && id !== FINAL_ID ? Math.max(m, minutesOf(at)) : m; }, START);
}
export function dayClock(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return DAY.close;
  const minutes = lateness(list);
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}
// 0 the blue light before dawn when the shutters go up, 1 the midday sun
// (the last circle before closing), 2 the shutter comes down at two.
export function dayPhase(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return 2;
  return Math.max(0, Math.min(1, (lateness(list) - START) / (LAST - START)));
}
// How full the market is: a few early customers at half past six, full from
// ten to one, the last ones before two.
export function crowdLevel(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return 0;
  const m = lateness(list);
  if (m < 7 * 60) return 0.3;
  if (m < 10 * 60) return 0.3 + (m - 7 * 60) / 180 * 0.7;
  if (m <= 13 * 60) return 1;
  return Math.max(0.4, 1 - (m - 13 * 60) / 60 * 0.6);
}

// The desk notebook. Every answer of every circle before closing writes one
// line on today's page, and at two Rosario reads it under the clock. Three
// lines per circle, one per answer (A, B, C), with English for A0.
const n = (es, en) => ({ es, en });
export const CUADERNO = {
  apertura: [
    n('El reloj volvió a sus siete minutos de retraso, como en 1906.', 'The clock went back to being seven minutes slow, as in 1906.'),
    n('Un cartel bajo el reloj explicó a todos que hoy el reloj dice la verdad.', 'A sign under the clock told everyone that today the clock tells the truth.'),
    n('Nadie llegó tarde: Rosario dio siete minutos de regalo a todos los puestos.', 'Nobody was late: Rosario gave every stall seven minutes as a present.'),
  ],
  pescado: [
    n('Benito confesó que nunca ha probado el pescado, y la clienta se rió con él.', 'Benito admitted he has never tasted fish, and the customer laughed with him.'),
    n('Benito llamó a su mujer, Marta, y la receta llegó por teléfono.', 'Benito phoned his wife, Marta, and the recipe arrived by phone.'),
    n('Benito probó un trocito de merluza por primera vez, a los sesenta y un años.', 'Benito tasted a piece of hake for the first time, at sixty-one.'),
  ],
  muelle: [
    n('Lucero volvió a casa de Doña Petra con una nota nueva en el collar.', 'Lucero went back to Doña Petra’s house with a new note on his collar.'),
    n('Los catorce puestos firmaron un horario: Lucero desayuna una vez, no catorce.', 'The fourteen stalls signed a timetable: Lucero has breakfast once, not fourteen times.'),
    n('Wilson y Lucero dieron un paseo largo por el río antes del trabajo.', 'Wilson and Lucero went for a long walk by the river before work.'),
  ],
  pan: [
    n('Once vecinos devolvieron a Ezequiel un trocito de su masa madre.', 'Eleven neighbours gave Ezequiel back a little piece of his sourdough.'),
    n('Ezequiel perdonó a Nacho y le enseñó a cuidar la masa madre nueva.', 'Ezequiel forgave Nacho and taught him to look after the new sourdough.'),
    n('La Espiga vendió hoy un pan nuevo: «el pan de los vecinos».', 'La Espiga sold a new bread today: «the neighbours’ bread».'),
  ],
  rivales: [
    n('Consuelo y Teodoro leyeron la carta del otro, y ninguno quiso la esquina.', 'Consuelo and Teodoro read each other’s letter, and neither wanted the corner.'),
    n('La esquina se quedó para los dos: un puesto de fruta con dos nombres.', 'The corner went to both: a fruit stall with two names.'),
    n('La esquina se sorteó con una moneda, y los dos se rieron como en 1990.', 'The corner was drawn with a coin, and they both laughed like in 1990.'),
  ],
  tomates: [
    n('El cartel de «no tocar» tiene ahora una línea nueva: «Doña Dolores, sí».', 'The «do not touch» sign now has a new line: «Doña Dolores, yes».'),
    n('Iker aprendió a elegir tomates por el olor del tallo.', 'Iker learned to choose tomatoes by the smell of the stem.'),
    n('Doña Dolores dio una clase de tomates a cinco clientes en el pasillo.', 'Doña Dolores gave a tomato class to five customers in the aisle.'),
  ],
  turista: [
    n('Nidia vio el mercado por videollamada y eligió los mangos desde Panamá.', 'Nidia saw the market on a video call and chose the mangoes from Panama.'),
    n('Gilberto compró por fin algo: una bolsa de tela del mercado para su madre.', 'Gilberto finally bought something: a cloth market bag for his mother.'),
    n('Los vendedores posaron para las fotos de Gilberto, con su mejor sonrisa.', 'The vendors posed for Gilberto’s photos, with their best smiles.'),
  ],
  vegana: [
    n('Itziar cruzó el pasillo de los jamones con los ojos cerrados, de tu brazo.', 'Itziar crossed the ham aisle with her eyes closed, on your arm.'),
    n('Matías salió de la carnicería a buscar a su hija por el pasillo de la fruta.', 'Matías came out of the butcher’s to meet his daughter in the fruit aisle.'),
    n('Itziar dejó la foto en el mostrador de información para la despedida.', 'Itziar left the photo at the information desk for the farewell.'),
  ],
  queso: [
    n('Fausto contó que perdió el olfato, y el concurso tuvo dos jurados.', 'Fausto said he had lost his sense of smell, and the contest had two judges.'),
    n('El público votó con la nariz, y Fausto anunció al ganador.', 'The public voted with their noses, and Fausto announced the winner.'),
    n('Fausto juzgó por el sabor y la textura, sin oler nada, y acertó.', 'Fausto judged by taste and texture, without smelling anything, and got it right.'),
  ],
  chef: [
    n('Leandro grabó su programa en el mercado: «Mi huerto son sesenta puestos».', 'Leandro filmed his show in the market: «My garden is sixty stalls».'),
    n('Leandro se quitó las gafas de sol y saludó a sus vendedores por su nombre.', 'Leandro took off his sunglasses and greeted his vendors by name.'),
    n('Leandro compró una albahaca viva para su balcón.', 'Leandro bought a living basil plant for his balcony.'),
  ],
  loteria: [
    n('El décimo de la peña apareció entre los melones de Leandro, seco y entero.', 'The syndicate’s ticket turned up among Leandro’s melons, dry and whole.'),
    n('Leandro se unió a la peña: ahora son nueve en el décimo 19060.', 'Leandro joined the syndicate: now there are nine on ticket 19060.'),
    n('Don Remigio guarda ahora el décimo en la cartera, y los melones en las cajas.', 'Don Remigio now keeps the ticket in his wallet, and the melons in the boxes.'),
  ],
  bascula: [
    n('Don Prudencio descubrió que la báscula pública marcaba veinte gramos de menos.', 'Don Prudencio found out that the public scale weighed twenty grams short.'),
    n('Don Prudencio y Benito pesaron la merluza juntos y se dieron la mano.', 'Don Prudencio and Benito weighed the hake together and shook hands.'),
    n('Don Prudencio enseñó a tres niños a usar una balanza antigua de platillos.', 'Don Prudencio taught three children to use an old pan balance.'),
  ],
  flores: [
    n('Don Saturnino salió con un ramo para él, el primero de su vida, a los noventa.', 'Don Saturnino left with a bouquet for himself, the first of his life, at ninety.'),
    n('Azucena hizo un ramo con una flor de cada puesto del pasillo.', 'Azucena made a bouquet with one flower from every stall in the aisle.'),
    n('El mercado cantó el cumpleaños feliz a Don Saturnino en el puesto de flores.', 'The market sang happy birthday to Don Saturnino at the flower stall.'),
  ],
  carnicero: [
    n('Matías salió de la cámara frigorífica con su caja de listas de la compra.', 'Matías came out of the cold room with his box of shopping lists.'),
    n('Matías leyó en la despedida la lista más antigua de la caja, de 1976.', 'At the farewell Matías read the oldest list in the box, from 1976.'),
    n('Matías cortó el último filete de su vida para Rosario.', 'Matías cut the last steak of his life for Rosario.'),
  ],
  aceitunas: [
    n('Lidia no firmó el traspaso hoy: pidió un año para pensarlo.', 'Lidia did not sign the transfer today: she asked for a year to think about it.'),
    n('Lidia firmó el traspaso, y el puesto uno tendrá música propia.', 'Lidia signed the transfer, and stall one will have its own music.'),
    n('Lidia puso a la abuela Pura los sonidos del mercado, y Pura lloró.', 'Lidia played the market sounds to Grandma Pura, and Pura cried.'),
  ],
  bar: [
    n('Cada puesto mandó una tapa al bar, y nació «la tapa del mercado».', 'Every stall sent a tapa to the bar, and «the market tapa» was born.'),
    n('Chelo hizo una carta corta: tres tapas, bien hechas, y nadie se quejó.', 'Chelo made a short menu: three tapas, well made, and nobody complained.'),
    n('Los clientes del vermú se sirvieron solos, y dejaron todo limpio.', 'The vermouth customers served themselves, and left everything clean.'),
  ],
  oficina: [
    n('Óscar y Rosario escribieron juntos otro plan: el mercado sigue con sus sesenta puestos.', 'Óscar and Rosario wrote another plan together: the market keeps its sixty stalls.'),
    n('Óscar enseñó a su jefe el puesto treinta y siete, donde hacía los deberes.', 'Óscar showed his boss stall thirty-seven, where he used to do his homework.'),
    n('Los vendedores firmaron una carta: ocho mil personas los sábados no son turistas.', 'The vendors signed a letter: eight thousand people on Saturdays are not tourists.'),
  ],
};
export const CUADERNO_IDS = Object.keys(CUADERNO);

// Today's page of the notebook: the lines you have, in the order you played.
export function notebookLines(done, picks) {
  return (Array.isArray(done) ? done : []).filter((id) => CUADERNO[id] && Number.isInteger(picks?.[id])).map((id) => ({ id, line: CUADERNO[id][picks[id]] }));
}
