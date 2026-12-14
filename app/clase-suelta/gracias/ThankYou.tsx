"use client";

import { useEffect, useState } from "react";

type Status = { status: "pending" } | { status: "paid"; owned: boolean; pack?: boolean; lessonId: number; title: string; path: string | null; emailHint: string };

/** After «Comprar esta clase»: waits for Paddle's confirmation (read server-side), then opens the
 * class, or asks the buyer to sign in or create the account with the payment email. */
export default function ThankYou() {
  const [state, setState] = useState<Status | { status: "error" }>({ status: "pending" });
  useEffect(() => {
    const txn = new URLSearchParams(window.location.search).get("txn") || "";
    let tries = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const poll = async () => {
      tries += 1;
      const body = await fetch(`/api/billing/lesson/status?txn=${encodeURIComponent(txn)}`, { credentials: "same-origin" })
        .then(r => r.ok ? r.json() : null).catch(() => null) as Status | null;
      if (body?.status === "paid") { setState(body); return; }
      if (tries >= 20) { setState({ status: "error" }); return; }
      timer = setTimeout(poll, 1500);
    };
    void poll();
    return () => clearTimeout(timer);
  }, []);

  const returnTo = state.status === "paid" && state.path ? state.path : "/";
  return (
    <main className="pro-result" id="main-content">
      <span>{state.status === "paid" && state.pack ? "PACK DE GRAMÁTICA" : "CLASE SUELTA"}</span>
      {state.status === "pending" && <><h1>Confirmando tu pago</h1><p>Esto tarda unos segundos.</p></>}
      {state.status === "error" && <><h1>Tu pago está en camino</h1><p>Paddle todavía no lo confirmó. Te llegó el recibo por email: vuelve a abrir esta página en un minuto o escríbenos desde Contacto.</p></>}
      {state.status === "paid" && state.owned && <>
        <h1>{state.title}</h1>
        <p className="lesson-sale-badge">Tuya</p>
        <a className="pro-success-button" href={returnTo}>{state.pack ? "Ver las clases del pack" : "Abrir clase"}</a>
        <p className="pro-success-note">Acceso permanente. No caduca.</p>
        {!state.pack && <a className="pro-secondary" href={`/api/billing/lesson/pdf?id=${state.lessonId}`} target="_blank" rel="noopener">Descargar PDF</a>}
      </>}
      {state.status === "paid" && !state.owned && <>
        <h1>{state.title}</h1>
        <p>Pago confirmado. {state.pack ? "Tu pack queda guardado" : "Tu clase queda guardada"} con el email {state.emailHint}. Entra o crea tu cuenta gratis con ese mismo email para {state.pack ? "abrir sus clases" : "abrirla"}.</p>
        <a className="pro-success-button" href={`/ingresar?modo=crear&returnTo=${encodeURIComponent(returnTo)}`}>Crear mi cuenta</a>
        <a className="pro-secondary" href={`/ingresar?modo=entrar&returnTo=${encodeURIComponent(returnTo)}`}>Ya tengo cuenta</a>
      </>}
    </main>
  );
}
