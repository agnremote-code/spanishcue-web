import Link from "next/link";
import CheckoutButton from "../acceso/CheckoutButton";
import { DAY_PASS_CENTS, DAY_PASS_HOURS, SITE_CLASS_COUNT, annualCentsAt, dollars, usd } from "../site-facts";

/**
 * Mission «primera venta» (2026-12-11). GA4 28 d: 787 users, only 61 ever saw an offer (7.8 %) and /pase had ONE user:
 * every offer on the teacher pages was a link to another page (bars, bands at the bottom). This card sits right
 * under the hero of the pages where teachers land (material-ele topics/levels/formats, guides, exercise banks,
 * downloads) and opens the US$1 day-pass checkout in one click, with the annual one link away.
 * Static (no request headers, the pages are prerendered). Shown only to visitors without PRO: the CSS keys on body.has-free-bar, which the layout sets for them.
 * Measured by checkout_start plan=daypass placement=inline_offer (GA4 custom dimension `placement`).
 */
export default function InlineProOffer({ topic, locale = "es" }: { topic?: string; locale?: "es" | "en" }) {
  const annual = annualCentsAt();
  const es = locale === "es";
  return <section className="inline-pro-offer" aria-label={es ? "Clases completas" : "Complete lessons"} data-placement="inline_offer">
    <div>
      <h2>{es ? (topic ? `¿Das ${topic} esta semana? La clase ya está montada.` : "¿Das clase esta semana? Ya está montada.") : "Teaching this week? The lesson is ready."}</h2>
      <p>{es
        ? `${SITE_CLASS_COUNT} clases interactivas listas para proyectar: teoría, audio, ejercicios con corrección y conversación, de A1 a C2. Pruébalas todas ${DAY_PASS_HOURS} horas por ${dollars(DAY_PASS_CENTS)}: pago único, no se renueva.`
        : `${SITE_CLASS_COUNT} interactive Spanish lessons ready to screen-share: grammar, audio, self-correcting practice and conversation, A1 to C2. Try them all for ${DAY_PASS_HOURS} hours for ${dollars(DAY_PASS_CENTS, "en")}: one payment, no renewal.`}</p>
    </div>
    <div className="inline-pro-offer-actions">
      {/* No request headers: these pages are prerendered. After paying, /pro/claim binds the pass to the account (or creates it). */}
      <CheckoutButton signedIn={false} returnTo="/pase/gracias" only="daypass" inlineConsent placement="inline_offer" label={es ? `Abrir todo ${DAY_PASS_HOURS} h · ${dollars(DAY_PASS_CENTS)} · sin suscripción` : `Open everything ${DAY_PASS_HOURS} h · ${dollars(DAY_PASS_CENTS, "en")} · no subscription`} />
      <Link href="/pricing#anual" data-placement="inline_offer_annual">{es ? `o todo el año por ${usd(annual, "es")} (${usd(Math.round(annual / 12), "es")}/mes) →` : `or the whole year for ${usd(annual, "en")} →`}</Link>
      <small>{es ? "Al pagar pides acceso inmediato y aceptas que, al empezar a usarlo, pierdes el derecho de desistimiento de 14 días." : "By paying you ask for immediate access and accept that, once it starts, you lose the 14-day right of withdrawal."}</small>
    </div>
  </section>;
}
