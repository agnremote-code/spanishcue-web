"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import CheckoutButton from "../acceso/CheckoutButton";
import { trackMarketingEvent } from "../marketing/analytics";
import { signupOrigin } from "../marketing/signup-origin-client";
import { rememberGiftPopup } from "../newsletter/GiftSignup";
import { GIFT_LESSON_LEVEL, GIFT_LESSON_PATH, GIFT_LESSON_TITLE } from "../newsletter/gift";
import styles from "../newsletter/newsletter.module.css";
import { DAY_PASS_CENTS, DAY_PASS_HOURS, SITE_CLASS_COUNT, annualCentsAt, dollars, usd } from "../site-facts";
import door from "./pdf-door.module.css";
import { TRIAL_DAYS } from "../prueba/trial";
import { applyTrialToPage } from "../prueba/trial-client";
import TrialOpened, { type TrialAnswer } from "../prueba/TrialOpened";

/**
 * Email → PDF. Same newsletter endpoint and consent as the gift class (the lead lands in the ELE segment); `slug`
 * tells the API which PDF to send by email.
 *
 * 2026-12-22: until now the screen after the email was a dead end (one download link), and none of the 140 people
 * who downloaded a PDF ever opened a class. Now it gives three steps in order: the PDF, the gift class (already
 * open in this browser, no account needed) and the US$1 pass in one click. The pass card reuses `inline-pro-offer`,
 * so visitors with PRO and a teacher's students never see it.
 *
 * Free trial (owner, 2026-12-22, app/prueba/trial.ts): the same email opens every class for 7 days in this browser.
 * When the API answers that it did, the second step is the trial itself (the library and a class to start with)
 * and the pass is not offered. An email whose trial ended, or from before the trial existed, keeps the steps above.
 */
export default function DownloadSignup({ source, slug, file, label }: { source: string; slug: string; file: string; label: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [trial, setTrial] = useState<TrialAnswer>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState("sending"); setError("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), consent: data.get("consent") === "on", website: data.get("website"), source, download: slug, origin: signupOrigin() }),
      });
      const body = (await response.json().catch(() => ({}))) as { message?: string; trial?: TrialAnswer };
      if (!response.ok) { setError(body.message || "No pudimos guardar tu email. Inténtalo de nuevo."); setState("idle"); return; }
      rememberGiftPopup("joined");
      trackMarketingEvent("cta_click", { placement: "pdf_door", cta_type: "lead_submitted", destination: slug });
      if (body.trial?.state === "active") trackMarketingEvent("cta_click", { placement: "pdf_door", cta_type: "trial_start_email", destination: slug });
      setTrial(body.trial ?? null);
      setState("done");
      // The offers of this page leave and the trial bar shows at once (the cookies came with the answer).
      if (body.trial?.state === "active") applyTrialToPage();
    } catch {
      setError("No hay conexión. Inténtalo de nuevo."); setState("idle");
    }
  }
  if (state === "done") {
    const annual = annualCentsAt();
    return (
      <div className={styles.done} role="status">
        <p className={styles.lesson}>¡Listo! Tu PDF está aquí y también te lo enviamos por email.</p>
        <a className={`${styles.open} ${door.download}`} href={file} download onClick={() => trackMarketingEvent("cta_click", { placement: "pdf_door", cta_type: "pdf_download", destination: slug })}>Descargar {label} (PDF)</a>
        {trial?.state === "active" ? <TrialOpened trial={trial} placement="pdf_door" lead={`Además, tienes las ${SITE_CLASS_COUNT} clases abiertas ${TRIAL_DAYS} días`} /> : <>
        {trial?.state === "mail" ? <TrialOpened trial={trial} placement="pdf_door" /> : null}
        <div className={door.next}>
          <p className={door.nextTitle}>Tu clase de regalo ya está abierta en este navegador</p>
          <p className={door.nextBody}>«{GIFT_LESSON_TITLE}» · {GIFT_LESSON_LEVEL}. Una clase completa para proyectar: explicación, audio, práctica con corrección y conversación.</p>
          <a className={door.nextLink} href={GIFT_LESSON_PATH} onClick={() => trackMarketingEvent("cta_click", { placement: "pdf_door", cta_type: "gift_class", destination: GIFT_LESSON_PATH })}>Abrir la clase de regalo →</a>
        </div>
        <section className="inline-pro-offer pdf-next-offer" aria-label="Pase de 24 horas" data-placement="post_download">
          <div>
            <h3>¿Quieres ver todo lo demás antes de decidir?</h3>
            <p>{SITE_CLASS_COUNT} clases interactivas listas para proyectar, y cada tema de gramática con su PDF completo para imprimir. Ábrelas todas {DAY_PASS_HOURS} horas por {dollars(DAY_PASS_CENTS)}: pago único, no se renueva.</p>
          </div>
          <div className="inline-pro-offer-actions">
            {/* After paying, /pro/claim binds the pass to the account (or creates it). */}
            <CheckoutButton signedIn={false} returnTo="/pase/gracias" only="daypass" inlineConsent placement="post_download" label={`Abrir todo ${DAY_PASS_HOURS} h · ${dollars(DAY_PASS_CENTS)} · sin suscripción`} />
            <Link href="/pricing#anual" data-placement="post_download_annual">o todo el año por {usd(annual, "es")} ({usd(Math.round(annual / 12), "es")}/mes) →</Link>
            <small>Al pagar pides acceso inmediato y aceptas que, al empezar a usarlo, pierdes el derecho de desistimiento de 14 días.</small>
          </div>
        </section>
        {/* An email from before the trial existed has no days of its own: the free account starts them. */}
        {trial === null ? <p className={`${door.nextBody} trial-cta`}>¿Prefieres probar sin pagar? Con la cuenta gratis tienes {TRIAL_DAYS} días con todas las clases abiertas, sin tarjeta. <Link className={door.nextLink} href="/ingresar?modo=registro&returnTo=%2F" data-placement="post_download_trial_account">Crear mi cuenta gratis →</Link></p> : null}
        </>}
      </div>
    );
  }
  return (
    <form className={styles.form} onSubmit={submit}>
      <label className={styles.honeypot} aria-hidden="true">Sitio web<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <input className={styles.input} type="email" name="email" required maxLength={254} autoComplete="email" placeholder="tu@email.com" aria-label="Tu email" />
      <label className={styles.consent}><input type="checkbox" name="consent" required />Quiero recibir la newsletter de SpanishCue con ideas para mis clases de ELE. Puedo darme de baja cuando quiera.</label>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button className={styles.submit} type="submit" disabled={state === "sending"}>{state === "sending" ? "Enviando…" : "Recibir el PDF gratis"}</button>
    </form>
  );
}
