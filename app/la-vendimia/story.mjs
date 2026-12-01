// La vendimia · who is who. The last day of the grape harvest at Bodega Tres
// Lunas, a small family winery in the (invented) valley of Peñaclara, under
// the sierra de Arcón. Four hectares are still on the vines at seven in the
// morning, and the radio says a storm will reach the valley at eight in the
// evening: every grape must be in the press before it. You came to help for
// the day. Don Fermín, 84, will not retire; his daughter Inés has a contract
// from Grupo Norvid on the desk and must sign it, or not, before nine tonight.
// Every answer you give writes a line in the book of the winery (kept since
// 1898), and Don Fermín reads the page of this year at the press when the
// last box goes in. Every character keeps one voice for the whole class
// (scenes and the listenings of every level), taken from
// app/escucha-3d/voices.json. The 18 white circles are listed in the order
// the day walks them, each with its own time.

export const CAST = {
  ines: { name: 'Inés', full: 'Inés Olmedo', role: 'Hija del dueño; lleva las cuentas y quiere vender', gender: 'f', voice: 'es-ES-XimenaNeural', country: 'España' },
  fermin: { name: 'Fermín', full: 'Don Fermín Olmedo', role: 'Dueño de la bodega, 84 años, no quiere jubilarse', gender: 'm', voice: 'es-ES-AlvaroNeural', country: 'España' },
  marisol: { name: 'Marisol', full: 'Marisol Quispe', role: 'Capataz de la cuadrilla', gender: 'f', voice: 'es-BO-SofiaNeural', country: 'Bolivia' },
  teodoro: { name: 'Teodoro', full: 'Teodoro Nsue', role: 'El vendimiador más rápido del valle', gender: 'm', voice: 'es-GQ-JavierNeural', country: 'Guinea Ecuatorial' },
  yolanda: { name: 'Yolanda', full: 'Yolanda Castillo', role: 'Temporera; su hija se gradúa hoy en Managua', gender: 'f', voice: 'es-NI-YolandaNeural', country: 'Nicaragua' },
  leandro: { name: 'Leandro', full: 'Leandro Ferrari', role: 'Sumiller que perdió el olfato', gender: 'm', voice: 'es-AR-TomasNeural', country: 'Argentina' },
  baltasar: { name: 'Baltasar', full: 'Don Baltasar Rojas', role: 'Maneja la prensa desde 1979', gender: 'm', voice: 'es-CL-LorenzoNeural', country: 'Chile' },
  mateo: { name: 'Mateo', full: 'Mateo Huamán', role: 'Niño de ocho años que quiere pisar la uva', gender: 'm', voice: 'es-PE-AlexNeural', country: 'Perú' },
  pilar: { name: 'Pilar', full: 'Doña Pilar Huamán', role: 'Cocinera; da de comer a cuarenta personas', gender: 'f', voice: 'es-PE-CamilaNeural', country: 'Perú' },
  nicanor: { name: 'Nicanor', full: 'Don Nicanor Benítez', role: 'Tractorista con un tractor de 1974', gender: 'm', voice: 'es-PY-MarioNeural', country: 'Paraguay' },
  javier: { name: 'Javier', full: 'Javier Robles', role: 'Se enamoró en la vendimia del año pasado', gender: 'm', voice: 'es-MX-JorgeNeural', country: 'México' },
  lucia: { name: 'Lucía', full: 'Lucía Pereira', role: 'Conoció a Javier en la vendimia del año pasado', gender: 'f', voice: 'es-UY-ValentinaNeural', country: 'Uruguay' },
  alvaro: { name: 'Álvaro', full: 'Álvaro Rey', role: 'Director de compras del Grupo Norvid', gender: 'm', voice: 'es-CO-GonzaloNeural', country: 'Colombia' },
  rosaura: { name: 'Rosaura', full: 'Rosaura Díaz', role: 'Pesa la uva en la báscula desde hace veinte años', gender: 'f', voice: 'es-CU-BelkysNeural', country: 'Cuba' },
  kevin: { name: 'Kevin', full: 'Kevin Salgado', role: 'Vino de California a buscar a su bisabuelo', gender: 'm', voice: 'es-US-AlonsoNeural', country: 'Estados Unidos' },
  lola: { name: 'Lola', full: 'Lola Benegas', role: 'Vecina que vendió su viña al Grupo Norvid', gender: 'f', voice: 'es-AR-ElenaNeural', country: 'Argentina' },
  amadeo: { name: 'Amadeo', full: 'Don Amadeo Tzul', role: 'Pastor que lee las nubes con la rodilla', gender: 'm', voice: 'es-GT-AndresNeural', country: 'Guatemala' },
  gabriela: { name: 'Gabriela', full: 'Gabriela Mora', role: 'Enóloga de la bodega', gender: 'f', voice: 'es-CR-MariaNeural', country: 'Costa Rica' },
};

// The 18 circles: sector, the time each one happens (at) and who is there
// (first = the person you talk to).
export const STORY = [
  { id: 'amanecer', at: '07:00', sector: 'El patio de la bodega', cast: ['ines', 'fermin'] },
  { id: 'tijeras', at: '07:30', sector: 'Las hileras de abajo', cast: ['marisol', 'teodoro'] },
  { id: 'videollamada', at: '08:15', sector: 'Las casetas de los temporeros', cast: ['yolanda'] },
  { id: 'nariz', at: '09:00', sector: 'La sala de catas', cast: ['leandro'] },
  { id: 'prensa', at: '09:45', sector: 'El lagar', cast: ['baltasar'] },
  { id: 'pisar', at: '10:20', sector: 'Las tinas de pisar', cast: ['mateo', 'pilar'] },
  { id: 'tractor', at: '11:00', sector: 'El cobertizo de los tractores', cast: ['nicanor'] },
  { id: 'anillo', at: '11:40', sector: 'La ladera', cast: ['javier', 'lucia'] },
  { id: 'cocina', at: '12:30', sector: 'La cocina de campo', cast: ['pilar'] },
  { id: 'comida', at: '13:30', sector: 'La mesa larga', cast: ['alvaro', 'ines'] },
  { id: 'abuela', at: '14:30', sector: 'La viña vieja', cast: ['fermin'] },
  { id: 'bascula', at: '15:15', sector: 'La báscula', cast: ['rosaura', 'kevin'] },
  { id: 'vecina', at: '16:00', sector: 'La cerca de Los Almendros', cast: ['lola'] },
  { id: 'nubes', at: '16:45', sector: 'La loma del pastor', cast: ['amadeo'] },
  { id: 'enologa', at: '17:30', sector: 'La nave de las barricas', cast: ['gabriela'] },
  { id: 'ultimas', at: '18:15', sector: 'Las hileras de arriba', cast: ['teodoro', 'marisol'] },
  { id: 'contrato', at: '19:10', sector: 'El despacho', cast: ['ines'] },
  { id: 'tormenta', at: '20:00', sector: 'El lagar, la última caja', cast: ['fermin', 'ines', 'baltasar'] },
];
export const STORY_IDS = STORY.map((s) => s.id);
export const castByName = (name) => Object.entries(CAST).find(([, c]) => c.name === name)?.[0] ?? null;

export const LEVEL_IDS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
// Words of situation + dialogue + question for each level (A0 counts the Spanish half).
export const SCENE_WORDS = { A0: [20, 75], A1: [35, 100], A2: [55, 135], B1: [75, 170], B2: [95, 205], C1: [110, 240], C2: [125, 275] };
// What the white circle can show after a choice: the person's face changes.
export const MOODS = ['neutral', 'smile', 'love', 'sad', 'scared', 'angry', 'surprised', 'worried', 'pain', 'tipsy', 'sleepy', 'smitten', 'laugh', 'terror', 'furious'];

// One table of facts, so that no level and no listening contradicts another.
export const DAY = {
  bodega: 'Bodega Tres Lunas',
  valley: 'el valle de Peñaclara',
  sierra: 'la sierra de Arcón',
  founded: 1931,
  company: 'el Grupo Norvid',
  start: [7, 0],
  storm: '20:00',
  deadline: '21:00',
  hectares: 12,
  left: 4,
  people: 40,
  pickers: 32,
  box: 20, // kilos in one box of grapes
  facts: {
    bodega: 'Bodega Tres Lunas, fundada en 1931 por Aurelio Olmedo, el abuelo de Fermín; doce hectáreas de viña en el valle de Peñaclara, bajo la sierra de Arcón',
    dia: 'último día de la vendimia; a las siete de la mañana quedan cuatro hectáreas sin cosechar; la radio dice que la tormenta llega a las ocho de la tarde',
    libro: 'el libro de la bodega se escribe desde 1898, cuando Aurelio Olmedo plantó la viña y la Abuela; una página por vendimia (Aurelio escribió veintiocho, su hijo treinta y dos y Fermín sesenta y ocho); Fermín lee la página de este año en el lagar cuando entra la última caja',
    comida: 'a la una y media comen cuarenta personas en la mesa larga: treinta y dos vendimiadores, la familia y el personal',
    caja: 'cada caja lleva veinte kilos de uva; a los vendimiadores se les paga por caja',
    fermin: '84 años; su primera vendimia fue en 1956, a los catorce; su esposa Carmen murió el invierno pasado; durante cincuenta años ella cortó el primer racimo',
    ines: '52 años; hija de Fermín; lleva las cuentas; el granizo de hace dos años destrozó media cosecha y dejó deudas con el banco; el Grupo Norvid espera su firma antes de las nueve de la noche',
    abuela: 'la Abuela es la cepa más vieja de la bodega, plantada en 1898; da poca uva y muy buena',
    marisol: '45 años; capataz de la cuadrilla; quince vendimias en Tres Lunas',
    teodoro: '29 años; el más rápido del valle, ciento veinte cajas en un día; se come una uva de cada racimo «para saber si está lista»',
    yolanda: '41 años; once vendimias en Tres Lunas; su hija Daniela se gradúa de enfermera hoy en Managua y la ceremonia se ve por videollamada a las doce',
    leandro: '46 años; sumiller de la bodega; perdió el olfato hace ocho meses después de una gripe muy fuerte y no se lo ha dicho a nadie',
    baltasar: '71 años; maneja la prensa desde 1979; la prensa es de 1952 y él la llama Remedios',
    mateo: '8 años; nieto de Pilar; quiere pisar la uva con los pies; Inés prohibió pisar la uva en 2019',
    pilar: '63 años; cocinera de la vendimia desde hace dieciocho años; el camión del cordero se quedó en el puerto de montaña',
    nicanor: '66 años; conduce a La Pepa, un tractor rojo de 1974; si se vende la bodega, llega una máquina vendimiadora',
    anillo: 'Javier y Lucía se conocieron hace un año, el último día de la vendimia pasada; Javier escondió el anillo en una caja de uva y la caja se fue a la báscula',
    alvaro: '50 años; director de compras del Grupo Norvid; ofrece dos millones y medio por la bodega; de niño vendimiaba en este valle',
    rosaura: '58 años; pesa la uva en la báscula desde hace veinte años',
    kevin: '24 años; viene de California; su bisabuelo Ramón Salgado vendimió en Tres Lunas en 1951 antes de emigrar; llena pocas cajas',
    lola: '60 años; vecina; vendió su viña, Los Almendros, al Grupo Norvid hace dos años; arrancaron sus cepas viejas',
    amadeo: '77 años; pastor; su rodilla dice que el viento llega a las siete y media, antes que la lluvia',
    gabriela: '35 años; enóloga; Fermín la formó hace diez años; el Grupo Norvid le ofrece el doble de sueldo y quiere la respuesta esta noche',
  },
};

// The day follows the circles' own times: the clock shows the latest circle
// played (07:00 with nothing played, 20:00 at the last box), so it never goes
// back and every circle's text agrees with the hour on the HUD.
const minutesOf = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const START = DAY.start[0] * 60 + DAY.start[1];
const LAST = minutesOf(STORY.at(-2).at);
export const FINAL_ID = STORY.at(-1).id;
export const sceneTime = (id) => STORY.find((s) => s.id === id)?.at ?? null;
function lateness(done) {
  const list = Array.isArray(done) ? done : [];
  return list.reduce((m, id) => { const at = sceneTime(id); return at && id !== FINAL_ID ? Math.max(m, minutesOf(at)) : m; }, START);
}
export function dayClock(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return DAY.storm;
  const minutes = lateness(list);
  const h = Math.floor(minutes / 60) % 24;
  return `${String(h).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}
// 0 a clear autumn morning, 1 the storm on top of the valley (the last circle
// before the press), 2 the storm breaking over the last box.
export function stormPhase(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return 2;
  return Math.max(0, Math.min(1, (lateness(list) - START) / (LAST - START)));
}

// The book of the winery. Every answer of every circle before the last box
// writes one line on this year's page, and at eight Don Fermín reads it at
// the press. Three lines per circle, one per answer (A, B, C), with English for A0.
const n = (es, en) => ({ es, en });
export const LIBRO = {
  amanecer: [
    n('Don Fermín cortó el primer racimo con su mano y con la mano de alguien más.', 'Don Fermín cut the first bunch with his own hand and with someone else’s.'),
    n('Padre e hija cortaron juntos el primer racimo, sin decir una palabra.', 'Father and daughter cut the first bunch together, without saying a word.'),
    n('Don Fermín contó por qué el primer racimo era de Carmen, y nadie miró el reloj.', 'Don Fermín told why the first bunch was Carmen’s, and nobody looked at the clock.'),
  ],
  tijeras: [
    n('Teodoro aprendió a cortar sin comer y llenó su caja en ocho minutos.', 'Teodoro learned to cut without eating and filled his box in eight minutes.'),
    n('Teodoro siguió probando una uva de cada racimo, ahora como catador oficial.', 'Teodoro kept tasting one grape from each bunch, now as official taster.'),
    n('La cuadrilla aprendió a cortar con la técnica de Marisol: mano abajo, tijera arriba.', 'The crew learned to cut with Marisol’s technique: hand below, shears above.'),
  ],
  videollamada: [
    n('A las doce, toda la cuadrilla aplaudió entre las cepas a una enfermera de Managua.', 'At twelve, the whole crew applauded a nurse in Managua from among the vines.'),
    n('Yolanda vio la graduación de su hija y nadie le descontó ni una caja.', 'Yolanda watched her daughter’s graduation and nobody took a single box off her pay.'),
    n('Yolanda le grabó a Daniela un mensaje con el valle entero detrás.', 'Yolanda recorded a message for Daniela with the whole valley behind her.'),
  ],
  nariz: [
    n('Leandro confesó que no huele nada, y la bodega le prestó cuarenta narices.', 'Leandro confessed that he smells nothing, and the winery lent him forty noses.'),
    n('Leandro probó el mosto con la lengua y la memoria, y acertó.', 'Leandro tasted the must with his tongue and his memory, and he got it right.'),
    n('Alguien le describió los olores a Leandro, y él los escribió como poesía.', 'Someone described the smells to Leandro, and he wrote them down like poetry.'),
  ],
  prensa: [
    n('Remedios, la prensa de 1952, volvió a girar con una palabra amable y un poco de aceite.', 'Remedios, the 1952 press, turned again with a kind word and a bit of oil.'),
    n('Don Baltasar enseñó a manejar la prensa a alguien más, por si un día falta.', 'Don Baltasar taught someone else to work the press, in case one day he is not there.'),
    n('Remedios y Don Baltasar siguen juntos: ella tiene setenta y cuatro años, él setenta y uno.', 'Remedios and Don Baltasar are still together: she is seventy-four, he is seventy-one.'),
  ],
  pisar: [
    n('Mateo pisó la uva en una tina pequeña, con los pies limpios tres veces.', 'Mateo stomped grapes in a small tub, with feet washed three times.'),
    n('Mateo y su abuela pisaron juntos la uva para el vino de la familia.', 'Mateo and his grandmother stomped the grapes together for the family wine.'),
    n('Mateo es el guardián oficial de las tinas hasta el año que viene.', 'Mateo is the official guardian of the tubs until next year.'),
  ],
  tractor: [
    n('La Pepa arrancó cuando Don Nicanor le cantó una polca.', 'La Pepa started when Don Nicanor sang her a polka.'),
    n('La Pepa arrancó empujada por seis personas y un niño.', 'La Pepa started pushed by six people and a child.'),
    n('Don Nicanor le escribió una carta a la máquina que quizá venga el año que viene.', 'Don Nicanor wrote a letter to the machine that might come next year.'),
  ],
  anillo: [
    n('Javier le pidió matrimonio a Lucía sin anillo, con un racimo en la mano, y ella dijo que sí.', 'Javier proposed to Lucía without a ring, with a bunch of grapes in his hand, and she said yes.'),
    n('Lucía encontró el anillo en la báscula, entre veinte kilos de uva.', 'Lucía found the ring at the scale, among twenty kilos of grapes.'),
    n('Javier y Lucía buscan el anillo juntos, caja por caja, y se ríen.', 'Javier and Lucía look for the ring together, box by box, and they laugh.'),
  ],
  cocina: [
    n('Sin cordero, Doña Pilar hizo un guiso de papas que todavía comenta el valle.', 'Without the lamb, Doña Pilar made a potato stew that the valley still talks about.'),
    n('Los vecinos trajeron lo que tenían, y la mesa larga se llenó de platos distintos.', 'The neighbours brought what they had, and the long table filled up with different dishes.'),
    n('Doña Pilar cocinó el arroz de su madre por primera vez en dieciocho vendimias.', 'Doña Pilar cooked her mother’s rice for the first time in eighteen harvests.'),
  ],
  comida: [
    n('Álvaro Rey se quitó la corbata y vendimió una hora con zapatos blancos.', 'Álvaro Rey took off his tie and picked grapes for an hour in white shoes.'),
    n('Inés le dijo a Álvaro que firmará, o no, a las nueve, y no antes.', 'Inés told Álvaro she will sign, or not, at nine, and not before.'),
    n('Álvaro contó que de niño vendimiaba en este valle, y la mesa se quedó en silencio.', 'Álvaro told how he picked grapes in this valley as a boy, and the table went quiet.'),
  ],
  abuela: [
    n('Don Fermín le habló a la Abuela, la cepa de 1898, como a una vieja amiga.', 'Don Fermín talked to the Abuela, the 1898 vine, like an old friend.'),
    n('Don Fermín confesó que ya no ve bien la uva, y le dejó la Abuela a otra persona.', 'Don Fermín confessed he can no longer see the grapes well, and left the Abuela to someone else.'),
    n('Los racimos de la Abuela van a una barrica sola, con el nombre de Carmen.', 'The Abuela’s bunches go into a barrel of their own, with Carmen’s name.'),
  ],
  bascula: [
    n('Kevin llenó por fin una caja de veinte kilos y Rosaura la pesó dos veces.', 'Kevin finally filled a twenty-kilo box and Rosaura weighed it twice.'),
    n('Rosaura encontró el nombre de Ramón Salgado en el libro de 1951.', 'Rosaura found the name Ramón Salgado in the book from 1951.'),
    n('Kevin dejó la tijera y aprendió a pesar la uva con Rosaura.', 'Kevin put down the shears and learned to weigh the grapes with Rosaura.'),
  ],
  vecina: [
    n('Lola volvió a cortar uva de Tres Lunas, al otro lado de su vieja cerca.', 'Lola cut grapes from Tres Lunas again, on the other side of her old fence.'),
    n('Lola le dio a Inés una copia de su contrato, con tres frases subrayadas.', 'Lola gave Inés a copy of her contract, with three sentences underlined.'),
    n('Lola guardó un sarmiento de la Abuela para plantarlo en su jardín.', 'Lola kept a cutting from the Abuela to plant in her garden.'),
  ],
  nubes: [
    n('La cuadrilla creyó a la rodilla de Don Amadeo y empezó media hora antes.', 'The crew believed Don Amadeo’s knee and started half an hour early.'),
    n('Don Amadeo bajó de la loma con sus ovejas a vendimiar.', 'Don Amadeo came down from the hill with his sheep to pick grapes.'),
    n('La radio y la rodilla discutieron toda la tarde; ganó la rodilla.', 'The radio and the knee argued all afternoon; the knee won.'),
  ],
  enologa: [
    n('Gabriela le dijo que no al Grupo Norvid y que sí a otra vendimia en Tres Lunas.', 'Gabriela said no to Grupo Norvid and yes to another harvest at Tres Lunas.'),
    n('Gabriela aceptó la oferta y prometió volver cada otoño a pisar uva.', 'Gabriela accepted the offer and promised to come back every autumn to stomp grapes.'),
    n('Gabriela le pidió a Don Fermín su nombre en una etiqueta, al lado del suyo.', 'Gabriela asked Don Fermín for her name on a label, next to his.'),
  ],
  ultimas: [
    n('La cuadrilla cortó la última hilera cantando, a doble paga y sin una queja.', 'The crew cut the last row singing, on double pay and without a complaint.'),
    n('Inés cortó uva por primera vez en treinta años, al lado de Teodoro.', 'Inés cut grapes for the first time in thirty years, next to Teodoro.'),
    n('Cada vendimiador se llevó una botella con su nombre escrito a mano.', 'Each picker took home a bottle with their name written by hand.'),
  ],
  contrato: [
    n('Inés dejó el bolígrafo sobre el contrato sin abrirlo, y bajó al lagar.', 'Inés left the pen on the contract without opening it, and went down to the press.'),
    n('Inés llamó a su hijo y le preguntó por fin qué quiere él.', 'Inés called her son and finally asked him what he wants.'),
    n('Inés escribió sus propias condiciones en la última página del contrato.', 'Inés wrote her own conditions on the last page of the contract.'),
  ],
};
export const LIBRO_IDS = Object.keys(LIBRO);

// This year's page of the book: the lines you have, in the order you played.
export function bookLines(done, picks) {
  return (Array.isArray(done) ? done : []).filter((id) => LIBRO[id] && Number.isInteger(picks?.[id])).map((id) => ({ id, line: LIBRO[id][picks[id]] }));
}
