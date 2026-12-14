"use client";
import { useState, type FormEvent } from "react";
import styles from "../newsletter/newsletter.module.css";
import { rememberGiftPopup } from "../newsletter/GiftSignup";
import { signupOrigin } from "../marketing/signup-origin-client";

/** Email → download link. Same newsletter endpoint and consent as the gift class (lead lands in the ELE segment). */
export default function DownloadSignup({ source, file, label }: { source: string; file: string; label: string }) {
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
        body: JSON.stringify({ email: data.get("email"), consent: data.get("consent") === "on", website: data.get("website"), source, origin: signupOrigin() }),
      });
      const body = (await response.json().catch(() => ({}))) as { message?: string };
      if (!response.ok) { setError(body.message || "No pudimos guardar tu email. Inténtalo de nuevo."); setState("idle"); return; }
      rememberGiftPopup("joined");
      setState("done");
    } catch {
      setError("No hay conexión. Inténtalo de nuevo."); setState("idle");
    }
  }
  if (state === "done") return (
    <div className={styles.done} role="status">
      <p className={styles.lesson}>¡Listo! Tu descarga está aquí. Si es tu primera vez en la newsletter, también te llega por email una clase PRO de regalo.</p>
      <a className={styles.open} href={file} download>Descargar {label} (PDF)</a>
    </div>
  );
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
