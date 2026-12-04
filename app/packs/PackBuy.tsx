"use client";

import { useRef, useState } from "react";
import { loadPaddle, type PaddleEvent, type PaddleWindow } from "../acceso/LessonPurchase";

/** «Comprar el pack»: the same Paddle overlay as the single class, for one level pack. */
export default function PackBuy({ level, label, openHref }: { level: string; label: string; openHref: string }) {
  const [status, setStatus] = useState<"idle" | "busy" | "error">("idle");
  const [message, setMessage] = useState("");
  const starting = useRef(false);

  async function buy() {
    if (starting.current) return;
    starting.current = true;
    setStatus("busy");
    setMessage("");
    try {
      const response = await fetch("/api/billing/paddle/pack-checkout", {
        method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" },
        body: JSON.stringify({ level }),
      });
      const body = await response.json().catch(() => ({})) as { owned?: boolean; transactionId?: string; clientToken?: string; error?: string };
      if (response.ok && body.owned) { window.location.assign(openHref); return; }
      if (!response.ok || !body.transactionId || !body.clientToken) throw new Error(body.error || "No pudimos abrir el pago con tarjeta.");
      const paddle = await loadPaddle();
      const transactionId = body.transactionId;
      const callback = (event: PaddleEvent) => {
        if (event.name !== "checkout.completed") return;
        window.location.assign(`/clase-suelta/gracias?txn=${encodeURIComponent(event.data?.transaction_id || transactionId)}`);
      };
      const w = window as PaddleWindow;
      if (!w.__spanishcuePaddleInitialized) {
        paddle.Initialize({ token: body.clientToken, eventCallback: callback });
        w.__spanishcuePaddleInitialized = true;
      } else {
        paddle.Update?.({ eventCallback: callback });
      }
      paddle.Checkout.open({ transactionId, settings: { displayMode: "overlay", theme: "light", variant: "one-page", locale: "es" } });
      setStatus("idle");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "No pudimos abrir el pago con tarjeta.");
    } finally {
      starting.current = false;
    }
  }

  return <div className="pack-buy" data-pack-buy={level}>
    <button type="button" className="lesson-sale-button" onClick={buy} disabled={status === "busy"}>{status === "busy" ? "Abriendo el pago…" : label}</button>
    {status === "error" && <p className="lesson-sale-error" role="alert">{message}</p>}
  </div>;
}
