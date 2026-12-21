// Mercado Central de Almadena as plain data. One covered food market of 1906,
// an iron and glass hall with sixty stalls, on a Saturday morning in October
// from half past six to two: the street with the outdoor stalls to the south
// (+z); the main door under the great clock, with the information desk and the
// public scale; the fruit and vegetable aisle to the west and the flowers and
// the bakery to the east; in the middle the ham aisle and the butcher's, the
// bar El Reloj in the centre and the cheese, olives and pickles; at the back
// the fish market on its ice, the spices, the melons, the loading dock with
// its iron gate and, up a short flight of stairs, the manager's glass office.
// Units are metres: x grows to the east, z grows to the south (the street),
// y is up; a heading of 0 faces +z. The renderer (mercado3d.ts, World3D.tsx)
// only draws what is here, so movement, the circles and «nobody inside an
// object» are tested without WebGL.
import { STORY } from './story.mjs';

export const WALL = 0.4;
export const BOUNDS = { minX: -42, maxX: 42, minZ: -36, maxZ: 38 };

// You come up the street at half past six, facing the iron door of the market.
export const SPAWN = { x: 0, z: 29, heading: Math.PI };

// ------------------------------------------------------------------ areas
export const NAVE = { x0: -30, x1: 30, z0: -26, z1: 14 };
export const ENTRADA = { x0: -10, x1: 10, z0: 2, z1: 14 };
export const FRUTAS = { x0: -30, x1: -10, z0: 2, z1: 14 };
export const FLORES = { x0: 10, x1: 30, z0: 2, z1: 14 };
export const CHARCUTERIA = { x0: -30, x1: -10, z0: -12, z1: 2 };
export const BAR = { x0: -10, x1: 10, z0: -12, z1: 2 };
export const QUESOS = { x0: 10, x1: 30, z0: -12, z1: 2 };
export const PESCADERIA = { x0: -30, x1: -10, z0: -26, z1: -12 };
export const ESPECIAS = { x0: -10, x1: 10, z0: -26, z1: -12 };
export const MUELLE = { x0: 10, x1: 22, z0: -26, z1: -12 };
export const OFICINA = { x0: 22, x1: 30, z0: -26, z1: -14 };
export const CALLE = { x0: -42, x1: 42, z0: 14, z1: 38 };
export const PATIO = { x0: 10, x1: 24, z0: -36, z1: -26 };

const inside = (r, x, z) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1;
// How high the camera may rise: the iron and glass roof is high over the
// whole hall; the office has a low ceiling; the street is open to the sky.
export function ceilingAt(x, z) {
  if (inside(OFICINA, x, z)) return 3.2;
  if (inside(NAVE, x, z)) return 10;
  return 14;
}
export const roofed = (x, z) => inside(NAVE, x, z);
// In the office the jump is short (no head through the ceiling).
export const jumpSpeedFor = (x, z) => (ceilingAt(x, z) < 6 ? 6.2 : 7.6);

// ------------------------------------------------------------------ sectors
const S = (id, name, r, sound) => ({ id, name, x0: r.x0, z0: r.z0, x1: r.x1, z1: r.z1, sound });
export const SECTORS = [
  S('oficina', 'La oficina de la administradora', OFICINA, 'quiet'),
  S('entrada', 'La entrada principal', ENTRADA, 'hall'),
  S('frutas', 'El pasillo de la fruta y la verdura', FRUTAS, 'hall'),
  S('flores', 'Las flores y la panadería', FLORES, 'room'),
  S('charcuteria', 'La charcutería y la carnicería', CHARCUTERIA, 'room'),
  S('bar', 'El bar El Reloj', BAR, 'cafe'),
  S('quesos', 'Los quesos y los encurtidos', QUESOS, 'room'),
  S('pescaderia', 'La pescadería', PESCADERIA, 'room'),
  S('especias', 'Las especias y los melones', ESPECIAS, 'room'),
  S('muelle', 'El muelle de carga', MUELLE, 'workshop'),
  S('patio', 'El patio de carga', PATIO, 'street'),
  S('calle', 'La calle del mercado', CALLE, 'street'),
];
export const sectorAt = (x, z) => SECTORS.find((s) => x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1) ?? null;

// ------------------------------------------------------------------ walls
// Segments [x0, z0, x1, z1, kind]: 'wall' the brick walls of the hall (iron
// and glass above), 'glass' the glazed walls of the office. Gaps are doors.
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
  // The hall: the main door under the clock, the iron gate of the loading dock, a side door on each flank.
  ...alongX(NAVE.z1, NAVE.x0, NAVE.x1, 'wall', [[0, 3.2]]),
  ...alongX(NAVE.z0, NAVE.x0, NAVE.x1, 'wall', [[16, 4.0]]),
  ...alongZ(NAVE.x0, NAVE.z0, NAVE.z1, 'wall', [[-5, 2.4]]),
  ...alongZ(NAVE.x1, NAVE.z0, NAVE.z1, 'wall', [[-5, 2.4]]),
  // The manager's office: glass on the hall side, its door facing the bar.
  ...alongZ(OFICINA.x0, OFICINA.z0, OFICINA.z1, 'glass'),
  ...alongX(OFICINA.z1, OFICINA.x0, OFICINA.x1, 'glass', [[26, 1.6]]),
];
export const DOORS = [
  { x: 0, z: NAVE.z1, w: 3.2, label: 'MERCADO CENTRAL · 1906', face: 'south' },
  { x: 16, z: NAVE.z0, w: 4.0, label: 'MUELLE DE CARGA', face: 'north' },
  { x: NAVE.x0, z: -5, w: 2.4, label: 'CALLE DEL POZO', face: 'west' },
  { x: NAVE.x1, z: -5, w: 2.4, label: 'CALLE DEL RÍO', face: 'east' },
  { x: 26, z: OFICINA.z1, w: 1.6, label: 'ADMINISTRACIÓN', face: 'south' },
];

// ------------------------------------------------------------------ furniture
// { type, x, z, w, d, rot } — w along x, d along z before `rot` quarter turns
// (rot 0: the front of a stall, a bench or a sign faces +z, rot 2 faces -z).
// A stall is its counter: the stallholder stands behind it, the customers in
// front; `goods` says what is on display, `name` is painted on its sign.
const F = (type, x, z, w, d, rot = 0, extra = {}) => ({ type, x, z, w, d, rot, ...extra });
const ST = (x, z, rot, goods, name, w = 3.4) => F('stall', x, z, w, 0.9, rot, { goods, name });
export const FURNITURE = [
  // The street: the outdoor stalls with their awnings, plane trees, lampposts, benches and a van.
  ST(-24, 24, 2, 'veg', 'HUERTA DEL RÍO', 3.0), ST(-16, 24, 2, 'fruit', 'NARANJAS', 3.0), ST(-8, 24, 2, 'flowers', 'PLANTAS', 3.0),
  ST(8, 24, 2, 'bread', 'ROSQUILLAS', 3.0), ST(16, 24, 2, 'olives', 'MIEL Y ACEITE', 3.0), ST(24, 24, 2, 'veg', 'SETAS', 3.0),
  F('tree', -34.0, 20.0, 1.0, 1.0), F('tree', 34.0, 20.0, 1.0, 1.0), F('tree', -32.0, 33.0, 1.0, 1.0), F('tree', 32.0, 33.0, 1.0, 1.0),
  ...[[-12, 16.6], [12, 16.6], [-30, 28], [30, 28]].map(([x, z]) => F('lamppost', x, z, 0.3, 0.3)),
  F('bench', -20.0, 17.0, 2.4, 0.5, 2), F('bench', 20.0, 17.0, 2.4, 0.5, 2),
  F('car', 36.0, 30.0, 1.9, 4.6, 0, { color: '#e8e4da', van: true }),
  // The main entrance: the information desk, the public scale, the notice board.
  F('desk', 5.6, 10.6, 2.6, 0.8), F('scale', -5.0, 11.4, 0.9, 0.9), F('board', -8.2, 13.7, 2.4, 0.12, 2, { solid: false }),
  // The fruit and vegetable aisle (stall 22 faces stall 23).
  ST(-27.0, 6.0, 0, 'fruit', 'FRUTAS PEPA'), ST(-22.5, 6.0, 0, 'fruit', 'FRUTAS CONSUELO · 22'), ST(-18.0, 6.0, 0, 'veg', 'VERDURAS LA HUERTA'), ST(-13.5, 6.0, 0, 'fruit', 'FRUTA DE TEMPORADA'),
  ST(-27.0, 10.0, 2, 'veg', 'HORTALIZAS ROMÁN'), ST(-22.5, 10.0, 2, 'fruit', 'FRUTAS TEODORO · 23'), ST(-18.0, 10.0, 2, 'fruit', 'CÍTRICOS'), ST(-13.5, 10.0, 2, 'veg', 'TOMATES Y PIMIENTOS'),
  // Flowers, eggs and the bakery La Espiga.
  ST(14.0, 6.0, 0, 'flowers', 'FLORES AZUCENA'), ST(19.5, 6.0, 0, 'flowers', 'PLANTAS Y SEMILLAS'), ST(26.0, 6.0, 0, 'eggs', 'HUEVOS · PUESTO 12'),
  ST(14.0, 10.0, 2, 'bread', 'DULCES DE CONVENTO'), ST(22.0, 10.0, 2, 'bread', 'PANADERÍA LA ESPIGA'),
  // The ham aisle, the butcher's and its cold room.
  ST(-27.0, -7.0, 0, 'ham', 'JAMONES OLMEDO'), ST(-22.5, -7.0, 0, 'ham', 'IBÉRICOS'), ST(-14.5, -7.0, 0, 'meat', 'CARNICERÍA MATÍAS'),
  ST(-27.0, -3.0, 2, 'sausage', 'EMBUTIDOS'), ST(-22.5, -3.0, 2, 'ham', 'CHARCUTERÍA'), ST(-14.5, -3.0, 2, 'poultry', 'AVES · 37'),
  F('coldroom', -14.5, -10.4, 3.0, 1.4),
  // The bar El Reloj in the middle of the market: a ring of counters, high tables round it.
  F('bar', 0, -7.4, 6.0, 0.6), F('bar', 0, -2.6, 6.0, 0.6), F('bar', -2.7, -5.0, 0.6, 4.2), F('bar', 2.7, -5.0, 0.6, 4.2),
  F('hightable', -6.2, -1.8, 0.8, 0.8), F('hightable', 6.2, -1.8, 0.8, 0.8), F('hightable', -6.2, -8.4, 0.8, 0.8), F('hightable', 6.2, -8.4, 0.8, 0.8),
  // Cheese, olives and pickles (Encurtidos Zabala, stall one), barrels by the aisle.
  ST(14.0, -7.0, 0, 'spices', 'FRUTOS SECOS'), ST(22.0, -7.0, 0, 'cheese', 'QUESOS FAUSTO'),
  ST(14.0, -3.0, 2, 'olives', 'ENCURTIDOS ZABALA · 1'), ST(22.0, -3.0, 2, 'cheese', 'QUESOS DEL NORTE'),
  F('barrel', 9.4, -3.4, 0.7, 0.7), F('barrel', 27.2, -1.6, 0.7, 0.7),
  // The fish market on its ice, the spices, the melons.
  F('stall', -20.0, -19.0, 10.0, 1.2, 0, { goods: 'fish', name: 'PESCADOS BENITO' }), F('icebox', -27.6, -23.4, 1.6, 1.0),
  ST(-4.0, -19.0, 0, 'spices', 'ESPECIAS DEL MUNDO'), ST(4.0, -19.0, 0, 'melons', 'MELONES REMIGIO'), F('crate', 6.8, -19.0, 1.0, 0.8),
  // The loading dock: pallets, boxes and the hand truck; the truck outside the gate.
  F('pallet', 12.2, -24.4, 1.2, 1.0), F('pallet', 19.8, -24.4, 1.2, 1.0), F('crate', 12.2, -21.6, 1.0, 0.8), F('handtruck', 20.4, -20.8, 0.6, 0.6),
  F('truck', 16.0, -31.0, 2.4, 6.0, 0, { color: '#d8d2c4' }),
  // The office: the desk, the plan on its easel, a shelf of ledgers, the stairs drawn at its door.
  F('desk', 26.0, -22.6, 2.4, 0.9, 2), F('shelf', 29.4, -20.0, 0.6, 4.0), F('easel', 23.4, -24.6, 1.0, 0.7), F('steps', 26.0, -13.2, 1.6, 1.0, 0, { solid: false }),
];

// ------------------------------------------------------------------ scenes
const L = (skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras = [], extra = {}) =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras, ...extra });
export const LOOKS = {
  rosario: L('#dcae88', 'old', 'f', 'bob', '#5a4a3a', 'jacket', '#2a4a5a', 'pants', '#1e1e24', ['glasses', 'earrings'], { seed: 11 }),
  benito: L('#8d5a3c', 'old', 'm', 'short', '#c8c8c8', 'apron', '#e8eef2', 'pants', '#2a3040', ['mustache'], { seed: 12 }),
  wilson: L('#b9825c', 'adult', 'm', 'short', '#120d0b', 'jacket', '#e07a2a', 'jeans', '#24304a', [], { seed: 13 }),
  ezequiel: L('#e8c0a0', 'old', 'm', 'bald', '#d8d8d8', 'apron', '#f2ede2', 'pants', '#2a2a30', ['glasses'], { seed: 14 }),
  consuelo: L('#c48f69', 'old', 'f', 'bun', '#3a2416', 'apron', '#3a8a5a', 'pants', '#2a2a30', ['earrings'], { seed: 15 }),
  teodoro: L('#d8a882', 'old', 'm', 'short', '#9a9a9a', 'apron', '#c84a3a', 'pants', '#2a2a30', ['mustache'], { seed: 16 }),
  dolores: L('#b9825c', 'elderly', 'f', 'bun', '#e8e8e8', 'coat', '#6a3a4a', 'skirt', '#2a2a2a', ['glasses'], { seed: 17 }),
  iker: L('#c48f69', 'child', 'm', 'short', '#120d0b', 'hoodie', '#e0a030', 'jeans', '#24304a', [], { seed: 18 }),
  gilberto: L('#a8724e', 'adult', 'm', 'cap', '#120d0b', 'shirt', '#f2f0e8', 'pants', '#c8b890', [], { seed: 19 }),
  itziar: L('#f0d6c0', 'young', 'f', 'long', '#2a1a12', 'jacket', '#5a7a3a', 'jeans', '#24304a', ['earrings'], { seed: 20 }),
  fausto: L('#e2b896', 'adult', 'm', 'curly', '#5a5a5a', 'apron', '#e8c040', 'pants', '#2a2a30', ['beard'], { seed: 21 }),
  leandro: L('#c99468', 'adult', 'm', 'cap', '#2a1a12', 'jacket', '#1e1e24', 'jeans', '#24304a', ['glasses'], { seed: 22 }),
  remigio: L('#8d5a3c', 'old', 'm', 'short', '#e8e8e8', 'apron', '#4a6a2a', 'pants', '#3a3028', ['hat'], { seed: 23 }),
  prudencio: L('#d8a882', 'elderly', 'm', 'short', '#f0f0f0', 'suit', '#4a4a3a', 'pants', '#2a2a2a', ['glasses', 'hat'], { seed: 24 }),
  azucena: L('#8d5a3c', 'adult', 'f', 'curly', '#120d0b', 'apron', '#c84a7a', 'pants', '#2a2a30', ['earrings'], { seed: 25 }),
  saturnino: L('#c99468', 'elderly', 'm', 'bald', '#e8e8e8', 'suit', '#2a2a3a', 'pants', '#1e1e24', ['glasses'], { seed: 26 }),
  matias: L('#e2b896', 'elderly', 'm', 'short', '#d8d8d8', 'apron', '#f2f2ee', 'pants', '#2a2a30', ['mustache'], { seed: 27 }),
  lidia: L('#e8c0a0', 'young', 'f', 'ponytail', '#6a3a1a', 'apron', '#2a5a3a', 'jeans', '#24304a', [], { seed: 28 }),
  chelo: L('#c48f69', 'adult', 'f', 'bun', '#2a1a12', 'apron', '#1e1e24', 'pants', '#1e1e24', ['earrings'], { seed: 29 }),
  oscar: L('#a8724e', 'young', 'm', 'short', '#120d0b', 'suit', '#2a3a5a', 'pants', '#1e1e24', ['glasses'], { seed: 30 }),
};
const face = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);

const PLACES = {
  apertura: { spot: { x: 2.0, z: 7.4 }, npc: { x: 3.6, z: 9.2 }, pose: 'point', mood: 'worried', look: LOOKS.rosario },
  pescado: { spot: { x: -20.0, z: -16.6 }, npc: { x: -20.4, z: -20.6 }, pose: 'arms', mood: 'worried', look: LOOKS.benito },
  muelle: { spot: { x: 15.6, z: -18.6 }, npc: { x: 17.4, z: -21.6 }, pose: 'stand', mood: 'laugh', look: LOOKS.wilson },
  pan: { spot: { x: 22.0, z: 7.8 }, npc: { x: 22.4, z: 11.0 }, pose: 'cry', mood: 'sad', look: LOOKS.ezequiel },
  rivales: { spot: { x: -22.5, z: 8.0 }, npc: { x: -23.0, z: 5.0 }, pose: 'arms', mood: 'angry', look: LOOKS.consuelo,
    extras: [{ x: -22.0, z: 11.0, pose: 'arms', mood: 'angry', look: LOOKS.teodoro }] },
  tomates: { spot: { x: -13.6, z: 7.2 }, npc: { x: -14.4, z: 8.9 }, pose: 'stand', mood: 'smile', look: LOOKS.dolores,
    extras: [{ x: -12.6, z: 8.8, pose: 'read', mood: 'neutral', look: LOOKS.iker }] },
  turista: { spot: { x: -13.0, z: 19.8 }, npc: { x: -15.0, z: 21.6 }, pose: 'phone', mood: 'surprised', look: LOOKS.gilberto },
  vegana: { spot: { x: -22.5, z: -5.0 }, npc: { x: -24.4, z: -4.6 }, pose: 'arms', mood: 'scared', look: LOOKS.itziar },
  queso: { spot: { x: 22.0, z: -4.6 }, npc: { x: 22.4, z: -8.0 }, pose: 'arms', mood: 'worried', look: LOOKS.fausto },
  chef: { spot: { x: -4.0, z: -15.8 }, npc: { x: -5.6, z: -17.0 }, pose: 'phone', mood: 'scared', look: LOOKS.leandro },
  loteria: { spot: { x: 4.0, z: -16.0 }, npc: { x: 4.4, z: -20.2 }, pose: 'point', mood: 'terror', look: LOOKS.remigio },
  bascula: { spot: { x: -4.2, z: 7.8 }, npc: { x: -5.0, z: 10.0 }, pose: 'point', mood: 'angry', look: LOOKS.prudencio },
  flores: { spot: { x: 13.6, z: 8.2 }, npc: { x: 14.4, z: 5.0 }, pose: 'arms', mood: 'sad', look: LOOKS.azucena,
    extras: [{ x: 15.6, z: 7.8, pose: 'stand', mood: 'smile', look: LOOKS.saturnino }] },
  carnicero: { spot: { x: -14.5, z: -4.8 }, npc: { x: -14.0, z: -8.0 }, pose: 'arms', mood: 'sad', look: LOOKS.matias },
  aceitunas: { spot: { x: 14.0, z: -5.2 }, npc: { x: 13.6, z: -2.0 }, pose: 'phone', mood: 'worried', look: LOOKS.lidia },
  bar: { spot: { x: 0, z: -0.6 }, npc: { x: 0.6, z: -3.6 }, pose: 'cook', mood: 'pain', look: LOOKS.chelo },
  oficina: { spot: { x: 26.0, z: -18.4 }, npc: { x: 25.0, z: -20.6 }, pose: 'read', mood: 'worried', look: LOOKS.oscar,
    extras: [{ x: 27.8, z: -21.0, pose: 'arms', mood: 'neutral', look: LOOKS.rosario }] },
  cierre: { spot: { x: 0, z: 17.4 }, npc: { x: -1.4, z: 15.6 }, pose: 'wave', mood: 'love', look: LOOKS.rosario,
    extras: [{ x: 1.4, z: 15.6, pose: 'arms', mood: 'smile', look: LOOKS.matias }] },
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
// Seventeen people who stay put and talk to you (E): see invitados.mjs.
export const CROWD = [
  { x: -20.0, z: 19.4, heading: 0.4, pose: 'carry', mood: 'smile' }, // Paquita, the street with her trolley
  { x: 18.2, z: 21.0, heading: -2.6, pose: 'stand', mood: 'neutral' }, // Ramón, the honey stall outside
  { x: -7.4, z: 5.6, heading: 2.4, pose: 'read', mood: 'neutral' }, // Nieves, the notice board
  { x: -27.0, z: 7.2, heading: Math.PI, pose: 'point', mood: 'smile' }, // Abdel, the fruit aisle
  { x: -18.0, z: 4.9, heading: 0, pose: 'arms', mood: 'neutral' }, // Marisa, behind the vegetables
  { x: 19.5, z: 8.2, heading: Math.PI, pose: 'stand', mood: 'love' }, // Julián, the plants
  { x: 26.0, z: 4.9, heading: 0, pose: 'arms', mood: 'smile' }, // Encarna, the eggs of stall twelve
  { x: -27.0, z: -5.0, heading: 1.6, pose: 'stand', mood: 'neutral' }, // Gaspar, the ham aisle
  { x: -14.5, z: -1.9, heading: Math.PI, pose: 'arms', mood: 'neutral' }, // Aurora, the poultry stall
  { x: -6.2, z: -0.9, heading: 2.8, pose: 'stand', mood: 'laugh' }, // Fede, a high table by the bar
  { x: 6.2, z: -9.3, heading: -0.4, pose: 'stand', mood: 'smile' }, // Celeste, a high table by the bar
  { x: 14.0, z: -8.1, heading: 0, pose: 'arms', mood: 'neutral' }, // Yolanda, the nuts
  { x: 27.2, z: -4.6, heading: -1.6, pose: 'read', mood: 'surprised' }, // Ignacio, by the cheese
  { x: -16.8, z: -20.6, heading: 0, pose: 'arms', mood: 'smile' }, // Marta, Benito's wife, at the fish
  { x: -4.0, z: -20.2, heading: 0, pose: 'stand', mood: 'neutral' }, // Samir, the spices
  { x: 12.2, z: -19.8, heading: 0.8, pose: 'carry', mood: 'sleepy' }, // Nacho, the apprentice, at the dock
  { x: 6.4, z: -12.8, heading: -2.6, pose: 'phone', mood: 'neutral' }, // Tere, under the glass roof
];

// More people this morning: they don't stop to talk (their circles are charlas).
export const FILLERS = [
  // Stallholders behind their counters.
  { x: -27.0, z: 4.9, heading: 0, pose: 'arms', mood: 'neutral' },
  { x: -13.5, z: 11.0, heading: Math.PI, pose: 'arms', mood: 'smile' },
  { x: -18.0, z: 11.0, heading: Math.PI, pose: 'stand', mood: 'neutral' },
  { x: 14.0, z: 11.0, heading: Math.PI, pose: 'arms', mood: 'smile' },
  { x: -22.5, z: -8.0, heading: 0, pose: 'knife', mood: 'neutral' },
  { x: 22.0, z: -1.9, heading: Math.PI, pose: 'arms', mood: 'neutral' },
  { x: -23.6, z: -20.6, heading: 0, pose: 'arms', mood: 'smile' },
  // Customers in the aisles and outside.
  { x: -18.6, z: 7.0, heading: 0.2, pose: 'carry', mood: 'neutral' },
  { x: 25.0, z: 8.4, heading: Math.PI, pose: 'stand', mood: 'smile' },
  { x: 18.6, z: -5.2, heading: 2.8, pose: 'phone', mood: 'neutral' },
  { x: -1.4, z: -0.8, heading: Math.PI, pose: 'stand', mood: 'laugh' },
  { x: 1.6, z: -9.2, heading: 0, pose: 'stand', mood: 'smile' },
  { x: -10.2, z: -16.0, heading: Math.PI, pose: 'carry', mood: 'neutral' },
  { x: 8.0, z: 20.8, heading: Math.PI, pose: 'stand', mood: 'neutral' },
  { x: -24.0, z: 21.0, heading: Math.PI, pose: 'point', mood: 'smile' },
  { x: 24.0, z: 21.0, heading: Math.PI, pose: 'carry', mood: 'neutral' },
];

// Three people who walk: a porter crossing the back aisle with boxes, a
// customer up and down the fruit aisle and a neighbour on the street.
const Pk = (skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras = [], seed = 0) => L(skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras, { seed });
export const WALKERS = [
  { look: Pk('#a8724e', 'adult', 'm', 'short', '#120d0b', 'jacket', '#e07a2a', 'jeans', '#24304a', [], 901), path: [[-26.0, -13.8], [8.0, -13.8]], speed: 0.9, pause: 3, carry: true },
  { look: Pk('#f0d6c0', 'old', 'f', 'bob', '#c8c8c8', 'coat', '#6a4a5a', 'skirt', '#2a2a2a', ['glasses'], 902), path: [[-29.0, 8.0], [-16.2, 8.0]], speed: 0.6, pause: 4 },
  { look: Pk('#8d5a3c', 'adult', 'f', 'curly', '#120d0b', 'coat', '#c84a3a', 'jeans', '#24304a', ['scarf'], 903), path: [[-30.0, 30.0], [-4.0, 30.0], [-4.0, 33.0], [30.0, 33.0], [30.0, 30.0]], speed: 1.0, pause: 3 },
];

// Short lines people say as you walk past (shown as bubbles near them).
export const CHATTER = [
  '¿A cuánto está el kilo?', 'Qué buena pinta tiene esto.', 'Póngame medio, por favor.', '¿Quién es el último?', 'Hoy hay mucha gente.',
  'Huele a pan recién hecho.', '¿Me lo puede limpiar?', 'Las naranjas están muy dulces.', '¿Tiene cambio de cincuenta?', 'Qué caro está todo.',
  'El sábado que viene, más.', '¿Ha visto al perro?', 'Una caña y una tapa, por favor.', 'Me llevo dos kilos.', 'Hoy se jubila Matías.',
];

// The loudspeakers of the market, heard in the hall: times, news and lost things.
export const ANNOUNCEMENTS = [
  'Buenos días y bienvenidos al Mercado Central de Almadena. Hoy, sábado, abrimos hasta las dos de la tarde.',
  'Este año el mercado cumple ciento veinte años. Gracias por venir a comprar con nosotros.',
  'A las doce, en la carnicería: despedida de Matías Olmedo, después de cincuenta años en el mercado.',
  'A las doce, concurso del queso con más carácter. El público puede votar en los quesos.',
  'Se ha encontrado una bolsa de tela con naranjas en la báscula pública. Su dueño puede recogerla en información.',
  'El pasillo central está cerrado por pintura. Pasen, por favor, por el pasillo de la charcutería.',
  'Rogamos no dar de comer al perro Lucero. Ya ha desayunado. Varias veces.',
  'Les recordamos que el mercado cierra a las dos. Gracias y buen fin de semana.',
];

// ------------------------------------------------------------------ colliders
const box = (x0, z0, x1, z1) => ({ x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1) });
export function footprint(item) {
  const turned = item.rot === 1 || item.rot === 3;
  const w = turned ? item.d : item.w, d = turned ? item.w : item.d;
  return box(item.x - w / 2, item.z - d / 2, item.x + w / 2, item.z + d / 2);
}
export function wallBox([x0, z0, x1, z1, kind]) {
  const h = kind === 'glass' ? 0.1 : WALL / 2;
  return x0 === x1 ? box(x0 - h, z0, x1 + h, z1) : box(x0, z0 - h, x1, z1 + h);
}

const NOT_SOLID = new Set(['board', 'steps']);
const TALL = new Set(['shelf', 'coldroom', 'truck', 'tree', 'easel']);
// How high you stand after jumping onto something (Space).
const TOPS = { stall: 0.95, desk: 0.9, bench: 0.45, scale: 1.1, bar: 1.1, hightable: 1.05, barrel: 0.9, icebox: 0.9, crate: 0.8, pallet: 0.6, handtruck: 1.2, car: 1.9 };
export function topOf(item) { return TOPS[item.type] ?? null; }

export function cameraBlockers() {
  return [...WALLS.filter((w) => w[4] === 'wall').map(wallBox), ...FURNITURE.filter((f) => TALL.has(f.type) && f.type !== 'tree').map(footprint)];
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
  { id: 'reloj', x: -5.0, z: 17.4, r: 1.2, title: 'El reloj de la entrada', intro: 'Un reloj de hierro de 1906 sobre la puerta. Siempre fue siete minutos adelantado; hoy, por primera vez, da la hora exacta.', themes: ['tiempo', 'historia'] },
  { id: 'techo', x: -8.0, z: -13.2, r: 1.2, title: 'El techo de hierro y cristal', intro: 'Ciento veinte años de vigas verdes y cristales. Por la mañana la luz cae sobre la fruta como en un invernadero.', themes: ['historia', 'mercado'] },
  { id: 'huevos', x: 26.4, z: 8.2, r: 1.1, title: 'El puesto doce', intro: 'Aquí vendía huevos la madre de Rosario. Debajo de este mostrador, una niña hacía los deberes.', themes: ['familia', 'infancia'] },
  { id: 'barriles', x: 8.6, z: -5.6, r: 1.1, title: 'Los barriles de aceitunas', intro: 'Aceitunas de doce clases, pepinillos y guindillas en vinagre. Se prueban con un palillo, y nadie prueba solo una.', themes: ['comida', 'mercado'] },
  { id: 'calle', x: 12.0, z: 19.6, r: 1.2, title: 'Los puestos de la calle', intro: 'Bajo los toldos, miel, setas y rosquillas. Los vendedores de fuera llegan antes que nadie.', themes: ['calle', 'trabajo'] },
];
