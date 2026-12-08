'use client';
// The start screen every 3D class shares (Ale, 2026-12-08: «poco texto, limpia,
// moderna, interactiva»). The class's illustrated cover fills the screen and
// follows the pointer; on top, one short line, the level, the mode and one big
// button. The long instructions live behind «Cómo se juega».
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { versionedCover } from '../cover-version';
import './portada3d.css';

export type Portada3DLevel = { id: string; label: string; hint?: string };

export default function Portada3D({ cover, kicker, title, hook, levels, level, onLevel, mode, extra, enterLabel, onEnter, help, accent = '#f2b84b' }: {
  cover: string;
  kicker?: ReactNode;
  title: ReactNode;
  hook?: ReactNode;
  levels: readonly Portada3DLevel[];
  level: string;
  onLevel: (id: string) => void;
  /** The class's ModeSwitch (Conversación / Comprensión auditiva). */
  mode?: ReactNode;
  /** A pre-game choice the class cannot default (kept small, above the button). */
  extra?: ReactNode;
  enterLabel: string;
  onEnter: () => void;
  /** Controls and how the class works, shown only when asked. */
  help?: ReactNode;
  accent?: string;
}) {
  const root = useRef<HTMLElement>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const current = levels.find(l => l.id === level);

  // The cover leans towards the pointer (and the phone's tilt), a few pixels only.
  useEffect(() => {
    const el = root.current;
    if (!el || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0, tx = 0, ty = 0, x = 0, y = 0;
    const tick = () => { x += (tx - x) * 0.08; y += (ty - y) * 0.08; el.style.setProperty('--px', x.toFixed(3)); el.style.setProperty('--py', y.toFixed(3)); frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? window.requestAnimationFrame(tick) : 0; };
    const aim = (nx: number, ny: number) => { tx = Math.max(-1, Math.min(1, nx)); ty = Math.max(-1, Math.min(1, ny)); if (!frame) frame = window.requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => aim(e.clientX / window.innerWidth * 2 - 1, e.clientY / window.innerHeight * 2 - 1);
    const tilt = (e: DeviceOrientationEvent) => { if (e.gamma != null && e.beta != null) aim(e.gamma / 30, (e.beta - 45) / 30); };
    window.addEventListener('pointermove', move);
    window.addEventListener('deviceorientation', tilt);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('deviceorientation', tilt); window.cancelAnimationFrame(frame); };
  }, []);

  // Enter starts the class from the keyboard.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key === 'Enter' && !e.repeat && !(t && /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(t.tagName))) { e.preventDefault(); onEnter(); }
      if (e.key === 'Escape') setHelpOpen(false);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onEnter]);

  return <section ref={root} className={loaded ? 'p3d is-loaded' : 'p3d'} style={{ ['--p3d-accent' as string]: accent }} aria-labelledby="p3d-title">
    <div className="p3d-art" aria-hidden="true"><img src={versionedCover(cover)} alt="" onLoad={() => setLoaded(true)} decoding="async" fetchPriority="high" /></div>
    <div className="p3d-shade" aria-hidden="true" />
    <div className="p3d-body">
      {kicker && <p className="p3d-kicker">{kicker}</p>}
      <h1 id="p3d-title" className="p3d-title">{title}</h1>
      {hook && <p className="p3d-hook">{hook}</p>}
      <div className="p3d-levels" role="radiogroup" aria-label="Nivel">
        {levels.map(l => <button key={l.id} type="button" role="radio" aria-checked={level === l.id} className={level === l.id ? 'is-on' : undefined} onClick={() => onLevel(l.id)} title={l.hint}>{l.label}</button>)}
      </div>
      {current?.hint && <p className="p3d-hint" aria-live="polite">{current.hint}</p>}
      {mode && <div className="p3d-mode">{mode}</div>}
      {extra && <div className="p3d-extra">{extra}</div>}
      <div className="p3d-actions">
        <button type="button" className="p3d-enter" onClick={onEnter}><span>{enterLabel}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
        {help && <button type="button" className="p3d-help-btn" aria-expanded={helpOpen} onClick={() => setHelpOpen(o => !o)}>Cómo se juega</button>}
      </div>
    </div>
    {help && helpOpen && <div className="p3d-help" role="dialog" aria-label="Cómo se juega">
      <button type="button" className="p3d-help-close" aria-label="Cerrar" onClick={() => setHelpOpen(false)}>×</button>
      {help}
    </div>}
  </section>;
}

/** The standard controls, as small key chips. */
export function Controles3D({ children }: { children?: ReactNode }) {
  return <div className="p3d-keys">
    <p><kbd>W A S D</kbd><span>caminar</span></p>
    <p><kbd>Espacio</kbd><span>saltar</span></p>
    <p><kbd>N</kbd><span>nitro</span></p>
    <p><kbd>E</kbd><span>hablar</span></p>
    {children}
  </div>;
}

/** A small pill choice for the cover (teaching mode, starting money…). */
export function Opciones3D<T extends string>({ label, options, value, onChange }: {
  label: string;
  options: readonly { id: T; label: string; hint?: string }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return <div className="p3d-opts" role="radiogroup" aria-label={label}>
    {options.map(o => <button key={o.id} type="button" role="radio" aria-checked={value === o.id} className={value === o.id ? 'is-on' : undefined} title={o.hint} onClick={() => onChange(o.id)}>{o.label}</button>)}
  </div>;
}
