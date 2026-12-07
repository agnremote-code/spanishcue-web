// Refugio Cumbre Blanca as plain data. One stone house at 3150 metres on the
// Paso del Cóndor, with the road below it to the south (+z): the terrace and
// its stairs, the boot room by the door, the dining hall with the iron stove,
// the window table, the long table and the radio corner, the two bunk rooms,
// the kitchen, the drying room and the little chapel in the pantry; outside,
// the woodshed and the generator to the east, the weather station on the
// slope to the north-east, the viewpoint on the rock to the south-west, the
// start of the trail to the west and, down on the road, the bus and the five
// cars that turned back from the avalanche, and the track where the snowcat
// arrives at dawn. Units are metres: x grows to the east, z grows to the south
// (the road), y is up; a heading of 0 faces +z. The renderer (refugio3d.ts,
// World3D.tsx) only draws what is here, so movement, the circles and «nobody
// inside an object» are tested without WebGL.
import { STORY } from './story.mjs';

export const WALL = 0.3;
export const BOUNDS = { minX: -52, maxX: 60, minZ: -34, maxZ: 50 };

// You come up the path from the road at half past six, facing the refuge.
export const SPAWN = { x: -2, z: 40.5, heading: Math.PI };

// ------------------------------------------------------------------ areas
export const HOUSE = { x0: -20, x1: 20, z0: -12, z1: 12 };
export const LITERAS_GRANDES = { x0: -20, x1: -8, z0: -12, z1: 2 };
export const LITERAS_PEQUENAS = { x0: -20, x1: -8, z0: 2, z1: 12 };
export const COMEDOR = { x0: -8, x1: 12, z0: -12, z1: 4 };
export const RADIO = { x0: 6, x1: 12, z0: -12, z1: -7 };
export const BOTAS = { x0: -8, x1: 4, z0: 4, z1: 12 };
export const SECADO = { x0: 4, x1: 12, z0: 4, z1: 12 };
export const COCINA = { x0: 12, x1: 20, z0: -12, z1: 4 };
export const CAPILLA = { x0: 12, x1: 20, z0: 4, z1: 12 };
export const TERRAZA = { x0: -14, x1: 10, z0: 12, z1: 18 };
export const LENERA = { x0: 23, x1: 29, z0: -12, z1: -4 };
export const ESTACION = { x0: 30, x1: 38, z0: -27, z1: -19 };
export const MIRADOR = { x0: -42, x1: -28, z0: 22, z1: 32 };
export const SENDERO = { x0: -52, x1: -38, z0: -2, z1: 14 };
export const CARRETERA = { x0: -52, x1: 60, z0: 42, z1: 48 };
export const PISTA = { x0: -6, x1: 10, z0: 26, z1: 42 };

const inside = (r, x, z) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1;
// How high the camera may rise: under the beams of the house it stays low,
// under the lean-to of the woodshed too; under the open sky it can climb.
export function ceilingAt(x, z) {
  if (inside(HOUSE, x, z)) return 3.0;
  if (inside(LENERA, x, z)) return 2.6;
  return 14;
}
export const roofed = (x, z) => ceilingAt(x, z) < 8;
// Under a low roof the jump is short (no head through the beams).
export const jumpSpeedFor = (x, z) => (ceilingAt(x, z) < 4 ? 5.4 : 7.6);

// ------------------------------------------------------------------ sectors
const S = (id, name, r, sound) => ({ id, name, x0: r.x0, z0: r.z0, x1: r.x1, z1: r.z1, sound });
export const SECTORS = [
  S('radio', 'El rincón de la radio', RADIO, 'radio'),
  S('literas-grandes', 'Las literas grandes', LITERAS_GRANDES, 'room'),
  S('literas-pequenas', 'Las literas pequeñas', LITERAS_PEQUENAS, 'room'),
  S('comedor', 'El comedor', COMEDOR, 'fire'),
  S('botas', 'El cuarto de las botas', BOTAS, 'room'),
  S('secado', 'El cuarto de secado', SECADO, 'room'),
  S('cocina', 'La cocina', COCINA, 'kitchen'),
  S('capilla', 'La capilla de la despensa', CAPILLA, 'chapel'),
  S('terraza', 'La terraza', TERRAZA, 'wind'),
  S('lenera', 'La leñera', { x0: 21, x1: 31, z0: -13, z1: -2 }, 'wind'),
  S('estacion', 'La estación meteorológica', { x0: 28, x1: 40, z0: -29, z1: -17 }, 'wind'),
  S('mirador', 'El mirador', MIRADOR, 'wind'),
  S('sendero', 'El comienzo del sendero', SENDERO, 'wind'),
  S('carretera', 'La carretera', CARRETERA, 'road'),
  S('pista', 'La pista de la máquina', PISTA, 'snow'),
  S('refugio', 'Refugio Cumbre Blanca', { x0: BOUNDS.minX, x1: BOUNDS.maxX, z0: BOUNDS.minZ, z1: BOUNDS.maxZ }, 'snow'),
];
export const sectorAt = (x, z) => SECTORS.find((s) => x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1) ?? null;

// ------------------------------------------------------------------ walls
// Segments [x0, z0, x1, z1, kind]: 'wall' the stone walls of the house and the
// woodshed, 'inner' the plank partitions inside, 'rail' the wooden railing of
// the terrace and the wire fence of the weather station, 'parapet' the low
// stone wall of the viewpoint. Gaps are doors.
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
  // The house: the front door to the terrace (south) and the kitchen door to the woodshed (east).
  ...alongX(HOUSE.z0, HOUSE.x0, HOUSE.x1, 'wall'), ...alongX(HOUSE.z1, HOUSE.x0, HOUSE.x1, 'wall', [[-2, 1.8]]),
  ...alongZ(HOUSE.x0, HOUSE.z0, HOUSE.z1, 'wall'), ...alongZ(HOUSE.x1, HOUSE.z0, HOUSE.z1, 'wall', [[-6, 1.4]]),
  // Inside: the bunk rooms to the west, the boot room and the drying room to the south,
  // the kitchen and the chapel to the east.
  ...alongZ(-8, HOUSE.z0, HOUSE.z1, 'inner', [[-4, 1.4], [7, 1.4]]),
  ...alongX(2, LITERAS_GRANDES.x0, LITERAS_GRANDES.x1, 'inner'),
  ...alongX(4, -8, 20, 'inner', [[-2, 1.6], [16, 1.2]]),
  ...alongZ(4, 4, 12, 'inner', [[8, 1.4]]),
  ...alongZ(12, HOUSE.z0, HOUSE.z1, 'inner', [[-4, 1.4]]),
  // The woodshed: three walls, open to the west.
  ...alongX(LENERA.z0, LENERA.x0, LENERA.x1, 'wall'), ...alongX(LENERA.z1, LENERA.x0, LENERA.x1, 'wall'), ...alongZ(LENERA.x1, LENERA.z0, LENERA.z1, 'wall'),
  // The terrace railing, open where the stairs go down to the path.
  ...alongX(TERRAZA.z1, TERRAZA.x0, TERRAZA.x1, 'rail', [[-2, 2.0]]),
  ...alongZ(TERRAZA.x0, TERRAZA.z0 + 0.3, TERRAZA.z1, 'rail'), ...alongZ(TERRAZA.x1, TERRAZA.z0 + 0.3, TERRAZA.z1, 'rail'),
  // The fence of the weather station, with its little gate to the south.
  ...alongX(ESTACION.z0, ESTACION.x0, ESTACION.x1, 'rail'), ...alongX(ESTACION.z1, ESTACION.x0, ESTACION.x1, 'rail', [[34, 1.6]]),
  ...alongZ(ESTACION.x0, ESTACION.z0, ESTACION.z1, 'rail'), ...alongZ(ESTACION.x1, ESTACION.z0, ESTACION.z1, 'rail'),
  // The low stone wall at the edge of the viewpoint.
  ...alongX(MIRADOR.z1, MIRADOR.x0, MIRADOR.x1, 'parapet'), ...alongZ(MIRADOR.x0, MIRADOR.z0, MIRADOR.z1, 'parapet'),
];
export const DOORS = [
  { x: -2, z: HOUSE.z1, w: 1.8, label: 'REFUGIO CUMBRE BLANCA', face: 'south' },
  { x: HOUSE.x1, z: -6, w: 1.4, label: 'COCINA', face: 'east' },
  { x: -8, z: -4, w: 1.4, label: 'LITERAS GRANDES', face: 'east' },
  { x: -8, z: 7, w: 1.4, label: 'LITERAS PEQUEÑAS', face: 'east' },
  { x: -2, z: 4, w: 1.6, label: 'COMEDOR', face: 'south' },
  { x: 16, z: 4, w: 1.2, label: 'CAPILLA', face: 'north' },
  { x: 4, z: 8, w: 1.4, label: 'SECADO', face: 'west' },
  { x: 12, z: -4, w: 1.4, label: 'COCINA', face: 'west' },
];

// ------------------------------------------------------------------ furniture
// { type, x, z, w, d, rot } — w along x, d along z before `rot` quarter turns
// (rot 0: the front of a chair or a bench faces +z).
const F = (type, x, z, w, d, rot = 0, extra = {}) => ({ type, x, z, w, d, rot, ...extra });
const CARS = [[-34, '#8a1e1e'], [-26, '#d8d8d4'], [-18, '#2a4a7a'], [12, '#3a3a3a'], [18, '#c8a030']];
export const FURNITURE = [
  // The terrace: the plaque of the refuge, a bench against the wall, the boot scraper.
  F('plaque', -5.6, 12.4, 1.4, 0.2), F('bench', 4.6, 12.55, 2.4, 0.45), F('scraper', -3.6, 13.0, 0.5, 0.3),
  F('dog', 4.4, 16.9, 0.35, 0.8, 0, { solid: true }),
  // The big bunk room: eight bunks, sixteen beds.
  ...[-18.9, -16.4, -13.9, -11.4].flatMap((x) => [F('bunk', x, -10.9, 0.95, 2.0), F('bunk', x, 0.9, 0.95, 2.0)]),
  F('locker', -9.0, -11.5, 1.4, 0.6),
  // The small bunk room: four bunks, eight beds, and Doña Rosa's box on a little table.
  F('bunk', -18.5, 2.6, 2.0, 0.95), F('bunk', -15.5, 2.6, 2.0, 0.95), F('bunk', -18.5, 11.4, 2.0, 0.95), F('bunk', -15.5, 11.4, 2.0, 0.95),
  F('nightstand', -17.6, 7.0, 0.7, 0.7),
  // The dining hall: the iron stove and its pile of wood, the window table, the long table,
  // the mats for tonight, the lectern with the book of the refuge.
  F('stove', -1.0, -7.0, 1.2, 1.2), F('woodbox', 0.6, -8.6, 0.9, 0.6),
  F('table', -6.6, -9.6, 0.9, 1.8), F('bench', -7.45, -9.6, 1.8, 0.4, 1), F('bench', -5.75, -9.6, 1.8, 0.4, 3),
  F('longtable', 2.0, 0.6, 7.0, 0.9), F('bench', 2.0, -0.45, 7.0, 0.4), F('bench', 2.0, 1.65, 7.0, 0.4, 2),
  ...[[-4.6, -5.4], [-4.6, -3.8], [-4.6, -2.2], [3.6, -9.6], [5.2, -9.6]].map(([x, z]) => F('mat', x, z, 0.8, 1.9, 0, { solid: false })),
  F('lectern', -7.2, 3.2, 0.5, 0.5),
  // The radio corner: Don Óscar's desk with the radio, his chair, an old armchair, a map.
  F('radiodesk', 10.4, -11.3, 2.0, 0.8), F('chair', 10.4, -10.35, 0.5, 0.5), F('armchair', 7.0, -11.15, 1.0, 0.9),
  // The boot room: the racks of boots by the door and the long bench.
  F('bootrack', -6.2, 11.55, 2.4, 0.5), F('bootrack', 1.8, 11.55, 2.4, 0.5), F('bench', -4.0, 5.0, 2.4, 0.45),
  // The drying room: racks of wet clothes, a stool, the bucket, the heater.
  F('dryrack', 11.3, 8.6, 0.6, 5.0), F('dryrack', 8.0, 4.6, 5.0, 0.5), F('stool', 9.6, 9.2, 0.4, 0.4), F('bucket', 9.6, 10.0, 0.4, 0.4), F('heater', 5.0, 11.5, 1.2, 0.4),
  // The kitchen: the gas range (no gas tonight), the fridge, the counter, the work table, the shelves.
  F('range', 16.0, -11.4, 1.8, 0.8), F('fridge', 13.0, -11.5, 0.8, 0.7), F('counter', 19.4, -9.5, 0.8, 4.2), F('worktable', 16.0, -2.6, 2.0, 1.0), F('pantry', 19.6, 1.2, 0.6, 3.0),
  // The chapel in the pantry: a little altar with candles, sacks and shelves.
  F('altar', 16.0, 11.4, 1.6, 0.5), F('pantry', 19.6, 7.6, 0.6, 4.0), F('sacks', 13.0, 10.9, 1.2, 1.4),
  // Outside: the woodshed and its stacks, the generator shed, the fuel tank.
  F('woodpile', 27.5, -8.0, 1.4, 6.0), F('genshed', 24.0, 6.0, 3.0, 2.4), F('tank', 24.0, 9.6, 1.2, 1.2),
  // The weather station: the white instrument screen, the wind mast, a rain gauge.
  F('screen', 32.0, -25.0, 0.9, 0.9), F('mast', 36.6, -20.6, 0.3, 0.3), F('gauge', 31.2, -20.8, 0.3, 0.3),
  // The viewpoint: the white stone, a bench, the coin binoculars.
  F('stone', -38.4, 30.2, 1.6, 1.2), F('bench', -34.5, 24.6, 2.2, 0.45), F('binoculars', -30.6, 30.6, 0.4, 0.4),
  // The start of the trail: the sign and the snow poles going west.
  F('trailsign', -44.6, 2.2, 1.2, 0.3), F('pole', -47.0, 4.4, 0.16, 0.16), F('pole', -50.0, 3.4, 0.16, 0.16), F('pole', -47.6, 9.2, 0.16, 0.16),
  // Snow banks along the path and big rocks around the house.
  F('rock', -24.0, -16.0, 2.6, 2.0), F('rock', 14.0, -18.0, 2.0, 1.8), F('rock', -26.0, 18.0, 2.2, 1.8), F('rock', 44.0, 2.0, 3.0, 2.4),
  // Down on the road: the bus that braked fifty metres from the avalanche and the five cars.
  F('bus', 34.0, 44.6, 12.0, 2.6), ...CARS.map(([x, color]) => F('car', x, 45.6, 4.2, 1.8, 0, { color })),
  // The snowcat of Vialidad: drawn only at dawn, never in anyone's way.
  F('snowcat', 4.5, 33.0, 3.0, 5.0, 0, { solid: false }),
];

// ------------------------------------------------------------------ scenes
const L = (skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras = [], extra = {}) =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras, ...extra });
export const LOOKS = {
  tina: L('#d8a882', 'elderly', 'f', 'bun', '#c8c8c8', 'sweater', '#8a2a2a', 'pants', '#2a2a30', ['glasses'], { seed: 11 }),
  santi: L('#a8724e', 'child', 'm', 'short', '#120d0b', 'coat', '#e8a020', 'pants', '#2a3a5a', ['hat'], { seed: 12 }),
  joaquin: L('#e2b896', 'young', 'm', 'short', '#3a2416', 'jacket', '#c8302a', 'pants', '#2a2a30', [], { seed: 13 }),
  vera: L('#f0d6c0', 'young', 'f', 'long', '#6a3a1a', 'coat', '#3a7a8a', 'jeans', '#24304a', ['earrings'], { seed: 14 }),
  bruno: L('#e8c0a0', 'young', 'm', 'curly', '#3a2a1a', 'jacket', '#2a3a4a', 'jeans', '#24304a', [], { seed: 15 }),
  lucia: L('#c48f69', 'adult', 'f', 'curly', '#120d0b', 'shirt', '#e84a8a', 'shorts', '#2a3a5a', [], { seed: 16 }),
  wilson: L('#a8724e', 'adult', 'm', 'short', '#2a2a2a', 'apron', '#f4f0ea', 'pants', '#2a2a30', ['mustache'], { seed: 17 }),
  rosa: L('#8d5a3c', 'old', 'f', 'braids', '#2a2a2a', 'sweater', '#c84a2a', 'skirt', '#3a2a5a', ['hat'], { seed: 18 }),
  gonzalo: L('#c99468', 'young', 'm', 'curly', '#2a1a12', 'jacket', '#e8e0d0', 'jeans', '#24304a', ['cap'], { seed: 19 }),
  rodolfo: L('#c48f69', 'elderly', 'm', 'short', '#9a9a9a', 'coat', '#5a4a3a', 'pants', '#2a2a2a', ['mustache'], { seed: 20 }),
  evaristo: L('#b9825c', 'old', 'm', 'bald', '#c8c8c8', 'sweater', '#4a6a3a', 'pants', '#3a3028', ['mustache'], { seed: 21 }),
  kevin: L('#c99468', 'adult', 'm', 'buzz', '#2a1a12', 'shirt', '#3a5a8a', 'jeans', '#24304a', ['cap'], { seed: 22 }),
  fatima: L('#3a2418', 'adult', 'f', 'bun', '#120d0b', 'sweater', '#f4f0ea', 'pants', '#2a3a5a', ['earrings'], { seed: 23 }),
  sofia: L('#e2b896', 'elderly', 'f', 'bob', '#e8e8e8', 'coat', '#2a2a30', 'skirt', '#3a3030', ['earrings'], { seed: 24 }),
  maite: L('#c48f69', 'teen', 'f', 'ponytail', '#2a1a12', 'sweater', '#8a5ab8', 'jeans', '#24304a', [], { seed: 25 }),
  ramon: L('#d8a882', 'adult', 'm', 'cap', '#3a3a3a', 'jacket', '#1e3a6a', 'pants', '#2a2a30', ['mustache'], { seed: 26 }),
  oscar: L('#a8724e', 'elderly', 'm', 'short', '#d8d8d8', 'sweater', '#6a5a3a', 'pants', '#2a2a2a', ['glasses'], { seed: 27 }),
  emilio: L('#5a3a28', 'adult', 'm', 'short', '#120d0b', 'coat', '#1a1a1a', 'pants', '#2a2a30', [], { seed: 28 }),
  margarita: L('#c99468', 'adult', 'f', 'long', '#2a1a12', 'coat', '#e8c040', 'pants', '#2a2a30', ['earrings'], { seed: 29 }),
};
const face = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);

const PLACES = {
  llegada: { spot: { x: -2, z: 15.2 }, npc: { x: -0.4, z: 13.3 }, pose: 'arms', mood: 'worried', look: LOOKS.tina },
  perro: { spot: { x: 6.2, z: 15.6 }, npc: { x: 7.6, z: 17.1 }, pose: 'point', mood: 'scared', look: LOOKS.santi },
  tobillo: { spot: { x: -4.0, z: 7.8 }, npc: { x: -4.4, z: 5.15, heading: 0, seat: true }, pose: 'sit', mood: 'pain', look: LOOKS.joaquin },
  lunamiel: { spot: { x: -4.0, z: -7.6 }, npc: { x: -7.35, z: -9.6, heading: Math.PI / 2, seat: true }, pose: 'sit', mood: 'angry', look: LOOKS.vera,
    extras: [{ x: -5.97, z: -9.75, y: 0.04, heading: -Math.PI / 2, seat: true, pose: 'sit', mood: 'sad', look: LOOKS.bruno }] },
  nieve: { spot: { x: 24.6, z: -7.0 }, npc: { x: 25.6, z: -9.6 }, pose: 'wave', mood: 'surprised', look: LOOKS.lucia },
  cocina: { spot: { x: 15.0, z: -6.4 }, npc: { x: 16.0, z: -10.3 }, pose: 'cook', mood: 'worried', look: LOOKS.wilson },
  olla: { spot: { x: -13.2, z: 7.0 }, npc: { x: -15.6, z: 7.8 }, pose: 'stand', mood: 'love', look: LOOKS.rosa },
  senal: { spot: { x: -34.0, z: 27.6 }, npc: { x: -36.2, z: 29.4 }, pose: 'phone', mood: 'smile', look: LOOKS.gonzalo },
  cumbres: { spot: { x: -1.0, z: -4.4 }, npc: { x: 0.8, z: -5.8 }, pose: 'point', mood: 'laugh', look: LOOKS.rodolfo },
  ronquidos: { spot: { x: -13.0, z: -4.6 }, npc: { x: -14.8, z: -6.4 }, pose: 'arms', mood: 'sleepy', look: LOOKS.evaristo,
    extras: [{ x: -11.0, z: -6.6, pose: 'arms', mood: 'angry', look: LOOKS.vera }] },
  dedos: { spot: { x: 7.4, z: 7.2 }, npc: { x: 9.6, z: 9.15, seat: true }, pose: 'sit', mood: 'pain', look: LOOKS.kevin,
    extras: [{ x: 8.0, z: 10.4, pose: 'arms', mood: 'worried', look: LOOKS.fatima }] },
  cenizas: { spot: { x: 15.0, z: 7.0 }, npc: { x: 16.2, z: 9.8 }, pose: 'stand', mood: 'sad', look: LOOKS.sofia },
  cumple: { spot: { x: 2.0, z: -2.0 }, npc: { x: 2.0, z: -0.68, y: 0.04, heading: Math.PI, seat: true }, pose: 'sit', mood: 'sad', look: LOOKS.maite },
  conductor: { spot: { x: 25.6, z: 41.4 }, npc: { x: 27.4, z: 43.4 }, pose: 'carry', mood: 'worried', look: LOOKS.ramon },
  lista: { spot: { x: 9.0, z: -8.2 }, npc: { x: 10.4, z: -10.2, seat: true }, pose: 'sit', mood: 'worried', look: LOOKS.oscar },
  bajar: { spot: { x: -43.0, z: 5.8 }, npc: { x: -45.4, z: 4.4 }, pose: 'arms', mood: 'angry', look: LOOKS.emilio },
  pronostico: { spot: { x: 33.4, z: -22.2 }, npc: { x: 35.2, z: -24.2 }, pose: 'point', mood: 'smile', look: LOOKS.margarita },
  amanecer: { spot: { x: -0.5, z: 31.0 }, npc: { x: 1.4, z: 29.8 }, pose: 'wave', mood: 'love', look: LOOKS.tina,
    extras: [{ x: 1.3, z: 32.4, pose: 'arms', mood: 'smile', look: LOOKS.wilson }] },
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
// Seventeen people stranded with you who stay put and talk to you (E): see invitados.mjs.
export const CROWD = [
  { x: -10.0, z: 15.2, heading: 1.2, pose: 'phone', mood: 'neutral' }, // Nicanor, the terrace
  { x: 1.6, z: 8.8, heading: -2.2, pose: 'arms', mood: 'smile' }, // Abril, the boot room
  { x: -3.4, z: -8.6, heading: 0.9, pose: 'stand', mood: 'smile' }, // Lisandro, by the stove
  { x: 3.8, z: 1.61, heading: Math.PI, pose: 'sit', seat: true, mood: 'laugh' }, // Pilar, the long table
  { x: -0.6, z: -0.41, heading: 0, pose: 'sit', seat: true, mood: 'neutral' }, // Gaspar, the long table
  { x: 13.6, z: -1.2, heading: 2.4, pose: 'cook', mood: 'smile' }, // Yolanda, the kitchen
  { x: -10.4, z: -8.4, heading: -0.6, pose: 'arms', mood: 'sleepy' }, // Ulises, the big bunk room
  { x: -10.6, z: 4.6, heading: -1.2, pose: 'read', mood: 'neutral' }, // Carmela, the small bunk room
  { x: 5.4, z: 6.0, heading: 2.0, pose: 'stand', mood: 'worried' }, // Tadeo, the drying room
  { x: 7.0, z: -10.72, y: 0.12, heading: 0, pose: 'sit', seat: true, mood: 'sleepy' }, // Doña Amparo, the armchair by the radio
  { x: 12.0, z: 43.4, heading: 2.8, pose: 'arms', mood: 'worried' }, // Félix, by his car
  { x: -20.0, z: 43.6, heading: 3.0, pose: 'phone', mood: 'sad' }, // Ximena, by her car
  { x: 24.2, z: -2.4, heading: 2.6, pose: 'carry', mood: 'neutral' }, // Baltasar, the woodshed
  { x: 28.4, z: -16.2, heading: -2.6, pose: 'point', mood: 'smile' }, // Renata, below the weather station
  { x: -30.6, z: 28.0, heading: -0.8, pose: 'stand', mood: 'love' }, // Ignacio, the viewpoint
  { x: -41.0, z: 12.0, heading: -1.8, pose: 'arms', mood: 'neutral' }, // Mireya, the trail
  { x: 2.8, z: 13.8, heading: -2.4, pose: 'stand', mood: 'smile' }, // Iván, the terrace
];

// More people stranded tonight: they don't stop to talk (their circles are charlas).
export const FILLERS = [
  // At the long table.
  { x: 0.8, z: -0.41, heading: 0, pose: 'sit', seat: true, mood: 'smile' },
  { x: 3.6, z: -0.41, heading: 0, pose: 'sit', seat: true, mood: 'neutral' },
  { x: 5.0, z: -0.41, heading: 0, pose: 'sit', seat: true, mood: 'laugh' },
  { x: -0.8, z: 1.61, heading: Math.PI, pose: 'sit', seat: true, mood: 'neutral' },
  { x: 0.8, z: 1.61, heading: Math.PI, pose: 'sit', seat: true, mood: 'smile' },
  { x: 2.3, z: 1.61, heading: Math.PI, pose: 'sit', seat: true, mood: 'worried' },
  // Round the stove and in the rooms.
  { x: -3.0, z: -5.6, heading: 1.4, pose: 'arms', mood: 'neutral' },
  { x: 2.8, z: -7.6, heading: -1.6, pose: 'stand', mood: 'sleepy' },
  { x: -17.2, z: -5.4, heading: 1.0, pose: 'arms', mood: 'sleepy' },
  { x: -12.4, z: -1.2, heading: 2.6, pose: 'stand', mood: 'neutral' },
  { x: -18.8, z: 7.2, heading: 1.6, pose: 'read', mood: 'neutral' },
  { x: -2.0, z: 9.6, heading: -0.4, pose: 'stand', mood: 'neutral' },
  // The terrace and the road.
  { x: -12.0, z: 16.6, heading: 0.4, pose: 'arms', mood: 'scared' },
  { x: 8.4, z: 13.4, heading: -0.6, pose: 'phone', mood: 'neutral' },
  { x: 20.0, z: 41.2, heading: 2.2, pose: 'arms', mood: 'worried' },
  { x: -27.0, z: 43.6, heading: 3.0, pose: 'stand', mood: 'sad' },
];

// Three people who walk: a helper carrying wood from the shed to the kitchen,
// someone shovelling the path and a volunteer taking tea round the hall.
const P = (skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras = [], seed = 0) => L(skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras, { seed });
export const WALKERS = [
  { look: P('#c99468', 'young', 'm', 'short', '#2a1a12', 'jacket', '#3a6a3a', 'pants', '#2a2a30', ['hat'], 901), path: [[24.0, -6.0], [17.6, -6.0]], speed: 1.0, pause: 3, carry: true },
  { look: P('#e2b896', 'adult', 'f', 'ponytail', '#6a3a1a', 'coat', '#c8302a', 'pants', '#2a2a30', ['hat'], 902), path: [[-2.0, 19.4], [-2.0, 27.0]], speed: 0.7, pause: 4 },
  { look: P('#8d5a3c', 'adult', 'm', 'curly', '#120d0b', 'sweater', '#2a4a7a', 'pants', '#2a2a30', [], 903), path: [[11.0, -4.0], [6.6, -4.0], [6.6, -1.4], [6.6, -4.0]], speed: 0.9, pause: 2, carry: true },
];

// Short lines people say as you walk past (shown as bubbles near them).
export const CHATTER = [
  '¿Alguien tiene un cargador?', 'Qué frío hace en el baño.', '¿Queda té?', 'Cierra la puerta, por favor.', '¿Ya se sabe algo de la máquina?',
  'Huele a sopa de maní.', '¿Quién ronca así?', 'No hay ni una raya de cobertura.', 'Mis botas siguen mojadas.', '¿A qué hora se apaga la luz?',
  'Nunca vi tanta nieve.', 'Pásame la manta, por favor.', '¡Qué rico huele!', '¿Cuántos grados hace fuera?', 'Mañana a las siete, dicen.',
];

// The radio of the refuge, heard from the radio corner: rescue base, road and weather.
export const ANNOUNCEMENTS = [
  'Base Los Cóndores: el Paso del Cóndor sigue cerrado por un alud en la Curva del Diablo. Nadie baje a pie, repito, nadie baje a pie.',
  'Refugio Cumbre Blanca: la cena es en el comedor, junto a la estufa. Las botas mojadas, al cuarto de las botas.',
  'Base Los Cóndores: temperatura en el paso, doce grados bajo cero. Nieve fuerte hasta la madrugada.',
  'Refugio Cumbre Blanca: el generador se apaga a medianoche. Tengan las linternas a mano.',
  'Base Los Cóndores: la máquina de Vialidad sube al amanecer. Primer viaje, veinte personas; segundo viaje, a las ocho y media.',
  'Refugio Cumbre Blanca: se busca al dueño de una chancla rosada. La tiene un perro muy orgulloso.',
  'Base Los Cóndores: viento del oeste, ráfagas fuertes en las cumbres. Se espera un cambio antes del amanecer.',
  'Refugio Cumbre Blanca: hay agua caliente para té en la estufa. Sirvan primero a los mayores.',
];

// ------------------------------------------------------------------ colliders
const box = (x0, z0, x1, z1) => ({ x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1) });
export function footprint(item) {
  const turned = item.rot === 1 || item.rot === 3;
  const w = turned ? item.d : item.w, d = turned ? item.w : item.d;
  return box(item.x - w / 2, item.z - d / 2, item.x + w / 2, item.z + d / 2);
}
export function wallBox([x0, z0, x1, z1, kind]) {
  const h = kind === 'rail' ? 0.08 : kind === 'inner' ? 0.08 : kind === 'parapet' ? 0.25 : WALL / 2;
  return x0 === x1 ? box(x0 - h, z0, x1 + h, z1) : box(x0, z0 - h, x1, z1 + h);
}

const NOT_SOLID = new Set(['mat', 'snowcat']);
const TALL = new Set(['bunk', 'locker', 'stove', 'fridge', 'pantry', 'genshed', 'bus', 'screen', 'dryrack', 'rock']);
// How high you stand after jumping onto something (Space).
const TOPS = { bench: 0.45, table: 0.76, longtable: 0.78, woodbox: 0.55, nightstand: 0.6, chair: 0.46, armchair: 0.45, stool: 0.45, bucket: 0.35, radiodesk: 0.76, worktable: 0.9, counter: 0.92, range: 0.9, altar: 0.95, sacks: 0.6, woodpile: 1.2, tank: 1.2, stone: 0.7, car: 1.45, scraper: 0.3, lectern: 1.1, bootrack: 0.9, heater: 0.6, dog: 0.45 };
export function topOf(item) { return TOPS[item.type] ?? null; }

export function cameraBlockers() {
  return [...WALLS.filter((w) => w[4] === 'wall' || w[4] === 'inner').map(wallBox), ...FURNITURE.filter((f) => TALL.has(f.type) && f.type !== 'rock').map(footprint)];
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
  { id: 'placa', x: -7.6, z: 14.0, r: 1.2, title: 'La placa del refugio', intro: '«Refugio Cumbre Blanca · 3150 m · Club Andino, 1958». Debajo, treinta años de nombres de guardianes.', themes: ['historia', 'trabajo'] },
  { id: 'libro', x: -5.8, z: 2.4, r: 1.1, title: 'El libro del refugio', intro: 'Un cuaderno enorme sobre un atril: cada noche difícil tiene su página.', themes: ['historia', 'familia'] },
  { id: 'estufa', x: -3.0, z: -3.4, r: 1.1, title: 'La estufa de hierro', intro: 'Esta noche es el corazón de la casa: cocina, calienta y seca calcetines.', themes: ['fuego', 'tiempo'] },
  { id: 'cumbre', x: -31.0, z: 24.0, r: 1.3, title: 'El Cerro del Cóndor', intro: 'Desde aquí se ve la cumbre blanca que da nombre al refugio.', themes: ['naturaleza', 'viaje'] },
  { id: 'postes', x: -41.0, z: 8.6, r: 1.2, title: 'Los postes del sendero', intro: 'Palos negros clavados en la nieve: en una tormenta son el único camino.', themes: ['naturaleza', 'supervivencia'] },
];
