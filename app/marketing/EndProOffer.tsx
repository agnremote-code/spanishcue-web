import Link from "next/link";
import CheckoutButton from "../acceso/CheckoutButton";
import { DAY_PASS_CENTS, DAY_PASS_HOURS, SITE_CLASS_COUNT, annualCentsAt, dollars, usd } from "../site-facts";

/**
 * Owner 2026-12-12 («nadie compra… abajo a comprar, desbloquear, MUY TENTADORES, rojo si es necesario»).
 * The closing offer at the bottom of every teacher page that uses GrowthFooter (material-ele topics, levels,
 * formats and guides, exercise banks, the conjugator and its verbs): the reader who scrolled to the end is the
 * most interested one, and until now the page simply ended in the footer.
 * What the evidence we found supports, applied here: one high-contrast button (red on the site's blue/white),
 * the risk reversal right under it (30-day guarantee), a «see what you get» link next to the buy button, and the
 * annual checkout in ONE click (the /pricing «Desbloquear» button), with the US$1 day pass as the soft way in.
 * Static (prerendered pages): both languages are rendered and CSS keeps the one matching <html lang>; the block
 * shows only for visitors without PRO (body.has-free-bar, set by the layout; never in /material-ele/fichas-gratis).
 * Measured as cta_click/checkout_start placement=end_offer.
 */
export default function EndProOffer() {
  const annual = annualCentsAt();
  return <>
    <section className="end-pro-offer end-pro-offer-es" lang="es" aria-label="Desbloquear SpanishCue PRO" data-placement="end_offer">
      <p className="end-pro-offer-eyebrow">Para profes de español</p>
      <h2>Esto es solo una muestra. Las {SITE_CLASS_COUNT} clases completas ya están listas para dar.</h2>
      <ul>
        <li>Clases de A1 a C2 listas para proyectar: abres y das la clase.</li>
        <li>Teoría, audio, ejercicios con corrección y conversación en cada una.</li>
        <li>{usd(annual, "es")} al año: {usd(Math.round(annual / 12), "es")} al mes, {usd(Math.round(annual / SITE_CLASS_COUNT), "es")} por clase.</li>
      </ul>
      <div className="end-pro-offer-actions">
        <CheckoutButton signedIn={false} returnTo="/" variant="plan" plan="annual" placement="end_offer" />
        <small>Al pagar pides acceso inmediato y aceptas que, al empezar a usarlo, pierdes el derecho de desistimiento de 14 días.</small>
        <p className="end-pro-offer-links">
          <Link href="/" data-placement="end_offer_catalog">Ver todas las clases →</Link>
          <Link href="/pase" data-placement="end_offer_pass">o pruébalas {DAY_PASS_HOURS} h por {dollars(DAY_PASS_CENTS)}</Link>
        </p>
      </div>
    </section>
    <section className="end-pro-offer end-pro-offer-en" lang="en" aria-label="Unlock SpanishCue PRO" data-placement="end_offer">
      <p className="end-pro-offer-eyebrow">For Spanish teachers</p>
      <h2>This is just a sample. All {SITE_CLASS_COUNT} complete lessons are ready to teach.</h2>
      <ul>
        <li>A1 to C2 lessons ready to screen-share: open one and teach.</li>
        <li>Grammar, audio, self-correcting practice and conversation in every lesson.</li>
        <li>{usd(annual, "en")} a year: {usd(Math.round(annual / 12), "en")} a month, {usd(Math.round(annual / SITE_CLASS_COUNT), "en")} per lesson.</li>
      </ul>
      <div className="end-pro-offer-actions">
        <CheckoutButton signedIn={false} returnTo="/" variant="plan" plan="annual" placement="end_offer_en" />
        <small>By paying you ask for immediate access and accept that, once it starts, you lose the 14-day right of withdrawal.</small>
        <p className="end-pro-offer-links">
          <Link href="/" data-placement="end_offer_catalog">See every lesson →</Link>
          <Link href="/pase" data-placement="end_offer_pass">or try them for {DAY_PASS_HOURS} h for {dollars(DAY_PASS_CENTS, "en")}</Link>
        </p>
      </div>
    </section>
  </>;
}
