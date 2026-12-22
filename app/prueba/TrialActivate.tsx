"use client";
import { useState } from "react";
import { trackMarketingEvent } from "../marketing/analytics";
import { TRIAL_DAYS } from "./trial";
import { applyTrialToPage } from "./trial-client";

/**
 * «Activar mis 7 días gratis» for a signed-in account that never had the trial (accounts older than the launch; new
 * ones get it by themselves). The server decides who it is and whether it may: this only asks and then opens
 * `returnTo`, where the Worker now finds the grant.
 */
export default function TrialActivate({ returnTo = "/", locale = "es", placement, className }: { returnTo?: string; locale?: "es" | "en"; placement: string; className?: string }) {
  const es = locale === "es";
  const [state, setState] = useState<"idle" | "sending">("idle");
  const [error, setError] = useState("");
  async function activate() {
    setState("sending"); setError("");
    try {
      const response = await fetch("/api/prueba", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
      const body = (await response.json().catch(() => ({}))) as { error?: string; trial?: { endsAt: number; state: string } };
      if (response.status === 401) { window.location.assign(`/ingresar?modo=entrar&returnTo=${encodeURIComponent(`/prueba?returnTo=${encodeURIComponent(returnTo)}`)}`); return; }
      if (!response.ok || !body.trial) { setError((es && body.error) || (es ? "No pudimos activar tu prueba. Inténtalo de nuevo." : "We could not start your trial. Please try again.")); setState("idle"); return; }
      trackMarketingEvent("cta_click", { placement, cta_type: body.trial.state === "active" ? "trial_start_account" : "trial_already_used", destination: returnTo });
      applyTrialToPage();
      // Active: the class opens. Ended (this account already used it): /prueba says so.
      window.location.assign(body.trial.state === "active" ? returnTo : "/prueba");
    } catch {
      setError(es ? "No hay conexión. Inténtalo de nuevo." : "No connection. Please try again."); setState("idle");
    }
  }
  return <>
    <button type="button" className={className ?? "trial-activate"} onClick={activate} disabled={state === "sending"}>{state === "sending" ? (es ? "Activando…" : "Starting…") : (es ? `Activar mis ${TRIAL_DAYS} días gratis` : `Start my ${TRIAL_DAYS} free days`)}</button>
    {error && <p className="trial-activate-error" role="alert">{error}</p>}
  </>;
}
