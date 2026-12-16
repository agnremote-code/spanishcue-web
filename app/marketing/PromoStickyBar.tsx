"use client";
import { isStudentView } from "./student-view";
import { DAY_PASS_CENTS, REGULAR_MONTHLY_CENTS, annualCentsAt, dollars, usd } from "../site-facts";

import { useEffect, useState } from "react";
import { promoWeekActive } from "../promo-config";
import { trackMarketingEvent } from "./analytics";
import "./promo-sticky-bar.css";

const CLOSED_KEY = "sc-promo-bar-closed";
/** The worksheet pages carry their own pass bar (FichaPassBar); the free section stays free of offers. */
const QUIET_PATHS = ["/material-ele/fichas-gratis", "/material-ele/fichas-para-profes", "/material-ele/ficha/", "/material-ele/fichas"];

/**
 * Fixed offer bar at the bottom of the public browsing pages for visitors without PRO (owner,
 * 2026-11-27: more aggressive CTAs; 2026-12-09: «más CTA para no suscriptos», now mounted by the
 * root layout on every browsing page, conjugator included, and never for PRO accounts).
 * Spanish pages lead with the US$1 day pass (lowest step, KPI «pases vendidos») and keep the annual
 * plan as the second link; English pages go to /pricing (the pass page is Spanish only).
 * It appears once the reader has scrolled past the first screen or after 6 s, never over the
 * cookie banner, and a close lasts for the browser session.
 */
export default function PromoStickyBar() {
  const [locale, setLocale] = useState<"es" | "en" | null>(null);
  useEffect(() => {
    if (isStudentView()) return;
    const path = window.location.pathname;
    if (QUIET_PATHS.some((quiet) => path.startsWith(quiet))) return;
    const lang = document.querySelector("main[lang]")?.getAttribute("lang") || document.documentElement.lang || "es";
    const pageLocale = lang.toLowerCase().startsWith("en") ? "en" : "es";
    try { if (window.sessionStorage.getItem(CLOSED_KEY)) return; } catch { /* private mode */ }
    let waiting = 0;
    const show = () => {
      cleanup();
      if (document.querySelector(".consent-panel")) { waiting = window.setTimeout(show, 1500); return; }
      setLocale(pageLocale);
    };
    const onScroll = () => { if (window.scrollY > window.innerHeight * 0.6) show(); };
    const timer = window.setTimeout(show, 6000);
    window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() { window.clearTimeout(timer); window.removeEventListener("scroll", onScroll); }
    return () => { cleanup(); window.clearTimeout(waiting); };
  }, []);
  useEffect(() => {
    if (!locale) return;
    document.body.classList.add("has-promo-bar");
    return () => document.body.classList.remove("has-promo-bar");
  }, [locale]);
  if (!locale) return null;
  const es = locale === "es";
  const promo = promoWeekActive();
  const annual = annualCentsAt();
  const close = () => {
    try { window.sessionStorage.setItem(CLOSED_KEY, "1"); } catch { /* ignore */ }
    setLocale(null);
  };
  if (promo) {
    return (
      <aside className="promo-sticky-bar" aria-label="SpanishCue PRO">
        <p><b>{es ? "SpanishCue PRO: 10 días por US$0,99" : "SpanishCue PRO: 10 days for US$0.99"}</b><span>{es ? `Todas las clases, todos los niveles. Luego ${usd(REGULAR_MONTHLY_CENTS, "es")} al mes · Cancelas cuando quieras.` : `Every lesson, every level. Then ${usd(REGULAR_MONTHLY_CENTS, "en")}/month · Cancel anytime.`}</span></p>
        <a href="/pricing" onClick={() => trackMarketingEvent("cta_click", { placement: es ? "seo_sticky_bar" : "seo_sticky_bar_en", cta_type: "buy", destination: "/pricing" })}>{es ? "Probar por US$0,99 →" : "Try it for US$0.99 →"}</a>
        <button type="button" onClick={close} aria-label={es ? "Cerrar" : "Close"}>×</button>
      </aside>
    );
  }
  if (es) {
    return (
      <aside className="promo-sticky-bar" aria-label="SpanishCue PRO">
        <p><b>Todas las clases enteras, 24 horas, {dollars(DAY_PASS_CENTS, "es")}</b><span>Pago único, sin suscripción. ¿Te sirve? <a className="promo-sticky-secondary" href="/pricing" onClick={() => trackMarketingEvent("cta_click", { placement: "seo_sticky_bar_annual", cta_type: "buy", destination: "/pricing" })}>Anual {usd(annual, "es")}</a></span></p>
        <a href="/pase" onClick={() => trackMarketingEvent("cta_click", { placement: "seo_sticky_bar", cta_type: "day_pass", destination: "/pase" })}>Probar 24 h por {dollars(DAY_PASS_CENTS, "es")} →</a>
        <button type="button" onClick={close} aria-label="Cerrar">×</button>
      </aside>
    );
  }
  return (
    <aside className="promo-sticky-bar" aria-label="SpanishCue PRO">
      <p><b>Every lesson ready to teach</b><span>Grammar, conversation and listening from A1 to C2 for {usd(annual, "en")}/year.</span></p>
      <a href="/pricing" onClick={() => trackMarketingEvent("cta_click", { placement: "seo_sticky_bar_en", cta_type: "buy", destination: "/pricing" })}>See plans →</a>
      <button type="button" onClick={close} aria-label="Close">×</button>
    </aside>
  );
}
