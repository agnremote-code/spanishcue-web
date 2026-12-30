import StudentOffer from "../deberes/StudentOffer";
import { SITE_CLASS_COUNT } from "../site-facts";
import TrialActivate from "./TrialActivate";
import TrialHintSync from "./TrialHintSync";
import TrialLink from "./TrialLink";
import { trialHref, type TrialOffer } from "./state";
import { TRIAL_DAYS } from "./trial";

/**
 * The free trial where a visitor is asked to pay (the paywall, prices, the account page): offered first to whoever
 * can still take it, and said plainly to whoever is in it or already used it. Rendered on the server from the
 * visitor's real state (./state.ts), so nobody is offered a trial they cannot have.
 * `lessonTitle` is the PRO class the visitor wanted to open: the trial opens it.
 */
export default function TrialOfferBlock({ offer, returnTo = "/", locale = "es", placement, lessonTitle, plansHref = "/pricing" }: { offer: TrialOffer; returnTo?: string; locale?: "es" | "en"; placement: string; lessonTitle?: string; plansHref?: string }) {
  const es = locale === "es";
  if (offer.state === "paid") return null;
  if (offer.state === "active") {
    const days = offer.daysLeft;
    return <div className="trial-offer" data-trial-offer="active">
      <p className="trial-offer-title">{es
        ? (days > 1 ? `Tu prueba gratis sigue abierta: te quedan ${days} días` : "Tu prueba gratis termina en menos de 24 horas")
        : (days > 1 ? `Your free trial is running: ${days} days left` : "Your free trial ends in less than 24 hours")}</p>
      <p className="trial-offer-note">{es
        ? "Si te suscribes ahora, las clases siguen abiertas sin cortes cuando la prueba termine."
        : "Subscribe now and every lesson stays open when the trial ends."}</p>
      <StudentOffer locale={locale} placement={placement} href={plansHref} />
    </div>;
  }
  if (offer.state === "ended") return <div className="trial-offer" data-trial-offer="ended">
    <TrialHintSync end={offer.endsAt} />
    <p className="trial-offer-title">{es ? `Tu prueba gratis de ${TRIAL_DAYS} días terminó` : `Your ${TRIAL_DAYS}-day free trial has ended`}</p>
    <p className="trial-offer-note">{es
      ? `Para seguir con las ${SITE_CLASS_COUNT} clases, elige un plan. El plan gratis sigue abierto.`
      : `To keep all ${SITE_CLASS_COUNT} lessons, choose a plan. The free plan stays open.`}</p>
    <StudentOffer locale={locale} placement={placement} ended href={plansHref} />
  </div>;
  const title = lessonTitle
    ? (es ? `Abre «${lessonTitle}» y todas las demás clases, gratis durante ${TRIAL_DAYS} días` : `Open «${lessonTitle}» and every other lesson, free for ${TRIAL_DAYS} days`)
    : (es ? `Abre las ${SITE_CLASS_COUNT} clases gratis durante ${TRIAL_DAYS} días` : `Open all ${SITE_CLASS_COUNT} lessons free for ${TRIAL_DAYS} days`);
  return <div className="trial-offer" data-trial-offer={offer.state}>
    <p className="trial-offer-kicker">{es ? `Prueba gratis · ${TRIAL_DAYS} días · sin tarjeta` : `Free trial · ${TRIAL_DAYS} days · no card`}</p>
    <p className="trial-offer-title">{title}</p>
    {offer.state === "start"
      ? <TrialActivate returnTo={returnTo} locale={locale} placement={placement} className="trial-offer-button" />
      : <TrialLink className="trial-offer-button" href={trialHref(returnTo)} placement={placement}>{es ? `Probar ${TRIAL_DAYS} días gratis` : `Try it free for ${TRIAL_DAYS} days`}</TrialLink>}
    <p className="trial-offer-note">{offer.state === "start"
      ? (es ? "Un clic y se abre todo. Sin tarjeta: no se renueva ni se cobra nada, y al terminar sigues con el plan gratis." : "One click opens everything. No card: nothing renews and nothing is charged, and when it ends you keep the free plan.")
      : (es ? "Solo pide tu email. Sin tarjeta: no se renueva ni se cobra nada, y al terminar vuelves al plan gratis." : "It only asks for your email. No card: nothing renews and nothing is charged, and when it ends you go back to the free plan.")}</p>
  </div>;
}
