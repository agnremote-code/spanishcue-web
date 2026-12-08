"use client";
import { useState } from "react";

/** Mark one commission paid (with the PayPal reference) or void. Nothing here sends money. */
export default function CommissionActions({ id }: { id: number }) {
  const [reference, setReference] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  async function settle(status: "paid" | "void") {
    setState("busy"); setMessage("");
    const response = await fetch("/api/admin/referidos", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, status, reference }) }).catch(() => null);
    const body = response ? await response.json().catch(() => ({})) as { error?: string } : { error: "Sin conexión." };
    if (response?.ok) { setState("done"); setMessage(status === "paid" ? "Marcada como pagada." : "Anulada."); }
    else { setState("error"); setMessage(body.error ?? "No se pudo guardar."); }
  }
  if (state === "done") return <span>{message}</span>;
  return <span className="ref-actions">
    <input value={reference} onChange={(e) => setReference(e.target.value)} placeholder="Referencia PayPal" maxLength={120} aria-label="Referencia del pago de PayPal" />
    <button type="button" disabled={state === "busy"} onClick={() => settle("paid")}>Pagada</button>
    <button type="button" disabled={state === "busy"} onClick={() => settle("void")}>Anular</button>
    {message && <small role="alert">{message}</small>}
  </span>;
}
