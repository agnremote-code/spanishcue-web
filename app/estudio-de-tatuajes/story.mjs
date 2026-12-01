// Tinta Brava · who is who. One long Saturday at Tinta Brava, a tattoo studio
// in the centre of a big city, calle del Olvido 12. The student works the
// reception desk for the day: greets every client, listens, advises and books
// them with the right tattooist. Mónica Ferrán, «La Brava», opened the studio
// in 1991; Yoli, Dante and Bruno tattoo with her. Yoli has bet Mónica a dinner
// that today fewer than ten people leave with new ink. Every answer the
// student gives writes a line in the appointment book, and at closing time,
// at eleven at night, Mónica reads it in her office. Every character keeps one
// voice for the whole class (scenes and the listenings of every level), taken
// from app/escucha-3d/voices.json. The 18 white circles are listed in the
// order the day walks them, each with its own hour.

export const CAST = {
  monica: { name: 'Mónica', full: 'Mónica Ferrán, «La Brava»', role: 'Fundadora de Tinta Brava, tatúa desde 1991', gender: 'f', voice: 'es-ES-XimenaNeural', country: 'España' },
  yoli: { name: 'Yoli', full: 'Yolanda «Yoli» Restrepo', role: 'Tatuadora de estilo tradicional', gender: 'f', voice: 'es-CO-SalomeNeural', country: 'Colombia' },
  dante: { name: 'Dante', full: 'Dante Villalobos', role: 'Tatuador de retratos y realismo', gender: 'm', voice: 'es-MX-JorgeNeural', country: 'México' },
  bruno: { name: 'Bruno', full: 'Bruno Lamas', role: 'Aprendiz de tatuador, segundo año', gender: 'm', voice: 'es-AR-TomasNeural', country: 'Argentina' },
  remedios: { name: 'Remedios', full: 'Doña Remedios Alcántara', role: 'Cumple ochenta años hoy y quiere su primer tatuaje', gender: 'f', voice: 'es-CL-CatalinaNeural', country: 'Chile' },
  fermin: { name: 'Fermín', full: 'Don Fermín Olmedo', role: 'Quiere la huella de su perro Tango', gender: 'm', voice: 'es-UY-MateoNeural', country: 'Uruguay' },
  kevin: { name: 'Kevin', full: 'Kevin Ortega', role: 'Novio desde hace tres semanas', gender: 'm', voice: 'es-PR-VictorNeural', country: 'Puerto Rico' },
  naiara: { name: 'Naiara', full: 'Naiara Lugo', role: 'Novia desde hace tres semanas', gender: 'f', voice: 'es-PR-KarinaNeural', country: 'Puerto Rico' },
  thiago: { name: 'Thiago', full: 'Thiago Rivas', role: 'Tiene diecisiete años y un carné que no es suyo', gender: 'm', voice: 'es-PY-MarioNeural', country: 'Paraguay' },
  liliana: { name: 'Liliana', full: 'Liliana Rivas', role: 'La madre de Thiago, en el café de enfrente', gender: 'f', voice: 'es-PY-TaniaNeural', country: 'Paraguay' },
  encarna: { name: 'Encarna', full: 'Doña Encarna Ruiz', role: 'La vecina del primer piso', gender: 'f', voice: 'es-ES-ElviraNeural', country: 'España' },
  baltasar: { name: 'Baltasar', full: 'Don Baltasar Quiroga', role: 'Marinero jubilado con nueve tatuajes', gender: 'm', voice: 'es-CU-ManuelNeural', country: 'Cuba' },
  jonas: { name: 'Jonás', full: 'Jonás Peralta', role: 'Trae un dibujo en japonés de internet', gender: 'm', voice: 'es-HN-CarlosNeural', country: 'Honduras' },
  ulises: { name: 'Ulises', full: 'Ulises Barrios', role: 'Quiere tapar el nombre de su exnovia', gender: 'm', voice: 'es-VE-SebastianNeural', country: 'Venezuela' },
  elena: { name: 'Elena', full: 'Dra. Elena Brizuela', role: 'Cirujana que quiere un tatuaje que nadie vea', gender: 'f', voice: 'es-EC-AndreaNeural', country: 'Ecuador' },
  patricia: { name: 'Patricia', full: 'Patricia Llanos', role: 'Quiere el retrato de su madre', gender: 'f', voice: 'es-PE-CamilaNeural', country: 'Perú' },
  chabela: { name: 'Chabela', full: 'Doña Chabela Llanos', role: 'La madre del retrato, viva y con opiniones', gender: 'f', voice: 'es-BO-SofiaNeural', country: 'Bolivia' },
  gonzalo: { name: 'Gonzalo', full: 'Gonzalo Arteaga', role: 'Contador con miedo a su jefa', gender: 'm', voice: 'es-CO-GonzaloNeural', country: 'Colombia' },
  leonor: { name: 'Leonor', full: 'Doña Leonor Saavedra', role: 'La jefa de Gonzalo', gender: 'f', voice: 'es-GT-MartaNeural', country: 'Guatemala' },
  roxana: { name: 'Roxana', full: 'Roxana Medina', role: 'Quiere borrar un tatuaje tribal de 1999', gender: 'f', voice: 'es-SV-LorenaNeural', country: 'El Salvador' },
  mariela: { name: 'Mariela', full: 'Mariela Fuentes', role: 'Quiere cubrir la cicatriz de una operación', gender: 'f', voice: 'es-CR-MariaNeural', country: 'Costa Rica' },
  daniela: { name: 'Daniela', full: 'Daniela Quintero', role: 'Creadora de contenido con 312 seguidores', gender: 'f', voice: 'es-MX-DaliaNeural', country: 'México' },
  fede: { name: 'Fede', full: 'Federico «Fede» Garmendia', role: 'Perdió una apuesta de fútbol', gender: 'm', voice: 'es-CL-LorenzoNeural', country: 'Chile' },
  matias: { name: 'Matías', full: 'Matías Ocampo', role: 'Ganó la apuesta y ya no está tan seguro', gender: 'm', voice: 'es-NI-FedericoNeural', country: 'Nicaragua' },
  leandro: { name: 'Leandro', full: 'Leandro Sosa', role: 'Cliente que dice «sorpréndeme»', gender: 'm', voice: 'es-GQ-JavierNeural', country: 'Guinea Ecuatorial' },
  marisol: { name: 'Marisol', full: 'Marisol Cabrera', role: 'Novia en su despedida de soltera', gender: 'f', voice: 'es-DO-RamonaNeural', country: 'República Dominicana' },
};

// The 18 circles: sector, hour and who is there (first = the person you talk to).
export const STORY = [
  { id: 'abuela', sector: 'La recepción', time: '11:15', cast: ['remedios', 'monica'] },
  { id: 'huella', sector: 'La acera, frente al escaparate', time: '11:50', cast: ['fermin'] },
  { id: 'pareja', sector: 'La sala de espera', time: '12:30', cast: ['kevin', 'naiara'] },
  { id: 'menor', sector: 'El mostrador', time: '13:10', cast: ['thiago', 'liliana'] },
  { id: 'vecina', sector: 'El portal de la calle', time: '13:45', cast: ['encarna'] },
  { id: 'marinero', sector: 'La pared del flash', time: '14:30', cast: ['baltasar', 'yoli'] },
  { id: 'kanji', sector: 'El puesto de Bruno', time: '15:10', cast: ['jonas', 'bruno'] },
  { id: 'tapar', sector: 'El puesto de Yoli', time: '15:50', cast: ['ulises', 'yoli'] },
  { id: 'cirujana', sector: 'La cabina privada', time: '16:30', cast: ['elena'] },
  { id: 'retrato', sector: 'El puesto de Dante', time: '17:10', cast: ['patricia', 'chabela', 'dante'] },
  { id: 'jefa', sector: 'El puesto de Mónica', time: '17:50', cast: ['gonzalo', 'leonor'] },
  { id: 'laser', sector: 'La sala del láser', time: '18:30', cast: ['roxana'] },
  { id: 'cicatriz', sector: 'La mesa de dibujo', time: '19:10', cast: ['mariela', 'monica'] },
  { id: 'seguidores', sector: 'El rincón del espejo', time: '19:45', cast: ['daniela'] },
  { id: 'apuesta', sector: 'El patio', time: '20:20', cast: ['fede', 'matias'] },
  { id: 'inspector', sector: 'La trastienda, el esterilizador', time: '21:00', cast: ['leandro', 'bruno'] },
  { id: 'despedida', sector: 'La acera, de noche', time: '21:40', cast: ['marisol'] },
  { id: 'cierre', sector: 'El despacho de Mónica', time: '23:00', cast: ['monica', 'yoli'] },
];
export const STORY_IDS = STORY.map((s) => s.id);
export const castByName = (name) => Object.entries(CAST).find(([, c]) => c.name === name)?.[0] ?? null;

export const LEVEL_IDS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
// Words of situation + dialogue + question for each level (A0 counts the Spanish half).
export const SCENE_WORDS = { A0: [20, 75], A1: [35, 100], A2: [55, 135], B1: [75, 170], B2: [95, 205], C1: [110, 240], C2: [125, 275] };
// What the white circle can show after a choice: the person's face changes.
export const MOODS = ['neutral', 'smile', 'love', 'sad', 'scared', 'angry', 'surprised', 'worried', 'pain', 'tipsy', 'sleepy', 'smitten', 'laugh', 'terror', 'furious'];

// One table of facts, so that no level and no listening contradicts another.
export const STUDIO = {
  name: 'Tinta Brava',
  address: 'calle del Olvido 12',
  opened: 1991,
  day: 'sábado',
  open: [11, 0],
  close: '23:00',
  goal: 10,
  facts: {
    horario: 'el sábado el estudio abre a las once de la mañana y cierra a las once de la noche',
    cena: 'Yoli apostó una cena con Mónica a que hoy salen menos de diez personas con un tatuaje nuevo',
    alumno: 'el alumno trabaja hoy en la recepción: recibe, escucha, aconseja y apunta en el libro de reservas',
    monica: '58 años; abrió Tinta Brava en 1991; su primera máquina, «La Vieja», está jubilada en una vitrina del despacho',
    yoli: '41 años; tatúa estilo tradicional desde hace veinte años; habla claro y sin anestesia',
    dante: '34 años; hace retratos realistas; tarda seis horas en una cara',
    bruno: '23 años; aprendiz en su segundo año; estudió japonés dos años antes de tatuar',
    remedios: 'cumple 80 años hoy; bajo el reloj esconde unas iniciales, «J. M.», que se tatuó en 1965, a los 19 años; quiere una golondrina',
    fermin: '70 años; su perro Tango es un mestizo de 15 años; el veterinario le dio pocos meses',
    pareja: 'Kevin y Naiara se conocieron en un karaoke hace tres semanas; quieren tatuarse el nombre del otro',
    thiago: 'tiene 17 años y cumple 18 en marzo; el carné es de su hermano Iván, de 21; quiere «Mamá» con una rosa',
    liliana: 'la madre de Thiago lo espera en el café de enfrente, el Café Brújula',
    encarna: '69 años; vive en el primer piso desde antes de 1991; escucha el zumbido de las máquinas desde hace 35 años',
    baltasar: '74 años; navegó cuarenta años; tiene nueve tatuajes, uno por puerto; el corazón de 1979 dice «Rosa», que era su primer barco; su mujer se llama Carmen',
    jonas: '26 años; trae un kanji de internet que según él significa «fuerza»; en realidad dice «pollo frito»',
    ulises: 'en 2015 se tatuó «Vanessa» en el antebrazo; su novia nueva se llama Vanesa, con una sola ese',
    elena: '44 años; cirujana; quiere una coma diminuta en el dedo anular, bajo el guante; se marea con las agujas',
    retrato: 'Patricia quiere el retrato de su madre, Chabela, de 72 años, que está viva y quiere salir sin arrugas',
    jefa: 'Gonzalo, contador de 38 años, quiere su primer tatuaje y teme a su jefa, Leonor, que se está haciendo el quinto en el puesto de Mónica',
    roxana: '47 años; quiere borrar con láser el tribal que se hizo en 1999; su hija de 19 quiere ahora el mismo dibujo',
    mariela: '46 años; tiene la cicatriz de una mastectomía; su hijo Lucas, de 15, dibujó una rama de azahar con un dinosaurio escondido',
    daniela: 'tiene 312 seguidores; pide un tatuaje gratis a cambio de publicidad; su seguidora más fiel es su abuela',
    apuesta: 'Fede es del Racing del Sur y Matías del Deportivo Norte, cuyo escudo es un pato rojo con botas. La apuesta: «Si gana el Norte, me tatúo su escudo». Ganó el Norte tres a cero, el viernes. La novia de Fede es del Racing',
    leandro: 'pide a Bruno «sorpréndeme»; es inspector de sanidad y hoy hace una visita sin avisar',
    marisol: 'celebra su despedida de soltera con cuatro amigas; la boda es dentro de dos semanas',
    cierre: 'a las once Mónica cierra la persiana y lee el libro de reservas en su despacho',
  },
};

// Each circle at its own hour: the clock shows the hour of the last circle
// played (11:00 before the first one), so the day never jumps backwards.
const minutesOf = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
export function studioClock(done) {
  const list = Array.isArray(done) ? done : [];
  let best = STUDIO.open[0] * 60 + STUDIO.open[1];
  for (const s of STORY) if (list.includes(s.id)) best = Math.max(best, minutesOf(s.time));
  return `${String(Math.floor(best / 60)).padStart(2, '0')}:${String(best % 60).padStart(2, '0')}`;
}
// 0 midday light, 1 the sunset, 2 night at closing time.
export function dayPhase(done) {
  const clock = minutesOf(studioClock(done));
  if (clock <= 17 * 60) return Math.max(0, (clock - 11 * 60) / (6 * 60)) * 0.6;
  if (clock <= 20 * 60) return 0.6 + ((clock - 17 * 60) / (3 * 60)) * 0.6;
  return Math.min(2, 1.2 + ((clock - 20 * 60) / (3 * 60)) * 0.8);
}

// The appointment book of the day. Every answer of every circle before
// closing time writes one line, and at eleven Mónica reads it in her office.
// Three lines per circle, one per answer (A, B, C), with English for A0;
// `ink` says whether that person left the studio with a new tattoo.
const n = (ink, es, en) => ({ ink, es, en });
export const LIBRO = {
  abuela: [
    n(true, 'Doña Remedios, 80 años: una golondrina que tapa unas iniciales de 1965.', 'Doña Remedios, 80: a swallow covering some initials from 1965.'),
    n(true, 'Doña Remedios, 80 años: una golondrina al lado de «J. M.», sin esconder nada.', 'Doña Remedios, 80: a swallow next to “J. M.”, hiding nothing.'),
    n(false, 'Doña Remedios llamó a su hija. La hija vino furiosa y se fue con un tatuaje; la madre, con una cita.', 'Doña Remedios called her daughter. The daughter came in furious and left with a tattoo; the mother, with an appointment.'),
  ],
  huella: [
    n(true, 'Don Fermín: la huella de Tango sobre el corazón, tomada con tinta de sellos.', 'Don Fermín: Tango’s paw print over his heart, taken with stamp ink.'),
    n(true, 'Don Fermín: la huella que Tango dejó en su camisa blanca, ahora también en su piel.', 'Don Fermín: the print Tango left on his white shirt, now on his skin too.'),
    n(false, 'Don Fermín se llevó la huella de Tango en un papel enmarcado; la piel puede esperar.', 'Don Fermín took Tango’s print home on framed paper; his skin can wait.'),
  ],
  pareja: [
    n(true, 'Kevin y Naiara: dos micrófonos pequeños, uno en cada muñeca, sin nombres.', 'Kevin and Naiara: two small microphones, one on each wrist, no names.'),
    n(true, 'Kevin y Naiara: los dos nombres, bien escritos después de tres intentos.', 'Kevin and Naiara: both names, spelled right after three tries.'),
    n(false, 'Kevin y Naiara: un vale para dentro de tres meses. Si siguen juntos, vuelven.', 'Kevin and Naiara: a voucher for three months from now. If they are still together, they come back.'),
  ],
  menor: [
    n(false, 'Thiago, 17 años: sin tatuaje y con una cita para el día que cumpla dieciocho, en marzo.', 'Thiago, 17: no tattoo, and an appointment for the day he turns eighteen, in March.'),
    n(true, 'Liliana, la madre de Thiago: «Thiago» en la muñeca. El hijo, de testigo.', 'Liliana, Thiago’s mother: “Thiago” on her wrist. Her son, as a witness.'),
    n(false, 'Thiago se fue con el carné de su hermano y la lección aprendida: aquí no cuela.', 'Thiago left with his brother’s ID and a lesson learned: that does not work here.'),
  ],
  vecina: [
    n(true, 'Doña Encarna, la vecina: un canario diminuto en el tobillo, después de 35 años de zumbidos.', 'Doña Encarna, the neighbour: a tiny canary on her ankle, after 35 years of buzzing.'),
    n(false, 'Doña Encarna subió con un café y la promesa de cerrar la ventana del salón.', 'Doña Encarna went upstairs with a coffee and the promise that we will close the living-room window.'),
    n(false, 'Doña Encarna se quedó una hora mirando cómo se tatúa. Vuelve el martes.', 'Doña Encarna stayed for an hour watching people get tattooed. She is coming back on Tuesday.'),
  ],
  marinero: [
    n(true, 'Don Baltasar: el décimo tatuaje, una casa con humo en la chimenea. Ya no zarpa.', 'Don Baltasar: the tenth tattoo, a house with smoke from the chimney. He no longer sets sail.'),
    n(false, 'Don Baltasar contó sus nueve puertos y se fue sin tinta nueva, pero con público.', 'Don Baltasar told his nine ports and left without new ink, but with an audience.'),
    n(true, 'Don Baltasar: «Carmen» al lado de «Rosa», para que su mujer deje de preguntar.', 'Don Baltasar: “Carmen” next to “Rosa”, so his wife stops asking.'),
  ],
  kanji: [
    n(true, 'Jonás: «fuerza» en español, en letra antigua, encima del pollo frito.', 'Jonás: “fuerza” in Spanish, in old lettering, over the fried chicken.'),
    n(false, 'Jonás se fue a estudiar japonés antes de tatuarse nada. Bruno le dio el nombre de su academia.', 'Jonás left to study Japanese before getting anything. Bruno gave him the name of his school.'),
    n(true, 'Jonás: el kanji de «pollo frito», a propósito. Dice que la fuerza le viene de ahí.', 'Jonás: the kanji for “fried chicken”, on purpose. He says that is where his strength comes from.'),
  ],
  tapar: [
    n(true, 'Ulises: «Vanessa» es ahora «Vanesa» y una estrellita donde estaba la ese de más.', 'Ulises: “Vanessa” is now “Vanesa” and a little star where the extra s used to be.'),
    n(true, 'Ulises: una pantera negra encima del nombre. Ninguna Vanesa, con una ese o con dos.', 'Ulises: a black panther over the name. No Vanesa, with one s or two.'),
    n(false, 'Ulises se fue a pensarlo. Yoli dice que vuelve con un tercer nombre.', 'Ulises went away to think about it. Yoli says he will come back with a third name.'),
  ],
  cirujana: [
    n(true, 'La doctora Brizuela: una coma en el dedo anular, con los ojos cerrados.', 'Dr Brizuela: a comma on her ring finger, with her eyes closed.'),
    n(false, 'La doctora Brizuela se mareó al ver la aguja y se fue con un vaso de agua.', 'Dr Brizuela felt faint at the sight of the needle and left with a glass of water.'),
    n(true, 'La doctora Brizuela: la coma, mientras contaba una operación de doce horas.', 'Dr Brizuela: the comma, while she talked about a twelve-hour operation.'),
  ],
  retrato: [
    n(true, 'Patricia: el retrato de su madre, con todas sus arrugas y su sonrisa torcida.', 'Patricia: her mother’s portrait, with all her wrinkles and her crooked smile.'),
    n(false, 'Patricia y doña Chabela se fueron a discutir las arrugas a casa.', 'Patricia and Doña Chabela went home to argue about the wrinkles.'),
    n(true, 'Doña Chabela, 72 años: el retrato de su hija en el brazo. Sorpresa general.', 'Doña Chabela, 72: her daughter’s portrait on her arm. General surprise.'),
  ],
  jefa: [
    n(true, 'Gonzalo: su primer tatuaje, una calculadora antigua, con la bendición de su jefa.', 'Gonzalo: his first tattoo, an old calculator, with his boss’s blessing.'),
    n(true, 'Gonzalo y doña Leonor: el mismo signo de más, uno al lado del otro.', 'Gonzalo and Doña Leonor: the same plus sign, side by side.'),
    n(false, 'Gonzalo pidió el viernes libre y se fue sin tatuaje. Su jefa salió con el quinto.', 'Gonzalo asked for Friday off and left without a tattoo. His boss left with her fifth.'),
  ],
  laser: [
    n(false, 'Roxana: primera sesión de láser. Faltan ocho para despedirse del tribal.', 'Roxana: first laser session. Eight more to say goodbye to the tribal.'),
    n(true, 'Roxana: el tribal de 1999 convertido en unas alas por Yoli.', 'Roxana: the 1999 tribal turned into wings by Yoli.'),
    n(true, 'Roxana se quedó su tribal y su hija se llevó una copia exacta. Madre e hija, de 1999.', 'Roxana kept her tribal and her daughter left with an exact copy. Mother and daughter, from 1999.'),
  ],
  cicatriz: [
    n(true, 'Mariela: la rama de azahar de Lucas sobre la cicatriz, con el dinosaurio escondido.', 'Mariela: Lucas’s orange-blossom branch over the scar, with the hidden dinosaur.'),
    n(false, 'Mariela se llevó el dibujo de Lucas y una cita con Mónica para el mes que viene.', 'Mariela took Lucas’s drawing and an appointment with Mónica for next month.'),
    n(true, 'Mariela: la rama de azahar, sin el dinosaurio. Lucas no lo sabe todavía.', 'Mariela: the orange-blossom branch, without the dinosaur. Lucas does not know yet.'),
  ],
  seguidores: [
    n(false, 'Daniela pagó un tatuaje de henna y grabó un video de quince segundos para su abuela.', 'Daniela paid for a henna tattoo and recorded a fifteen-second video for her grandmother.'),
    n(true, 'Daniela: una estrella en la muñeca, pagada con la mitad de sus ahorros. Sin video.', 'Daniela: a star on her wrist, paid with half of her savings. No video.'),
    n(false, 'Daniela se fue sin tatuaje y con un seguidor más: el perfil del estudio.', 'Daniela left without a tattoo and with one more follower: the studio’s profile.'),
  ],
  apuesta: [
    n(true, 'Fede: el pato rojo con botas del Deportivo Norte, del tamaño de una moneda, en la planta del pie.', 'Fede: the red duck in boots of Deportivo Norte, the size of a coin, on the sole of his foot.'),
    n(false, 'Fede y Matías rompieron la apuesta con una cerveza en el patio.', 'Fede and Matías called off the bet with a beer in the courtyard.'),
    n(true, 'Fede y Matías: los dos escudos, uno al lado del otro, para siempre.', 'Fede and Matías: both crests, side by side, forever.'),
  ],
  inspector: [
    n(true, 'El inspector Sosa: un sello de «aprobado» en el tobillo, obra de Bruno.', 'Inspector Sosa: an “approved” stamp on his ankle, by Bruno.'),
    n(false, 'El inspector Sosa revisó el esterilizador, firmó el informe y se fue sin sorpresa.', 'Inspector Sosa checked the steriliser, signed the report and left without a surprise.'),
    n(true, 'El inspector Sosa: una lupa pequeña en el brazo. Bruno sudó, pero aprobó.', 'Inspector Sosa: a small magnifying glass on his arm. Bruno sweated, but passed.'),
  ],
  despedida: [
    n(true, 'Las cuatro amigas de Marisol: cuatro rayos iguales. La novia, ninguno: lo deja para después de la boda.', 'Marisol’s four friends: four matching lightning bolts. The bride, none: she is saving hers for after the wedding.'),
    n(false, 'Marisol llamó a su novio desde la acera y la despedida terminó en karaoke.', 'Marisol called her fiancé from the pavement and the party ended in karaoke.'),
    n(true, 'Marisol y sus cuatro amigas: cinco rayos iguales, y la fecha de la boda en ninguno.', 'Marisol and her four friends: five matching lightning bolts, and the wedding date on none of them.'),
  ],
};
export const LIBRO_IDS = Object.keys(LIBRO);

// The appointment book: the lines you have, in the order you played.
export function bookLines(done, picks) {
  return (Array.isArray(done) ? done : []).filter((id) => LIBRO[id] && Number.isInteger(picks?.[id])).map((id) => ({ id, line: LIBRO[id][picks[id]] }));
}
// How many people left with new ink today (Yoli bet on fewer than ten).
export function inked(done, picks) {
  return bookLines(done, picks).filter((l) => l.line.ink).length;
}
