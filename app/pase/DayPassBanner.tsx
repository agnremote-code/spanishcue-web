"use client";
import { FOUNDER_ANNUAL_CENTS, DAY_PASS_CENTS, dollars } from "../site-facts";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { trackMarketingEvent } from "../marketing/analytics";

const PASS_SECONDS = 24 * 3600;
const SHOW_AFTER = 10 * 60;
const LAST_HOURS = 4 * 3600;

function clock(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, "0")).join(":");
}

/**
 * The day pass countdown (owner copy, 2026-12-01, literal). The end comes from the server
 * (`expiresAt`, read from the verified grant) and the clock is corrected by the server time, so the
 * browser never decides when the pass ends: the grant itself expires on the server.
 */
export default function DayPassBanner({ expiresAt, serverNow }: { expiresAt: number; serverNow: number }) {
  const offset = useRef<number | null>(null);
  const [now, setNow] = useState<number | null>(null);
  const [warning, setWarning] = useState(false);

  useEffect(() => {
    offset.current = serverNow - Date.now() / 1000;
    const key = `spanishcue.pass-warning.${expiresAt}`;
    const tick = () => {
      const current = Date.now() / 1000 + (offset.current ?? 0);
      const left = expiresAt - current;
      if (left <= 0) {
        window.clearInterval(timer);
        if (!window.location.pathname.startsWith("/pase/terminado")) window.location.assign("/pase/terminado");
      } else if (left <= LAST_HOURS) {
        try {
          if (!window.localStorage.getItem(key)) { window.localStorage.setItem(key, "1"); setWarning(true); }
        } catch { /* Without storage the warning shows on this page only. */ }
      }
      setNow(current);
    };
    const timer = window.setInterval(tick, 1000);
    const first = window.setTimeout(tick, 0);
    return () => { window.clearInterval(timer); window.clearTimeout(first); };
  }, [serverNow, expiresAt]);

  const remaining = now === null ? null : expiresAt - now;

  if (remaining === null || remaining <= 0) return <style>{PRINT_BLOCK}</style>;
  const started = PASS_SECONDS - remaining;
  const lastHours = remaining <= LAST_HOURS;

  return <>
    {/* The pass opens lessons on screen only: no printing or PDF of PRO content. */}
    <style>{PRINT_BLOCK}</style>
    {started >= SHOW_AFTER && <div className="day-pass-banner" role="status">
      {lastHours
        ? <span>Quedan <b>{clock(remaining)}</b> de tu pase · <Link href="/pase/gracias" onClick={() => trackMarketingEvent("cta_click", { placement: "day_pass_banner", cta_type: "annual88" })}>Sigue con el año por {dollars(FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS)}</Link></span>
        : <span>Pase de un día · quedan <b>{clock(remaining)}</b> · <Link href="/pase/gracias" onClick={() => trackMarketingEvent("cta_click", { placement: "day_pass_banner", cta_type: "annual88" })}>Quedarme el año por {dollars(FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS)}</Link></span>}
    </div>}
    {warning && <div className="day-pass-warning" role="dialog" aria-modal="true" aria-labelledby="day-pass-warning-title">
      <div>
        <h2 id="day-pass-warning-title">Te quedan 4 horas de pase.</h2>
        <p>Si has abierto clases hoy, ya sabes lo que hay. El año entero son {dollars(FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS)} con el dólar descontado, y mañana abres otra sin pensarlo.</p>
        <p className="day-pass-warning-actions">
          <Link href="/pase/gracias" onClick={() => trackMarketingEvent("cta_click", { placement: "day_pass_warning", cta_type: "annual88" })}>Seguir por {dollars(FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS)}</Link>
          <button type="button" onClick={() => setWarning(false)}>Dejarlo</button>
        </p>
      </div>
    </div>}
    <style>{STYLES}</style>
  </>;
}

const PRINT_BLOCK = "@media print{body{display:none!important}}.viewer-footer>button{display:none!important}";
const STYLES = `.day-pass-banner{position:fixed;top:0;left:0;right:0;z-index:2147483000;display:flex;justify-content:center;padding:6px 12px;background:#03112d;color:#f7fbff;font:600 13px/1.4 Inter,system-ui,sans-serif;border-bottom:1px solid #54ceff55}
.day-pass-banner b{font-variant-numeric:tabular-nums;color:#67dcff}
.day-pass-banner a{color:#67dcff;font-weight:800}
.day-pass-warning{position:fixed;inset:0;z-index:2147483001;display:grid;place-items:center;padding:16px;background:#020a1ccc}
.day-pass-warning>div{max-width:440px;padding:28px;border:1px solid #54ceff8f;border-radius:20px;background:#081d46;color:#f7fbff;font:16px/1.55 Inter,system-ui,sans-serif}
.day-pass-warning h2{margin:0 0 10px;font-size:22px}
.day-pass-warning-actions{display:flex;gap:12px;align-items:center;margin-top:18px}
.day-pass-warning-actions a{padding:10px 18px;border-radius:999px;background:#0b3b81;border:1px solid #54ceff8f;color:#fff;font-weight:800;text-decoration:none}
.day-pass-warning-actions button{background:none;border:0;color:#b8cae0;font:inherit;cursor:pointer;text-decoration:underline}`;
