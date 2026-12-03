"use client";
import { useState } from "react";
import styles from "../growth/growth.module.css";
import { sendFunnelEvent } from "../marketing/funnel";

const EXAMPLE = `<p>Para repasar los verbos en casa, mis alumnos usan el <a href="https://spanishcue.com/conjugacion">conjugador de SpanishCue</a>: escriben el verbo y ven todos los tiempos con las irregulares en rojo.</p>`;

/** Fase 5 (Ale, 2026-12-01): asks the teacher for a mention in their own words, with a ready example. */
export default function MentionSnippet() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EXAMPLE); sendFunnelEvent("widget_copy", { variant: "mencion" }); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); }
  };
  return (
    <div className={styles.panel}>
      <p>El código ya trae un crédito pequeño. Si el conjugador te sirve, lo que más nos ayuda es que lo menciones con tus palabras en tu blog, en la página de recursos de tu academia o en tu aula virtual: una frase tuya vale más que cualquier crédito automático.</p>
      <p>Un ejemplo que puedes copiar y cambiar a tu gusto:</p>
      <textarea readOnly value={EXAMPLE} rows={3} style={{ width: "100%", fontFamily: "monospace", fontSize: 12, marginTop: 10 }} aria-label="Ejemplo de mención del conjugador" onFocus={(event) => event.currentTarget.select()} />
      <div className={styles.heroActions}>
        <button type="button" className={styles.primaryButton} onClick={copy}>{copied ? "Copiado" : "Copiar el ejemplo"}</button>
      </div>
    </div>
  );
}
