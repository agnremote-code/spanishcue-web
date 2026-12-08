// Escenas (2026-12-01): the illustrated backdrops of the redesigned classic
// classes. Each theme is a flat, modern illustration drawn in SVG (no photos,
// no screenshots) that sits behind the hero and the topic stage. Colours come
// from the theme tokens in escenas.css, so one drawing works in every size.
export const ESCENAS = ['arcade', 'fiesta', 'atardecer', 'reino', 'pop', 'cine', 'parque', 'noche', 'gimnasio', 'ciudad'] as const;
export type EscenaId = (typeof ESCENAS)[number];

function Arcade() {
  return <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="es-ar-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120a33" /><stop offset=".62" stopColor="#3b1170" /><stop offset="1" stopColor="#ff4fa3" /></linearGradient>
      <linearGradient id="es-ar-sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd84d" /><stop offset="1" stopColor="#ff4f8b" /></linearGradient>
    </defs>
    <rect width="1600" height="900" fill="url(#es-ar-sky)" />
    <g fill="#fff" opacity=".8">{[[120, 90], [300, 160], [520, 60], [760, 130], [980, 70], [1210, 150], [1450, 80], [1380, 230], [210, 260], [660, 240]].map(([x, y], i) => <rect key={i} x={x} y={y} width={i % 3 ? 4 : 7} height={i % 3 ? 4 : 7} />)}</g>
    <circle cx="800" cy="560" r="220" fill="url(#es-ar-sun)" />
    <g fill="#3b1170">{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x="560" y={500 + i * 26} width="480" height={6 + i * 2} />)}</g>
    <path d="M0 560 L240 470 L420 540 L600 450 L800 560 L1000 440 L1200 530 L1380 460 L1600 560 V900 H0Z" fill="#24104f" />
    <rect y="600" width="1600" height="300" fill="#1a0b3d" />
    <g stroke="#ff4fd8" strokeWidth="2" opacity=".75">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={`h${i}`} x1="0" x2="1600" y1={600 + i * i * 6 + i * 10} y2={600 + i * i * 6 + i * 10} />)}
      {Array.from({ length: 17 }, (_, i) => <line key={`v${i}`} x1={800 + (i - 8) * 30} y1="600" x2={800 + (i - 8) * 260} y2="900" />)}
    </g>
    <g fill="#ff6bd6" transform="translate(-90 -150)"><path d="M150 380h20v-20h20v20h20v-20h20v20h20v40h-20v20h-20v-20h-20v20h-20v-20h-20z" /><rect x="170" y="440" width="20" height="20" /><rect x="230" y="440" width="20" height="20" /></g>
    <g fill="#ffb03b" transform="translate(70 -160)"><path d="M1380 360h60v20h20v60h-20v20h-20v-20h-20v20h-20v-20h-20v-60h20z" /><rect x="1395" y="390" width="12" height="12" fill="#1a0b3d" /><rect x="1425" y="390" width="12" height="12" fill="#1a0b3d" /></g>
  </svg>;
}

function Fiesta() {
  const colors = ['#ff5a5f', '#ffb400', '#00a699', '#7b61ff', '#ff7eb3', '#2bb3ff'];
  return <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1600" height="900" fill="#fff3e2" />
    <circle cx="1350" cy="720" r="320" fill="#ffe0c2" />
    <circle cx="180" cy="820" r="240" fill="#ffd9e4" />
    {[0, 1].map((row) => <g key={row}>
      <path d={`M-20 ${40 + row * 120} Q800 ${150 + row * 120} 1620 ${40 + row * 120}`} fill="none" stroke="#5b3a29" strokeWidth="3" />
      {Array.from({ length: 14 }, (_, i) => {
        const x = -10 + i * 120 + row * 60; const t = (x + 20) / 1640; const y = 40 + row * 120 + 4 * 110 * t * (1 - t);
        return <path key={i} d={`M${x} ${y} h92 v62 l-14 14 l-16 -12 l-16 12 l-16 -12 l-16 12 l-14 -14 z`} fill={colors[(i + row * 2) % colors.length]} opacity=".95" />;
      })}
    </g>)}
    <g>{Array.from({ length: 40 }, (_, i) => <rect key={i} x={(i * 397) % 1600} y={300 + ((i * 211) % 560)} width="14" height="6" rx="3" fill={colors[i % colors.length]} transform={`rotate(${(i * 47) % 180} ${(i * 397) % 1600} ${300 + ((i * 211) % 560)})`} opacity=".7" />)}</g>
  </svg>;
}

function Atardecer() {
  return <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="es-at-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb38a" /><stop offset=".45" stopColor="#ff7f87" /><stop offset="1" stopColor="#8a5bd6" /></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#es-at-sky)" />
    <circle cx="1120" cy="430" r="170" fill="#ffe7a8" />
    <g fill="#fff" opacity=".45"><ellipse cx="300" cy="170" rx="160" ry="26" /><ellipse cx="420" cy="200" rx="120" ry="20" /><ellipse cx="1300" cy="140" rx="180" ry="24" /></g>
    <path d="M0 610 C220 540 420 580 640 560 C900 535 1100 600 1600 540 V900 H0Z" fill="#c45d9c" />
    <path d="M0 700 C300 640 520 700 820 670 C1100 640 1300 700 1600 660 V900 H0Z" fill="#7d3f9b" />
    <path d="M0 790 C340 750 700 800 1000 770 C1250 745 1420 790 1600 770 V900 H0Z" fill="#4a2a78" />
    <g fill="#3a1f60">
      <path d="M210 790 C214 700 220 640 236 590 L244 592 C232 650 228 710 226 790Z" />
      <path d="M240 590 C200 560 160 560 120 580 C170 570 205 585 236 600Z M240 590 C270 550 320 540 360 556 C310 556 275 572 246 600Z M240 590 C230 540 200 510 160 500 C200 520 222 548 234 596Z M240 590 C270 530 300 510 340 508 C300 528 272 556 246 598Z" />
    </g>
    <g stroke="#ffd2a1" strokeWidth="3" fill="none" opacity=".8"><path d="M520 300 l18 -10 l18 10" /><path d="M590 260 l14 -8 l14 8" /></g>
  </svg>;
}

function Reino() {
  return <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="es-re-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c3f6e" /><stop offset=".6" stopColor="#4f7fb0" /><stop offset="1" stopColor="#f2c48d" /></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#es-re-sky)" />
    <circle cx="300" cy="200" r="70" fill="#fff4cf" opacity=".9" />
    <g fill="#fff" opacity=".7">{[[520, 120], [700, 80], [900, 150], [1100, 90], [1350, 160], [160, 90]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" />)}</g>
    <path d="M0 620 C200 520 380 560 560 520 C760 470 980 560 1200 500 C1380 450 1500 520 1600 500 V900 H0Z" fill="#2f6b52" />
    <g fill="#24543f">
      <rect x="1080" y="330" width="60" height="220" /><path d="M1070 330 L1110 250 L1150 330Z" fill="#c2405a" />
      <rect x="1150" y="400" width="140" height="150" /><rect x="1290" y="360" width="50" height="190" /><path d="M1282 360 L1315 290 L1348 360Z" fill="#c2405a" />
      <rect x="1196" y="470" width="44" height="80" rx="22" fill="#f2c48d" />
    </g>
    <path d="M0 720 C260 660 520 720 800 690 C1080 660 1320 720 1600 690 V900 H0Z" fill="#1f4d3a" />
    <g fill="#153a2b">{[80, 170, 260, 1420, 1500].map((x, i) => <path key={i} d={`M${x} 760 L${x + 40} 640 L${x + 80} 760Z`} />)}</g>
    <path d="M0 820 C400 790 800 840 1600 800 V900 H0Z" fill="#11301f" />
  </svg>;
}

function Pop() {
  return <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1600" height="900" fill="#fff7d6" />
    <circle cx="1400" cy="160" r="190" fill="#ff8a65" />
    <rect x="-60" y="620" width="420" height="420" rx="60" fill="#5ec2ff" transform="rotate(-12 150 830)" />
    <path d="M1180 700 l120 -200 l120 200z" fill="#ffd23f" />
    <path d="M60 140 q40 -40 80 0 t80 0 t80 0 t80 0" fill="none" stroke="#7b61ff" strokeWidth="14" strokeLinecap="round" />
    <path d="M1100 820 q40 -40 80 0 t80 0 t80 0" fill="none" stroke="#ff5aa5" strokeWidth="14" strokeLinecap="round" />
    <g fill="#1d1d3b">{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={560 + (i % 6) * 28} cy={760 + Math.floor(i / 6) * 28} r="5" />)}</g>
    <circle cx="420" cy="380" r="26" fill="none" stroke="#00b894" strokeWidth="10" />
    <path d="M1460 470 h60 m-30 -30 v60" stroke="#1d1d3b" strokeWidth="10" strokeLinecap="round" />
  </svg>;
}

function Cine() {
  return <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <radialGradient id="es-ci-spot" cx=".5" cy=".55" r=".5"><stop offset="0" stopColor="#ffe9b0" stopOpacity=".55" /><stop offset="1" stopColor="#ffe9b0" stopOpacity="0" /></radialGradient>
      <linearGradient id="es-ci-cur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6d0f24" /><stop offset=".5" stopColor="#b3203f" /><stop offset="1" stopColor="#6d0f24" /></linearGradient>
    </defs>
    <rect width="1600" height="900" fill="#2a0b18" />
    <ellipse cx="800" cy="520" rx="640" ry="420" fill="url(#es-ci-spot)" />
    {[0, 1].map((side) => <g key={side} transform={side ? 'translate(1600 0) scale(-1 1)' : undefined}>
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${i * 64} 0 h64 C${i * 64 + 70} 300 ${i * 64 + 20 + i * 18} 600 ${i * 64 + 40 + i * 22} 900 h-64 C${i * 64 - 10 + i * 18} 600 ${i * 64 + 6} 300 ${i * 64} 0Z`} fill="url(#es-ci-cur)" />)}
    </g>)}
    <path d="M0 0 H1600 V90 C1400 140 1200 110 1000 140 C900 150 700 150 600 140 C400 110 200 140 0 90Z" fill="#8d1630" />
    <path d="M0 90 C200 140 400 110 600 140 C700 150 900 150 1000 140 C1200 110 1400 140 1600 90" fill="none" stroke="#f0c45a" strokeWidth="6" />
    <rect y="800" width="1600" height="100" fill="#1a0610" />
    <g fill="#f0c45a">{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={60 + i * 100} cy="812" r="6" />)}</g>
  </svg>;
}

// Parque (2026-12-03): a sunny city park, round trees, a bench, a ball, a kite and
// wild flowers in the grass (the paw prints left with the pets theme, 2026-12-08).
function Parque() {
  const flower = (x: number, y: number, c: string, k: number) => <g key={k} transform={`translate(${x} ${y})`}>
    {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={9 * Math.cos(a * Math.PI / 180)} cy={9 * Math.sin(a * Math.PI / 180)} r="6" fill={c} />)}<circle r="5" fill="#ffd84a" />
  </g>;
  return <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="es-pa-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cd3ff" /><stop offset=".7" stopColor="#c9f0ff" /><stop offset="1" stopColor="#eafbe6" /></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#es-pa-sky)" />
    <circle cx="1380" cy="150" r="90" fill="#ffd84a" /><circle cx="1380" cy="150" r="128" fill="#ffd84a" opacity=".25" />
    <g fill="#fff" opacity=".9"><ellipse cx="260" cy="130" rx="110" ry="34" /><ellipse cx="330" cy="108" rx="70" ry="40" /><ellipse cx="960" cy="90" rx="120" ry="30" /><ellipse cx="1030" cy="70" rx="64" ry="34" /></g>
    <g><path d="M1120 260 l46 -60 l46 60 l-46 60z" fill="#ff6b6b" /><path d="M1166 200 v120 M1120 260 h92" stroke="#fff" strokeWidth="3" /><path d="M1166 320 C1150 400 1200 460 1170 560" fill="none" stroke="#5b6b7a" strokeWidth="2" /></g>
    <path d="M0 560 C260 500 520 540 800 520 C1080 500 1340 540 1600 510 V900 H0Z" fill="#8fd694" />
    <path d="M0 650 C320 600 640 660 960 630 C1240 605 1420 640 1600 620 V900 H0Z" fill="#5cc27a" />
    {[[180, 520, 70], [330, 500, 54], [1270, 500, 80], [1460, 520, 60]].map(([x, y, r], i) => <g key={i}><rect x={x - 9} y={y} width="18" height={r * 1.4} rx="6" fill="#8a5a3c" /><circle cx={x} cy={y - r * 0.2} r={r} fill={i % 2 ? '#3fae63' : '#2f9a55'} /><circle cx={x - r * 0.35} cy={y - r * 0.5} r={r * 0.45} fill="#5cc27a" opacity=".55" /></g>)}
    <g transform="translate(560 600)"><rect x="0" y="0" width="220" height="16" rx="6" fill="#c46b3c" /><rect x="0" y="-36" width="220" height="14" rx="6" fill="#c46b3c" /><rect x="18" y="16" width="12" height="44" fill="#5b3a29" /><rect x="190" y="16" width="12" height="44" fill="#5b3a29" /></g>
    <g transform="translate(1530 860)"><circle r="34" fill="#ffb400" /><path d="M-34 0 C-12 -16 12 16 34 0 M0 -34 C-14 -10 14 10 0 34" stroke="#fff" strokeWidth="5" fill="none" /></g>
    <path d="M0 790 C400 760 800 810 1600 770 V900 H0Z" fill="#3fae63" />
    {([[80, 860, '#fff'], [190, 820, '#ff8fab'], [300, 850, '#fff'], [420, 800, '#ffb3c6'], [880, 845, '#fff'], [990, 800, '#ff8fab'], [1110, 835, '#fff']] as const).map(([x, y, c], i) => flower(x, y, c, i))}
  </svg>;
}

// Noche (2026-12-03, Dormir es un lujo): a quiet night over the rooftops, a big
// crescent moon, soft clouds, stars and a few windows still lit.
function Noche() {
  return <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="es-no-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f1240" /><stop offset=".6" stopColor="#2b2f7a" /><stop offset="1" stopColor="#6b5bb8" /></linearGradient>
      <radialGradient id="es-no-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff3c4" stopOpacity=".45" /><stop offset="1" stopColor="#fff3c4" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width="1600" height="900" fill="url(#es-no-sky)" />
    <g fill="#fff">{Array.from({ length: 46 }, (_, i) => <circle key={i} cx={(i * 337) % 1600} cy={(i * 151) % 520} r={i % 5 ? 2 : 3.6} opacity={i % 3 ? 0.55 : 0.95} />)}</g>
    <g fill="#ffe9a8">{[[300, 120], [760, 210], [1460, 330]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 16} L${x + 5} ${y - 5} L${x + 16} ${y} L${x + 5} ${y + 5} L${x} ${y + 16} L${x - 5} ${y + 5} L${x - 16} ${y} L${x - 5} ${y - 5}Z`} />)}</g>
    <circle cx="1180" cy="230" r="230" fill="url(#es-no-glow)" />
    <path d="M1250 120 A140 140 0 1 0 1250 340 A112 112 0 1 1 1250 120Z" fill="#fff3c4" />
    <g fill="#8f86d6" opacity=".55"><ellipse cx="420" cy="330" rx="170" ry="34" /><ellipse cx="500" cy="306" rx="96" ry="40" /><ellipse cx="1000" cy="420" rx="150" ry="28" /></g>
    <g fill="#1b1d52">
      {[[0, 600, 140], [140, 560, 120], [260, 630, 110], [370, 540, 150], [520, 610, 120], [640, 570, 130], [770, 640, 100], [870, 590, 150], [1020, 620, 120], [1140, 550, 140], [1280, 610, 110], [1390, 570, 120], [1510, 620, 90]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={900 - y} />)}
    </g>
    <g fill="#ffd36b">{[[30, 640], [60, 700], [170, 600], [400, 580], [430, 650], [560, 660], [690, 610], [900, 630], [940, 700], [1170, 590], [1200, 660], [1420, 610]].map(([x, y], i) => <rect key={i} x={x} y={y} width="22" height="28" rx="3" opacity={i % 4 ? 0.85 : 0.4} />)}</g>
    <path d="M0 820 C400 790 800 840 1600 800 V900 H0Z" fill="#121440" />
    <g fill="#fff" opacity=".8" fontFamily="Georgia, serif" fontWeight="700"><text x="1330" y="460" fontSize="40">z</text><text x="1370" y="420" fontSize="54">z</text><text x="1420" y="370" fontSize="70">Z</text></g>
  </svg>;
}


// Gimnasio (2026-12-03, Entrenador personal): a bright, modern gym. Mint wall
// with a big window of sunlight, a rack of coloured dumbbells, kettlebells, a
// barbell with plates, a punching bag, a rolled mat, a wall stopwatch and party
// bunting. Fresh colours, never yellowed.
function Gimnasio() {
  const plate = (x: number, h: number, c: string, k: number) => <rect key={k} x={x} y={-h / 2} width="22" height={h} rx="6" fill={c} />;
  const bell = (x: number, y: number, c: string, s: number, k: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}><rect x="-26" y="-6" width="52" height="12" rx="6" fill="#33415c" /><rect x="-44" y="-22" width="20" height="44" rx="7" fill={c} /><rect x="24" y="-22" width="20" height="44" rx="7" fill={c} /></g>;
  return <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="es-gy-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1fb5a6" /><stop offset=".55" stopColor="#7fe0d2" /><stop offset="1" stopColor="#d4f7f1" /></linearGradient>
      <linearGradient id="es-gy-win" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bfeaff" /><stop offset="1" stopColor="#ffffff" /></linearGradient>
      <linearGradient id="es-gy-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24406b" /><stop offset="1" stopColor="#10264a" /></linearGradient>
    </defs>
    <rect width="1600" height="900" fill="url(#es-gy-wall)" />
    <g transform="translate(980 70)">
      <rect width="520" height="360" rx="22" fill="#10264a" />
      <rect x="14" y="14" width="492" height="332" rx="14" fill="url(#es-gy-win)" />
      <path d="M14 250 L90 210 L150 236 L230 170 L300 220 L370 190 L440 230 L506 200 V346 H14Z" fill="#9fd4f0" />
      <rect x="252" y="14" width="16" height="332" fill="#10264a" /><rect x="14" y="172" width="492" height="12" fill="#10264a" />
      <path d="M60 14 L170 14 L40 346 L-70 346Z" fill="#fff" opacity=".35" transform="translate(120 0)" />
    </g>
    <path d="M1000 430 L1500 430 L1600 900 L760 900Z" fill="#fff" opacity=".12" />
    <path d="M0 18 Q400 70 800 24 T1600 22" fill="none" stroke="#10264a" strokeWidth="4" />
    {Array.from({ length: 16 }, (_, i) => { const x = 20 + i * 100; const y = 24 + Math.sin(i / 2.4) * 18; return <path key={i} d={`M${x} ${y} L${x + 60} ${y + 2} L${x + 30} ${y + 52}Z`} fill={['#ff5a3c', '#ffb400', '#1fa596', '#2b8fe0', '#7b61ff'][i % 5]} />; })}
    <g transform="translate(860 200)">
      <circle r="78" fill="#fff" stroke="#10264a" strokeWidth="12" /><rect x="-14" y="-104" width="28" height="22" rx="5" fill="#10264a" />
      <path d="M0 0 L0 -52 M0 0 L38 22" stroke="#ff5a3c" strokeWidth="9" strokeLinecap="round" />
      <path d="M0 -78 A78 78 0 0 1 74 -24 L0 0Z" fill="#ff5a3c" opacity=".25" />
    </g>
    <rect y="610" width="1600" height="290" fill="url(#es-gy-floor)" />
    <g stroke="#3d6aa8" strokeWidth="4" opacity=".55">{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-200 + i * 420} y1="900" x2={260 + i * 280} y2="610" />)}<line x1="0" y1="700" x2="1600" y2="700" /></g>
    <rect y="596" width="1600" height="18" fill="#0b1c38" />
    <g transform="translate(120 360)">
      <rect x="0" y="0" width="16" height="250" fill="#33415c" /><rect x="364" y="0" width="16" height="250" fill="#33415c" />
      <rect x="0" y="70" width="380" height="14" rx="6" fill="#33415c" /><rect x="0" y="170" width="380" height="14" rx="6" fill="#33415c" />
      {[['#ff5a3c', 1], ['#ffb400', 0.95], ['#2bb3ff', 0.9], ['#7b61ff', 0.85]].map(([c, s], i) => bell(70 + i * 80, 52, c as string, s as number, i))}
      {[['#10264a', 1.1], ['#ff5a3c', 1], ['#1fb5a6', 0.95], ['#ffb400', 0.9]].map(([c, s], i) => bell(70 + i * 80, 150, c as string, s as number, i + 4))}
    </g>
    <g transform="translate(700 560)">
      <rect x="-210" y="-7" width="420" height="14" rx="7" fill="#c9d3e6" />
      <g transform="translate(-170 0)">{[plate(0, 120, '#ff5a3c', 0), plate(26, 100, '#10264a', 1)]}</g>
      <g transform="translate(122 0)">{[plate(0, 100, '#10264a', 2), plate(26, 120, '#ff5a3c', 3)]}</g>
    </g>
    {[[560, 664, '#ff5a3c', 1], [640, 676, '#ffb400', 0.8], [1450, 690, '#7b61ff', 1.1]].map(([x, y, c, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-22 -40 a22 18 0 0 1 44 0" fill="none" stroke={c as string} strokeWidth="11" /><circle cy="0" r="40" fill={c as string} /><rect x="-16" y="-14" width="32" height="6" rx="3" fill="#fff" opacity=".45" /></g>)}
    <g transform="translate(1340 120)">
      <line x1="0" y1="0" x2="0" y2="140" stroke="#33415c" strokeWidth="6" />
      <rect x="-56" y="140" width="112" height="300" rx="50" fill="#ff5a3c" /><rect x="-56" y="210" width="112" height="22" fill="#10264a" opacity=".35" /><rect x="-56" y="360" width="112" height="22" fill="#10264a" opacity=".35" />
    </g>
    <g transform="translate(980 700)"><rect x="0" y="0" width="300" height="46" rx="23" fill="#7b61ff" /><circle cx="300" cy="23" r="34" fill="#9b86ff" /><circle cx="300" cy="23" r="16" fill="#7b61ff" /></g>
    <g transform="translate(1180 640)"><rect x="-18" y="-30" width="36" height="74" rx="12" fill="#2bb3ff" /><rect x="-10" y="-46" width="20" height="18" rx="4" fill="#10264a" /></g>
    <path d="M300 840 C360 760 470 760 520 840" fill="none" stroke="#ffb400" strokeWidth="7" strokeLinecap="round" />
    <g fill="#ffb400"><rect x="284" y="836" width="26" height="40" rx="8" /><rect x="510" y="836" width="26" height="40" rx="8" /></g>
  </svg>;
}

// Ciudad (2026-12-08, Vivir en la ciudad): a Hispanic city at golden hour.
// Peach and lilac sky, a far skyline, a row of colourful façades with lit
// windows, balconies with plants, a yellow tram, street lamps, a zebra
// crossing and a few birds. Warm and modern, never a photo.
function Ciudad() {
  const fronts: [number, number, number, string, string][] = [
    [0, 380, 170, '#e8684a', '#ffd9c7'], [170, 330, 150, '#2f8f9d', '#d3f1f2'], [320, 420, 130, '#f2b33d', '#fff1cf'],
    [450, 300, 180, '#6b5bb8', '#e3defa'], [630, 400, 140, '#e8684a', '#ffe1d3'], [770, 350, 160, '#1f6f8b', '#d6eef6'],
    [930, 430, 120, '#f28c9b', '#ffe6ea'], [1050, 310, 170, '#f2b33d', '#fff3d6'], [1220, 390, 140, '#2f8f9d', '#dcf3f3'],
    [1360, 340, 130, '#e8684a', '#ffdcd0'], [1490, 410, 110, '#6b5bb8', '#e6e1fb'],
  ];
  return <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="es-ci-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d6fd6" /><stop offset=".45" stopColor="#f59fa8" /><stop offset=".8" stopColor="#ffd39a" /></linearGradient>
      <linearGradient id="es-ci-road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b3f6b" /><stop offset="1" stopColor="#24264a" /></linearGradient>
    </defs>
    <rect width="1600" height="900" fill="url(#es-ci-sky)" />
    <circle cx="1180" cy="250" r="120" fill="#fff1c9" opacity=".9" />
    <circle cx="1180" cy="250" r="180" fill="#fff1c9" opacity=".25" />
    <g fill="#fff" opacity=".55"><ellipse cx="300" cy="140" rx="120" ry="26" /><ellipse cx="380" cy="120" rx="80" ry="24" /><ellipse cx="900" cy="90" rx="140" ry="22" /></g>
    <g fill="#9a7fc9" opacity=".75">
      {[[60, 230, 60], [130, 180, 50], [190, 250, 70], [520, 200, 46], [580, 150, 40], [640, 230, 70], [1000, 210, 60], [1290, 170, 54], [1350, 230, 80], [1450, 190, 50]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={700 - y} />)}
      <path d="M580 150 L600 90 L620 150Z" /><path d="M1290 170 L1317 110 L1344 170Z" />
      <path d="M760 260 a70 70 0 0 1 140 0 V700 H760Z" /><rect x="822" y="150" width="16" height="50" />
    </g>
    {fronts.map(([x, y, w, c, win], i) => <g key={i}>
      <rect x={x} y={y} width={w} height={700 - y} fill={c} />
      <rect x={x - 6} y={y - 14} width={w + 12} height="18" rx="4" fill="#2a2850" opacity=".85" />
      {Array.from({ length: Math.floor((620 - y) / 80) }, (_, r) => [0, 1].map((k) => {
        const wx = x + 22 + k * (w - 74); const wy = y + 34 + r * 80;
        return <g key={`${r}-${k}`}>
          <rect x={wx} y={wy} width="30" height="46" rx="15" ry="15" fill={(r + k + i) % 3 ? win : '#ffe38a'} />
          <rect x={wx - 8} y={wy + 44} width="46" height="6" rx="3" fill="#2a2850" />
          {(r + i) % 2 === 0 && <g fill="#3fae63"><circle cx={wx + 2} cy={wy + 42} r="7" /><circle cx={wx + 15} cy={wy + 39} r="8" /><circle cx={wx + 28} cy={wy + 42} r="7" /></g>}
        </g>;
      }))}
      <rect x={x + w / 2 - 18} y="640" width="36" height="60" rx="18" fill="#2a2850" opacity=".8" />
    </g>)}
    <path d="M40 220 q30 -24 60 0 M120 180 q20 -16 40 0 M1420 110 q26 -20 52 0 M1500 150 q18 -14 36 0" fill="none" stroke="#2a2850" strokeWidth="4" strokeLinecap="round" />
    <rect y="700" width="1600" height="200" fill="url(#es-ci-road)" />
    <rect y="696" width="1600" height="22" fill="#c9c3e6" />
    <line x1="0" y1="610" x2="1600" y2="610" stroke="#2a2850" strokeWidth="3" />
    <g transform="translate(420 650)">
      <line x1="150" y1="-40" x2="150" y2="0" stroke="#2a2850" strokeWidth="4" />
      <rect x="0" y="0" width="420" height="120" rx="30" fill="#ffc53d" />
      <rect x="0" y="86" width="420" height="16" fill="#e8684a" />
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={26 + k * 78} y="20" width="58" height="50" rx="10" fill="#fff7dc" />)}
      <g fill="#2a2850"><circle cx="80" cy="124" r="16" /><circle cx="340" cy="124" r="16" /></g>
    </g>
    <g fill="#fff" opacity=".85">{Array.from({ length: 8 }, (_, k) => <rect key={k} x={1040 + k * 44} y="760" width="26" height="110" rx="4" />)}</g>
    {[180, 960, 1500].map((x, i) => <g key={i}>
      <rect x={x} y="520" width="10" height="190" fill="#2a2850" />
      <path d={`M${x - 20} 520 h50 l-10 -30 h-30z`} fill="#2a2850" />
      <circle cx={x + 5} cy="530" r="16" fill="#ffe38a" opacity=".55" />
    </g>)}
  </svg>;
}

const DRAW: Record<EscenaId, () => React.JSX.Element> = { arcade: Arcade, fiesta: Fiesta, atardecer: Atardecer, reino: Reino, pop: Pop, cine: Cine, parque: Parque, noche: Noche, gimnasio: Gimnasio, ciudad: Ciudad };

export function Escena({ id, className = 'es-art' }: { id: EscenaId; className?: string }) {
  const Draw = DRAW[id];
  return <div className={className}><Draw /></div>;
}
