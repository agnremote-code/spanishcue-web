'use client';

// Primer día de rebajas · the 3D runtime: renderer, camera, controls and the
// SpanishCue mascot in Almacenes Ferrer, from the street and its queue up the
// brass escalators to the roof café. The lesson (RebajasGame.tsx) owns the
// state; this component reports circles, the people you walk up to, the floor
// and where the player is, and follows its props (the light of the morning,
// the clock over the doors, the doors opening at ten, the window sign).
// Realistic on computers (photographic surfaces, warm practical lights, a soft
// bloom on the lamps and the stained glass, people with real bodies); phones
// stay light, and ?real=0 turns it off.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { canUseKeys, followYaw, inputFrom, keyAction, stepPlayer, angleBetween, createFramePacer, skipHiddenMatrices, worldPixelRatio, exposeForQa } from '../noche-abierta/world3d.mjs';
import { animateHero, createHero } from '../noche-abierta/hero3d';
import { putMascot } from '../mundo-real/mascota';
import { LANDMARKS, SPAWN, boundsFor, cameraBlockers, ceilingAt, circleStep, jumpSpeedFor, liftAt, sceneById, sceneFraming, sectorAt, solidsFor, spotAt, yOf, type Floor } from './layout.mjs';
import { buildRebajas, dayLight, talking as talkingNow, type Rebajas, type Npc, type Mover } from './rebajas3d';
import { createBumpClock, pushOut } from '../escucha-3d/bump.mjs';
import { insultFor, shout } from '../escucha-3d/shout';
import { setMood } from '../noche-abierta/people3d';
import { enableRealPeople } from '../mundo-real/persona';
import { createRealComposer, loadEnvironment } from '../mundo-real/real3d';
import { createCharlas } from '../charlas-3d/charlas3d';

export type Pose = { x: number; z: number; heading: number; floor: Floor; sector: string | null };
export type WorldProps = {
  level: string;
  sceneId: string | null;
  mood: string | null;
  done: string[];
  paused: boolean;
  intro: boolean;
  onSpot: (id: string) => void;
  onNear: (near: { kind: 'scene' | 'person'; id: string } | null) => void;
  /** Someone the player walked up to and pressed E on (a key of INVITADOS). */
  onPerson: (id: string) => void;
  /** The person whose card is open: they turn to the mascot and talk. */
  personId: string | null;
  onPose: (pose: Pose) => void;
  /** The stairs took the player to the other floor. */
  onFloor?: (floor: Floor) => void;
  onFail: () => void;
  /** 0 at half past nine, 1 the last circle before two, 2 the change of shift. */
  phase: number;
  /** The hour on the clock over the brass doors. */
  clock: string;
  /** From ten the doors are open: the queue is inside. */
  doorsOpen: boolean;
  /** The zero of the window sign is back. */
  saleFixed: boolean;
  /** Two o'clock: the camera looks up at the dome from the atrium. */
  finale: boolean;
};

type Api = { joy: { x: number; y: number }; held: Set<string>; clear: () => void; interact: () => void; jump: () => void; nitro: { on: boolean } };
const SITTING = new Set(['sit', 'lean', 'lie', 'sleep']);
// Running on a treadmill, punching a bag: they keep facing their machine.
const FIXED = new Set(['run', 'fight', 'bike', 'injured', 'cook']);

export default function World3D(props: WorldProps) {
  const live = useRef(props);
  useEffect(() => { live.current = props; });
  const mount = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLSpanElement>(null);
  const joyPointer = useRef<number | null>(null);
  const api = useRef<Api | null>(null);
  const [touch, setTouch] = useState(false);
  const [fade, setFade] = useState(0);

  useEffect(() => { if (props.paused || props.sceneId) api.current?.clear(); }, [props.paused, props.sceneId]);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    const low = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 760;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const realParam = new URLSearchParams(window.location.search).get('real');
    const real = !low && realParam !== '0';
    const realAo = real && realParam === 'ao';
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: !low && !real, powerPreference: 'high-performance' }); }
    catch { const t = window.setTimeout(() => live.current.onFail(), 0); return () => window.clearTimeout(t); }
    const touchTimer = window.setTimeout(() => setTouch(window.matchMedia('(pointer: coarse)').matches), 0);
    const ratioCap = low ? 1.2 : 1.75;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, ratioCap));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = !low;
    renderer.shadowMap.type = real ? THREE.VSMShadowMap : THREE.PCFSoftShadowMap;
    renderer.domElement.tabIndex = 0;
    renderer.domElement.setAttribute('aria-label', 'Almacenes Ferrer en 3D, unos grandes almacenes de 1924 con cinco plantas alrededor de un atrio y una cúpula de colores. Flechas o WASD para caminar, arrastra para mirar, E para hablar, espacio para saltar, N para el nitro.');
    host.appendChild(renderer.domElement);
    // If the browser takes the GPU away (too many tabs, screen recording, a driver reset) and does not
    // give it back within a few seconds, fall back to the 2D class instead of a dark empty canvas.
    let lostTimer = 0;
    renderer.domElement.addEventListener('webglcontextlost', event => { event.preventDefault(); window.clearTimeout(lostTimer); lostTimer = window.setTimeout(() => { if (renderer.domElement.isConnected) live.current.onFail(); }, 3000); });
    renderer.domElement.addEventListener('webglcontextrestored', () => window.clearTimeout(lostTimer));

    const scene = skipHiddenMatrices(new THREE.Scene());
    scene.background = new THREE.Color('#c8d8e8');
    const fog = new THREE.Fog('#d8d0c4', 80, 260);
    scene.fog = fog;
    const camera = new THREE.PerspectiveCamera(58, 1, 0.08, 1200);
    let city: Rebajas;
    let hero: ReturnType<typeof createHero>;
    enableRealPeople(real || (low && realParam !== '0'), undefined, low);
    try { city = buildRebajas(scene, { low, shadows: !low, real }); hero = createHero(!low); putMascot(hero, !low); }
    catch (error) {
      console.error(error);
      renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
      const t = window.setTimeout(() => live.current.onFail(), 0);
      return () => window.clearTimeout(t);
    }
    scene.add(hero.root);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.22;
    let disposeEnv = () => {};
    let disposed = false;
    if (real) void loadEnvironment(renderer, scene, 'oficina_512.hdr', 0.18).then(d => { if (disposed) d(); else disposeEnv = d; });
    // Soft sky light from the windows and the dome, warm marble and wood below.
    const hemi = new THREE.HemisphereLight('#c8d4e4', '#6a5040', real ? 0.45 : 0.75);
    scene.add(hemi);
    // The low January sun follows the mascot, so he and the people near him
    // cast soft shadows; it is kept low so it never blows out the interior.
    const key = new THREE.DirectionalLight('#ffe8d0', real ? 0.55 : 0.6);
    const sunOffset = new THREE.Vector3(8, 14, 9);
    key.castShadow = !low;
    key.shadow.mapSize.set(real ? 2048 : 1024, real ? 2048 : 1024);
    Object.assign(key.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 60 });
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.03;
    if (real) { key.shadow.radius = 4; key.shadow.blurSamples = 10; }
    scene.add(key, key.target);

    let composer: EffectComposer | null = null;
    if (!low) {
      if (realAo) composer = createRealComposer(renderer, scene, camera, host.clientWidth || 1, host.clientHeight || 1).composer;
      else {
        composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));
        // Only the lamps, the stained glass and the screens glow.
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(host.clientWidth || 1, host.clientHeight || 1), 0.35, 0.45, 0.98));
        composer.addPass(new OutputPass());
      }
    }
    exposeForQa({ renderer, scene, camera, composer });

    // ------------------------------------------------------------ state
    type Solid = { x0: number; x1: number; z0: number; z1: number; top?: number };
    let floor: Floor = SPAWN.floor;
    let solids = solidsFor(floor) as Solid[];
    let walls = cameraBlockers(floor);
    let bounds = boundsFor(floor);
    let player = { x: SPAWN.x, z: SPAWN.z, heading: SPAWN.heading, speed: 0, y: 0, vy: 0, jumpHeld: false };
    let yaw = player.heading, pitch = 0.22, zoom = low ? 3.7 : 3.9;
    let turn = 0;
    const held = new Set<string>();
    const joy = { x: 0, y: 0 };
    const touchNitro = { on: false };
    let jumpUntil = -1;
    let drag: { id: number; x: number; y: number } | null = null;
    let lastDrag = -10, clock = 0, previous = 0, frame = 0, poseAt = 0;
    let inside: string | null = null, still = 0, consumed: string | null = null, nearKey = '';
    let liftSpent = false;
    let openScene: string | null = null;
    let nearPerson: Npc | null = null;
    const mayYell = createBumpClock();
    const angry: (Npc | Mover)[] = [];
    let introAt = 0, finaleAt = 0;
    let doneKey = '', moodKey = '', clockKey = '', phaseKey = -1;
    const look = new THREE.Vector3();
    const desired = new THREE.Vector3();
    const temp = new THREE.Vector3();

    function setFloor(next: Floor) {
      if (next === floor) return;
      floor = next;
      solids = solidsFor(floor) as Solid[];
      walls = cameraBlockers(floor);
      bounds = boundsFor(floor);
      inside = null; still = 0;
      live.current.onFloor?.(floor);
    }
    function place() {
      const base = yOf(floor);
      hero.root.position.set(player.x, base + (player.y || 0), player.z);
      hero.root.rotation.y = player.heading;
      key.position.set(player.x + sunOffset.x, base + sunOffset.y, player.z + sunOffset.z);
      key.target.position.set(player.x, base, player.z);
    }
    place();

    function clear() { held.clear(); joy.x = 0; joy.y = 0; drag = null; touchNitro.on = false; }
    function interact() {
      const p = live.current;
      if (p.paused || p.sceneId || p.intro) return;
      if (inside) { consumed = inside; p.onSpot(inside); return; }
      if (nearPerson?.talk && !p.personId) p.onPerson(nearPerson.talk);
    }
    const jump = () => { jumpUntil = clock + 0.15; };
    if (new URLSearchParams(window.location.search).has('qa3d')) {
      (window as unknown as { __rebajas3d?: unknown }).__rebajas3d = {
        place: (x: number, z: number, heading = 0, f: Floor = floor) => { setFloor(f); player = { ...player, x, z, heading, speed: 0, y: 0, vy: 0 }; yaw = heading; },
        where: () => ({ x: player.x, z: player.z, y: player.y, floor }),
        look: (y: number, p: number, d: number) => { yaw = y; pitch = p; zoom = d; lastDrag = clock + 1000; },
        scene,
      };
    }
    api.current = { joy, held, clear, interact, jump, nitro: touchNitro };

    // Everyone without a story of their own, and the landmarks, have a conversation circle (on this floor).
    const charlas = createCharlas({
      parent: scene, host: host.parentElement ?? host, world: 'rebajas', level: () => live.current.level,
      people: function* () {
        for (const n of city.npcs) if (n.key && n.floor === floor) yield { key: n.key, x: n.x, z: n.z, y: yOf(n.floor) + n.y };
        for (const m of city.movers) if (m.floor === floor) yield { key: m.key, x: m.x, z: m.z, y: yOf(m.floor) };
      },
      places: LANDMARKS.map(l => ({ ...l, y: yOf(l.floor), when: () => floor === l.floor })),
    });

    // ------------------------------------------------------------ input
    const onKeyDown = (event: KeyboardEvent) => {
      if (!canUseKeys(event.target as HTMLElement) || event.metaKey || event.ctrlKey || event.altKey) return;
      if (live.current.paused || live.current.sceneId || charlas.isOpen()) return;
      if (event.code === 'KeyE' || event.code === 'Enter') { if (inside || nearPerson) { event.preventDefault(); interact(); } return; }
      const action = keyAction(event.code);
      if (!action) return;
      event.preventDefault();
      held.add(action);
    };
    const onKeyUp = (event: KeyboardEvent) => { const action = keyAction(event.code); if (action) held.delete(action); };
    const onBlur = () => clear();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    const canvasEl = renderer.domElement;
    const onDown = (event: PointerEvent) => { if (event.button !== 0 && event.pointerType === 'mouse') return; drag = { id: event.pointerId, x: event.clientX, y: event.clientY }; canvasEl.setPointerCapture?.(event.pointerId); };
    const onMove = (event: PointerEvent) => {
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      drag.x = event.clientX; drag.y = event.clientY;
      yaw -= dx * 0.006;
      pitch = Math.min(0.75, Math.max(-0.25, pitch + dy * 0.004));
      lastDrag = clock;
    };
    const onUp = (event: PointerEvent) => { if (drag?.id === event.pointerId) drag = null; };
    const onWheel = (event: WheelEvent) => { event.preventDefault(); zoom = Math.min(6.5, Math.max(2.2, zoom + event.deltaY * 0.004)); };
    canvasEl.addEventListener('pointerdown', onDown);
    canvasEl.addEventListener('pointermove', onMove);
    canvasEl.addEventListener('pointerup', onUp);
    canvasEl.addEventListener('pointercancel', onUp);
    canvasEl.addEventListener('wheel', onWheel, { passive: false });

    let baseFov = 58;
    const resize = () => {
      const w = host.clientWidth || 1, h = host.clientHeight || 1;
      const ratio = worldPixelRatio(w, h, ratioCap, window.devicePixelRatio);
      if (ratio !== renderer.getPixelRatio()) { renderer.setPixelRatio(ratio); composer?.setPixelRatio(ratio); }
      renderer.setSize(w, h, false);
      composer?.setSize(w, h);
      camera.aspect = w / h;
      baseFov = w / h < 0.8 ? 70 : 58;
      camera.fov = baseFov;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    // Shorten the camera arm when a wall stands between it and the mascot.
    function clearArm(x: number, z: number, cx: number, cz: number) {
      let t = 1;
      for (let i = 1; i <= 12; i++) {
        const k = i / 12;
        const px = x + (cx - x) * k, pz = z + (cz - z) * k;
        if (walls.some(w => px > w.x0 - 0.25 && px < w.x1 + 0.25 && pz > w.z0 - 0.25 && pz < w.z1 + 0.25)) { t = Math.max(0.15, (i - 1) / 12); break; }
      }
      return t;
    }

    // ------------------------------------------------------------ loop
    const pace = createFramePacer();
    const loop = (now: number) => {
      if (disposed) return;
      frame = requestAnimationFrame(loop);
      const p = live.current;
      // Half pace behind the title card or a panel, and while the mascot stands still (except for the fireworks).
      if (!pace(now, !p.finale && (p.intro || p.paused || (player.speed < 0.05 && !player.y && clock - lastDrag > 1.5)))) return;
      const dt = Math.min(0.05, previous ? (now - previous) / 1000 : 0.016);
      previous = now;
      clock += dt;

      // Circles that are done turn grey and lose their gem.
      const dk = p.done.join();
      if (dk !== doneKey) {
        doneKey = dk;
        for (const spot of city.spots) {
          const isDone = p.done.includes(spot.id);
          spot.material.color.set(isDone ? '#8fa0a8' : '#ffffff');
          spot.material.opacity = isDone ? 0.45 : 0.95;
          spot.gem.visible = !isDone;
        }
      }
      const mk = `${p.sceneId}:${p.mood}`;
      if (mk !== moodKey) { moodKey = mk; city.setSceneMood(p.sceneId, p.mood); }
      if (p.clock !== clockKey) { clockKey = p.clock; city.setClock(p.clock); }
      city.setDoors(p.doorsOpen);
      city.setSale(p.saleFixed);
      if (p.phase !== phaseKey) {
        phaseKey = p.phase; city.setDay(p.phase);
        const L = dayLight(p.phase);
        key.color.copy(L.sun); key.intensity = (real ? 0.25 : 0.3) + L.sunK * (real ? 0.25 : 0.3);
        sunOffset.copy(L.dir).multiplyScalar(22);
        hemi.color.copy(L.hemiSky); hemi.groundColor.copy(L.hemiGround); hemi.intensity = (real ? 0.4 : 0.7) * (0.6 + L.hemiK * 0.6);
        (scene.background as THREE.Color).copy(L.skyLow);
        fog.color.copy(L.skyLow).lerp(new THREE.Color('#d8d0c4'), 0.5);
      }
      if (!p.finale) finaleAt = 0;

      const sceneId = p.sceneId;
      if (sceneId !== openScene) {
        openScene = sceneId;
        if (sceneId) {
          const s = sceneById(sceneId);
          if (s) {
            // A circle opened from the list or the map cuts straight to it, on its floor.
            const f = sceneFraming(s);
            setFloor(f.floor);
            player = { ...player, x: f.x, z: f.z, heading: f.heading, speed: 0, y: 0, vy: 0 };
            consumed = sceneId;
          }
        }
      }

      // Move.
      const moving = !p.paused && !sceneId && !p.intro && !p.personId && !p.finale && !charlas.isOpen();
      const before = player.heading;
      if (moving) {
        const input = inputFrom(held);
        const ix = input.x + joy.x, iy = input.y + joy.y;
        const nitro = input.nitro || touchNitro.on;
        const factor = input.sprint || nitro ? 1 : 0.7;
        const jumping = input.jump || clock < jumpUntil;
        const next = stepPlayer({ ...player, speed: player.speed / factor }, { x: ix, y: iy, yaw, sprint: input.sprint, nitro, walk: false, jump: jumping, jumpSpeed: jumpSpeedFor(player.x, player.z, floor) }, dt * factor, solids, bounds);
        player = { ...player, x: next.x, z: next.z, heading: next.heading, speed: next.speed * factor, y: next.y, vy: next.vy, jumpHeld: next.jumpHeld };
        // People are solid, and nobody likes being run into on the first day of the sales.
        if (player.y < 1.2) {
          const bodies = city.bodies(floor);
          const free = (x: number, z: number) => x > bounds.minX + 0.4 && x < bounds.maxX - 0.4 && z > bounds.minZ + 0.4 && z < bounds.maxZ - 0.4
            && !solids.some(b => (b.top == null || player.y < b.top) && x > b.x0 - 0.35 && x < b.x1 + 0.35 && z > b.z0 - 0.35 && z < b.z1 + 0.35);
          const out = pushOut(player.x, player.z, bodies, free);
          player.x = out.x; player.z = out.z;
          const who: Npc | Mover | null = out.hit >= 0 ? bodies[out.hit].who : null;
          if (who && next.speed > 1.2 && mayYell(who, clock)) {
            const line = insultFor(who.body, who.seed);
            city.say(who, line.text, 3.2, true);
            shout(line, 1);
            setMood(who.person, 'furious');
            who.angryUntil = clock + 3.5;
            if (!angry.includes(who)) angry.push(who);
            if ('baseMood' in who && !who.seated) { who.heading = Math.atan2(player.x - who.x, player.z - who.z); who.person.root.rotation.y = who.heading; }
            player.speed *= 0.3;
          }
        }
        const wantFov = baseFov + (nitro && player.speed > 10 ? 10 : 0);
        if (Math.abs(wantFov - camera.fov) > 0.05) { camera.fov += (wantFov - camera.fov) * Math.min(1, dt * 6); camera.updateProjectionMatrix(); }
        if (clock - lastDrag > 1.2) yaw = followYaw(yaw, player.heading, player.speed, dt);
      } else { player.speed = 0; player.y = 0; player.vy = 0; }
      turn = dt > 0 ? angleBetween(before, player.heading) / dt : 0;

      // The escalators and the lift: step into the amber circle and you ride to the other floor.
      const lift = moving ? liftAt(player.x, player.z, floor) : null;
      if (lift && !liftSpent && player.y < 0.2) {
        setFloor(lift.to);
        player = { ...player, x: lift.arrive.x, z: lift.arrive.z, heading: lift.arrive.heading, speed: 0, y: 0, vy: 0 };
        yaw = lift.arrive.heading;
        liftSpent = true;
        setFade(f => f + 1);
        camera.position.set(player.x - Math.sin(yaw) * zoom, yOf(floor) + 2.2, player.z - Math.cos(yaw) * zoom);
      } else if (!liftAt(player.x, player.z, floor)) liftSpent = false;
      place();

      for (let i = angry.length - 1; i >= 0; i--) {
        const who = angry[i];
        if (clock < (who.angryUntil ?? 0)) continue;
        setMood(who.person, 'baseMood' in who ? who.baseMood : 'neutral');
        angry.splice(i, 1);
      }

      // Circles.
      const here = spotAt(player.x, player.z, floor);
      const circle = circleStep({ inside, still, spent: consumed }, here, sceneId, p.paused || p.intro || p.finale ? 1 : player.speed, dt);
      inside = circle.inside; still = circle.still; consumed = circle.spent;
      if (circle.open) p.onSpot(circle.open);
      nearPerson = null;
      if (!inside && !sceneId) {
        let best = 1.9;
        for (const n of city.npcs) {
          if (!n.talk || n.floor !== floor) continue;
          const d = Math.hypot(n.x - player.x, n.z - player.z);
          if (d < best) { best = d; nearPerson = n; }
        }
      }
      const near = inside ? `scene:${inside}` : nearPerson ? `person:${nearPerson.talk}` : '';
      if (near !== nearKey) { nearKey = near; p.onNear(inside ? { kind: 'scene', id: inside } : nearPerson ? { kind: 'person', id: nearPerson.talk! } : null); }
      charlas.update({ x: player.x, z: player.z, y: yOf(floor) }, dt, moving && !inside && !nearPerson);
      if (clock - poseAt > 0.2) {
        poseAt = clock;
        p.onPose({ x: player.x, z: player.z, heading: player.heading, floor, sector: sectorAt(player.x, player.z, floor)?.id ?? null });
      }

      // People: they glance at the mascot; the one he talks to turns and talks.
      for (const npc of city.npcs) {
        if (!npc.person.root.visible) continue;
        const isTalking = Boolean(sceneId && npc.scene === sceneId) || Boolean(p.personId && npc.talk === p.personId);
        if (isTalking) talkingNow.add(npc.person); else talkingNow.delete(npc.person);
        if (npc.floor !== floor) continue;
        const dx = player.x - npc.x, dz = player.z - npc.z;
        const d = Math.hypot(dx, dz);
        const facing = Math.atan2(dx, dz);
        if (isTalking && npc.main !== false && !SITTING.has(npc.person.pose) && !npc.seated && !npc.hanging && !FIXED.has(npc.person.pose)) {
          npc.heading += angleBetween(npc.heading, facing) * Math.min(1, dt * 4);
          npc.person.root.rotation.y = npc.heading;
        }
        npc.person.look = (d < 5 || isTalking) ? Math.max(-1.1, Math.min(1.1, angleBetween(npc.heading, facing))) : null;
        if (isTalking) npc.person.attention = 1;
      }
      city.animate(clock, dt, player.x, player.z, floor, camera);
      animateHero(hero, dt, player.speed > 0.2 ? player.speed : 0, turn, sceneId ? 'talk' : 'move', reduced);

      const base = yOf(floor);
      if (p.intro) {
        introAt += dt;
        const a = introAt * (reduced ? 0.02 : 0.06);
        // Half past nine on the street: the queue, the windows and the stone facade, to the right of the title card.
        const wide = camera.aspect > 1.2;
        camera.position.set((wide ? -12 : -6) + Math.sin(a) * 2.5, 2.4 + Math.sin(introAt * 0.25) * 0.2, 31 + Math.cos(a) * 1.0);
        camera.lookAt(wide ? 2 : -2, 5.2, 14);
      } else if (p.finale) {
        // Two o'clock under the dome: the camera turns slowly in the atrium and looks up at the stained glass.
        finaleAt += dt;
        const a = finaleAt * (reduced ? 0.01 : 0.04);
        desired.set(Math.sin(a) * 4.2, 1.8, 8 + Math.cos(a) * 1.2);
        if (camera.position.distanceTo(desired) > 10) camera.position.copy(desired);
        camera.position.lerp(desired, 1 - Math.exp(-dt * 2));
        look.lerp(temp.set(0, 9, -1), 1 - Math.exp(-dt * 1.5));
        camera.lookAt(look);
      } else if (sceneId) {
        const s = sceneById(sceneId)!;
        const mid = temp.set((player.x + s.npc.x) / 2, base + (s.npc.y ?? 0) * 0.5 + 1.35, (player.z + s.npc.z) / 2);
        const side = Math.atan2(s.npc.x - player.x, s.npc.z - player.z) + Math.PI / 2;
        const dist = Math.max(2.6, Math.hypot(s.npc.x - player.x, s.npc.z - player.z) * 0.9 + 1.2);
        let cx = mid.x + Math.sin(side) * dist, cz = mid.z + Math.cos(side) * dist;
        if (clearArm(mid.x, mid.z, cx, cz) < 0.8) { cx = mid.x - Math.sin(side) * dist; cz = mid.z - Math.cos(side) * dist; }
        const k = clearArm(mid.x, mid.z, cx, cz);
        desired.set(mid.x + (cx - mid.x) * k, base + Math.min(ceilingAt(mid.x, mid.z, floor) - 0.4, 1.95), mid.z + (cz - mid.z) * k);
        if (camera.position.distanceTo(desired) > 10) { camera.position.copy(desired); look.copy(mid); }
        camera.position.lerp(desired, 1 - Math.exp(-dt * 3));
        look.lerp(mid, 1 - Math.exp(-dt * 4));
        camera.lookAt(look);
      } else {
        const dist = zoom;
        const cx = player.x - Math.sin(yaw) * Math.cos(pitch) * dist;
        const cz = player.z - Math.cos(yaw) * Math.cos(pitch) * dist;
        const k = clearArm(player.x, player.z, cx, cz);
        const ceiling = ceilingAt(player.x, player.z, floor);
        desired.set(player.x + (cx - player.x) * k, base + Math.max(0.6, Math.min(ceiling - 0.3, 1.55 + Math.sin(pitch) * dist * Math.max(0.55, k))), player.z + (cz - player.z) * k);
        if (camera.position.distanceTo(desired) > 14) camera.position.copy(desired);
        camera.position.lerp(desired, 1 - Math.exp(-dt * 10));
        look.set(player.x, base + 1.3 + (player.y || 0) * 0.5, player.z);
        camera.lookAt(look);
      }
      if (composer) composer.render(); else renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(touchTimer);
      observer.disconnect();
      charlas.dispose();
      enableRealPeople(false);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      canvasEl.removeEventListener('pointerdown', onDown);
      canvasEl.removeEventListener('pointermove', onMove);
      canvasEl.removeEventListener('pointerup', onUp);
      canvasEl.removeEventListener('pointercancel', onUp);
      canvasEl.removeEventListener('wheel', onWheel);
      scene.traverse(o => {
        (o as THREE.DirectionalLight).shadow?.dispose();
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        for (const x of Array.isArray(mat) ? mat : mat ? [mat] : []) {
          for (const value of Object.values(x)) if ((value as THREE.Texture | null)?.isTexture) (value as THREE.Texture).dispose();
          x.dispose();
        }
      });
      for (const pass of composer?.passes ?? []) pass.dispose();
      composer?.dispose();
      envTarget.dispose();
      disposeEnv();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      api.current = null;
    };
  }, []);

  const joyDown = (event: ReactPointerEvent<HTMLDivElement>) => { joyPointer.current = event.pointerId; event.currentTarget.setPointerCapture(event.pointerId); joyMove(event); };
  const joyMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (joyPointer.current !== event.pointerId || !api.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    let x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    let y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }
    api.current.joy.x = x; api.current.joy.y = -y;
    if (knob.current) knob.current.style.transform = `translate(${x * 34}px, ${y * 34}px)`;
  };
  const joyUp = () => { joyPointer.current = null; if (api.current) { api.current.joy.x = 0; api.current.joy.y = 0; } if (knob.current) knob.current.style.transform = 'translate(0, 0)'; };
  const nitroOn = () => { if (api.current) api.current.nitro.on = true; };
  const nitroOff = () => { if (api.current) api.current.nitro.on = false; };
  const free = !props.sceneId && !props.intro && !props.finale;

  return <div className="rb-world">
    <div className="rb-canvas" ref={mount} />
    {fade > 0 && <div key={fade} className="rb-fade" aria-hidden="true" />}
    {touch && free && <div className="rb-joy" onPointerDown={joyDown} onPointerMove={joyMove} onPointerUp={joyUp} onPointerCancel={joyUp} aria-hidden="true"><span ref={knob} /></div>}
    {touch && free && <div className="rb-touch-actions">
      <button type="button" aria-label="Hablar o usar" onPointerDown={() => api.current?.interact()}>◎<small>Usar</small></button>
      <button type="button" aria-label="Saltar" onPointerDown={() => api.current?.jump()}>↑<small>Saltar</small></button>
      <button type="button" aria-label="Nitro: mantén pulsado para correr muy rápido" onPointerDown={nitroOn} onPointerUp={nitroOff} onPointerCancel={nitroOff} onPointerLeave={nitroOff}>»<small>Nitro</small></button>
    </div>}
  </div>;
}
