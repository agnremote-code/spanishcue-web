// Gimnasio La Estación · who is who. Monday 4 January 2027, the first Monday
// of the year, from seven in the morning to nine at night, in the old Estación
// del Norte of Monteclaro (the same invented city as the Nochevieja class): an
// iron-and-glass railway hall of 1912, closed to trains in 1998 and turned
// into a gym in 2015 by Inés Carrasco. Today 180 people with New Year's
// resolutions sign up, and the head trainer, Marcelo, broke his leg skiing on
// 1 January. The student is the new personal trainer (the class mascot, in a
// tracksuit with a whistle): every circle is a client with a problem, and the
// student gives instructions, corrects technique, motivates and adapts.
// Every answer flips a row of the old split-flap departures board, which now
// shows the clients' next goals; at 20:30 the whole board is read under the
// big station clock. Every character keeps one voice for the whole class
// (scenes and the listenings of every level), taken from
// app/escucha-3d/voices.json. The 18 circles are listed in the order the day
// walks them, each with its own time; scenes on the iron gallery are marked by
// the layout (floor 'altillo'), the rest are in the hall (floor 'nave').

export const CAST = {
  ines: { name: 'Inés', full: 'Inés Carrasco', role: 'Dueña del Gimnasio La Estación desde 2015', gender: 'f', voice: 'es-CL-CatalinaNeural', country: 'Chile' },
  anibal: { name: 'Aníbal', full: 'Don Aníbal Cárdenas', role: 'Capitán de Los Madrugadores, el grupo de jubilados de las siete', gender: 'm', voice: 'es-CU-ManuelNeural', country: 'Cuba' },
  camila: { name: 'Camila', full: 'Camila Restrepo', role: 'Enfermera; entrena al salir del turno de noche', gender: 'f', voice: 'es-CO-SalomeNeural', country: 'Colombia' },
  oscar: { name: 'Óscar', full: 'Óscar Villaseñor', role: 'Corre en la cinta mientras está en una videollamada', gender: 'm', voice: 'es-MX-JorgeNeural', country: 'México' },
  bruno: { name: 'Bruno', full: 'Bruno Itriago', role: 'Levanta demasiado peso sin nadie que lo ayude', gender: 'm', voice: 'es-VE-SebastianNeural', country: 'Venezuela' },
  ramiro: { name: 'Ramiro', full: 'Ramiro Ledesma', role: 'Promete ir al gimnasio desde 2009; hoy es su primer día', gender: 'm', voice: 'es-AR-TomasNeural', country: 'Argentina' },
  lucia: { name: 'Lucía', full: 'Lucía Ferrer', role: 'Embarazada de seis meses; quiere seguir entrenando', gender: 'f', voice: 'es-ES-XimenaNeural', country: 'España' },
  tomas: { name: 'Facundo', full: 'Facundo Pereyra', role: 'Futbolista; vuelve después de una operación de rodilla', gender: 'm', voice: 'es-UY-MateoNeural', country: 'Uruguay' },
  valentina: { name: 'Valentina', full: 'Valentina Quispe', role: 'Profesora de yoga; hoy se ha quedado sin voz', gender: 'f', voice: 'es-PE-CamilaNeural', country: 'Perú' },
  pilar: { name: 'Pilar', full: 'Doña Pilar Almonte', role: 'Golpea el saco de boxeo con mucha rabia', gender: 'f', voice: 'es-DO-RamonaNeural', country: 'República Dominicana' },
  kevin: { name: 'Kevin', full: 'Kevin Rosario', role: 'Monitor de ciclo indoor; se le ha roto el altavoz', gender: 'm', voice: 'es-PR-VictorNeural', country: 'Puerto Rico' },
  amara: { name: 'Amara', full: 'Amara Nsue', role: 'Prepara su primer maratón', gender: 'f', voice: 'es-GQ-TeresaNeural', country: 'Guinea Ecuatorial' },
  sofi: { name: 'Sofi', full: 'Sofía Brenes', role: 'Diez años; se ha quedado quieta en medio del rocódromo', gender: 'f', voice: 'es-CR-MariaNeural', country: 'Costa Rica' },
  gerardo: { name: 'Gerardo', full: 'Gerardo Brenes', role: 'Padre de Sofi; le grita desde abajo', gender: 'm', voice: 'es-GT-AndresNeural', country: 'Guatemala' },
  joaquin: { name: 'Joaquín', full: 'Joaquín Benítez', role: 'Diecisiete años; quiere músculos en seis semanas', gender: 'm', voice: 'es-PY-MarioNeural', country: 'Paraguay' },
  rosa: { name: 'Rosa', full: 'Doña Rosa Mamani', role: 'Lleva la cafetería de los batidos, la antigua cantina de la estación', gender: 'f', voice: 'es-BO-SofiaNeural', country: 'Bolivia' },
  daniela: { name: 'Daniela', full: 'Daniela Zelaya', role: 'Influencer de fitness; graba vídeos con mala técnica', gender: 'f', voice: 'es-HN-KarlaNeural', country: 'Honduras' },
  marcos: { name: 'Marcos', full: 'Marcos Úbeda', role: 'Usa silla de ruedas; la máquina adaptada está rota', gender: 'm', voice: 'es-NI-FedericoNeural', country: 'Nicaragua' },
  gloria: { name: 'Gloria', full: 'Gloria Andrade', role: 'Llora delante de la báscula del vestuario', gender: 'f', voice: 'es-EC-AndreaNeural', country: 'Ecuador' },
  // They only speak in the listenings.
  marcelo: { name: 'Marcelo', full: 'Marcelo Funes', role: 'Entrenador jefe; se rompió la pierna esquiando el 1 de enero', gender: 'm', voice: 'es-SV-RodrigoNeural', country: 'El Salvador' },
  nerea: { name: 'Nerea', full: 'Nerea Salas', role: 'Recepcionista; habla por la megafonía de la estación', gender: 'f', voice: 'es-ES-ElviraNeural', country: 'España' },
  hector: { name: 'Héctor', full: 'Doctor Héctor Lagos', role: 'Médico deportivo; pasa consulta los lunes en el altillo', gender: 'm', voice: 'es-CL-LorenzoNeural', country: 'Chile' },
  paloma: { name: 'Paloma', full: 'Paloma Ríos', role: 'Periodista de Radio Monteclaro; hace un reportaje sobre los propósitos', gender: 'f', voice: 'es-US-PalomaNeural', country: 'Estados Unidos' },
};

// The 18 circles: sector, the time each one happens (at) and who is there
// (first = the person you talk to).
export const STORY = [
  { id: 'recepcion', at: '07:00', sector: 'La recepción del gran reloj', cast: ['ines'] },
  { id: 'madrugadores', at: '07:30', sector: 'El andén uno', cast: ['anibal'] },
  { id: 'sentadilla', at: '08:00', sector: 'Las jaulas de sentadilla', cast: ['camila'] },
  { id: 'cinta', at: '08:30', sector: 'Las cintas del tablero', cast: ['oscar'] },
  { id: 'banco', at: '09:00', sector: 'La zona de pesas', cast: ['bruno'] },
  { id: 'ramiro', at: '09:30', sector: 'La puerta de los socios nuevos', cast: ['ramiro'] },
  { id: 'embarazo', at: '10:00', sector: 'La sala de suelo', cast: ['lucia'] },
  { id: 'rodilla', at: '10:30', sector: 'El rincón de fisioterapia', cast: ['tomas'] },
  { id: 'yoga', at: '11:00', sector: 'El estudio de yoga', cast: ['valentina'] },
  { id: 'boxeo', at: '12:00', sector: 'El ring de la antigua consigna', cast: ['pilar'] },
  { id: 'ciclo', at: '13:00', sector: 'La sala de ciclo', cast: ['kevin'] },
  { id: 'maraton', at: '14:00', sector: 'La pista de los andenes', cast: ['amara'] },
  { id: 'rocodromo', at: '15:00', sector: 'La locomotora Rosalía', cast: ['sofi', 'gerardo'] },
  { id: 'batidos', at: '16:00', sector: 'La cafetería de los batidos', cast: ['joaquin', 'rosa'] },
  { id: 'influencer', at: '17:00', sector: 'El espejo grande', cast: ['daniela'] },
  { id: 'poleas', at: '18:00', sector: 'La máquina de poleas', cast: ['marcos'] },
  { id: 'bascula', at: '19:00', sector: 'Los vestuarios de la sala de espera', cast: ['gloria'] },
  { id: 'clasefinal', at: '20:30', sector: 'La gran nave, bajo el reloj', cast: ['ines', 'ramiro', 'anibal'] },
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
  city: 'Monteclaro',
  gym: 'el Gimnasio La Estación',
  station: 'la antigua Estación del Norte',
  built: 1912,
  closed: 1998,
  opened: 2015,
  date: 'lunes 4 de enero de 2027',
  start: [7, 0],
  end: '21:00',
  newMembers: 180,
  facts: {
    estacion: 'la Estación del Norte de Monteclaro se construyó en 1912, de hierro y cristal; el último tren salió en 1998; desde 2015 es el Gimnasio La Estación; el gran reloj de la nave sigue funcionando y el viejo tablero de salidas, de letras que giran, ahora muestra las metas de los socios',
    hoy: 'lunes 4 de enero de 2027, el primer lunes del año: el día con más socios nuevos; hoy se apuntan 180 personas con propósitos de Año Nuevo; el gimnasio abre a las siete de la mañana y la última clase es a las ocho y media de la tarde',
    entrenador: 'el alumno es el entrenador personal nuevo, en su primer día; lleva chándal, silbato y cronómetro; Inés lo contrató el sábado 2 de enero porque Marcelo, el entrenador jefe, se rompió la pierna esquiando el 1 de enero',
    ines: '52 años; chilena; fue atleta de 400 metros vallas; abrió el gimnasio en 2015 con un préstamo y mucho valor; su despacho es la antigua oficina del jefe de estación, en el altillo',
    marcelo: '41 años; entrenador jefe desde 2016; se rompió la tibia esquiando el 1 de enero; estará seis semanas con muletas; llama por teléfono varias veces al día para dar consejos que nadie le pide',
    anibal: '78 años; cubano; fue estibador en el puerto; capitán de Los Madrugadores, doce jubilados que entrenan a las siete y media desde 2016; quiere saltarse el calentamiento y levantar como en 1968',
    camila: '27 años; enfermera en el Hospital de Monteclaro; entrena a las ocho, al salir del turno de noche; en la sentadilla mete las rodillas hacia dentro y redondea la espalda; le duele la zona lumbar',
    oscar: '44 años; jefe de ventas; corre en la cinta a dieciséis kilómetros por hora mientras está en una videollamada con su jefa y treinta compañeros; está rojo y no puede respirar',
    bruno: '24 años; quiere levantar ciento veinte kilos en press de banca sin nadie que le ayude (sin observador), y graba el intento con el móvil para sus amigos',
    ramiro: '45 años; argentino; tiene los mismos tres propósitos desde 2009: ir al gimnasio, aprender inglés y dejar el azúcar; en Nochevieja prometió empezar el 4 de enero; es su primer día en un gimnasio en toda su vida; trae la misma libreta de siempre y zapatillas de vestir',
    lucia: '33 años; arquitecta; embarazada de seis meses (de una niña); su médica le dice que haga ejercicio moderado; su madre le dice que descanse; ella quiere seguir haciendo pesas como antes',
    tomas: '22 años; uruguayo; centrocampista del Club Deportivo Monteclaro; lo operaron del ligamento cruzado de la rodilla derecha hace cuatro meses; quiere correr y saltar ya porque el equipo juega el 14 de febrero',
    valentina: '38 años; peruana; profesora de yoga; esta mañana se ha despertado afónica; su clase de las once tiene veinticinco personas; te pide que des tú las instrucciones mientras ella hace las posturas',
    pilar: '66 años; dominicana; maestra jubilada; su marido la dejó en diciembre por su profesora de bachata; golpea el saco sin vendas ni guantes y le duelen las muñecas',
    kevin: '29 años; monitor de ciclo indoor; a las doce y cincuenta y cinco se rompió el altavoz de la sala; tiene treinta personas subidas a las bicicletas',
    amara: '35 años; de Malabo; contable; prepara su primer maratón, el Maratón de Monteclaro del 7 de marzo de 2027; en la pista de los andenes le da un calambre en el gemelo izquierdo',
    sofi: '10 años; costarricense; está a cuatro metros de altura en el rocódromo de la locomotora y no quiere subir ni bajar; lleva arnés y cuerda; tiene miedo',
    gerardo: '43 años; padre de Sofi; guatemalteco; fue escalador de joven; le grita desde abajo «¡No seas miedosa!»',
    locomotora: 'la Rosalía es una locomotora de vapor de 1925 que se quedó en la vía cuatro cuando cerró la estación; Inés la convirtió en rocódromo: tiene presas de colores y mide seis metros hasta la chimenea',
    joaquin: '17 años; paraguayo; quiere tener músculos en seis semanas para el viaje de fin de curso; pide batidos de proteínas y una dieta milagro que vio en internet',
    rosa: '58 años; boliviana; lleva la cafetería de la estación desde 1994, antes del gimnasio, cuando todavía pasaban trenes; hace batidos de frutas y sabe cómo se llama todo el mundo',
    daniela: '26 años; hondureña; influencer de fitness con trescientos mil seguidores; ocupa tres máquinas para grabar y hace los ejercicios con mala técnica; quiere que el entrenador salga en su vídeo',
    marcos: '40 años; nicaragüense; ingeniero; usa silla de ruedas desde un accidente de moto en 2019; entrena para una carrera de handbike en mayo; la máquina de poleas adaptada está rota y el ascensor al altillo no funciona',
    gloria: '50 años; ecuatoriana; cocinera; su médico le dijo que tiene riesgo de diabetes; está llorando delante de la báscula del vestuario porque le da vergüenza empezar',
    claseFinal: 'a las ocho y media de la tarde, todos bajan a la gran nave, bajo el reloj, para la clase de todos, que da el entrenador nuevo; después Inés lee el tablero de salidas en voz alta y le ofrece al entrenador un contrato fijo',
  },
};

// The day follows the circles' own times: the clock shows the latest circle
// played (07:00 with nothing played, 21:00 after the final class), so it
// never goes back and every circle's text agrees with the hour on the HUD.
const minutesOf = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const START = DAY.start[0] * 60 + DAY.start[1];
const LAST = minutesOf(STORY.at(-2).at);
export const FINAL_ID = STORY.at(-1).id;
export const sceneTime = (id) => STORY.find((s) => s.id === id)?.at ?? null;
const hhmm = (minutes) => `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
function lateness(done) {
  const list = Array.isArray(done) ? done : [];
  return list.reduce((m, id) => { const at = sceneTime(id); return at && id !== FINAL_ID ? Math.max(m, minutesOf(at)) : m; }, START);
}
export function dayClock(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return DAY.end;
  return hhmm(lateness(list));
}
// 0 at seven, 1 the last circle before the final class, 2 the end of the day:
// the light through the glass roof goes from dawn to afternoon to evening
// lamps, and the hall gets busier.
export function dayPhase(done) {
  const list = Array.isArray(done) ? done : [];
  if (list.includes(FINAL_ID)) return 2;
  return Math.max(0, Math.min(1, (lateness(list) - START) / (LAST - START)));
}

// The departures board. Every answer of every circle before the final class
// flips one row of the old split-flap board, which now shows the clients'
// next goals; at 20:30 Inés reads the board aloud. Three rows per circle, one
// per answer (A, B, C), with English for A0. Short: the board has little room.
const n = (es, en) => ({ es, en });
export const TABLERO = {
  recepcion: [
    n('Inés · 180 socios nuevos · todos con su entrenador', 'Inés · 180 new members · all with their trainer'),
    n('Inés · una hora de descanso · por primera vez desde 2015', 'Inés · one hour off · for the first time since 2015'),
    n('Marcelo · consejos por teléfono · solo dos al día', 'Marcelo · advice by phone · only two a day'),
  ],
  madrugadores: [
    n('Don Aníbal · diez minutos de calentamiento · sin protestar', 'Don Aníbal · ten minutes of warm-up · without complaining'),
    n('Los Madrugadores · bailar salsa para calentar · cada lunes', 'Los Madrugadores · dance salsa to warm up · every Monday'),
    n('Don Aníbal · levantar como en 1968 · pero en 2028', 'Don Aníbal · lift like in 1968 · but in 2028'),
  ],
  sentadilla: [
    n('Camila · rodillas hacia fuera · espalda recta', 'Camila · knees out · back straight'),
    n('Camila · dormir primero · entrenar después', 'Camila · sleep first · train afterwards'),
    n('Camila · sentadilla con silla · hasta abril', 'Camila · squat to a chair · until April'),
  ],
  cinta: [
    n('Óscar · reunión en una silla · correr después', 'Óscar · meeting on a chair · run afterwards'),
    n('Óscar · ocho kilómetros por hora · y respirar', 'Óscar · eight kilometres an hour · and breathe'),
    n('La jefa de Óscar · también se apunta al gimnasio', 'Óscar’s boss · is joining the gym too'),
  ],
  banco: [
    n('Bruno · ochenta kilos · con observador', 'Bruno · eighty kilos · with a spotter'),
    n('Bruno · el vídeo más aburrido · y más seguro', 'Bruno · the most boring video · and the safest'),
    n('Bruno · ayudar a Ramiro · los lunes', 'Bruno · help Ramiro · on Mondays'),
  ],
  ramiro: [
    n('Ramiro · venir los lunes · solo eso', 'Ramiro · come on Mondays · just that'),
    n('Ramiro · zapatillas de deporte · por fin', 'Ramiro · trainers · at last'),
    n('Ramiro · tachar un propósito · de 2009', 'Ramiro · cross out one resolution · from 2009'),
  ],
  embarazo: [
    n('Lucía · pesas ligeras · y mucho agua', 'Lucía · light weights · and plenty of water'),
    n('Lucía y su madre · caminar juntas · los jueves', 'Lucía and her mother · walk together · on Thursdays'),
    n('Lucía · natación · hasta mayo', 'Lucía · swimming · until May'),
  ],
  rodilla: [
    n('Facundo · bici sin saltos · hasta febrero', 'Facundo · bike without jumps · until February'),
    n('Facundo · escuchar a su rodilla · cada día', 'Facundo · listen to his knee · every day'),
    n('Facundo · jugar el 14 de febrero · si el médico dice que sí', 'Facundo · play on 14 February · if the doctor says yes'),
  ],
  yoga: [
    n('Valentina · voz nueva · de entrenador', 'Valentina · a new voice · the trainer’s'),
    n('Clase de las once · yoga en silencio · y funciona', 'Eleven o’clock class · silent yoga · and it works'),
    n('Valentina · té con miel · y descanso', 'Valentina · tea with honey · and rest'),
  ],
  boxeo: [
    n('Doña Pilar · guantes y vendas · siempre', 'Doña Pilar · gloves and wraps · always'),
    n('Doña Pilar · clase de boxeo · los miércoles', 'Doña Pilar · boxing class · on Wednesdays'),
    n('Doña Pilar · bailar bachata · sola y feliz', 'Doña Pilar · dance bachata · alone and happy'),
  ],
  ciclo: [
    n('Kevin · clase a capela · treinta voces', 'Kevin · a cappella class · thirty voices'),
    n('Kevin · música del móvil de Rosa · boleros', 'Kevin · music from Rosa’s phone · boleros'),
    n('Kevin · contar en voz alta · todos juntos', 'Kevin · count out loud · all together'),
  ],
  maraton: [
    n('Amara · estirar el gemelo · y beber agua', 'Amara · stretch her calf · and drink water'),
    n('Amara · plan de doce semanas · sin prisa', 'Amara · twelve-week plan · no hurry'),
    n('Amara · 7 de marzo · llegar a la meta', 'Amara · 7 March · reach the finish line'),
  ],
  rocodromo: [
    n('Sofi · dos presas más · y bajar contenta', 'Sofi · two more holds · and come down happy'),
    n('Gerardo · animar sin gritar · desde hoy', 'Gerardo · cheer without shouting · from today'),
    n('Sofi y Gerardo · subir juntos · el sábado', 'Sofi and Gerardo · climb together · on Saturday'),
  ],
  batidos: [
    n('Joaquín · comida de verdad · y paciencia', 'Joaquín · real food · and patience'),
    n('Joaquín · batido de plátano · de Doña Rosa', 'Joaquín · banana shake · by Doña Rosa'),
    n('Joaquín · tres días por semana · seis meses', 'Joaquín · three days a week · six months'),
  ],
  influencer: [
    n('Daniela · técnica correcta · en su próximo vídeo', 'Daniela · correct technique · in her next video'),
    n('Daniela · una máquina · no tres', 'Daniela · one machine · not three'),
    n('Daniela · vídeo con el entrenador · sin filtros', 'Daniela · video with the trainer · no filters'),
  ],
  poleas: [
    n('Marcos · rutina con bandas · hoy mismo', 'Marcos · routine with bands · today'),
    n('Marcos · carrera de mayo · con todo el gimnasio', 'Marcos · the May race · with the whole gym'),
    n('Inés · arreglar el ascensor · esta semana', 'Inés · fix the lift · this week'),
  ],
  bascula: [
    n('Gloria · caminar treinta minutos · cada día', 'Gloria · walk thirty minutes · every day'),
    n('Gloria · sin báscula · un mes entero', 'Gloria · no scales · a whole month'),
    n('Gloria · cocinar para el gimnasio · los viernes', 'Gloria · cook for the gym · on Fridays'),
  ],
};
export const TABLERO_IDS = Object.keys(TABLERO);

// The board as it stands: the rows you have, in the order you played.
export function boardLines(done, picks) {
  return (Array.isArray(done) ? done : []).filter((id) => TABLERO[id] && Number.isInteger(picks?.[id])).map((id) => ({ id, line: TABLERO[id][picks[id]] }));
}

// The end of the day: the cheers of the final class and a thank-you from SpanishCue.
export const ANIMOS = [
  n('¡Muy bien, equipo!', 'Very good, team!'),
  n('¡Una más y terminamos!', 'One more and we are done!'),
  n('¡Nos vemos el lunes!', 'See you on Monday!'),
  n('¡Bienvenido, 2027!', 'Welcome, 2027!'),
];
export const GRACIAS = n('Gracias por entrenar con SpanishCue. Nos vemos en la próxima clase.', 'Thank you for training with SpanishCue. See you in the next class.');

// The seventeen regulars who stay put and talk to you (E): see invitados.mjs.
// The layout puts CROWD[i] where REGULARS[i] says (floor + near).
export const REGULARS = [
  { name: 'Nerea', role: 'Recepcionista; reparte toallas y llaves de taquilla', floor: 'nave', near: 'recepcion' },
  { name: 'Don Fermín', role: 'Fue jefe de estación hasta 1998; viene cada día a mirar el reloj', floor: 'nave', near: 'reloj' },
  { name: 'Yolanda', role: 'Una de Los Madrugadores; 74 años; hace flexiones mejor que nadie', floor: 'nave', near: 'madrugadores' },
  { name: 'Iván', role: 'Limpia las máquinas y canta zarzuela mientras trabaja', floor: 'nave', near: 'pesas' },
  { name: 'Mariela', role: 'Socia nueva; se ha apuntado con sus tres hermanas', floor: 'nave', near: 'cintas' },
  { name: 'Lorenzo', role: 'Culturista veterano; ganó Míster Monteclaro en 1999', floor: 'nave', near: 'pesas' },
  { name: 'Begoña', role: 'Corre en la pista cada día a las dos; su perro la espera en la puerta', floor: 'nave', near: 'pista' },
  { name: 'Wilmer', role: 'Repartidor; entrena entre pedido y pedido', floor: 'nave', near: 'pista' },
  { name: 'Celeste', role: 'Monitora del rocódromo; asegura las cuerdas', floor: 'nave', near: 'locomotora' },
  { name: 'Don Anselmo', role: 'Juega al dominó en la cafetería; no ha entrenado nunca', floor: 'nave', near: 'cafeteria' },
  { name: 'Rubén', role: 'Estudiante de Medicina; estudia en la bici estática', floor: 'nave', near: 'cafeteria' },
  { name: 'Alba', role: 'Bailarina profesional; estira en la sala de suelo', floor: 'nave', near: 'suelo' },
  { name: 'Óliver', role: 'Fisioterapeuta; trabaja con Facundo', floor: 'altillo', near: 'fisio' },
  { name: 'Inma', role: 'Alumna fiel de yoga desde 2015', floor: 'altillo', near: 'yoga' },
  { name: 'Jonathan', role: 'Va a todas las clases de ciclo con una camiseta distinta', floor: 'altillo', near: 'ciclo' },
  { name: 'Doña Pura', role: 'Vecina del barrio; viene al gimnasio solo a la sauna y a charlar', floor: 'altillo', near: 'balcon' },
  { name: 'Kenji', role: 'Turista japonés que habla español; vino a ver la estación y se ha apuntado', floor: 'altillo', near: 'balcon' },
];
