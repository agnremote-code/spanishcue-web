// Museo de Valdelira · who is who. One Saturday night in November in
// Valdelira, an (invented) old city on the río Lira, during the Noche de los
// Museos: the great city museum, in the Palacio de Montalbo (1752, a museum
// since 1889), stays open and free from eight in the evening to three in the
// morning, and twelve thousand four hundred people come in. The student is
// the night guide of this edition, with no gender: «quien guía esta noche».
// Inés, the head curator, keeps the night going; at three, when the bronze
// door closes, she reads tonight's page of the visitors' book. Every answer
// writes one line on that page. Every character keeps one voice for the whole
// class (scenes and the listenings of every level), taken from
// app/escucha-3d/voices.json. The 18 white circles are listed in the order
// the night walks them, each with its own time.

export const CAST = {
  ines: { name: 'Inés', full: 'Inés Sarmiento', role: 'Conservadora jefa del museo; esta noche lo dirige todo', gender: 'f', voice: 'es-ES-ElviraNeural', country: 'España' },
  aurelio: { name: 'Aurelio', full: 'Don Aurelio Ávalos', role: 'Jura que la dama de un retrato es su bisabuela', gender: 'm', voice: 'es-MX-JorgeNeural', country: 'México' },
  julia: { name: 'Julia', full: 'Julia Ferrán', role: 'Primera cita; no está de acuerdo con ningún cuadro', gender: 'f', voice: 'es-AR-ElenaNeural', country: 'Argentina' },
  martin: { name: 'Martín', full: 'Martín Riquelme', role: 'Primera cita; tampoco está de acuerdo con ninguno', gender: 'm', voice: 'es-CL-LorenzoNeural', country: 'Chile' },
  mateo: { name: 'Mateo', full: 'Mateo Salinas', role: 'Niño de siete años en la sala de los dinosaurios', gender: 'm', voice: 'es-PE-AlexNeural', country: 'Perú' },
  ramiro: { name: 'Ramiro', full: 'Ramiro Salinas', role: 'El padre de Mateo', gender: 'm', voice: 'es-EC-LuisNeural', country: 'Ecuador' },
  rogelio: { name: 'Rogelio', full: 'Don Rogelio Funes', role: 'Vigilante desde hace treinta años; nunca mira las obras', gender: 'm', voice: 'es-CU-ManuelNeural', country: 'Cuba' },
  valeria: { name: 'Valeria', full: 'Valeria Duarte', role: 'Influencer; solo quiere la foto junto a la escultura', gender: 'f', voice: 'es-CO-SalomeNeural', country: 'Colombia' },
  pilar: { name: 'Pilar', full: 'Doña Pilar Arce', role: 'Donó una caja de música en 1979 y la quiere de vuelta', gender: 'f', voice: 'es-UY-ValentinaNeural', country: 'Uruguay' },
  bruno: { name: 'Bruno', full: 'Bruno Quiroga', role: 'Restaurador; esconde un error en un cuadro', gender: 'm', voice: 'es-AR-TomasNeural', country: 'Argentina' },
  ernesto: { name: 'Ernesto', full: 'Ernesto Lagos', role: 'Pintor; escucha de incógnito lo que dicen de su cuadro', gender: 'm', voice: 'es-VE-SebastianNeural', country: 'Venezuela' },
  fermin: { name: 'Fermín', full: 'Fermín Rojas', role: 'Devuelve algo que se llevó del museo hace treinta y un años', gender: 'm', voice: 'es-BO-MarceloNeural', country: 'Bolivia' },
  gabriel: { name: 'Gabriel', full: 'Gabriel Ortiz', role: 'Quiere pedir matrimonio a medianoche en la azotea', gender: 'm', voice: 'es-PR-VictorNeural', country: 'Puerto Rico' },
  lucia: { name: 'Lucía', full: 'Lucía Medina', role: 'La novia de Gabriel; tiene su propio plan', gender: 'f', voice: 'es-DO-RamonaNeural', country: 'República Dominicana' },
  casimiro: { name: 'Casimiro', full: 'Don Casimiro Peña', role: 'Se quedó dormido y encerrado en la sala de los tapices', gender: 'm', voice: 'es-PY-MarioNeural', country: 'Paraguay' },
  nuria: { name: 'Nuria', full: 'Nuria Ledesma', role: 'Becaria del archivo; ha encontrado una caja en el sótano', gender: 'f', voice: 'es-ES-XimenaNeural', country: 'España' },
  anselmo: { name: 'Anselmo', full: 'Anselmo Ruiz', role: 'Taxista; el visitante número diez mil', gender: 'm', voice: 'es-GT-AndresNeural', country: 'Guatemala' },
  herminia: { name: 'Herminia', full: 'Doña Herminia Cruz', role: 'Profesora de historia jubilada; dice que una pieza es una copia', gender: 'f', voice: 'es-CR-MariaNeural', country: 'Costa Rica' },
  esperanza: { name: 'Esperanza', full: 'Esperanza Mora', role: 'Limpiadora del museo desde hace veinticinco años', gender: 'f', voice: 'es-NI-YolandaNeural', country: 'Nicaragua' },
  carla: { name: 'Carla', full: 'Carla Mora', role: 'Paleontóloga; da la charla de las dos y cuarto', gender: 'f', voice: 'es-GT-MartaNeural', country: 'Guatemala' },
  leopoldo: { name: 'Leopoldo', full: 'Don Leopoldo Iturbe', role: 'Notario jubilado; escribe una queja formal', gender: 'm', voice: 'es-SV-RodrigoNeural', country: 'El Salvador' },
};

// The 18 circles: sector, the time each one happens (at) and who is there
// (first = the person you talk to). The night crosses midnight.
export const STORY = [
  { id: 'apertura', at: '20:00', sector: 'El vestíbulo, junto a la cola', cast: ['ines'] },
  { id: 'bisabuela', at: '20:20', sector: 'La galería de pintura', cast: ['aurelio'] },
  { id: 'cita', at: '20:45', sector: 'La galería de pintura, al fondo', cast: ['julia', 'martin'] },
  { id: 'perdido', at: '21:10', sector: 'La sala de los dinosaurios', cast: ['mateo'] },
  { id: 'vigilante', at: '21:35', sector: 'La sala de antigüedades', cast: ['rogelio'] },
  { id: 'selfie', at: '22:00', sector: 'El patio de las esculturas', cast: ['valeria'] },
  { id: 'donacion', at: '22:25', sector: 'La sala de antigüedades, la vitrina de las donaciones', cast: ['pilar'] },
  { id: 'restaurador', at: '22:50', sector: 'El taller de restauración', cast: ['bruno'] },
  { id: 'pintor', at: '23:15', sector: 'La cafetería', cast: ['ernesto'] },
  { id: 'devolucion', at: '23:40', sector: 'La tienda del museo', cast: ['fermin'] },
  { id: 'azotea', at: '00:00', sector: 'La azotea', cast: ['gabriel', 'lucia'] },
  { id: 'dormido', at: '00:30', sector: 'La sala de los tapices', cast: ['casimiro'] },
  { id: 'almacen', at: '01:00', sector: 'El almacén del sótano', cast: ['nuria'] },
  { id: 'visitante', at: '01:25', sector: 'El vestíbulo, el torniquete', cast: ['anselmo'] },
  { id: 'copia', at: '01:50', sector: 'La sala de antigüedades, la vitrina central', cast: ['herminia'] },
  { id: 'limpiadora', at: '02:15', sector: 'La sala de los dinosaurios, detrás del esqueleto', cast: ['esperanza', 'carla'] },
  { id: 'queja', at: '02:35', sector: 'El guardarropa', cast: ['leopoldo'] },
  { id: 'cierre', at: '03:00', sector: 'La puerta de bronce', cast: ['ines', 'rogelio'] },
];
export const STORY_IDS = STORY.map((s) => s.id);
export const castByName = (name) => Object.entries(CAST).find(([, c]) => c.name === name)?.[0] ?? null;

export const LEVEL_IDS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
// Words of situation + dialogue + question for each level (A0 counts the Spanish half).
export const SCENE_WORDS = { A0: [20, 75], A1: [35, 100], A2: [55, 135], B1: [75, 170], B2: [95, 205], C1: [110, 240], C2: [125, 275] };
// What the white circle can show after a choice: the person's face changes.
export const MOODS = ['neutral', 'smile', 'love', 'sad', 'scared', 'angry', 'surprised', 'worried', 'pain', 'tipsy', 'sleepy', 'smitten', 'laugh', 'terror', 'furious'];

// One table of facts, so that no level and no listening contradicts another.
// Read as a story: the doors open at eight on a queue two kilometres long,
// the visitors come in all night, and at three the last of the twelve
// thousand four hundred go out into the cold under the bronze door.
export const NIGHT = {
  museo: 'Museo de Valdelira',
  ciudad: 'Valdelira',
  palacio: 'el Palacio de Montalbo',
  built: 1752,
  museum: 1889,
  edition: 28,
  start: [20, 0],
  close: '03:00',
  visitors: 12400,
  facts: {
    museo: 'el Museo de Valdelira ocupa el Palacio de Montalbo, construido en 1752; es museo desde 1889; tiene pintura, escultura, antigüedades e historia natural; en el sótano guarda cuarenta y un mil objetos y solo enseña el seis por ciento',
    noche: 'la Noche de los Museos es un sábado de noviembre; es la edición número veintiocho (la primera fue en 1999); la entrada es gratis de las ocho de la tarde a las tres de la mañana; esta noche entran doce mil cuatrocientas personas',
    cola: 'a las ocho la cola mide dos kilómetros y da la vuelta a tres manzanas; el folleto de la noche salió de la imprenta con una errata: «Noche de los Muertos» en vez de «Noche de los Museos»; hay cinco mil folletos',
    ines: '61 años; conservadora jefa desde 2004; trabaja en el museo desde 1993; vino por primera vez en 1973, con ocho años, de excursión con el colegio; se perdió en la sala de los dinosaurios y dibujó el tiranosaurio',
    aurelio: '74 años; de Guadalajara, México; el cuadro es «Retrato de Remedios», pintado en 1898 por Federico Albarrán; su bisabuela, Remedios Ávalos, fue cocinera en casa del pintor y emigró a México en 1902; la ficha del archivo dice «modelo: Remedios, la cocinera de la casa»',
    cita: 'Julia (31, arquitecta) y Martín (33, dentista) se conocieron por una aplicación hace dos semanas; es su primera cita; no están de acuerdo con ningún cuadro; los dos eligieron el museo para parecer cultos, y a los dos les aburren los museos',
    mateo: '7 años; dice que su papá se ha perdido; viene todos los domingos con su abuela Chela y se sabe los nombres de todos los dinosaurios; su padre, Ramiro (38), estaba en la cola de la cafetería',
    rogelio: '64 años; cubano; vigilante del museo desde 1996, treinta años; se jubila en marzo; conoce cada tabla del suelo que cruje, pero nunca ha mirado las obras; la pieza que lo emociona: un caballito de barro de hace dos mil años con la huella del dedo de un niño',
    valeria: '24 años; influencer de moda con trescientos ochenta mil seguidores; quiere la foto junto a «El abrazo», el bronce de Matilde Roca (1931); delante hay una cola de doscientas personas; a las diez y cinco se le acaba la batería y dibuja la escultura en una servilleta',
    pilar: '86 años; de Montevideo, vive en Valdelira desde 1960; en 1979 donó al museo la caja de música de su madre; dentro, detrás del mecanismo, hay una carta de su primer amor, Andrés, que se fue a Buenos Aires en 1958; nunca la leyó',
    bruno: '39 años; restaurador del museo desde hace ocho años; al limpiar el «Bodegón con granadas» (1652) borró una mosca pintada creyendo que era suciedad; la mosca era un trampantojo, la firma secreta del pintor; el cuadro vuelve a la sala a las once y media',
    ernesto: '67 años; pintor de Caracas que vive en Valdelira; su cuadro «Azul número 4» (1988) está en la sala moderna desde 1990; esta noche descubre que lleva treinta y seis años colgado al revés',
    fermin: '47 años; en 1995, con dieciséis años, en una excursión del instituto, se llevó una tesela azul del mosaico romano de las aves; la devuelve envuelta en un calcetín, en la tienda, treinta y un años después',
    azotea: 'Gabriel (34, cocinero) y Lucía (33, piloto de avión) se conocieron en esta azotea hace cinco años, en otra Noche de los Museos; Gabriel quiere pedirle matrimonio a medianoche, con las campanas de la catedral; Lucía también lleva un anillo',
    casimiro: '81 años; relojero jubilado; se quedó dormido a las once y diez en un banco de la sala de los tapices; la sala se cerró a las once y media por exceso de gente; se despierta encerrado a las doce y veinticinco; la llave la tiene Rogelio',
    nuria: '26 años; becaria del archivo desde septiembre; en el almacén del sótano encuentra una caja con dibujos de una excursión escolar de 1973; uno es un tiranosaurio firmado «Inés S., 8 años»',
    anselmo: '52 años; taxista; deja el taxi en la puerta y entra solo para ir al baño; es el visitante número diez mil, a la una y veinticinco; el premio: una cena en el museo con la directora y su foto en el periódico; nunca había entrado en un museo',
    herminia: '70 años; profesora de historia jubilada; dice que la «Cabeza de Valdelira», el busto de mármol de la vitrina central, es una copia; tiene razón: el original se escondió en 1936 y desde 1939 se expone una copia de yeso; el original está en el sótano',
    limpiadora: 'Esperanza (58) limpia el museo desde 2001, veinticinco años, y la sala de los dinosaurios cada noche; su hija Carla (31) es paleontóloga y da la charla de las dos y cuarto en esa sala; Esperanza se esconde detrás del esqueleto porque lleva el uniforme; Carla aprendió los nombres de los huesos con su madre, mientras ella fregaba',
    leopoldo: '77 años; notario jubilado; escribe una queja de cuatro páginas por la cola de dos horas, el ruido y el baño; escribe una queja cada año desde 1999 y siempre termina «volveré el año que viene»; el museo guarda sus veintisiete cartas en una carpeta',
  },
};

// The night follows the circles' own times: the clock shows the latest circle
// played (20:00 with nothing played, 03:00 when the bronze door closes), so it
// never goes back and every circle's text agrees with the hour on the HUD.
// Times after midnight count as the next day.
const minutesOf = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); const t = h * 60 + m; return h < 12 ? t + 1440 : t; };
const START = NIGHT.start[0] * 60 + NIGHT.start[1];
const LAST = minutesOf(STORY.at(-2).at);
export const FINAL_ID = STORY.at(-1).id;
export const sceneTime = (id) => STORY.find((s) => s.id === id)?.at ?? null;
export const sceneMinutes = (id) => { const at = sceneTime(id); return at ? minutesOf(at) : null; };
function lateness(done) {
  const list = Array.isArray(done) ? done : [];
  return list.reduce((m, id) => { const at = sceneTime(id); return at && id !== FINAL_ID ? Math.max(m, minutesOf(at)) : m; }, START);
}
export function nightClock(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return NIGHT.close;
  const minutes = lateness(list);
  const h = Math.floor(minutes / 60) % 24;
  return `${String(h).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}
// 0 the doors open on a full house, 1 the small hours (the last circle before
// closing), 2 the bronze door closes.
export function nightPhase(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return 2;
  return Math.max(0, Math.min(1, (lateness(list) - START) / (LAST - START)));
}
// How many people are inside (and in the queue) as the night goes on: the
// museum fills up until midnight and empties towards three.
export function crowdLevel(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return 0;
  const m = lateness(list);
  if (m <= 24 * 60) return 1;
  return Math.max(0.25, 1 - (m - 24 * 60) / (minutesOf('03:00') - 24 * 60) * 0.75);
}

// The visitors' book. Every answer of every circle before closing writes one
// line on tonight's page, and at three Inés reads it at the bronze door. Three
// lines per circle, one per answer (A, B, C), with English for A0.
const n = (es, en) => ({ es, en });
export const LIBRO = {
  apertura: [
    n('Cinco mil folletos decían «Noche de los Muertos», y la cola entró riéndose.', 'Five thousand leaflets said «Night of the Dead», and the queue came in laughing.'),
    n('Inés corrigió la errata con un rotulador, folleto a folleto, en la puerta.', 'Inés corrected the typo with a marker, leaflet by leaflet, at the door.'),
    n('La errata se volvió un juego: quien encontraba un esqueleto ganaba un caramelo.', 'The typo became a game: whoever found a skeleton won a sweet.'),
  ],
  bisabuela: [
    n('La ficha del archivo dio la razón a Don Aurelio: la dama del retrato se llamaba Remedios.', 'The archive card proved Don Aurelio right: the lady in the portrait was called Remedios.'),
    n('Don Aurelio contó la vida de su bisabuela delante del cuadro, y la sala lo escuchó.', 'Don Aurelio told his great-grandmother’s life in front of the painting, and the room listened.'),
    n('Don Aurelio se hizo una foto con su bisabuela: tienen la misma nariz.', 'Don Aurelio took a photo with his great-grandmother: they have the same nose.'),
  ],
  cita: [
    n('Julia y Martín confesaron que los museos les aburren, y se fueron a la cafetería felices.', 'Julia and Martín admitted that museums bore them, and went off happily to the café.'),
    n('Julia y Martín encontraron por fin un cuadro que odian los dos.', 'Julia and Martín finally found a painting they both hate.'),
    n('Julia y Martín jugaron a inventar la historia de cada cuadro, sin ponerse de acuerdo.', 'Julia and Martín played at inventing the story of each painting, without agreeing.'),
  ],
  perdido: [
    n('Mateo encontró a su papá en la cola de la cafetería, con un café en cada mano.', 'Mateo found his dad in the café queue, with a coffee in each hand.'),
    n('Mateo dio una visita guiada de los dinosaurios mientras buscaban a su papá.', 'Mateo gave a guided tour of the dinosaurs while they looked for his dad.'),
    n('Por los altavoces se oyó: «Ramiro, tu hijo te espera junto al tiranosaurio».', 'Over the loudspeakers: «Ramiro, your son is waiting for you by the tyrannosaurus».'),
  ],
  vigilante: [
    n('Don Rogelio miró una obra por primera vez en treinta años: un caballito de barro.', 'Don Rogelio looked at a work of art for the first time in thirty years: a little clay horse.'),
    n('Don Rogelio contó la historia de las tablas que crujen, y nadie volvió a pisarlas igual.', 'Don Rogelio told the story of the creaking floorboards, and nobody stepped on them the same way again.'),
    n('Don Rogelio eligió la pieza que va a mirar cada día hasta marzo.', 'Don Rogelio chose the piece he will look at every day until March.'),
  ],
  selfie: [
    n('Sin batería, Valeria dibujó «El abrazo» en una servilleta, y le gustó más que una foto.', 'With no battery, Valeria drew «The Embrace» on a napkin, and liked it more than a photo.'),
    n('Valeria hizo la cola de doscientas personas, como todo el mundo, y no se quejó.', 'Valeria queued with two hundred people, like everyone else, and did not complain.'),
    n('Valeria miró la escultura diez minutos sin teléfono, y descubrió el anillo de la mujer.', 'Valeria looked at the sculpture for ten minutes without her phone, and discovered the woman’s ring.'),
  ],
  donacion: [
    n('Doña Pilar leyó la carta de Andrés, sesenta y ocho años tarde, y se rió.', 'Doña Pilar read Andrés’s letter, sixty-eight years late, and laughed.'),
    n('La caja de música se quedó en el museo, y la carta se fue con Doña Pilar.', 'The music box stayed in the museum, and the letter went home with Doña Pilar.'),
    n('Doña Pilar decidió no leer la carta: la caja sonó, y con eso bastó.', 'Doña Pilar decided not to read the letter: the box played, and that was enough.'),
  ],
  restaurador: [
    n('Bruno confesó su error a Inés, y la mosca volvió al bodegón antes de las once y media.', 'Bruno confessed his mistake to Inés, and the fly went back on the still life before half past eleven.'),
    n('Bruno puso una cartela nueva: «Aquí había una mosca. Pregúntenle al restaurador».', 'Bruno put up a new label: «There was a fly here. Ask the restorer».'),
    n('Bruno contó al público cómo se restaura un cuadro, con su error incluido.', 'Bruno explained to the public how a painting is restored, mistake included.'),
  ],
  pintor: [
    n('Ernesto confesó que «Azul número 4» lleva treinta y seis años al revés.', 'Ernesto confessed that «Blue Number 4» has been hanging upside down for thirty-six years.'),
    n('Ernesto decidió dejar el cuadro al revés: así es como el público lo quiere.', 'Ernesto decided to leave the painting upside down: that is how the public loves it.'),
    n('Ernesto se quitó la gorra y habló con quien decía que su cuadro lo pinta un niño.', 'Ernesto took off his cap and talked with the person who said a child could paint his picture.'),
  ],
  devolucion: [
    n('La tesela azul volvió al mosaico de las aves, treinta y un años después.', 'The blue tile went back to the bird mosaic, thirty-one years later.'),
    n('Fermín escribió una carta de perdón para la vitrina, sin firma.', 'Fermín wrote an apology letter for the display case, unsigned.'),
    n('Fermín devolvió la tesela, y el calcetín se quedó en objetos perdidos.', 'Fermín returned the tile, and the sock stayed in lost property.'),
  ],
  azotea: [
    n('A medianoche, en la azotea, Lucía y Gabriel se pidieron matrimonio a la vez.', 'At midnight, on the roof, Lucía and Gabriel proposed to each other at the same time.'),
    n('Gabriel dejó hablar primero a Lucía, y dijo que sí antes de sacar su anillo.', 'Gabriel let Lucía speak first, and said yes before taking out his ring.'),
    n('Lucía y Gabriel decidieron casarse en la Noche de los Museos del año que viene.', 'Lucía and Gabriel decided to get married at next year’s Night of the Museums.'),
  ],
  dormido: [
    n('Don Rogelio abrió la sala de los tapices, y Don Casimiro salió como un rey.', 'Don Rogelio opened the tapestry room, and Don Casimiro came out like a king.'),
    n('Don Casimiro pidió cinco minutos más con los tapices, ya despierto.', 'Don Casimiro asked for five more minutes with the tapestries, now awake.'),
    n('Don Casimiro arregló el reloj parado de la sala mientras esperaba la llave.', 'Don Casimiro fixed the stopped clock in the room while he waited for the key.'),
  ],
  almacen: [
    n('El dibujo del tiranosaurio de 1973 subió del sótano a la sala de los dinosaurios.', 'The 1973 tyrannosaurus drawing came up from the basement to the dinosaur room.'),
    n('Nuria guardó el dibujo en un sobre para dárselo a Inés en privado.', 'Nuria put the drawing in an envelope to give it to Inés in private.'),
    n('Nuria propuso una sala para los dibujos de los niños que visitan el museo.', 'Nuria proposed a room for the drawings of the children who visit the museum.'),
  ],
  visitante: [
    n('Anselmo, el visitante diez mil, aceptó la cena, pero primero fue al baño.', 'Anselmo, visitor ten thousand, accepted the dinner, but first went to the toilet.'),
    n('Anselmo dio su premio a una pareja de la cola y se quedó a ver el museo.', 'Anselmo gave his prize to a couple in the queue and stayed to see the museum.'),
    n('Anselmo llevó en su taxi a tres guías que terminaban el turno, gratis.', 'Anselmo drove three guides finishing their shift in his taxi, for free.'),
  ],
  copia: [
    n('Inés confirmó que Doña Herminia tiene razón: la cabeza de la vitrina es una copia.', 'Inés confirmed that Doña Herminia is right: the head in the display case is a copy.'),
    n('Doña Herminia dio una clase de historia improvisada junto a la vitrina central.', 'Doña Herminia gave an improvised history class next to the central display case.'),
    n('El museo prometió sacar la cabeza original del sótano para la próxima Noche.', 'The museum promised to bring the original head up from the basement for the next Night.'),
  ],
  limpiadora: [
    n('Carla dedicó su charla a su madre, que estaba detrás del esqueleto.', 'Carla dedicated her talk to her mother, who was behind the skeleton.'),
    n('Esperanza se sentó en la primera fila, con el uniforme puesto y muy orgullosa.', 'Esperanza sat in the front row, in her uniform and very proud.'),
    n('Esperanza contestó una pregunta del público que su hija no sabía.', 'Esperanza answered a question from the audience that her daughter did not know.'),
  ],
  queja: [
    n('Don Leopoldo entregó su queja número veintiocho, y terminó: «Volveré el año que viene».', 'Don Leopoldo handed in his twenty-eighth complaint, and ended: «I will be back next year».'),
    n('Don Leopoldo leyó sus veintisiete cartas antiguas y se rió de sí mismo.', 'Don Leopoldo read his twenty-seven old letters and laughed at himself.'),
    n('Don Leopoldo añadió una línea nueva a su queja: una felicitación.', 'Don Leopoldo added a new line to his complaint: a word of praise.'),
  ],
};
export const LIBRO_IDS = Object.keys(LIBRO);

// Tonight's page of the book: the lines you have, in the order you played.
export function bookLines(done, picks) {
  return (Array.isArray(done) ? done : []).filter((id) => LIBRO[id] && Number.isInteger(picks?.[id])).map((id) => ({ id, line: LIBRO[id][picks[id]] }));
}
