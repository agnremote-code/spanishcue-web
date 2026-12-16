// Museo de Valdelira as plain data. One palace of 1752 on a city square, on
// a November night when the doors stay open, free, from eight to three: the
// square with the queue, the kiosk and the taxi rank to the south (+z); the
// entrance hall with the turnstile, the shop and the cloakroom; the café to
// the west and the restoration workshop to the east; then the painting
// gallery, the open sculpture courtyard in the middle of the palace and the
// antiquities room with its display cases and the Roman mosaic; at the back
// the tapestry room, the great dinosaur hall, the storage («el almacén del
// sótano», down a few steps) and, up the east stairs, the roof terrace with
// the city lights. Units are metres: x grows to the east, z grows to the south
// (the square), y is up; a heading of 0 faces +z. The renderer (museo3d.ts,
// World3D.tsx) only draws what is here, so movement, the circles and «nobody
// inside an object» are tested without WebGL.
import { STORY } from './story.mjs';

export const WALL = 0.4;
export const BOUNDS = { minX: -48, maxX: 48, minZ: -38, maxZ: 46 };

// You cross the square at eight, facing the bronze door of the palace.
export const SPAWN = { x: 6, z: 36, heading: Math.PI };

// ------------------------------------------------------------------ areas
export const PALACIO = { x0: -34, x1: 34, z0: -30, z1: 14 };
export const CAFETERIA = { x0: -34, x1: -16, z0: 2, z1: 14 };
export const TIENDA = { x0: -16, x1: -8, z0: 2, z1: 14 };
export const VESTIBULO = { x0: -8, x1: 8, z0: 2, z1: 14 };
export const GUARDARROPA = { x0: 8, x1: 16, z0: 2, z1: 14 };
export const TALLER = { x0: 16, x1: 34, z0: 2, z1: 14 };
export const GALERIA = { x0: -34, x1: -8, z0: -12, z1: 2 };
export const PATIO = { x0: -8, x1: 8, z0: -12, z1: 2 };
export const ANTIGUEDADES = { x0: 8, x1: 34, z0: -12, z1: 2 };
export const TAPICES = { x0: -34, x1: -16, z0: -30, z1: -12 };
export const DINOSAURIOS = { x0: -16, x1: 10, z0: -30, z1: -12 };
export const ALMACEN = { x0: 10, x1: 22, z0: -30, z1: -12 };
export const AZOTEA = { x0: 22, x1: 34, z0: -30, z1: -12 };
export const PLAZA = { x0: -48, x1: 48, z0: 14, z1: 46 };
export const COLA = { x0: -30, x1: 30, z0: 20, z1: 26 };

const inside = (r, x, z) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1;
// How high the camera may rise: the palace has tall ceilings, the courtyard
// and the roof terrace are open to the sky, and so is the square.
export function ceilingAt(x, z) {
  if (inside(PATIO, x, z) || inside(AZOTEA, x, z)) return 14;
  if (inside(PALACIO, x, z)) return 4.4;
  return 14;
}
export const roofed = (x, z) => ceilingAt(x, z) < 8;
// Under a ceiling the jump is short (no head through the plaster).
export const jumpSpeedFor = (x, z) => (ceilingAt(x, z) < 6 ? 6.2 : 7.6);

// ------------------------------------------------------------------ sectors
const S = (id, name, r, sound) => ({ id, name, x0: r.x0, z0: r.z0, x1: r.x1, z1: r.z1, sound });
export const SECTORS = [
  S('cafeteria', 'La cafetería', CAFETERIA, 'cafe'),
  S('tienda', 'La tienda del museo', TIENDA, 'room'),
  S('vestibulo', 'El vestíbulo', VESTIBULO, 'hall'),
  S('guardarropa', 'El guardarropa', GUARDARROPA, 'room'),
  S('taller', 'El taller de restauración', TALLER, 'workshop'),
  S('galeria', 'La galería de pintura', GALERIA, 'hall'),
  S('patio', 'El patio de las esculturas', PATIO, 'courtyard'),
  S('antiguedades', 'La sala de antigüedades', ANTIGUEDADES, 'hall'),
  S('tapices', 'La sala de los tapices', TAPICES, 'quiet'),
  S('dinosaurios', 'La sala de los dinosaurios', DINOSAURIOS, 'hall'),
  S('almacen', 'El almacén del sótano', ALMACEN, 'quiet'),
  S('azotea', 'La azotea', AZOTEA, 'roof'),
  S('cola', 'La cola de la plaza', COLA, 'street'),
  S('plaza', 'La plaza del museo', { x0: PLAZA.x0, x1: PLAZA.x1, z0: PLAZA.z0, z1: PLAZA.z1 }, 'street'),
];
export const sectorAt = (x, z) => SECTORS.find((s) => x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1) ?? null;

// ------------------------------------------------------------------ walls
// Segments [x0, z0, x1, z1, kind]: 'wall' the thick stone walls of the palace,
// 'inner' the plastered walls between the rooms, 'arcade' the arches round the
// courtyard (solid between the openings), 'parapet' the low balustrade of the
// roof terrace, 'rail' the bollards and ropes of the queue. Gaps are doors.
const W = (x0, z0, x1, z1, kind = 'wall') => [x0, z0, x1, z1, kind];
function alongZ(x, z0, z1, kind, holes = []) {
  const out = []; let at = z0;
  for (const [z, w] of [...holes].sort((a, b) => a[0] - b[0])) { if (z - w / 2 > at) out.push(W(x, at, x, z - w / 2, kind)); at = z + w / 2; }
  if (z1 > at) out.push(W(x, at, x, z1, kind));
  return out;
}
function alongX(z, x0, x1, kind, holes = []) {
  const out = []; let at = x0;
  for (const [x, w] of [...holes].sort((a, b) => a[0] - b[0])) { if (x - w / 2 > at) out.push(W(at, z, x - w / 2, z, kind)); at = x + w / 2; }
  if (x1 > at) out.push(W(at, z, x1, z, kind));
  return out;
}
export const WALLS = [
  // The palace: the bronze door in the middle of the façade; the back of the roof terrace is a balustrade.
  ...alongX(PALACIO.z1, PALACIO.x0, PALACIO.x1, 'wall', [[0, 2.6]]),
  ...alongX(PALACIO.z0, PALACIO.x0, AZOTEA.x0, 'wall'), ...alongX(PALACIO.z0, AZOTEA.x0, AZOTEA.x1, 'parapet'),
  ...alongZ(PALACIO.x0, PALACIO.z0, PALACIO.z1, 'wall'),
  ...alongZ(PALACIO.x1, PALACIO.z0, AZOTEA.z1, 'parapet'), ...alongZ(PALACIO.x1, AZOTEA.z1, PALACIO.z1, 'wall'),
  // Between the front rooms and the middle rooms: café → gallery, hall → courtyard, workshop → antiquities.
  ...alongX(2, PALACIO.x0, -8, 'inner', [[-25, 1.8]]),
  ...alongX(2, -8, 8, 'arcade', [[-4.5, 2.0], [0, 2.6], [4.5, 2.0]]),
  ...alongX(2, 8, PALACIO.x1, 'inner', [[25, 1.8]]),
  // Between the middle rooms and the back rooms: gallery → tapestries, courtyard → dinosaurs,
  // antiquities → storage (the steps down) and → the stairs up to the roof.
  ...alongX(-12, PALACIO.x0, -8, 'inner', [[-25, 1.8]]),
  ...alongX(-12, -8, 8, 'arcade', [[0, 2.6]]),
  ...alongX(-12, 8, PALACIO.x1, 'inner', [[16, 1.6], [28, 1.8]]),
  // The front rooms: café | shop | hall | cloakroom | workshop.
  ...alongZ(-16, 2, PALACIO.z1, 'inner', [[8, 1.8]]),
  ...alongZ(-8, 2, PALACIO.z1, 'inner', [[8, 1.8]]),
  ...alongZ(8, 2, PALACIO.z1, 'inner', [[8, 1.8]]),
  ...alongZ(16, 2, PALACIO.z1, 'inner', [[8, 1.6]]),
  // The middle rooms: gallery | courtyard | antiquities (the arcades of the courtyard).
  ...alongZ(-8, -12, 2, 'arcade', [[-8.5, 2.0], [-5, 2.4], [-1.5, 2.0]]),
  ...alongZ(8, -12, 2, 'arcade', [[-8.5, 2.0], [-5, 2.4], [-1.5, 2.0]]),
  // The back rooms: tapestries | dinosaurs | storage | roof terrace.
  ...alongZ(-16, PALACIO.z0, -12, 'inner', [[-21, 2.0]]),
  ...alongZ(10, PALACIO.z0, -12, 'inner', [[-21, 1.6]]),
  ...alongZ(22, PALACIO.z0, -12, 'inner'),
  // The queue on the square: a line of bollards with a red rope, open at both ends.
  // A gap in the rope east of the leaflet table: the staff lane to the door.
  ...alongX(COLA.z0, -24, 24, 'rail', [[8.5, 2.4]]),
];
export const DOORS = [
  { x: 0, z: PALACIO.z1, w: 2.6, label: 'MUSEO DE VALDELIRA', face: 'south' },
  { x: -25, z: 2, w: 1.8, label: 'GALERÍA DE PINTURA', face: 'south' },
  { x: 25, z: 2, w: 1.8, label: 'ANTIGÜEDADES', face: 'south' },
  { x: -25, z: -12, w: 1.8, label: 'TAPICES', face: 'south' },
  { x: 0, z: -12, w: 2.6, label: 'DINOSAURIOS', face: 'south' },
  { x: 16, z: -12, w: 1.6, label: 'ALMACÉN', face: 'south' },
  { x: 28, z: -12, w: 1.8, label: 'AZOTEA', face: 'south' },
  { x: -16, z: 8, w: 1.8, label: 'CAFETERÍA', face: 'east' },
  { x: -8, z: 8, w: 1.8, label: 'TIENDA', face: 'east' },
  { x: 8, z: 8, w: 1.8, label: 'GUARDARROPA', face: 'west' },
  { x: 16, z: 8, w: 1.6, label: 'TALLER', face: 'west' },
];

// ------------------------------------------------------------------ furniture
// { type, x, z, w, d, rot } — w along x, d along z before `rot` quarter turns
// (rot 0: the front of a chair, a bench or a painting faces +z).
const F = (type, x, z, w, d, rot = 0, extra = {}) => ({ type, x, z, w, d, rot, ...extra });
// Paintings hang on the walls (rot says which way they look); `art` picks the canvas.
const P = (x, z, w, rot, art) => F('painting', x, z, rot % 2 ? 0.12 : w, rot % 2 ? w : 0.12, rot, { art, solid: false });
export const FURNITURE = [
  // The square: the kiosk, the lampposts, two plane trees, the taxi rank and the leaflet table.
  F('kiosk', -32.0, 34.0, 3.0, 3.0), F('tree', -18.0, 38.0, 1.0, 1.0), F('tree', 20.0, 38.0, 1.0, 1.0), F('tree', 36.0, 22.0, 1.0, 1.0),
  ...[[-12, 17], [12, 17], [-36, 19], [36, 30]].map(([x, z]) => F('lamppost', x, z, 0.3, 0.3)),
  F('car', 26.0, 42.0, 4.2, 1.8, 0, { color: '#f2f2ee', taxi: true }), F('car', 34.0, 42.0, 4.2, 1.8, 0, { color: '#2a3a5a' }),
  F('leaflets', 6.0, 17.2, 1.6, 0.7), F('banner', 0, 14.25, 6.0, 0.1, 0, { solid: false }),
  // The entrance hall: the turnstile, the information desk, the grand staircase (drawn, not climbed).
  F('turnstile', -3.0, 6.0, 1.4, 0.5), F('turnstile', 3.0, 6.0, 1.4, 0.5), F('desk', 5.6, 11.6, 2.4, 0.8), F('staircase', 0, 3.2, 3.6, 1.6),
  // The shop: shelves of books and postcards, the counter.
  F('shelf', -15.4, 10.0, 0.6, 5.0), F('shelf', -12.0, 13.4, 4.0, 0.6), F('counter', -12.0, 4.0, 3.0, 0.7), F('postcards', -9.0, 12.4, 0.6, 0.6),
  // The cloakroom: the long counter and the racks of coats behind it.
  F('counter', 12.0, 5.2, 4.0, 0.7), F('coatrack', 10.0, 3.0, 2.6, 0.5), F('coatrack', 14.0, 3.0, 2.6, 0.5), F('bench', 15.2, 11.0, 0.45, 2.4, 3),
  // The café: the bar, four round tables with chairs.
  F('bar', -31.6, 8.0, 1.0, 6.0),
  ...[[-28, 8], [-23, 5], [-23, 11], [-19, 8]].flatMap(([x, z]) => [F('cafetable', x, z, 0.9, 0.9), F('chair', x, z - 1.05, 0.5, 0.5, 0), F('chair', x, z + 1.05, 0.5, 0.5, 2)]),
  // The workshop: Bruno's easel with the still life, the work table, the solvent cabinet.
  F('easel', 25.0, 9.6, 1.4, 0.9), F('worktable', 30.0, 11.8, 2.6, 1.0), F('cabinet', 33.2, 6.0, 0.7, 2.4), F('lamp', 22.6, 10.8, 0.5, 0.5),
  // The painting gallery: two benches in the middle, paintings on every wall.
  F('bench', -21.0, -4.6, 2.6, 0.5), F('bench', -14.0, -4.6, 2.6, 0.5),
  P(-30.0, -11.7, 2.2, 0, 'retrato'), P(-22.0, -11.7, 1.6, 0, 'remedios'), P(-16.0, -11.7, 2.4, 0, 'bodegon'), P(-11.4, -11.7, 1.8, 0, 'paisaje'),
  P(-33.7, -5.0, 3.0, 1, 'esposos'), P(-28.0, 1.7, 2.0, 2, 'marina'), P(-19.0, 1.7, 2.6, 2, 'azul'), P(-12.0, 1.7, 1.6, 2, 'retrato2'),
  // The courtyard: «El abrazo» in the middle, two marble statues, a fountain, orange trees in pots.
  F('statue', -1.5, -6.5, 1.6, 1.6, 0, { art: 'abrazo' }), F('statue', -5.6, -9.6, 1.2, 1.2, 0, { art: 'venus' }), F('statue', 5.6, -9.6, 1.2, 1.2, 0, { art: 'atleta' }),
  F('pot', -6.4, 0.6, 0.8, 0.8), F('pot', 6.4, 0.6, 0.8, 0.8), F('pot', 6.4, -3.6, 0.8, 0.8),
  // The antiquities room: the little clay horse, the central case with the head, the donations case, the mosaic floor, amphorae.
  F('vitrine', 20.0, -10.8, 1.4, 0.9, 0, { art: 'caballito' }), F('vitrine', 21.0, -3.6, 1.2, 1.2, 0, { art: 'cabeza' }), F('vitrine', 30.4, -1.6, 1.4, 0.9, 2, { art: 'caja' }),
  F('mosaic', 14.0, -4.0, 4.0, 4.0, 0, { solid: false }), F('amphora', 9.0, -11.2, 0.6, 0.6), F('amphora', 33.2, -11.2, 0.6, 0.6), F('amphora', 33.2, -6.0, 0.6, 0.6),
  // The tapestry room: the hunting tapestries, the bench, the stopped clock.
  F('tapestry', -25.0, -29.7, 7.0, 0.12, 0, { solid: false }), F('tapestry', -33.7, -21.0, 0.12, 6.0, 1, { solid: false }),
  F('bench', -25.0, -21.0, 2.4, 0.5), F('clock', -17.0, -28.6, 0.7, 0.5),
  // The dinosaur hall: the tyrannosaurus, the diplodocus, the lectern of tonight's talk and rows of folding chairs.
  F('trex', -9.0, -21.0, 6.6, 2.4), F('diplodocus', 2.0, -22.4, 7.0, 2.0), F('lectern', 6.6, -27.4, 0.5, 0.5),
  ...[-27.4, -25.8].flatMap((z) => [-1.0, 0.0, 1.0, 2.0, 3.0].map((x) => F('chair', x, z, 0.5, 0.5, 1))),
  F('cart', -4.0, -28.4, 0.6, 1.0),
  // The storage: metal shelves of boxes, a crate marked 1936, a big map chest.
  ...[[12.6, -16.0], [12.6, -22.0], [12.6, -28.0]].map(([x, z]) => F('rack', x, z, 0.8, 4.0)),
  F('rack', 19.4, -28.6, 4.0, 0.8), F('crate', 19.6, -16.2, 1.4, 1.0), F('chest', 19.4, -22.0, 1.0, 2.0),
  // The roof terrace: the stairhead, two benches facing the city, the bells of the cathedral far off.
  F('stairhead', 24.0, -14.0, 2.6, 2.6), F('bench', 30.0, -27.6, 2.4, 0.5, 2), F('bench', 31.6, -18.0, 0.5, 2.4, 1), F('telescope', 32.6, -28.8, 0.4, 0.4),
];

// ------------------------------------------------------------------ scenes
const L = (skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras = [], extra = {}) =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras, ...extra });
export const LOOKS = {
  ines: L('#e2b896', 'elderly', 'f', 'bob', '#a8a8a8', 'suit', '#2a2a3a', 'pants', '#1e1e24', ['glasses', 'earrings'], { seed: 11 }),
  aurelio: L('#b9825c', 'old', 'm', 'short', '#e8e8e8', 'suit', '#5a4a3a', 'pants', '#3a3028', ['mustache', 'hat'], { seed: 12 }),
  julia: L('#f0d6c0', 'young', 'f', 'long', '#3a2416', 'coat', '#c84a3a', 'jeans', '#24304a', ['earrings'], { seed: 13 }),
  martin: L('#e2b896', 'young', 'm', 'short', '#2a1a12', 'jacket', '#2a3a4a', 'pants', '#2a2a30', ['glasses'], { seed: 14 }),
  mateo: L('#c48f69', 'child', 'm', 'short', '#120d0b', 'hoodie', '#3a8a5a', 'jeans', '#24304a', [], { seed: 15 }),
  ramiro: L('#c48f69', 'adult', 'm', 'short', '#120d0b', 'jacket', '#6a4a2a', 'jeans', '#24304a', [], { seed: 16 }),
  rogelio: L('#8d5a3c', 'elderly', 'm', 'short', '#c8c8c8', 'uniform', '#2a3248', 'pants', '#1e2230', ['mustache'], { seed: 17 }),
  valeria: L('#dcae88', 'young', 'f', 'long', '#6a3a1a', 'coat', '#f2e8dc', 'jeans', '#2a2a30', ['earrings'], { seed: 18 }),
  pilar: L('#f0d6c0', 'old', 'f', 'bun', '#f0f0f0', 'coat', '#6a3a5a', 'skirt', '#2a2a2a', ['glasses', 'scarf'], { seed: 19 }),
  bruno: L('#e8c0a0', 'adult', 'm', 'curly', '#3a2a1a', 'apron', '#e8e4dc', 'pants', '#2a2a30', ['glasses', 'beard'], { seed: 20 }),
  ernesto: L('#a8724e', 'elderly', 'm', 'cap', '#9a9a9a', 'jacket', '#3a3a3a', 'pants', '#2a2a30', ['glasses', 'beard'], { seed: 21 }),
  fermin: L('#c99468', 'adult', 'm', 'short', '#3a2a1a', 'coat', '#3a4a3a', 'pants', '#2a2a30', [], { seed: 22 }),
  gabriel: L('#a8724e', 'adult', 'm', 'buzz', '#120d0b', 'suit', '#1e2a3a', 'pants', '#1e1e24', [], { seed: 23 }),
  lucia: L('#8d5a3c', 'adult', 'f', 'curly', '#120d0b', 'coat', '#2a4a6a', 'pants', '#1e1e24', ['earrings'], { seed: 24 }),
  casimiro: L('#d8a882', 'old', 'm', 'bald', '#d8d8d8', 'suit', '#4a4a3a', 'pants', '#2a2a2a', ['glasses', 'mustache'], { seed: 25 }),
  nuria: L('#f0d0b4', 'young', 'f', 'ponytail', '#2a1a12', 'sweater', '#5a7a9a', 'jeans', '#24304a', ['glasses'], { seed: 26 }),
  anselmo: L('#a8724e', 'adult', 'm', 'short', '#2a2a2a', 'jacket', '#1a1a1a', 'pants', '#2a2a30', ['mustache'], { seed: 27 }),
  herminia: L('#c99468', 'elderly', 'f', 'bun', '#d8d8d8', 'coat', '#7a5a3a', 'skirt', '#3a3030', ['glasses', 'earrings'], { seed: 28 }),
  esperanza: L('#8d5a3c', 'adult', 'f', 'bun', '#2a1a12', 'uniform', '#6a8aa8', 'pants', '#3a4a5a', [], { seed: 29 }),
  carla: L('#a8724e', 'young', 'f', 'long', '#120d0b', 'jacket', '#e8c040', 'pants', '#2a2a30', ['earrings'], { seed: 30 }),
  leopoldo: L('#e2b896', 'old', 'm', 'short', '#e8e8e8', 'suit', '#2a2a2a', 'pants', '#1e1e24', ['glasses', 'hat'], { seed: 31 }),
};
const face = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);

const PLACES = {
  apertura: { spot: { x: 2.4, z: 10.4 }, npc: { x: 3.8, z: 12.4 }, pose: 'point', mood: 'worried', look: LOOKS.ines },
  bisabuela: { spot: { x: -22.0, z: -7.6 }, npc: { x: -23.4, z: -10.2 }, pose: 'point', mood: 'surprised', look: LOOKS.aurelio },
  cita: { spot: { x: -30.2, z: -3.6 }, npc: { x: -32.0, z: -5.8 }, pose: 'arms', mood: 'angry', look: LOOKS.julia,
    extras: [{ x: -30.2, z: -6.4, pose: 'arms', mood: 'sad', look: LOOKS.martin }] },
  perdido: { spot: { x: -9.0, z: -16.0 }, npc: { x: -7.4, z: -17.8 }, pose: 'point', mood: 'smile', look: LOOKS.mateo },
  vigilante: { spot: { x: 17.6, z: -7.6 }, npc: { x: 18.6, z: -9.8 }, pose: 'arms', mood: 'neutral', look: LOOKS.rogelio },
  selfie: { spot: { x: 2.6, z: -2.6 }, npc: { x: 1.8, z: -4.8 }, pose: 'phone', mood: 'worried', look: LOOKS.valeria },
  donacion: { spot: { x: 27.6, z: -4.6 }, npc: { x: 29.6, z: -3.4 }, pose: 'stand', mood: 'sad', look: LOOKS.pilar },
  restaurador: { spot: { x: 23.0, z: 6.4 }, npc: { x: 24.0, z: 8.4 }, pose: 'arms', mood: 'scared', look: LOOKS.bruno },
  pintor: { spot: { x: -25.6, z: 5.2 }, npc: { x: -28.0, z: 7.1, heading: 0, seat: true }, pose: 'sit', mood: 'laugh', look: LOOKS.ernesto },
  devolucion: { spot: { x: -12.0, z: 8.4 }, npc: { x: -12.8, z: 6.0 }, pose: 'stand', mood: 'worried', look: LOOKS.fermin },
  azotea: { spot: { x: 28.0, z: -19.4 }, npc: { x: 27.0, z: -21.8 }, pose: 'stand', mood: 'smitten', look: LOOKS.gabriel,
    extras: [{ x: 29.2, z: -22.0, pose: 'stand', mood: 'smile', look: LOOKS.lucia }] },
  dormido: { spot: { x: -24.0, z: -18.2 }, npc: { x: -25.0, z: -20.85, heading: 0, seat: true }, pose: 'sit', mood: 'sleepy', look: LOOKS.casimiro },
  almacen: { spot: { x: 16.4, z: -18.6 }, npc: { x: 16.0, z: -21.4 }, pose: 'read', mood: 'surprised', look: LOOKS.nuria },
  visitante: { spot: { x: -3.6, z: 9.8 }, npc: { x: -4.8, z: 7.8 }, pose: 'arms', mood: 'surprised', look: LOOKS.anselmo },
  copia: { spot: { x: 17.4, z: -1.2 }, npc: { x: 19.2, z: -2.6 }, pose: 'point', mood: 'angry', look: LOOKS.herminia },
  limpiadora: { spot: { x: -2.6, z: -25.6 }, npc: { x: -4.0, z: -27.0 }, pose: 'sweep', mood: 'worried', look: LOOKS.esperanza,
    extras: [{ x: -2.2, z: -28.8, pose: 'arms', mood: 'love', look: LOOKS.carla }] },
  queja: { spot: { x: 12.0, z: 9.4 }, npc: { x: 12.6, z: 7.0 }, pose: 'read', mood: 'angry', look: LOOKS.leopoldo },
  cierre: { spot: { x: 0, z: 18.6 }, npc: { x: -1.4, z: 16.4 }, pose: 'wave', mood: 'love', look: LOOKS.ines,
    extras: [{ x: 1.6, z: 16.4, pose: 'arms', mood: 'smile', look: LOOKS.rogelio }] },
};
for (const p of Object.values(PLACES)) {
  if (p.npc.heading == null) p.npc.heading = face(p.npc, p.spot);
  for (const e of p.extras ?? []) if (e.heading == null) e.heading = face(e, p.spot);
}

export const SCENES = STORY.map((story) => ({ ...story, ...PLACES[story.id] }));
export const SCENE_IDS = SCENES.map((s) => s.id);
export const sceneById = (id) => SCENES.find((s) => s.id === id);
export const SPOT_RADIUS = 1.1;

// ------------------------------------------------------------------ the crowd
// Seventeen visitors who stay put and talk to you (E): see invitados.mjs.
export const CROWD = [
  { x: -8.0, z: 22.6, heading: 2.8, pose: 'phone', mood: 'neutral' }, // Gregoria, in the queue
  { x: 14.0, z: 22.6, heading: -2.8, pose: 'arms', mood: 'smile' }, // Damián, in the queue
  { x: -5.6, z: 11.6, heading: 2.2, pose: 'stand', mood: 'smile' }, // Celia, the hall
  { x: -23.0, z: 4.1, heading: 0, pose: 'sit', seat: true, mood: 'laugh' }, // Octavio, the café
  { x: -19.0, z: 8.9, heading: Math.PI, pose: 'sit', seat: true, mood: 'neutral' }, // Matilde, the café
  { x: -14.4, z: 6.4, heading: -2.2, pose: 'read', mood: 'neutral' }, // Saúl, the shop
  { x: -14.0, z: -4.45, heading: 0, pose: 'sit', seat: true, mood: 'love' }, // Begoña, a bench in the gallery
  { x: -12.0, z: -9.2, heading: Math.PI, pose: 'arms', mood: 'neutral' }, // Fabián, the gallery
  { x: 5.0, z: -6.4, heading: -1.6, pose: 'point', mood: 'smile' }, // Inmaculada, the courtyard
  { x: 13.0, z: -6.6, heading: 2.6, pose: 'stand', mood: 'surprised' }, // Tobías, by the mosaic
  { x: 31.0, z: -8.6, heading: -2.4, pose: 'arms', mood: 'neutral' }, // Rocío, the antiquities
  { x: 29.6, z: 8.0, heading: -1.4, pose: 'stand', mood: 'worried' }, // Eusebio, the workshop
  { x: -29.6, z: -24.4, heading: 2.0, pose: 'read', mood: 'neutral' }, // Adela, the tapestries
  { x: -12.6, z: -15.2, heading: -0.6, pose: 'point', mood: 'surprised' }, // Hugo, the dinosaurs
  { x: 2.15, z: -25.8, heading: Math.PI / 2, pose: 'sit', seat: true, mood: 'smile' }, // Paloma, waiting for the talk
  { x: 25.0, z: -26.4, heading: -0.4, pose: 'phone', mood: 'love' }, // Néstor, the roof terrace
  { x: 22.6, z: 32.6, heading: -2.6, pose: 'stand', mood: 'neutral' }, // Wenceslao, the square
];

// More visitors tonight: they don't stop to talk (their circles are charlas).
export const FILLERS = [
  // The queue on the square, behind the rope.
  { x: -20.0, z: 21.6, heading: Math.PI / 2, pose: 'phone', mood: 'neutral' },
  { x: -16.0, z: 21.6, heading: Math.PI / 2, pose: 'arms', mood: 'sleepy' },
  { x: -12.0, z: 21.6, heading: Math.PI / 2, pose: 'stand', mood: 'smile' },
  { x: -4.0, z: 21.6, heading: Math.PI / 2, pose: 'stand', mood: 'neutral' },
  { x: 4.0, z: 21.6, heading: -Math.PI / 2, pose: 'phone', mood: 'neutral' },
  { x: 10.0, z: 21.6, heading: -Math.PI / 2, pose: 'arms', mood: 'worried' },
  { x: 18.0, z: 21.6, heading: -Math.PI / 2, pose: 'stand', mood: 'smile' },
  { x: 22.0, z: 21.6, heading: -Math.PI / 2, pose: 'arms', mood: 'neutral' },
  // In the café and the gallery.
  { x: -28.0, z: 8.9, heading: Math.PI, pose: 'sit', seat: true, mood: 'smile' },
  { x: -23.0, z: 11.9, heading: Math.PI, pose: 'sit', seat: true, mood: 'neutral' },
  { x: -21.0, z: -4.45, heading: 0, pose: 'sit', seat: true, mood: 'neutral' },
  { x: -26.0, z: -9.6, heading: Math.PI, pose: 'arms', mood: 'neutral' },
  // The courtyard, the dinosaurs and the roof.
  { x: -4.6, z: -2.4, heading: Math.PI, pose: 'phone', mood: 'smile' },
  { x: -6.0, z: -16.4, heading: Math.PI, pose: 'point', mood: 'surprised' },
  { x: 0.15, z: -25.8, heading: Math.PI / 2, pose: 'sit', seat: true, mood: 'neutral' },
  { x: 30.0, z: -24.0, heading: Math.PI, pose: 'stand', mood: 'love' },
];

// Three people who walk: a guard on her round of the gallery, a waiter with a
// tray in the café and a visitor crossing the square with a leaflet.
const Pk = (skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras = [], seed = 0) => L(skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras, { seed });
export const WALKERS = [
  { look: Pk('#c99468', 'adult', 'f', 'bun', '#2a1a12', 'uniform', '#2a3248', 'pants', '#1e2230', [], 901), path: [[-31.0, -1.0], [-10.6, -1.0], [-10.6, -8.0], [-31.0, -8.0]], speed: 0.8, pause: 3 },
  { look: Pk('#e2b896', 'young', 'm', 'short', '#3a2416', 'apron', '#1e1e24', 'pants', '#1e1e24', [], 902), path: [[-25.5, 3.0], [-25.5, 13.0], [-20.8, 13.0], [-20.8, 3.0]], speed: 0.9, pause: 2, carry: true },
  { look: Pk('#8d5a3c', 'adult', 'm', 'curly', '#120d0b', 'coat', '#5a3a2a', 'jeans', '#24304a', ['scarf'], 903), path: [[-30.0, 30.0], [30.0, 30.0]], speed: 1.0, pause: 4 },
];

// Short lines people say as you walk past (shown as bubbles near them).
export const CHATTER = [
  '¿Dónde están los dinosaurios?', 'Qué cola más larga.', 'Mira el folleto, qué errata.', 'Esto es precioso.', '¿A qué hora cierran?',
  'Huele a chocolate caliente.', 'No se puede usar flash.', '¿Dónde está el baño?', 'Mira qué techo.', 'Me encanta este cuadro.',
  'Volvemos el año que viene.', '¿Quedan folletos?', 'Qué frío hace fuera.', '¿Subimos a la azotea?', 'Este cuadro me suena.',
];

// The loudspeakers of the museum, heard in the hall: times, talks and lost things.
export const ANNOUNCEMENTS = [
  'Buenas noches y bienvenidos al Museo de Valdelira. La entrada es gratuita hasta las tres de la mañana.',
  'A las dos y cuarto, en la sala de los dinosaurios: charla de paleontología para todos los públicos.',
  'Se ruega no tocar las obras ni usar el flash. Gracias por su colaboración.',
  'La azotea está abierta hasta las dos. Abríguense: hace frío y sopla el viento.',
  'Se ha encontrado un paraguas azul en el guardarropa. Su dueño puede recogerlo en el mostrador.',
  'La cafetería sirve chocolate caliente y churros hasta las dos y media.',
  'El folleto de esta noche tiene una errata famosa. Lo sentimos… y gracias por reírse con nosotros.',
  'Les recordamos que el museo cierra a las tres. La puerta de bronce se cierra puntualmente.',
];

// ------------------------------------------------------------------ colliders
const box = (x0, z0, x1, z1) => ({ x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1) });
export function footprint(item) {
  const turned = item.rot === 1 || item.rot === 3;
  const w = turned ? item.d : item.w, d = turned ? item.w : item.d;
  return box(item.x - w / 2, item.z - d / 2, item.x + w / 2, item.z + d / 2);
}
export function wallBox([x0, z0, x1, z1, kind]) {
  const h = kind === 'rail' ? 0.08 : kind === 'inner' ? 0.1 : kind === 'arcade' ? 0.25 : kind === 'parapet' ? 0.25 : WALL / 2;
  return x0 === x1 ? box(x0 - h, z0, x1 + h, z1) : box(x0, z0 - h, x1, z1 + h);
}

const NOT_SOLID = new Set(['painting', 'mosaic', 'tapestry', 'banner']);
const TALL = new Set(['kiosk', 'shelf', 'coatrack', 'bar', 'cabinet', 'trex', 'diplodocus', 'rack', 'clock', 'stairhead', 'staircase', 'statue', 'tree']);
// How high you stand after jumping onto something (Space).
const TOPS = { bench: 0.45, chair: 0.46, cafetable: 0.75, desk: 0.9, counter: 0.95, worktable: 0.9, leaflets: 0.8, turnstile: 1.0, pot: 0.6, amphora: 0.7, crate: 0.8, chest: 0.85, car: 1.45, lectern: 1.1, cart: 1.0, vitrine: 1.3, easel: 1.6, lamp: 1.5, postcards: 1.4, telescope: 1.3 };
export function topOf(item) { return TOPS[item.type] ?? null; }

export function cameraBlockers() {
  return [...WALLS.filter((w) => w[4] === 'wall' || w[4] === 'inner' || w[4] === 'arcade').map(wallBox), ...FURNITURE.filter((f) => TALL.has(f.type) && f.type !== 'tree').map(footprint)];
}

function scenePeople() {
  return SCENES.flatMap((s) => [s.npc, ...(s.extras ?? [])]);
}
export function solidsFor() {
  const walls = WALLS.map((w) => ({ ...wallBox(w), prop: w[4] }));
  const things = FURNITURE.filter((f) => f.solid !== false && !NOT_SOLID.has(f.type)).map((f) => ({ ...footprint(f), ...(topOf(f) != null ? { top: topOf(f) } : {}), prop: f.type }));
  const people = scenePeople().map((p) => ({ ...box(p.x - 0.3, p.z - 0.3, p.x + 0.3, p.z + 0.3), person: true }));
  return [...walls, ...things, ...people];
}

// The white circle under the player, if any.
export function spotAt(x, z, radius = SPOT_RADIUS) {
  let best = null, distance = radius;
  for (const scene of SCENES) {
    const d = Math.hypot(scene.spot.x - x, scene.spot.z - z);
    if (d < distance) { distance = d; best = scene.id; }
  }
  return best;
}

// The closest circle not played yet.
export function nextSpot(x, z, done = []) {
  let best = null, distance = Infinity;
  for (const scene of SCENES) {
    if (done.includes(scene.id)) continue;
    const d = Math.hypot(scene.spot.x - x, scene.spot.z - z);
    if (d < distance) { distance = d; best = scene; }
  }
  return best;
}

// Where the player stands when a scene opens: in the circle, facing the person.
export function sceneFraming(scene) {
  const dx = scene.npc.x - scene.spot.x, dz = scene.npc.z - scene.spot.z;
  return { x: scene.spot.x, z: scene.spot.z, heading: Math.atan2(dx, dz) };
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
  { id: 'fachada', x: -6.0, z: 17.6, r: 1.2, title: 'La fachada del palacio', intro: '«Palacio de Montalbo, 1752 · Museo de Valdelira desde 1889». Esta noche, con la puerta de bronce abierta de par en par.', themes: ['historia', 'poder'] },
  { id: 'mosaico', x: 14.0, z: -1.4, r: 1.2, title: 'El mosaico de las aves', intro: 'Un suelo romano de pájaros y peces. A la garza le falta un ojo azul.', themes: ['historia', 'animales'] },
  { id: 'reloj', x: -18.6, z: -26.6, r: 1.1, title: 'El reloj de la sala de los tapices', intro: 'Un reloj de péndulo parado en las cuatro y diez desde hace décadas.', themes: ['tiempo', 'trabajo'] },
  { id: 'tiranosaurio', x: -9.0, z: -24.6, r: 1.2, title: 'El tiranosaurio', intro: 'El esqueleto más famoso de la ciudad. El cráneo es una réplica; los dientes, no.', themes: ['naturaleza', 'infancia'] },
  { id: 'ciudad', x: 26.0, z: -27.0, r: 1.2, title: 'Las luces de Valdelira', intro: 'Desde la azotea se ven los tejados, la catedral y el río iluminado.', themes: ['viaje', 'amor'] },
];
