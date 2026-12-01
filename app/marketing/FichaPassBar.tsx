"use client";

import { useEffect, useState } from "react";
import { trackMarketingEvent } from "./analytics";

/** Every worksheet page: the free fichas, their social twin and the Material ELE fichas. */
export const FICHA_PASS_PATHS = /^\/material-ele\/(fichas-gratis|fichas-para-profes|ficha|fichas)(\/|$)/;
const EXIT_KEY = "sc-ficha-exit-shown";

/**
 * Fixed bar at the bottom of every ficha (owner copy, 2026-12-01, literal): persistent and NOT
 * closable, leading to the day pass. Plus the desktop-only exit modal, once per browser session.
 * Browser only, so the edge-cached HTML of the fichas stays identical for everyone.
 */
export default function FichaPassBar() {
  const [exitOpen, setExitOpen] = useState(false);

  useEffect(() => {
    document.body.classList.add("has-ficha-pass-bar");
    const desktop = window.matchMedia?.("(min-width: 1024px) and (pointer: fine)").matches;
    let shown = false;
    try { shown = Boolean(window.sessionStorage.getItem(EXIT_KEY)); } catch { /* private mode: once per page */ }
    if (!desktop || shown) return () => document.body.classList.remove("has-ficha-pass-bar");
    const started = Date.now();
    const onLeave = (event: MouseEvent) => {
      if (event.relatedTarget || event.clientY > 0 || Date.now() - started < 3000) return;
      document.removeEventListener("mouseout", onLeave);
      try { window.sessionStorage.setItem(EXIT_KEY, "1"); } catch { /* ignore */ }
      trackMarketingEvent("cta_click", { placement: "ficha_exit_modal", cta_type: "view" });
      setExitOpen(true);
    };
    document.addEventListener("mouseout", onLeave);
    return () => { document.removeEventListener("mouseout", onLeave); document.body.classList.remove("has-ficha-pass-bar"); };
  }, []);

  useEffect(() => {
    if (!exitOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setExitOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [exitOpen]);

  return <>
    <aside className="ficha-pass-bar" aria-label="Clases enteras">
      <p>Ficha gratis. La clase entera de 60 min, con audio y conversación →</p>
      <a href="/pase" onClick={() => trackMarketingEvent("cta_click", { placement: "ficha_sticky_bar", cta_type: "day_pass", destination: "/pase" })}>Abrir en PRO</a>
    </aside>
    {exitOpen && <div className="ficha-exit" role="dialog" aria-modal="true" aria-labelledby="ficha-exit-title" onClick={(event) => { if (event.target === event.currentTarget) setExitOpen(false); }}>
      <div>
        <h2 id="ficha-exit-title">¿Te llevas la ficha?</h2>
        <p>La clase entera de esto mismo está montada: teoría, audio y conversación. $1 por 24 horas.</p>
        <p className="ficha-exit-actions">
          <a href="/pase" onClick={() => trackMarketingEvent("cta_click", { placement: "ficha_exit_modal", cta_type: "day_pass", destination: "/pase" })}>Abrir la clase</a>
          <button type="button" onClick={() => setExitOpen(false)}>Solo la ficha</button>
        </p>
      </div>
    </div>}
    <style>{STYLES}</style>
  </>;
}

const STYLES = `.ficha-pass-bar{position:fixed;left:0;right:0;bottom:0;z-index:2147482000;display:flex;align-items:center;justify-content:center;gap:14px;padding:9px 16px;background:#03112df2;color:#f7fbff;border-top:1px solid #54ceff55;font:600 14px/1.4 Inter,system-ui,sans-serif}
.ficha-pass-bar p{margin:0}
.ficha-pass-bar a{flex:none;padding:7px 16px;border-radius:999px;background:#0b3b81;border:1px solid #54ceff8f;color:#fff;font-weight:850;text-decoration:none}
body.has-ficha-pass-bar{padding-bottom:58px}
@media(max-width:620px){.ficha-pass-bar{font-size:12.5px;gap:10px;padding:8px 12px}body.has-ficha-pass-bar{padding-bottom:70px}}
@media print{.ficha-pass-bar,.ficha-exit{display:none!important}body.has-ficha-pass-bar{padding-bottom:0}}
.ficha-exit{position:fixed;inset:0;z-index:2147483001;display:grid;place-items:center;padding:16px;background:#020a1ccc}
.ficha-exit>div{max-width:440px;padding:28px;border:1px solid #54ceff8f;border-radius:20px;background:#081d46;color:#f7fbff;font:16px/1.55 Inter,system-ui,sans-serif}
.ficha-exit h2{margin:0 0 10px;font-size:22px}
.ficha-exit-actions{display:flex;gap:14px;align-items:center;margin-top:18px}
.ficha-exit-actions a{padding:10px 18px;border-radius:999px;background:#0b3b81;border:1px solid #54ceff8f;color:#fff;font-weight:800;text-decoration:none}
.ficha-exit-actions button{background:none;border:0;color:#b8cae0;font:inherit;cursor:pointer;text-decoration:underline}`;
