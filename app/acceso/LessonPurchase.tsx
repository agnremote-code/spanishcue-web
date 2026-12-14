"use client";

import { useRef, useState } from "react";

export type PaddleEvent = { name?: string; data?: { transaction_id?: string } };
type PaddleApi = {
  Initialize: (options: { token: string; eventCallback?: (event: PaddleEvent) => void }) => void;
  Update?: (options: { eventCallback?: (event: PaddleEvent) => void }) => void;
  Checkout: { open: (options: { transactionId: string; settings?: Record<string, string> }) => void };
};
export type PaddleWindow = Window & { Paddle?: PaddleApi; __spanishcuePaddleInitialized?: boolean };

export function loadPaddle(): Promise<PaddleApi> {
  const w = window as PaddleWindow;
  if (w.Paddle) return Promise.resolve(w.Paddle);
  return new Promise((resolve, reject) => {
    const id = "spanishcue-paddle-js";
    const script = (document.getElementById(id) as HTMLScriptElement | null) ?? Object.assign(document.createElement("script"), { id, src: "https://cdn.paddle.com/paddle/v2/paddle.js", async: true });
    script.addEventListener("load", () => w.Paddle ? resolve(w.Paddle) : reject(new Error("paddle_missing")), { once: true });
    script.addEventListener("error", () => reject(new Error("paddle_load_failed")), { once: true });
    if (!script.isConnected) document.head.appendChild(script);
  });
}

export type LessonGalleryImage = { src: string; alt: string };

/** «Clase suelta · US$4,90» block on the class paywall (texts literal, Ale 2026-12-01). */
export default function LessonPurchase({ lessonId, openHref, owned, gallery, dayPassHref, dayPassLine, annualLine }: {
  lessonId: number; openHref: string; owned: boolean; gallery: LessonGalleryImage[];
  dayPassHref: string | null; dayPassLine: string | null; annualLine: string | null;
}) {
  const [status, setStatus] = useState<"idle" | "busy" | "error">("idle");
  const [message, setMessage] = useState("");
  const starting = useRef(false);

  async function buy() {
    if (starting.current) return;
    starting.current = true;
    setStatus("busy");
    setMessage("");
    try {
      const response = await fetch("/api/billing/paddle/lesson-checkout", {
        method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" },
        body: JSON.stringify({ lessonId }),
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

  return (
    <div className={`lesson-sale${owned ? " is-owned" : ""}`} data-lesson-sale={lessonId}>
      {gallery.length > 0 && (
        <div className="lesson-sale-gallery">
          {gallery.map((image, index) => (
            <img key={image.src} src={image.src} alt={image.alt} width="320" height="200" loading={index ? "lazy" : "eager"}
              className={!owned && index > 0 ? "is-blurred" : undefined} />
          ))}
        </div>
      )}
      {owned ? (
        <>
          <span className="lesson-sale-badge">Tuya</span>
          <a className="lesson-sale-button" href={openHref}>Abrir clase</a>
          <small className="lesson-sale-micro">Acceso permanente. No caduca.</small>
          <a className="lesson-sale-secondary" href={`/api/billing/lesson/pdf?id=${lessonId}`} target="_blank" rel="noopener">Descargar PDF</a>
        </>
      ) : (
        <>
          <p className="lesson-sale-price">Esta clase · $4,90 · para siempre</p>
          <button type="button" className="lesson-sale-button" onClick={buy} disabled={status === "busy"} aria-busy={status === "busy"}>
            Comprar esta clase
          </button>
          <small className="lesson-sale-micro">Pago único. Acceso permanente. No es una suscripción. 30 días de garantía.</small>
          {message && <p className="lesson-sale-error" role="alert">{message}</p>}
          {dayPassHref && dayPassLine && <a className="lesson-sale-secondary" href={dayPassHref}>{dayPassLine}</a>}
        </>
      )}
      {annualLine && <p className="lesson-sale-position">{annualLine}</p>}
    </div>
  );
}
