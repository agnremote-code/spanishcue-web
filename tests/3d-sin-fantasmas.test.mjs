// Every 3D class: nobody ends up inside an object (Ale, 2026-10-21). The
// mascot and every person bump into walls, furniture, cars and counters, or
// stand on top of them, but never sit in the middle of them like a ghost.
//
// Each world below lists its solids, the people standing or sitting in it,
// the walkers' routes and the places the mascot is put (spawn, circles,
// arrivals). A new 3D world belongs in WORLDS so it is checked too.
import test from 'node:test';
import assert from 'node:assert/strict';

const { PLAYER_RADIUS, stepPlayer, escapeSolids, colliders, NPCS, SPAWN: NOCHE_SPAWN, WORLD_BOUNDS, ROOMS, roomLayout } = await import('../app/noche-abierta/world3d.mjs');
const city = await import('../app/noche-abierta/city.mjs');
const street = await import('../app/noche-abierta/street.mjs');
const hospital = await import('../app/hospital-san-casi-vivo/layout.mjs');
const casino = await import('../app/marketing-de-casinos/layout.mjs');
const feria = await import('../app/la-feria-de-villaluz/layout.mjs');
const feriaLevels = await import('../app/la-feria-de-villaluz/levels.mjs');
const madrid = await import('../app/madrid-infectada/layout.mjs');
const madridCity = await import('../app/madrid-infectada/city.mjs');
const madridHorde = await import('../app/madrid-infectada/horde.mjs');
const masAlla = await import('../app/mas-alla/layout.mjs');
const vuelo = await import('../app/vuelo-cancelado/layout.mjs');
const consorcio = await import('../app/el-consorcio/layout.mjs');
const boda = await import('../app/la-boda/layout.mjs');
const reality = await import('../app/la-casa-del-reality/layout.mjs');
const tren = await import('../app/el-tren-de-las-2340/layout.mjs');
const papel = await import('../app/el-mundo-en-blanco/layout.mjs');
const hr = await import('../app/hr-crisis/oficina.mjs');
const perdidos = await import('../app/objetos-perdidos/layout.mjs');
const crucero = await import('../app/ultimo-crucero/layout.mjs');
const estrellas = await import('../app/lluvia-de-estrellas/layout.mjs');
const tatuajes = await import('../app/estudio-de-tatuajes/layout.mjs');
const vendimia = await import('../app/la-vendimia/layout.mjs');
const navidad = await import('../app/navidad-calle-de-la-estrella/layout.mjs');
const nochevieja = await import('../app/nochevieja-cuenta-atras-2027/layout.mjs');
const gimnasio = await import('../app/gimnasio-la-estacion/layout.mjs');
const refugio = await import('../app/refugio-de-montana/layout.mjs');
const museos = await import('../app/noche-de-los-museos/layout.mjs');
const mercado = await import('../app/sabado-en-el-mercado/layout.mjs');
const rebajas = await import('../app/primer-dia-de-rebajas/layout.mjs');
const bosque = await import('../app/bosque-de-los-hongos-gigantes/engine.mjs');
const { pushOut } = await import('../app/escucha-3d/bump.mjs');

const BODY = 0.25; // half the width of a person
const SEAT_TOP = 1.3; // someone sitting may sit on (or at) anything this low
const overlaps = (x, z, r, b) => x > b.x0 - r && x < b.x1 + r && z > b.z0 - r && z < b.z1 + r;
const name = (b) => b.prop ?? b.building ?? b.vehicle ?? (b.water ? 'water' : `[${[b.x0, b.x1, b.z0, b.z1].map(v => +v.toFixed(2)).join(', ')}]`);

// People that are meant to be inside a box, and why. Nothing else is.
const ALLOWED = new Set([
  'casino:caja', // the cashier stands inside the cage: a hollow booth behind its counter
  'noche:sur-hamacas', // sitting on a swing, inside the swings' frame
]);

// ------------------------------------------------------------------ worlds
const castSizes = Object.fromEntries(street.ENCOUNTERS.map(item => [item.id, item.cast.length]));
const sample = (points, closed, step = 0.25) => {
  const pts = closed ? [...points, points[0]] : points;
  const out = [];
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1], [bx, bz] = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / step));
    for (let k = 0; k <= n; k++) out.push({ x: ax + (bx - ax) * k / n, z: az + (bz - az) * k / n, dx: (bx - ax), dz: (bz - az) });
  }
  return out;
};
const sideways = (points, offset) => points.map(p => { const l = Math.hypot(p.dx, p.dz) || 1; return { x: p.x - p.dz / l * offset, z: p.z + p.dx / l * offset }; });

function nocheStreet() {
  const solids = colliders(castSizes).filter(b => !b.npc);
  const people = [
    ...NPCS.filter(n => !n.walk).map(n => ({ id: n.id, x: n.x, z: n.z, seated: n.seated })),
    ...city.standingPeople(castSizes).map(p => ({ id: p.id, x: p.x, z: p.z, seated: p.seated })),
    ...city.ANIMALS.filter(a => a.x != null && !(a.y > 0)).map(a => ({ id: a.id, x: a.x, z: a.z })),
  ];
  const walkers = [
    ...NPCS.filter(n => n.walk).map(n => ({ id: n.id, points: sample(n.walk.axis === 'x' ? [[n.walk.from, n.z], [n.walk.to, n.z]] : [[n.x, n.walk.from], [n.x, n.walk.to]], false) })),
    ...city.WALKER_ROUTES.map(r => ({ id: r.id, points: sample(r.points, r.points.length >= 4) })),
    ...city.ANIMALS.filter(a => a.route).map(a => { const r = city.WALKER_ROUTES.find(x => x.id === a.route); return { id: a.id, r: 0.2, points: sideways(sample(r.points, r.points.length >= 4), 0.5) }; }),
  ];
  // People in the street step aside for the mascot, so they don't count as
  // walls for the walkers (their own avoidance handles them).
  return { id: 'noche', solids, people, walkers, staticWalkers: false, bounds: WORLD_BOUNDS, spots: [{ id: 'spawn', ...NOCHE_SPAWN }] };
}

function nocheRooms() {
  return Object.keys(ROOMS).map(stage => {
    const room = roomLayout(stage);
    return { id: `noche:${stage}`, solids: room.solids, people: [], walkers: [], bounds: room.bounds, spots: [{ id: 'spawn', ...room.spawn }, { id: 'exit', ...room.exit }, ...room.hotspots.map(h => ({ id: h.id, x: h.x, z: h.z }))] };
  }).concat(Object.keys(city.STREET_ROOMS).map(stage => {
    const room = city.streetRoomLayout(stage);
    const people = Object.entries(city.PLACEMENTS).filter(([, p]) => p.room === stage).flatMap(([id]) => city.castSpots(id, castSizes[id] ?? 1).map(s => ({ id, x: s.x, z: s.z, seated: s.seated })));
    return { id: `noche:${stage}`, solids: room.solids, people, walkers: [], bounds: room.bounds, spots: [{ id: 'spawn', ...room.spawn }, { id: 'exit', ...room.exit }] };
  }));
}

const floorWorld = (game, layout, floor, opts) => {
  const scenes = layout.SCENES.filter(s => s.floor === floor);
  const scenePeople = scenes.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({
    id: s.id, x: p.x, z: p.z, y: p.y ?? 0,
    seated: Boolean(p.seat || p.lying || /sit|lie|sleep/.test(p.pose ?? (i === 0 ? s.pose : '') ?? '')),
  })));
  const isPersonBox = b => scenes.some(s => [s.npc, ...(s.extras ?? [])].some(p => Math.abs((b.x0 + b.x1) / 2 - p.x) < 1e-6 && Math.abs((b.z0 + b.z1) / 2 - p.z) < 1e-6 && Math.abs(b.x1 - b.x0 - 0.6) < 1e-6));
  const solids = layout.solidsFor(floor).filter(b => !isPersonBox(b));
  const crowd = (layout.CROWD[floor] ?? []).filter(c => !c.walk).map((c, i) => ({ id: `crowd-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: Boolean(c.seat || /sit|lie|sleep|read|cry|fallen/.test(c.pose)), lying: /lie|fallen/.test(c.pose) }));
  const spots = scenes.map(s => ({ id: s.id, ...s.spot }));
  return { id: `${game}:${floor}`, solids, people: [...scenePeople, ...crowd], walkers: opts.walkers(floor), staticWalkers: true, bounds: layout.floorById(floor).bounds, spots: [...spots, ...opts.spots(floor)] };
};

function hospitalFloors() {
  const carry = w => (['stretcher', 'wheelchair', 'cart'].includes(w.carry) ? 0.45 : BODY);
  return hospital.FLOOR_IDS.map(floor => floorWorld('hospital', hospital, floor, {
    walkers: f => (hospital.WALKERS[f] ?? []).map((w, i) => {
      const pts = [];
      for (let t = 0; t < 900; t += 0.05) pts.push(hospital.walkerAt(w, t));
      return { id: `walker-${i}`, r: carry(w), points: pts };
    }),
    spots: f => [hospital.ELEVATOR_ARRIVAL, hospital.STAIRS_ARRIVAL, ...(f === hospital.SPAWN.floor ? [hospital.SPAWN] : [])].map((p, i) => ({ id: ['ascensor', 'escalera', 'spawn'][i], ...p })),
  }));
}

// Vuelo cancelado: three airport floors; the departures floor includes the kerb.
function vueloFloors() {
  const carry = w => (['trolley', 'cleaner', 'buggy'].includes(w.carry) ? 0.45 : BODY);
  return vuelo.FLOORS.map(f => f.id).map(floor => floorWorld('vuelo', vuelo, floor, {
    walkers: f => (vuelo.WALKERS[f] ?? []).map((w, i) => {
      const pts = [];
      for (let t = 0; t < 900; t += 0.05) pts.push(vuelo.walkerAt(w, t));
      return { id: `walker-${i}`, r: carry(w), points: pts };
    }),
    spots: f => [vuelo.ELEVATOR_ARRIVAL, vuelo.STAIRS_ARRIVAL, ...(f === vuelo.SPAWN.floor ? [vuelo.SPAWN] : [])].map((p, i) => ({ id: ['ascensor', 'escalera', 'spawn'][i], ...p })),
  }));
}

// El consorcio: nine floors of one building, the sidewalk and the terrace included.
function consorcioFloors() {
  return consorcio.FLOORS.map(f => f.id).map(floor => floorWorld('consorcio', consorcio, floor, {
    walkers: f => (consorcio.WALKERS[f] ?? []).map((w, i) => {
      const pts = [];
      for (let t = 0; t < 900; t += 0.05) pts.push(consorcio.walkerAt(w, t));
      return { id: `walker-${i}`, points: pts };
    }),
    spots: f => [consorcio.ELEVATOR_ARRIVAL, consorcio.STAIRS_ARRIVAL, ...(f === consorcio.SPAWN.floor ? [consorcio.SPAWN] : [])].map((p, i) => ({ id: ['ascensor', 'escalera', 'spawn'][i], ...p })),
  }));
}

// El tren de las 23:40: the Mendoza platform, seven cars, Puente del Inca and Los Andes.
function trenFloors() {
  return tren.FLOOR_IDS.map(floor => floorWorld('tren', tren, floor, {
    walkers: f => (tren.WALKERS[f] ?? []).map((w, i) => {
      const pts = [];
      for (let t = 0; t < 900; t += 0.05) pts.push(tren.walkerAt(w, t));
      return { id: `walker-${i}`, points: pts };
    }),
    spots: f => [...tren.ARRIVALS.filter(a => a.floor === f).map(a => ({ ...a, id: `llegada-${a.id}` })), ...(f === tren.SPAWN.floor ? [{ ...tren.SPAWN, id: 'spawn' }] : [])],
  }));
}

function casinoFloors() {
  return casino.FLOORS.map(f => f.id).map(floor => floorWorld('casino', casino, floor, {
    walkers: f => (casino.CROWD[f] ?? []).filter(c => c.walk).map((c, i) => ({ id: `walker-${i}`, points: sample(c.walk.axis === 'x' ? [[c.walk.from, c.z], [c.walk.to, c.z]] : [[c.x, c.walk.from], [c.x, c.walk.to]], false) })),
    spots: f => [casino.ELEVATOR_ARRIVAL, ...(f === casino.SPAWN.floor ? [casino.SPAWN] : [])].map((p, i) => ({ id: ['ascensor', 'spawn'][i], ...p })),
  }));
}

function feriaWorld() {
  const busca = feriaLevels.CONTENT.A2.BUSCA.flatMap(set => {
    const circle = feria.CIRCLES.find(c => c.n === set.circle || c.id === set.circle).id;
    return feria.placeSet(set, circle).map(p => ({ id: `${set.id}/${p.figure.id}`, x: p.x, z: p.z }));
  });
  return {
    id: 'feria', solids: feria.SOLIDS, bounds: feria.BOUNDS, walkers: [], staticWalkers: true,
    people: [...feria.CIRCLES.map(c => ({ id: `host-${c.id}`, x: c.npc.x, z: c.npc.z })), ...feria.crowd(24).map((p, i) => ({ id: `crowd-${i}`, x: p.x, z: p.z })), ...busca],
    spots: [{ id: 'spawn', ...feria.SPAWN }, ...feria.CIRCLES.flatMap(c => [{ id: c.id, ...c.spot }, { id: `${c.id}-llegada`, ...feria.arrival(c.id) }])],
  };
}

// Madrid infectada: one world per zone. The mascot starts at the spawn, a few
// steps past it, or (coming back from the next zone) just inside the gate.
function madridZones() {
  return madrid.ZONE_ORDER.map(id => {
    const z = madrid.layoutOf(id);
    const solids = madrid.solidsFor(id);
    const fwd = { x: z.spawn.x + Math.sin(z.spawn.heading) * 4.5, z: z.spawn.z + Math.cos(z.spawn.heading) * 4.5 };
    const clearFwd = z.back && !solids.some(b => overlaps(fwd.x, fwd.z, 0.6, b));
    const gateIn = z.gate && { x: z.gate.x + (z.spawn.x - z.gate.x) * 0.12, z: z.gate.z + (z.spawn.z - z.gate.z) * 0.12 };
    return {
      id: `madrid:${id}`, solids, bounds: z.bounds, staticWalkers: true,
      walkers: (z.zombies ?? []).map(w => ({ id: `zombie-${w.seed}`, points: sample(w.path, false) })), people: madrid.peopleOf(id),
      spots: [{ id: 'spawn', ...z.spawn }, ...(clearFwd ? [{ id: 'adelante', ...fwd }] : []), ...(gateIn ? [{ id: 'vuelta', ...gateIn }] : []), ...z.spots.map(s => ({ id: s.id, x: s.x, z: s.z }))],
    };
  });
}

// Madrid infectada, the whole city in one piece: the people of the twenty
// circles, the thirty survivors and the zombies found crouched over a body;
// the mascot at every circle, in front of every survivor, at the arrival of
// every district, at the Metro stairs and where the Metro lets it out.
function madridCityWorld() {
  const C = madridCity;
  return {
    id: 'madrid:ciudad', solids: C.allSolids(), bounds: C.CITY_BOUNDS, staticWalkers: true, walkers: [],
    people: [...C.cityPeople(), ...C.feederSpots().map((f, i) => ({ id: `zombie-agachado-${i}`, x: f.x, z: f.z }))],
    spots: [
      ...C.citySpots().map(s => ({ id: s.id, x: s.x, z: s.z })),
      ...C.ENCOUNTERS.map(e => ({ id: `calle/${e.id}`, ...C.encounterSpot(e) })),
      ...madrid.ZONE_ORDER.filter(z => z !== 'metro').map(z => ({ id: `llegada-${z}`, ...C.arrivalOf(z) })),
      ...C.metroEntrances().map(m => ({ id: `metro-${m.name}`, x: m.x, z: m.z })),
      ...Object.entries(C.METRO_EXITS).map(([id, e]) => ({ id: `salida-${id}`, ...e })),
    ],
  };
}

// Más allá: the Umbral, the Cielo and the Infierno. Walkers loop their path;
// the mascot is put at the spawn, the exit ring, the portals, the hourglass
// every white circle and the circle of every voice (people and places).
function masAllaPlaces() {
  return masAlla.PLACE_IDS.map(id => {
    const L = masAlla.layoutOf(id);
    return {
      id: `masalla:${id}`, solids: masAlla.solidsFor(id), bounds: L.bounds, staticWalkers: false,
      walkers: L.walkers.map(w => ({ id: `alma-${w.seed}`, points: sample(w.path.map(p => [p.x, p.z]), true) })), people: masAlla.peopleOf(id),
      spots: [{ id: 'spawn', ...L.spawn }, ...(L.exit ? [{ id: 'salida', ...L.exit }] : []), ...L.portals.map(p => ({ id: `portal-${p.to}`, x: p.x, z: p.z })), ...(L.final ? [{ id: 'final', x: L.final.x, z: L.final.z + L.final.r + 0.6 }] : []), ...L.spots.map(s => ({ id: s.id, x: s.x, z: s.z })), ...masAlla.voicesFor(id).filter(v => !v.walker).map(v => ({ id: `voz-${v.id}`, x: v.x, z: v.z }))],
    };
  });
}

// La boda: one estancia in the open air, from the gate to the barn: the
// people of the 18 circles, the 17 guests who talk, the party around them, the
// waiters and the two children who run up and down the avenue.
function bodaWorld() {
  const scenePeople = boda.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: s.id, x: p.x, z: p.z, y: p.y ?? 0, seated: Boolean(p.seat || /sit|lie|sleep/.test(p.pose ?? (i === 0 ? s.pose : '') ?? '')), lying: Boolean(p.lying) })));
  const isPersonBox = b => scenePeople.some(p => Math.abs((b.x0 + b.x1) / 2 - p.x) < 1e-6 && Math.abs((b.z0 + b.z1) / 2 - p.z) < 1e-6 && Math.abs(b.x1 - b.x0 - 0.6) < 1e-6);
  const party = (list, tag) => list.map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: Boolean(c.seat || /sit|lie|sleep/.test(c.pose)), lying: /lie|fallen/.test(c.pose) }));
  return {
    id: 'boda', solids: boda.solidsFor().filter(b => !isPersonBox(b)), bounds: boda.BOUNDS, staticWalkers: true,
    people: [...scenePeople, ...party(boda.CROWD, 'invitado'), ...party(boda.FILLERS, 'fiesta')],
    walkers: boda.WALKERS.map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(boda.walkerAt(w, t)); return { id: `walker-${i}`, points: pts }; }),
    spots: [{ id: 'spawn', ...boda.SPAWN }, ...boda.SCENES.map(s => ({ id: s.id, ...s.spot }))],
  };
}

// La casa: the reality-show house and its garden: the people of the 18
// circles (La Voz has no body: he is the confessional camera), the 17
// housemates who talk, the others around them and the two who cannot sleep.
function realityWorld() {
  const scenePeople = reality.SCENES.filter(s => !s.voice).flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: s.id, x: p.x, z: p.z, y: p.y ?? 0, seated: Boolean(p.seat || /sit|lie|sleep/.test(p.pose ?? (i === 0 ? s.pose : '') ?? '')), lying: Boolean(p.lying) })));
  const house = (list, tag) => list.map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: Boolean(c.seat || /sit|lie|sleep/.test(c.pose)), lying: /lie|ground/.test(c.pose) }));
  return {
    id: 'reality', solids: reality.solidsFor().filter(b => !b.person), bounds: reality.BOUNDS, staticWalkers: true,
    people: [...scenePeople, ...house(reality.CROWD, 'concursante'), ...house(reality.FILLERS, 'casa')],
    walkers: reality.WALKERS.map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(reality.walkerAt(w, t)); return { id: `walker-${i}`, points: pts }; }),
    spots: [{ id: 'spawn', ...reality.SPAWN }, ...reality.SPOTS.map(s => ({ id: s.key, x: s.x, z: s.z }))],
  };
}

// HR Crisis: one office floor: the 15 employees with a task, the 13 who work
// around them (one is the cardboard boss), the courier, the colleague with
// boxes, the cleaner and the colleague who paces around HR.
function hrWorld() {
  const people = [...Object.entries(hr.CAST).map(([id, c]) => ({ id, x: c.x, z: c.z, y: 0, seated: Boolean(c.seated) })),
    ...hr.CROWD.map((c, i) => ({ id: `oficina-${i}`, x: c.x, z: c.z, y: 0, seated: hr.crowdSeated(c) }))];
  return {
    id: 'hr', solids: hr.solidsFor().filter(b => !b.person), bounds: hr.BOUNDS, staticWalkers: true, people,
    walkers: hr.WALKERS.map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(hr.walkerAt(w, t)); return { id: `walker-${i}`, points: pts }; }),
    spots: [{ id: 'spawn', ...hr.SPAWN }, ...Object.entries(hr.SPOTS).map(([id, s]) => ({ id, x: s.x, z: s.z }))],
  };
}

// El mundo en blanco: one open paper world. The twelve folded beings stand
// still (the whale swims overhead), nobody walks, and the mascot is put at
// the spawn, at each brush circle and in front of the inkwell.
function papelWorld() {
  return {
    id: 'papel', solids: papel.solidsFor(), bounds: papel.BOUNDS, staticWalkers: true, walkers: [],
    people: papel.peopleOf().map(p => ({ id: p.id, x: p.x, z: p.z })),
    spots: [{ id: 'spawn', x: papel.SPAWN.x, z: papel.SPAWN.z }, { id: 'final', x: papel.FINAL.x, z: papel.FINAL.z + papel.FINAL.r + 0.6 }, ...papel.PLACES.map(s => ({ id: s.id, x: s.x, z: s.z }))],
  };
}
// Objetos perdidos: the lost-and-found office, its street, its dock and the
// roof: the people of the 18 circles, the 17 who talk, the rest of the night
// crowd and the three who walk. The mascot is put at the spawn, every circle,
// every landmark circle and both stair arrivals.
function perdidosWorld() {
  const scenePeople = perdidos.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: `${s.id}-${i}`, x: p.x, z: p.z, y: p.y ?? 0, seated: Boolean(p.seat || /sit|lie|sleep/.test(i === 0 ? s.pose : p.pose ?? '')), lying: Boolean(p.lying) })));
  const party = (list, tag) => list.map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: Boolean(c.seat || /sit|lie|sleep/.test(c.pose)), lying: /lie|fallen/.test(c.pose) }));
  return {
    id: 'perdidos', solids: perdidos.solidsFor().filter(b => !b.person), bounds: perdidos.BOUNDS, staticWalkers: true,
    people: [...scenePeople, ...party(perdidos.CROWD, 'vecino'), ...party(perdidos.FILLERS, 'noche')],
    walkers: perdidos.WALKERS.map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(perdidos.walkerAt(w, t)); return { id: `walker-${i}`, points: pts }; }),
    spots: [{ id: 'spawn', ...perdidos.SPAWN }, ...perdidos.SCENES.map(s => ({ id: s.id, ...s.spot })), ...perdidos.LANDMARKS.map(l => ({ id: `charla-${l.id}`, x: l.x, z: l.z })), ...perdidos.TELEPORTS.map(t => ({ id: `llegada-${t.id}`, ...t.to }))],
  };
}
// Último crucero: one deck of the Albatros, bow to stern: the people of the
// 18 circles, the 17 passengers who talk, the rest of the passengers and the
// crew, the waiter in the ballroom and the two who walk the lifeboat decks.
// The mascot is put at the spawn, every circle and every landmark circle.
function cruceroWorld() {
  const scenePeople = crucero.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: `${s.id}-${i}`, x: p.x, z: p.z, y: p.y ?? 0, seated: Boolean(p.seat || /sit|lie|sleep/.test(i === 0 ? s.pose : p.pose ?? '')), lying: Boolean(p.lying) })));
  const party = (list, tag) => list.map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: Boolean(c.seat || /sit|lie|sleep/.test(c.pose)), lying: /lie|fallen/.test(c.pose) }));
  return {
    id: 'crucero', solids: crucero.solidsFor().filter(b => !b.person), bounds: crucero.BOUNDS, staticWalkers: true,
    people: [...scenePeople, ...party(crucero.CROWD, 'pasajero'), ...party(crucero.FILLERS, 'bordo')],
    walkers: crucero.WALKERS.map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(crucero.walkerAt(w, t)); return { id: `walker-${i}`, points: pts }; }),
    spots: [{ id: 'spawn', ...crucero.SPAWN }, ...crucero.SCENES.map(s => ({ id: s.id, ...s.spot })), ...crucero.LANDMARKS.map(l => ({ id: `charla-${l.id}`, x: l.x, z: l.z }))],
  };
}
// Lluvia de estrellas: Camping Los Cardones, from the barrier to the lookout:
// the people of the 18 circles, the 17 campers who talk, the other campers,
// and the three who walk. The mascot is put at the spawn, every circle and
// every landmark circle.
function estrellasWorld() {
  const scenePeople = estrellas.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: `${s.id}-${i}`, x: p.x, z: p.z, y: p.y ?? 0, seated: Boolean(p.seat || /sit|lie|sleep/.test(i === 0 ? s.pose : p.pose ?? '')), lying: Boolean(p.lying) })));
  const party = (list, tag) => list.map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: Boolean(c.seat || /sit|lie|sleep/.test(c.pose)), lying: /lie|fallen/.test(c.pose) }));
  return {
    id: 'estrellas', solids: estrellas.solidsFor().filter(b => !b.person), bounds: estrellas.BOUNDS, staticWalkers: true,
    people: [...scenePeople, ...party(estrellas.CROWD, 'campista'), ...party(estrellas.FILLERS, 'camping')],
    walkers: estrellas.WALKERS.map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(estrellas.walkerAt(w, t)); return { id: `walker-${i}`, points: pts }; }),
    spots: [{ id: 'spawn', ...estrellas.SPAWN }, ...estrellas.SCENES.map(s => ({ id: s.id, ...s.spot })), ...estrellas.LANDMARKS.map(l => ({ id: `charla-${l.id}`, x: l.x, z: l.z }))],
  };
}
// Tinta Brava: the tattoo studio, its street with the café and its
// courtyard: the people of the 18 circles (clients seated in the tattoo
// chairs and on the sofas), the 17 who talk, the rest of the Saturday crowd
// and the three who walk. The mascot is put at the spawn, every circle and
// every landmark circle.
function tatuajesWorld() {
  const scenePeople = tatuajes.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: `${s.id}-${i}`, x: p.x, z: p.z, y: p.y ?? 0, seated: Boolean(p.seat || /sit|lie|sleep/.test(i === 0 ? s.pose : p.pose ?? '')), lying: Boolean(p.lying) })));
  const party = (list, tag) => list.map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: Boolean(c.seat || /sit|lie|sleep/.test(c.pose)), lying: /lie|fallen/.test(c.pose) }));
  return {
    id: 'tatuajes', solids: tatuajes.solidsFor().filter(b => !b.person), bounds: tatuajes.BOUNDS, staticWalkers: true,
    people: [...scenePeople, ...party(tatuajes.CROWD, 'cliente'), ...party(tatuajes.FILLERS, 'sabado')],
    walkers: tatuajes.WALKERS.map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(tatuajes.walkerAt(w, t)); return { id: `walker-${i}`, points: pts }; }),
    spots: [{ id: 'spawn', ...tatuajes.SPAWN }, ...tatuajes.SCENES.map(s => ({ id: s.id, ...s.spot })), ...tatuajes.LANDMARKS.map(l => ({ id: `charla-${l.id}`, x: l.x, z: l.z }))],
  };
}
// La vendimia: Bodega Tres Lunas, from the patio to the old vines and the
// shepherd's hill: the people of the 18 circles, the 17 who talk, the other
// pickers and the three who walk. The vine rows are solid like the barrels,
// tables and the press. The mascot is put at the spawn, every circle and
// every landmark circle.
function vendimiaWorld() {
  const scenePeople = vendimia.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: `${s.id}-${i}`, x: p.x, z: p.z, y: p.y ?? 0, seated: Boolean(p.seat || /sit|lie|sleep/.test(i === 0 ? s.pose : p.pose ?? '')), lying: Boolean(p.lying) })));
  const party = (list, tag) => list.map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: Boolean(c.seat || /sit|lie|sleep/.test(c.pose)), lying: /lie|fallen/.test(c.pose) }));
  return {
    id: 'vendimia', solids: vendimia.solidsFor().filter(b => !b.person), bounds: vendimia.BOUNDS, staticWalkers: true,
    people: [...scenePeople, ...party(vendimia.CROWD, 'vendimiador'), ...party(vendimia.FILLERS, 'bodega')],
    walkers: vendimia.WALKERS.map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(vendimia.walkerAt(w, t)); return { id: `walker-${i}`, points: pts }; }),
    spots: [{ id: 'spawn', ...vendimia.SPAWN }, ...vendimia.SCENES.map(s => ({ id: s.id, ...s.spot })), ...vendimia.LANDMARKS.map(l => ({ id: `charla-${l.id}`, x: l.x, z: l.z }))],
  };
}
// Nochebuena en la Calle de la Estrella: the street from its entrance to the
// plaza of the Star: the people of the 18 circles (the guests seated on the
// benches of the long table, a boy on the porch steps), the 17 neighbours who
// talk, the rest of the street and the three who walk. Houses, yard fences,
// lamps, trees, snowmen, the van and the plaza furniture are solid. The
// mascot is put at the spawn, every circle and every landmark circle.
function navidadWorld() {
  const scenePeople = navidad.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: `${s.id}-${i}`, x: p.x, z: p.z, y: p.y ?? 0, seated: Boolean(p.seat || /sit|lie|sleep/.test(i === 0 ? s.pose : p.pose ?? '')), lying: Boolean(p.lying) })));
  const party = (list, tag) => list.map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: Boolean(c.seat || /sit|lie|sleep/.test(c.pose)), lying: /lie|fallen/.test(c.pose) }));
  return {
    id: 'navidad', solids: navidad.solidsFor().filter(b => !b.person), bounds: navidad.BOUNDS, staticWalkers: true,
    people: [...scenePeople, ...party(navidad.CROWD, 'vecino'), ...party(navidad.FILLERS, 'calle')],
    walkers: navidad.WALKERS.map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(navidad.walkerAt(w, t)); return { id: `walker-${i}`, points: pts }; }),
    spots: [{ id: 'spawn', ...navidad.SPAWN }, ...navidad.SCENES.map(s => ({ id: s.id, ...s.spot })), ...navidad.LANDMARKS.map(l => ({ id: `charla-${l.id}`, x: l.x, z: l.z }))],
  };
}

// Nochevieja: la Plaza del Reloj and its streets, and the roof of the Aurora
// building (its own floor, reached by the stairs circle).
function nocheviejaFloors() {
  const seated = (p, pose) => Boolean(p.seat || p.lying || /sit|lie|sleep/.test(pose ?? ''));
  return nochevieja.FLOORS.map(floor => {
    const scenes = nochevieja.SCENES.filter(s => s.floor === floor);
    const scenePeople = scenes.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: `${s.id}-${i}`, x: p.x, z: p.z, y: p.y ?? 0, seated: seated(p, i === 0 ? s.pose : p.pose), lying: Boolean(p.lying) })));
    const party = (list, tag) => list.filter(c => c.floor === floor).map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: seated(c, c.pose), lying: /lie|fallen/.test(c.pose) }));
    return {
      id: `nochevieja:${floor}`, solids: nochevieja.solidsFor(floor).filter(b => !b.person), bounds: nochevieja.boundsFor(floor), staticWalkers: true,
      people: [...scenePeople, ...party(nochevieja.CROWD, 'vecino'), ...party(nochevieja.FILLERS, 'fiesta')],
      walkers: nochevieja.WALKERS.filter(w => w.floor === floor).map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(nochevieja.walkerAt(w, t)); return { id: `walker-${i}`, r: w.carry ? 0.4 : BODY, points: pts }; }),
      spots: [
        ...(floor === nochevieja.SPAWN.floor ? [{ id: 'spawn', ...nochevieja.SPAWN }] : []),
        ...scenes.map(s => ({ id: s.id, ...s.spot })),
        ...nochevieja.LIFTS.filter(l => l.floor === floor).map(l => ({ id: `escalera-${l.id}`, x: l.x, z: l.z })),
        ...nochevieja.LIFTS.filter(l => l.to === floor).map(l => ({ id: `llegada-${l.id}`, ...l.arrive })),
        ...nochevieja.LANDMARKS.filter(l => l.floor === floor).map(l => ({ id: `charla-${l.id}`, x: l.x, z: l.z })),
      ],
    };
  });
}

// Gimnasio La Estación: the iron hall of the old station (the track on the
// platforms, the locomotive wall, the rooms under the gallery) and the iron
// gallery 5.5 m up (physio, yoga, cycling), joined by the stairs circle.
// People on the treadmills, the press benches, the physio table and the ring
// stand on their tops; the bikers and the domino players are seated.
function gimnasioFloors() {
  const seated = (p, pose) => Boolean(p.seat || p.lying || /sit|lie|sleep|bike/.test(pose ?? ''));
  const lying = (p, pose) => Boolean(p.lying || /lie|fallen/.test(pose ?? ''));
  return gimnasio.FLOORS.map(floor => {
    const scenes = gimnasio.SCENES.filter(s => s.floor === floor);
    const scenePeople = scenes.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: `${s.id}-${i}`, x: p.x, z: p.z, y: p.y ?? 0, seated: seated(p, i === 0 ? s.pose : p.pose), lying: lying(p, i === 0 ? s.pose : p.pose) })));
    const party = (list, tag) => list.filter(c => c.floor === floor).map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: seated(c, c.pose), lying: lying(c, c.pose) }));
    return {
      id: `gimnasio:${floor}`, solids: gimnasio.solidsFor(floor).filter(b => !b.person), bounds: gimnasio.boundsFor(floor), staticWalkers: true,
      people: [...scenePeople, ...party(gimnasio.CROWD, 'socio'), ...party(gimnasio.FILLERS, 'gente')],
      walkers: gimnasio.WALKERS.filter(w => w.floor === floor).map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(gimnasio.walkerAt(w, t)); return { id: `walker-${i}`, r: w.carry ? 0.4 : BODY, points: pts }; }),
      spots: [
        ...(floor === gimnasio.SPAWN.floor ? [{ id: 'spawn', ...gimnasio.SPAWN }] : []),
        ...scenes.map(s => ({ id: s.id, ...s.spot })),
        ...gimnasio.LIFTS.filter(l => l.floor === floor).map(l => ({ id: `escalera-${l.id}`, x: l.x, z: l.z })),
        ...gimnasio.LIFTS.filter(l => l.to === floor).map(l => ({ id: `llegada-${l.id}`, ...l.arrive })),
        ...gimnasio.LANDMARKS.filter(l => l.floor === floor).map(l => ({ id: `charla-${l.id}`, x: l.x, z: l.z })),
      ],
    };
  });
}

// Refugio de montaña: Refugio Cumbre Blanca, from the road and the bus to the
// woodshed, the weather station and the viewpoint: the people of the 18
// circles (Joaquín, Vera and Bruno, Kevin, Maite and Óscar seated at the
// front edge of their seats), the 17 guests who talk, the rest of the
// stranded travellers and the three who walk. Bunks, lockers, tables, the
// stove, the radio desk, the bus, the cars, the mast and the rocks are solid.
// The mascot is put at the spawn, every circle and every landmark circle.
function refugioWorld() {
  const seated = (p, pose) => Boolean(p.seat || p.lying || /sit|lie|sleep/.test(pose ?? ''));
  const scenePeople = refugio.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: `${s.id}-${i}`, x: p.x, z: p.z, y: p.y ?? 0, seated: seated(p, i === 0 ? s.pose : p.pose), lying: Boolean(p.lying) })));
  const party = (list, tag) => list.map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: seated(c, c.pose), lying: /lie|fallen/.test(c.pose) }));
  return {
    id: 'refugio', solids: refugio.solidsFor().filter(b => !b.person), bounds: refugio.BOUNDS, staticWalkers: true,
    people: [...scenePeople, ...party(refugio.CROWD, 'invitado'), ...party(refugio.FILLERS, 'viajero')],
    walkers: refugio.WALKERS.map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(refugio.walkerAt(w, t)); return { id: `walker-${i}`, r: w.carry ? 0.4 : BODY, points: pts }; }),
    spots: [{ id: 'spawn', ...refugio.SPAWN }, ...refugio.SCENES.map(s => ({ id: s.id, ...s.spot })), ...refugio.LANDMARKS.map(l => ({ id: `charla-${l.id}`, x: l.x, z: l.z }))],
  };
}

// La Noche de los Museos: the Museo de Valdelira, from the queue on the
// square to the roof terrace: the people of the 18 circles (Ernesto at his
// café table and Don Casimiro on the tapestry bench seated at the front edge
// of their seats), the 17 visitors who talk, the queue and the rest of the
// visitors (seated at the café, the gallery benches and the rows of the talk)
// and the three who walk. Cases, statues, skeletons, shelves, counters, the
// turnstiles and the cars are solid. The mascot is put at the spawn, every
// circle and every landmark circle.
function museosWorld() {
  const seated = (p, pose) => Boolean(p.seat || p.lying || /sit|lie|sleep/.test(pose ?? ''));
  const scenePeople = museos.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: `${s.id}-${i}`, x: p.x, z: p.z, y: p.y ?? 0, seated: seated(p, i === 0 ? s.pose : p.pose), lying: Boolean(p.lying) })));
  const party = (list, tag) => list.map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: seated(c, c.pose), lying: /lie|fallen/.test(c.pose) }));
  return {
    id: 'museos', solids: museos.solidsFor().filter(b => !b.person), bounds: museos.BOUNDS, staticWalkers: true,
    people: [...scenePeople, ...party(museos.CROWD, 'invitado'), ...party(museos.FILLERS, 'visitante')],
    walkers: museos.WALKERS.map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(museos.walkerAt(w, t)); return { id: `walker-${i}`, r: w.carry ? 0.4 : BODY, points: pts }; }),
    spots: [{ id: 'spawn', ...museos.SPAWN }, ...museos.SCENES.map(s => ({ id: s.id, ...s.spot })), ...museos.LANDMARKS.map(l => ({ id: `charla-${l.id}`, x: l.x, z: l.z }))],
  };
}

// Sábado en el mercado: the cast of every circle, the seventeen guests, the
// stallholders and customers and the three who walk. Stalls, bars, barrels,
// the cold room, the scale, crates, pallets, the van and the lorry are solid.
function mercadoWorld() {
  const seated = (p, pose) => Boolean(p.seat || p.lying || /sit|lie|sleep/.test(pose ?? ''));
  const scenePeople = mercado.SCENES.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: `${s.id}-${i}`, x: p.x, z: p.z, y: p.y ?? 0, seated: seated(p, i === 0 ? s.pose : p.pose), lying: Boolean(p.lying) })));
  const party = (list, tag) => list.map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: seated(c, c.pose), lying: /lie|fallen/.test(c.pose) }));
  return {
    id: 'mercado', solids: mercado.solidsFor().filter(b => !b.person), bounds: mercado.BOUNDS, staticWalkers: true,
    people: [...scenePeople, ...party(mercado.CROWD, 'invitado'), ...party(mercado.FILLERS, 'cliente')],
    walkers: mercado.WALKERS.map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(mercado.walkerAt(w, t)); return { id: `walker-${i}`, r: w.carry ? 0.4 : BODY, points: pts }; }),
    spots: [{ id: 'spawn', ...mercado.SPAWN }, ...mercado.SCENES.map(s => ({ id: s.id, ...s.spot })), ...mercado.LANDMARKS.map(l => ({ id: `charla-${l.id}`, x: l.x, z: l.z }))],
  };
}

// Primer día de rebajas: Almacenes Ferrer, floor by floor (the street and
// the ground floor, fashion, home and electronics, toys and the stockroom,
// the roof café). Don Teo on his piano bench, Bruno in the canteen and the
// café customers are seated; the escalators, the atrium void, racks, shelves,
// counters, sofas and the dome are solid. The mascot is put at the spawn,
// every circle, every escalator circle and arrival, and every landmark.
function rebajasFloors() {
  const seated = (p, pose) => Boolean(p.seat || p.lying || /sit|lie|sleep/.test(pose ?? ''));
  return rebajas.FLOORS.map(floor => {
    const scenes = rebajas.SCENES.filter(s => s.floor === floor);
    const scenePeople = scenes.flatMap(s => [s.npc, ...(s.extras ?? [])].map((p, i) => ({ id: `${s.id}-${i}`, x: p.x, z: p.z, y: p.y ?? 0, seated: seated(p, i === 0 ? s.pose : p.pose), lying: Boolean(p.lying) })));
    const party = (list, tag) => list.filter(c => c.floor === floor).map((c, i) => ({ id: `${tag}-${i}`, x: c.x, z: c.z, y: c.y ?? 0, seated: seated(c, c.pose), lying: /lie|fallen/.test(c.pose) }));
    return {
      id: `rebajas:${floor}`, solids: rebajas.solidsFor(floor).filter(b => !b.person), bounds: rebajas.boundsFor(floor), staticWalkers: true,
      people: [...scenePeople, ...party(rebajas.CROWD, 'invitado'), ...party(rebajas.FILLERS, 'cliente')],
      walkers: rebajas.WALKERS.filter(w => w.floor === floor).map((w, i) => { const pts = []; for (let t = 0; t < 900; t += 0.05) pts.push(rebajas.walkerAt(w, t)); return { id: `walker-${i}`, r: w.carry ? 0.4 : BODY, points: pts }; }),
      spots: [
        ...(floor === rebajas.SPAWN.floor ? [{ id: 'spawn', ...rebajas.SPAWN }] : []),
        ...scenes.map(s => ({ id: s.id, ...s.spot })),
        ...rebajas.LIFTS.filter(l => l.floor === floor).map(l => ({ id: `escalera-${l.id}`, x: l.x, z: l.z })),
        ...rebajas.LIFTS.filter(l => l.to === floor).map(l => ({ id: `llegada-${l.id}`, ...l.arrive })),
        ...rebajas.LANDMARKS.filter(l => l.floor === floor).map(l => ({ id: `charla-${l.id}`, x: l.x, z: l.z })),
      ],
    };
  });
}
const WORLDS = [museosWorld(), mercadoWorld(), ...rebajasFloors(), refugioWorld(), ...gimnasioFloors(), ...nocheviejaFloors(), papelWorld(), cruceroWorld(), perdidosWorld(), estrellasWorld(), tatuajesWorld(), vendimiaWorld(), navidadWorld(), nocheStreet(), ...nocheRooms(), ...hospitalFloors(), ...vueloFloors(), ...consorcioFloors(), ...trenFloors(), bodaWorld(), realityWorld(), hrWorld(), ...casinoFloors(), feriaWorld(), ...madridZones(), madridCityWorld(), ...masAllaPlaces()];

// ------------------------------------------------------------------ checks
test('every world in the list has solids, people or walkers to check', () => {
  assert.ok(WORLDS.length >= 12, WORLDS.map(w => w.id).join(', '));
  for (const w of WORLDS) assert.ok(w.solids.length > 0, w.id);
});

test('nobody stands inside a wall, a piece of furniture, a car or a stall', () => {
  const bad = [];
  for (const w of WORLDS) for (const p of w.people) {
    if (ALLOWED.has(`${w.id.split(':')[0]}:${p.id}`)) continue;
    const r = p.lying ? 0.45 : BODY;
    // Standing on something (a dancer on the stage) is fine; sitting on a
    // seat, a bench or at a table too, but never inside anything taller.
    const hits = w.solids.filter(b => overlaps(p.x, p.z, r, b) && !(b.top != null && (p.y ?? 0) >= b.top - 0.02) && !(p.seated && b.top != null && b.top <= SEAT_TOP));
    if (hits.length) bad.push(`${w.id} ${p.id} (${p.x.toFixed(2)}, ${p.z.toFixed(2)}) inside ${hits.map(name).join(', ')}`);
  }
  assert.deepEqual(bad, []);
});

test('nobody walks through a solid, nor through someone standing still', () => {
  const bad = [];
  for (const w of WORLDS) for (const walker of w.walkers) {
    const r = walker.r ?? BODY;
    const seen = new Set();
    for (const q of walker.points) {
      for (const b of w.solids) if (overlaps(q.x, q.z, r, b) && !seen.has(b)) { seen.add(b); bad.push(`${w.id} ${walker.id} (${q.x.toFixed(1)}, ${q.z.toFixed(1)}) through ${name(b)}`); }
      if (!w.staticWalkers) continue;
      for (const p of w.people) if (Math.hypot(q.x - p.x, q.z - p.z) < r + (p.lying ? 0.45 : BODY) && !seen.has(p)) { seen.add(p); bad.push(`${w.id} ${walker.id} (${q.x.toFixed(1)}, ${q.z.toFixed(1)}) through ${p.id}`); }
    }
  }
  assert.deepEqual(bad, []);
});

test('the mascot is never put inside anything: spawn, circles, arrivals, doors', () => {
  const bad = [];
  for (const w of WORLDS) for (const s of w.spots) {
    const hits = w.solids.filter(b => overlaps(s.x, s.z, PLAYER_RADIUS, b));
    if (hits.length) bad.push(`${w.id} ${s.id} (${s.x.toFixed(2)}, ${s.z.toFixed(2)}) inside ${hits.map(name).join(', ')}`);
  }
  assert.deepEqual(bad, []);
});

// Wherever the mascot runs and jumps, after every step it is either clear of
// every box or standing on top of one.
const embedded = (p, boxes) => boxes.filter(b => (b.top == null || p.y < b.top - 0.001) && overlaps(p.x, p.z, PLAYER_RADIUS - 1e-6, b));
function wander(world, frames, seed) {
  let s = seed;
  const rand = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  let p = { ...(world.spots[0]), heading: 0, speed: 0, y: 0, vy: 0 };
  let input = { x: 0, y: 1, yaw: 0 };
  for (let i = 0; i < frames; i++) {
    if (i % 40 === 0) input = { x: rand() * 2 - 1, y: rand() * 2 - 1, yaw: rand() * Math.PI * 2, sprint: rand() < 0.3, nitro: rand() < 0.1, jumpSpeed: rand() < 0.5 ? 7.6 : 10.5 };
    p = stepPlayer(p, { ...input, jump: rand() < 0.04 }, 1 / 60, world.solids, world.bounds);
    const hits = embedded(p, world.solids);
    if (hits.length) return `${world.id} frame ${i}: (${p.x.toFixed(2)}, ${p.y.toFixed(2)}, ${p.z.toFixed(2)}) inside ${hits.map(name).join(', ')}`;
  }
  return null;
}

test('running and jumping around, the mascot never ends up inside a box', () => {
  const bad = WORLDS.flatMap(w => [1, 2, 3].map(seed => wander(w, w.id === 'noche' ? 6000 : 2500, 7919 * seed + w.id.length))).filter(Boolean);
  assert.deepEqual(bad, []);
});

test('put inside a box (a car drives into you, a saved spot in a new prop), the mascot steps out to the nearest side', () => {
  const box = { x0: 0, x1: 4, z0: 0, z1: 2 };
  const bounds = { minX: -20, maxX: 20, minZ: -20, maxZ: 20 };
  let p = stepPlayer({ x: 1, z: 0.5, heading: 0, speed: 0 }, {}, 1 / 60, [box], bounds);
  assert.deepEqual(embedded(p, [box]), []);
  assert.ok(Math.abs(p.z - (box.z0 - PLAYER_RADIUS)) < 0.01, `nearest face: ${JSON.stringify(p)}`);
  // Boxes side by side: the way out is past both of them.
  const row = [box, { x0: -4, x1: 0, z0: -2, z1: 0.2 }, { x0: -4, x1: 0, z0: 0.2, z1: 2 }];
  const out = escapeSolids(-0.1, 0.4, row, bounds);
  assert.deepEqual(row.filter(b => overlaps(out.x, out.z, PLAYER_RADIUS - 1e-6, b)), []);
  // Standing on top of something with a `top` is not being inside it.
  p = stepPlayer({ x: 1, z: 1, y: 1, heading: 0, speed: 0 }, {}, 1 / 60, [{ ...box, top: 1 }], bounds);
  assert.equal(p.y, 1);
  assert.equal(p.x, 1);
});

test('bumping into someone against a wall slides you round them, never into the wall or their body', () => {
  const wall = { x0: 1, x1: 3, z0: -5, z1: 5 };
  const free = (x, z) => !overlaps(x, z, PLAYER_RADIUS, wall);
  const out = pushOut(0.4, 0, [{ x: 0, z: 0 }], free);
  assert.ok(free(out.x, out.z), JSON.stringify(out));
  assert.ok(Math.hypot(out.x, out.z) >= 0.62 - 1e-6, JSON.stringify(out));
});

// ------------------------------------------------------------------ bosque
// No people in the forest: the mascot against stems, trunks and props.
test('bosque: the mascot never stays inside a stem, a trunk or a prop, and no cap is a checkpoint inside one', () => {
  const inside = p => bosque.OBSTACLES.filter(o => !(p.y + 1.7 < o.y0 || p.y > o.y1 || (o.top != null && p.y >= o.top - 0.05)) && Math.hypot(p.x - o.x, p.z - o.z) < o.r + bosque.PLAYER_RADIUS - 0.02);
  assert.deepEqual(inside({ ...bosque.SPAWN }).map(o => o.id), []);
  for (const cap of bosque.PLATFORMS) {
    const hits = inside({ x: cap.x, y: cap.y, z: cap.z }).filter(o => o.id !== `${cap.id}-stem` && o.id !== `${cap.id}-ball` && o.id !== `${cap.id}-trunk`);
    assert.deepEqual(hits.map(o => o.id), [], cap.id);
  }
  let s = 4242;
  const rand = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  let p = bosque.spawnPlayer();
  let input = { x: 0, z: 1 };
  for (let i = 0; i < 6000; i++) {
    if (i % 30 === 0) input = { x: rand() * 2 - 1, z: rand() * 2 - 1, run: rand() < 0.5 };
    p = bosque.stepPlayer(p, { ...input, jump: rand() < 0.05 }, 1 / 60);
    assert.deepEqual(inside(p).map(o => o.id), [], `frame ${i} at ${p.x.toFixed(2)}, ${p.y.toFixed(2)}, ${p.z.toFixed(2)}`);
  }
});

test('bosque: jumping under a cap, the head bumps it instead of passing through', () => {
  const cap = bosque.PLATFORMS.find(p => p.kind === 'mushroom' && !['puffball', 'stump'].includes(p.species) && p.y > 3 && p.r > 1.5);
  // Right under the cap, beside its stem.
  const angle = 0.7, d = Math.min(cap.r - 0.4, bosque.stemRadiusOf(cap) + bosque.PLAYER_RADIUS + 0.4);
  const ground = cap.y - bosque.CAP_DEPTH - bosque.BODY_HEIGHT - 1;
  let p = { ...bosque.spawnPlayer(), x: cap.x + Math.cos(angle) * d, z: cap.z + Math.sin(angle) * d, y: ground, vy: 0, grounded: true };
  let top = p.y;
  for (let i = 0; i < 30; i++) { p = bosque.stepPlayer(p, { jump: i === 0 }, 1 / 60, [cap], []); top = Math.max(top, p.y); }
  assert.ok(top + bosque.BODY_HEIGHT <= cap.y - bosque.CAP_DEPTH + 1e-6, `head at ${top + bosque.BODY_HEIGHT}, cap underside at ${cap.y - bosque.CAP_DEPTH}`);
});

// Madrid infectada: the horde wanders, chases, grabs, is knocked down and gets
// up for minutes while the mascot crosses the city, and no zombie ever stands
// inside a wall, a car, a bench or a person.
test('Madrid infectada: the walking dead never end up inside anything', () => {
  const C = madridCity, H = madridHorde;
  const solids = C.allSolids(), index = H.solidIndex(solids), people = C.cityPeople();
  const keepAway = [...C.citySpots().map(s => ({ x: s.x, z: s.z, r: 2.2 })), ...C.ENCOUNTERS.map(e => ({ ...C.encounterSpot(e), r: 2.2 })), ...C.metroEntrances().map(m => ({ x: m.x, z: m.z, r: 2 }))];
  const ground = C.zombieGround().filter(p => !H.blockedAt(p.x, p.z, index.near(p.x, p.z, 1), 0.6));
  const horde = H.createHorde(30, C.feederSpots(), 7);
  const world = { index, bounds: C.CITY_BOUNDS, ground, people, keepAway };
  const route = [[0, -20], [0, 40], [-50, 75], [-100, 40], [-140, -40], [-55, -45], [20, -105], [100, -90], [100, -20], [165, 20], [110, 76], [-15, 128]];
  const player = { x: 0, z: -20 };
  const seen = {}, bad = [];
  let leg = 0;
  for (let f = 0; f < 20 * 60 * 2; f++) {
    const dt = 0.05, [tx, tz] = route[leg % route.length], dx = tx - player.x, dz = tz - player.z, d = Math.hypot(dx, dz);
    if (d < 1) leg++; else { player.x += (dx / d) * 4 * dt; player.z += (dz / d) * 4 * dt; }
    for (const e of H.stepHorde(horde, world, player, { x: dx / (d || 1), z: dz / (d || 1) }, dt, f % 1200 < 200)) {
      seen[e.type] = (seen[e.type] ?? 0) + 1;
      if (e.type === 'grab' && f % 3 === 0) H.knockDown(horde.list[e.id]);
    }
    for (const z of horde.list) {
      if (z.state === 'off') continue;
      const box = solids.find(b => overlaps(z.x, z.z, H.ZOMBIE_RADIUS - 0.05, b));
      if (box && bad.length < 10) bad.push(`frame ${f}: zombie ${z.id} (${z.state}) at (${z.x.toFixed(1)}, ${z.z.toFixed(1)}) inside ${name(box)}`);
      const p = people.find(q => Math.hypot(q.x - z.x, q.z - z.z) < 0.6);
      if (p && bad.length < 10) bad.push(`frame ${f}: zombie ${z.id} inside ${p.id}`);
    }
  }
  assert.deepEqual(bad, []);
  for (const type of ['groan', 'scream', 'grab']) assert.ok(seen[type] > 0, `the horde never did «${type}»: ${JSON.stringify(seen)}`);
});
