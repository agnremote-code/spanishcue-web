"use client";
import { useState, type FormEvent } from "react";
import { trackMarketingEvent } from "../marketing/analytics";
import { signupOrigin } from "../marketing/signup-origin-client";
import { rememberGiftPopup } from "../newsletter/GiftSignup";
import { TRIAL_DAYS } from "./trial";
import { applyTrialToPage } from "./trial-client";
import TrialOpened, { type TrialAnswer } from "./TrialOpened";

/**
 * /prueba for a visitor without a session: the email opens the 7 days at once in this browser (same endpoint and
 * consent as the PDF door and the gift class; the API sets the signed cookie). With `returnTo` (the PRO class whose
 * wall sent the visitor here) the class opens right after. `listUntil` (the link of the mail to the list from before
 * the trial, while its window runs: ./trial.ts) says until when that same email opens everything.
 */
export default function TrialSignup({ returnTo, locale = "es", source = "/prueba", listUntil = "" }: { returnTo?: string; locale?: "es" | "en"; source?: string; listUntil?: string }) {
  const es = locale === "es";
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [answer, setAnswer] = useState<TrialAnswer>(null);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState("sending"); setError("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), consent: data.get("consent") === "on", website: data.get("website"), source, variant: "prueba", origin: signupOrigin() }),
      });
      const body = (await response.json().catch(() => ({}))) as { message?: string; trial?: TrialAnswer };
      if (!response.ok) { setError((es && body.message) || (es ? "No pudimos guardar tu email. Inténtalo de nuevo." : "We could not save your email. Please try again.")); setState("idle"); return; }
      rememberGiftPopup("joined");
      const trial = body.trial ?? null;
      trackMarketingEvent("cta_click", { placement: "trial_page", cta_type: trial?.state === "active" ? "trial_start_email" : `trial_${trial?.state ?? "legacy"}`, destination: returnTo || "/" });
      setAnswer(trial);
      setState("done");
      if (trial?.state === "active") {
        applyTrialToPage();
        if (returnTo && returnTo !== "/") window.location.assign(returnTo);
      }
    } catch {
      setError(es ? "No hay conexión. Inténtalo de nuevo." : "No connection. Please try again."); setState("idle");
    }
  }
  if (state === "done") {
    if (answer) return <div role="status"><TrialOpened trial={answer} locale={locale} returnTo={returnTo} placement="trial_page" /></div>;
    // An email from before the launch has no window of its own: the free account starts the trial.
    const signup = `/ingresar?modo=registro&returnTo=${encodeURIComponent(returnTo || "/")}`;
    return (
      <div className="trial-opened" role="status" data-trial-state="account">
        <p className="trial-opened-title">{es ? "Ese email ya estaba en nuestra lista" : "That email was already on our list"}</p>
        <p>{es ? `Para abrir tus ${TRIAL_DAYS} días gratis, crea tu cuenta gratis con ese email: no pide tarjeta y la prueba se activa sola al entrar.` : `To open your ${TRIAL_DAYS} free days, create your free account with that email: no card, and the trial starts by itself when you sign in.`}</p>
        <p className="trial-opened-links"><a href={signup} onClick={() => trackMarketingEvent("cta_click", { placement: "trial_page", cta_type: "trial_account", destination: "/ingresar" })}>{es ? "Crear mi cuenta gratis →" : "Create my free account →"}</a></p>
      </div>
    );
  }
  return (
    <form className="trial-form" onSubmit={submit}>
      {listUntil && <p className="trial-form-note" data-trial-list>{es ? `¿Ya recibías nuestros emails? Deja ese mismo email y tienes todo abierto hasta el ${listUntil}.` : `Already getting our emails? Leave that same email and everything is open until ${listUntil}.`}</p>}
      <label className="trial-form-honeypot" aria-hidden="true">{es ? "Sitio web" : "Website"}<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <input className="trial-form-input" type="email" name="email" required maxLength={254} autoComplete="email" placeholder={es ? "tu@email.com" : "you@email.com"} aria-label={es ? "Tu email" : "Your email"} />
      <label className="trial-form-consent"><input type="checkbox" name="consent" required />{es ? "Quiero recibir la newsletter de SpanishCue con ideas para mis clases de ELE. Puedo darme de baja cuando quiera." : "I want the SpanishCue newsletter with ideas for my Spanish lessons. I can unsubscribe at any time."}</label>
      {error && <p className="trial-form-error" role="alert">{error}</p>}
      <button className="trial-form-submit" type="submit" disabled={state === "sending"}>{state === "sending" ? (es ? "Abriendo…" : "Opening…") : listUntil ? (es ? "Abrir todas las clases gratis" : "Open every lesson for free") : (es ? `Abrir todo ${TRIAL_DAYS} días gratis` : `Open everything free for ${TRIAL_DAYS} days`)}</button>
      <p className="trial-form-note">{es ? "Sin tarjeta. No se renueva ni se cobra nada: al terminar vuelves al plan gratis." : "No card. Nothing renews and nothing is charged: when it ends you go back to the free plan."}</p>
    </form>
  );
}
