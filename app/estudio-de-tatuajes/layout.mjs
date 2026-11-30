// Tinta Brava · the tattoo studio at calle del Olvido 12 as plain data. One
// floor: the street to the south (+z) with the Café Brújula across the road,
// the glass shopfront, the waiting room (sofas and the flash wall) and the
// reception counter, the laser room to the east; behind them the tattoo floor
// with four stations (Yoli, Dante, Bruno, Mónica), the private booth and
// Mónica's office to the east, the back room (steriliser, inks, the drawing
// table) to the west, and out the back an open courtyard with a lemon tree.
// Units are metres: x grows to the east, z to the south (the street), y is
// up; a heading of 0 faces +z. The renderer (estudio3d.ts, World3D.tsx) only
// draws what is here, so movement, the circles and «nobody inside an object»
// are tested without WebGL.
import { STORY } from './story.mjs';

export const WALL = 0.25;
export const BOUNDS = { minX: -16.4, maxX: 16.4, minZ: -24.4, maxZ: 28.4 };

// The street, the building and its rooms, the courtyard.
export const STREET = { x0: -16, x1: 16, z0: 14, z1: 28 };
export const BUILDING = { x0: -16, x1: 16, z0: -14, z1: 14 };
export const WAITING = { x0: -16, x1: -2, z0: 4, z1: 14 };
export const RECEPTION = { x0: -2, x1: 8, z0: 4, z1: 14 };
export const LASER = { x0: 8, x1: 16, z0: 4, z1: 14 };
export const FLOOR = { x0: -8, x1: 8, z0: -14, z1: 4 };
export const BACK = { x0: -16, x1: -8, z0: -14, z1: 4 };
export const BOOTH = { x0: 8, x1: 16, z0: -6, z1: 4 };
export const OFFICE = { x0: 8, x1: 16, z0: -14, z1: -6 };
export const PATIO = { x0: -16, x1: 16, z0: -24, z1: -14 };
export const ROOMS = [WAITING, RECEPTION, LASER, FLOOR, BACK, BOOTH, OFFICE];

// You start in the road, in front of the shopfront, at eleven in the morning.
export const SPAWN = { x: 0, z: 20.4, heading: Math.PI };

const inside = (r, x, z) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1;
// How high the camera may rise: indoors it stays under the ceiling.
export function ceilingAt(x, z) {
  if (inside(BUILDING, x, z)) return 3.4;
  return 9;
}
export const roofed = (x, z) => ceilingAt(x, z) < 8;
export const jumpSpeedFor = (x, z) => (roofed(x, z) ? 5.4 : 7.6);

// ------------------------------------------------------------------ sectors
// The first sector that contains a point wins, so small ones come first.
const S = (id, name, r, sound) => ({ id, name, x0: r.x0, z0: r.z0, x1: r.x1, z1: r.z1, sound });
export const SECTORS = [
  S('cafe', 'El Café Brújula', { x0: -16.4, x1: 2, z0: 24.5, z1: 28.4 }, 'street'),
  S('acera', 'La acera', { x0: -16.4, x1: 16.4, z0: 14, z1: 28.4 }, 'street'),
  S('recepcion', 'La recepción', RECEPTION, 'hall'),
  S('espera', 'La sala de espera', WAITING, 'hall'),
  S('laser', 'La sala del láser', LASER, 'room'),
  S('cabina', 'La cabina privada', BOOTH, 'room'),
  S('despacho', 'El despacho de Mónica', OFFICE, 'office'),
  S('trastienda', 'La trastienda', BACK, 'room'),
  S('salon', 'El salón de tatuar', FLOOR, 'studio'),
  S('patio', 'El patio', { x0: -16.4, x1: 16.4, z0: -24.4, z1: -14 }, 'patio'),
];
export const sectorAt = (x, z) => SECTORS.find((s) => x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1) ?? null;

// ------------------------------------------------------------------ walls
// Segments [x0, z0, x1, z1, kind]: 'wall' a full wall, 'glass' the
// shopfront, 'facade' the buildings across the street and around the
// courtyard. Gaps are openings.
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
  // The edges: the houses across the street, the walls of the neighbours round the courtyard.
  W(-16, 28, 16, 28, 'facade'), W(-16, -24, 16, -24, 'facade'),
  W(-16, 14, -16, 28, 'facade'), W(16, 14, 16, 28, 'facade'), W(-16, -24, -16, -14, 'facade'), W(16, -24, 16, -14, 'facade'),
  // The studio's own side walls.
  W(-16, -14, -16, 14, 'wall'), W(16, -14, 16, 14, 'wall'),
  // The shopfront with the door, and the back wall with the door to the courtyard.
  ...alongX(14, -16, 16, 'glass', [[0, 2.2]]),
  ...alongX(-14, -16, 16, 'wall', [[0, 1.8]]),
  // Between the front rooms and the tattoo floor: two openings; the back room has no door here.
  ...alongX(4, -16, 16, 'wall', [[-4.5, 2.6], [3.5, 1.6]]),
  // The east rooms: laser, booth and office, each with its door on x = 8.
  ...alongZ(8, -14, 14, 'wall', [[-10, 1.2], [-1, 1.2], [9, 1.2]]),
  W(8, -6, 16, -6, 'wall'),
  // The back room, west of the floor, with its door.
  ...alongZ(-8, -14, 4, 'wall', [[-5, 1.4]]),
];
export const DOORS = [
  { x: 0, z: 14, w: 2.2, label: 'TINTA BRAVA', out: true },
  { x: -4.5, z: 4, w: 2.6, label: 'ESTUDIO' }, { x: 3.5, z: 4, w: 1.6, label: 'SOLO PERSONAL' },
  { x: 8, z: 9, w: 1.2, label: 'LÁSER' }, { x: 8, z: -1, w: 1.2, label: 'CABINA' }, { x: 8, z: -10, w: 1.2, label: 'DESPACHO' },
  { x: -8, z: -5, w: 1.4, label: 'TRASTIENDA' }, { x: 0, z: -14, w: 1.8, label: 'PATIO' },
];

// No stairs in this world: one floor, front to back.
export const TELEPORTS = [];
export const teleportTarget = () => null;
export const teleportAt = () => null;
export function teleportStep(armed) { return { armed: armed ?? true, go: null }; }

// ------------------------------------------------------------------ furniture
// { type, x, z, w, d, rot } — w along x, d along z before `rot` quarter turns
// (rot 0: the front of a chair, a sofa or a bench faces +z; rot 1 faces +x).
const F = (type, x, z, w, d, rot = 0, extra = {}) => ({ type, x, z, w, d, rot, ...extra });
// Someone seated sits this far from the seat's centre towards its front edge.
export const SEAT = 0.31;
const front = (rot) => [[0, 1], [1, 0], [0, -1], [-1, 0]][rot];
export const seatOn = (x, z, rot, dx = 0, depth = SEAT) => {
  const [fx, fz] = front(rot);
  // dx slides along the seat (to the person's left when looking out of it);
  // depth is how far towards the front edge the root goes (half the seat's depth at least).
  return { x: x + fx * depth + fz * dx, z: z + fz * depth - fx * dx, heading: (rot * Math.PI) / 2 };
};
// The four tattoo chairs (an upright seat with a tilted back) and the sofas.
export const CHAIRS = { yoli: { x: -5.6, z: -0.4, rot: 1 }, dante: { x: -5.6, z: -9.0, rot: 1 }, bruno: { x: 4.6, z: -0.4, rot: 3 }, monica: { x: 4.6, z: -9.0, rot: 3 } };
export const SOFAS = { front: { x: -12, z: 12.9, rot: 2, w: 3.0 }, west: { x: -15.25, z: 8.6, rot: 1, w: 2.6 } };
export const FURNITURE = [
  // The street: lamps, the sandwich board, planters, two parked cars, the Café Brújula across the road.
  F('streetlamp', -9, 17.6, 0.3, 0.3), F('streetlamp', 9, 17.6, 0.3, 0.3), F('streetlamp', 0, 27.4, 0.3, 0.3),
  F('bench', -12.5, 15.0, 1.6, 0.5, 0), F('aframe', 3.2, 15.6, 0.7, 0.5), F('planter', -6, 14.6, 1.2, 0.5), F('planter', 6, 14.6, 1.2, 0.5),
  F('car', 9.5, 20.4, 4.2, 1.8), F('car', -10, 22.6, 4.2, 1.8, 0, { tint: '#3a5a8a' }), F('bikerack', 14.6, 17.0, 0.4, 1.6), F('bin', 14.6, 15.0, 0.6, 0.6),
  F('portal', 13.0, 14.2, 1.4, 0.1, 0, { solid: false }), F('dog', -2.6, 15.6, 0.4, 0.8, 0),
  F('cafe', -6, 27.75, 9, 0.3, 0, { solid: false }), F('table', -9, 26.2, 0.8, 0.8), F('chair', -9, 25.4, 0.5, 0.5, 0), F('table', -4, 26.2, 0.8, 0.8), F('chair', -4, 25.4, 0.5, 0.5, 0),
  F('awning', -6, 26.9, 9, 1.6, 0, { solid: false }),
  // The waiting room: two sofas, the low table with the flash binders, the flash wall, the big mirror.
  F('sofa', SOFAS.front.x, SOFAS.front.z, SOFAS.front.w, 0.9, SOFAS.front.rot), F('sofa', SOFAS.west.x, SOFAS.west.z, SOFAS.west.w, 0.9, SOFAS.west.rot),
  F('coffeetable', -12, 10.4, 1.6, 0.7), F('plant', -15.2, 13.2, 0.6, 0.6), F('plant', -2.8, 13.2, 0.6, 0.6),
  F('flashwall', -12, 4.16, 7.4, 0.08, 0, { solid: false }), F('bigmirror', -6.0, 4.45, 1.2, 0.2), F('watercooler', -3.0, 4.6, 0.4, 0.4), F('bookrack', -8.6, 13.4, 1.2, 0.4),
  // The reception: the counter with the till and the appointment book, the jewellery case, the aftercare shelf.
  F('counter', 3.0, 8.4, 6.0, 0.8), F('vitrina', -0.6, 6.0, 1.4, 0.6), F('shelf', 7.65, 11.6, 0.5, 2.4), F('plant', 7.4, 13.3, 0.6, 0.6),
  // The laser room.
  F('bed', 12.6, 11.6, 2.0, 0.8), F('lasercart', 15.2, 9.0, 0.6, 0.6), F('cabinet', 15.55, 13.0, 0.6, 1.4),
  // The tattoo floor: four stations, each with a chair, a trolley of inks and an arm lamp; screens between them.
  ...Object.entries(CHAIRS).flatMap(([who, c]) => {
    const side = c.rot === 1 ? -1 : 1;
    return [F('inkchair', c.x, c.z, 0.6, 0.6, c.rot, { who }), F('trolley', c.x + side * 1.0, c.z + 1.0, 0.5, 0.4), F('armlamp', c.x + side * 1.3, c.z - 1.0, 0.4, 0.4), F('mirror', side < 0 ? -7.86 : 7.86, c.z, 0.06, 1.2, 0, { solid: false })];
  }),
  F('partition', -6.2, -4.6, 3.6, 0.1), F('partition', 5.2, -4.6, 3.6, 0.1),
  F('flashwall', -4.6, -13.84, 5.4, 0.08, 0, { solid: false }), F('bench', 4.2, -13.4, 1.6, 0.5, 0),
  // The back room: steriliser on the worktop, the ink shelves, the sink, the fridge and the drawing table.
  F('worktop', -15.4, -8, 0.8, 6), F('inkshelf', -12, -13.6, 4, 0.5), F('sink', -15.5, -1.5, 0.6, 1.0), F('fridge', -8.7, 2.9, 0.7, 0.7), F('drafttable', -11.6, 1.2, 1.6, 0.9),
  // The private booth.
  F('bed', 12.8, 2.6, 2.0, 0.8), F('chair', 14.6, -1.6, 0.5, 0.5, 3), F('cabinet', 15.55, -4.4, 0.6, 1.2),
  // Mónica's office: desk, chair, the glass case with La Vieja, books, a sofa.
  F('desk', 13.2, -11.6, 1.8, 0.8), F('chair', 13.2, -12.5, 0.5, 0.5, 0), F('glasscase', 15.4, -8.4, 0.7, 0.7), F('bookshelf', 9.8, -13.6, 2.4, 0.5), F('sofa', 15.25, -11.0, 2.0, 0.8, 3),
  // The courtyard: the lemon tree, pots, a table with two chairs, a bench, a bicycle and the string lights.
  F('patiotable', 0, -19, 1.0, 1.0), F('chair', 0, -20.0, 0.5, 0.5, 0), F('chair', 0, -18.0, 0.5, 0.5, 2),
  F('lemontree', -12, -21.5, 1.0, 1.0), F('pot', 12.6, -22.6, 0.7, 0.7), F('pot', -14.6, -15.2, 0.7, 0.7), F('bench', 8, -23.4, 1.8, 0.5, 0),
  F('bike', 14.6, -18, 0.5, 1.6), F('bin', -15.2, -23.2, 0.6, 0.6), F('lights', 0, -19, 30, 9, 0, { solid: false }),
];

// ------------------------------------------------------------------ scenes
const L = (skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras = [], extra = {}) =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras, ...extra });
export const LOOKS = {
  monica: L('#e2b896', 'old', 'f', 'bob', '#c8c8cc', 'jacket', '#1a1a1a', 'jeans', '#24242a', ['earrings', 'glasses'], { seed: 11 }),
  yoli: L('#b9825c', 'adult', 'f', 'ponytail', '#120d0b', 'tshirt', '#1a1a1a', 'jeans', '#2a2a30', ['earrings'], { seed: 12 }),
  dante: L('#c48f69', 'adult', 'm', 'short', '#120d0b', 'tshirt', '#2a2a2a', 'pants', '#1a1a1a', ['beard'], { seed: 13 }),
  bruno: L('#e8c0a0', 'young', 'm', 'curly', '#3a2416', 'hoodie', '#3a3a42', 'jeans', '#24304a', [], { seed: 14 }),
};
const face = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
// Sofas are 0.9 m deep: whoever sits on one goes to its front edge.
const sitIn = (c, dx = 0) => ({ ...seatOn(c.x, c.z, c.rot, dx, c.w ? 0.46 : SEAT), seat: true });

const PLACES = {
  abuela: { spot: { x: 3.0, z: 6.4 }, npc: { x: 3.0, z: 9.7 }, pose: 'stand', mood: 'smile', look: L('#f0d6c0', 'elderly', 'f', 'bun', '#f0f0f0', 'coat', '#7a3a5a', 'pants', '#2a2a30', ['glasses', 'earrings'], { seed: 21 }),
    extras: [{ x: 5.4, z: 6.2, heading: 0.4, pose: 'arms', mood: 'smile', look: LOOKS.monica }] },
  huella: { spot: { x: -5.6, z: 16.4 }, npc: { x: -3.4, z: 16.2 }, pose: 'stand', mood: 'sad', look: L('#e8c0a0', 'old', 'm', 'short', '#d8d8d8', 'shirt', '#f4f2ec', 'pants', '#3a3028', ['glasses'], { seed: 31 }) },
  pareja: { spot: { x: -12, z: 8.6 }, npc: sitIn(SOFAS.front, 0.7), pose: 'sit', mood: 'smitten', look: L('#a8724e', 'young', 'm', 'short', '#120d0b', 'tshirt', '#e83a3a', 'jeans', '#24304a', [], { seed: 41 }),
    extras: [{ ...sitIn(SOFAS.front, -0.7), pose: 'sit', mood: 'love', look: L('#c48f69', 'young', 'f', 'long', '#2a1a12', 'shirt', '#f0a020', 'jeans', '#2a2a30', ['earrings'], { seed: 42 }) }] },
  menor: { spot: { x: -0.4, z: 10.0 }, npc: { x: -0.4, z: 7.4 }, pose: 'arms', mood: 'worried', look: L('#c99468', 'teen', 'm', 'cap', '#120d0b', 'hoodie', '#2a6a8a', 'jeans', '#24304a', [], { seed: 51 }),
    extras: [{ ...sitIn({ x: -9, z: 25.4, rot: 0 }), pose: 'sit', mood: 'smile', look: L('#c99468', 'adult', 'f', 'bob', '#2a1a12', 'coat', '#3a6a3a', 'pants', '#2a2a30', ['earrings'], { seed: 52 }) }] },
  vecina: { spot: { x: 11.0, z: 16.6 }, npc: { x: 13.0, z: 15.0 }, pose: 'arms', mood: 'angry', look: L('#f0d6c0', 'elderly', 'f', 'curly', '#e8e0d8', 'sweater', '#c8a040', 'pants', '#3a3028', ['glasses'], { seed: 61 }) },
  marinero: { spot: { x: -2.4, z: -11.4 }, npc: { x: -4.6, z: -12.6 }, pose: 'arms', mood: 'smile', look: L('#c99468', 'elderly', 'm', 'bald', '#e8e8e8', 'tshirt', '#f4f4f0', 'pants', '#1a2440', ['beard', 'hat'], { seed: 71 }),
    extras: [{ x: -3.0, z: -13.0, heading: -0.6, pose: 'stand', mood: 'laugh', look: LOOKS.yoli }] },
  kanji: { spot: { x: 2.0, z: -0.4 }, npc: sitIn(CHAIRS.bruno), pose: 'sit', mood: 'neutral', look: L('#a8724e', 'young', 'm', 'buzz', '#120d0b', 'tshirt', '#3a8a5a', 'shorts', '#2a2a30', [], { seed: 81 }),
    extras: [{ x: 4.4, z: 1.5, heading: Math.PI + 0.4, pose: 'arms', mood: 'surprised', look: LOOKS.bruno }] },
  tapar: { spot: { x: -2.6, z: -0.4 }, npc: sitIn(CHAIRS.yoli), pose: 'sit', mood: 'worried', look: L('#c48f69', 'adult', 'm', 'short', '#2a1a12', 'tshirt', '#2a3a6a', 'jeans', '#24304a', ['beard'], { seed: 91 }),
    extras: [{ x: -4.6, z: 1.5, heading: Math.PI - 0.4, pose: 'arms', mood: 'laugh', look: LOOKS.yoli }] },
  cirujana: { spot: { x: 11.6, z: -1.6 }, npc: { ...seatOn(14.6, -1.6, 3), seat: true }, pose: 'sit', mood: 'scared', look: L('#dcae88', 'adult', 'f', 'bun', '#3a2416', 'scrubs', '#4a8aa0', 'pants', '#4a8aa0', [], { seed: 101 }) },
  retrato: { spot: { x: -2.2, z: -9.0 }, npc: sitIn(CHAIRS.dante), pose: 'sit', mood: 'worried', look: L('#b9825c', 'adult', 'f', 'long', '#120d0b', 'sweater', '#8a3a3a', 'jeans', '#24304a', ['earrings'], { seed: 111 }),
    extras: [
      { x: -3.8, z: -7.4, heading: 2.4, pose: 'arms', mood: 'angry', look: L('#b9825c', 'elderly', 'f', 'curly', '#d8d8d8', 'coat', '#6a2a6a', 'pants', '#2a2a30', ['glasses', 'earrings'], { seed: 112 }) },
      { x: -4.4, z: -10.6, heading: -0.9, pose: 'stand', mood: 'neutral', look: LOOKS.dante },
    ] },
  jefa: { spot: { x: 0.8, z: -9.4 }, npc: { x: 2.6, z: -7.6 }, pose: 'arms', mood: 'scared', look: L('#e2b896', 'adult', 'm', 'short', '#3a2416', 'shirt', '#e8eef4', 'pants', '#2a2a30', ['glasses'], { seed: 121 }),
    extras: [
      { ...sitIn(CHAIRS.monica), pose: 'sit', mood: 'smile', look: L('#c99468', 'old', 'f', 'bob', '#2a1a12', 'suit', '#2a2a40', 'pants', '#2a2a40', ['earrings'], { seed: 122 }) },
      { x: 5.2, z: -10.8, heading: -0.8, pose: 'stand', mood: 'neutral', look: LOOKS.monica },
    ] },
  laser: { spot: { x: 10.2, z: 9.0 }, npc: { x: 13.6, z: 9.4 }, pose: 'arms', mood: 'worried', look: L('#c48f69', 'adult', 'f', 'ponytail', '#6a2a18', 'tshirt', '#d04a8a', 'jeans', '#24304a', ['earrings'], { seed: 131 }) },
  cicatriz: { spot: { x: -11.6, z: -2.6 }, npc: { x: -12.8, z: -0.4 }, pose: 'stand', mood: 'love', look: L('#e8c0a0', 'adult', 'f', 'buzz', '#6a4a2a', 'sweater', '#3a7a8a', 'pants', '#2a2a30', ['earrings', 'scarf'], { seed: 141 }),
    extras: [{ x: -10.4, z: -0.6, heading: -2.6, pose: 'stand', mood: 'smile', look: LOOKS.monica }] },
  seguidores: { spot: { x: -6.4, z: 8.6 }, npc: { x: -6.0, z: 6.0 }, pose: 'phone', mood: 'smile', look: L('#e2b896', 'young', 'f', 'long', '#e0c070', 'jacket', '#e8a0c0', 'jeans', '#24304a', ['earrings'], { seed: 151 }) },
  apuesta: { spot: { x: -3.4, z: -16.6 }, npc: { x: -2.6, z: -19.6 }, pose: 'arms', mood: 'pain', look: L('#e2b896', 'adult', 'm', 'short', '#6a3a1a', 'tshirt', '#2a6ac8', 'jeans', '#24304a', [], { seed: 161 }),
    extras: [{ x: -4.0, z: -18.4, heading: 2.0, pose: 'arms', mood: 'laugh', look: L('#8d5a3c', 'adult', 'm', 'buzz', '#120d0b', 'tshirt', '#c82a2a', 'jeans', '#24304a', [], { seed: 162 }) }] },
  inspector: { spot: { x: -11.0, z: -8.6 }, npc: { x: -13.6, z: -7.0 }, pose: 'arms', mood: 'neutral', look: L('#8d5a3c', 'adult', 'm', 'short', '#120d0b', 'suit', '#5a5a62', 'pants', '#2a2a30', ['glasses'], { seed: 171 }),
    extras: [{ x: -13.8, z: -9.4, heading: 0.9, pose: 'arms', mood: 'terror', look: LOOKS.bruno }] },
  despedida: { spot: { x: 5.4, z: 18.6 }, npc: { x: 5.2, z: 16.0 }, pose: 'dance', mood: 'tipsy', look: L('#a8724e', 'young', 'f', 'curly', '#120d0b', 'dress', '#f4f4f0', null, null, ['earrings'], { seed: 181 }),
    extras: [
      { x: 6.3, z: 15.7, heading: -1.2, pose: 'dance', mood: 'laugh', look: L('#e8c0a0', 'young', 'f', 'long', '#3a2416', 'dress', '#d43a6a', null, null, ['earrings'], { seed: 182 }) },
      { x: 7.5, z: 15.5, heading: -1.4, pose: 'phone', mood: 'tipsy', look: L('#c48f69', 'young', 'f', 'bob', '#120d0b', 'jacket', '#1a1a1a', 'jeans', '#24304a', [], { seed: 183 }) },
      { x: 3.9, z: 16.2, heading: 1.2, pose: 'arms', mood: 'laugh', look: L('#8d5a3c', 'young', 'f', 'braids', '#120d0b', 'dress', '#30a0a0', null, null, ['earrings'], { seed: 184 }) },
      { x: 4.6, z: 15.0, heading: 0.6, pose: 'dance', mood: 'smile', look: L('#dcae88', 'young', 'f', 'ponytail', '#c8a050', 'tshirt', '#f0c020', 'jeans', '#24304a', [], { seed: 185 }) },
    ] },
  cierre: { spot: { x: 10.2, z: -10.6 }, npc: { x: 12.0, z: -9.0 }, pose: 'arms', mood: 'smile', look: LOOKS.monica,
    extras: [{ x: 14.0, z: -9.4, heading: -1.8, pose: 'arms', mood: 'laugh', look: LOOKS.yoli }] },
};
for (const p of Object.values(PLACES)) if (p.npc.heading == null) p.npc.heading = face(p.npc, p.spot);

export const SCENES = STORY.map((story) => ({ ...story, ...PLACES[story.id] }));
export const SCENE_IDS = SCENES.map((s) => s.id);
export const sceneById = (id) => SCENES.find((s) => s.id === id);
export const SPOT_RADIUS = 1.1;

// ------------------------------------------------------------------ the crowd
// Seventeen people who stay put and talk to you (E): see invitados.mjs.
export const CROWD = [
  { ...sitIn(SOFAS.west, 0.6), pose: 'sit', mood: 'sleepy' }, // Don Isidro, acompañante profesional
  { ...sitIn(SOFAS.west, -0.7), pose: 'sit', mood: 'worried' }, // Abril, primera cita para un piercing
  { x: -10.0, z: 5.2, heading: Math.PI, pose: 'arms', mood: 'neutral' }, // Ramón, que mira el flash
  { x: -8.0, z: 16.0, heading: 0.6, pose: 'phone', mood: 'worried' }, // Lorena, que llega tarde a su cita
  { ...sitIn({ x: -4, z: 25.4, rot: 0 }), pose: 'sit', mood: 'smile' }, // Don Teodoro, el del café
  { x: 12.0, z: 25.6, heading: -2.6, pose: 'arms', mood: 'neutral' }, // Wendy, repartidora
  { x: 6.4, z: 10.6, heading: -2.2, pose: 'phone', mood: 'neutral' }, // Óscar, que viene a recoger un presupuesto
  { x: 14.8, z: 10.6, heading: -1.8, pose: 'arms', mood: 'smile' }, // Celia, técnica del láser
  { x: 0.0, z: -4.6, heading: 0.4, pose: 'carry', mood: 'neutral' }, // Iván, el hermano de Thiago
  { x: -9.6, z: -11.6, heading: 0.8, pose: 'arms', mood: 'sleepy' }, // Pepa, la de la limpieza
  { x: 10.2, z: 2.8, heading: 2.0, pose: 'phone', mood: 'worried' }, // Héctor, que espera la cabina
  { x: 9.6, z: -7.2, heading: 2.6, pose: 'arms', mood: 'neutral' }, // Sergio, el contable de Mónica
  { ...sitIn({ x: 0, z: -18.0, rot: 2 }), pose: 'sit', mood: 'smile' }, // Nerea, tatuadora invitada
  { x: 10.0, z: -17.0, heading: -2.4, pose: 'phone', mood: 'laugh' }, // Rafa, el piercer
  { ...sitIn({ x: 8, z: -23.4, rot: 0 }), pose: 'sit', mood: 'sleepy' }, // Doña Felisa, la del tercero
  { x: -13.0, z: 25.8, heading: 2.4, pose: 'arms', mood: 'neutral' }, // Gaby, la camarera
  { x: -1.6, z: 2.6, heading: 2.8, pose: 'arms', mood: 'surprised' }, // Mauro, que se desmayó en 2019
];

// More people in the studio and the street: they don't stop to talk (their circles are charlas).
export const FILLERS = [
  { x: -1.2, z: 26.0, heading: 0.4, pose: 'phone', mood: 'neutral' }, { x: 14.0, z: 21.6, heading: -2.0, pose: 'arms', mood: 'laugh' },
  { x: -9.0, z: -20.0, heading: 1.0, pose: 'arms', mood: 'smile' }, { x: 1.0, z: 12.6, heading: 2.6, pose: 'phone', mood: 'sleepy' },
  { x: 1.2, z: -12.6, heading: -0.6, pose: 'arms', mood: 'neutral' },
];

// Three people who walk: someone on the pavement, a client on the floor, someone in the courtyard.
const P = (skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras = [], seed = 0) => L(skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras, { seed });
export const WALKERS = [
  { look: P('#c48f69', 'young', 'm', 'curly', '#2a1a12', 'jacket', '#8a6a3a', 'jeans', '#24304a', [], 901), path: [[-14, 16.9], [14, 16.9]], speed: 1.1, pause: 2 },
  { look: P('#a8724e', 'adult', 'f', 'ponytail', '#120d0b', 'tshirt', '#1a1a1a', 'jeans', '#2a2a30', [], 902), path: [[-1.0, 2.0], [-1.0, -12.6]], speed: 0.8, pause: 3 },
  { look: P('#e2b896', 'adult', 'm', 'short', '#3a2416', 'tshirt', '#5a8a3a', 'pants', '#2a2a2a', [], 903), path: [[-12, -16.0], [12, -16.0]], speed: 0.9, pause: 3 },
];

// Short lines people say as you walk past (shown as bubbles near them).
export const CHATTER = [
  '¿Duele mucho en el tobillo?', 'Yo solo vengo a mirar.', 'Mi madre no puede enterarse.', '¿Cuánto cuesta uno pequeño?', 'Ese dragón es precioso.',
  'Me tiembla la pierna.', 'El segundo duele menos, dicen.', '¿Tienen cita para hoy?', 'Qué bien huele a café.', 'Este es el quinto, el último.',
  'Mañana lo pienso mejor.', '¿Puedo ver el diseño otra vez?', 'Yoli no perdona una.', 'Esa música ayuda.', '¿Alguien tiene una tirita?',
];

// What Mónica calls out from the back of the studio, every minute or so.
export const ANNOUNCEMENTS = [
  'Mónica, desde el fondo: recuerden que el film se quita a las tres horas, no a los tres días.',
  'Mónica, desde el fondo: quien tenga cita a las cinco, que coma algo antes. Aquí no se desmaya nadie.',
  'Mónica, desde el fondo: Bruno, la máquina no se deja encendida mientras hablas.',
  'Mónica, desde el fondo: si el diseño lo sacaron de internet, avisen antes de sentarse.',
  'Mónica, desde el fondo: se ruega no traducir frases al latín con el teléfono.',
  'Mónica, desde el fondo: Yoli, ¿cuántas van ya? ¿Pago yo la cena o tú?',
  'Mónica, desde el fondo: crema dos veces al día y nada de piscina en dos semanas.',
  'Mónica, desde el fondo: hoy La Vieja cumple treinta y cinco años en la vitrina. Un aplauso.',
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

const NOT_SOLID = new Set(['portal', 'cafe', 'awning', 'flashwall', 'mirror', 'lights']);
const TALL = new Set(['shelf', 'cabinet', 'inkshelf', 'bookshelf', 'fridge', 'partition', 'glasscase']);
// How high you stand after jumping onto something (Space).
const TOPS = {
  bench: 0.45, chair: 0.45, sofa: 0.45, inkchair: 0.48, coffeetable: 0.45, table: 0.75, patiotable: 0.75, desk: 0.76, counter: 1.05, vitrina: 1.0,
  bed: 0.75, trolley: 0.9, aframe: 1.0, planter: 0.5, car: 1.5, bikerack: 0.8, bin: 0.9, dog: 0.5, drafttable: 0.92, worktop: 0.95, sink: 0.9,
  pot: 0.6, lasercart: 1.1, watercooler: 1.2, plant: 0.8, bookrack: 1.1, bike: 0.9,
};
export function topOf(item) { return TOPS[item.type] ?? null; }

export function cameraBlockers() {
  return [...WALLS.filter((w) => w[4] !== 'facade').map(wallBox), ...FURNITURE.filter((f) => TALL.has(f.type)).map(footprint)];
}

function scenePeople() {
  return SCENES.flatMap((s) => [s.npc, ...(s.extras ?? [])]);
}
// Nothing in this world floats: no void to fall into.
export function voidBoxes() { return []; }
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
  { id: 'flash', x: -12.0, z: 6.0, r: 1.0, title: 'La pared del flash', intro: 'Doscientos dibujos listos para tatuar: golondrinas, anclas, rosas, calaveras y un gato con sombrero.', themes: ['arte', 'persona'] },
  { id: 'escaparate', x: -10.4, z: 16.4, r: 1.0, title: 'El escaparate de Tinta Brava', intro: 'Letras doradas en el cristal: «Tinta Brava, desde 1991». Debajo, alguien dibujó un corazón con el dedo.', themes: ['calle', 'historia'] },
  { id: 'brujula', x: -6.5, z: 26.5, r: 1.0, title: 'El Café Brújula', intro: 'El café de enfrente. Aquí espera media ciudad antes de entrar al estudio, y la otra media después.', themes: ['comida', 'calle'] },
  { id: 'joyas', x: -2.0, z: 6.7, r: 0.9, title: 'La vitrina de las joyas', intro: 'Aros, pendientes de titanio y un anillo de plata que nadie se atreve a probar.', themes: ['arte', 'dinero'] },
  { id: 'vieja', x: 14.2, z: -7.2, r: 0.9, title: 'La Vieja, en su vitrina', intro: 'La primera máquina de Mónica, de 1991. Ya no tatúa, pero todavía brilla.', themes: ['historia', 'trabajo'] },
  { id: 'limonero', x: -11.8, z: -19.4, r: 1.1, title: 'El limonero del patio', intro: 'Lo plantó Mónica el día que abrió el estudio. Da limones en invierno y sombra en verano.', themes: ['naturaleza', 'tiempo'] },
];
