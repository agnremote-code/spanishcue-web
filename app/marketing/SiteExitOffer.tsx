"use client";

import { isStudentView } from "./student-view";
import { TRIAL_DAYS } from "../prueba/trial";
import { isTrialView, useTrialAvailable } from "../prueba/trial-client";
import { useEffect, useState } from "react";
import { DAY_PASS_CENTS, DAY_PASS_HOURS, SITE_CLASS_COUNT, annualCentsAt, dollars, usd } from "../site-facts";
import { trackMarketingEvent } from "./analytics";

/** Shared with FichaPassBar: one leaving offer per browser session across the whole site. */
const EXIT_KEY = "sc-ficha-exit-shown";
const QUIET_PATHS = /^\/material-ele\/(fichas-gratis|fichas-para-profes|ficha|fichas)(\/|$)/;

/**
 * Leaving offer on the public browsing pages for visitors without PRO (owner 2026-12-09: «más CTA
 * en la página para no suscriptos»). Desktop: the pointer leaves through the top of the window.
 * Phone: after 40 s, once the reader has gone past half the page and scrolls back up fast. It is a
 * bottom card, never a full-screen interstitial, appears once per browser session, waits for the
 * email gift popup (if that one opens on the same gesture this one stays closed) and never covers
 * the cookie banner. Browser only, so the edge-cached HTML is the same for everyone.
 * 2026-12-22 («7 días gratis sin tarjeta», app/prueba/trial.ts): a browser that never had the free trial is offered
 * the trial, with the pass second; during a trial there is no leaving offer; after it, the pass and the annual plan.
 */
export default function SiteExitOffer() {
  const [open, setOpen] = useState<"es" | "en" | null>(null);
  // No readable end of a trial in this browser: it can still take the 7 free days.
  const trialOpen = useTrialAvailable();

  useEffect(() => {
    if (QUIET_PATHS.test(window.location.pathname)) return;
    if (isStudentView()) return;
    if (isTrialView()) return;
    try { if (window.sessionStorage.getItem(EXIT_KEY)) return; } catch { return; }
    const lang = document.querySelector("main[lang]")?.getAttribute("lang") || document.documentElement.lang || "es";
    const locale = lang.toLowerCase().startsWith("en") ? "en" : "es";
    const started = Date.now();
    const desktop = window.matchMedia?.("(min-width: 1024px) and (pointer: fine)").matches;
    let done = false;
    let deepest = 0;
    let lastY = window.scrollY;
    let lastT = started;
    const fire = () => {
      if (done) return;
      window.setTimeout(() => {
        if (done) return;
        if (document.querySelector('[role="dialog"], .consent-panel')) return; // another dialog won this gesture
        done = true;
        try { window.sessionStorage.setItem(EXIT_KEY, "1"); } catch { /* ignore */ }
        trackMarketingEvent("cta_click", { placement: "site_exit_offer", cta_type: "view" });
        setOpen(locale);
        cleanup();
      }, 80);
    };
    const onLeave = (event: MouseEvent) => {
      if (event.relatedTarget || event.clientY > 0 || Date.now() - started < 5000) return;
      fire();
    };
    const onScroll = () => {
      const now = Date.now();
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0) deepest = Math.max(deepest, y / max);
      const speed = (lastY - y) / Math.max(1, now - lastT); // px per ms, upward positive
      lastY = y; lastT = now;
      if (now - started > 40000 && deepest > 0.5 && speed > 2.5) fire();
    };
    if (desktop) document.addEventListener("mouseout", onLeave);
    else window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() { document.removeEventListener("mouseout", onLeave); window.removeEventListener("scroll", onScroll); }
    return cleanup;
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;
  const es = open === "es";
  const annual = annualCentsAt();
  return <div className="site-exit" role="dialog" aria-modal="false" aria-labelledby="site-exit-title">
    <button type="button" className="site-exit-x" onClick={() => setOpen(null)} aria-label={es ? "Cerrar" : "Close"}>×</button>
    {trialOpen ? (es ? <>
      <h2 id="site-exit-title">Antes de irte: {TRIAL_DAYS} días gratis con todas las clases</h2>
      <p>Las {SITE_CLASS_COUNT} clases enteras de A1 a C2: gramática, comprensión auditiva y conversación, listas para proyectar. Sin tarjeta: solo pide tu email y no se renueva.</p>
      <p className="site-exit-actions">
        <a href="/prueba" onClick={() => trackMarketingEvent("cta_click", { placement: "site_exit_offer", cta_type: "trial", destination: "/prueba" })}>Probar {TRIAL_DAYS} días gratis</a>
        <a className="site-exit-alt" href="/pase" onClick={() => trackMarketingEvent("cta_click", { placement: "site_exit_offer_pass", cta_type: "day_pass", destination: "/pase" })}>Pase de {DAY_PASS_HOURS} h por {dollars(DAY_PASS_CENTS, "es")}</a>
      </p>
    </> : <>
      <h2 id="site-exit-title">Before you go: every lesson free for {TRIAL_DAYS} days</h2>
      <p>{SITE_CLASS_COUNT} complete Spanish lessons from A1 to C2 to screen-share in class: grammar, listening and conversation. No card: it only asks for your email and nothing renews.</p>
      <p className="site-exit-actions">
        <a href="/prueba" onClick={() => trackMarketingEvent("cta_click", { placement: "site_exit_offer_en", cta_type: "trial", destination: "/prueba" })}>Try {TRIAL_DAYS} days free</a>
        <a className="site-exit-alt" href="/pricing" onClick={() => trackMarketingEvent("cta_click", { placement: "site_exit_offer_en_plans", cta_type: "buy", destination: "/pricing" })}>See plans</a>
      </p>
    </>) : es ? <>
      <h2 id="site-exit-title">Antes de irte: prueba todo por {dollars(DAY_PASS_CENTS, "es")}</h2>
      <p>24 horas con las {SITE_CLASS_COUNT} clases enteras de A1 a C2: teoría, audio, conversación y mundos 3D. Pago único, no se renueva y no hace falta cuenta para pagar.</p>
      <p className="site-exit-actions">
        <a href="/pase" onClick={() => trackMarketingEvent("cta_click", { placement: "site_exit_offer", cta_type: "day_pass", destination: "/pase" })}>Probar 24 h por {dollars(DAY_PASS_CENTS, "es")}</a>
        <a className="site-exit-alt" href="/pricing" onClick={() => trackMarketingEvent("cta_click", { placement: "site_exit_offer_annual", cta_type: "buy", destination: "/pricing" })}>Plan anual {usd(annual, "es")}</a>
      </p>
    </> : <>
      <h2 id="site-exit-title">Before you go: every lesson, ready to teach</h2>
      <p>{SITE_CLASS_COUNT} complete Spanish lessons from A1 to C2 to screen-share in class, with audio, conversation and 3D worlds. {usd(annual, "en")} a year, with a 30-day guarantee.</p>
      <p className="site-exit-actions">
        <a href="/pricing" onClick={() => trackMarketingEvent("cta_click", { placement: "site_exit_offer_en", cta_type: "buy", destination: "/pricing" })}>See plans</a>
      </p>
    </>}
    <style>{STYLES}</style>
  </div>;
}

const STYLES = `.site-exit{position:fixed;right:20px;bottom:84px;z-index:2147482500;max-width:400px;padding:22px 24px 20px;border:1px solid #ffc93666;border-radius:18px;background:#06152f;color:#f7fbff;box-shadow:0 18px 50px rgba(2,10,28,.45);font:15px/1.5 Inter,system-ui,sans-serif;animation:site-exit-in .25s ease-out}
.site-exit h2{margin:0 28px 8px 0;font-size:20px;line-height:1.25;color:#ffc936}
.site-exit p{margin:0}
.site-exit-actions{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin-top:14px!important}
.site-exit-actions a{padding:10px 16px;border-radius:12px;background:#ffc936;color:#06152f;font-weight:900;text-decoration:none}
.site-exit-actions a.site-exit-alt{padding:0;background:none;color:#cfe3ff;font-weight:700;text-decoration:underline}
.site-exit-x{position:absolute;top:8px;right:8px;width:32px;height:32px;border:0;background:none;color:#fff;font-size:22px;cursor:pointer;opacity:.75}
@keyframes site-exit-in{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}
@media(max-width:640px){.site-exit{left:10px;right:10px;bottom:76px;max-width:none;padding:18px 18px 16px}.site-exit h2{font-size:18px}}
@media print{.site-exit{display:none!important}}`;
