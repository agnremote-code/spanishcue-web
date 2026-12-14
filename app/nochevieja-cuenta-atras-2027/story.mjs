// Nochevieja: la cuenta atrás a 2027 · who is who. December 31, 2026, from
// nine at night to midnight in Monteclaro, a big (invented) city. The
// neighbours of the edificio Aurora (1928, seven floors) throw their party on
// the rooftop, above the Plaza del Reloj, where the whole city eats its grapes
// with the twelve chimes of the Torre del Reloj (1866). At 20:47 the tower
// clock stopped. You came to help the party get ready: the grapes, the
// suitcase round the block, the año viejo, the lentils, the yellow underwear,
// a DJ without music, an ex who wants peace, a dog afraid of the fireworks.
// Every answer pins a paper on the wall of wishes (the old washing lines of
// the rooftop), and at midnight the wall is read from the stage. Every
// character keeps one voice for the whole class (scenes and the listenings of
// every level), taken from app/escucha-3d/voices.json. The 18 white circles
// are listed in the order the night walks them, each with its own time; the
// first six are down in the street and the square, the rest on the rooftop.

export const CAST = {
  ezequiel: { name: 'Ezequiel', full: 'Don Ezequiel Barrios', role: 'Relojero de la Torre del Reloj desde 1979', gender: 'm', voice: 'es-ES-AlvaroNeural', country: 'España' },
  maite: { name: 'Maite', full: 'Maite Aranda', role: 'Presidenta de la comunidad; organiza la fiesta de la azotea', gender: 'f', voice: 'es-ES-XimenaNeural', country: 'España' },
  felix: { name: 'Félix', full: 'Don Félix Mamani', role: 'Frutero; su tienda no cierra nunca', gender: 'm', voice: 'es-BO-MarceloNeural', country: 'Bolivia' },
  lisandro: { name: 'Lisandro', full: 'Don Lisandro Pineda', role: 'Conserje del edificio Aurora; se jubila mañana', gender: 'm', voice: 'es-SV-RodrigoNeural', country: 'El Salvador' },
  yesenia: { name: 'Yesenia', full: 'Yesenia Rojas', role: 'Quiere viajar en 2027 y da la vuelta a la manzana con una maleta', gender: 'f', voice: 'es-VE-PaolaNeural', country: 'Venezuela' },
  rocio: { name: 'Rocío', full: 'Rocío Benítez', role: 'Enfermera de la ambulancia de guardia en la plaza', gender: 'f', voice: 'es-PY-TaniaNeural', country: 'Paraguay' },
  hernan: { name: 'Hernán', full: 'Don Hernán Cifuentes', role: 'Hace el año viejo de papel maché', gender: 'm', voice: 'es-EC-LuisNeural', country: 'Ecuador' },
  luna: { name: 'Luna', full: 'Luna Cifuentes', role: 'Nieta de Hernán, nueve años; escribe tres deseos', gender: 'f', voice: 'es-EC-AndreaNeural', country: 'Ecuador' },
  marcela: { name: 'Marcela', full: 'Marcela Huanca', role: 'Reparte lentejas para los bolsillos', gender: 'f', voice: 'es-PE-CamilaNeural', country: 'Perú' },
  tito: { name: 'Tito', full: 'Tito Ramos', role: 'DJ de la fiesta; se le rompió la lista de canciones', gender: 'm', voice: 'es-PR-VictorNeural', country: 'Puerto Rico' },
  lupe: { name: 'Lupe', full: 'Lupe Mejía', role: 'Trae ropa interior amarilla para todo el edificio', gender: 'f', voice: 'es-HN-KarlaNeural', country: 'Honduras' },
  caridad: { name: 'Caridad', full: 'Doña Caridad Valdés', role: 'Vecina de 88 años; recuerda cada Nochevieja desde 1950', gender: 'f', voice: 'es-CU-BelkysNeural', country: 'Cuba' },
  gregorio: { name: 'Gregorio', full: 'Don Gregorio Arosemena', role: 'Vecino del séptimo; sube a quejarse del ruido', gender: 'm', voice: 'es-PA-RobertoNeural', country: 'Panamá' },
  ramiro: { name: 'Ramiro', full: 'Ramiro Ledesma', role: 'Promete los mismos propósitos desde 2009', gender: 'm', voice: 'es-AR-TomasNeural', country: 'Argentina' },
  marta: { name: 'Marta', full: 'Marta Chávez', role: 'Busca a su perro, que tiene miedo de los fuegos', gender: 'f', voice: 'es-GT-MartaNeural', country: 'Guatemala' },
  matias: { name: 'Matías', full: 'Matías Herrera', role: 'Quiere hacer las paces con su ex antes de que acabe el año', gender: 'm', voice: 'es-UY-MateoNeural', country: 'Uruguay' },
  valeria: { name: 'Valeria', full: 'Valeria Ortiz', role: 'La ex de Matías', gender: 'f', voice: 'es-CL-CatalinaNeural', country: 'Chile' },
  andres: { name: 'Andrés', full: 'Andrés Molina', role: 'Llama a su familia en tres husos horarios', gender: 'm', voice: 'es-MX-JorgeNeural', country: 'México' },
  ramona: { name: 'Ramona', full: 'Doña Ramona Peralta', role: 'Quiere tirar un cubo de agua por la baranda', gender: 'f', voice: 'es-DO-RamonaNeural', country: 'República Dominicana' },
  // They only speak in the listenings.
  nuria: { name: 'Nuria', full: 'Nuria Salas', role: 'Locutora de Radio Monteclaro', gender: 'f', voice: 'es-ES-ElviraNeural', country: 'España' },
  diego: { name: 'Diego', full: 'Diego Molina', role: 'Hijo de Andrés; vive en Sídney', gender: 'm', voice: 'es-US-AlonsoNeural', country: 'Estados Unidos' },
  abril: { name: 'Abril', full: 'Abril Restrepo', role: 'Bombera de guardia en la plaza', gender: 'f', voice: 'es-CO-SalomeNeural', country: 'Colombia' },
  julian: { name: 'Julián', full: 'Julián Mora', role: 'Repartidor en bicicleta', gender: 'm', voice: 'es-CR-JuanNeural', country: 'Costa Rica' },
};

// The 18 circles: sector, the time each one happens (at) and who is there
// (first = the person you talk to).
export const STORY = [
  { id: 'reloj', at: '21:00', sector: 'La puerta de la Torre del Reloj', cast: ['ezequiel'] },
  { id: 'uvas', at: '21:10', sector: 'La frutería de Félix', cast: ['felix', 'maite'] },
  { id: 'barrer', at: '21:20', sector: 'El portal del edificio Aurora', cast: ['lisandro'] },
  { id: 'maleta', at: '21:30', sector: 'La calle de la Luna', cast: ['yesenia'] },
  { id: 'enfermera', at: '21:40', sector: 'La ambulancia de la plaza', cast: ['rocio'] },
  { id: 'anioviejo', at: '21:50', sector: 'La esquina de la calle del Olmo', cast: ['hernan', 'luna'] },
  { id: 'lentejas', at: '22:00', sector: 'La barra de la azotea', cast: ['marcela'] },
  { id: 'dj', at: '22:10', sector: 'La cabina del DJ', cast: ['tito'] },
  { id: 'amarillo', at: '22:20', sector: 'La mesa de los regalos', cast: ['lupe', 'maite'] },
  { id: 'abuela', at: '22:30', sector: 'El rincón de las macetas', cast: ['caridad'] },
  { id: 'vecino', at: '22:40', sector: 'La puerta de la azotea', cast: ['gregorio'] },
  { id: 'deseos', at: '22:50', sector: 'El muro de los deseos', cast: ['luna'] },
  { id: 'propositos', at: '23:00', sector: 'El depósito de agua', cast: ['ramiro'] },
  { id: 'perro', at: '23:10', sector: 'El cuarto de la lavadora', cast: ['marta'] },
  { id: 'ex', at: '23:20', sector: 'La baranda de la plaza', cast: ['matias', 'valeria'] },
  { id: 'husos', at: '23:30', sector: 'La mesa larga', cast: ['andres'] },
  { id: 'cubo', at: '23:40', sector: 'La esquina del norte', cast: ['ramona'] },
  { id: 'campanadas', at: '23:59', sector: 'El escenario de la azotea', cast: ['maite', 'caridad', 'tito'] },
];
export const STORY_IDS = STORY.map((s) => s.id);
export const castByName = (name) => Object.entries(CAST).find(([, c]) => c.name === name)?.[0] ?? null;

export const LEVEL_IDS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
// Words of situation + dialogue + question for each level (A0 counts the Spanish half).
export const SCENE_WORDS = { A0: [20, 75], A1: [35, 100], A2: [55, 135], B1: [75, 170], B2: [95, 205], C1: [110, 240], C2: [125, 275] };
// What the white circle can show after a choice: the person's face changes.
export const MOODS = ['neutral', 'smile', 'love', 'sad', 'scared', 'angry', 'surprised', 'worried', 'pain', 'tipsy', 'sleepy', 'smitten', 'laugh', 'terror', 'furious'];

// One table of facts, so that no level and no listening contradicts another.
export const NIGHT = {
  city: 'Monteclaro',
  square: 'la Plaza del Reloj',
  tower: 'la Torre del Reloj',
  building: 'el edificio Aurora',
  towerBuilt: 1866,
  built: 1928,
  floors: 7,
  start: [21, 0],
  stopped: '20:47',
  midnight: '00:00',
  guests: 50,
  grapes: 600, // twelve for each of the fifty guests
  facts: {
    torre: 'la Torre del Reloj, en la Plaza del Reloj de Monteclaro, se construyó en 1866; tiene cuatro esferas y una campana grande que se llama la Rosario; toda la ciudad come las uvas con sus doce campanadas',
    reloj: 'el reloj se paró a las 20:47 del 31 de diciembre porque se rompió un pasador (una pieza de bronce pequeña); Ezequiel tiene uno de repuesto en su taller y a las nueve y media el reloj vuelve a andar',
    ezequiel: '74 años; relojero de la torre desde 1979; sube los 112 escalones cada domingo para darle cuerda; esta es su última Nochevieja en la torre: en 2027 lo sustituye su aprendiz, Sara',
    aurora: 'el edificio Aurora es de 1928, tiene siete pisos y veintiocho viviendas; la fiesta de la azotea se hace desde 1999; este año vienen unas cincuenta personas',
    maite: '49 años; presidenta de la comunidad; organiza la fiesta por primera vez; olvidó comprar las uvas',
    uvas: 'doce uvas por persona: seiscientas para cincuenta personas; a las nueve y diez a Félix le quedan unas cuatrocientas',
    felix: '55 años; su frutería, en la esquina de la plaza con la calle de la Luna, abre las 24 horas desde 2008',
    lisandro: '64 años; conserje del edificio Aurora desde 1995 (31 años); se jubila mañana, 1 de enero; cada Nochevieja barre el portal de dentro hacia fuera para sacar la mala suerte',
    yesenia: '34 años; quiere viajar a Maracaibo en 2027 para ver a su madre, que no ve desde hace seis años; la tradición dice que si das la vuelta a la manzana con una maleta, viajas en el año nuevo; la maleta era de su abuela y tiene una rueda rota',
    rocio: '29 años; enfermera; trabaja en la ambulancia de la plaza de diez de la noche a ocho de la mañana; es su primera Nochevieja lejos de su familia, en Asunción; su madre le mandó chipá',
    anioviejo: 'el año viejo de este año mide dos metros, es de papel maché y ropa vieja, y lleva un cartel de «2026»; tiene un testamento con bromas para los vecinos; se quema a las doce y cinco en la esquina de la calle del Olmo, con permiso y con la bombera Abril al lado',
    hernan: '58 años; hace el año viejo desde hace treinta años (desde 1996, primero en Guayaquil y después aquí); este año la cara del muñeco se parece mucho a Don Gregorio',
    luna: '9 años; nieta de Hernán; escribe tres deseos en un papel para quemarlo a medianoche',
    marcela: '52 años; trae tres kilos de lentejas; tradición: lentejas en el bolsillo para que no falte el dinero ni la comida',
    tito: '31 años; DJ; a las diez su portátil se apagó y perdió una lista de 214 canciones',
    lupe: '40 años; trae sesenta calzones amarillos para la suerte; en la familia de Maite se usa ropa interior roja, para el amor',
    caridad: '88 años; nació en 1938 en Santiago de Cuba; su primera Nochevieja que recuerda es la de 1950, a los doce años; vive en el segundo piso del edificio Aurora desde 1971',
    gregorio: '81 años; vive en el séptimo piso, justo debajo de la azotea; su esposa Elvira murió en marzo de 2026; es su primera Nochevieja sin ella',
    ramiro: '45 años; tiene los mismos tres propósitos desde 2009: ir al gimnasio, aprender inglés y dejar el azúcar; los apunta cada año en la misma libreta',
    marta: '36 años; su perro Canelo tiene miedo de los petardos y de los fuegos artificiales; se escondió detrás de la lavadora',
    ex: 'Matías y Valeria lo dejaron en junio de 2026, después de cuatro años; Matías quiere pedirle perdón antes de las doce',
    andres: '50 años; a las once y media de la noche llama a su madre en Ciudad de México, donde son las cuatro y media de la tarde, y a su hijo Diego en Sídney, donde ya son las nueve y media de la mañana del 1 de enero de 2027',
    ramona: '70 años; quiere tirar un cubo de agua desde la azotea para echar lo malo del año, pero abajo, en la plaza, hay miles de personas',
    campanadas: 'a las doce menos un minuto todos suben al escenario de la azotea; con las doce campanadas de la Rosario se come una uva por campanada; después hay fuegos artificiales sobre la torre que forman «2027», y el año viejo se quema a las doce y cinco',
  },
};

// The night follows the circles' own times: the clock shows the latest circle
// played (21:00 with nothing played, 00:00 when the twelve chimes ring), so it
// never goes back and every circle's text agrees with the hour on the HUD.
const minutesOf = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const START = NIGHT.start[0] * 60 + NIGHT.start[1];
const LAST = minutesOf(STORY.at(-2).at);
export const FINAL_ID = STORY.at(-1).id;
export const sceneTime = (id) => STORY.find((s) => s.id === id)?.at ?? null;
const hhmm = (minutes) => `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
function lateness(done) {
  const list = Array.isArray(done) ? done : [];
  return list.reduce((m, id) => { const at = sceneTime(id); return at && id !== FINAL_ID ? Math.max(m, minutesOf(at)) : m; }, START);
}
export function nightClock(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return NIGHT.midnight;
  return hhmm(lateness(list));
}
// What is left of 2026 at a clock time, for the countdown under the HUD clock.
export function countdown(clock) {
  const m = minutesOf(clock);
  if (m < 12 * 60) return { h: 0, m: 0, over: true };
  const left = 24 * 60 - m;
  return { h: Math.floor(left / 60), m: left % 60, over: false };
}
// 0 at nine, 1 the last circle before the chimes, 2 the new year: the square
// below fills up and the rooftop gets busier as the night goes on.
export function nightPhase(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return 2;
  return Math.max(0, Math.min(1, (lateness(list) - START) / (LAST - START)));
}
// The tower clock stopped at 20:47 and only runs again after the first circle.
export const clockRuns = (done) => Array.isArray(done) && done.includes('reloj');

// The wall of wishes. Every answer of every circle before the chimes pins a
// paper on the old washing lines of the rooftop, and at midnight the wall is
// read from the stage. Three papers per circle, one per answer (A, B, C), with
// English for A0.
const n = (es, en) => ({ es, en });
export const MURO = {
  reloj: [
    n('Alguien sostuvo la linterna y Don Ezequiel cambió el pasador: el reloj volvió a andar.', 'Someone held the torch and Don Ezequiel changed the pin: the clock ran again.'),
    n('Sara, la aprendiz, subió los 112 escalones con la pieza, y el maestro la dejó arreglar el reloj.', 'Sara, the apprentice, climbed the 112 steps with the part, and the master let her fix the clock.'),
    n('Don Ezequiel contó su primera Nochevieja en la torre, en 1979, mientras el reloj volvía a andar.', 'Don Ezequiel told about his first New Year’s Eve in the tower, in 1979, while the clock started again.'),
  ],
  uvas: [
    n('Cada vecino trajo uvas de su casa, y sobraron.', 'Every neighbour brought grapes from home, and there were some left over.'),
    n('Félix vendió sus últimas uvas a mitad de precio: «Para que el año empiece dulce».', 'Félix sold his last grapes at half price: «So the year starts sweet».'),
    n('Para los que no tienen uvas, hay doce gajos de mandarina: la tradición también se adapta.', 'For those without grapes there are twelve mandarin segments: tradition adapts too.'),
  ],
  barrer: [
    n('Don Lisandro barrió el portal por última vez, y todo el edificio le aplaudió.', 'Don Lisandro swept the doorway for the last time, and the whole building applauded him.'),
    n('Don Lisandro le dio la escoba a otra persona: «Ahora barres tú la mala suerte».', 'Don Lisandro gave the broom to someone else: «Now you sweep out the bad luck».'),
    n('Los vecinos firmaron una tarjeta para Don Lisandro: treinta y un años en una sola página.', 'The neighbours signed a card for Don Lisandro: thirty-one years on a single page.'),
  ],
  maleta: [
    n('Yesenia dio la vuelta a la manzana con la maleta de su abuela, rueda rota incluida.', 'Yesenia went round the block with her grandmother’s suitcase, broken wheel and all.'),
    n('Yesenia y medio portal dieron la vuelta a la manzana con maletas: este año viaja todo el edificio.', 'Yesenia and half the doorway went round the block with suitcases: this year the whole building travels.'),
    n('Yesenia llamó a su madre mientras corría: «Mamá, ya voy para allá».', 'Yesenia called her mother while she ran: «Mum, I’m on my way».'),
  ],
  enfermera: [
    n('La azotea guardó doce uvas para Rocío, peladas y sin pepitas, en un vaso con su nombre.', 'The rooftop kept twelve grapes for Rocío, peeled and seedless, in a cup with her name.'),
    n('Rocío comerá las uvas con la radio de la ambulancia y la torre delante.', 'Rocío will eat the grapes with the ambulance radio and the tower in front of her.'),
    n('Rocío probó su chipá con alguien que pasaba, y no se sintió tan lejos de Asunción.', 'Rocío shared her chipá with someone passing by, and she did not feel so far from Asunción.'),
  ],
  anioviejo: [
    n('El año viejo lleva ahora bigote de lana: ya no se parece a Don Gregorio.', 'The old year now wears a wool moustache: it no longer looks like Don Gregorio.'),
    n('Don Hernán leyó el testamento del año viejo y la esquina entera se rio.', 'Don Hernán read the old year’s will and the whole corner laughed.'),
    n('Don Hernán invitó a Don Gregorio a ponerle su sombrero al año viejo.', 'Don Hernán invited Don Gregorio to put his hat on the old year.'),
  ],
  lentejas: [
    n('Cincuenta bolsillos llevan tres lentejas: que no falte el pan en 2027.', 'Fifty pockets carry three lentils: may there be bread in 2027.'),
    n('Marcela cosió el bolsillo roto de un vecino con hilo dorado.', 'Marcela sewed up a neighbour’s torn pocket with golden thread.'),
    n('Las lentejas que sobraron serán un guiso el día 1 para todo el edificio.', 'The leftover lentils will be a stew on the 1st for the whole building.'),
  ],
  dj: [
    n('Sin portátil, Tito pidió a cada vecino una canción de su país, y la azotea bailó en doce acentos.', 'Without his laptop, Tito asked every neighbour for a song from their country, and the rooftop danced in twelve accents.'),
    n('Doña Caridad prestó sus discos de vinilo, y sonó un bolero de 1950.', 'Doña Caridad lent her vinyl records, and a bolero from 1950 played.'),
    n('Tito tocó la guitarra y todos cantaron, desafinados y felices.', 'Tito played the guitar and everyone sang, out of tune and happy.'),
  ],
  amarillo: [
    n('Amarillo para la suerte, rojo para el amor: cada uno eligió su color sin discutir.', 'Yellow for luck, red for love: everyone chose their colour without arguing.'),
    n('Lupe y Maite se cambiaron un calzón: suerte hondureña y amor de Monteclaro.', 'Lupe and Maite swapped a pair: Honduran luck and Monteclaro love.'),
    n('Los calzones que sobraron cuelgan del tendedero como banderas de la suerte.', 'The leftover pairs hang on the washing line like flags of luck.'),
  ],
  abuela: [
    n('Doña Caridad contó su Nochevieja de 1950, y alguien la grabó para sus nietos.', 'Doña Caridad told about her New Year’s Eve of 1950, and someone recorded it for her grandchildren.'),
    n('Doña Caridad enseñó a bailar un danzón a quien quiso aprender.', 'Doña Caridad taught a danzón to whoever wanted to learn.'),
    n('Doña Caridad eligió la silla con la mejor vista de la torre, como cada año desde 1971.', 'Doña Caridad chose the chair with the best view of the tower, as every year since 1971.'),
  ],
  vecino: [
    n('Don Gregorio subió a quejarse del ruido y se quedó a comer las uvas.', 'Don Gregorio came up to complain about the noise and stayed to eat the grapes.'),
    n('Don Gregorio trajo la foto de Elvira, y ella también mira la torre esta noche.', 'Don Gregorio brought Elvira’s photo, and she is watching the tower tonight too.'),
    n('La música bajó un poco y Don Gregorio contó un chiste que nadie esperaba.', 'The music went down a little and Don Gregorio told a joke nobody expected.'),
  ],
  deseos: [
    n('Luna escribió tres deseos y uno es secreto.', 'Luna wrote three wishes and one is a secret.'),
    n('Luna escribió un deseo para su abuelo: «Que no esté triste cuando se queme el muñeco».', 'Luna wrote a wish for her grandfather: «That he is not sad when the dummy burns».'),
    n('Luna dibujó sus deseos, porque hay cosas que no caben en palabras.', 'Luna drew her wishes, because some things do not fit in words.'),
  ],
  propositos: [
    n('Ramiro tachó dos propósitos y dejó uno solo: este sí lo cumple.', 'Ramiro crossed out two resolutions and kept just one: this one he will keep.'),
    n('Ramiro escribió un propósito nuevo después de diecisiete años: llamar más a su hermano.', 'Ramiro wrote a new resolution after seventeen years: call his brother more.'),
    n('Ramiro y otra persona se prometieron ir juntos al gimnasio el 2 de enero.', 'Ramiro and someone else promised each other to go to the gym together on 2 January.'),
  ],
  perro: [
    n('Canelo salió de detrás de la lavadora con una manta y una canción.', 'Canelo came out from behind the washing machine with a blanket and a song.'),
    n('Canelo pasará las doce con Marta en el cuarto de la lavadora, con la radio puesta.', 'Canelo will spend midnight with Marta in the laundry room, with the radio on.'),
    n('Los vecinos acordaron no tirar petardos en la azotea: los fuegos, mejor desde lejos.', 'The neighbours agreed not to set off bangers on the rooftop: fireworks are better from far away.'),
  ],
  ex: [
    n('Matías pidió perdón sin pedir nada más, y Valeria le dio las gracias.', 'Matías apologised without asking for anything else, and Valeria thanked him.'),
    n('Valeria dijo lo que nunca dijo en junio, y los dos se quedaron más tranquilos.', 'Valeria said what she never said in June, and both of them felt calmer.'),
    n('Matías y Valeria brindarán en lados distintos de la azotea, y está bien así.', 'Matías and Valeria will toast on different sides of the rooftop, and that is fine.'),
  ],
  husos: [
    n('Diego, desde Sídney, contó cómo es 2027: «Por ahora, igual que 2026, pero con sol».', 'Diego, from Sydney, told what 2027 is like: «So far, the same as 2026, but sunny».'),
    n('La madre de Andrés comió una uva a las cuatro y media de la tarde, por solidaridad.', 'Andrés’s mother ate a grape at half past four in the afternoon, out of solidarity.'),
    n('Andrés puso tres relojes en la mesa: Ciudad de México, Monteclaro y Sídney.', 'Andrés put three clocks on the table: Mexico City, Monteclaro and Sydney.'),
  ],
  cubo: [
    n('Doña Ramona tiró el agua en una maceta: lo malo del año regó un limonero.', 'Doña Ramona threw the water into a flowerpot: the bad of the year watered a lemon tree.'),
    n('Doña Ramona tiró el cubo… vacío, y gritó lo malo del año en voz alta.', 'Doña Ramona threw the bucket… empty, and shouted the bad of the year out loud.'),
    n('Doña Ramona escribió lo malo del año en un papel y lo metió en el cubo.', 'Doña Ramona wrote the bad of the year on a paper and put it in the bucket.'),
  ],
};
export const MURO_IDS = Object.keys(MURO);

// The wall as it stands: the papers you have, in the order you played.
export function wallLines(done, picks) {
  return (Array.isArray(done) ? done : []).filter((id) => MURO[id] && Number.isInteger(picks?.[id])).map((id) => ({ id, line: MURO[id][picks[id]] }));
}

// The farewell at midnight: the toasts and a thank-you from SpanishCue.
export const BRINDIS = [
  n('¡Feliz Año Nuevo!', 'Happy New Year!'),
  n('¡Por un 2027 lleno de conversaciones!', 'To a 2027 full of conversations!'),
  n('¡Próspero año!', 'A prosperous year!'),
  n('Adiós, 2026. Gracias por todo.', 'Goodbye, 2026. Thank you for everything.'),
];
export const GRACIAS = n('Gracias por este 2026, profes y alumnos de SpanishCue. Nos vemos en 2027.', 'Thank you for this 2026, SpanishCue teachers and students. See you in 2027.');
