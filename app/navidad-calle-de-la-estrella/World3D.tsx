'use client';

// Nochebuena en la Calle de la Estrella · the 3D runtime: renderer, camera,
// controls and the SpanishCue mascot on the night of 24 December 2026, on a
// street whose even side is a snowy winter and whose odd side is a summer
// night. The lesson (NavidadGame.tsx) owns the state; this component reports circles, the
// people you walk up to and where the player is, and follows its props. Realistic on computers (photographic surfaces, HDRI light,
// people with real bodies); phones stay light, and ?real=0 turns it off.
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
import { BOUNDS, LANDMARKS, SPAWN, cameraBlockers, ceilingAt, circleStep, jumpSpeedFor, sceneById, sceneFraming, sectorAt, solidsFor, spotAt } from './layout.mjs';
import { buildNavidad, talking as talkingNow, type Navidad, type Npc, type Mover } from './navidad3d';
import { createBumpClock, pushOut } from '../escucha-3d/bump.mjs';
import { insultFor, shout } from '../escucha-3d/shout';
import { setMood } from '../noche-abierta/people3d';
import { enableRealPeople } from '../mundo-real/persona';
import { createRealComposer, loadEnvironment } from '../mundo-real/real3d';
import { createCharlas } from '../charlas-3d/charlas3d';

export type Pose = { x: number; z: number; heading: number; sector: string | null };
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
  onFail: () => void;
  /** Every firework burst, with its brightness (the lesson plays the boom). */
  onBoom?: (k: number) => void;
  /** The night: 0 dusk at six, 1 deep night before midnight, 2 midnight (the Star, the toast, the fireworks). */
  sky: number;
};

type Api = { joy: { x: number; y: number }; held: Set<string>; clear: () => void; interact: () => void; jump: () => void; nitro: { on: boolean } };
const SITTING = new Set(['sit', 'lean', 'lie', 'sleep']);

export default function World3D(props: WorldProps) {
  const live = useRef(props);
  useEffect(() => { live.current = props; });
  const mount = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLSpanElement>(null);
  const joyPointer = useRef<number | null>(null);
  const api = useRef<Api | null>(null);
  const [touch, setTouch] = useState(false);

  useEffect(() => { if (props.paused || props.sceneId) api.current?.clear(); }, [props.paused, props.sceneId]);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    const low = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 760;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Realistic mode (photographic surfaces, HDRI light, people with real bodies): on for computers,
    // off on phones and with ?real=0; ?real=ao adds screen-space occlusion, as in HR Crisis.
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
    renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.enabled = !low;
    renderer.shadowMap.type = real ? THREE.VSMShadowMap : THREE.PCFSoftShadowMap;
    renderer.domElement.tabIndex = 0;
    renderer.domElement.setAttribute('aria-label', 'La Calle de la Estrella en 3D, la Nochebuena de 2026: la acera par nevada, la impar en una noche de verano. Flechas o WASD para caminar, arrastra para mirar, E para hablar, espacio para saltar, N para el nitro.');
    host.appendChild(renderer.domElement);
    // If the browser takes the GPU away (too many tabs, screen recording, a driver reset) and does not
    // give it back within a few seconds, fall back to the 2D class instead of a dark empty canvas.
    let lostTimer = 0;
    renderer.domElement.addEventListener('webglcontextlost', event => { event.preventDefault(); window.clearTimeout(lostTimer); lostTimer = window.setTimeout(() => { if (renderer.domElement.isConnected) live.current.onFail(); }, 3000); });
    renderer.domElement.addEventListener('webglcontextrestored', () => window.clearTimeout(lostTimer));

    const scene = skipHiddenMatrices(new THREE.Scene());
    scene.background = new THREE.Color('#141a30');
    scene.fog = new THREE.Fog('#1b2340', 40, 260);
    const camera = new THREE.PerspectiveCamera(58, 1, 0.08, 1200);
    let building: Navidad;
    let hero: ReturnType<typeof createHero>;
    // Realistic mode gives every picker a real body (skin, hair, clothes) that follows the same poses.
    enableRealPeople(real || (low && realParam !== '0'), undefined, low);
    try { building = buildNavidad(scene, { low, shadows: !low, real }); hero = createHero(!low); putMascot(hero, !low); }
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
    scene.environmentIntensity = 0.12;
    let disposeEnv = () => {};
    let disposed = false;
    if (real) void loadEnvironment(renderer, scene, 'canary_wharf_512.hdr', 0.14).then(d => { if (disposed) d(); else disposeEnv = d; });
    // Night: a blue moonlit sky above and the warm glow of the street lights below.
    const hemiBase = real ? 0.26 : 0.62;
    const hemi = new THREE.HemisphereLight('#8a9ccc', '#5a3f2c', hemiBase);
    scene.add(hemi);
    // The moon follows the mascot so he and the people near him cast soft shadows.
    const sunBase = real ? 0.42 : 0.6;
    const key = new THREE.DirectionalLight('#c8d6ff', sunBase);
    key.castShadow = !low;
    key.shadow.mapSize.set(real ? 2048 : 1024, real ? 2048 : 1024);
    Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 40 });
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.03;
    if (real) { key.shadow.radius = 4; key.shadow.blurSamples = 10; }
    scene.add(key, key.target);
    // A soft warm fill that walks with the mascot, like the glow of the windows around him, so he never turns into a black shape at night.
    // Phones only: computers already have the real street-lamp lights around him.
    const fill = new THREE.PointLight('#ffd6a8', 4, 7, 1.6);
    if (low) scene.add(fill);

    let composer: EffectComposer | null = null;
    if (!low) {
      if (realAo) composer = createRealComposer(renderer, scene, camera, host.clientWidth || 1, host.clientHeight || 1).composer;
      else {
        composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));
        // A soft glow on the bulbs, the windows and the Star: only the brightest pixels bloom.
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(host.clientWidth || 1, host.clientHeight || 1), 0.4, 0.45, 0.98));
        composer.addPass(new OutputPass());
      }
    }
    exposeForQa({ renderer, scene, camera, composer });

    // ------------------------------------------------------------ state
    const solids = solidsFor() as { x0: number; x1: number; z0: number; z1: number; top?: number }[];
    const walls = cameraBlockers();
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
    let openScene: string | null = null;
    let nearPerson: Npc | null = null;
    const mayYell = createBumpClock();
    const angry: (Npc | Mover)[] = [];
    let introAt = 0;
    let doneKey = '';
    let moodKey = '';
    let skyKey = -1;
    const look = new THREE.Vector3();
    const desired = new THREE.Vector3();
    const temp = new THREE.Vector3();
    building.onBoom(k => live.current.onBoom?.(k));

    function place() {
      hero.root.position.set(player.x, player.y || 0, player.z);
      hero.root.rotation.y = player.heading;
      key.position.set(player.x + 9, 13, player.z + 7);
      key.target.position.set(player.x, 0, player.z);
      fill.position.set(player.x - Math.sin(yaw) * 2.2, 2.4, player.z - Math.cos(yaw) * 2.2);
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
      (window as unknown as { __lv3d?: unknown }).__lv3d = {
        place: (x: number, z: number, heading = 0) => { player = { ...player, x, z, heading, speed: 0, y: 0, vy: 0 }; yaw = heading; },
        where: () => ({ x: player.x, z: player.z, y: player.y }),
        look: (y: number, p: number, d: number) => { yaw = y; pitch = p; zoom = d; lastDrag = clock + 1000; },
        sky: (k: number) => building.setSky(k),
        scene,
      };
    }
    api.current = { joy, held, clear, interact, jump, nitro: touchNitro };

    // Everyone without a story of their own, and the landmarks, have a conversation circle.
    const charlas = createCharlas({
      parent: scene, host: host.parentElement ?? host, world: 'navidad', level: () => live.current.level,
      people: function* () {
        for (const n of building.npcs) if (n.key) yield { key: n.key, x: n.x, z: n.z };
        for (const m of building.movers) yield { key: m.key, x: m.x, z: m.z };
      },
      places: LANDMARKS,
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
      pitch = Math.min(0.75, Math.max(0.02, pitch + dy * 0.004));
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
      // Half pace behind the title card or a panel, and while the mascot stands still (most of a class is talk).
      if (!pace(now, live.current.intro || live.current.paused || (player.speed < 0.05 && !player.y && clock - lastDrag > 1.5))) return;
      const dt = Math.min(0.05, previous ? (now - previous) / 1000 : 0.016);
      previous = now;
      clock += dt;
      const p = live.current;

      // Circles that are done turn grey and lose their gem.
      const dk = p.done.join();
      if (dk !== doneKey) {
        doneKey = dk;
        for (const spot of building.spots) {
          const isDone = p.done.includes(spot.id);
          spot.material.color.set(isDone ? '#8fa0a8' : '#ffffff');
          spot.material.opacity = isDone ? 0.45 : 0.95;
          spot.gem.visible = !isDone;
        }
      }
      const mk = `${p.sceneId}:${p.mood}`;
      if (mk !== moodKey) { moodKey = mk; building.setSceneMood(p.sceneId, p.mood); }
      if (p.sky !== skyKey) { skyKey = p.sky; building.setSky(p.sky); }
      // Dusk deepens into night; at midnight the Star and the fireworks light the street again.
      const night = Math.min(1, Math.max(0, p.sky));
      const midnight = p.sky >= 2 ? 1 : 0;
      const wantHemi = hemiBase * (1.25 - night * 0.35 + midnight * 0.3);
      const wantSun = sunBase * (1.2 - night * 0.3 + midnight * 0.2);
      hemi.intensity += (wantHemi - hemi.intensity) * Math.min(1, dt * 2);
      key.intensity += (wantSun - key.intensity) * Math.min(1, dt * 2);

      const sceneId = p.sceneId;
      if (sceneId !== openScene) {
        openScene = sceneId;
        if (sceneId) {
          const s = sceneById(sceneId);
          if (s) {
            // A circle opened from the list or the map cuts straight to it.
            const f = sceneFraming(s);
            player = { ...player, x: f.x, z: f.z, heading: f.heading, speed: 0, y: 0, vy: 0 };
            consumed = sceneId;
          }
        }
      }

      // Move.
      const moving = !p.paused && !sceneId && !p.intro && !p.personId && !charlas.isOpen();
      const before = player.heading;
      if (moving) {
        const input = inputFrom(held);
        const ix = input.x + joy.x, iy = input.y + joy.y;
        // Shift runs and N is the nitro; Space jumps (short under a low ceiling).
        const nitro = input.nitro || touchNitro.on;
        const factor = input.sprint || nitro ? 1 : 0.7;
        const jumping = input.jump || clock < jumpUntil;
        const next = stepPlayer({ ...player, speed: player.speed / factor }, { x: ix, y: iy, yaw, sprint: input.sprint, nitro, walk: false, jump: jumping, jumpSpeed: jumpSpeedFor(player.x, player.z) }, dt * factor, solids, BOUNDS);
        player = { ...player, x: next.x, z: next.z, heading: next.heading, speed: next.speed * factor, y: next.y, vy: next.vy, jumpHeld: next.jumpHeld };
        // People are solid, and nobody likes being run into with a full box of
        // grapes: whoever you crash into turns, glares and yells at you.
        if (player.y < 1.2) {
          const bodies = building.bodies();
          const free = (x: number, z: number) => x > BOUNDS.minX + 0.4 && x < BOUNDS.maxX - 0.4 && z > BOUNDS.minZ + 0.4 && z < BOUNDS.maxZ - 0.4
            && !solids.some(b => (b.top == null || player.y < b.top) && x > b.x0 - 0.35 && x < b.x1 + 0.35 && z > b.z0 - 0.35 && z < b.z1 + 0.35);
          const out = pushOut(player.x, player.z, bodies, free);
          player.x = out.x; player.z = out.z;
          const who: Npc | Mover | null = out.hit >= 0 ? bodies[out.hit].who : null;
          if (who && next.speed > 1.2 && mayYell(who, clock)) {
            const line = insultFor(who.body, who.seed);
            building.say(who, line.text, 3.2, true);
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
      place();

      for (let i = angry.length - 1; i >= 0; i--) {
        const who = angry[i];
        if (clock < (who.angryUntil ?? 0)) continue;
        setMood(who.person, 'baseMood' in who ? who.baseMood : 'neutral');
        angry.splice(i, 1);
      }

      // Circles.
      const here = spotAt(player.x, player.z);
      const circle = circleStep({ inside, still, spent: consumed }, here, sceneId, p.paused || p.intro ? 1 : player.speed, dt);
      inside = circle.inside; still = circle.still; consumed = circle.spent;
      if (circle.open) p.onSpot(circle.open);
      // Anyone with a story within reach can be talked to (E).
      nearPerson = null;
      if (!inside && !sceneId) {
        let best = 1.9;
        for (const n of building.npcs) {
          if (!n.talk) continue;
          const d = Math.hypot(n.x - player.x, n.z - player.z);
          if (d < best) { best = d; nearPerson = n; }
        }
      }
      const near = inside ? `scene:${inside}` : nearPerson ? `person:${nearPerson.talk}` : '';
      if (near !== nearKey) { nearKey = near; p.onNear(inside ? { kind: 'scene', id: inside } : nearPerson ? { kind: 'person', id: nearPerson.talk! } : null); }
      charlas.update(player, dt, moving && !inside && !nearPerson);
      if (clock - poseAt > 0.2) {
        poseAt = clock;
        p.onPose({ x: player.x, z: player.z, heading: player.heading, sector: sectorAt(player.x, player.z)?.id ?? null });
      }

      // People: they glance at the mascot; the one he talks to turns and talks.
      for (const npc of building.npcs) {
        if (!npc.person.root.visible) continue;
        const isTalking = Boolean(sceneId && npc.scene === sceneId && npc.main) || Boolean(p.personId && npc.talk === p.personId);
        if (isTalking) talkingNow.add(npc.person); else talkingNow.delete(npc.person);
        const dx = player.x - npc.x, dz = player.z - npc.z;
        const d = Math.hypot(dx, dz);
        const facing = Math.atan2(dx, dz);
        if (isTalking && !SITTING.has(npc.person.pose) && !npc.seated) {
          npc.heading += angleBetween(npc.heading, facing) * Math.min(1, dt * 4);
          npc.person.root.rotation.y = npc.heading;
        }
        npc.person.look = (d < 5 || isTalking) ? Math.max(-1.1, Math.min(1.1, angleBetween(npc.heading, facing))) : null;
        if (isTalking) npc.person.attention = 1;
      }
      building.animate(clock, dt, player.x, player.z, camera);
      animateHero(hero, dt, player.speed > 0.2 ? player.speed : 0, turn, sceneId ? 'talk' : 'move', reduced);

      // Camera: under a roof it stays low; outside it rises a little.
      if (p.intro) {
        introAt += dt;
        const a = introAt * (reduced ? 0.02 : 0.06);
        // The whole street from its entrance: snow on the left, summer on the right, the Star at the end.
        const wide = camera.aspect > 1.2;
        camera.position.set((wide ? -3 : -1) + Math.sin(a) * 2.5, 4.2 + Math.sin(introAt * 0.25) * 0.2, 60 + Math.cos(a) * 1.0);
        camera.lookAt(wide ? 3 : 0, 4.5, 0);
      } else if (sceneId) {
        const s = sceneById(sceneId)!;
        const mid = temp.set((player.x + s.npc.x) / 2, (s.npc.y ?? 0) * 0.5 + 1.35, (player.z + s.npc.z) / 2);
        const side = Math.atan2(s.npc.x - player.x, s.npc.z - player.z) + Math.PI / 2;
        const dist = Math.max(2.6, Math.hypot(s.npc.x - player.x, s.npc.z - player.z) * 0.9 + 1.2);
        let cx = mid.x + Math.sin(side) * dist, cz = mid.z + Math.cos(side) * dist;
        if (clearArm(mid.x, mid.z, cx, cz) < 0.8) { cx = mid.x - Math.sin(side) * dist; cz = mid.z - Math.cos(side) * dist; }
        const k = clearArm(mid.x, mid.z, cx, cz);
        desired.set(mid.x + (cx - mid.x) * k, Math.min(ceilingAt(mid.x, mid.z) - 0.4, 1.95), mid.z + (cz - mid.z) * k);
        if (camera.position.distanceTo(desired) > 10) { camera.position.copy(desired); look.copy(mid); }
        camera.position.lerp(desired, 1 - Math.exp(-dt * 3));
        look.lerp(mid, 1 - Math.exp(-dt * 4));
        camera.lookAt(look);
      } else {
        const dist = zoom;
        const cx = player.x - Math.sin(yaw) * Math.cos(pitch) * dist;
        const cz = player.z - Math.cos(yaw) * Math.cos(pitch) * dist;
        const k = clearArm(player.x, player.z, cx, cz);
        const ceiling = ceilingAt(player.x, player.z);
        desired.set(player.x + (cx - player.x) * k, Math.min(ceiling - 0.3, 1.55 + Math.sin(pitch) * dist * Math.max(0.55, k)), player.z + (cz - player.z) * k);
        if (camera.position.distanceTo(desired) > 14) camera.position.copy(desired);
        camera.position.lerp(desired, 1 - Math.exp(-dt * 10));
        look.set(player.x, 1.3 + (player.y || 0) * 0.5, player.z);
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

  return <div className="nb-world">
    <div className="nb-canvas" ref={mount} />
    {touch && !props.sceneId && !props.intro && <div className="nb-joy" onPointerDown={joyDown} onPointerMove={joyMove} onPointerUp={joyUp} onPointerCancel={joyUp} aria-hidden="true"><span ref={knob} /></div>}
    {touch && !props.sceneId && !props.intro && <div className="nb-touch-actions">
      <button type="button" aria-label="Hablar o usar" onPointerDown={() => api.current?.interact()}>◎<small>Usar</small></button>
      <button type="button" aria-label="Saltar" onPointerDown={() => api.current?.jump()}>↑<small>Saltar</small></button>
      <button type="button" aria-label="Nitro: mantén pulsado para correr muy rápido" onPointerDown={nitroOn} onPointerUp={nitroOff} onPointerCancel={nitroOff} onPointerLeave={nitroOff}>»<small>Nitro</small></button>
    </div>}
  </div>;
}
