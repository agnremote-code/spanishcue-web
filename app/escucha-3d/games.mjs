// Comprensión auditiva in the 3D conversation games: which levels each game
// offers and which white circle owns each listening. A circle without its own
// listening opens the next one the student has not finished.
export const GAMES = {
  noche: {
    title: 'Noche abierta',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['cafe', 'departamento', 'restaurante', 'plaza', 'bar', 'museo', 'taxi', 'terraza'],
  },
  casino: {
    title: 'El Gran Meridiano',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['portero', 'ruleta', 'bar', 'poker', 'teatro', 'capilla', 'vip', 'terraza'],
  },
  bosque: {
    title: 'El bosque de los hongos gigantes',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['sobre-ti', 'vida-real', 'elige', 'opinion', 'recuerdos', 'futuro', 'compara', 'cambia'],
  },
  reino: {
    title: 'El reino de la rosa dormida',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['ines', 'bruno', 'liora', 'aldren', 'celina', 'baltasar', 'teobaldo', 'elara'],
  },
  // Every circle of the hospital has its own listening, at every level, and
  // each character keeps one voice (app/hospital-san-casi-vivo/story.mjs).
  hospital: {
    title: 'Hospital San Casi Vivo',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['recepcion', 'espera', 'vip', 'triage', 'guardia', 'ambulancias', 'trauma', 'observacion', 'curaciones', 'cafeteria', 'facturacion',
      'laboratorio', 'radiologia', 'quirofano', 'descanso', 'enfermeria', 'internacion', 'habitacion', 'uci', 'morgue', 'limpieza'],
    ownListening: true,
    bilingualA0: true,
  },
  // Estados Unidos 3D: every state has its own listening at each level; any
  // circle of that state opens it (app/estados-unidos-a2-b1/mundo).
  usa: {
    title: 'Estados Unidos',
    levels: ['A0', 'A1', 'A2', 'B1'],
    spots: ['florida', 'nueva-york', 'california', 'texas', 'hawai', 'colorado'],
    ownListening: true,
    bilingualA0: true,
    // PRO since the three-class free plan (owner 2026-12-03). Only the clips
    // Material ELE prints (scripts/build-ele-free-audios.mjs PICKS) stay in the
    // public /audio/escucha-3d-libre prefix; the rest are protected (board 2026-12-31).
    publicClips: ['a1-florida', 'a1-california', 'a2-nueva-york', 'a2-texas', 'b1-hawai', 'b1-california'],
  },
  // México 3D: every state has its own listening at each level; any circle of
  // that state opens it (app/mexico/mundo). PRO lesson (ID 210); public clips as for usa.
  mexico: {
    title: 'México',
    levels: ['A0', 'A1', 'A2', 'B1'],
    spots: ['cdmx', 'jalisco', 'oaxaca', 'quintana-roo'],
    ownListening: true,
    bilingualA0: true,
    publicClips: ['a1-cdmx', 'a1-jalisco', 'a2-cdmx', 'a2-oaxaca', 'b1-oaxaca', 'b1-jalisco'],
  },
  // Argentina 3D: every region has its own listening at each level; any circle
  // of that region opens it (app/argentina/mundo). PRO lesson (ID 228).
  argentina: {
    title: 'Argentina',
    levels: ['A0', 'A1', 'A2', 'B1'],
    spots: ['buenos-aires', 'cordoba', 'mendoza', 'bariloche'],
    ownListening: true,
    bilingualA0: true,
  },
  // España 3D: every region has its own listening at each level; any circle
  // of that region opens it (app/espana/mundo). PRO lesson (ID 229).
  espana: {
    title: 'España',
    levels: ['A0', 'A1', 'A2', 'B1'],
    spots: ['madrid', 'cataluna', 'andalucia', 'valencia'],
    ownListening: true,
    bilingualA0: true,
  },
  // Suecia 3D: every region has its own listening at each level; any circle
  // of that region opens it (app/suecia/mundo). PRO lesson (ID 227).
  suecia: {
    title: 'Suecia',
    levels: ['A0', 'A1', 'A2', 'B1'],
    spots: ['estocolmo', 'gotemburgo', 'laponia', 'malmo'],
    ownListening: true,
    bilingualA0: true,
  },
  // Reino Unido 3D (A0–B1): one listening per nation and level; walking into the circle
  // of that nation opens it (app/reino-unido-en-relieve/mundo). PRO lesson (ID 32).
  uk: {
    title: 'Reino Unido',
    levels: ['A0', 'A1', 'A2', 'B1'],
    spots: ['inglaterra', 'escocia', 'gales', 'irlanda-norte'],
    ownListening: true,
    bilingualA0: true,
  },
  // Irlanda 3D (A0–B1): one listening per region and level; walking into the circle
  // of that region opens it (app/irlanda-en-relieve/mundo). PRO lesson (ID 33).
  irlanda: {
    title: 'Irlanda',
    levels: ['A0', 'A1', 'A2', 'B1'],
    spots: ['dublin', 'galway', 'kerry', 'cork'],
    ownListening: true,
    bilingualA0: true,
  },
  // Australia 3D (A0–B1): one listening per region and level; walking into the circle
  // of that region opens it (app/australia-en-movimiento/mundo). PRO lesson (ID 30).
  australia: {
    title: 'Australia',
    levels: ['A0', 'A1', 'A2', 'B1'],
    spots: ['nueva-gales', 'victoria', 'queensland', 'outback'],
    ownListening: true,
    bilingualA0: true,
  },
  // Suiza 3D (A0–B1): one listening per region and level; walking into the circle
  // of that region opens it (app/suiza-en-relieve/mundo). PRO lesson (ID 29).
  suiza: {
    title: 'Suiza',
    levels: ['A0', 'A1', 'A2', 'B1'],
    spots: ['zurich', 'ginebra', 'tesino', 'alpes'],
    ownListening: true,
    bilingualA0: true,
  },
  // Israel 3D (A0–B1): one listening per region and level; walking into the circle
  // of that region opens it (app/israel-en-capas/mundo). PRO lesson (ID 25).
  israel: {
    title: 'Israel',
    levels: ['A0', 'A1', 'A2', 'B1'],
    spots: ['tel-aviv', 'jerusalen', 'norte', 'sur'],
    ownListening: true,
    bilingualA0: true,
  },
  // Indonesia 3D (A0–B1): one listening per region and level; walking into the circle
  // of that region opens it (app/indonesia-fantastica/mundo). PRO lesson (ID 24).
  indonesia: {
    title: 'Indonesia',
    levels: ['A0', 'A1', 'A2', 'B1'],
    spots: ['bali', 'java', 'sumatra', 'komodo'],
    ownListening: true,
    bilingualA0: true,
  },
  // La feria de Villaluz (A2): every circle has its own listening, and each
  // character keeps one voice (app/la-feria-de-villaluz/levels/a2.mjs CAST).
  feria: {
    title: 'La feria de Villaluz',
    levels: ['A2'],
    spots: ['informacion', 'churreria', 'tombola', 'noria', 'artesania', 'escenario', 'fotos', 'baile'],
    ownListening: true,
  },
  // Madrid infectada (A0–C2): every zone has its own listening at each level;
  // both circles of a zone open it. They are what the pocket radio catches:
  // Lola's broadcasts, callers and voice messages of a Madrid where people
  // from many Spanish-speaking countries live.
  madrid: {
    title: 'Madrid infectada',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['sol', 'granvia', 'plaza', 'metro', 'retiro', 'malasana', 'atocha', 'palacio', 'hospital', 'rio'],
    ownListening: true,
    bilingualA0: true,
  },
  // Más allá: every zone of the Cielo and the Infierno has its own listening
  // at each level; both circles of a zone open it. PRO lesson (ID 243).
  masalla: {
    title: 'Más allá',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['portal', 'archivo', 'cumbre', 'antesala', 'juicio', 'abismo'],
    ownListening: true,
    bilingualA0: true,
  },
  vuelo: {
    title: 'Vuelo cancelado',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['taxi', 'pantalla', 'facturacion', 'reprogramacion', 'cambio', 'seguridad', 'cintas', 'perdidos', 'aduana', 'reencuentro', 'alquiler',
      'freeshop', 'comidas', 'vip', 'capilla', 'descanso', 'fumadores', 'puerta'],
    ownListening: true,
    bilingualA0: true,
  },
  // El consorcio: every circle of the building has its own listening at each
  // level, voiced by the same neighbour who speaks there. PRO lesson (ID 245).
  consorcio: {
    title: 'El consorcio',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['llegada', 'buzones', 'consultorio', 'bateria', 'gotera', 'gatos', 'teletrabajo', 'turistas', 'mudanza', 'tango',
      'cumple', 'ataud', 'administrador', 'herencia', 'misterio', 'obra', 'sogas', 'asamblea'],
    ownListening: true,
    bilingualA0: true,
  },
  // La boda: every guest with a problem has a listening at each level, voiced
  // by the same people who speak in that scene. PRO lesson (ID 257).
  boda: {
    title: 'La boda',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['porton', 'capilla', 'ninos', 'novia', 'abuela', 'novio', 'cocina', 'asado', 'mesa', 'ex',
      'planner', 'banda', 'pista', 'barra', 'establo', 'fotos', 'muelle', 'brindis'],
    ownListening: true,
    bilingualA0: true,
  },
  // HR Crisis: one listening per mission at each level (A1–C1), voiced by
  // the same employees who work in that corner of the office. PRO lesson (ID 258).
  hr: {
    title: 'HR Crisis: la empresa es un caos',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1'],
    spots: ['m1-recepcion', 'm2-ivan', 'm3-jimena', 'm4-rumor', 'm5-informe', 'm6-crisis'],
    ownListening: true,
  },
  // El mundo en blanco: each of the four regions of the paper world has its
  // own listening at each level, voiced by the paper beings who live there
  // (any being of the region opens it). PRO lesson (ID 259).
  papel: {
    title: 'El mundo en blanco',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['muelle', 'bosque', 'ciudad', 'cumbre'],
    ownListening: true,
    bilingualA0: true,
  },
  // La casa: every housemate or crew member with a problem has a listening at
  // each level, voiced by the same people who speak in that scene; the red
  // armchair of the confessional has three. PRO lesson (ID 260).
  reality: {
    title: 'La casa',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['entrada', 'confesionario', 'alianza', 'cocina', 'mudo', 'nostalgia', 'espejo', 'romance', 'edad', 'prueba',
      'patrocinador', 'nominaciones', 'castigo', 'pasillo', 'abandono', 'maquillaje', 'secreto', 'veredicto'],
    ownListening: true,
    bilingualA0: true,
  },
  // El tren de las 23:40: every circle of the night train has its own
  // listening at each level, voiced by the same passengers and crew who
  // speak there. PRO lesson (ID 256).
  tren: {
    title: 'El tren de las 23:40',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['equipaje', 'despedida', 'ronquidos', 'lunademiel', 'camarote7', 'sobrino', 'cena', 'sobremesa', 'barman', 'cartas',
      'astronoma', 'directo', 'perro', 'violonchelo', 'nieve', 'frontera', 'maquinista', 'amanecer'],
    ownListening: true,
    bilingualA0: true,
  },
  // Último crucero: every circle of the old liner has its own listening at
  // each level, voiced by the same passengers and crew who speak there. PRO
  // lesson (ID 261).
  crucero: {
    title: 'Último crucero',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['popa', 'maquinas', 'cocina', 'pasillo', 'luna', 'pareja', 'cartas', 'enfermeria', 'nina', 'polizon',
      'barra', 'bingo', 'piano', 'radio', 'proa', 'oficial', 'capitan', 'amanecer'],
    ownListening: true,
    bilingualA0: true,
  },
  // Objetos perdidos: every circle of the night shift at the lost-and-found
  // office has its own listening at each level, voiced by the same people
  // who speak there. PRO lesson (ID 264).
  perdidos: {
    title: 'Objetos perdidos',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['dentadura', 'paraguas', 'llaves', 'telefono', 'bonsai', 'taper', 'guante', 'anillo', 'tuba', 'canoa',
      'cenizas', 'loro', 'ladron', 'sonambulo', 'farol', 'diario', 'alcalde', 'relevo'],
    ownListening: true,
    bilingualA0: true,
  },
  // Lluvia de estrellas: every circle of the desert campsite has its own
  // listening at each level, voiced by the same campers who speak there. PRO
  // lesson (ID 263).
  estrellas: {
    title: 'Lluvia de estrellas',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['entrada', 'lentes', 'urna', 'alien', 'cita', 'apagon', 'cocina', 'llama', 'hamacas',
      'sendero', 'cupula', 'radio', 'duchas', 'mina', 'salar', 'astrologa', 'dron', 'mirador'],
    ownListening: true,
    bilingualA0: true,
  },
  // Tinta Brava: every circle of the Saturday at the tattoo studio has its
  // own listening at each level, voiced by the same people who speak there.
  // PRO lesson (ID 286).
  tatuajes: {
    title: 'Tinta Brava',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['abuela', 'huella', 'pareja', 'menor', 'vecina', 'marinero', 'kanji', 'tapar', 'cirujana',
      'retrato', 'jefa', 'laser', 'cicatriz', 'seguidores', 'apuesta', 'inspector', 'despedida', 'cierre'],
    ownListening: true,
    bilingualA0: true,
  },
  // La vendimia: every circle of the last day of the harvest at Bodega Tres
  // Lunas has its own listening at each level, voiced by the same people who
  // speak there. PRO lesson (ID 287).
  vendimia: {
    title: 'La vendimia',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['amanecer', 'tijeras', 'videollamada', 'nariz', 'prensa', 'pisar', 'tractor', 'anillo', 'cocina', 'comida',
      'abuela', 'bascula', 'vecina', 'nubes', 'enologa', 'ultimas', 'contrato', 'tormenta'],
    ownListening: true,
    bilingualA0: true,
  },
  // Nochebuena en la Calle de la Estrella: every circle of the Christmas Eve
  // street (snow on one side, summer on the other) has its own listening at
  // each level, voiced by the same neighbours who speak there. PRO lesson (ID 288).
  navidad: {
    title: 'Nochebuena en la Calle de la Estrella',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['estrella', 'turron', 'posada', 'novena', 'hallacas', 'paquetes', 'parranda', 'solo', 'reyes', 'nacimiento',
      'pan', 'chocolatada', 'nino', 'pelea', 'villancico', 'aguinaldo', 'fuegos', 'medianoche'],
    ownListening: true,
    bilingualA0: true,
  },
  // Nochevieja: la cuenta atrás a 2027: every circle of the last night of 2026
  // in the Plaza del Reloj and on the rooftop of the edificio Aurora has its
  // own listening at each level, voiced by the same people who speak there.
  // PRO lesson (ID 289).
  nochevieja: {
    title: 'Nochevieja: la cuenta atrás a 2027',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['reloj', 'uvas', 'barrer', 'maleta', 'enfermera', 'anioviejo', 'lentejas', 'dj', 'amarillo', 'abuela',
      'vecino', 'deseos', 'propositos', 'perro', 'ex', 'husos', 'cubo', 'campanadas'],
    ownListening: true,
    bilingualA0: true,
  },
  // Gimnasio La Estación: every circle of the first Monday of 2027 in the old
  // railway station turned gym has its own listening at each level, voiced by
  // the same people who speak there. PRO lesson (ID 292).
  gimnasio: {
    title: 'Gimnasio La Estación',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['recepcion', 'madrugadores', 'sentadilla', 'cinta', 'banco', 'ramiro', 'embarazo', 'rodilla', 'yoga', 'boxeo',
      'ciclo', 'maraton', 'rocodromo', 'batidos', 'influencer', 'poleas', 'bascula', 'clasefinal'],
    ownListening: true,
    bilingualA0: true,
  },
  // Refugio Cumbre Blanca: every circle of the night in the mountain refuge,
  // after the avalanche, has its own listening at each level, voiced by the
  // same people who speak there. PRO lesson (ID 293).
  refugio: {
    title: 'Refugio Cumbre Blanca',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['llegada', 'perro', 'tobillo', 'lunamiel', 'nieve', 'cocina', 'olla', 'senal', 'cumbres', 'ronquidos',
      'dedos', 'cenizas', 'cumple', 'conductor', 'lista', 'bajar', 'pronostico', 'amanecer'],
    ownListening: true,
    bilingualA0: true,
  },
  // La Noche de los Museos: every circle of the night in the Museo de
  // Valdelira, open and free from eight to three, has its own listening at
  // each level, voiced by the same people who speak there. PRO lesson (ID 606).
  museos: {
    title: 'La Noche de los Museos',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['apertura', 'bisabuela', 'cita', 'perdido', 'vigilante', 'selfie', 'donacion', 'restaurador', 'pintor', 'devolucion',
      'azotea', 'dormido', 'almacen', 'visitante', 'copia', 'limpiadora', 'queja', 'cierre'],
    ownListening: true,
    bilingualA0: true,
  },
  // Sábado en el mercado: every circle of the Saturday morning in the
  // Mercado Central de Almadena, from the shutters at half past six to closing
  // at two, has its own listening at each level, voiced by the same people
  // who speak there. PRO lesson (ID 612).
  mercado: {
    title: 'Sábado en el mercado',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['apertura', 'pescado', 'muelle', 'pan', 'rivales', 'tomates', 'turista', 'vegana', 'queso', 'chef',
      'loteria', 'bascula', 'flores', 'carnicero', 'aceitunas', 'bar', 'oficina', 'cierre'],
    ownListening: true,
    bilingualA0: true,
  },
  // Primer día de rebajas: every circle of the first sales morning in
  // Almacenes Ferrer, from the shop window at half past nine to the shift
  // change at two, has its own listening at each level, voiced by the same
  // people who speak there. PRO lesson (ID 618).
  rebajas: {
    title: 'Primer día de rebajas',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    spots: ['apertura', 'cola', 'puertas', 'cafe', 'zapatos', 'bolsos', 'abrigo', 'probador', 'caja', 'jersey',
      'reyes', 'sofa', 'haul', 'juguetes', 'almacen', 'piano', 'comedor', 'cierre'],
    ownListening: true,
    bilingualA0: true,
  },
};

// Transcript length in words for each level.
export const WORDS = { A0: [20, 50], A1: [40, 80], A2: [70, 120], B1: [100, 160], B2: [140, 200], C1: [170, 240], C2: [200, 280] };

// Slower voices for the first levels.
export const RATE = { A0: '-22%', A1: '-14%', A2: '-7%', B1: '-3%', B2: '+0%', C1: '+0%', C2: '+4%' };

/** True for a clip a public page plays (Material ELE); it lives in the public `escucha-3d-libre` prefix. */
export const isPublicClip = (game, level, id) => Boolean(GAMES[game]?.publicClips?.includes(`${level.toLowerCase()}-${id}`));
/** Audio folder of a clip: public clips use `escucha-3d-libre`, every other clip the protected `escucha-3d`. */
export const audioDir = (game, level, id) => (isPublicClip(game, level, id) ? 'escucha-3d-libre' : 'escucha-3d');
export const audioSrc = (game, level, id) => `/audio/${audioDir(game, level, id)}/${game}-${level.toLowerCase()}-${id}.mp3`;

/** The listening for a circle: its own one, else the first unfinished one
 * (never in a strict game, where every circle owns its listening). */
export function listeningFor(items, spot, done = [], strict = false) {
  const own = items.find(item => item.id === spot);
  if (own || (strict && spot)) return own ?? null;
  return items.find(item => !done.includes(item.id)) ?? items[0] ?? null;
}

/** "Llegaron a las [nueve] de la noche" → text parts and the hidden answers. */
export function parseGaps(source) {
  const parts = [];
  const answers = [];
  let rest = source;
  for (;;) {
    const open = rest.indexOf('[');
    if (open < 0) { parts.push(rest); break; }
    const close = rest.indexOf(']', open);
    parts.push(rest.slice(0, open));
    answers.push(rest.slice(open + 1, close));
    rest = rest.slice(close + 1);
  }
  return { parts, answers };
}

/** Accents, capitals and punctuation do not count when checking a gap. */
export function sameWord(a, b) {
  const clean = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('es').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
  return clean(a) === clean(b) && clean(a) !== '';
}

export const transcriptOf = item => item.lines.map(line => line.text).join(' ');
export const wordCount = text => (text.match(/[\p{L}\p{N}]+/gu) ?? []).length;
