"use client";
import { useState } from "react";
import styles from "../growth/growth.module.css";
import { sendFunnelEvent } from "../marketing/funnel";

/** Copy-paste code to embed an infographic (CC BY credit included). */
export default function EmbedCode({ code, label }: { code: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); sendFunnelEvent("widget_copy", { variant: "infografia" }); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); }
  };
  return (
    <div className={styles.panel}>
      <textarea readOnly value={code} rows={5} style={{ width: "100%", fontFamily: "monospace", fontSize: 12 }} aria-label={label} onFocus={(event) => event.currentTarget.select()} />
      <div className={styles.heroActions}>
        <button type="button" className={styles.primaryButton} onClick={copy}>{copied ? "Copiado" : "Copiar código"}</button>
      </div>
    </div>
  );
}
