"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import { createPortal } from "react-dom";
import CheckoutExit from "./CheckoutExit";
import Link from "next/link";
import { useI18n } from "../i18n/LocaleProvider";
import PaymentBrands from "./PaymentBrands";
import "./payment-options.css";
import { checkoutAttribution, trackMarketingEvent } from "../marketing/analytics";
import { consentFor } from "../privacy/consent";
import ArsPrice from "../marketing/ArsPrice";
import { MONTHLY_CENTS, PRICE_LABELS, QUARTERLY_CENTS, REGULAR_MONTHLY_CENTS, SITE_CLASS_COUNT, annualCentsAt, annualLabels, founderCountdownCopy, usd } from "../site-facts";

type FounderStatus = {
  dayPass?: { cardAvailable?: boolean; priceUsd?: number };
  founderClose?: { closesAt?: string; open?: boolean };
  annualPass?: { cardAvailable?: boolean; priceUsd?: number; thenPriceUsd?: number; eligible?: boolean | null };
  limit: number;
  remaining: number;
  available: boolean;
  checkoutLive: boolean;
  checkoutAvailable: boolean;
  paddleCheckoutAvailable?: boolean;
  trialCheckoutAvailable?: boolean;
  annualCheckoutAvailable?: boolean;
  /** The annual the server charges right now (US$99 for new buyers after the founder close, 2026-12-15). */
  annualPriceUsd?: number;
  paypalPriceUsd?: number;
  /** «Primera semana por US$0,99»; `eligible` is null until the teacher signs in. */
  promoWeek?: { available?: boolean; cardAvailable?: boolean; paypalAvailable?: boolean; endsAt?: number; eligible?: boolean | null };
  /** «10% de descuento» on the first month (card only); `eligible` is null until the teacher signs in. */
  discount10?: { cardAvailable?: boolean; percent?: number; priceUsd?: number; thenPriceUsd?: number; eligible?: boolean | null };
  mode: "sandbox" | "live";
};

/** The annual the checkout charges: the server's figure once loaded, else the price by this clock. */
function annualNow(status: { annualPriceUsd?: number } | null | undefined) {
  const fromServer = Math.round((status?.annualPriceUsd ?? 0) * 100);
  return fromServer > 0 ? fromServer : annualCentsAt();
}

type PaddleEvent = {
  name?: string;
  data?: { transaction_id?: string };
};

type PaddleApi = {
  Initialize: (options: { token: string; eventCallback?: (event: PaddleEvent) => void }) => void;
  Update?: (options: { eventCallback?: (event: PaddleEvent) => void }) => void;
  Checkout: {
    open: (options: {
      transactionId: string;
      settings?: {
        displayMode?: "overlay";
        theme?: "light" | "dark";
        variant?: "one-page" | "multi-page";
        locale?: string;
        showAddDiscounts?: boolean;
      };
    }) => void;
  };
};

declare global {
  interface Window {
    Paddle?: PaddleApi;
    __spanishcuePaddleInitialized?: boolean;
  }
}

const paddleScriptId = "spanishcue-paddle-js";

// One founder-status request per page view, shared by every checkout on it
// (the paid landings render two), so both resolve in the same frame.
let founderStatusRequest: Promise<FounderStatus | null> | null = null;
function loadFounderStatus() {
  founderStatusRequest ??= fetch("/api/billing/founder-status", { credentials: "same-origin" })
    .then((response) => response.ok ? response.json() : null)
    .then((body: unknown) => body && typeof body === "object" && "remaining" in body && typeof body.remaining === "number" ? body as FounderStatus : null)
    .catch(() => null);
  return founderStatusRequest;
}

function loadPaddle() {
  if (window.Paddle) return Promise.resolve(window.Paddle);
  return new Promise<PaddleApi>((resolve, reject) => {
    const existing = document.getElementById(paddleScriptId) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener("load", () => window.Paddle ? resolve(window.Paddle) : reject(new Error("paddle_missing")), { once: true });
      existing.addEventListener("error", () => reject(new Error("paddle_load_failed")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.id = paddleScriptId;
    script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
    script.async = true;
    script.onload = () => window.Paddle ? resolve(window.Paddle) : reject(new Error("paddle_missing"));
    script.onerror = () => reject(new Error("paddle_load_failed"));
    document.head.appendChild(script);
  });
}

/**
 * `variant="landing"` renders the same Paddle/PayPal flows as two plain plan
 * choices for acquisition landings: direct monthly subscription first,
 * PayPal second. Existing paid trials remain supported in the billing system.
 */
/** Shared «¿Qué te frenó?» sheet: one per button, opened when its Paddle checkout closes unpaid (2026-12-21). */
type ExitControl = { open: (retry: () => void, isDayPass: boolean) => void };
const EXIT_ANSWERED_KEY = "spanishcue.checkout-exit.shown";

export default function CheckoutButton(props: ComponentProps<typeof CheckoutButtonInner>) {
  const [exit, setExit] = useState<{ retry: () => void; isDayPass: boolean } | null>(null);
  // setExit is stable, so the opener never needs to change after the first render.
  const control = useRef<ExitControl>({
    open: (retry, isDayPass) => {
      // Once per browser session: a buyer who closes twice is not asked twice.
      try {
        if (window.sessionStorage.getItem(EXIT_ANSWERED_KEY)) return;
        window.sessionStorage.setItem(EXIT_ANSWERED_KEY, "1");
      } catch {}
      setExit({ retry, isDayPass });
    },
  });
  return <>
    <CheckoutButtonInner {...props} exitControl={control} />
    {exit && typeof document !== "undefined" && createPortal(
      <CheckoutExit isDayPass={exit.isDayPass} onClose={() => setExit(null)} onRetry={() => { const retry = exit.retry; setExit(null); retry(); }} />,
      document.body,
    )}
  </>;
}

function CheckoutButtonInner({ exitControl, signedIn, returnTo, variant = "default", plan = "monthly", paddleOnly = false, discount10 = false, only, label, inlineConsent = false, planExtras = true, placement = "paywall", onPaddleOverlayChange }: { exitControl?: { current: ExitControl }; signedIn: boolean; /** GA4 `placement` of the click (custom dimension since 2026-12-11). */ placement?: string; /** With `variant="plan"`: show the trust and after-payment lines under the button (off for a second button on the same card). */ planExtras?: boolean; /** The page shows the immediate-access consent sentence right under the button (like the /pricing plan cards), so no checkbox. */ inlineConsent?: boolean; returnTo: string; variant?: "default" | "landing" | "plan"; /** With `variant="plan"`: the one plan this card sells (the /pricing cards, Ale 2026-12-04). */ plan?: "monthly" | "annual"; onPaddleOverlayChange?: (open: boolean) => void; paddleOnly?: boolean; discount10?: boolean; /** One single offer button (the day pass, or the year after it). */ only?: "daypass" | "annual88"; label?: string }) {
  const { locale, t } = useI18n();
  const [status, setStatus] = useState<"idle" | "paypal" | "paddle" | "confirming" | "error">("idle");
  const [message, setMessage] = useState("");
  const [founder, setFounder] = useState<FounderStatus | null | undefined>(undefined);
  // A synchronous guard: a double click lands before React re-renders the
  // disabled button, and must not open two checkouts.
  const starting = useRef(false);
  // Express request for immediate access + acknowledgement of losing the 14-day
  // withdrawal right (EU Directive 2011/83 art. 16(m), Spain TRLGDCU art. 103(m)).
  // Never pre-ticked; every payment button asks for it before opening a checkout.
  const [waiver, setWaiver] = useState(false);
  const [waiverNudge, setWaiverNudge] = useState(false);
  const waiverRef = useRef<HTMLInputElement>(null);
  function waiverMissing() {
    // The /pricing plan cards sell in one click: the consent sentence sits next to «Contratar»,
    // and pressing it is the express request (Ale, 2026-12-04).
    if (waiver || variant === "plan" || inlineConsent) return false;
    setWaiverNudge(true);
    waiverRef.current?.focus();
    waiverRef.current?.scrollIntoView?.({ block: "center", behavior: "smooth" });
    return true;
  }
  function waiverBox() {
    if (variant === "plan" || inlineConsent) return null;
    const es = locale === "es";
    // The day pass is a single payment outside the 30-day guarantee (/pase and /refunds say so): its consent line
    // must not promise the guarantee, as the shared sentence did until 2026-12-21.
    const pass = only === "daypass";
    return <label className={`checkout-waiver${waiverNudge && !waiver ? " checkout-waiver-nudge" : ""}`}>
      <input ref={waiverRef} type="checkbox" checked={waiver} onChange={(event) => { setWaiver(event.target.checked); if (event.target.checked) setWaiverNudge(false); }} />
      <span>{pass
        ? (es
          ? <>Quiero acceso inmediato a SpanishCue PRO y acepto que, al empezar a usarlo, pierdo el derecho de desistimiento de 14 días. El pase es un pago único: no se renueva y no entra en la <Link href="/refunds">garantía de 30 días</Link> de las suscripciones.</>
          : <>I want immediate access to SpanishCue PRO and I accept that, once it starts, I lose the 14-day right of withdrawal. The pass is a single payment: it does not renew and is not covered by the <Link href="/refunds">30-day guarantee</Link> for subscriptions.</>)
        : es
        ? <>Quiero acceso inmediato a SpanishCue PRO y acepto que, al empezar a usarlo, pierdo el derecho de desistimiento de 14 días. La <Link href="/refunds">garantía de 30 días</Link> de mi primer pago sigue vigente.</>
        : <>I want immediate access to SpanishCue PRO and I accept that, once it starts, I lose the 14-day right of withdrawal. The <Link href="/refunds">30-day guarantee</Link> on my first payment still applies.</>}</span>
      {waiverNudge && !waiver && <small role="alert">{es ? "Marca la casilla para continuar con el pago." : "Tick the box to continue to payment."}</small>}
    </label>;
  }

  useEffect(() => {
    let active = true;
    loadFounderStatus().then((body) => { if (active) setFounder(body); });
    return () => { active = false; };
  }, []);

  async function emitPaidConversion(subscriptionId: string) {
    if (!consentFor("analytics") && !consentFor("marketing")) return;
    try {
      const response = await fetch("/api/billing/conversion", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ subscriptionId }),
      });
      if (!response.ok || response.status === 204) return;
      const body = await response.json() as { transactionId?: unknown; value?: unknown; currency?: unknown; plan?: unknown };
      if (typeof body.transactionId === "string"
          && typeof body.value === "number" && Number.isFinite(body.value) && body.value > 0
          && typeof body.currency === "string" && /^[A-Z]{3}$/.test(body.currency)) {
        trackMarketingEvent("subscription_first_paid", {
          transaction_id: body.transactionId,
          value: body.value,
          currency: body.currency,
          plan: body.plan === "trial" ? "trial" : body.plan === "annual" ? "annual" : "monthly",
        });
      }
    } catch {}
  }

  async function confirmPaddle(transactionId: string) {
    setStatus("confirming");
    for (let attempt = 0; attempt < 8; attempt += 1) {
      try {
        const response = await fetch("/api/billing/paddle/confirm", {
          method: "POST",
          credentials: "same-origin",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ transactionId }),
        });
        const body = await response.json() as { accessConfirmed?: unknown; paymentConfirmed?: unknown; subscriptionId?: unknown };
        if (!signedIn && response.ok && body.paymentConfirmed === true) {
          window.location.assign("/pro/claim?provider=paddle");
          return;
        }
        if (response.ok && body.accessConfirmed === true && (typeof body.subscriptionId === "string" || only === "daypass")) {
          if (typeof body.subscriptionId === "string") await emitPaidConversion(body.subscriptionId);
          window.location.assign(returnTo);
          return;
        }
      } catch {}
      await new Promise((resolve) => window.setTimeout(resolve, 1500));
    }
    window.location.assign(signedIn ? "/cuenta?checkout=paddle" : "/pro/claim?provider=paddle");
  }

  async function checkoutPaddle(offer: "monthly" | "trial" | "annual" | "promo" | "discount10" | "daypass" | "annual88" | "quarterly" = "monthly") {
    if (starting.current || waiverMissing()) return;
    trackMarketingEvent("cta_click", { placement, cta_type: "subscribe_card", signed_in: signedIn });
    if (!founder?.available || !founder.paddleCheckoutAvailable || (offer === "trial" && !founder.trialCheckoutAvailable) || ((offer === "annual" || offer === "quarterly") && !founder.annualCheckoutAvailable) || (offer === "promo" && !founder.promoWeek?.cardAvailable) || (offer === "discount10" && !founder.discount10?.cardAvailable) || (offer === "daypass" && !founder.dayPass?.cardAvailable) || (offer === "annual88" && (!founder.annualPass?.cardAvailable || founder.annualPass.eligible !== true))) return;
    starting.current = true;
    // One checkout_start per opened checkout; `plan` tells the trial apart and
    // `value` is the first real charge. Starting a checkout is not a purchase.
    trackMarketingEvent("checkout_start", { placement, plan: offer, value: offer === "trial" ? 2 : offer === "annual" ? annualNow(founder) / 100 : offer === "quarterly" ? QUARTERLY_CENTS / 100 : MONTHLY_CENTS / 100, ...(offer === "promo" ? { value: 0.99 } : offer === "discount10" ? { value: founder.discount10?.priceUsd ?? 17.91 } : offer === "daypass" ? { value: 1 } : offer === "annual88" ? { value: 88 } : {}), currency: "USD", method: "paddle" });
    setStatus("paddle");
    setMessage("");
    try {
      const response = await fetch("/api/billing/paddle/checkout", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ returnTo, offer, attribution: checkoutAttribution() }),
      });
      const body = await response.json() as { transactionId?: unknown; clientToken?: unknown; claimUrl?: unknown; error?: unknown };
      if (response.ok && body.claimUrl === "/pro/claim?provider=paddle") {
        window.location.assign(body.claimUrl);
        return;
      }
      if (!response.ok || typeof body.transactionId !== "string" || typeof body.clientToken !== "string") {
        throw new Error(typeof body.error === "string" ? body.error : "No pudimos abrir el pago con tarjeta.");
      }
      const paddle = await loadPaddle();
      let completed = false;
      const callback = (event: PaddleEvent) => {
        if (event.name === "checkout.closed" || event.name === "checkout.error") onPaddleOverlayChange?.(false);
        if (event.name === "checkout.closed" && !completed && locale === "es") exitControl?.current.open(() => void checkoutPaddle(offer), offer === "daypass");
        if (event.name !== "checkout.completed") return;
        completed = true;
        const transactionId = event.data?.transaction_id || body.transactionId as string;
        void confirmPaddle(transactionId);
      };
      if (!window.__spanishcuePaddleInitialized) {
        paddle.Initialize({ token: body.clientToken, eventCallback: callback });
        window.__spanishcuePaddleInitialized = true;
      } else {
        paddle.Update?.({ eventCallback: callback });
      }
      // Release a host native dialog before Paddle mounts its body-level overlay.
      onPaddleOverlayChange?.(true);
      paddle.Checkout.open({
        transactionId: body.transactionId,
        settings: {
          displayMode: "overlay",
          theme: "light",
          variant: "one-page",
          locale: locale === "es" ? "es" : "en",
          // No coupon box: buyers leave to hunt for a code that does not exist (no public discounts).
          showAddDiscounts: false,
        },
      });
      setStatus("idle");
    } catch (error) {
      onPaddleOverlayChange?.(false);
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "No pudimos abrir el pago con tarjeta.");
    } finally {
      starting.current = false;
    }
  }

  const checkoutPayPal = () => startPayPal("monthly");

  async function startPayPal(offer: "monthly" | "promo") {
    if (starting.current || waiverMissing()) return;
    trackMarketingEvent("cta_click", { placement: "paywall", cta_type: "subscribe_paypal", signed_in: signedIn });
    if (!founder?.available || !founder.checkoutLive || (offer === "promo" && !founder.promoWeek?.paypalAvailable)) return;
    starting.current = true;
    trackMarketingEvent("checkout_start", { plan: offer === "promo" ? "promo" : "paypal", value: offer === "promo" ? 0.99 : founder.paypalPriceUsd ?? 15, currency: "USD", method: "paypal" });
    setStatus("paypal"); setMessage("");
    try {
      const response = await fetch("/api/billing/checkout", {
        method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify(offer === "promo" ? { returnTo, offer } : { returnTo }),
      });
      const body = await response.json() as { approvalUrl?: unknown; claimUrl?: unknown; error?: unknown };
      if (response.ok && body.claimUrl === "/pro/claim?provider=paypal") {
        window.location.assign(body.claimUrl);
        return;
      }
      if (!response.ok || typeof body.approvalUrl !== "string") {
        throw new Error(typeof body.error === "string" ? body.error : t("checkout.error"));
      }
      window.location.assign(body.approvalUrl);
    } catch (error) {
      starting.current = false;
      setStatus("error"); setMessage(error instanceof Error ? error.message : t("checkout.error"));
    }
  }

  const busy = status === "paypal" || status === "paddle" || status === "confirming";

  /** The promo week, above the regular plans: one button and a short App Store style renewal line. */
  function promoWeekOffer(loaded: FounderStatus | null) {
    const promo = loaded?.promoWeek;
    if (!loaded?.available || !promo?.available || promo.eligible === false) return null;
    const es = locale === "es";
    const accountHref = `/ingresar?modo=registro&returnTo=${encodeURIComponent(`/acceso?returnTo=${encodeURIComponent(returnTo)}`)}`;
    return <div className="checkout-promo">
      {signedIn ? <>
        {promo.cardAvailable && <button className="checkout-promo-button" type="button" onClick={() => checkoutPaddle("promo")} disabled={busy}>
          {status === "paddle" || status === "confirming" ? (es ? "Abriendo el pago…" : "Opening checkout…") : (es ? "Probar PRO US$0,99 · tarjeta" : "Try PRO US$0.99 · card")}
        </button>}
        {!paddleOnly && promo.paypalAvailable && <button className="checkout-promo-button checkout-promo-paypal" type="button" onClick={() => startPayPal("promo")} disabled={busy}>
          {status === "paypal" ? t("checkout.openingPayPal") : (es ? "Probar PRO US$0,99 · PayPal" : "Try PRO US$0.99 · PayPal")}
        </button>}
      </> : <a className="checkout-promo-button" href={accountHref} onClick={() => trackMarketingEvent("cta_click", { placement: "paywall", cta_type: "promo_week_account", signed_in: false })}>
        {es ? "Probar PRO US$0,99" : "Try PRO US$0.99"}
      </a>}
      <p className="checkout-promo-terms">{es
        ? `US$0,99 los primeros 10 días. Luego se renueva automáticamente a ${usd(REGULAR_MONTHLY_CENTS, "es")}/mes. Cancelas cuando quieras.`
        : `US$0.99 for the first 10 days. Then renews automatically at ${usd(REGULAR_MONTHLY_CENTS, "en")}/month. Cancel anytime.`}</p>
    </div>;
  }
  /** The 10% offer, reached from its card (/acceso?oferta=descuento10): it takes the promo week's place.
   * Once the promo week has ended (Omega, 2026-12-01) it is the entry offer on every checkout. */
  function discount10Offer(loaded: FounderStatus | null) {
    const offer = loaded?.discount10;
    if (!(discount10 || (loaded && !loaded.promoWeek?.available)) || !loaded?.available || !offer?.cardAvailable || offer.eligible === false) return null;
    const es = locale === "es";
    const money = (usd: number) => es ? usd.toFixed(2).replace(".", ",") : usd.toFixed(2);
    const first = money(offer.priceUsd ?? 17.91), then = money(offer.thenPriceUsd ?? REGULAR_MONTHLY_CENTS / 100);
    // No account needed: Paddle opens here and the account is created after payment from its email.
    return <div className="checkout-promo">
      <button className="checkout-promo-button" type="button" onClick={() => checkoutPaddle("discount10")} disabled={busy}>
        {status === "paddle" || status === "confirming" ? (es ? "Abriendo el pago…" : "Opening checkout…") : (es ? `Reclamar 10 % · US$${first} el primer mes` : `Claim 10% off · US$${first} first month`)}
      </button>
      <p className="checkout-promo-terms">{es
        ? `Tarjeta: US$${first} el primer mes. Luego se renueva automáticamente a US$${then}/mes. Cancelas cuando quieras.`
        : `Card: US$${first} for the first month. Then renews automatically at US$${then}/month. Cancel anytime.`}</p>
    </div>;
  }
  // The landing variant renders its final layout (disabled) while the status
  // loads, so the purchase controls never push the rest of the page down.
  if (variant === "plan") return planCheckout(founder);
  if (variant === "landing" && founder === undefined) return landingCheckout(null);
  // A single-offer button (day pass, annual after the pass) also renders its final layout, disabled, while the
  // status loads. The server HTML then carries the real offer («Empezar mis 24 horas · $1») instead of
  // «Comprobando disponibilidad…», which ChatGPT read on 2026-12-21 as «maybe the pass cannot be bought».
  if (only && label && founder === undefined) return <div className="checkout-action checkout-only">
    {waiverBox()}
    <button className="checkout-promo-button" type="button" disabled>{label}</button>
  </div>;
  if (founder === undefined) return <div className="checkout-action" aria-live="polite"><p>{locale === "es" ? "Comprobando disponibilidad…" : "Checking availability…"}</p></div>;

  if (!founder?.checkoutAvailable) return <div className="checkout-action">
    <strong className="checkout-availability closed">{locale === "es" ? "Lanzamiento próximo · sin cobros todavía" : "Launching soon · no charges yet"}</strong>
    <Link className="checkout-free-link" href="/el-hotel-de-lo-imposible">{locale === "es" ? "Abrir una clase gratis" : "Open a free lesson"} →</Link>
    <p>{locale === "es" ? "Este enlace no inicia una suscripción." : "This link does not start a subscription."}</p>
  </div>;

  if (variant === "landing") return landingCheckout(founder);

  // The year after the pass needs the pass's account: signed out (the pass mail opened on another device), the
  // button used to sit disabled with no word. Now it says how to get it; an account that cannot have it sees the plans.
  if (only === "annual88" && founder.annualPass?.cardAvailable && founder.annualPass.eligible !== true) {
    const signedOut = founder.annualPass.eligible === null || founder.annualPass.eligible === undefined;
    const here = typeof window === "undefined" ? "/pase/terminado" : window.location.pathname;
    return <div className="checkout-action checkout-only">
      {signedOut
        ? <Link className="checkout-free-link" href={`/acceso?returnTo=${encodeURIComponent(here)}`}>{locale === "es" ? "Entrar con el email del pase" : "Sign in with your pass email"}</Link>
        : <Link className="checkout-free-link" href="/pricing">{locale === "es" ? "Ver los planes" : "See the plans"}</Link>}
      <p className="checkout-price-note">{signedOut
        ? locale === "es" ? "El año con el dólar descontado se activa en la cuenta que compró el pase." : "The year with the dollar off is tied to the account that bought the pass."
        : locale === "es" ? "Esta cuenta no tiene un pase de un día, o ya tuvo una suscripción." : "This account has no day pass, or already had a subscription."}</p>
    </div>;
  }

  if (only) {
    const ready = only === "daypass" ? founder.dayPass?.cardAvailable : founder.annualPass?.cardAvailable && founder.annualPass.eligible === true;
    return <div className="checkout-action checkout-only">
      {waiverBox()}
      <button className="checkout-promo-button" type="button" onClick={() => checkoutPaddle(only)} disabled={busy || !ready}>
        {status === "paddle" || status === "confirming" ? (locale === "es" ? "Abriendo el pago…" : "Opening checkout…") : label}
      </button>
      {status === "error" && <small role="alert">{message}</small>}
    </div>;
  }

  return <div className="checkout-action">
    {founder.mode === "sandbox" && <strong className="checkout-availability closed">{locale === "es" ? "PRUEBA SANDBOX · no es un cobro real" : "SANDBOX TEST · not a real charge"}</strong>}
    {/* The founder counter really closes on FOUNDER_PRICE_CLOSES_AT (server clock): after it, no counter at all. */}
    {founder.founderClose?.open !== false && <strong className={`checkout-availability ${founder.available ? "" : "closed"}`}>
      {founder.available
        ? locale === "es" ? founder.founderClose?.open ? founderCountdownCopy(founder.remaining).counter : `${founder.remaining} de ${founder.limit} lugares disponibles` : `${founder.remaining} of ${founder.limit} places available`
        : locale === "es" ? "Oferta fundadora completa" : "Founder offer fully claimed"}
    </strong>}

    {waiverBox()}

    {discount10Offer(founder) ?? promoWeekOffer(founder)}

    {/* The annual is the featured plan; the monthly is the secondary alternative (owner, 2026-12-01). */}
    {founder.annualCheckoutAvailable && (
      <button className="checkout-card-button checkout-annual-button" type="button" onClick={() => checkoutPaddle("annual")} disabled={busy || !founder.available}>
        {locale === "es" ? `Plan anual · ${annualLabels(annualNow(founder), "es").annual} · ${annualLabels(annualNow(founder), "es").perClass}` : `Annual plan · ${annualLabels(annualNow(founder), "en").annual} · ${annualLabels(annualNow(founder), "en").perClass}`} <span className="checkout-save-badge">{annualLabels(annualNow(founder), locale === "es" ? "es" : "en").saveUpper}</span>
        <PaymentBrands /><span className="sr-only">Visa, Mastercard, American Express</span>
      </button>
    )}
    {founder.annualCheckoutAvailable && <p className="checkout-price-note">{locale === "es" ? `Tarjeta: ${usd(annualNow(founder), "es")} ahora y cada año. Precio final, impuestos incluidos.` : `Card: ${usd(annualNow(founder), "en")} now and every year. Final price, taxes included.`}<ArsPrice usd={annualNow(founder) / 100} /></p>}

    {/* The 3-month plan (Ale, 2026-12-03): between the year and the month, card only. */}
    {founder.annualCheckoutAvailable && (
      <button className="checkout-card-button checkout-quarterly-button" type="button" onClick={() => checkoutPaddle("quarterly")} disabled={busy || !founder.available}>
        {locale === "es" ? `Plan de 3 meses · ${PRICE_LABELS.es.quarterly}` : `3-month plan · ${PRICE_LABELS.en.quarterly}`}
        <PaymentBrands /><span className="sr-only">Visa, Mastercard, American Express</span>
      </button>
    )}
    {founder.annualCheckoutAvailable && <p className="checkout-price-note">{locale === "es" ? `Tarjeta: ${usd(QUARTERLY_CENTS, "es")} ahora y cada 3 meses. Precio final, impuestos incluidos.` : `Card: ${usd(QUARTERLY_CENTS, "en")} now and every 3 months. Final price, taxes included.`}<ArsPrice usd={QUARTERLY_CENTS / 100} /></p>}

    {founder.paddleCheckoutAvailable && (
      <button className="checkout-card-button" type="button" onClick={() => checkoutPaddle("monthly")} disabled={busy || !founder.available}>
        {status === "paddle" || status === "confirming"
          ? (locale === "es" ? "Procesando pago…" : "Processing payment…")
          : (locale === "es" ? `Pagar con tarjeta · ${PRICE_LABELS.es.monthly}` : `Pay by card · ${PRICE_LABELS.en.monthly}`)}
        <PaymentBrands /><span className="sr-only">Visa, Mastercard, American Express</span>
      </button>
    )}

    {founder.paddleCheckoutAvailable && <p className="checkout-price-note">{locale === "es" ? `Tarjeta: ${usd(MONTHLY_CENTS, "es")} ahora y cada mes. Precio final, impuestos incluidos.` : `Card: ${usd(MONTHLY_CENTS, "en")} now and every month. Final price, taxes included.`}<ArsPrice usd={MONTHLY_CENTS / 100} /></p>}

    {founder.checkoutLive && (
      <button className="checkout-paypal-button" type="button" onClick={checkoutPayPal} disabled={busy || !founder.available}>
        {status === "paypal"
          ? t("checkout.openingPayPal")
           : (locale === "es" ? `Pagar con PayPal · ${usd(Math.round((founder.paypalPriceUsd ?? 15) * 100), "es")}/mes` : `Pay with PayPal · ${usd(Math.round((founder.paypalPriceUsd ?? 15) * 100), "en")}/month`)}
        <PaymentBrands paypal />
      </button>
    )}

    <p>{locale === "es"
      ? "Paga primero. Después vinculas la compra a tu cuenta para entrar a PRO."
      : "Pay first, then link the purchase to your account for PRO access."}</p>
    {status === "error" && <small role="alert">{message}</small>}
  </div>;

  /** One plan card on /pricing: a single big «Contratar» that opens the checkout, PayPal as a quiet alternative. */
  function planCheckout(loaded: FounderStatus | null | undefined) {
    const es = locale === "es";
    const pending = loaded === undefined;
    const open = Boolean(loaded?.available && loaded.checkoutAvailable);
    const paddleBusy = status === "paddle" || status === "confirming";
    if (loaded === null || (loaded && !loaded.checkoutAvailable)) return <div className="checkout-action checkout-plan">
      <button className="checkout-plan-button" type="button" disabled>{es ? "Próximamente" : "Coming soon"}</button>
    </div>;
    const cardOk = plan === "annual" ? (pending || Boolean(loaded?.annualCheckoutAvailable)) : (pending || Boolean(loaded?.paddleCheckoutAvailable));
    const paypalOk = plan === "monthly" && !paddleOnly && Boolean(loaded?.checkoutLive);
    const primary = cardOk ? () => checkoutPaddle(plan) : paypalOk ? checkoutPayPal : undefined;
    return <div className="checkout-action checkout-plan" aria-busy={pending}>
      {loaded?.mode === "sandbox" && <strong className="checkout-availability closed">{es ? "PRUEBA SANDBOX · no es un cobro real" : "SANDBOX TEST · not a real charge"}</strong>}
      {loaded && !loaded.available && <strong className="checkout-availability closed">{es ? "Oferta fundadora completa" : "Founder offer fully claimed"}</strong>}
      <button className="checkout-plan-button" type="button" onClick={primary} disabled={busy || pending || !open || !primary}>
        {paddleBusy || status === "paypal" ? (es ? "Abriendo el pago…" : "Opening checkout…") : plan === "annual" ? (es ? `Desbloquear las ${SITE_CLASS_COUNT} clases` : `Unlock all ${SITE_CLASS_COUNT} lessons`) : (es ? "Empezar PRO mensual" : "Start PRO monthly")}
      </button>
      {/* 2026-12-11 (fuga de precios): trust right under the button, in positive, and what happens after paying. */}
      {planExtras && <p className="checkout-plan-trust"><PaymentBrands /><span>{es ? "Pago seguro con Paddle · Garantía de 30 días" : "Secure payment with Paddle · 30-day guarantee"}</span></p>}
      {planExtras && <p className="checkout-plan-after">{signedIn
        ? (es ? "PRO se activa en tu cuenta en cuanto se confirma el pago." : "PRO turns on in your account as soon as the payment is confirmed.")
        : (es ? "Después de pagar entras con el mismo email y PRO queda activo." : "After paying, sign in with the same email and PRO is active.")}</p>}
      {cardOk && paypalOk && <button className="checkout-plan-paypal" type="button" onClick={checkoutPayPal} disabled={busy || !open}>
        {es ? "o pagar con PayPal" : "or pay with PayPal"}
      </button>}
      {/* The real founder counter (server), only on the annual card and only while the founder price is open. */}
      {plan === "annual" && loaded?.available && loaded.founderClose?.open && <p className="checkout-plan-founder">{founderCountdownCopy(loaded.remaining).counter}</p>}
      {status === "error" && <small role="alert">{message}</small>}
    </div>;
  }

  function landingCheckout(loaded: FounderStatus | null) {
    const es = locale === "es";
    const paddleBusy = status === "paddle" || status === "confirming";
    const pending = loaded === null;
    const offer = loaded ?? { available: false, mode: "live", paddleCheckoutAvailable: true, trialCheckoutAvailable: true, checkoutLive: true, paypalPriceUsd: undefined } as Pick<FounderStatus, "available" | "mode" | "paddleCheckoutAvailable" | "trialCheckoutAvailable" | "checkoutLive" | "paypalPriceUsd">;
    return <div className="checkout-action checkout-landing" aria-busy={pending}>
      {offer.mode === "sandbox" && <strong className="checkout-availability closed">{es ? "PRUEBA SANDBOX · no es un cobro real" : "SANDBOX TEST · not a real charge"}</strong>}
      {!pending && !offer.available && <strong className="checkout-availability closed">{es ? "Oferta fundadora completa" : "Founder offer fully claimed"}</strong>}
      {waiverBox()}
      {discount10Offer(loaded) ?? promoWeekOffer(loaded)}
      <div className="checkout-landing-plans">
        {/* The annual first and by default, with its per-lesson anchor (Ale, 2026-12-03). */}
        {offer.paddleCheckoutAvailable && (pending || loaded?.annualCheckoutAvailable) && <div className="checkout-landing-plan checkout-landing-annual">
          <button className="checkout-card-button checkout-annual-button" type="button" onClick={() => checkoutPaddle("annual")} disabled={busy || !offer.available}>
            {paddleBusy ? (es ? "Abriendo el pago…" : "Opening checkout…") : (es ? `Plan anual · ${annualLabels(annualNow(loaded), "es").annual} · ${annualLabels(annualNow(loaded), "es").perClass}` : `Annual plan · ${annualLabels(annualNow(loaded), "en").annual} · ${annualLabels(annualNow(loaded), "en").perClass}`)}
          </button>
          <span>{es ? `Tarjeta: ${usd(annualNow(loaded), "es")} ahora y cada año. Precio final, impuestos incluidos.` : `Card: ${usd(annualNow(loaded), "en")} now and every year. Final price, taxes included.`}<ArsPrice usd={annualNow(loaded) / 100} /></span>
        </div>}
        {offer.paddleCheckoutAvailable && <div className="checkout-landing-plan checkout-landing-monthly">
          <button className="checkout-card-button" type="button" onClick={() => checkoutPaddle("monthly")} disabled={busy || !offer.available}>
            {paddleBusy ? (es ? "Abriendo el pago…" : "Opening checkout…") : (es ? `Suscríbete · ${PRICE_LABELS.es.monthly}` : `Subscribe · ${PRICE_LABELS.en.monthly}`)}
          </button>
          <span className="checkout-landing-cards"><PaymentBrands /></span>
          <span>{es ? `Tarjeta: ${usd(MONTHLY_CENTS, "es")} ahora y cada mes. Precio final, impuestos incluidos.` : `Card: ${usd(MONTHLY_CENTS, "en")} now and every month. Final price, taxes included.`}<ArsPrice usd={MONTHLY_CENTS / 100} /></span>
        </div>}
      </div>
      {!paddleOnly && offer.checkoutLive && <button className="checkout-landing-paypal" type="button" onClick={checkoutPayPal} disabled={busy || !offer.available}>
        {status === "paypal" ? t("checkout.openingPayPal") : <><PaymentBrands paypal /><span className="checkout-sr-only">{es ? `O paga con PayPal · ${usd(Math.round((offer.paypalPriceUsd ?? 15) * 100), "es")}/mes` : `Or pay with PayPal · ${usd(Math.round((offer.paypalPriceUsd ?? 15) * 100), "en")}/month`}</span><span className="checkout-paypal-price" aria-hidden="true">{usd(Math.round((offer.paypalPriceUsd ?? 15) * 100), es ? "es" : "en")}{es ? "/mes" : ""}</span></>}
      </button>}
      <p>{es
        ? "Paga primero. Después vinculas la compra a tu cuenta para entrar a PRO."
        : "Pay first, then link the purchase to your account for PRO access."}</p>
      {status === "error" && <small role="alert" className="checkout-landing-error">{message}</small>}
    </div>;
  }
}
