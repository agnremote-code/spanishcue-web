"use client";
import { useState, useSyncExternalStore } from "react";
import ele from "./material-ele.module.css";
import { trackMarketingEvent } from "../marketing/analytics";
import { isStudentLink } from "../marketing/student-view";
import { HOMEWORK_START } from "../deberes/start";
import { FREE_PLAN_HOMEWORK_STUDENTS } from "../site-facts";
import { studentLink, studentMessage } from "./exercise-share";

const noSubscription = () => () => {};
/** True when this visit came through the link a teacher sent («?alumno=1»). The server always renders the teacher's page. */
export const useStudentLink = () => useSyncExternalStore(noSubscription, isStudentLink, () => false);

const track = (placement: string) => trackMarketingEvent("cta_click", { placement, cta_type: "share" });

/** WhatsApp in one tap, or the text copied for the chat of Preply, italki or an email. */
export function SendButtons({ text, whatsapp, copy, placement, onSent }: { text: string; whatsapp: string; copy: string; placement: string; onSent?: () => void }) {
  const [copied, setCopied] = useState<"" | "yes" | "no">("");
  const copyText = async () => {
    try { await navigator.clipboard.writeText(text); setCopied("yes"); } catch { setCopied("no"); }
    track(`${placement}_copy`); onSent?.();
  };
  return (
    <div className={ele.shareButtons}>
      <a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" onClick={() => { track(`${placement}_whatsapp`); onSent?.(); }}>{whatsapp}</a>
      <button type="button" onClick={copyText}>{copied === "yes" ? "Copiado" : copy}</button>
      {copied === "no" ? <span role="status">No se pudo copiar: selecciona el texto y cópialo.</span> : null}
    </div>
  );
}

/**
 * «Mandárselo a un alumno» (2026-12-28). Exercise pages bring the steadiest Google clicks and sold nothing: they asked
 * for a purchase before being useful. This is the first useful step for a teacher: the same page, sent to a student,
 * who does it without signing up and sends the result back (./ExerciseCheck.tsx). The free account comes after that.
 */
export default function ExerciseShare({ topic, count, placement, lead }: { topic: string; count: number; placement: string; lead: string }) {
  const [message, setMessage] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const open = (section: string) => { setMessage(studentMessage(topic, count, studentLink(window.location, section))); track(placement); };
  return (
    <div className={ele.share} data-placement={placement}>
      <p><strong>¿Das clases de español?</strong> {lead}</p>
      {message === null
        ? <button type="button" className={ele.shareOpen} onClick={(event) => open(event.currentTarget.closest("[id]")?.id ?? "")}>Mandárselo a un alumno</button>
        : <>
          <label>Mensaje para tu alumno<textarea rows={5} value={message} onChange={(event) => setMessage(event.target.value)} /></label>
          <SendButtons text={message} whatsapp="Mandar por WhatsApp" copy="Copiar para Preply, italki o email" placement={placement} onSent={() => setSent(true)} />
        </>}
      {sent ? <p className={ele.shareNext} role="status">¿Le mandas deberes cada semana? Con la cuenta gratis se los das a {FREE_PLAN_HOMEWORK_STUDENTS} alumnos y ves en tu panel qué hizo cada uno y en qué se equivocó. <a href={HOMEWORK_START} onClick={() => trackMarketingEvent("cta_click", { placement: `${placement}_account`, cta_type: "signup", destination: "/ingresar" })}>Dar deberes gratis →</a></p> : null}
    </div>
  );
}
