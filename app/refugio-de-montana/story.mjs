// Refugio Cumbre Blanca · who is who. One winter night in a high-mountain
// refuge of the Andes, at 3150 metres on the (invented) Paso del Cóndor, the
// road between Mendoza and Santiago. At ten past six in the evening an
// avalanche buries the road at the Curva del Diablo, three kilometres below,
// and thirty-five travellers (a whole international bus and five cars) spend
// the night in a refuge with twenty-four beds. The student is the new night
// volunteer, with no gender: «quien hace el turno de noche». The warden, Tina,
// has run the refuge since 1996 and this is her last winter. The snowcat of
// the road service comes up at dawn, at seven. Every answer writes a line in
// the book of the refuge (the old logbook where climbers sign), and at dawn
// Tina reads tonight's page at the door while the snowcat arrives. Every
// character keeps one voice for the whole class (scenes and the listenings of
// every level), taken from app/escucha-3d/voices.json. The 18 white circles
// are listed in the order the night walks them, each with its own time.

export const CAST = {
  tina: { name: 'Tina', full: 'Ernestina «Tina» Gallardo', role: 'Guardiana del refugio desde 1996; es su último invierno', gender: 'f', voice: 'es-CL-CatalinaNeural', country: 'Chile' },
  santi: { name: 'Santi', full: 'Santiago «Santi» Quispe', role: 'Niño de nueve años; su perro Pisco está fuera, en la nieve', gender: 'm', voice: 'es-PE-AlexNeural', country: 'Perú' },
  joaquin: { name: 'Joaquín', full: 'Joaquín Ferrer', role: 'Instructor de esquí; esconde un tobillo hinchado', gender: 'm', voice: 'es-ES-AlvaroNeural', country: 'España' },
  vera: { name: 'Vera', full: 'Vera Ocampo', role: 'Recién casada; luna de miel en la nieve', gender: 'f', voice: 'es-UY-ValentinaNeural', country: 'Uruguay' },
  bruno: { name: 'Bruno', full: 'Bruno Ledesma', role: 'Recién casado; olvidó las cadenas del coche', gender: 'm', voice: 'es-AR-TomasNeural', country: 'Argentina' },
  lucia: { name: 'Lucía', full: 'Lucía Benítez', role: 'Ve la nieve por primera vez, en chancletas', gender: 'f', voice: 'es-PR-KarinaNeural', country: 'Puerto Rico' },
  wilson: { name: 'Wilson', full: 'Wilson Arce', role: 'Cocinero del refugio; se acaba el gas', gender: 'm', voice: 'es-EC-LuisNeural', country: 'Ecuador' },
  rosa: { name: 'Rosa', full: 'Doña Rosa Mamani', role: 'Abuela de 80 años con la única comida buena', gender: 'f', voice: 'es-BO-SofiaNeural', country: 'Bolivia' },
  gonzalo: { name: 'Gonzalo', full: 'Gonzalo Rueda', role: 'Influencer de viajes sin cobertura', gender: 'm', voice: 'es-CO-GonzaloNeural', country: 'Colombia' },
  rodolfo: { name: 'Rodolfo', full: 'Rodolfo Bravo', role: 'Montañista que cuenta cumbres que no hizo', gender: 'm', voice: 'es-MX-JorgeNeural', country: 'México' },
  evaristo: { name: 'Evaristo', full: 'Don Evaristo Paz', role: 'Campeón de ronquidos de su pueblo', gender: 'm', voice: 'es-PY-MarioNeural', country: 'Paraguay' },
  kevin: { name: 'Kevin', full: 'Kevin Salas', role: 'Dice que es médico; tiene los dedos blancos de frío', gender: 'm', voice: 'es-US-AlonsoNeural', country: 'Estados Unidos' },
  fatima: { name: 'Fátima', full: 'Fátima Ondo', role: 'Enfermera; viaja en el autobús', gender: 'f', voice: 'es-GQ-TeresaNeural', country: 'Guinea Ecuatorial' },
  sofia: { name: 'Sofía', full: 'Doña Sofía Linares', role: 'Viuda que lleva las cenizas de su marido', gender: 'f', voice: 'es-VE-PaolaNeural', country: 'Venezuela' },
  maite: { name: 'Maite', full: 'Maite Zelaya', role: 'Cumple dieciocho años a medianoche', gender: 'f', voice: 'es-HN-KarlaNeural', country: 'Honduras' },
  ramon: { name: 'Ramón', full: 'Ramón Calvo', role: 'Conductor del autobús internacional', gender: 'm', voice: 'es-CR-JuanNeural', country: 'Costa Rica' },
  oscar: { name: 'Óscar', full: 'Don Óscar Menjívar', role: 'Radioaficionado jubilado; lleva la radio esta noche', gender: 'm', voice: 'es-SV-RodrigoNeural', country: 'El Salvador' },
  emilio: { name: 'Emilio', full: 'Emilio Batista', role: 'Empresario que quiere bajar a pie de madrugada', gender: 'm', voice: 'es-DO-EmilioNeural', country: 'República Dominicana' },
  margarita: { name: 'Margarita', full: 'Margarita Solís', role: 'Presentadora del tiempo en la televisión', gender: 'f', voice: 'es-PA-MargaritaNeural', country: 'Panamá' },
};

// The 18 circles: sector, the time each one happens (at) and who is there
// (first = the person you talk to). The night crosses midnight.
export const STORY = [
  { id: 'llegada', at: '18:30', sector: 'La entrada del refugio', cast: ['tina'] },
  { id: 'perro', at: '18:50', sector: 'La terraza', cast: ['santi'] },
  { id: 'tobillo', at: '19:10', sector: 'El cuarto de las botas', cast: ['joaquin'] },
  { id: 'lunamiel', at: '19:35', sector: 'El comedor, la mesa de la ventana', cast: ['vera', 'bruno'] },
  { id: 'nieve', at: '20:00', sector: 'La leñera', cast: ['lucia'] },
  { id: 'cocina', at: '20:15', sector: 'La cocina', cast: ['wilson'] },
  { id: 'olla', at: '20:45', sector: 'Las literas pequeñas', cast: ['rosa'] },
  { id: 'senal', at: '21:15', sector: 'El mirador', cast: ['gonzalo'] },
  { id: 'cumbres', at: '21:45', sector: 'El comedor, junto a la estufa', cast: ['rodolfo'] },
  { id: 'ronquidos', at: '22:20', sector: 'Las literas grandes', cast: ['evaristo'] },
  { id: 'dedos', at: '22:50', sector: 'El cuarto de secado', cast: ['kevin', 'fatima'] },
  { id: 'cenizas', at: '23:25', sector: 'La capilla de la despensa', cast: ['sofia'] },
  { id: 'cumple', at: '00:00', sector: 'El comedor, la mesa larga', cast: ['maite'] },
  { id: 'conductor', at: '00:40', sector: 'La carretera, junto al autobús', cast: ['ramon'] },
  { id: 'lista', at: '01:30', sector: 'El rincón de la radio', cast: ['oscar'] },
  { id: 'bajar', at: '03:00', sector: 'El comienzo del sendero', cast: ['emilio'] },
  { id: 'pronostico', at: '05:30', sector: 'La estación meteorológica', cast: ['margarita'] },
  { id: 'amanecer', at: '07:00', sector: 'La pista de la máquina', cast: ['tina', 'wilson'] },
];
export const STORY_IDS = STORY.map((s) => s.id);
export const castByName = (name) => Object.entries(CAST).find(([, c]) => c.name === name)?.[0] ?? null;

export const LEVEL_IDS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
// Words of situation + dialogue + question for each level (A0 counts the Spanish half).
export const SCENE_WORDS = { A0: [20, 75], A1: [35, 100], A2: [55, 135], B1: [75, 170], B2: [95, 205], C1: [110, 240], C2: [125, 275] };
// What the white circle can show after a choice: the person's face changes.
export const MOODS = ['neutral', 'smile', 'love', 'sad', 'scared', 'angry', 'surprised', 'worried', 'pain', 'tipsy', 'sleepy', 'smitten', 'laugh', 'terror', 'furious'];

// One table of facts, so that no level and no listening contradicts another.
// Read as a story: the bus and five cars stop at the avalanche, turn round and
// come back up to park by the road below the refuge; twenty-four beds,
// thirty-five people, one night.
export const NIGHT = {
  refugio: 'Refugio Cumbre Blanca',
  paso: 'el Paso del Cóndor',
  altitude: 3150,
  built: 1958,
  start: [18, 30],
  avalanche: '18:10',
  dawn: '07:00',
  people: 35,
  bus: 29, // 28 passengers and Ramón, from Santiago to Mendoza
  cars: 5,
  beds: 24,
  below: 3, // km from the refuge down to the avalanche
  facts: {
    refugio: 'Refugio Cumbre Blanca, a 3150 metros, en el Paso del Cóndor de la cordillera de los Andes, en la ruta entre Mendoza y Santiago; lo construyó el club andino en 1958; tiene veinticuatro camas: dieciséis en las literas grandes y ocho en las literas pequeñas',
    alud: 'a las seis y diez de la tarde un alud tapa la carretera en la Curva del Diablo, tres kilómetros más abajo; es la única carretera',
    gente: 'treinta y cinco personas pasan la noche en el refugio: las veintinueve del autobús internacional (veintiocho pasajeros y el conductor) y seis de cinco coches; hay veinticuatro camas, así que once duermen en colchonetas en el comedor',
    maquina: 'la máquina pisanieves de Vialidad sube a las siete de la mañana, al amanecer; en el primer viaje lleva a veinte personas y en el segundo, a las ocho y media, a las otras quince',
    frio: 'a medianoche hay catorce grados bajo cero fuera; nieva desde las siete de la tarde hasta las seis de la mañana; hacia las cinco el viento gira al norte y el cielo se despeja antes del amanecer',
    tina: '61 años; de Valparaíso; guardiana del refugio desde 1996 (llegó para sustituir un mes a un guardián herido), treinta inviernos; este es su último invierno: se jubila en septiembre y en primavera llega una guardiana de Bariloche',
    santi: '9 años; de Lima; viaja en el autobús con su padre, Hugo, que se ha mudado a Mendoza (sus padres se separan); su perro Pisco, un perro mestizo de montaña, salta del autobús y se queda fuera, en la nieve',
    joaquin: '27 años; de Madrid; instructor de esquí, su primer contrato en el centro de esquí Las Lajas, que empezaba mañana; se torció el tobillo al empujar un coche',
    lunamiel: 'Vera (29, fisioterapeuta de Montevideo) y Bruno (31, de una familia de esquiadores de Bariloche) se casaron el sábado pasado, hace una semana; luna de miel en la nieve; Bruno olvidó las cadenas del coche en el garaje; Vera quería ir a la playa',
    lucia: '34 años; de San Juan, Puerto Rico; ve la nieve por primera vez; lleva chanclas',
    wilson: '58 años; cocinero del refugio desde hace veintidós inviernos; antes fue jefe de cocina de un hotel de lujo en Quito durante once años; se jubila dentro de dos años; a las ocho y cuarto se acaba el gas y cocina en la estufa de leña; tenía la cena preparada para doce personas',
    rosa: '80 años; de La Paz; ocho hijos; lleva cuarenta salteñas y su olla para el cumpleaños cincuenta de su hijo Rubén, el domingo en Mendoza; no lo ve desde su boda, hace doce años',
    gonzalo: '26 años; de Colombia; influencer de viajes con cuarenta y un seguidores de verdad (uno es su madre), aunque dice que tiene cien mil; sube al mirador a buscar cobertura',
    rodolfo: '58 años; dice que subió el Aconcagua once veces; la verdad: lo intentó tres veces (2009, 2014 y 2018) y siempre volvió en el primer campamento por el mal de altura; su padre, hidrólogo y montañista, sí subía cumbres',
    evaristo: '81 años; de Villarrica, Paraguay; ganó el concurso de ronquidos de la parroquia en 1998 (lo inscribió su mujer, Ña Clarita, casada con él desde hace cuarenta y dos años); lleva la medalla en la mochila; toma pastillas para el corazón y solo le quedan hasta mañana',
    kevin: '35 años; de Texas; estuvo casi dos horas en la terraza grabando la nevada con la linterna, sin guantes; dice que es médico, pero es veterinario de caballos en un rancho',
    fatima: '40 años; enfermera de Malabo (isla de Bioko); trabajó diez años en Malabo y ahora trabaja en un hospital de Buenos Aires; está de vacaciones obligatorias',
    sofia: '66 años; venezolana; lleva las cenizas de su marido, Aníbal, muerto en marzo, para echarlas en el paso; Aníbal odiaba el frío: en 1987 perdió una apuesta con ella y nunca subió',
    maite: 'cumple dieciocho años a medianoche; es de Tegucigalpa; viaja sola a Mendoza, donde su madre le ha preparado una fiesta con cien invitados',
    ramon: '55 años; conductor del autobús desde hace veinticinco años; costarricense que vive en Chile; frenó a cincuenta metros del alud; casado con Rosario desde hace treinta años',
    oscar: '69 años; radioaficionado jubilado de San Salvador; habla por radio con la base de rescate desde el rincón de la radio',
    emilio: '50 años; empresario de Santo Domingo; tiene la firma de un contrato a las nueve de la mañana en Mendoza; a las tres de la mañana quiere bajar a pie catorce kilómetros (a los tres está el alud)',
    margarita: '44 años; presenta el tiempo en la televisión de Panamá desde hace quince años; de vacaciones; anuncia que hacia las cinco el viento gira al norte y la nieve para',
  },
};

// The night follows the circles' own times: the clock shows the latest circle
// played (18:30 with nothing played, 07:00 when the snowcat arrives), so it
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
  if (list.includes(FINAL_ID)) return NIGHT.dawn;
  const minutes = lateness(list);
  const h = Math.floor(minutes / 60) % 24;
  return `${String(h).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}
// 0 the blue dusk after the avalanche, 1 the dark of the night (the last
// circle before dawn), 2 the dawn and the snowcat.
export function nightPhase(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return 2;
  return Math.max(0, Math.min(1, (lateness(list) - START) / (LAST - START)));
}
// It snows from seven in the evening until six in the morning.
export function snowing(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return false;
  const m = lateness(list);
  return m >= 19 * 60 && m < minutesOf('06:00');
}

// The book of the refuge. Every answer of every circle before dawn writes one
// line on tonight's page, and at seven Tina reads it at the door. Three lines
// per circle, one per answer (A, B, C), with English for A0.
const n = (es, en) => ({ es, en });
export const LIBRO = {
  llegada: [
    n('Tina repartió veinticuatro camas entre treinta y cinco personas, y nadie protestó.', 'Tina shared twenty-four beds among thirty-five people, and nobody complained.'),
    n('Las once colchonetas del comedor fueron para los más jóvenes, por sorteo.', 'The eleven mats in the dining room went to the youngest, by lottery.'),
    n('Tina contó que es su último invierno, y el refugio entero aplaudió.', 'Tina said it is her last winter, and the whole refuge applauded.'),
  ],
  perro: [
    n('Pisco entró por la puerta de la cocina, cubierto de nieve y muy contento.', 'Pisco came in through the kitchen door, covered in snow and very happy.'),
    n('Santi llamó a Pisco con su silbido especial, y el perro volvió en dos minutos.', 'Santi called Pisco with his special whistle, and the dog came back in two minutes.'),
    n('Pisco durmió fuera, en la nieve, feliz; Santi lo miró toda la noche por la ventana.', 'Pisco slept outside in the snow, happy; Santi watched him all night through the window.'),
  ],
  tobillo: [
    n('Joaquín confesó que tiene el tobillo hinchado y se dejó poner hielo, que aquí sobra.', 'Joaquín admitted his ankle is swollen and let them put ice on it, of which there is plenty here.'),
    n('Joaquín enseñó a tres pasajeros a vendar un tobillo, usando el suyo.', 'Joaquín taught three passengers to bandage an ankle, using his own.'),
    n('Joaquín llamó a su jefe por la radio de Don Óscar y le contó la verdad: hoy no es un héroe.', 'Joaquín called his boss on Don Óscar’s radio and told him the truth: today he is not a hero.'),
  ],
  lunamiel: [
    n('Vera y Bruno dejaron de discutir por las cadenas y jugaron a las cartas.', 'Vera and Bruno stopped arguing about the chains and played cards.'),
    n('Vera y Bruno confesaron que los dos odian la nieve; la próxima luna de miel será en la playa.', 'Vera and Bruno confessed that they both hate snow; the next honeymoon will be at the beach.'),
    n('Los recién casados escribieron en una servilleta sus primeras reglas de matrimonio.', 'The newlyweds wrote their first rules of marriage on a napkin.'),
  ],
  nieve: [
    n('Lucía hizo su primer muñeco de nieve, con unas botas prestadas y sin chancletas.', 'Lucía made her first snowman, with borrowed boots and no flip-flops.'),
    n('Lucía tocó la nieve con las manos y gritó de alegría en medio de la noche.', 'Lucía touched the snow with her hands and shouted with joy in the middle of the night.'),
    n('Lucía guardó un poco de nieve en un frasco para llevarla a Puerto Rico.', 'Lucía kept a little snow in a jar to take it to Puerto Rico.'),
  ],
  cocina: [
    n('Sin gas, Wilson cocinó un guiso para treinta y cinco en la estufa de leña.', 'Without gas, Wilson cooked a stew for thirty-five on the wood stove.'),
    n('Diez pasajeros pelaron papas con Wilson, y la cocina se llenó de canciones.', 'Ten passengers peeled potatoes with Wilson, and the kitchen filled with songs.'),
    n('Wilson preparó el plato estrella de su hotel de Quito por primera vez en veintidós inviernos.', 'Wilson cooked the signature dish of his Quito hotel for the first time in twenty-two winters.'),
  ],
  olla: [
    n('Doña Rosa compartió la sopa de maní, y guardó las salteñas para Rubén.', 'Doña Rosa shared the peanut soup, and kept the salteñas for Rubén.'),
    n('Doña Rosa dio una salteña a cada persona que le contó algo de su madre.', 'Doña Rosa gave a salteña to everyone who told her something about their mother.'),
    n('Doña Rosa grabó un mensaje para Rubén: «Llego tarde, pero llego».', 'Doña Rosa recorded a message for Rubén: «I am late, but I am coming».'),
  ],
  senal: [
    n('Gonzalo bajó del mirador antes de congelarse y escribió un diario en papel.', 'Gonzalo came down from the lookout before he froze and wrote a diary on paper.'),
    n('Gonzalo grabó un vídeo sincero para sus cuarenta y un seguidores, sin filtros.', 'Gonzalo recorded an honest video for his forty-one followers, with no filters.'),
    n('Gonzalo apagó el teléfono y miró caer la nieve en silencio, por primera vez sin cámara.', 'Gonzalo switched off his phone and watched the snow fall in silence, for once without a camera.'),
  ],
  cumbres: [
    n('Rodolfo confesó que nunca llegó a la cumbre, y su historia de cocinero fue la mejor.', 'Rodolfo confessed that he never reached the summit, and his story as a cook was the best.'),
    n('Rodolfo siguió contando cumbres, y todos fingieron creerle con mucho cariño.', 'Rodolfo went on telling about summits, and everyone pretended to believe him very kindly.'),
    n('Rodolfo enseñó a todos a hacer el café del campamento base del Aconcagua.', 'Rodolfo taught everyone to make the base camp coffee of Aconcagua.'),
  ],
  ronquidos: [
    n('Don Evaristo durmió solo en el cuarto de las botas, con su medalla.', 'Don Evaristo slept alone in the boot room, with his medal.'),
    n('Dieciséis personas durmieron con tapones de cera, y Don Evaristo ganó otra vez.', 'Sixteen people slept with wax earplugs, and Don Evaristo won again.'),
    n('Don Evaristo pasó la noche en vela en la cocina, jugando a las cartas con Wilson.', 'Don Evaristo spent the night awake in the kitchen, playing cards with Wilson.'),
  ],
  dedos: [
    n('Kevin dejó que Fátima le curara los dedos y confesó que es veterinario.', 'Kevin let Fátima treat his fingers and confessed that he is a vet.'),
    n('Kevin metió las manos en agua tibia, despacio, como le dijo Fátima.', 'Kevin put his hands in lukewarm water, slowly, as Fátima told him.'),
    n('Kevin y Fátima organizaron un turno para revisar los pies y las manos de todos.', 'Kevin and Fátima set up a rota to check everyone’s hands and feet.'),
  ],
  cenizas: [
    n('Doña Sofía echó las cenizas de Aníbal al viento del paso, y se rió.', 'Doña Sofía threw Aníbal’s ashes into the wind of the pass, and laughed.'),
    n('Doña Sofía decidió llevar a Aníbal a la playa: él odiaba el frío.', 'Doña Sofía decided to take Aníbal to the beach: he hated the cold.'),
    n('Doña Sofía contó la apuesta de 1987, y la capilla se llenó de risas.', 'Doña Sofía told the story of the 1987 bet, and the chapel filled with laughter.'),
  ],
  cumple: [
    n('A medianoche, treinta y cuatro desconocidos cantaron «Cumpleaños feliz» a Maite.', 'At midnight, thirty-four strangers sang «Happy Birthday» to Maite.'),
    n('Maite apagó una vela en un pan con dulce de leche, y pidió un deseo en voz baja.', 'Maite blew out a candle on bread with dulce de leche, and made a wish quietly.'),
    n('Maite recibió treinta y cuatro consejos para su vida adulta, escritos en servilletas.', 'Maite received thirty-four pieces of advice for her adult life, written on napkins.'),
  ],
  conductor: [
    n('Ramón dejó de culparse: frenó a tiempo y salvó a veintiocho personas.', 'Ramón stopped blaming himself: he braked in time and saved twenty-eight people.'),
    n('Ramón y los pasajeros limpiaron la nieve del autobús, juntos y cantando.', 'Ramón and the passengers cleared the snow off the bus, together and singing.'),
    n('Ramón llamó a su esposa por la radio y le dijo que está bien.', 'Ramón called his wife on the radio and told her he is fine.'),
  ],
  lista: [
    n('Don Óscar hizo la lista del primer viaje: niños, mayores y enfermos primero.', 'Don Óscar made the list for the first trip: children, older people and the sick first.'),
    n('Don Óscar puso a Don Evaristo el primero de la lista, por sus pastillas del corazón.', 'Don Óscar put Don Evaristo first on the list, because of his heart pills.'),
    n('La lista del primer viaje se hizo por sorteo, y Don Óscar leyó los nombres por la radio.', 'The list for the first trip was made by lottery, and Don Óscar read the names on the radio.'),
  ],
  bajar: [
    n('Emilio no bajó a pie: se quedó y escribió un correo para la reunión de las nueve.', 'Emilio did not walk down: he stayed and wrote an email for the nine o’clock meeting.'),
    n('Emilio confesó que es la primera noche en veinte años sin trabajar, y le gustó.', 'Emilio confessed it is his first night in twenty years without working, and he liked it.'),
    n('Emilio se quedó a ver el amanecer, la primera vez desde que era niño.', 'Emilio stayed to watch the dawn, the first time since he was a child.'),
  ],
  pronostico: [
    n('Margarita acertó: el viento giró al norte, y antes de las seis dejó de nevar.', 'Margarita was right: the wind turned north, and before six it stopped snowing.'),
    n('Margarita dio el pronóstico más sincero de su vida: «No lo sé, pero mira el cielo».', 'Margarita gave the most honest forecast of her life: «I don’t know, but look at the sky».'),
    n('Margarita enseñó a los niños a leer las nubes y el viento sin teléfono.', 'Margarita taught the children to read the clouds and the wind without a phone.'),
  ],
};
export const LIBRO_IDS = Object.keys(LIBRO);

// Tonight's page of the book: the lines you have, in the order you played.
export function bookLines(done, picks) {
  return (Array.isArray(done) ? done : []).filter((id) => LIBRO[id] && Number.isInteger(picks?.[id])).map((id) => ({ id, line: LIBRO[id][picks[id]] }));
}
