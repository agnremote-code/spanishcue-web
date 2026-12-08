// Gimnasio La Estación · the old Estación del Norte of Monteclaro (1912) as
// plain data, on two floors. Down in the hall ('nave'): the great iron-and-glass
// shed with the big station clock over the reception (the old ticket windows)
// and the split-flap departures board, the treadmills that face the board, the
// squat racks, the weights zone and the big mirror, the mats of the floor room,
// andén uno where the early risers warm up, the running track along the old
// platforms beside the rails of track four, the 1925 steam locomotive «Rosalía»
// turned into a climbing wall, and, under the iron gallery along the east side,
// the boxing ring in the old left-luggage hall, the smoothie café in the old
// station canteen and the changing rooms in the old waiting room; at the south
// end the door of the new members, the pulley machine and the broken lift. Up
// on the iron gallery ('altillo', 5.5 m above the hall): the station master's
// old office (now Inés's), the physio corner, the balcony over the hall, the
// yoga studio and the indoor-cycling room. The iron stairs join the two floors
// (LIFTS). Units are metres: x grows to the east, z grows to the south, y is
// up; a heading of 0 faces +z. On the gallery y is measured from its floor;
// the renderer lifts it by ALTILLO_Y. The renderer (gimnasio3d.ts, World3D.tsx)
// only draws what is here, so movement, the circles and «nobody inside an
// object» are tested without WebGL.
import { STORY } from './story.mjs';

export const WALL = 0.3;
export const FLOORS = ['nave', 'altillo'];
export const ALTILLO_Y = 5.5;
export const FLOOR_NAMES = { nave: 'La gran nave', altillo: 'El altillo de hierro' };

const NAVE_BOUNDS = { minX: -25.6, maxX: 25.6, minZ: -47.6, maxZ: 47.6 };
const ALTILLO_BOUNDS = { minX: 14.8, maxX: 25.6, minZ: -40, maxZ: 47.6 };
export const BOUNDS = NAVE_BOUNDS;
export const boundsFor = (floor = 'nave') => (floor === 'altillo' ? ALTILLO_BOUNDS : NAVE_BOUNDS);

// Seven in the morning: you come in under the glass roof, facing the big clock.
export const SPAWN = { x: 3.5, z: -27, heading: Math.PI, floor: 'nave' };

// ------------------------------------------------------------------ areas
export const HALL = { x0: -26, x1: 26, z0: -48, z1: 48 };
// The iron gallery along the east wall, and its balcony over the hall.
export const GALLERY = { x0: 18, x1: 26, z0: -40, z1: 48 };
export const BALCONY = { x0: 14.8, x1: 18, z0: -2, z1: 6 };
// The arched glass roof: it springs from the brick walls at 12 m and rises to 22 m.
export const ROOF = { spring: 12, ridge: 22, half: 26 };
export const STAIRS = { x0: 11, x1: 18, z0: -36.4, z1: -33.4 };
export const LIFT_SHAFT = { x0: 18.3, x1: 20.9, z0: 44.2, z1: 47.6 };
export const LOCO = { x0: -20.3, x1: -17.2, z0: 4, z1: 18 };
export const RING = { x0: 20.4, x1: 25.4, z0: -27, z1: -22, top: 0.8 };
export const TRACK = { x0: -25.6, x1: -21, z0: -26, z1: 47.6 };
export const RAILS_X = -18.75;
export const ANDEN = { x0: -13, x1: -3, z0: 24, z1: 42 };
export const SUELO = { x0: -13, x1: 2, z0: -7, z1: 10 };
// The board and the clock hang on the north wall.
export const BOARD = { x0: -22, x1: -8, y0: 4, y1: 8.6 };
export const CLOCK = { x: 0, y: 9.6, r: 2.3 };
// Rooms under the gallery (ground floor) and on it.
export const CONSIGNA = { x0: 18.4, x1: 26, z0: -28, z1: -8 };
export const CANTINA = { x0: 18.4, x1: 26, z0: -8, z1: 13 };
export const ESPERA = { x0: 18.4, x1: 26, z0: 13, z1: 34 };
export const OFICINA = { x0: 22, x1: 26, z0: -40, z1: -30 };
export const YOGA = { x0: 20, x1: 26, z0: 12, z1: 26 };
export const CICLO = { x0: 20, x1: 26, z0: 28, z1: 43.6 };

// How high the camera may rise: under the gallery it stays below its floor;
// in the hall the glass roof is far above; on the gallery the roof is ~11 m up.
export function ceilingAt(x, z, floor = 'nave') {
  if (floor === 'altillo') return 10;
  if (x > GALLERY.x0 + 0.3 && z > GALLERY.z0) return ALTILLO_Y - 0.4;
  return 18;
}
export const jumpSpeedFor = (x, z, floor = 'nave') => (ceilingAt(x, z, floor) < 6 ? 5.4 : 7.6);

// ------------------------------------------------------------------ sectors
const S = (floor, id, name, x0, z0, x1, z1, sound) => ({ floor, id, name, x0, z0, x1, z1, sound });
export const SECTORS = [
  S('nave', 'recepcion', 'La recepción del gran reloj', -8, -47.6, 8, -30, 'hall'),
  S('nave', 'cintas', 'Las cintas del tablero', -25.6, -47.6, -8, -26, 'cardio'),
  S('nave', 'escalera', 'La escalera de hierro', 8, -47.6, 25.6, -28, 'hall'),
  S('nave', 'consigna', 'El ring de la antigua consigna', 18, -28, 25.6, -8, 'ring'),
  S('nave', 'cafeteria', 'La cafetería de los batidos', 15, -8, 25.6, 13, 'cafe'),
  S('nave', 'vestuarios', 'Los vestuarios de la sala de espera', 18, 13, 25.6, 34, 'lockers'),
  S('nave', 'ascensor', 'El ascensor averiado', 18, 34, 25.6, 47.6, 'hall'),
  S('nave', 'sentadilla', 'Las jaulas de sentadilla', -13, -26, 0, -11, 'weights'),
  S('nave', 'pesas', 'La zona de pesas', 0, -26, 18, -6, 'weights'),
  S('nave', 'espejo', 'El espejo grande', 3, -6, 15, 9, 'weights'),
  S('nave', 'suelo', 'La sala de suelo', -13, -11, 3, 12, 'hall'),
  S('nave', 'poleas', 'La máquina de poleas', 6, 34, 18, 47.6, 'weights'),
  S('nave', 'puerta', 'La puerta de los socios nuevos', -3, 38, 6, 47.6, 'hall'),
  S('nave', 'anden', 'El andén uno', -13, 22, -3, 44, 'hall'),
  S('nave', 'pista', 'La pista de los andenes', -25.6, -26, -20, 47.6, 'track'),
  S('nave', 'locomotora', 'La locomotora Rosalía', -20, 0, -12, 22, 'hall'),
  S('nave', 'via', 'La vía cuatro', -20, -26, -13, 47.6, 'hall'),
  S('nave', 'nave', 'La gran nave', -25.6, -47.6, 25.6, 47.6, 'hall'),
  S('altillo', 'oficina', 'La oficina del jefe de estación', 22, -40, 25.6, -30, 'office'),
  S('altillo', 'escalera-alta', 'La escalera del altillo', 14.8, -40, 22, -28, 'balcony'),
  S('altillo', 'fisio', 'El rincón de fisioterapia', 18, -28, 25.6, -8, 'studio'),
  S('altillo', 'balcon', 'El balcón sobre la nave', 14.8, -8, 25.6, 11, 'balcony'),
  S('altillo', 'yoga', 'El estudio de yoga', 20, 12, 25.6, 26, 'studio'),
  S('altillo', 'ciclo', 'La sala de ciclo', 20, 28, 25.6, 43.6, 'cycle'),
  S('altillo', 'altillo', 'El altillo de hierro', 14.8, -40, 25.6, 47.6, 'balcony'),
];
export const sectorAt = (x, z, floor = 'nave') => SECTORS.find((s) => s.floor === floor && x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1) ?? null;
// Where each regular of REGULARS (story.mjs) stays: their `near` tag → a sector.
export const NEAR_SECTORS = {
  recepcion: 'recepcion', reloj: 'recepcion', madrugadores: 'anden', pesas: 'pesas', cintas: 'cintas', pista: 'pista',
  locomotora: 'locomotora', cafeteria: 'cafeteria', suelo: 'suelo', fisio: 'fisio', yoga: 'yoga', ciclo: 'ciclo', balcon: 'balcon',
};

// ------------------------------------------------------------------ walls
// Segments [x0, z0, x1, z1, kind, floor]: the brick rooms under the gallery
// (each open to the hall through a wide doorway) and the plaster rooms on the
// gallery. The outer brick walls are the bounds.
const W = (x0, z0, x1, z1, kind, floor) => [x0, z0, x1, z1, kind, floor];
export const WALLS = [
  // The old left-luggage hall (the ring): doorway between z -19 and -15.
  W(18.4, -28, 18.4, -19, 'brick', 'nave'), W(18.4, -15, 18.4, -8, 'brick', 'nave'),
  W(18.4, -28, 25.6, -28, 'brick', 'nave'), W(18.4, -8, 25.6, -8, 'brick', 'nave'),
  // The old waiting room (changing rooms): doorway between z 21 and 25.
  W(18.4, 13, 25.6, 13, 'brick', 'nave'), W(18.4, 13, 18.4, 21, 'brick', 'nave'), W(18.4, 25, 18.4, 34, 'brick', 'nave'),
  W(18.4, 34, 25.6, 34, 'brick', 'nave'),
  // On the gallery: Inés's office (door z -34.5…-32.5), the yoga studio (door z 17…20) and the cycling room (door z 38.5…41).
  W(22, -40, 22, -34.5, 'plaster', 'altillo'), W(22, -32.5, 22, -30, 'plaster', 'altillo'), W(22, -30, 25.6, -30, 'plaster', 'altillo'),
  W(20, 12, 25.6, 12, 'plaster', 'altillo'), W(20, 26, 25.6, 26, 'plaster', 'altillo'), W(20, 12, 20, 17, 'glass', 'altillo'), W(20, 20, 20, 26, 'glass', 'altillo'),
  W(20, 28, 25.6, 28, 'plaster', 'altillo'), W(20, 28, 20, 38.5, 'glass', 'altillo'), W(20, 41, 20, 43.6, 'glass', 'altillo'), W(20, 43.6, 25.6, 43.6, 'plaster', 'altillo'),
];
export const DOORS = [
  { floor: 'nave', x: 2, z: 47.9, w: 3.2, label: 'SOCIOS NUEVOS · ENTRADA', face: 'north' },
  { floor: 'nave', x: 18.4, z: -17, w: 4, label: 'CONSIGNA · BOXEO', face: 'west' },
  { floor: 'nave', x: 18.4, z: 23, w: 4, label: 'SALA DE ESPERA · VESTUARIOS', face: 'west' },
  { floor: 'altillo', x: 22, z: -33.5, w: 2, label: 'JEFE DE ESTACIÓN', face: 'west' },
  { floor: 'altillo', x: 20, z: 18.5, w: 3, label: 'YOGA', face: 'west' },
  { floor: 'altillo', x: 20, z: 39.75, w: 2.5, label: 'CICLO', face: 'west' },
];

// The iron stairs: stand in the circle and you go up to the gallery or down to the hall.
export const LIFTS = [
  { id: 'subir', floor: 'nave', x: 9.8, z: -34.9, to: 'altillo', label: 'Subir al altillo', arrive: { x: 19.0, z: -32.2, heading: 0 } },
  { id: 'bajar', floor: 'altillo', x: 19.0, z: -35.2, to: 'nave', label: 'Bajar a la nave', arrive: { x: 8.4, z: -32.2, heading: Math.PI } },
];
export const LIFT_RADIUS = 0.9;
export function liftAt(x, z, floor = 'nave') {
  return LIFTS.find((l) => l.floor === floor && Math.hypot(l.x - x, l.z - z) < LIFT_RADIUS) ?? null;
}

// ------------------------------------------------------------------ furniture
// { floor, type, x, z, w, d, rot } — w along x, d along z before `rot`
// quarter turns (rot 0: the front of a chair faces +z; a treadmill's console
// is at its -z end, so its runner faces north, towards the board).
const F = (floor, type, x, z, w, d, rot = 0, extra = {}) => ({ floor, type, x, z, w, d, rot, ...extra });
const box2 = (floor, type, r, extra = {}) => F(floor, type, (r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2, r.x1 - r.x0, r.z1 - r.z0, 0, extra);
const TREADMILL_X = [-24, -22, -20, -18, -16, -14, -12];
const BIKE_X = [21.6, 23.2, 24.8], BIKE_Z = [30.4, 32.6, 34.8, 37.0];
// The cast-iron columns that hold the gallery, along its edge over the hall.
export const COLUMN_Z = [-39.4, -30, -22, -13.6, -6, 2, 10, 18, 26, 34, 42];
export const FURNITURE = [
  // ---- the hall: reception (the old ticket windows) under the clock.
  F('nave', 'counter', 0, -45.2, 12, 1.0),
  ...TREADMILL_X.map((x) => F('nave', 'treadmill', x, -31, 0.9, 2.0)),
  // Squat racks, a plate tree, the press benches, the dumbbell rack.
  ...[-10, -6, -2].map((x) => F('nave', 'rack', x, -21, 1.4, 1.4)),
  F('nave', 'platetree', -12.2, -14.2, 0.6, 0.6),
  ...[6, 10, 14].map((x) => F('nave', 'pressbench', x, -20, 0.5, 1.4)),
  F('nave', 'dumbbells', 9, -12.4, 6, 0.7),
  // The big mirror, freestanding, its glass facing south; the leg press machines in front of it.
  F('nave', 'mirror', 10, -5, 12, 0.3),
  F('nave', 'legpress', 5.6, -1.6, 1.2, 2.0), F('nave', 'legpress', 14.4, -1.6, 1.2, 2.0),
  F('nave', 'tripod', 11.6, -1.2, 0.5, 0.5),
  // The mats of the floor room and of the climbing wall (flat, you walk on them).
  ...[[-10, -3], [-7.6, -3], [-10, 4], [-7.6, 4], [-5, 4], [-2.6, 4], [-2.6, -3], [-1, 6.4]].map(([x, z]) => F('nave', 'mat', x, z, 1.0, 2.0, 0, { solid: false })),
  F('nave', 'crashmat', -15.9, 11, 2.6, 13.6, 0, { solid: false }),
  F('nave', 'balls', -12.4, 8.8, 0.8, 0.8),
  // Track four and the locomotive Rosalía (1925) on it, now a climbing wall.
  box2('nave', 'loco', LOCO),
  // The iron stairs up to the gallery, the columns that hold it, the broken lift.
  box2('nave', 'stairs', STAIRS),
  ...COLUMN_Z.map((z) => F('nave', 'column', 18, z, 0.4, 0.4)),
  box2('nave', 'liftshaft', LIFT_SHAFT),
  // The pulley machine (the adapted one is broken) and Marcos's wheelchair.
  F('nave', 'pulley', 11, 44.6, 3.2, 1.0),
  F('nave', 'wheelchair', 11, 42.2, 0.7, 0.8),
  // ---- the old left-luggage hall: the ring and the heavy bags.
  box2('nave', 'ring', RING),
  ...[20.8, 23, 25].map((x) => F('nave', 'bag', x, -11.2, 0.6, 0.6)),
  // ---- the old station canteen: counter, stools, a table with dominoes, a static bike outside.
  F('nave', 'cantina', 23.7, 2, 1.0, 10),
  F('nave', 'stool', 22.8, -1.6, 0.4, 0.4), F('nave', 'stool', 22.8, 5.2, 0.4, 0.4),
  F('nave', 'cafetable', 21, -5, 0.8, 0.8),
  F('nave', 'cafechair', 21, -6.0, 0.5, 0.5, 0), F('nave', 'cafechair', 21, -4.0, 0.5, 0.5, 2),
  F('nave', 'cafetable', 20.8, 9.6, 0.8, 0.8),
  F('nave', 'bike', 16.2, 10.5, 0.5, 1.1, 2),
  // ---- the old waiting room: lockers, its wooden benches and the scale.
  F('nave', 'lockers', 25.25, 23.5, 0.7, 18),
  F('nave', 'woodbench', 22.6, 18, 0.45, 3.0), F('nave', 'woodbench', 22.6, 25, 0.45, 3.0),
  F('nave', 'scale', 20.8, 31.8, 0.5, 0.5),
  // ---- the gallery.
  // The railing over the hall (open at the balcony) and the drop beyond it.
  F('altillo', 'railing', 18, (-40 + BALCONY.z0) / 2, 0.3, BALCONY.z0 + 40),
  F('altillo', 'railing', 18, (BALCONY.z1 + 47.6) / 2, 0.3, 47.6 - BALCONY.z1),
  F('altillo', 'void', (14.8 + 17.85) / 2, (-40 + BALCONY.z0) / 2, 17.85 - 14.8, BALCONY.z0 + 40),
  F('altillo', 'void', (14.8 + 17.85) / 2, (BALCONY.z1 + 47.6) / 2, 17.85 - 14.8, 47.6 - BALCONY.z1),
  box2('altillo', 'liftshaft', LIFT_SHAFT),
  // Inés's office: the station master's desk, his chair, a filing cabinet.
  F('altillo', 'desk', 24.4, -36, 1.4, 0.8), F('altillo', 'cabinet', 25.2, -31.2, 0.6, 0.6),
  // The physio corner: treatment table, wall bars, a rack of foam rollers.
  F('altillo', 'physiotable', 24, -21, 0.7, 1.9),
  F('altillo', 'wallbars', 25.3, -12, 0.5, 3.2),
  F('altillo', 'rollers', 25.2, -25.8, 0.6, 1.2),
  // The yoga studio: mats on the wooden floor and a plant.
  ...[[21.4, 14.4], [23.6, 14.6], [22.4, 23.0], [24.2, 23.4], [21.2, 21.4]].map(([x, z]) => F('altillo', 'mat', x, z, 0.8, 1.8, 1, { solid: false })),
  F('altillo', 'plant', 25.1, 12.6, 0.6, 0.6),
  // The cycling room: twelve bikes facing the instructor, and his broken speaker.
  ...BIKE_X.flatMap((x) => BIKE_Z.map((z) => F('altillo', 'bike', x, z, 0.5, 1.1))),
  F('altillo', 'speaker', 24.8, 42.8, 0.5, 0.4),
  // The balcony: two old station benches looking over the hall.
  F('altillo', 'woodbench', 15.4, 2, 0.45, 2.4),
];

// ------------------------------------------------------------------ people
const L = (skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras = [], extra = {}) =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras, ...extra });
// Dressed for the gym on the first Monday of the year: tracksuits, leggings,
// tank tops, caps; Ramiro in his dress shoes, Rosa in her canteen apron.
export const LOOKS = {
  ines: L('#e2b896', 'adult', 'f', 'ponytail', '#2a1a12', 'jacket', '#1f3a5a', 'pants', '#1a1a22', ['earrings'], { seed: 31, build: 'athletic' }),
  anibal: L('#6a4430', 'old', 'm', 'bald', '#d8d8d8', 'tshirt', '#c8202a', 'shorts', '#1a1a22', ['mustache'], { seed: 32, build: 'athletic' }),
  camila: L('#c99468', 'young', 'f', 'ponytail', '#1a1210', 'tshirt', '#2a8a7a', 'pants', '#1a1a22', [], { seed: 33, build: 'slim' }),
  oscar: L('#c48f69', 'adult', 'm', 'short', '#2a2a2a', 'shirt', '#e8ecf0', 'shorts', '#2a2a30', ['headphones'], { seed: 34 }),
  bruno: L('#b9825c', 'young', 'm', 'buzz', '#120d0b', 'tshirt', '#2a2a2a', 'shorts', '#3a3a8a', ['phone'], { seed: 35, build: 'athletic' }),
  ramiro: L('#f0d6c0', 'adult', 'm', 'short', '#3a2a1a', 'shirt', '#7a8a9a', 'jeans', '#24304a', ['beard'], { seed: 36 }),
  lucia: L('#e8c0a0', 'adult', 'f', 'bob', '#4a2a18', 'tshirt', '#e8b0b8', 'pants', '#2a2a3a', ['earrings'], { seed: 37 }),
  tomas: L('#e2b896', 'young', 'm', 'curly', '#2a1a12', 'tshirt', '#5a9ad8', 'shorts', '#1a1a22', [], { seed: 38, build: 'athletic' }),
  valentina: L('#a8724e', 'adult', 'f', 'bun', '#120d0b', 'tshirt', '#e8e0d0', 'pants', '#5a4a6a', ['scarf'], { seed: 39, build: 'slim' }),
  pilar: L('#7a4a30', 'elderly', 'f', 'curly', '#c8c8c8', 'tshirt', '#c84a7a', 'pants', '#2a2a2a', ['earrings'], { seed: 40 }),
  kevin: L('#8d5a3c', 'young', 'm', 'short', '#120d0b', 'tshirt', '#e8a020', 'shorts', '#1a1a22', ['headphones'], { seed: 41, build: 'athletic' }),
  amara: L('#5a3a28', 'adult', 'f', 'braids', '#120d0b', 'tshirt', '#f0f0f0', 'shorts', '#2a2a3a', [], { seed: 42, build: 'slim' }),
  sofi: L('#c99468', 'child', 'f', 'braids', '#2a1a12', 'tshirt', '#e05a8a', 'pants', '#2a2a40', ['helmet'], { seed: 43 }),
  gerardo: L('#a8724e', 'adult', 'm', 'short', '#2a2a2a', 'jacket', '#3a5a3a', 'pants', '#2a2a30', ['cap'], { seed: 44 }),
  joaquin: L('#c48f69', 'teen', 'm', 'curly', '#2a1a12', 'hoodie', '#2a3a8a', 'shorts', '#1a1a22', ['headphones'], { seed: 45, build: 'slim' }),
  rosa: L('#8d5a3c', 'adult', 'f', 'braids', '#120d0b', 'apron', '#c84a2a', 'skirt', '#2a2a30', ['earrings'], { seed: 46 }),
  daniela: L('#c99468', 'young', 'f', 'long', '#2a1a12', 'tshirt', '#e8a0c0', 'pants', '#1a1a22', ['earrings', 'phone'], { seed: 47, build: 'athletic' }),
  marcos: L('#b9825c', 'adult', 'm', 'short', '#1a1410', 'hoodie', '#4a4a5a', 'pants', '#2a2a30', ['beard'], { seed: 48, build: 'athletic' }),
  gloria: L('#a8724e', 'adult', 'f', 'bun', '#2a1a12', 'tshirt', '#7a6ab8', 'pants', '#2a2a30', [], { seed: 49, build: 'heavy' }),
};
const face = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);

const PLACES = {
  // ---- the hall
  recepcion: { floor: 'nave', spot: { x: 0, z: -39.4 }, npc: { x: 0.6, z: -42.6 }, pose: 'phone', mood: 'worried', look: LOOKS.ines },
  madrugadores: { floor: 'nave', spot: { x: -8, z: 30.2 }, npc: { x: -8, z: 32.8 }, pose: 'arms', mood: 'laugh', look: LOOKS.anibal },
  sentadilla: { floor: 'nave', spot: { x: -6, z: -15.9 }, npc: { x: -6, z: -18.6 }, pose: 'crouch', mood: 'pain', look: LOOKS.camila },
  // Óscar runs on the last treadmill, facing the board, on its deck.
  cinta: { floor: 'nave', spot: { x: -10, z: -30.4 }, npc: { x: -12, z: -30.8, y: 0.22, heading: Math.PI }, pose: 'run', mood: 'worried', look: LOOKS.oscar },
  // Bruno lies on the press bench under 120 kilos.
  banco: { floor: 'nave', spot: { x: 11.9, z: -17.6 }, npc: { x: 10, z: -20.5, y: 0.45, heading: 0, lying: true }, pose: 'lie', mood: 'smile', look: LOOKS.bruno },
  ramiro: { floor: 'nave', spot: { x: 2, z: 44 }, npc: { x: 2, z: 46.6 }, pose: 'read', mood: 'worried', look: LOOKS.ramiro },
  embarazo: { floor: 'nave', spot: { x: -5, z: 3.9 }, npc: { x: -5, z: 1.2, pregnant: true }, pose: 'carry', mood: 'smile', look: LOOKS.lucia },
  boxeo: { floor: 'nave', spot: { x: 21, z: -14.6 }, npc: { x: 23, z: -12.3, heading: 0 }, pose: 'fight', mood: 'furious', look: LOOKS.pilar },
  maraton: { floor: 'nave', spot: { x: -24.9, z: 27.4 }, npc: { x: -24.9, z: 30.1 }, pose: 'injured', mood: 'pain', look: LOOKS.amara },
  // Sofi hangs four metres up the side of the locomotive, in her harness, clear of its body.
  rocodromo: { floor: 'nave', spot: { x: -14.4, z: 11.2 }, npc: { x: -16.85, z: 12, y: 4, heading: -Math.PI / 2 }, pose: 'hands-up', mood: 'scared', look: LOOKS.sofi,
    extras: [{ x: -14.6, z: 13.8, pose: 'point', mood: 'angry', look: LOOKS.gerardo }] },
  batidos: { floor: 'nave', spot: { x: 19.9, z: 1.4 }, npc: { x: 22.2, z: 1.8 }, pose: 'stand', mood: 'smile', look: LOOKS.joaquin,
    extras: [{ x: 25.0, z: 2.2, heading: -Math.PI / 2, pose: 'cook', mood: 'smile', look: LOOKS.rosa }] },
  influencer: { floor: 'nave', spot: { x: 9.4, z: -0.2 }, npc: { x: 10.2, z: -2.8 }, pose: 'phone', mood: 'smile', look: LOOKS.daniela },
  // Marcos in his wheelchair in front of the broken pulley machine.
  poleas: { floor: 'nave', spot: { x: 8.3, z: 41.2 }, npc: { x: 11, z: 42.3, heading: 0, seat: true, wheelchair: true }, pose: 'sit', mood: 'worried', look: LOOKS.marcos },
  bascula: { floor: 'nave', spot: { x: 20.4, z: 27.6 }, npc: { x: 21.4, z: 30.4 }, pose: 'cry', mood: 'sad', look: LOOKS.gloria },
  // ---- the gallery
  rodilla: { floor: 'altillo', spot: { x: 20.6, z: -17.4 }, npc: { x: 23.2, z: -17.8 }, pose: 'arms', mood: 'angry', look: LOOKS.tomas },
  yoga: { floor: 'altillo', spot: { x: 22, z: 18.6 }, npc: { x: 24.6, z: 18.8, heading: -Math.PI / 2 }, pose: 'hands-up', mood: 'worried', look: LOOKS.valentina },
  ciclo: { floor: 'altillo', spot: { x: 23.2, z: 40.8 }, npc: { x: 23.2, z: 42.9, heading: Math.PI }, pose: 'arms', mood: 'worried', look: LOOKS.kevin },
  // ---- the final class under the big clock
  clasefinal: { floor: 'nave', spot: { x: 0, z: -31.6 }, npc: { x: 0, z: -34.2 }, pose: 'wave', mood: 'smile', look: LOOKS.ines,
    extras: [
      { x: -1.9, z: -34.6, pose: 'arms', mood: 'laugh', look: LOOKS.ramiro },
      { x: 1.9, z: -34.6, pose: 'dance', mood: 'laugh', look: LOOKS.anibal },
    ] },
};
for (const p of Object.values(PLACES)) {
  if (p.npc.heading == null) p.npc.heading = face(p.npc, p.spot);
  for (const e of p.extras ?? []) if (e.heading == null) e.heading = face(e, p.spot);
}

export const SCENES = STORY.map((story) => ({ ...story, ...PLACES[story.id] }));
export const SCENE_IDS = SCENES.map((s) => s.id);
export const sceneById = (id) => SCENES.find((s) => s.id === id);
export const SPOT_RADIUS = 1.1;

// ------------------------------------------------------------------ the regulars
// Seventeen regulars who stay put and talk to you (E): see invitados.mjs and
// REGULARS in story.mjs (same order, same floor, near the same place).
export const CROWD = [
  { floor: 'nave', x: 7.2, z: -45.6, heading: -0.6, pose: 'carry', mood: 'smile' }, // Nerea, towels and locker keys
  { floor: 'nave', x: -3.4, z: -40.6, heading: Math.PI, pose: 'arms', mood: 'neutral' }, // Don Fermín, looks at the clock
  { floor: 'nave', x: -11.2, z: 32.6, heading: 1.2, pose: 'crouch', mood: 'laugh' }, // Yolanda, push-ups
  { floor: 'nave', x: 4.2, z: -13.4, heading: 0.8, pose: 'sweep', mood: 'smile' }, // Iván, cleans and sings zarzuela
  { floor: 'nave', x: -16, z: -30.6, y: 0.22, heading: Math.PI, pose: 'run', mood: 'smile' }, // Mariela, on a treadmill
  { floor: 'nave', x: 13.6, z: -13.6, heading: -0.6, pose: 'arms', mood: 'neutral' }, // Lorenzo, Míster Monteclaro 1999
  { floor: 'nave', x: -20.5, z: 22.5, heading: -1.6, pose: 'stand', mood: 'smile' }, // Begoña, runs at two
  { floor: 'nave', x: -20.5, z: -8, heading: 1.4, pose: 'phone', mood: 'neutral' }, // Wilmer, between deliveries
  { floor: 'nave', x: -15.2, z: 8.6, heading: -1.2, pose: 'arms', mood: 'neutral' }, // Celeste, belays the ropes
  { floor: 'nave', x: 21, z: -5.85, heading: 0, pose: 'sit', seat: true, mood: 'smile' }, // Don Anselmo, dominoes
  { floor: 'nave', x: 16.2, z: 10.5, heading: Math.PI, pose: 'bike', seat: true, mood: 'neutral' }, // Rubén, studies on the static bike
  { floor: 'nave', x: -10, z: -2, heading: 0.6, pose: 'ground', mood: 'smile' }, // Alba, stretches
  { floor: 'altillo', x: 23.4, z: -12.6, heading: -2.4, pose: 'point', mood: 'neutral' }, // Óliver, physio
  { floor: 'altillo', x: 22.4, z: 23.0, heading: Math.PI / 2, pose: 'ground', mood: 'smile' }, // Inma, yoga since 2015
  { floor: 'altillo', x: 21.6, z: 30.4, heading: 0, pose: 'bike', seat: true, mood: 'laugh' }, // Jonathan, cycling
  { floor: 'altillo', x: 16.0, z: 4.4, heading: -Math.PI / 2, pose: 'arms', mood: 'smile' }, // Doña Pura, sauna and chat
  { floor: 'altillo', x: 16.4, z: -0.6, heading: -Math.PI / 2, pose: 'phone', mood: 'surprised' }, // Kenji, photographs the station
];

// More people training: they don't stop to talk (their circles are charlas).
export const FILLERS = [
  // Los Madrugadores warm up on andén uno.
  { floor: 'nave', x: -11, z: 36.4, heading: 0.4, pose: 'dance', mood: 'laugh', old: true },
  { floor: 'nave', x: -8.6, z: 37.6, heading: Math.PI, pose: 'arms', mood: 'smile', old: true },
  { floor: 'nave', x: -5.6, z: 36.0, heading: -0.6, pose: 'wave', mood: 'smile', old: true },
  { floor: 'nave', x: -4.6, z: 32.4, heading: -1.6, pose: 'dance', mood: 'laugh', old: true },
  { floor: 'nave', x: -10.8, z: 29.4, heading: 1.0, pose: 'arms', mood: 'neutral', old: true },
  { floor: 'nave', x: -5.4, z: 39.6, heading: Math.PI, pose: 'stand', mood: 'sleepy', old: true },
  // On the treadmills, facing the board.
  { floor: 'nave', x: -24, z: -30.6, y: 0.22, heading: Math.PI, pose: 'run', mood: 'neutral' },
  { floor: 'nave', x: -20, z: -30.6, y: 0.22, heading: Math.PI, pose: 'run', mood: 'smile' },
  { floor: 'nave', x: -18, z: -30.6, y: 0.22, heading: Math.PI, pose: 'run', mood: 'worried' },
  // Squats and weights.
  { floor: 'nave', x: -10, z: -18.6, heading: Math.PI, pose: 'crouch', mood: 'pain' },
  { floor: 'nave', x: -2, z: -18.6, heading: Math.PI, pose: 'arms', mood: 'neutral' },
  { floor: 'nave', x: 6, z: -20.5, y: 0.45, heading: 0, pose: 'lie', lying: true, mood: 'pain' },
  { floor: 'nave', x: 14, z: -16.8, heading: Math.PI, pose: 'carry', mood: 'neutral' },
  // The mats.
  { floor: 'nave', x: -9.6, z: 3.2, heading: 0, pose: 'lie', lying: true, mood: 'sleepy' },
  { floor: 'nave', x: -1, z: 6.2, heading: -2.4, pose: 'ground', mood: 'smile' },
  { floor: 'nave', x: -2.6, z: -3.6, heading: 0.6, pose: 'crouch', mood: 'neutral' },
  // Sparring in the ring and at the bags.
  { floor: 'nave', x: 22, z: -24.5, y: 0.8, heading: Math.PI / 2, pose: 'fight', mood: 'angry' },
  { floor: 'nave', x: 23.8, z: -24.5, y: 0.8, heading: -Math.PI / 2, pose: 'fight', mood: 'laugh' },
  { floor: 'nave', x: 25, z: -12.3, heading: 0, pose: 'fight', mood: 'angry' },
  // The canteen and the changing rooms.
  { floor: 'nave', x: 21, z: -4.15, heading: Math.PI, pose: 'sit', seat: true, mood: 'laugh', old: true },
  { floor: 'nave', x: 23.6, z: 16.4, heading: -1.4, pose: 'arms', mood: 'neutral' },
  { floor: 'nave', x: -1.4, z: 18, heading: 2.2, pose: 'phone', mood: 'smile' },
  // The gallery: a patient on the physio table, yoga, cycling.
  { floor: 'altillo', x: 24, z: -21.6, y: 0.75, heading: 0, pose: 'lie', lying: true, mood: 'pain' },
  { floor: 'altillo', x: 21.4, z: 14.4, heading: Math.PI / 2, pose: 'ground', mood: 'sleepy' },
  { floor: 'altillo', x: 23.6, z: 14.6, heading: Math.PI / 2, pose: 'ground', mood: 'smile' },
  { floor: 'altillo', x: 24.2, z: 23.4, heading: Math.PI / 2, pose: 'ground', mood: 'neutral' },
  ...[[23.2, 30.4], [24.8, 30.4], [21.6, 32.6], [24.8, 32.6], [23.2, 34.8], [21.6, 37.0], [24.8, 37.0]].map(([x, z], i) => ({ floor: 'altillo', x, z, heading: 0, pose: 'bike', seat: true, mood: ['smile', 'worried', 'laugh', 'neutral', 'smile', 'pain', 'laugh'][i] })),
];

// People who move: two runners on the track of the old platforms, a trainer
// carrying towels across the hall, a member walking along the gallery.
const P = (skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras = [], seed = 0) => L(skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras, { seed });
export const WALKERS = [
  { floor: 'nave', look: P('#c99468', 'young', 'm', 'short', '#1a1210', 'tshirt', '#e8e8e8', 'shorts', '#1a1a22', ['headphones'], 901), path: [[-22.2, -24], [-22.2, 46], [-22.2, -24]], speed: 3.2, pause: 1, run: true },
  { floor: 'nave', look: P('#e8c0a0', 'adult', 'f', 'ponytail', '#6a3a1a', 'tshirt', '#2a6ab8', 'pants', '#1a1a22', [], 902), path: [[-23.6, 46], [-23.6, -24], [-23.6, 46]], speed: 2.8, pause: 2, delay: 9, run: true },
  { floor: 'nave', look: P('#8d5a3c', 'adult', 'm', 'short', '#120d0b', 'tshirt', '#1f3a5a', 'pants', '#1a1a22', [], 903), path: [[1, -27], [1, 22]], speed: 1.0, pause: 3, carry: true },
  { floor: 'altillo', look: P('#e2b896', 'young', 'f', 'long', '#3a2416', 'hoodie', '#c8c0b0', 'pants', '#2a2a30', [], 904), path: [[19.0, -28], [19.0, 42]], speed: 0.9, pause: 4 },
];

// Short lines people say as you walk past (shown as bubbles near them).
export const CHATTER = [
  '¡Una más, que tú puedes!', '¿Te queda mucho en esta máquina?', 'Este año sí que sí.', 'Me duele todo y es lunes.', '¿Quién ha dejado las pesas en el suelo?',
  'Respira, respira…', '¿A qué hora es la clase de ciclo?', 'Hoy hay más gente que nunca.', 'Mira qué reloj tan bonito.', '¿Me pasas una toalla?',
  'Tres series de doce, ¿no?', 'Huele a batido de plátano.', 'Mañana no me levanto.', 'Esto antes era una estación de tren.', '¡Agua, por favor!',
];

// Nerea on the old station PA, and Marcelo phoning in from his sofa.
export const ANNOUNCEMENTS = [
  'Megafonía, Nerea: buenos días y bienvenidos al Gimnasio La Estación. Hoy es el primer lunes de 2027. Por favor, limpien las máquinas después de usarlas.',
  'Megafonía, Nerea: atención, el ascensor al altillo no funciona. Usen la escalera de hierro, junto a la recepción.',
  'Megafonía, Nerea: la clase de yoga de las once empieza en el estudio del altillo. Traigan su toalla.',
  'Marcelo, por teléfono desde su sofá: ¡Que nadie levante sin calentar! Lo digo yo, que me rompí la pierna esquiando.',
  'Megafonía, Nerea: Doña Rosa tiene batidos de plátano recién hechos en la cafetería. Los de proteína, también.',
  'Megafonía, Nerea: la locomotora Rosalía no es un banco. Para sentarse, hay bancos en el andén uno.',
  'Marcelo, otra vez por teléfono: solo quería saber cómo va todo. No, no necesito nada. Bueno, sí: que alguien me traiga un batido.',
  'Megafonía, Nerea: a las ocho y media de la tarde, clase para todos bajo el gran reloj. Pasen por la nave.',
];

// ------------------------------------------------------------------ colliders
const box = (x0, z0, x1, z1) => ({ x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1) });
export function footprint(item) {
  const turned = item.rot === 1 || item.rot === 3;
  const w = turned ? item.d : item.w, d = turned ? item.w : item.d;
  return box(item.x - w / 2, item.z - d / 2, item.x + w / 2, item.z + d / 2);
}
export function wallBox([x0, z0, x1, z1]) {
  const h = WALL / 2;
  return x0 === x1 ? box(x0 - h, z0, x1 + h, z1) : box(x0, z0 - h, x1, z1 + h);
}

const NOT_SOLID = new Set(['mat', 'crashmat']);
const TALL = new Set(['loco', 'stairs', 'liftshaft', 'lockers', 'mirror', 'pulley']);
// How high you stand after jumping onto something (Space).
const TOPS = { treadmill: 0.22, pressbench: 0.45, ring: 0.8, counter: 1.05, cantina: 1.1, stool: 0.7, cafetable: 0.75, cafechair: 0.46, woodbench: 0.45, scale: 0.08,
  physiotable: 0.75, desk: 0.78, bike: 0.9, wheelchair: 0.5, legpress: 0.6, dumbbells: 0.9, speaker: 0.5, balls: 0.6, cabinet: 1.2, platetree: 1.1, rollers: 0.9, plant: 1.2 };
export function topOf(item) { return TOPS[item.type] ?? null; }

export function cameraBlockers(floor = 'nave') {
  return [...WALLS.filter((w) => w[5] === floor).map(wallBox), ...FURNITURE.filter((f) => f.floor === floor && TALL.has(f.type)).map(footprint)];
}

export function scenePeople(floor = 'nave') {
  return SCENES.filter((s) => s.floor === floor).flatMap((s) => [s.npc, ...(s.extras ?? [])]);
}
export function solidsFor(floor = 'nave') {
  const walls = WALLS.filter((w) => w[5] === floor).map((w) => ({ ...wallBox(w), prop: 'wall' }));
  const things = FURNITURE.filter((f) => f.floor === floor && f.solid !== false && !NOT_SOLID.has(f.type)).map((f) => ({ ...footprint(f), ...(topOf(f) != null ? { top: topOf(f) } : {}), prop: f.type }));
  // Sofi hangs on the climbing wall: she is not in your way down on the mats.
  const people = scenePeople(floor).filter((p) => !(p.y > 2)).map((p) => ({ ...box(p.x - 0.3, p.z - 0.3, p.x + 0.3, p.z + 0.3), person: true }));
  return [...walls, ...things, ...people];
}

// The white circle under the player, if any (on this floor).
export function spotAt(x, z, floor = 'nave', radius = SPOT_RADIUS) {
  let best = null, distance = radius;
  for (const scene of SCENES) {
    if (scene.floor !== floor) continue;
    const d = Math.hypot(scene.spot.x - x, scene.spot.z - z);
    if (d < distance) { distance = d; best = scene.id; }
  }
  return best;
}

// The closest circle not played yet, on this floor.
export function nextSpot(x, z, done = [], floor = 'nave') {
  let best = null, distance = Infinity;
  for (const scene of SCENES) {
    if (done.includes(scene.id) || scene.floor !== floor) continue;
    const d = Math.hypot(scene.spot.x - x, scene.spot.z - z);
    if (d < distance) { distance = d; best = scene; }
  }
  return best;
}

// Where the player stands when a scene opens: in the circle, facing the person.
export function sceneFraming(scene) {
  const dx = scene.npc.x - scene.spot.x, dz = scene.npc.z - scene.spot.z;
  return { x: scene.spot.x, z: scene.spot.z, heading: Math.atan2(dx, dz), floor: scene.floor };
}

// One frame of the white circles: a circle opens once the player has stood
// still in it; it stays spent until they walk out.
export function circleStep(circle, here, opened, speed, dt) {
  let { inside: at, still, spent } = circle;
  if (opened) return { inside: null, still: 0, spent: opened, open: null };
  if (here !== at) { at = here; still = 0; if (!here) spent = null; }
  still = at && speed < 0.3 ? still + dt : 0;
  const open = at && spent !== at && still > 0.45 ? at : null;
  if (open) spent = open;
  return { inside: at, still, spent, open };
}

// A walker's position after `t` seconds on its loop (with pauses).
export function walkerAt(walker, t) {
  const pts = walker.path;
  const legs = pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return { p, q, len: Math.hypot(q[0] - p[0], q[1] - p[1]) }; });
  const pause = walker.pause ?? 0;
  const total = legs.reduce((s, l) => s + l.len / walker.speed + pause, 0) || 1;
  let left = (((t + (walker.delay ?? 0)) % total) + total) % total;
  for (const leg of legs) {
    const walk = leg.len / walker.speed;
    if (left < walk) {
      const k = walk ? left / walk : 0;
      return { x: leg.p[0] + (leg.q[0] - leg.p[0]) * k, z: leg.p[1] + (leg.q[1] - leg.p[1]) * k, heading: Math.atan2(leg.q[0] - leg.p[0], leg.q[1] - leg.p[1]), moving: true };
    }
    left -= walk;
    if (left < pause) return { x: leg.q[0], z: leg.q[1], heading: Math.atan2(leg.q[0] - leg.p[0], leg.q[1] - leg.p[1]), moving: false };
    left -= pause;
  }
  return { x: pts[0][0], z: pts[0][1], heading: 0, moving: false };
}

// Landmarks with a conversation circle of their own (charlas-3d).
export const LANDMARKS = [
  { floor: 'nave', id: 'reloj', x: -5.6, z: -41.4, r: 1.2, title: 'El gran reloj de la estación', intro: 'Funciona desde 1912. Ha visto trenes, despedidas y, ahora, mucho sudor.', themes: ['tiempo', 'historia'] },
  { floor: 'nave', id: 'tablero', x: -15, z: -39.6, r: 1.2, title: 'El tablero de salidas', intro: 'Las letras giran con un ruido seco. Donde antes ponía «Madrid 07:15», ahora hay metas de los socios.', themes: ['viaje', 'tiempo'] },
  { floor: 'nave', id: 'placa', x: RAILS_X, z: 2.2, r: 1.2, title: 'La placa de la Rosalía', intro: '«Rosalía · 1925 · vía cuatro». Hoy lleva presas de colores y cuerdas.', themes: ['transporte', 'historia'] },
  { floor: 'nave', id: 'vias', x: RAILS_X, z: 34, r: 1.2, title: 'Las vías del andén cuatro', intro: 'Los raíles siguen en el suelo, al lado de la pista. Por aquí salió el último tren en 1998.', themes: ['transporte', 'viaje'] },
  { floor: 'nave', id: 'banco-espera', x: 21.2, z: 16.2, r: 1.1, title: 'El banco de la sala de espera', intro: 'Madera vieja con iniciales grabadas: «J y M, 1964».', themes: ['amor', 'historia'] },
  { floor: 'altillo', id: 'balcon', x: 16.6, z: 1.6, r: 1.1, title: 'El balcón sobre la nave', intro: 'Desde aquí se ve todo el gimnasio, el tablero y el techo de cristal.', themes: ['deporte', 'persona'] },
  { floor: 'altillo', id: 'oficina', x: 23.6, z: -33.2, r: 1.0, title: 'La gorra del jefe de estación', intro: 'Una gorra con galones cuelga de un clavo desde 1998. Inés no la quita nunca.', themes: ['trabajo', 'historia'] },
];
