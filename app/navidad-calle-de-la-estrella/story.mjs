// Nochebuena en la Calle de la Estrella · who is who. December 24, 2026, from
// six in the evening to midnight, on a magic street of a Hispanic city: every
// Nochebuena the even side of the street (west, left as you walk in) has a
// snowy winter night and the odd side (east, right) a warm summer night, and
// nobody knows why. Each house celebrates Christmas like its family's country.
// At the north end of the street, over the Plaza de la Estrella, hangs the
// Star (since 1951): they say it lights up by itself at midnight if nobody on
// the street spends Nochebuena alone or angry. Last year it stayed dark.
// You walk with the SpanishCue mascot and help Doña Pura, who runs the street,
// get everything ready before midnight. Every answer you give hangs a light
// with one line on the garland of the street, and at midnight the Star reads
// it. Every character keeps one voice for the whole class (scenes and the
// listenings of every level), taken from app/escucha-3d/voices.json. The 18
// white circles are listed in the order the night walks them, each with its
// own time.

export const CAST = {
  pura: { name: 'Pura', full: 'Doña Pura Llorente', role: 'Presidenta de la comisión de la calle; tiene una lista de dieciocho tareas', gender: 'f', voice: 'es-ES-ElviraNeural', country: 'España' },
  julian: { name: 'Julián', full: 'Don Julián Llorente', role: 'Marido de Pura; su décimo de lotería ganó la pedrea', gender: 'm', voice: 'es-ES-AlvaroNeural', country: 'España' },
  lupita: { name: 'Lupita', full: 'Lupita Reyes', role: 'Organiza la última posada en la nieve', gender: 'f', voice: 'es-MX-DaliaNeural', country: 'México' },
  jorge: { name: 'Jorge', full: 'Jorge Reyes', role: 'Hace de posadero y no quiere abrir la puerta', gender: 'm', voice: 'es-MX-JorgeNeural', country: 'México' },
  rosalba: { name: 'Rosalba', full: 'Doña Rosalba Gómez', role: 'Reza la novena y fríe los buñuelos de su abuela', gender: 'f', voice: 'es-CO-SalomeNeural', country: 'Colombia' },
  andres: { name: 'Andrés', full: 'Andrés Urdaneta', role: 'Hace hallacas con su mamá por videollamada', gender: 'm', voice: 'es-VE-SebastianNeural', country: 'Venezuela' },
  nelly: { name: 'Nelly', full: 'Doña Nelly Urdaneta', role: 'Mamá de Andrés, en la pantalla desde Maracaibo', gender: 'f', voice: 'es-VE-PaolaNeural', country: 'Venezuela' },
  dayana: { name: 'Dayana', full: 'Dayana Peña', role: 'Repartidora con treinta paquetes mojados', gender: 'f', voice: 'es-DO-RamonaNeural', country: 'República Dominicana' },
  wilfredo: { name: 'Wilfredo', full: 'Wilfredo Colón', role: 'Toca el cuatro y quiere hacer una parranda', gender: 'm', voice: 'es-PR-VictorNeural', country: 'Puerto Rico' },
  anselmo: { name: 'Anselmo', full: 'Don Anselmo Ibarra', role: 'Vecino viudo que dice que no celebra nada', gender: 'm', voice: 'es-UY-MateoNeural', country: 'Uruguay' },
  nuria: { name: 'Nuria', full: 'Nuria Vidal', role: 'Mamá de Leo; en su casa los regalos los traen los Reyes', gender: 'f', voice: 'es-ES-XimenaNeural', country: 'España' },
  facundo: { name: 'Facundo', full: 'Facundo Benítez', role: 'Papá de Leo; en su casa los regalos los trae Papá Noel', gender: 'm', voice: 'es-AR-TomasNeural', country: 'Argentina' },
  marta: { name: 'Marta', full: 'Doña Marta Xicará', role: 'Arma el nacimiento y prepara el ponche', gender: 'f', voice: 'es-GT-MartaNeural', country: 'Guatemala' },
  catalina: { name: 'Catalina', full: 'Catalina Rojas', role: 'Hornea pan de pascua y prepara cola de mono', gender: 'f', voice: 'es-CL-CatalinaNeural', country: 'Chile' },
  camila: { name: 'Camila', full: 'Doña Camila Quispe', role: 'Prepara una chocolatada con veintiocho grados', gender: 'f', voice: 'es-PE-CamilaNeural', country: 'Perú' },
  maria: { name: 'María', full: 'María Solano', role: 'Mamá de Santi, que ya no cree', gender: 'f', voice: 'es-CR-MariaNeural', country: 'Costa Rica' },
  santi: { name: 'Santi', full: 'Santi Solano', role: 'Niño de nueve años que encontró los regalos en el armario', gender: 'm', voice: 'es-CR-JuanNeural', country: 'Costa Rica' },
  elena: { name: 'Elena', full: 'Elena Benítez', role: 'Hermana de Facundo; no le habla desde marzo', gender: 'f', voice: 'es-AR-ElenaNeural', country: 'Argentina' },
  karla: { name: 'Karla', full: 'Karla Mejía', role: 'Directora del coro de villancicos de la calle', gender: 'f', voice: 'es-HN-KarlaNeural', country: 'Honduras' },
  emilio: { name: 'Emilio', full: 'Don Emilio Batista', role: 'Barrendero de la calle, trabaja esta noche', gender: 'm', voice: 'es-DO-EmilioNeural', country: 'República Dominicana' },
  lorenzo: { name: 'Lorenzo', full: 'Lorenzo Rojas', role: 'Marido de Catalina; compró fuegos artificiales', gender: 'm', voice: 'es-CL-LorenzoNeural', country: 'Chile' },
};

// The 18 circles: sector, the time each one happens (at) and who is there
// (first = the person you talk to).
export const STORY = [
  { id: 'estrella', at: '18:00', sector: 'La plaza de la Estrella', cast: ['pura'] },
  { id: 'turron', at: '18:20', sector: 'Casa 2 · España', cast: ['julian', 'pura'] },
  { id: 'posada', at: '18:40', sector: 'Casa 4 · México', cast: ['lupita', 'jorge'] },
  { id: 'novena', at: '19:00', sector: 'Casa 1 · Colombia', cast: ['rosalba'] },
  { id: 'hallacas', at: '19:20', sector: 'Casa 3 · Venezuela', cast: ['andres', 'nelly'] },
  { id: 'paquetes', at: '19:40', sector: 'La entrada de la calle', cast: ['dayana'] },
  { id: 'parranda', at: '20:00', sector: 'Casa 5 · Puerto Rico', cast: ['wilfredo'] },
  { id: 'solo', at: '20:20', sector: 'Casa 7 · Uruguay', cast: ['anselmo'] },
  { id: 'reyes', at: '20:40', sector: 'Casa 8 · España y Argentina', cast: ['nuria', 'facundo'] },
  { id: 'nacimiento', at: '21:00', sector: 'Casa 6 · Guatemala', cast: ['marta'] },
  { id: 'pan', at: '21:20', sector: 'Casa 9 · Chile', cast: ['catalina'] },
  { id: 'chocolatada', at: '21:40', sector: 'Casa 11 · Perú', cast: ['camila'] },
  { id: 'nino', at: '22:00', sector: 'Casa 13 · Costa Rica', cast: ['maria', 'santi'] },
  { id: 'pelea', at: '22:20', sector: 'Casa 15 · Argentina', cast: ['elena', 'facundo'] },
  { id: 'villancico', at: '22:40', sector: 'El atrio del coro', cast: ['karla'] },
  { id: 'aguinaldo', at: '23:00', sector: 'La raya del medio', cast: ['emilio'] },
  { id: 'fuegos', at: '23:30', sector: 'El fondo del verano', cast: ['lorenzo', 'catalina'] },
  { id: 'medianoche', at: '00:00', sector: 'Bajo la Estrella', cast: ['pura', 'julian', 'anselmo'] },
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
  street: 'la Calle de la Estrella',
  date: '24 de diciembre de 2026',
  start: [18, 0],
  dinner: '23:00',
  midnight: '00:00',
  houses: 16,
  starYear: 1951,
  year: 2026,
  next: 2027,
  facts: {
    calle: 'la Calle de la Estrella tiene dieciséis casas; cada Nochebuena, en la acera de los números pares (a la izquierda, al oeste) nieva, y en la acera de los impares (a la derecha, al este) es una noche de verano; la raya blanca del medio de la calle separa el invierno del verano; nadie sabe por qué',
    estrella: 'la Estrella cuelga sobre la plaza desde 1951; dicen que se enciende sola a medianoche si nadie en la calle pasa la Nochebuena solo ni peleado; el año pasado no se encendió, porque Don Anselmo cenó solo',
    lista: 'Doña Pura tiene una lista de dieciocho tareas para antes de medianoche',
    cena: 'la cena de la calle empieza a las once en la mesa larga, en el medio de la calle, encima de la raya: media mesa tiene nieve y la otra media, calor',
    brindis: 'a medianoche se brinda bajo la Estrella: cava en la acera del invierno, sidra en la del verano, coquito y ponche para quien quiera',
    pura: '74 años; española; presidenta de la comisión de la calle desde 1998; vive en la casa 2',
    julian: '81 años; marido de Pura; juega el mismo décimo del Gordo, el 02412, desde 1975; este año ganó la pedrea, cien euros; la tienda de la esquina cierra a las siete',
    lupita: '45 años; mexicana; casa 4; organiza la última posada (las posadas van del 16 al 24 de diciembre); piñata de siete picos; unos diez niños',
    jorge: '47 años; marido de Lupita; hace de posadero y no quiere abrir la puerta a los peregrinos',
    rosalba: '68 años; colombiana; casa 1; hoy reza el noveno día de la novena de aguinaldos; buñuelos y natilla; la receta de su abuela Ana Julia tiene una mancha de café encima de la cantidad de queso; su hermana Gloria vive en Medellín',
    andres: '34 años; venezolano; casa 3; llegó a la calle hace cuatro años; hace sesenta hallacas con su mamá por videollamada',
    nelly: '66 años; mamá de Andrés; vive en Maracaibo',
    dayana: '29 años; dominicana; repartidora; treinta paquetes; las etiquetas se mojaron con la nieve; en un paquete viene el Niño Dios de Doña Marta, enviado por su hermana desde Quetzaltenango',
    wilfredo: '52 años; puertorriqueño; casa 5; toca el cuatro; quiere hacer una parranda (un asalto navideño) y llevar coquito',
    anselmo: '79 años; uruguayo; casa 7; viudo; su esposa Teresa murió hace dos años; tiene una perra vieja que se llama Lola; toma mate; la caja de adornos de Teresa está cerrada desde entonces',
    nuria: '40 años; española; casa 8; para ella los regalos los traen los Reyes Magos el 6 de enero',
    facundo: '42 años; argentino; casa 8; para él los regalos los trae Papá Noel a medianoche; hermano de Elena; no le habla a su hermana desde marzo',
    leo: '6 años; hijo de Nuria y Facundo; el más pequeño de la calle',
    marta: '60 años; guatemalteca; casa 6; arma un nacimiento con aserrín de colores y musgo; prepara ponche de frutas y tamales; en su casa el más pequeño pone al Niño Dios a medianoche; su nieto Kevin, de doce años, vive en Los Ángeles',
    catalina: '38 años; chilena; casa 9; pan de pascua y cola de mono; se le quemó el pan de pascua',
    lorenzo: '41 años; chileno; marido de Catalina; compró fuegos artificiales; en Chile los grandes fuegos son en Año Nuevo',
    camila: '50 años; peruana; casa 11; chocolatada con panetón; hacen veintiocho grados en la acera del verano',
    maria: '37 años; costarricense; casa 13; en su casa los regalos los trae el Niño Dios',
    santi: '9 años; hijo de María; encontró los regalos en el armario',
    elena: '47 años; argentina; casa 15, con piscina; asado, vitel toné, pan dulce y sidra; su mamá, Doña Chela, tiene 82 años',
    karla: '33 años; hondureña; dirige el coro de la calle, doce voces',
    emilio: '63 años; dominicano; barrendero de la calle desde hace veinte años; esta noche barre nieve en una acera y arena en la otra',
  },
};

// The night follows the circles' own times: the clock shows the latest circle
// played (18:00 with nothing played, 00:00 at the Star), so it never goes
// back and every circle's text agrees with the hour on the HUD.
// After-midnight times count as the next day (00:00 = 24:00).
export const minutesOf = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return (h < 12 ? h + 24 : h) * 60 + m; };
const START = NIGHT.start[0] * 60 + NIGHT.start[1];
const LAST = minutesOf(STORY.at(-2).at);
export const FINAL_ID = STORY.at(-1).id;
export const sceneTime = (id) => STORY.find((s) => s.id === id)?.at ?? null;
function lateness(done) {
  const list = Array.isArray(done) ? done : [];
  return list.reduce((m, id) => { const at = sceneTime(id); return at && id !== FINAL_ID ? Math.max(m, minutesOf(at)) : m; }, START);
}
export function nightClock(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return NIGHT.midnight;
  const minutes = lateness(list);
  const h = Math.floor(minutes / 60) % 24;
  return `${String(h).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}
// 0 dusk at six, 1 deep night just before midnight, 2 midnight: the Star lights up.
export function nightPhase(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return 2;
  return Math.max(0, Math.min(1, (lateness(list) - START) / (LAST - START)));
}

// The garland of the street. Every answer of every circle before midnight
// hangs one light with one line, and at midnight the Star reads them. Three
// lines per circle, one per answer (A, B, C), with English for A0.
const n = (es, en) => ({ es, en });
export const LUCES = {
  estrella: [
    n('Doña Pura le dio la mitad de su lista a alguien de confianza y respiró por primera vez en diciembre.', 'Doña Pura gave half her list to someone she trusts and breathed for the first time in December.'),
    n('Cada casa de la calle se quedó con una tarea de la lista de Doña Pura.', 'Every house on the street took one task from Doña Pura’s list.'),
    n('Doña Pura contó por qué la Estrella no se encendió el año pasado, y no fue culpa suya.', 'Doña Pura told why the Star did not light up last year, and it was not her fault.'),
  ],
  turron: [
    n('Don Julián compró turrón para las dieciséis casas con los cien euros de la pedrea.', 'Don Julián bought turrón for all sixteen houses with the hundred euros from the lottery.'),
    n('Don Julián guardó los cien euros de la pedrea en un sobre para alguien que trabaja esta noche.', 'Don Julián kept the hundred euros from the lottery in an envelope for someone who works tonight.'),
    n('Don Julián explicó por qué juega el mismo número desde 1975, y Doña Pura sonrió.', 'Don Julián explained why he has played the same number since 1975, and Doña Pura smiled.'),
  ],
  posada: [
    n('Toda la calle cantó la posada en la nieve, y Jorge por fin abrió la puerta.', 'The whole street sang the posada in the snow, and Jorge finally opened the door.'),
    n('Los niños rompieron la piñata de siete picos antes de cantar, para entrar en calor.', 'The children broke the seven-pointed piñata before singing, to warm up.'),
    n('Lupita explicó qué es pedir posada, y los niños cantaron sabiendo lo que pedían.', 'Lupita explained what asking for shelter means, and the children sang knowing what they asked for.'),
  ],
  novena: [
    n('Gloria, la hermana de Doña Rosalba, recordó por teléfono la receta de la abuela Ana Julia.', 'Gloria, Doña Rosalba’s sister, remembered grandma Ana Julia’s recipe over the phone.'),
    n('La calle probó tres buñuelos distintos y eligió el de la abuela sin saberlo.', 'The street tasted three different buñuelos and chose grandma’s without knowing it.'),
    n('Doña Rosalba rezó la novena primero, y los buñuelos esperaron sin quejarse.', 'Doña Rosalba prayed the novena first, and the buñuelos waited without complaining.'),
  ],
  hallacas: [
    n('Andrés amarró sesenta hallacas con su mamá mirando desde la pantalla.', 'Andrés tied sixty hallacas with his mother watching from the screen.'),
    n('Seis vecinos aprendieron a hacer hallacas en la cadena de Andrés.', 'Six neighbours learned to make hallacas on Andrés’s assembly line.'),
    n('Andrés contó cómo es la Nochebuena en Maracaibo, y la cocina olió a su casa.', 'Andrés told what Christmas Eve is like in Maracaibo, and the kitchen smelled like home.'),
  ],
  paquetes: [
    n('Dayana entregó treinta paquetes puerta por puerta, adivinando por el ruido.', 'Dayana delivered thirty parcels door to door, guessing by the sound.'),
    n('Las etiquetas se secaron junto a la estufa de Doña Marta y se pudieron leer otra vez.', 'The labels dried next to Doña Marta’s stove and could be read again.'),
    n('En el paquete más raro apareció el Niño Dios de Doña Marta, enviado desde Guatemala.', 'In the strangest parcel was Doña Marta’s Baby Jesus, sent from Guatemala.'),
  ],
  parranda: [
    n('La parranda llegó a la puerta de Don Anselmo cantando bajito, y la puerta se abrió un poco.', 'The parranda reached Don Anselmo’s door singing softly, and the door opened a little.'),
    n('La parranda asaltó primero la casa de Doña Pura, que la esperaba con turrón.', 'The parranda raided Doña Pura’s house first, and she was waiting with turrón.'),
    n('Wilfredo enseñó un aguinaldo puertorriqueño a toda la calle en diez minutos.', 'Wilfredo taught a Puerto Rican aguinaldo song to the whole street in ten minutes.'),
  ],
  solo: [
    n('Don Anselmo aceptó una silla en la mesa larga, «solo un ratito».', 'Don Anselmo accepted a chair at the long table, «just for a little while».'),
    n('Don Anselmo abrió la caja de adornos de Teresa por primera vez en dos años.', 'Don Anselmo opened Teresa’s box of ornaments for the first time in two years.'),
    n('Alguien tomó mate con Don Anselmo en silencio, y él habló de Teresa.', 'Someone drank mate with Don Anselmo in silence, and he talked about Teresa.'),
  ],
  reyes: [
    n('Leo escribió dos cartas: una a Papá Noel y otra a los Reyes Magos.', 'Leo wrote two letters: one to Santa Claus and one to the Three Kings.'),
    n('Leo decidió que los regalos los trae su abuela, y nadie pudo discutirlo.', 'Leo decided that his grandmother brings the presents, and nobody could argue.'),
    n('Nuria y Facundo descubrieron que en la calle hay cinco maneras de recibir regalos.', 'Nuria and Facundo found out that there are five ways to get presents on the street.'),
  ],
  nacimiento: [
    n('Kevin, el nieto de Doña Marta, pondrá al Niño Dios a medianoche por videollamada.', 'Kevin, Doña Marta’s grandson, will place the Baby Jesus at midnight by video call.'),
    n('Leo, el más pequeño de la calle, pondrá al Niño Dios en el nacimiento de Doña Marta.', 'Leo, the youngest on the street, will place the Baby Jesus in Doña Marta’s nativity scene.'),
    n('Doña Marta enseñó a dibujar una alfombra de aserrín de colores delante del nacimiento.', 'Doña Marta taught how to draw a carpet of coloured sawdust in front of the nativity scene.'),
  ],
  pan: [
    n('Pan de pascua, pan dulce y panetón compartieron la misma bandeja, sin peleas.', 'Pan de pascua, pan dulce and panetón shared the same tray, without fights.'),
    n('El pan de pascua quemado se convirtió en el budín más famoso de la calle.', 'The burnt pan de pascua became the most famous pudding on the street.'),
    n('Catalina explicó qué lleva la cola de mono, y nadie creyó que no lleva mono.', 'Catalina explained what goes into cola de mono, and nobody believed there is no monkey in it.'),
  ],
  chocolatada: [
    n('Los niños del verano tomaron chocolate caliente a veintiocho grados, sudando y felices.', 'The children on the summer side drank hot chocolate at twenty-eight degrees, sweating and happy.'),
    n('La chocolatada de Doña Camila cruzó la raya y llegó a la acera de la nieve.', 'Doña Camila’s hot chocolate crossed the line and reached the snowy side.'),
    n('Doña Camila llevó tazas de chocolate a quien trabaja esta noche.', 'Doña Camila took cups of hot chocolate to those who work tonight.'),
  ],
  nino: [
    n('Santi ya no cree, pero ahora ayuda a que Leo siga creyendo.', 'Santi no longer believes, but now he helps Leo keep believing.'),
    n('María le contó la verdad a Santi, y Santi dijo que lo sabía desde agosto.', 'María told Santi the truth, and Santi said he had known since August.'),
    n('Santi dijo que cree en la Calle de la Estrella, y nadie le llevó la contraria.', 'Santi said he believes in the Calle de la Estrella, and nobody contradicted him.'),
  ],
  pelea: [
    n('Elena y Facundo prendieron juntos el fuego del asado, sin hablar y sin pelear.', 'Elena and Facundo lit the barbecue fire together, without talking and without fighting.'),
    n('Elena y Facundo se dijeron lo que no se dijeron en marzo, y lloraron los dos.', 'Elena and Facundo told each other what they did not say in March, and both cried.'),
    n('Doña Chela sentó a sus dos hijos a su lado, y nadie se atrevió a discutir.', 'Doña Chela sat her two children beside her, and nobody dared to argue.'),
  ],
  villancico: [
    n('El coro cantó «Los peces en el río» en tres versiones a la vez, y sonó precioso.', 'The choir sang «Los peces en el río» in three versions at once, and it sounded beautiful.'),
    n('Toda la calle aprendió «Mi burrito sabanero», hasta Don Julián.', 'The whole street learned «Mi burrito sabanero», even Don Julián.'),
    n('Cada voz del coro enseñó el villancico de su infancia.', 'Every voice in the choir taught the carol of their childhood.'),
  ],
  aguinaldo: [
    n('La calle juntó el aguinaldo de Don Emilio en un gorro de Papá Noel.', 'The street collected Don Emilio’s Christmas bonus in a Santa hat.'),
    n('Don Emilio dejó la escoba y se sentó a la mesa larga con la calle.', 'Don Emilio put down the broom and sat at the long table with the street.'),
    n('Don Emilio explicó las tres cosas que significa «aguinaldo», y Wilfredo le cantó uno.', 'Don Emilio explained the three things «aguinaldo» means, and Wilfredo sang him one.'),
  ],
  fuegos: [
    n('Los fuegos de Lorenzo se encenderán al fondo del verano, lejos de Lola y de los niños pequeños.', 'Lorenzo’s fireworks will go off at the far end of summer, away from Lola and the little children.'),
    n('Lorenzo cambió los petardos por fuegos sin ruido: solo luz.', 'Lorenzo swapped the firecrackers for silent fireworks: only light.'),
    n('Lorenzo guardó la mitad de los fuegos para Año Nuevo, como se hace en Chile.', 'Lorenzo saved half the fireworks for New Year, as people do in Chile.'),
  ],
};
export const LUCES_IDS = Object.keys(LUCES);

// The garland: the lines you have, in the order you played.
export function garland(done, picks) {
  return (Array.isArray(done) ? done : []).filter((id) => LUCES[id] && Number.isInteger(picks?.[id])).map((id) => ({ id, line: LUCES[id][picks[id]] }));
}

// The big screen under the Star at midnight: SpanishCue's goodbye to 2026.
// Wishes in the voice of the teachers and students of SpanishCue (no names,
// no invented numbers).
export const WISHES = [
  'Gracias por este 2026',
  '¡Llega 2027!',
  'Una profesora: «Que en 2027 nadie tenga miedo de equivocarse en voz alta».',
  'Un estudiante: «Este año he pedido un café en español sin mirar el móvil».',
  'Una estudiante: «Que 2027 me traiga una conversación larga con mi abuela, en su idioma».',
  'Un profesor: «Gracias por cada pregunta que me hizo pensar».',
  'Una estudiante: «Mi deseo: soñar una noche en español».',
  'Todo el equipo de SpanishCue: ¡Feliz Navidad y próspero Año Nuevo!',
];
