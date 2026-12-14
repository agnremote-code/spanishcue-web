"use client";
import { useState } from "react";
import styles from "../growth/growth.module.css";

/** Copies the whole «Listo para clase» block, source line included (public copy, no data). */
export default function CopyBlock({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); }
  };
  return <button type="button" className={styles.secondaryButton} onClick={copy}>{copied ? "Copiado" : "Copiar el bloque"}</button>;
}
