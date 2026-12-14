"use client";
import { useState } from "react";
import { REFERRAL_COMMISSION_PERCENT, REFERRAL_HALF_CENTS } from "../promo-config";
import { usd } from "../site-facts";

/** «Trae a un colega» (Ale, 2026-12-08): 30 % of the colleague's first payment in cash, the colleague pays half
 * of the first month. The commission goes to the PayPal email saved here, 30 days after that payment. */
export default function ReferralPanel({ es, url, qualified, pendingCents, paidCents, paypalEmail }: {
  es: boolean; url: string; qualified: number; pendingCents: number; paidCents: number; paypalEmail: string | null;
}) {
  const [email, setEmail] = useState(paypalEmail ?? "");
  const [state, setState] = useState<"idle" | "busy" | "saved" | "error">("idle");
  const [message, setMessage] = useState("");
  const half = usd(REFERRAL_HALF_CENTS, es ? "es" : "en");
  const share = es
    ? `Uso SPANISHCUE para mis clases de español. Con mi enlace tu primer mes cuesta la mitad (${half}): ${url}`
    : `I use SPANISHCUE for my Spanish lessons. With my link your first month is half price (${half}): ${url}`;
  async function save(event: React.FormEvent) {
    event.preventDefault();
    setState("busy"); setMessage("");
    const response = await fetch("/api/referrals", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ paypalEmail: email }) }).catch(() => null);
    const body = response ? await response.json().catch(() => ({})) as { error?: string } : {};
    if (response?.ok) { setState("saved"); setMessage(es ? "Guardado." : "Saved."); }
    else { setState("error"); setMessage(body.error ?? (es ? "No pudimos guardar el email." : "We couldn’t save the email.")); }
  }
  return <section className="cx-panel cx-referral" aria-labelledby="referral-title">
    <header><h2 id="referral-title">{es ? "Trae a un colega" : "Bring a colleague"}</h2></header>
    <p><b>{es ? `${REFERRAL_COMMISSION_PERCENT} % de su primer pago, en efectivo. Él entra con el primer mes a mitad.` : `${REFERRAL_COMMISSION_PERCENT}% of their first payment, in cash. They start with their first month at half price.`}</b></p>
    <p>{es ? "Comparte tu enlace. Cuando un colega paga su primera suscripción, te pagamos por PayPal el 30 % de ese pago a los 30 días." : "Share your link. When a colleague pays their first subscription, we pay you 30% of that payment by PayPal after 30 days."}</p>
    <input className="cx-referral-link" readOnly value={url} aria-label={es ? "Tu enlace de invitación" : "Your invitation link"} />
    <p className="cx-actions"><a className="cx-btn is-primary" href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a> <a className="cx-btn" href={`mailto:?subject=${encodeURIComponent("SPANISHCUE")}&body=${encodeURIComponent(share)}`}>Email</a></p>
    <form className="cx-referral-payout" onSubmit={save}>
      <label>{es ? "Tu email de PayPal para cobrar" : "Your PayPal email for payouts"}
        <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} maxLength={254} required placeholder="tu@email.com" />
      </label>
      <button className="cx-btn" type="submit" disabled={state === "busy"}>{es ? "Guardar" : "Save"}</button>
      {message && <small role={state === "error" ? "alert" : "status"}>{message}</small>}
    </form>
    <p className="cx-muted">{es
      ? `Colegas que ya pagaron: ${qualified} · Por cobrar: ${usd(pendingCents, "es")} · Cobrado: ${usd(paidCents, "es")}.`
      : `Colleagues who paid: ${qualified} · To be paid: ${usd(pendingCents, "en")} · Paid: ${usd(paidCents, "en")}.`}</p>
  </section>;
}
