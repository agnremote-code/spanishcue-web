"use client";

import { useState, type FormEvent } from "react";
import { GIFT_LESSON_PATH, GIFT_LESSON_TITLE } from "../newsletter/gift";
import { signupOrigin } from "../marketing/signup-origin-client";
import { trackMarketingEvent } from "../marketing/analytics";
import { DAY_PASS_CENTS, SITE_CLASS_COUNT, dollars } from "../site-facts";
import "./checkout-exit.css";

/** The free grammar class of the free plan (owner, 2026-12-03). */
const FREE_CLASS_PATH = "/gramatica/indefinido-e-imperfecto";

type Reason = "precio_solo_mirar" | "confianza" | "paypal" | "caro" | "probar_antes";

const REASONS: { id: Reason; label: string }[] = [
  { id: "precio_solo_mirar", label: "Solo quería ver el precio" },
  { id: "probar_antes", label: "Quiero probar antes de pagar" },
  { id: "confianza", label: "No conozco a Paddle" },
  { id: "paypal", label: "Prefiero PayPal" },
  { id: "caro", label: "Ahora no me alcanza" },
];

/**
 * «¿Qué te frenó?» (2026-12-21): shown on our page right after a Paddle checkout closes unpaid.
 * Dec 1–21 prod: 15 checkouts opened, 2 paid, and every abandoner left before typing an email,
 * so nothing could be followed up. This adds no step to paying: it appears only after leaving,
 * answers the doubt in one line, offers a free class right away, and keeps the reason in D1.
 */
export default function CheckoutExit({ onRetry, onClose, isDayPass }: { onRetry: () => void; onClose: () => void; isDayPass: boolean }) {
  const [reason, setReason] = useState<Reason | null>(null);

  function pick(next: Reason) {
    setReason(next);
    trackMarketingEvent("cta_click", { placement: "checkout_exit", cta_type: `exit_${next}` });
    void fetch("/api/billing/checkout-exit", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ reason: next }),
    }).catch(() => {});
  }

  const freeClass = <a className="checkout-exit-primary" href={FREE_CLASS_PATH}>Abrir una clase entera gratis →</a>;
  const retry = <button className="checkout-exit-primary" type="button" onClick={onRetry}>Volver al pago</button>;

  return <div className="checkout-exit" role="dialog" aria-modal="false" aria-labelledby="checkout-exit-title">
    <button className="checkout-exit-close" type="button" onClick={onClose} aria-label="Cerrar">×</button>
    {!reason ? <>
      <p className="checkout-exit-kicker">Antes de que te vayas</p>
      <h2 id="checkout-exit-title">¿Qué te frenó? Un toque y te respondo.</h2>
      <div className="checkout-exit-reasons">
        {REASONS.map((item) => <button key={item.id} type="button" onClick={() => pick(item.id)}>{item.label}</button>)}
      </div>
      <p className="checkout-exit-note">Soy Ale, profe de ELE y creador de SpanishCue: con tu respuesta mejoro el sitio.</p>
    </> : <>
      <h2 id="checkout-exit-title">{
        reason === "precio_solo_mirar" ? "Tiene sentido. Mira antes de decidir." :
        reason === "probar_antes" ? "Pruébalo con un alumno real, gratis." :
        reason === "confianza" ? "Paddle cobra por nosotros. Tu tarjeta no pasa por SpanishCue." :
        reason === "paypal" ? "Se puede pagar con PayPal." :
        "Entonces empieza por lo gratis."
      }</h2>
      <p className="checkout-exit-answer">{
        reason === "precio_solo_mirar" ? "Abre una clase completa gratis (teoría, audio, práctica y conversación) y dala en tu próxima clase. Si te sirve, el precio va a tener sentido." :
        reason === "probar_antes" ? "«Indefinido e imperfecto» está entera y gratis, sin tarjeta. Si te sirve, con el pase de " + dollars(DAY_PASS_CENTS) + " abres las " + SITE_CLASS_COUNT + " clases durante 24 horas." :
        reason === "confianza" ? "Paddle (Londres) es el revendedor oficial que cobra por SpanishCue, como en miles de apps: emite la factura y procesa la tarjeta. Nosotros nunca vemos tus datos. Y si no te sirve, la garantía de 30 días de la suscripción te devuelve el primer pago." :
        reason === "paypal" ? "Dentro del mismo pago, arriba del formulario de tarjeta, está el botón «PayPal». Vuelve y elígelo." :
        isDayPass ? "Tienes tres clases gratis para siempre, sin tarjeta. Empieza por esta:" : "Con el pase de " + dollars(DAY_PASS_CENTS) + " abres las " + SITE_CLASS_COUNT + " clases durante 24 horas, sin renovación. O empieza gratis:"
      }</p>
      <div className="checkout-exit-actions">
        {reason === "confianza" || reason === "paypal" ? retry : freeClass}
        {reason === "caro" && !isDayPass && <a className="checkout-exit-secondary" href="/pase">Ver el pase de {dollars(DAY_PASS_CENTS)}</a>}
        {(reason === "confianza" || reason === "paypal") && <a className="checkout-exit-secondary" href={FREE_CLASS_PATH}>O prueba una clase gratis</a>}
      </div>
      <div className="checkout-exit-gift">
        <p>¿Te mando además una clase PRO de regalo, «{GIFT_LESSON_TITLE}», al mail? Es opcional.</p>
        <GiftForm />
      </div>
    </>}
  </div>;
}

/** The gift class by email (same /api/newsletter flow as the popup, with its consent box). Plain CSS: this
 * file is part of the free client bundle, which cannot load CSS modules. */
function GiftForm() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState("sending"); setError("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), consent: data.get("consent") === "on", website: data.get("website"), source: "checkout-exit", origin: signupOrigin() }),
      });
      const body = await response.json().catch(() => ({})) as { message?: string };
      if (!response.ok) { setError(body.message || "No pudimos guardar tu email. Inténtalo de nuevo."); setState("idle"); return; }
      setState("done");
    } catch {
      setError("No hay conexión. Inténtalo de nuevo."); setState("idle");
    }
  }
  if (state === "done") return <p className="checkout-exit-done" role="status">¡Listo! «{GIFT_LESSON_TITLE}» ya está abierta en este navegador y te la mandamos por mail. <a href={GIFT_LESSON_PATH}>Abrir la clase →</a></p>;
  return <form className="checkout-exit-form" onSubmit={submit}>
    <label className="checkout-exit-honeypot" aria-hidden="true">Sitio web<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <div className="checkout-exit-row">
      <input type="email" name="email" required maxLength={254} autoComplete="email" placeholder="tu@email.com" aria-label="Tu email" />
      <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Enviando…" : "Mandármela"}</button>
    </div>
    <label className="checkout-exit-consent"><input type="checkbox" name="consent" required />Quiero recibir la newsletter de SpanishCue con ideas para mis clases de ELE. Puedo darme de baja cuando quiera.</label>
    {error && <p className="checkout-exit-error" role="alert">{error}</p>}
  </form>;
}
