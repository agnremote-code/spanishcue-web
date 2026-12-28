// Almacenes Ferrer · who is who. The first morning of the January sales, the
// 7th of January, in Valdeluz, an (invented) old city on the río Albar, in its
// great department store: Almacenes Ferrer, opened in 1924, five floors round
// an atrium with brass escalators, art-deco balconies and a stained-glass
// dome, and the Café Mirador on the roof. The staff come in at nine, the doors
// open at ten and the morning shift ends at two. The student helps at the
// customer-service desk for the morning, with no gender: «la persona que
// ayuda hoy en atención al cliente». Begoña, the floor manager, keeps the
// morning going; at two, under the dome, she reads the page of the desk's
// incident book to the morning shift. Every answer writes one line on that
// page. Every character keeps one voice for the whole class (scenes and the
// listenings of every level), taken from app/escucha-3d/voices.json. The 18
// white circles are listed in the order the morning walks them, each with its
// own time and its own floor.

export const CAST = {
  begona: { name: 'Begoña', full: 'Begoña Ortiz', role: 'Jefa de planta; hoy son sus primeras rebajas al mando', gender: 'f', voice: 'es-ES-ElviraNeural', country: 'España' },
  anselmo: { name: 'Anselmo', full: 'Don Anselmo Robles', role: 'El primero de la cola desde las seis; viene por un televisor', gender: 'm', voice: 'es-CU-ManuelNeural', country: 'Cuba' },
  ramiro: { name: 'Ramiro', full: 'Ramiro Quesada', role: 'Vigilante de la puerta; conoce a cada cliente por su nombre', gender: 'm', voice: 'es-MX-JorgeNeural', country: 'México' },
  lucia: { name: 'Lucía', full: 'Lucía Arce', role: 'Una clienta que saluda a Ramiro como a un viejo amigo', gender: 'f', voice: 'es-AR-ElenaNeural', country: 'Argentina' },
  engracia: { name: 'Engracia', full: 'Doña Engracia Molina', role: 'Clienta de ochenta y seis años; solo viene por el café de la azotea', gender: 'f', voice: 'es-CO-SalomeNeural', country: 'Colombia' },
  joel: { name: 'Joel', full: 'Joel Ibarra', role: 'Camarero del Café Mirador; la empresa nueva cambió la carta', gender: 'm', voice: 'es-PR-VictorNeural', country: 'Puerto Rico' },
  fermin: { name: 'Fermín', full: 'Don Fermín Lozano', role: 'Trae unos zapatos de 1987 que nunca se puso', gender: 'm', voice: 'es-PY-MarioNeural', country: 'Paraguay' },
  maite: { name: 'Maite', full: 'Maite Goikoetxea', role: 'Clienta con catorce bolsas a las once menos cuarto', gender: 'f', voice: 'es-ES-XimenaNeural', country: 'España' },
  marisa: { name: 'Marisa', full: 'Marisa Calvo', role: 'Tira de una manga del último abrigo verde', gender: 'f', voice: 'es-MX-DaliaNeural', country: 'México' },
  paloma: { name: 'Paloma', full: 'Paloma Rey', role: 'Tira de la otra manga del último abrigo verde', gender: 'f', voice: 'es-CL-CatalinaNeural', country: 'Chile' },
  jacinto: { name: 'Jacinto', full: 'Jacinto Ferreiro', role: 'No sale del probador: mañana tiene una entrevista de trabajo', gender: 'm', voice: 'es-CL-LorenzoNeural', country: 'Chile' },
  pilar: { name: 'Pilar', full: 'Pilar Hidalgo', role: 'Dependienta de moda hombre; hoy es su último día', gender: 'f', voice: 'es-CR-MariaNeural', country: 'Costa Rica' },
  hugo: { name: 'Hugo', full: 'Hugo Salas', role: 'Adolescente que quiere devolver el jersey que le regaló su madre', gender: 'm', voice: 'es-PE-AlexNeural', country: 'Perú' },
  gonzalo: { name: 'Gonzalo', full: 'Gonzalo Pardo', role: 'Devuelve un regalo de Reyes que en secreto le encanta', gender: 'm', voice: 'es-CO-GonzaloNeural', country: 'Colombia' },
  nerea: { name: 'Nerea', full: 'Nerea Lasa', role: 'Elige un sofá con su novio; en realidad deciden otra cosa', gender: 'f', voice: 'es-UY-ValentinaNeural', country: 'Uruguay' },
  andres: { name: 'Andrés', full: 'Andrés Brito', role: 'El novio de Nerea; mide el sofá con mucho cuidado', gender: 'm', voice: 'es-UY-MateoNeural', country: 'Uruguay' },
  vera: { name: 'Vera', full: 'Vera Sotomayor', role: 'Influencer; graba un vídeo de compras de rebajas', gender: 'f', voice: 'es-VE-PaolaNeural', country: 'Venezuela' },
  alba: { name: 'Alba', full: 'Alba Castaño', role: 'Niña de seis años; dice que su padre se ha perdido', gender: 'f', voice: 'es-PA-MargaritaNeural', country: 'Panamá' },
  ruben: { name: 'Rubén', full: 'Rubén Castaño', role: 'El padre de Alba; se ha quedado mirando un tren eléctrico', gender: 'm', voice: 'es-PA-RobertoNeural', country: 'Panamá' },
  yolanda: { name: 'Yolanda', full: 'Yolanda Pérez', role: 'Jefa del almacén; tiene trescientas devoluciones que nadie puede vender', gender: 'f', voice: 'es-DO-RamonaNeural', country: 'República Dominicana' },
  teo: { name: 'Teo', full: 'Don Teo Saldívar', role: 'Pianista del atrio en cada primer día de rebajas desde 1975', gender: 'm', voice: 'es-AR-TomasNeural', country: 'Argentina' },
  bruno: { name: 'Bruno', full: 'Bruno Ruiz', role: 'Mozo del almacén; come solo y quiere dejar el trabajo', gender: 'm', voice: 'es-ES-AlvaroNeural', country: 'España' },
};

// The five floors of the store, from the street up.
export const FLOOR_IDS = ['baja', 'primera', 'segunda', 'tercera', 'azotea'];

// The 18 circles: sector, floor, the time each one happens (at) and who is
// there (first = the person you talk to).
export const STORY = [
  { id: 'apertura', at: '09:30', floor: 'baja', sector: 'El escaparate de la puerta principal', cast: ['begona'] },
  { id: 'cola', at: '09:45', floor: 'baja', sector: 'La calle, la cola de la puerta', cast: ['anselmo'] },
  { id: 'puertas', at: '10:00', floor: 'baja', sector: 'La puerta principal', cast: ['ramiro', 'lucia'] },
  { id: 'cafe', at: '10:15', floor: 'azotea', sector: 'El Café Mirador, en la azotea', cast: ['engracia', 'joel'] },
  { id: 'zapatos', at: '10:30', floor: 'baja', sector: 'La zapatería, planta baja', cast: ['fermin'] },
  { id: 'bolsos', at: '10:45', floor: 'baja', sector: 'Bolsos y complementos, planta baja', cast: ['maite'] },
  { id: 'abrigo', at: '11:00', floor: 'primera', sector: 'Moda mujer, primera planta', cast: ['marisa', 'paloma'] },
  { id: 'probador', at: '11:15', floor: 'primera', sector: 'Los probadores, primera planta', cast: ['jacinto'] },
  { id: 'caja', at: '11:30', floor: 'primera', sector: 'Moda hombre, primera planta', cast: ['pilar'] },
  { id: 'jersey', at: '11:45', floor: 'baja', sector: 'La ventanilla de devoluciones', cast: ['hugo'] },
  { id: 'reyes', at: '12:00', floor: 'baja', sector: 'El mostrador de atención al cliente', cast: ['gonzalo'] },
  { id: 'sofa', at: '12:15', floor: 'segunda', sector: 'Hogar y muebles, segunda planta', cast: ['nerea', 'andres'] },
  { id: 'haul', at: '12:30', floor: 'segunda', sector: 'Electrónica, segunda planta', cast: ['vera'] },
  { id: 'juguetes', at: '12:45', floor: 'tercera', sector: 'Juguetes, tercera planta', cast: ['alba', 'ruben'] },
  { id: 'almacen', at: '13:00', floor: 'tercera', sector: 'El almacén, tercera planta', cast: ['yolanda'] },
  { id: 'piano', at: '13:15', floor: 'baja', sector: 'El piano del atrio', cast: ['teo'] },
  { id: 'comedor', at: '13:30', floor: 'tercera', sector: 'El comedor del personal', cast: ['bruno'] },
  { id: 'cierre', at: '14:00', floor: 'baja', sector: 'El atrio, bajo la cúpula', cast: ['begona', 'pilar'] },
];
export const STORY_IDS = STORY.map((s) => s.id);
export const castByName = (name) => Object.entries(CAST).find(([, c]) => c.name === name)?.[0] ?? null;

export const LEVEL_IDS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
// Words of situation + dialogue + question for each level (A0 counts the Spanish half).
export const SCENE_WORDS = { A0: [20, 75], A1: [35, 100], A2: [55, 135], B1: [75, 170], B2: [95, 205], C1: [110, 240], C2: [125, 275] };
// What the white circle can show after a choice: the person's face changes.
export const MOODS = ['neutral', 'smile', 'love', 'sad', 'scared', 'angry', 'surprised', 'worried', 'pain', 'tipsy', 'sleepy', 'smitten', 'laugh', 'terror', 'furious'];

// One table of facts, so that no level and no listening contradicts another.
// Read as a story (premise checked before the levels were written): last
// night the vinyl zero of «HASTA -50 %» fell off the main window, so at half
// past nine the window promises «-5 %» to three hundred people in the queue;
// the only ten cut-price televisions were sold online at one minute past
// midnight, so the man who queued from six cannot buy one in the store (his
// grandson bought one of them for him); a gift receipt allows an exchange or
// a credit voucher, never cash, so the teenager cannot get money back; the
// returned goods that were opened cannot be sold as new, so they are due to
// be destroyed; the store does not close at two: the morning shift ends and
// the afternoon shift takes over.
export const DAY = {
  tienda: 'Almacenes Ferrer',
  ciudad: 'Valdeluz',
  built: 1924,
  floors: 5,
  date: '7 de enero',
  start: [9, 30],
  open: '10:00',
  close: '14:00',
  queue: 300,
  facts: {
    tienda: 'Almacenes Ferrer abrió en 1924 en Valdeluz, ciudad inventada a orillas del río Albar; lo fundó Ramón Ferrer; tiene cinco plantas (planta baja, primera, segunda, tercera y la azotea) alrededor de un atrio con una cúpula de vidrio de colores de 1924, balcones de hierro y escaleras mecánicas de latón de 1958, las primeras de la ciudad',
    horario: 'hoy es el 7 de enero, el día después de Reyes y el primer día de rebajas; el personal entra a las nueve; las puertas abren a las diez; el turno de mañana termina a las dos y entonces llega el turno de tarde (la tienda no cierra a las dos); a las nueve y media hay unas trescientas personas en la cola',
    begona: '57 años; entró en 1994 como dependienta de la zapatería; es jefa de planta desde septiembre y hoy son sus primeras rebajas al mando; no le gustan las multitudes y nunca compra en rebajas; lleva el libro de incidencias de atención al cliente y a las dos lo lee al turno de mañana bajo la cúpula',
    apertura: 'en el escaparate de la puerta principal hay un cartel enorme de letras de vinilo: «REBAJAS HASTA -50 %»; anoche se despegó el cero y ahora dice «HASTA -5 %»; el cero está dentro del escaparate, a los pies de un maniquí',
    anselmo: '71 años; es el primero de la cola desde las seis menos dos minutos; es el primero de la cola en cada primer día de rebajas desde 1979; viene por el televisor de cincuenta y cinco pulgadas a 299 euros (antes 749, un 60 % menos); solo había diez y se vendieron por internet a las doce y un minuto de la noche; uno lo compró su nieto Dani, de diecinueve años, para él, y lo llama a las diez menos cuarto para decírselo; en casa tiene un televisor de 1998',
    ramiro: '61 años; vigilante de la puerta principal desde 1991, treinta y seis años; se sabe el nombre de unos cuatrocientos clientes y lo que compra cada uno; el periódico «El Eco de Valdeluz» publicó en diciembre un artículo sobre él: «El vigilante que se sabe a todos»',
    lucia: 'Lucía Arce (61) fue compañera de colegio de Ramiro y su primera novia en 1981, a los quince años; en 1982 se fue a vivir a Rosario, en Argentina; leyó el artículo por internet y hoy vino a verlo, de visita en casa de su hermana; Ramiro no la reconoce',
    engracia: 'Doña Engracia (86) fue camarera del Café Mirador, en la azotea, de 1958 a 1966; el café abrió en 1958; conoció allí a su marido, Julián, el 7 de enero de 1960, primer día de rebajas; Julián murió en 2020; cada primer día de rebajas sube solo al café y pide chocolate con churros en la mesa siete, junto a la barandilla, frente a la catedral; no compra nada',
    joel: 'Joel (23) es camarero del Café Mirador; desde noviembre lleva el café una empresa nueva que cambió la carta: tostadas de aguacate, zumos verdes y ya no hay churros; Doña Engracia se sabe la receta de los churros del café',
    fermin: 'Don Fermín (79) compró en 1987, en esta zapatería, unos zapatos de charol negros del número cuarenta y uno para una ocasión especial; nunca se los puso; hoy usa un cuarenta y dos; el 6 de febrero se casa con Rosa (77), a la que conoció en la clase de baile del centro de mayores',
    maite: 'Maite (58) lleva catorce bolsas a las once menos cuarto; su hija Irene la llama preocupada por el dinero; Maite hace la compra de rebajas de nueve vecinos mayores de su edificio, en la calle del Olmo, 12: cada uno le da una lista y un sobre con su dinero; lo hace desde hace seis años',
    abrigo: 'Marisa (51) usa la talla 36 y Paloma (51) la 46; las dos tiran del último abrigo verde de lana, de la talla 40, rebajado un 70 %, de 290 a 87 euros; no le queda bien a ninguna; fueron mejores amigas en el colegio San Isidro hasta 1992, cuando Paloma perdió en una fiesta el abrigo verde que Marisa le había prestado y dejaron de hablarse; se reconocen en mitad de la pelea',
    jacinto: 'Jacinto (47) lleva dos años sin trabajo desde que cerró la fábrica de muebles donde trabajaba; mañana a las nueve tiene una entrevista para un puesto en moda hombre de Almacenes Ferrer, el puesto de Pilar; en el probador se prueba un traje de la talla cincuenta; la cremallera del pantalón se ha atascado; ha engordado nueve kilos y le da vergüenza salir',
    pilar: 'Pilar (65) entró en Almacenes Ferrer en 1980, a los diecinueve años; lleva cuarenta y seis años en moda hombre; hoy es su último día antes de jubilarse; dobla las camisas «a la Ferrer», en siete movimientos; hoy han puesto tres cajas de autocobro en moda hombre y una se ha bloqueado con veinte personas en la cola; la voz de la máquina la grabó Pilar en diciembre',
    hugo: 'Hugo (16) quiere devolver un jersey gris con un reno que su madre le regaló ayer por Reyes; costó 45 euros; tiene ticket regalo, que solo permite cambiarlo o recibir un vale, no dinero; quiere el dinero para comprarle un regalo a su madre, que trabaja de enfermera por la noche, porque él no le regaló nada',
    gonzalo: 'Gonzalo (52) es contable; quiere devolver una caja de óleos con caballete de 120 euros que su mujer, Ana, le regaló por Reyes; dice que a su edad no va a ser pintor; anoche pintó tres cuadros hasta las cuatro de la mañana y tiene las fotos en el móvil; el mejor es la vista desde la ventana de su cocina; con ticket hay treinta días para devolver',
    sofa: 'Nerea (32) y Andrés (34) llevan cuatro años juntos; Nerea vive con su madre y Andrés en un piso compartido con dos amigos; miran un sofá gris de tres plazas de 2,40 metros, rebajado de 1.200 a 600 euros; Andrés firmó ayer el contrato de un piso en la calle Cervantes con un salón de cuatro metros y quiere pedirle a Nerea que viva con él',
    vera: 'Vera (24) es influencer, @veracompra, con trescientos diez mil seguidores; graba un vídeo de compras de rebajas en electrónica (unos auriculares de 249 euros y un reloj inteligente); después de grabar devuelve casi todo, pero lo que se queda lo paga con tarjeta de crédito y debe cuatro mil euros; hoy la tarjeta no pasa; quiere grabar otro vídeo, «Lo que no compré»',
    juguetes: 'Alba (6) llega sola al mostrador de juguetes y dice muy tranquila que su padre se ha perdido; su padre, Rubén (38), está delante del tren eléctrico de la tercera planta: es el mismo modelo que le trajeron los Reyes en 1995, cuando tenía siete años; Alba tiene seis y sabe su número de teléfono de memoria',
    yolanda: 'Yolanda (44) es jefa del almacén desde 2008; hay trescientas devoluciones abiertas o sin etiqueta que no se pueden vender como nuevas; la norma dice que se destruyen; el contenedor viene a la una y media; hace tres años Yolanda pidió permiso por escrito para dárselas al albergue Casa Abierta y nadie contestó',
    teo: 'Don Teo (74) toca el piano de cola del atrio, de 1924, en cada primer día de rebajas desde 1975; este año la tienda puso delante del piano una mesa de «TODO A 5 €» y altavoces con música grabada; Teo oye muy poco desde hace dos años: toca de memoria y siente la música por la madera y el suelo',
    bruno: 'Bruno (24) trabaja de mozo en el almacén desde septiembre con el apellido de su madre, Ruiz; en realidad es Bruno Ferrer, bisnieto de Ramón Ferrer, el fundador; su padre, Ignacio Ferrer, el dueño, piensa vender la tienda a una cadena; Bruno entró para ver si valía la pena salvarla; a la una y media come solo en el comedor del personal y esta noche tiene que hablar con su padre',
    cierre: 'a las dos, bajo la cúpula del atrio, Begoña lee la página del libro de incidencias al turno de mañana; es la despedida de Pilar, que sale por la puerta principal por última vez como dependienta; Don Teo toca el piano; llega el turno de tarde',
  },
};

// The morning follows the circles' own times: the clock shows the latest circle
// played (09:30 with nothing played, 14:00 at the change of shift), so it
// never goes back and every circle's text agrees with the hour on the HUD.
const minutesOf = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const START = DAY.start[0] * 60 + DAY.start[1];
const LAST = minutesOf(STORY.at(-2).at);
export const FINAL_ID = STORY.at(-1).id;
export const sceneTime = (id) => STORY.find((s) => s.id === id)?.at ?? null;
export const sceneMinutes = (id) => { const at = sceneTime(id); return at ? minutesOf(at) : null; };
export const sceneFloor = (id) => STORY.find((s) => s.id === id)?.floor ?? null;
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
// 0 the low winter sun of half past nine, 1 the bright light of half past
// one, 2 the change of shift at two.
export function dayPhase(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return 2;
  return Math.max(0, Math.min(1, (lateness(list) - START) / (LAST - START)));
}
// Doors open at ten: before that the people are in the queue outside and
// the floors are empty but for the staff; from ten the store is full, and it
// stays full at two (the afternoon shift takes over a full store).
export function doorsOpen(done) {
  const list = Array.isArray(done) ? done : [];
  return list.includes(FINAL_ID) || lateness(list) >= minutesOf(DAY.open);
}
export function crowdLevel(done) {
  return doorsOpen(done) ? 1 : 0.2;
}

// The incident book of the customer-service desk. Every answer of every
// circle before two writes one line on today's page, and at two Begoña reads
// it under the dome. Three lines per circle, one per answer (A, B, C), with
// English for A0.
const n = (es, en) => ({ es, en });
export const LIBRO = {
  apertura: [
    n('Un cero de papel volvió al escaparate: «HASTA -50 %», escrito a mano.', 'A paper zero went back into the window: «UP TO -50 %», handwritten.'),
    n('El escaparate dijo «-5 %» toda la mañana, y la gente se rió en la cola.', 'The window said «-5 %» all morning, and people in the queue laughed.'),
    n('Begoña salió a la cola y explicó lo del cero en persona, con un megáfono.', 'Begoña went out to the queue and explained about the zero in person, with a megaphone.'),
  ],
  cola: [
    n('Don Anselmo supo que su nieto le compró el televisor a medianoche, y lloró en la cola.', 'Don Anselmo learned that his grandson bought him the TV at midnight, and cried in the queue.'),
    n('Don Anselmo entró el primero, como cada año desde 1979, y no compró nada.', 'Don Anselmo went in first, as every year since 1979, and bought nothing.'),
    n('Don Anselmo repartió el café de su termo con los diez primeros de la cola.', 'Don Anselmo shared the coffee from his thermos with the first ten in the queue.'),
  ],
  puertas: [
    n('Ramiro dijo la verdad: no se acordaba. Lucía se rió y le dijo su nombre.', 'Ramiro told the truth: he did not remember. Lucía laughed and told him her name.'),
    n('Lucía le dio una pista a Ramiro, y él la reconoció a la segunda.', 'Lucía gave Ramiro a clue, and he recognised her at the second try.'),
    n('Ramiro y Lucía quedaron para un café en la azotea a la hora de su descanso.', 'Ramiro and Lucía arranged a coffee on the roof at his break.'),
  ],
  cafe: [
    n('Doña Engracia entró en la cocina del Café Mirador y enseñó a Joel a hacer churros.', 'Doña Engracia went into the kitchen of the Café Mirador and taught Joel to make churros.'),
    n('Joel puso los churros de Doña Engracia en la carta: «Churros de 1958».', 'Joel put Doña Engracia’s churros on the menu: «Churros of 1958».'),
    n('Doña Engracia tomó su chocolate en la mesa siete, y Joel se sentó con ella.', 'Doña Engracia had her hot chocolate at table seven, and Joel sat with her.'),
  ],
  zapatos: [
    n('Don Fermín cambió sus zapatos de 1987 por unos del cuarenta y dos para su boda.', 'Don Fermín exchanged his 1987 shoes for a size forty-two pair for his wedding.'),
    n('Don Fermín se llevó sus zapatos de 1987 a un zapatero para que los ensanchara.', 'Don Fermín took his 1987 shoes to a shoemaker to have them stretched.'),
    n('La zapatería regaló a Don Fermín los cordones nuevos: «Para la ocasión especial».', 'The shoe shop gave Don Fermín the new laces as a present: «For the special occasion».'),
  ],
  bolsos: [
    n('Irene supo por fin para quién eran las catorce bolsas de su madre.', 'Irene finally found out who her mother’s fourteen bags were for.'),
    n('Un carro de la tienda llevó las catorce bolsas de Maite hasta la calle del Olmo.', 'A store trolley took Maite’s fourteen bags to calle del Olmo.'),
    n('Maite tachó la última lista: los nueve vecinos ya tienen lo suyo.', 'Maite crossed off the last list: the nine neighbours have their things.'),
  ],
  abrigo: [
    n('Marisa y Paloma dejaron el abrigo en la percha y se fueron juntas a tomar algo.', 'Marisa and Paloma left the coat on the hanger and went for a drink together.'),
    n('Paloma compró el abrigo verde y se lo regaló a Marisa, con treinta y cinco años de retraso.', 'Paloma bought the green coat and gave it to Marisa, thirty-five years late.'),
    n('El abrigo verde se quedó en el escaparate, con una nota: «Para dos amigas».', 'The green coat stayed in the window, with a note: «For two friends».'),
  ],
  probador: [
    n('Pilar salvó la cremallera de Jacinto con un truco de 1980.', 'Pilar saved Jacinto’s zip with a trick from 1980.'),
    n('Jacinto salió del probador con un traje de su talla y la cabeza alta.', 'Jacinto came out of the fitting room in a suit of his size and with his head held high.'),
    n('Jacinto practicó su entrevista de mañana delante del espejo del probador.', 'Jacinto practised tomorrow’s interview in front of the fitting room mirror.'),
  ],
  caja: [
    n('Pilar cobró a mano a las veinte personas de la cola, con su voz de verdad.', 'Pilar served the twenty people in the queue by hand, with her real voice.'),
    n('Pilar enseñó a los jóvenes a desbloquear la máquina que habla con su voz.', 'Pilar taught the young staff to unlock the machine that speaks with her voice.'),
    n('Pilar dobló la última camisa de su vida «a la Ferrer», delante de todos.', 'Pilar folded the last shirt of her life «the Ferrer way», in front of everyone.'),
  ],
  jersey: [
    n('Hugo cambió el jersey por un vale y le compró a su madre una bufanda.', 'Hugo exchanged the jumper for a voucher and bought his mother a scarf.'),
    n('Hugo se quedó el jersey del reno y escribió una carta para su madre.', 'Hugo kept the reindeer jumper and wrote a letter for his mother.'),
    n('Hugo esperará a su madre a las ocho, al salir del hospital, con el desayuno hecho.', 'Hugo will wait for his mother at eight, when she leaves the hospital, with breakfast ready.'),
  ],
  reyes: [
    n('Gonzalo no devolvió los óleos: compró un lienzo más grande.', 'Gonzalo did not return the oil paints: he bought a bigger canvas.'),
    n('Gonzalo enseñó sus tres cuadros en el mostrador, y la cola aplaudió.', 'Gonzalo showed his three paintings at the desk, and the queue applauded.'),
    n('Gonzalo llamó a Ana para darle las gracias por el regalo que no quería devolver.', 'Gonzalo phoned Ana to thank her for the present he did not want to return.'),
  ],
  sofa: [
    n('Andrés enseñó a Nerea las llaves del piso de la calle Cervantes, junto al sofá gris.', 'Andrés showed Nerea the keys of the flat on calle Cervantes, next to the grey sofa.'),
    n('Nerea y Andrés compraron el sofá gris y lo pagaron a medias.', 'Nerea and Andrés bought the grey sofa and paid half each.'),
    n('Nerea y Andrés no compraron el sofá: primero van a vivir juntos con unos cojines en el suelo.', 'Nerea and Andrés did not buy the sofa: first they will live together with cushions on the floor.'),
  ],
  haul: [
    n('Vera grabó «Lo que no compré» y no se gastó ni un euro.', 'Vera filmed «What I did not buy» and did not spend a single euro.'),
    n('Vera devolvió los auriculares y apagó la cámara durante una hora.', 'Vera returned the headphones and switched off the camera for an hour.'),
    n('Vera contó la verdad de su deuda en directo, y le escribieron miles de personas.', 'Vera told the truth about her debt live, and thousands of people wrote to her.'),
  ],
  juguetes: [
    n('Alba encontró a su padre delante del tren eléctrico de 1995.', 'Alba found her father in front of the 1995 electric train.'),
    n('Rubén y Alba hicieron andar el tren eléctrico juntos, diez minutos.', 'Rubén and Alba ran the electric train together, for ten minutes.'),
    n('Alba llamó a su padre por megafonía: «Rubén Castaño, tu hija te espera».', 'Alba called her father over the loudspeakers: «Rubén Castaño, your daughter is waiting for you».'),
  ],
  almacen: [
    n('Las trescientas devoluciones salieron hacia el albergue Casa Abierta, no hacia el contenedor.', 'The three hundred returns left for the Casa Abierta shelter, not for the container.'),
    n('Yolanda escribió otra vez a la dirección, y esta vez Begoña firmó con ella.', 'Yolanda wrote to the management again, and this time Begoña signed with her.'),
    n('El almacén abrió una mesa de «segunda oportunidad» con las devoluciones a 1 euro.', 'The stockroom opened a «second chance» table with the returns at 1 euro.'),
  ],
  piano: [
    n('La mesa de «TODO A 5 €» se fue al pasillo y Don Teo abrió el piano.', 'The «EVERYTHING AT 5 €» table went to the aisle and Don Teo opened the piano.'),
    n('Los altavoces se apagaron y el atrio escuchó a Don Teo en silencio.', 'The loudspeakers were switched off and the atrium listened to Don Teo in silence.'),
    n('Don Teo tocó descalzo, para sentir mejor la música en el suelo.', 'Don Teo played barefoot, to feel the music better through the floor.'),
  ],
  comedor: [
    n('Bruno dijo su apellido verdadero en el comedor, y nadie dejó de comer con él.', 'Bruno said his real surname in the canteen, and nobody stopped eating with him.'),
    n('Bruno no dejó el trabajo: esta noche habla con su padre.', 'Bruno did not quit: tonight he talks to his father.'),
    n('Bruno escribió una lista de razones para no vender la tienda.', 'Bruno wrote a list of reasons not to sell the store.'),
  ],
};
export const LIBRO_IDS = Object.keys(LIBRO);

// Today's page of the book: the lines you have, in the order you played.
export function bookLines(done, picks) {
  return (Array.isArray(done) ? done : []).filter((id) => LIBRO[id] && Number.isInteger(picks?.[id])).map((id) => ({ id, line: LIBRO[id][picks[id]] }));
}
