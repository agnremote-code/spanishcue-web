// La vendimia · Bodega Tres Lunas as plain data. One valley floor under the
// sierra de Arcón: the road and the gate to the south (+z), the stone patio,
// the winery building (the hall of barrels, the tasting room and the office),
// the press house with old Remedios, the stone stomping tubs, the scale, the
// field kitchen, the long table under the pergola, the tractor shed, the
// pickers' cabins, and to the north (-z) the vine rows in three blocks with
// tracks between them, the old vineyard with the Abuela, the shepherd's hill
// and the fence of Los Almendros. Units are metres: x grows to the east, z
// grows to the south (the gate), y is up; a heading of 0 faces +z. The
// renderer (vendimia3d.ts, World3D.tsx) only draws what is here, so movement,
// the circles and «nobody inside an object» are tested without WebGL. The
// vine rows are flat and walkable between them; the slopes are the hills
// drawn beyond the edge.
import { STORY } from './story.mjs';

export const WALL = 0.3;
export const BOUNDS = { minX: -60, maxX: 58, minZ: -80, maxZ: 60 };

// You walk in through the gate at seven in the morning, facing the winery.
export const SPAWN = { x: 0, z: 54, heading: Math.PI };

// ------------------------------------------------------------------ areas
export const WINERY = { x0: -34, x1: -12, z0: 2, z1: 26 };
export const NAVE = { x0: -24, x1: -12, z0: 2, z1: 26 };
export const CATAS = { x0: -34, x1: -24, z0: 2, z1: 14 };
export const DESPACHO = { x0: -34, x1: -24, z0: 14, z1: 26 };
export const LAGAR = { x0: -7, x1: 10, z0: 0, z1: 14 };
export const KITCHEN = { x0: 24, x1: 34, z0: 26, z1: 36 };
export const PERGOLA = { x0: 23, x1: 49, z0: 3, z1: 13 };
export const SHED = { x0: 34, x1: 48, z0: 40, z1: 52 };
export const PATIO = { x0: -10, x1: 12, z0: 18, z1: 44 };
export const CABINS = { x0: -54, x1: -34, z0: 28, z1: 50 };
export const TRACK = { x0: -50, x1: 50, z0: -14, z1: -10 };
export const OLD_VINES = { x0: -50, x1: -30, z0: -78, z1: -56 };
export const HILL = { x0: 28, x1: 58, z0: -80, z1: -56 };
export const ALMENDROS = { x0: -60, x1: -50, z0: -60, z1: -12 };

// The vine rows: north–south lines every three metres, in three blocks
// separated by tracks four metres wide, so you walk along the lanes between
// the rows and cross at the tracks.
export const ROW_STEP = 3;
export const VINE_BLOCKS = [
  { z0: -30, z1: -14, x0: -42, x1: 42 },
  { z0: -50, z1: -34, x0: -42, x1: 42 },
  { z0: -72, z1: -54, x0: -27, x1: 24 },
];
export const VINE_ROWS = VINE_BLOCKS.flatMap((b) => {
  const out = [];
  for (let x = b.x0; x <= b.x1 + 1e-6; x += ROW_STEP) out.push({ x, z0: b.z0, z1: b.z1 });
  return out;
});
// Los Almendros, the neighbour's vineyard sold to Grupo Norvid: straight rows
// with drip lines beyond the fence (out of reach, but solid all the same).
export const ALMENDROS_ROWS = [-58, -55.5, -53].map((x) => ({ x, z0: -58, z1: -14 }));

const inside = (r, x, z) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1;
// How high the camera may rise: under the roofs it stays below the beams;
// under the open sky it can climb.
export function ceilingAt(x, z) {
  if (inside(CATAS, x, z) || inside(DESPACHO, x, z)) return 3.1;
  if (inside(NAVE, x, z)) return 4.6;
  if (inside(KITCHEN, x, z)) return 3.2;
  if (inside(LAGAR, x, z)) return 4.4;
  if (inside(SHED, x, z)) return 3.8;
  if (inside(PERGOLA, x, z)) return 2.8;
  return 14;
}
export const roofed = (x, z) => ceilingAt(x, z) < 8;
// Under a low roof the jump is short (no head through the beams).
export const jumpSpeedFor = (x, z) => (ceilingAt(x, z) < 4 ? 5.4 : 7.6);

// ------------------------------------------------------------------ sectors
const S = (id, name, x0, z0, x1, z1, sound) => ({ id, name, x0, z0, x1, z1, sound });
export const SECTORS = [
  S('catas', 'La sala de catas', CATAS.x0, CATAS.z0, CATAS.x1, CATAS.z1, 'room'),
  S('despacho', 'El despacho', DESPACHO.x0, DESPACHO.z0, DESPACHO.x1, DESPACHO.z1, 'room'),
  S('nave', 'La nave de las barricas', NAVE.x0, NAVE.z0, NAVE.x1, NAVE.z1, 'cellar'),
  S('lagar', 'El lagar', LAGAR.x0, LAGAR.z0, LAGAR.x1, LAGAR.z1, 'press'),
  S('tinas', 'Las tinas de pisar', 11, 2, 21, 14, 'press'),
  S('bascula', 'La báscula', 13, 16, 22, 26, 'yard'),
  S('cocina', 'La cocina de campo', KITCHEN.x0, KITCHEN.z0, KITCHEN.x1, KITCHEN.z1, 'kitchen'),
  S('mesa', 'La mesa larga', PERGOLA.x0, PERGOLA.z0, PERGOLA.x1, PERGOLA.z1, 'table'),
  S('cobertizo', 'El cobertizo de los tractores', SHED.x0, SHED.z0, SHED.x1, SHED.z1, 'engine'),
  S('casetas', 'Las casetas de los temporeros', CABINS.x0, CABINS.z0, CABINS.x1, CABINS.z1, 'yard'),
  S('entrada', 'La entrada de la bodega', -14, 46, 14, 60, 'wind'),
  S('patio', 'El patio de la bodega', PATIO.x0, PATIO.z0, PATIO.x1, PATIO.z1, 'yard'),
  S('camino', 'El camino de las viñas', TRACK.x0, TRACK.z0, TRACK.x1, TRACK.z1, 'vines'),
  S('vieja', 'La viña vieja', OLD_VINES.x0, OLD_VINES.z0, OLD_VINES.x1, OLD_VINES.z1, 'vines'),
  S('loma', 'La loma del pastor', HILL.x0, HILL.z0, HILL.x1, HILL.z1, 'hill'),
  S('cerca', 'La cerca de Los Almendros', -50, -60, -43, -12, 'wind'),
  S('abajo', 'Las hileras de abajo', -44, -32, 26, -14, 'vines'),
  S('ladera', 'La ladera', 26, -52, 50, -14, 'vines'),
  S('arriba', 'Las hileras de arriba', -30, -80, 28, -52, 'vines'),
  S('medio', 'Las hileras del medio', -44, -52, 26, -32, 'vines'),
  S('bodega', 'Bodega Tres Lunas', -60, -80, 58, 60, 'yard'),
];
export const sectorAt = (x, z) => SECTORS.find((s) => x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1) ?? null;

// ------------------------------------------------------------------ walls
// Segments [x0, z0, x1, z1, kind]: 'wall' the stone walls of the winery and
// the shed, 'rail' the wire fence of Los Almendros. Gaps are doors.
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
  // The winery: one stone building, its big door to the east (to the patio);
  // inside, the tasting room (north) and the office (south) open onto the hall.
  ...alongX(WINERY.z0, WINERY.x0, WINERY.x1, 'wall'), ...alongX(WINERY.z1, WINERY.x0, WINERY.x1, 'wall'),
  ...alongZ(WINERY.x0, WINERY.z0, WINERY.z1, 'wall'), ...alongZ(WINERY.x1, WINERY.z0, WINERY.z1, 'wall', [[15, 3.2]]),
  ...alongZ(NAVE.x0, WINERY.z0, WINERY.z1, 'inner', [[8, 1.6], [20, 1.6]]), ...alongX(14, CATAS.x0, CATAS.x1, 'inner'),
  // The tractor shed: three walls, open to the west.
  ...alongX(SHED.z0, SHED.x0, SHED.x1, 'wall'), ...alongX(SHED.z1, SHED.x0, SHED.x1, 'wall'), ...alongZ(SHED.x1, SHED.z0, SHED.z1, 'wall'),
  // The fence between Tres Lunas and Los Almendros.
  ...alongZ(-50, -60, -10, 'rail'),
];
export const DOORS = [
  { x: WINERY.x1, z: 15, w: 3.2, label: 'NAVE DE BARRICAS', face: 'east' },
  { x: NAVE.x0, z: 8, w: 1.6, label: 'SALA DE CATAS', face: 'east' },
  { x: NAVE.x0, z: 20, w: 1.6, label: 'DESPACHO', face: 'east' },
];

// ------------------------------------------------------------------ furniture
// { type, x, z, w, d, rot } — w along x, d along z before `rot` quarter turns
// (rot 0: the front of a chair or a bench faces +z).
const F = (type, x, z, w, d, rot = 0, extra = {}) => ({ type, x, z, w, d, rot, ...extra });
const BOXES_AT = [[-3.4, 23.4], [-2.6, 23.4], [-3.0, 24.2]];
export const FURNITURE = [
  // The gate: two stone pillars, the sign of the winery and the olive tree of the patio.
  F('pillar', -4.2, 48, 0.8, 0.8), F('pillar', 4.2, 48, 0.8, 0.8), F('sign', 7.6, 49.6, 3.2, 0.3),
  F('olive', 7.8, 30.2, 1.0, 1.0), F('well', -6.6, 38.8, 1.6, 1.6),
  // Empty boxes stacked in the patio, and a cart with full ones.
  ...BOXES_AT.map(([x, z]) => F('boxes', x, z, 0.7, 0.6)), F('cart', 3.8, 22.2, 1.4, 2.4),
  // The winery: racks of barrels along the walls of the hall, a barrel by the
  // door, the tasting table and the office desk with its chair and the archive.
  F('barrels', -18, 3.2, 10, 1.6), F('barrels', -18, 24.8, 10, 1.6), F('barrels', -13.2, 8, 1.6, 6),
  F('barrel', -15.4, 12.6, 0.9, 0.9),
  F('tasting', -29, 5.4, 3.2, 1.2), F('shelf', -33.4, 9, 0.6, 3.4), F('spittoon', -26.2, 4.0, 0.5, 0.5),
  F('desk', -31, 22.4, 1.8, 0.9), F('chair', -31, 23.5, 0.55, 0.55, 2), F('archive', -33.4, 18.4, 0.6, 3.2),
  // The press house: old Remedios, two fermenting vats, the barrel with the book.
  F('press', 5, 5, 2.4, 2.4), F('vat', -4.6, 2.4, 2.0, 2.0), F('vat', -1.6, 2.4, 2.0, 2.0), F('tonel', -3, 6.2, 0.9, 0.9),
  F('roofpost', LAGAR.x0 + 0.2, LAGAR.z0 + 0.2, 0.3, 0.3), F('roofpost', LAGAR.x1 - 0.2, LAGAR.z0 + 0.2, 0.3, 0.3), F('roofpost', LAGAR.x0 + 0.2, LAGAR.z1 - 0.2, 0.3, 0.3), F('roofpost', LAGAR.x1 - 0.2, LAGAR.z1 - 0.2, 0.3, 0.3),
  // The stone stomping tubs (empty since 2019) and the little one.
  F('stonetub', 13.8, 6.4, 2.4, 2.4), F('stonetub', 17.8, 6.4, 2.4, 2.4), F('smalltub', 19.8, 10.6, 0.9, 0.9),
  // The scale: a low platform you can stand on, Rosaura's desk and the ledger.
  F('scale', 16.4, 20.6, 3.0, 2.4), F('scaledesk', 20.6, 20.6, 0.8, 1.6),
  // The field kitchen: the marble table, the wood stoves, the pots.
  F('marble', 29, 29.6, 3.2, 1.1), F('stoves', 29, 34.8, 4.2, 1.0), F('kpost', KITCHEN.x0 + 0.2, KITCHEN.z0 + 0.2, 0.25, 0.25), F('kpost', KITCHEN.x1 - 0.2, KITCHEN.z0 + 0.2, 0.25, 0.25), F('kpost', KITCHEN.x0 + 0.2, KITCHEN.z1 - 0.2, 0.25, 0.25), F('kpost', KITCHEN.x1 - 0.2, KITCHEN.z1 - 0.2, 0.25, 0.25),
  F('woodpile', 33, 31, 0.9, 2.0),
  // The long table under the vine pergola, its benches and the chair at the head.
  F('longtable', 36, 8, 20, 1.2), F('bench', 36, 6.7, 20, 0.4), F('bench', 36, 9.4, 20, 0.4, 2), F('chair', 25.15, 8, 0.55, 0.55, 1),
  ...[24, 30, 36, 42, 48].flatMap((x) => [F('ppost', x, PERGOLA.z0 + 0.3, 0.2, 0.2), F('ppost', x, PERGOLA.z1 - 0.3, 0.2, 0.2)]),
  // The shed: La Pepa (red, 1974), the green tractor and two trailers.
  F('tractor', 40.4, 46.4, 2.0, 3.4, 0, { color: '#b8261e', old: true }), F('tractor', 45, 44.6, 2.0, 3.4, 0, { color: '#2e6a32' }),
  F('trailer', 44.6, 49.6, 2.0, 2.6), F('trailer', 52, 38, 2.0, 3.0),
  // The pickers' cabins and the flat stone where the phone has signal.
  F('cabin', -49, 45, 4.4, 3.2), F('cabin', -42.4, 45, 4.4, 3.2), F('cabin', -49, 33, 4.4, 3.2), F('stone', -38.8, 36.6, 1.3, 1.0), F('washline', -44, 39, 4.2, 0.1, 0, { solid: false }),
  // Along the track: piles of full boxes waiting for the trailer.
  F('boxes', 14.4, -11.6, 1.4, 0.8), F('boxes', -20, -11.2, 1.4, 0.8), F('boxes', 30.4, -11.2, 1.4, 0.8),
  // The old vineyard: the Abuela (planted in 1898) and her old neighbours, free-standing goblet vines.
  F('abuela', -40, -67.2, 1.6, 1.6),
  ...[[-46, -60], [-43, -60], [-37, -60], [-34, -60], [-46, -64], [-34, -64], [-46, -70], [-43, -72], [-37, -72], [-34, -70], [-46, -75], [-40, -75.6], [-34, -75]].map(([x, z]) => F('goblet', x, z, 0.8, 0.8)),
  // The shepherd's hill: Amadeo's stone, his sheep and an old oak.
  F('crate', -10.5, -53.4, 0.56, 0.4), F('oak', 50, -72, 1.4, 1.4), F('stone', 43, -71.4, 1.4, 1.0),
  ...[[36, -72], [38.4, -74.4], [34.2, -69.6], [46.4, -66.6], [48.6, -63], [33, -75.4]].map(([x, z], i) => F('sheep', x, z, 0.7, 1.2, i % 2)),
  // Los Almendros: a camera on a pole above the drip lines.
  F('camerapole', -55, -36, 0.3, 0.3),
];

// ------------------------------------------------------------------ scenes
const L = (skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras = [], extra = {}) =>
  ({ skin, age, body, hairStyle, hairColor, top, topColor, bottom, bottomColor, extras, ...extra });
export const LOOKS = {
  ines: L('#e2b896', 'adult', 'f', 'bob', '#3a2416', 'jacket', '#2a3a4a', 'jeans', '#24304a', ['earrings'], { seed: 11 }),
  fermin: L('#d8a882', 'elderly', 'm', 'cap', '#e8e8e8', 'sweater', '#6a4a2a', 'pants', '#3a3028', ['mustache'], { seed: 12 }),
  marisol: L('#a8724e', 'adult', 'f', 'braids', '#120d0b', 'shirt', '#c84a2a', 'pants', '#3a3028', ['hat'], { seed: 13 }),
  teodoro: L('#5a3a28', 'young', 'm', 'buzz', '#120d0b', 'shirt', '#e8d040', 'pants', '#2a2a30', [], { seed: 14 }),
  baltasar: L('#c48f69', 'elderly', 'm', 'bald', '#a8a8a8', 'apron', '#4a3a2a', 'pants', '#2a2a2a', ['mustache'], { seed: 15 }),
  pilar: L('#a8724e', 'old', 'f', 'bun', '#3a3030', 'apron', '#f4f0ea', 'skirt', '#5a2a3a', [], { seed: 16 }),
};
const face = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);

const PLACES = {
  amanecer: { spot: { x: 0, z: 32.2 }, npc: { x: 0.9, z: 29.4 }, pose: 'arms', mood: 'worried', look: LOOKS.ines,
    extras: [{ x: -1.6, z: 29.2, pose: 'stand', mood: 'sad', look: LOOKS.fermin }] },
  tijeras: { spot: { x: 6, z: -10.4 }, npc: { x: 6, z: -12.9 }, pose: 'point', mood: 'angry', look: LOOKS.marisol,
    extras: [{ x: 7.5, z: -15.4, heading: Math.PI * 0.8, pose: 'crouch', mood: 'smile', look: LOOKS.teodoro }] },
  videollamada: { spot: { x: -37.4, z: 39.8 }, npc: { x: -39.6, z: 38.4 }, pose: 'phone', mood: 'sad', look: L('#b9825c', 'adult', 'f', 'ponytail', '#120d0b', 'shirt', '#3a7a6a', 'jeans', '#24304a', ['hat'], { seed: 31 }) },
  nariz: { spot: { x: -27.4, z: 10.6 }, npc: { x: -29, z: 7.8 }, pose: 'arms', mood: 'worried', look: L('#e8c0a0', 'adult', 'm', 'short', '#3a2a1a', 'shirt', '#f4f0ea', 'pants', '#2a2a30', ['glasses'], { seed: 41 }) },
  prensa: { spot: { x: 5, z: 10.4 }, npc: { x: 5, z: 7.7 }, pose: 'arms', mood: 'worried', look: LOOKS.baltasar },
  pisar: { spot: { x: 15.6, z: 12.6 }, npc: { x: 14.6, z: 9.9 }, pose: 'wave', mood: 'angry', look: L('#a8724e', 'child', 'm', 'short', '#120d0b', 'shirt', '#3a6ab8', 'shorts', '#2a2a30', [], { seed: 61 }),
    extras: [{ x: 17.4, z: 10.0, pose: 'arms', mood: 'worried', look: LOOKS.pilar }] },
  tractor: { spot: { x: 36.2, z: 43.4 }, npc: { x: 38.2, z: 45.6 }, pose: 'arms', mood: 'sad', look: L('#c48f69', 'old', 'm', 'cap', '#5a5a5a', 'jacket', '#3a4a2a', 'pants', '#3a3028', ['mustache'], { seed: 71 }) },
  anillo: { spot: { x: 34.5, z: -30.9 }, npc: { x: 34.5, z: -33.3 }, pose: 'phone', mood: 'scared', look: L('#c99468', 'young', 'm', 'curly', '#2a1a12', 'shirt', '#5a7a9a', 'jeans', '#24304a', [], { seed: 81 }),
    extras: [{ x: 31.9, z: -32.4, pose: 'arms', mood: 'laugh', look: L('#f0d6c0', 'young', 'f', 'long', '#6a3a1a', 'shirt', '#e8a0a0', 'jeans', '#24304a', ['hat'], { seed: 82 }) }] },
  cocina: { spot: { x: 26.0, z: 32.4 }, npc: { x: 28.8, z: 32.1 }, pose: 'cook', mood: 'worried', look: LOOKS.pilar },
  comida: { spot: { x: 25.0, z: 11.4 }, npc: { x: 25.45, z: 8, heading: Math.PI / 2, seat: true }, pose: 'sit', mood: 'smile', look: L('#c48f69', 'adult', 'm', 'short', '#2a2a2a', 'shirt', '#f4f4f0', 'pants', '#2a2a30', [], { seed: 101 }),
    extras: [{ x: 27.4, z: 6.9, heading: 0, seat: true, pose: 'sit', mood: 'worried', look: LOOKS.ines }] },
  abuela: { spot: { x: -40, z: -62.6 }, npc: { x: -40, z: -65.4 }, pose: 'stand', mood: 'sad', look: LOOKS.fermin },
  bascula: { spot: { x: 17.6, z: 24.8 }, npc: { x: 20.6, z: 22.6 }, pose: 'read', mood: 'neutral', look: L('#8d5a3c', 'adult', 'f', 'curly', '#2a2a2a', 'shirt', '#c8a040', 'pants', '#2a2a30', ['glasses'], { seed: 121 }),
    extras: [{ x: 15.2, z: 23.2, pose: 'carry', mood: 'sad', look: L('#e8c0a0', 'young', 'm', 'short', '#c89050', 'shirt', '#3a5a8a', 'jeans', '#24304a', ['cap'], { seed: 122 }) }] },
  vecina: { spot: { x: -45.6, z: -40 }, npc: { x: -48.6, z: -40.2 }, pose: 'arms', mood: 'sad', look: L('#e2b896', 'old', 'f', 'bob', '#c8c8c8', 'jacket', '#6a2a3a', 'pants', '#2a2a30', ['earrings'], { seed: 131 }) },
  nubes: { spot: { x: 40, z: -64.2 }, npc: { x: 40.4, z: -67.2 }, pose: 'point', mood: 'worried', look: L('#a8724e', 'elderly', 'm', 'short', '#d8d8d8', 'coat', '#5a4a3a', 'pants', '#2a2a2a', ['hat', 'mustache'], { seed: 141 }) },
  enologa: { spot: { x: -18, z: 12.2 }, npc: { x: -18, z: 9.4 }, pose: 'read', mood: 'worried', look: L('#c99468', 'adult', 'f', 'ponytail', '#2a1a12', 'coat', '#f4f4f0', 'pants', '#2a2a30', ['glasses'], { seed: 151 }) },
  ultimas: { spot: { x: -10.5, z: -50.9 }, npc: { x: -10.5, z: -53.2, heading: 0, seat: true }, pose: 'sit', mood: 'sleepy', look: LOOKS.teodoro,
    extras: [{ x: -8.0, z: -52.6, pose: 'arms', mood: 'worried', look: LOOKS.marisol }] },
  contrato: { spot: { x: -27.6, z: 21.2 }, npc: { x: -30.2, z: 20.4 }, pose: 'arms', mood: 'worried', look: LOOKS.ines },
  tormenta: { spot: { x: -3, z: 10.0 }, npc: { x: -3, z: 7.5 }, pose: 'read', mood: 'love', look: LOOKS.fermin,
    extras: [
      { x: -5.4, z: 8.4, pose: 'arms', mood: 'worried', look: LOOKS.ines },
      { x: -0.6, z: 8.4, pose: 'stand', mood: 'smile', look: LOOKS.baltasar },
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

// ------------------------------------------------------------------ the crowd
// Seventeen people who stay put and talk to you (E): see invitados.mjs.
export const CROWD = [
  { x: -4.6, z: 36.0, heading: 0.6, pose: 'carry', mood: 'smile' }, // Paco, the patio
  { x: 5.4, z: 45.6, heading: Math.PI, pose: 'phone', mood: 'neutral' }, // Celia, at the gate
  { x: -16.4, z: 17.6, heading: -1.6, pose: 'read', mood: 'neutral' }, // Óscar, the hall
  { x: 2.6, z: 1.8, heading: 0.2, pose: 'arms', mood: 'smile' }, // Fabián, the press house
  { x: 21.6, z: 12.4, heading: -2.4, pose: 'stand', mood: 'laugh' }, // Nieves, by the tubs
  { x: 31.6, z: 27.2, heading: -2.6, pose: 'cook', mood: 'smile' }, // Tere, in the kitchen
  { x: 33.2, z: 9.2, heading: Math.PI, pose: 'sit', seat: true, mood: 'tipsy' }, // Don Abel, at the long table
  { x: 37.4, z: 6.9, heading: 0, pose: 'sit', seat: true, mood: 'smile' }, // Martina, at the long table
  { x: 37.0, z: 41.6, heading: 0.6, pose: 'arms', mood: 'worried' }, // Chuy, the shed
  { x: -45.4, z: 40.6, heading: 0.4, pose: 'stand', mood: 'smile' }, // Adama, the cabins
  { x: -22.5, z: -12.2, heading: 0.2, pose: 'carry', mood: 'neutral' }, // Ruth, the track
  { x: -13.5, z: -22.4, heading: 2.8, pose: 'crouch', mood: 'smile' }, // Wilmer, a lane below
  { x: 19.5, z: -42.0, heading: -0.4, pose: 'crouch', mood: 'neutral' }, // Iñaki, a lane in the middle
  { x: -46.4, z: -27.0, heading: 1.4, pose: 'arms', mood: 'angry' }, // Ernesto, by the fence
  { x: 10.5, z: -62.0, heading: 0.4, pose: 'crouch', mood: 'sad' }, // Sole, a lane above
  { x: -36.4, z: -66.6, heading: -1.2, pose: 'point', mood: 'love' }, // Hilda, the old vineyard
  { x: 44.6, z: -60.8, heading: -0.6, pose: 'stand', mood: 'smile' }, // Rufo, the hill
];

// More people at work: they don't stop to talk (their circles are charlas).
export const FILLERS = [
  // Pickers in the lanes.
  { x: -7.5, z: -18.6, heading: 0.3, pose: 'crouch', mood: 'neutral' },
  { x: 13.5, z: -25.4, heading: -0.5, pose: 'crouch', mood: 'smile' },
  { x: 25.5, z: -19.8, heading: 2.6, pose: 'crouch', mood: 'neutral' },
  { x: -28.5, z: -24.4, heading: 0.1, pose: 'crouch', mood: 'sleepy' },
  { x: -1.5, z: -40.2, heading: 2.9, pose: 'crouch', mood: 'neutral' },
  { x: -34.5, z: -45.6, heading: -0.4, pose: 'crouch', mood: 'smile' },
  { x: 28.5, z: -46.0, heading: 0.7, pose: 'carry', mood: 'neutral' },
  { x: -19.5, z: -60.4, heading: 2.2, pose: 'crouch', mood: 'worried' },
  { x: 1.5, z: -66.8, heading: 0.4, pose: 'crouch', mood: 'neutral' },
  // At the long table.
  { x: 29.2, z: 6.9, heading: 0, pose: 'sit', seat: true, mood: 'laugh' },
  { x: 31.0, z: 6.9, heading: 0, pose: 'sit', seat: true, mood: 'smile' },
  { x: 35.0, z: 9.2, heading: Math.PI, pose: 'sit', seat: true, mood: 'smile' },
  { x: 40.6, z: 6.9, heading: 0, pose: 'sit', seat: true, mood: 'tipsy' },
  { x: 42.4, z: 9.2, heading: Math.PI, pose: 'sit', seat: true, mood: 'laugh' },
  { x: 29.8, z: 9.2, heading: Math.PI, pose: 'sit', seat: true, mood: 'neutral' },
  // The patio and the yard.
  { x: 9.4, z: 21.6, heading: -1.8, pose: 'carry', mood: 'neutral' },
  { x: -8.8, z: 27.4, heading: 1.2, pose: 'arms', mood: 'smile' },
  { x: -44.8, z: 36.4, heading: 2.6, pose: 'phone', mood: 'smile' },
];

// Three people who walk: a picker carrying boxes from the track to the scale,
// Marisol's helper along the track, and a waiter between kitchen and table.
const P = (skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras = [], seed = 0) => L(skin, age, body, hair, hairColor, top, topColor, bottom, bottomColor, extras, { seed });
export const WALKERS = [
  { look: P('#8d5a3c', 'young', 'm', 'short', '#120d0b', 'shirt', '#2a6a8a', 'pants', '#2a2a30', ['cap'], 901), path: [[11.6, -11.6], [11.6, 16.0], [11.6, -11.6]], speed: 1.0, pause: 3, carry: true },
  { look: P('#c99468', 'adult', 'f', 'ponytail', '#2a1a12', 'shirt', '#a83a5a', 'jeans', '#24304a', ['hat'], 902), path: [[-36, -10.4], [24, -10.4]], speed: 0.9, pause: 4 },
  { look: P('#e2b896', 'young', 'm', 'curly', '#3a2416', 'apron', '#f4f0ea', 'pants', '#2a2a30', [], 903), path: [[22.6, 25.4], [22.6, 14.2], [22.6, 25.4]], speed: 1.1, pause: 2, carry: true },
];

// Short lines people say as you walk past (shown as bubbles near them).
export const CHATTER = [
  '¡Caja llena!', '¿Quién tiene tijeras de sobra?', 'Qué calor hace ya.', '¡Cuidado con los dedos!', '¿A qué hora se come?',
  'Huele a mosto.', 'Mira las nubes de la sierra.', '¡Esta uva está perfecta!', 'Me duele la espalda.', 'Una hilera más y paro.',
  '¿Dónde está el tractor?', 'Hoy no se va nadie temprano.', '¡Al remolque!', 'Esto pesa como un muerto.', 'Qué olor a guiso.',
];

// The radio of the winery on the patio loudspeaker: the weather and the work.
export const ANNOUNCEMENTS = [
  'Radio Peñaclara: buenos días, valle. Hoy, sol por la mañana y tormenta fuerte a partir de las ocho de la tarde en toda la sierra de Arcón.',
  'Megafonía de la bodega: las cajas llenas, al camino. El remolque pasa cada media hora.',
  'Radio Peñaclara: aviso a los agricultores. Granizo probable esta noche. Recojan lo que puedan antes de que oscurezca.',
  'Megafonía de la bodega: la comida es a la una y media en la mesa larga. Doña Pilar pide que nadie llegue tarde.',
  'Megafonía de la bodega: se busca a quien se ha llevado las tijeras rojas de la báscula. Rosaura no está para bromas.',
  'Radio Peñaclara: el puerto de montaña sigue cortado por un desprendimiento. Paciencia a los camiones.',
  'Megafonía de la bodega: por favor, agua para todos cada hora. El sol de la ladera no perdona.',
  'Radio Peñaclara: el viento sube desde la sierra. La tormenta podría adelantarse.',
];

// ------------------------------------------------------------------ colliders
const box = (x0, z0, x1, z1) => ({ x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1) });
export function footprint(item) {
  const turned = item.rot === 1 || item.rot === 3;
  const w = turned ? item.d : item.w, d = turned ? item.w : item.d;
  return box(item.x - w / 2, item.z - d / 2, item.x + w / 2, item.z + d / 2);
}
export function wallBox([x0, z0, x1, z1, kind]) {
  const h = kind === 'rail' ? 0.12 : kind === 'inner' ? 0.1 : WALL / 2;
  return x0 === x1 ? box(x0 - h, z0, x1 + h, z1) : box(x0, z0 - h, x1, z1 + h);
}
export const rowBox = (r) => box(r.x - 0.25, r.z0, r.x + 0.25, r.z1);

const NOT_SOLID = new Set(['washline']);
const TALL = new Set(['cabin', 'press', 'vat', 'barrels', 'tractor', 'olive', 'oak', 'archive', 'shelf']);
// How high you stand after jumping onto something (Space).
const TOPS = { boxes: 0.6, crate: 0.44, cart: 1.0, barrel: 0.95, tonel: 0.95, tasting: 0.92, spittoon: 0.6, desk: 0.76, chair: 0.46, stonetub: 0.75, smalltub: 0.5, scale: 0.16, scaledesk: 0.8, marble: 0.9, stoves: 0.92, woodpile: 0.8, longtable: 0.82, bench: 0.45, well: 0.85, stone: 0.5, trailer: 1.0, sheep: 0.8, goblet: 1.1 };
export function topOf(item) { return TOPS[item.type] ?? null; }

export function cameraBlockers() {
  return [...WALLS.filter((w) => w[4] !== 'rail').map(wallBox), ...FURNITURE.filter((f) => TALL.has(f.type) && !['olive', 'oak'].includes(f.type)).map(footprint)];
}

function scenePeople() {
  return SCENES.flatMap((s) => [s.npc, ...(s.extras ?? [])]);
}
export function solidsFor() {
  const walls = WALLS.map((w) => ({ ...wallBox(w), prop: w[4] }));
  const things = FURNITURE.filter((f) => f.solid !== false && !NOT_SOLID.has(f.type)).map((f) => ({ ...footprint(f), ...(topOf(f) != null ? { top: topOf(f) } : {}), prop: f.type }));
  const vines = [...VINE_ROWS, ...ALMENDROS_ROWS].map((r) => ({ ...rowBox(r), prop: 'vines' }));
  const people = scenePeople().map((p) => ({ ...box(p.x - 0.3, p.z - 0.3, p.x + 0.3, p.z + 0.3), person: true }));
  return [...walls, ...things, ...vines, ...people];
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
  { id: 'cartel', x: 10.2, z: 47.2, r: 1.2, title: 'El cartel de la bodega', intro: '«Bodega Tres Lunas · valle de Peñaclara · desde 1931».', themes: ['familia', 'trabajo'] },
  { id: 'pozo', x: -6.6, z: 41.6, r: 1.2, title: 'El pozo del patio', intro: 'Una cuerda nueva, un cubo viejo y una moneda en el fondo.', themes: ['historia', 'tiempo'] },
  { id: 'olivo', x: 10.4, z: 32.6, r: 1.2, title: 'El olivo del patio', intro: 'Dicen que lo plantó el fundador el año que abrió la bodega.', themes: ['familia', 'naturaleza'] },
  { id: 'sierra', x: 0, z: -75.6, r: 1.3, title: 'La sierra de Arcón', intro: 'Desde aquí se ve la nube negra que sube por la sierra.', themes: ['naturaleza', 'tiempo'] },
  { id: 'almendros', x: -46.0, z: -18.0, r: 1.2, title: 'Las viñas de Los Almendros', intro: 'Al otro lado de la cerca, hileras perfectas, goteo y una cámara.', themes: ['trabajo', 'dinero'] },
];
