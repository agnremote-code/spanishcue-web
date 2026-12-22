import Image from "next/image";
import Link from "next/link";
import CheckoutButton from "../acceso/CheckoutButton";
import { lessonCards } from "../growth/lessons";
import { DAY_PASS_CENTS, DAY_PASS_HOURS, SITE_CLASS_COUNT, annualCentsAt, dollars, usd } from "../site-facts";
import { demandForPath, demandLessons, grammarClassCount, wantsTopicPdf, type Demand } from "./demand";
import TrialLink from "../prueba/TrialLink";
import { classTrialHref } from "./ClassOffer";
import { TRIAL_DAYS } from "../prueba/trial";

/**
 * Mission «primera venta» (2026-12-11). GA4 28 d: 787 users, only 61 ever saw an offer (7.8 %) and /pase had ONE user:
 * every offer on the teacher pages was a link to another page (bars, bands at the bottom). This card sits right
 * under the hero of the pages where teachers land (material-ele topics/levels/formats, guides, exercise banks,
 * downloads) and opens the US$1 day-pass checkout in one click, with the annual one link away.
 * Static (no request headers, the pages are prerendered). Shown only to visitors without PRO: the CSS keys on body.has-free-bar, which the layout sets for them.
 * Measured by checkout_start plan=daypass placement=inline_offer (GA4 custom dimension `placement`).
 *
 * 2026-12-15 («vender lo que más se busca»): `path` picks what the visitor came for (app/marketing/demand.ts). On
 * listening, conversation and seasonal pages the card sells THAT, names how many classes of that kind exist and shows
 * three real covers; placement becomes inline_offer_<demand> so each one is measured apart.
 *
 * 2026-12-22: on exercise pages the card names the full-topic PDF of every grammar class (placement inline_offer_pdf).
 *
 * 2026-12-22 («7 días gratis sin tarjeta», app/prueba/trial.ts): the free trial is the first button and the pass
 * stays under it. The page is the same HTML for everyone, so the trial parts carry `trial-cta` (hidden once this
 * browser has or had a trial) and the pass sentence returns with `trial-ended-only`. Placement <placement>_trial.
 *
 * 2026-12-22 («CTA que venda»): `trialReturnTo` is the class of the page's own topic (the one in the card beside the
 * title, ./ClassOffer.tsx), so the email of the trial ends inside that class instead of on the home page.
 */
export default function InlineProOffer({ topic, locale = "es", path, trialReturnTo }: { topic?: string; locale?: "es" | "en"; path?: string; trialReturnTo?: string | null }) {
  const annual = annualCentsAt();
  const es = locale === "es";
  const demand = path ? demandForPath(path) : undefined;
  const all = demand ? lessonCards(demandLessons(demand).map((lesson) => lesson.id), es ? "es" : "en") : [];
  const cards = all.filter((card) => !card.free);
  const pdf = es && !demand && path !== undefined && wantsTopicPdf(path);
  const copy = demand ? demandCopy(demand, all.length, es) : pdf ? pdfCopy() : null;
  const placement = demand ? `inline_offer_${demand}` : pdf ? "inline_offer_pdf" : "inline_offer";
  return <section className={`inline-pro-offer${demand ? " inline-pro-offer-demand" : ""}`} aria-label={es ? "Clases completas" : "Complete lessons"} data-placement={placement}>
    <div>
      <h2>{copy ? copy.title : es ? (topic ? `¿Das ${topic} esta semana? La clase ya está montada.` : "¿Das clase esta semana? Ya está montada.") : "Teaching this week? The lesson is ready."}</h2>
      <p>{copy ? copy.body : es
        ? `${SITE_CLASS_COUNT} clases interactivas listas para proyectar: teoría, audio, ejercicios con corrección y conversación, de A1 a C2.`
        : `${SITE_CLASS_COUNT} interactive Spanish lessons ready to screen-share: grammar, audio, self-correcting practice and conversation, A1 to C2.`}{" "}
        <span className="trial-cta">{es ? `Ábrelas todas ${TRIAL_DAYS} días gratis, sin tarjeta: solo pide tu email y no se renueva.` : `Open them all free for ${TRIAL_DAYS} days, no card: it only asks for your email and nothing renews.`}</span>
        <span className="trial-ended-only">{es ? `Ábrelas todas ${DAY_PASS_HOURS} horas por ${dollars(DAY_PASS_CENTS)}: pago único, no se renueva.` : `Try them all for ${DAY_PASS_HOURS} hours for ${dollars(DAY_PASS_CENTS, "en")}: one payment, no renewal.`}</span></p>
      {cards.length ? <ul className="inline-pro-offer-covers">
        {cards.slice(0, 3).map((card) => <li key={card.id}>
          <Link href={card.href} data-placement={`${placement}_cover`}>
            <Image src={card.image} alt={card.title} width={640} height={400} sizes="(max-width: 760px) 30vw, 170px" />
            <span>{card.title}</span>
          </Link>
        </li>)}
      </ul> : null}
    </div>
    <div className="inline-pro-offer-actions">
      <TrialLink className="inline-pro-offer-trial trial-cta" href={classTrialHref(trialReturnTo)} placement={`${placement}_trial`}>{es ? `Probar ${TRIAL_DAYS} días gratis, sin tarjeta` : `Try ${TRIAL_DAYS} days free, no card`}</TrialLink>
      <span className="inline-pro-offer-or trial-cta">{es ? "o sin dejar tu email" : "or without leaving your email"}</span>
      {/* No request headers: these pages are prerendered. After paying, /pro/claim binds the pass to the account (or creates it). */}
      <CheckoutButton signedIn={false} returnTo="/pase/gracias" only="daypass" inlineConsent placement={placement} label={copy ? copy.button : es ? `Abrir todo ${DAY_PASS_HOURS} h · ${dollars(DAY_PASS_CENTS)} · sin suscripción` : `Open everything ${DAY_PASS_HOURS} h · ${dollars(DAY_PASS_CENTS, "en")} · no subscription`} />
      <Link href="/pricing#anual" data-placement={`${placement}_annual`}>{es ? `o todo el año por ${usd(annual, "es")} (${usd(Math.round(annual / 12), "es")}/mes) →` : `or the whole year for ${usd(annual, "en")} →`}</Link>
      <small>{es ? "Al pagar pides acceso inmediato y aceptas que, al empezar a usarlo, pierdes el derecho de desistimiento de 14 días." : "By paying you ask for immediate access and accept that, once it starts, you lose the 14-day right of withdrawal."}</small>
    </div>
  </section>;
}

function pdfCopy(): { title: string; body: string; button: string } {
  return {
    title: "¿Buscas el tema entero para imprimir? Cada clase de gramática trae su PDF.",
    body: `Hay ${grammarClassCount} clases de gramática y cada una se descarga como PDF del tema completo: teoría, vocabulario, ejercicios y respuestas.`,
    button: `Abrir las clases y sus PDF · ${DAY_PASS_HOURS} h · ${dollars(DAY_PASS_CENTS)}`,
  };
}

function demandCopy(demand: Demand, count: number, es: boolean): { title: string; body: string; button: string } {
  const pass = es ? `${DAY_PASS_HOURS} h · ${dollars(DAY_PASS_CENTS)}` : `${DAY_PASS_HOURS} h · ${dollars(DAY_PASS_CENTS, "en")}`;
  if (demand === "escucha") return es
    ? { title: `¿Buscas comprensión auditiva? Hay ${count} clases con escucha listas para proyectar.`, body: "Audios grabados con voces de distintos países, preguntas de comprensión con la respuesta oculta y una conversación después, en todos los niveles.", button: `Abrir las escuchas · ${pass}` }
    : { title: `Looking for Spanish listening practice? ${count} lessons with listening, ready to screen-share.`, body: "Recorded audio with voices from different Spanish-speaking countries, comprehension questions with hidden answers and a conversation after, at every level.", button: `Open the listening lessons · ${pass}` };
  if (demand === "conversacion") return es
    ? { title: `¿Buscas actividades de conversación? Hay ${count} clases de conversación listas para proyectar.`, body: "Preguntas abiertas por nivel, roleplays, debates y mundos 3D en los que el alumno habla toda la clase, en todos los niveles.", button: `Abrir las de conversación · ${pass}` }
    : { title: `Looking for Spanish conversation activities? ${count} conversation lessons ready to screen-share.`, body: "Open questions by level, role-plays, debates and 3D worlds that keep students talking the whole lesson, at every level.", button: `Open the conversation lessons · ${pass}` };
  return es
    ? { title: "Tu clase de Navidad y fin de año ya está montada.", body: "Nochebuena y Nochevieja en mundos 3D, con escucha y preguntas para conversar en cada nivel, más «Tradiciones que nadie entiende».", button: `Abrir las clases de fiestas · ${pass}` }
    : { title: "Your Christmas and New Year's lesson is ready.", body: "Christmas Eve and New Year's Eve as 3D worlds, with listening and conversation questions at every level.", button: `Open the holiday lessons · ${pass}` };
}
