// Escenas (2026-12-01): the illustrated backdrops of the redesigned classic
// classes. Each theme is a flat, modern illustration drawn in SVG (no photos,
// no screenshots) that sits behind the hero and the topic stage. Colours come
// from the theme tokens in escenas.css, so one drawing works in every size.
export const ESCENAS = ['arcade', 'fiesta', 'atardecer', 'reino', 'pop', 'cine'] as const;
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

const DRAW: Record<EscenaId, () => React.JSX.Element> = { arcade: Arcade, fiesta: Fiesta, atardecer: Atardecer, reino: Reino, pop: Pop, cine: Cine };

export function Escena({ id, className = 'es-art' }: { id: EscenaId; className?: string }) {
  const Draw = DRAW[id];
  return <div className={className}><Draw /></div>;
}
