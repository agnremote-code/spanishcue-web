"use client";
import { useState, type FormEvent } from "react";
import { shareMessage } from "../autoestudio/share-messages";
import { trackMarketingEvent } from "../marketing/analytics";
import { PANEL_PATH } from "./guest-panel";
import { HOMEWORK_LEVELS, homeworkMessage, whatsappHref } from "./message";
import { forgetStudentStatus } from "./student-status";

/**
 * «¿A quién le das clase esta semana?»: a name, a level and the link is ready to send. Shown the moment an email opens
 * the trial (app/prueba/TrialOpened.tsx) and on /mis-alumnos. No password: the server ties the student to this
 * browser's panel (POST /api/autoestudio/passes). Optional everywhere: the classes are open either way.
 */
export default function StudentStart({ locale = "es", placement, onCreated }: { locale?: "es" | "en"; placement: string; onCreated?: () => void }) {
  const es = locale === "es";
  const [level, setLevel] = useState<string>("a1");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [made, setMade] = useState<{ alias: string | null; message: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const track = (cta_type: string, destination: string) => trackMarketingEvent("cta_click", { placement, cta_type, destination });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const alias = String(new FormData(event.currentTarget).get("alias") ?? "").trim();
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/autoestudio/passes", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ level, ...(alias ? { alias } : {}) }) });
      const data = (await response.json().catch(() => ({}))) as { link?: string; error?: string; pass?: { alias: string | null } };
      if (!response.ok || !data.link) { setError(es ? shareMessage(data.error === "sign_in_required" ? "trial_required" : data.error) : data.error === "invalid_alias" ? "Use 2 to 24 letters: a first name or a nickname." : data.error === "guest_learner_limit" || data.error === "free_learner_limit" ? "You have reached the limit of students. Create your free account to keep them." : "We could not create the homework. Please try again."); return; }
      track("homework_created", PANEL_PATH);
      setMade({ alias: data.pass?.alias ?? null, message: homeworkMessage(data.pass?.alias, data.link) });
      forgetStudentStatus();
      onCreated?.();
    } catch {
      setError(es ? "No hay conexión. Inténtalo de nuevo." : "No connection. Please try again.");
    } finally { setBusy(false); }
  }
  async function copy() {
    if (!made) return;
    try { await navigator.clipboard.writeText(made.message); setCopied(true); track("homework_copied", "clipboard"); } catch { setCopied(false); }
  }

  if (made) return <div className="student-start is-made" role="status">
    <p className="student-start-title">{made.alias ? (es ? `Los deberes de ${made.alias} están listos` : `${made.alias}'s homework is ready`) : (es ? "Los deberes están listos" : "The homework is ready")}</p>
    <label className="student-start-message">{es ? "Mándale este mensaje" : "Send this message (in Spanish, ready to paste)"}<textarea readOnly rows={7} value={made.message} onFocus={(event) => event.target.select()} /></label>
    <div className="student-start-actions">
      <button type="button" onClick={() => void copy()}>{copied ? (es ? "Mensaje copiado ✓" : "Message copied ✓") : (es ? "Copiar para Preply, italki o email" : "Copy for Preply, italki or email")}</button>
      <a className="is-whatsapp" href={whatsappHref(made.message)} target="_blank" rel="noopener noreferrer" onClick={() => track("homework_whatsapp", "whatsapp")}>{es ? "Enviar por WhatsApp" : "Send on WhatsApp"}</a>
    </div>
    <p className="student-start-note">{es ? "Ese enlace es de tu alumno: ábrelo solo desde su teléfono. Tú ves si empezó y en qué se equivocó en tu panel." : "That link belongs to your student: open it only on their phone. You see whether they started, and their mistakes, in your panel."}</p>
    <p className="student-start-links">
      {/* A full load on purpose: the panel is rendered again with the student just created. */}
      <a href={PANEL_PATH} onClick={() => track("homework_panel", PANEL_PATH)}>{es ? "Ver mis alumnos →" : "See my students →"}</a>
      <button type="button" onClick={() => { setMade(null); setCopied(false); }}>{es ? "Dar deberes a otro alumno" : "Give homework to another student"}</button>
    </p>
  </div>;

  return <form className="student-start" onSubmit={submit}>
    <p className="student-start-title">{es ? "¿A quién le das clase esta semana?" : "Who are you teaching this week?"}</p>
    <p className="student-start-lead">{es ? "Crea sus deberes en un paso: estudia sin registrarse y tú ves en qué se equivoca antes de la próxima clase." : "Create their homework in one step: they study with no sign-up and you see their mistakes before the next lesson."}</p>
    <div className="student-start-fields">
      <label>{es ? "Nombre o apodo (opcional)" : "First name or nickname (optional)"}<input name="alias" maxLength={24} autoComplete="off" placeholder={es ? "Por ejemplo: Ana" : "For example: Ana"} /></label>
      <label>{es ? "Nivel" : "Level"}<select name="level" value={level} onChange={(event) => setLevel(event.target.value)}>{HOMEWORK_LEVELS.map((id) => <option key={id} value={id}>{id.toUpperCase()}</option>)}</select></label>
      <button type="submit" disabled={busy}>{busy ? (es ? "Creando…" : "Creating…") : (es ? "Crear sus deberes" : "Create the homework")}</button>
    </div>
    {error && <p className="student-start-error" role="alert">{error}</p>}
    <p className="student-start-links"><a href={`/autoestudio/${level}/semana-1`} target="_blank" rel="noopener" onClick={() => track("homework_preview", `/autoestudio/${level}/semana-1`)}>{es ? "Ver antes lo que verá tu alumno →" : "See what your student will see →"}</a></p>
  </form>;
}
