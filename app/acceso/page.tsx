import { DAY_PASS_CENTS, DAY_PASS_HOURS, MONTHLY_CENTS, annualCentsAt, annualLabels, dollars, usd } from "../site-facts";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { lessons } from "../lesson-catalog";
import {
  accountIdFromHeaders,
  emailFromHeaders,
  fullAccessFromHeaders,
  lessonAtPath,
  safeRelativeReturnPath,
  signedInFromHeaders,
} from "../access-policy";
import CheckoutButton from "./CheckoutButton";
import LanguageSwitcher from "../i18n/LanguageSwitcher";
import {
  localeFromHeaders,
  translate,
  translateCategory,
  type MessageKey,
} from "../i18n/messages";
import "./style.css";
import { SpanishCueBrand } from "../SpanishCueBrand";
import { MarketingLink } from "../marketing/MarketingSections";
import { env } from "cloudflare:workers";
import { legalOperator } from "../legal/operator";
import { billingConfig, billingReadiness, checkoutAllowed } from "../billing-config";
import FounderAccessForm from "./FounderAccessForm";
import { authorizePurchaseClaim } from "../purchase-claim-cookie";
import { latestDayPass } from "../../db/day-pass";
import LessonPurchase from "./LessonPurchase";
import { lessonGallery, lessonSaleCopy, lessonOnSale } from "../lesson-sale";
import { packIdForLesson, packLevelFromId, packPath, packPriceLabel } from "../lesson-packs";
import { ownsLesson } from "../../db/lesson-purchases";
import TrialOfferBlock from "../prueba/TrialOfferBlock";
import { trialOffer } from "../prueba/state";
import { trialExpiresFromHeaders } from "../prueba/trial";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "SPANISHCUE PRO",
  description: "Accede a la biblioteca completa de clases interactivas de SPANISHCUE.",
  alternates: { canonical: "https://spanishcue.com/pricing" },
  robots: { index: false, follow: true },
};

export default async function Access({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string; oferta?: string }>;
}) {
  const [requestHeaders, params] = await Promise.all([headers(), searchParams]);
  const returnTo = safeRelativeReturnPath(params.returnTo);
  // Whoever already has access goes on to what they asked for. A teacher in the free trial (app/prueba/trial.ts) who
  // comes here without a destination came to pay: the trial never hides the plans.
  if (fullAccessFromHeaders(requestHeaders) && !(trialExpiresFromHeaders(requestHeaders) && returnTo === "/")) redirect(returnTo);

  const locale = localeFromHeaders(requestHeaders);
  const t = (key: MessageKey, values?: Record<string, string | number>) =>
    translate(locale, key, values);
  const signedIn = signedInFromHeaders(requestHeaders);
  // A day pass that ended in the last 7 days: the paywall is its end page, with the year at US$88.
  const accountId = accountIdFromHeaders(requestHeaders);
  if (signedIn && accountId) {
    let passEnded = false;
    try {
      const pass = await latestDayPass(env.DB, accountId);
      const nowSeconds = Math.floor(Date.now() / 1000);
      passEnded = Boolean(pass && pass.expiresAt <= nowSeconds && pass.expiresAt > nowSeconds - 7 * 86400);
    } catch { /* Billing data must never hide the paywall. */ }
    if (passEnded) redirect("/pase/terminado");
  }
  const config = billingConfig(env);
  const priceLabel = usd(MONTHLY_CENTS, locale === "es" ? "es" : "en");
  // 2026-12-11 (thread «fuga de precios»): GA4 28 d showed /acceso is where most «saw prices» visits happen (44 of 59
  // users) and almost none opened a checkout. The paywall now sells like /pricing: the annual first with one click,
  // the monthly second, no mandatory checkbox (the consent sentence sits under the buttons), no stacked 3-month row.
  // The 10 % offer link (?oferta=descuento10) keeps the classic checkout that knows that offer.
  const annualCents = annualCentsAt();
  const annual = annualLabels(annualCents, locale === "es" ? "es" : "en");
  // In Sandbox the same paywall opens the test checkout; Live still requires
  // the legal operator data before the public billing flow is enabled.
  const readiness = billingReadiness(config, Boolean(legalOperator(env)));
  const checkoutLive = readiness !== "unconfigured" && checkoutAllowed(config, accountIdFromHeaders(requestHeaders));
  const sandbox = readiness === "sandbox_ready";
  const accountEmail = emailFromHeaders(requestHeaders) || "";
  const signInHref = `/ingresar?modo=entrar&returnTo=${encodeURIComponent(returnTo)}`;
  const requestedLesson = lessonAtPath(returnTo, lessons);
  // «Clase suelta · US$4,90»: a class in the current sale batch sells alone here (card, Paddle Live only).
  const saleLesson = requestedLesson && lessonOnSale(requestedLesson.id) && checkoutLive && !sandbox ? requestedLesson : null;
  const ownsSaleLesson = Boolean(saleLesson && accountId &&
    await ownsLesson(env.DB, { userId: accountId, email: accountEmail }, saleLesson.id).catch(() => false));
  const saleCopy = lessonSaleCopy();
  // «7 días gratis sin tarjeta» (owner, 2026-12-22): the wall of a PRO class offers the trial before any payment.
  const trial = await trialOffer(requestHeaders);
  // «El pack de su nivel» (Ale, 2026-12-03): a PRO grammar class also opens with its level pack (Spanish only until Ale approves its English).
  const packLevel = requestedLesson ? packLevelFromId(packIdForLesson(requestedLesson.id)) : null;
  const claimCookies = requestHeaders.get("cookie") || "";
  let resumableProvider: "paypal" | "paddle" | null = null;
  for (const provider of ["paypal", "paddle"] as const) {
    if (!claimCookies.includes(`__Host-spanishcue-claim-${provider}=`)) continue;
    try {
      const claim = await authorizePurchaseClaim(env.DB, claimCookies, provider);
      if (claim && ["paid", "claiming"].includes(claim.status)) {
        resumableProvider = provider;
        break;
      }
    } catch { /* Availability of billing data must not hide the public paywall. */ }
  }

  return (
    <div className="premium-gate">
      <a className="skip-link" href="#main-content">{t("common.skipToContent")}</a>
      <header className="premium-nav">
        <Link className="premium-brand" href="/" aria-label={`SPANISHCUE · ${t("common.library")}`}>
          <SpanishCueBrand variant="full" tone="light" />
        </Link>
        <Link className="premium-back" href="/">
          <span aria-hidden="true">←</span> {t("common.backToLibrary")}
        </Link>
        <LanguageSwitcher className="page-language" />
      </header>

      <main className="premium-layout" id="main-content" tabIndex={-1}>
        <section className="premium-story" aria-labelledby="premium-title">
          <div className="premium-kicker">
            <span aria-hidden="true">✦</span> {t("paywall.premiumClass")}
          </div>
          <h1 id="premium-title">
            {t("paywall.titleStart")} <em>{t("paywall.titleEmphasis")}</em>
          </h1>
          <p className="premium-lead">{t("paywall.lead")}</p>

          <div className="premium-proof" aria-label={t("paywall.benefitsAria")}>
            <span><b>{checkoutLive ? "∞" : "PRO"}</b> {checkoutLive ? t("paywall.unlimited") : locale === "es" ? "lanzamiento próximo" : "launching soon"}</span>
            <span><b>5</b> {t("paywall.contentRoutes")}</span>
            <span><b>A1–C2</b> {t("hero.levels")}</span>
          </div>

          <div className="premium-scene" aria-hidden="true">
            <div className="premium-scene-glow" />
            <img src="/brand/spanishcue-global-stage.webp" alt="" width="1672" height="941" />
            <img className="premium-scene-mascot" src="/brand/mascot/pointing.webp" alt="" width="900" height="1350" />
            <div className="premium-key-seal">
              <span>✦</span>
              <b>{t("paywall.open")}</b>
            </div>
            <div className="premium-scene-card">
              <span>{t("paywall.allInOne")}</span>
              <b>CHOOSE. OPEN. TEACH.</b>
            </div>
          </div>
        </section>

        <aside className="founder-card" aria-labelledby="founder-title">
          <div className="founder-card-shine" aria-hidden="true" />
          <TrialOfferBlock offer={trial} returnTo={returnTo} locale={locale === "es" ? "es" : "en"} placement="paywall_trial" lessonTitle={requestedLesson?.title} plansHref={saleLesson ? "/pricing#planes" : "#founder-title"} />
          {trial.state === "signup" || trial.state === "start" ? <p className="trial-offer-or">{saleLesson ? (locale === "es" ? "O compra solo esta clase" : "Or buy just this lesson") : (locale === "es" ? "O suscríbete ahora" : "Or subscribe now")}</p> : null}
          {saleLesson ? <>
          <h2 id="founder-title">{saleLesson.title}</h2>
          <LessonPurchase lessonId={saleLesson.id} openHref={returnTo} owned={ownsSaleLesson}
            gallery={lessonGallery(saleLesson.id, saleLesson.title)}
            dayPassHref={saleCopy.dayPassHref} dayPassLine={saleCopy.dayPassLine} annualLine={saleCopy.annualLine} />
          {packLevel && locale === "es" ? <p className="checkout-action"><Link className="checkout-free-link" href={packPath(packLevel)} data-pack-offer={packLevel}>{`O el pack de su nivel: todas las clases de gramática ${packLevel} por ${packPriceLabel()} →`}</Link></p> : null}
          </> : <>
          {checkoutLive && params.oferta !== "descuento10" ? <>
          <div className="founder-badge">
            <span aria-hidden="true">◆</span> {sandbox ? "PAYPAL SANDBOX · TEST" : locale === "es" ? `PRO ANUAL · ${annual.saveUpper}` : `PRO ANNUAL · ${annual.saveUpper}`}
          </div>
          <h2 id="founder-title">{t("paywall.subscriptionTitle")}</h2>
          <div className="founder-price" aria-label={t("paywall.priceAria")}>
            <strong>{usd(annualCents, locale === "es" ? "es" : "en")}</strong>
            <span>{locale === "es" ? "/ año" : "/ year"}</span>
          </div>
          <p className="founder-price-copy">{locale === "es"
            ? `${usd(Math.round(annualCents / 12), "es")} al mes · ${annual.perClass}. Acceso inmediato a toda la biblioteca, sin permanencia.`
            : `${usd(Math.round(annualCents / 12), "en")} a month · ${annual.perClass}. Instant access to the whole library, no lock-in.`}</p>
          <div className="acceso-plan acceso-plan-annual"><CheckoutButton signedIn={signedIn} returnTo={returnTo} variant="plan" plan="annual" /></div>
          <p className="acceso-plan-or">{locale === "es" ? `O mes a mes: ${priceLabel}/mes, cancelas cuando quieras.` : `Or month to month: ${priceLabel}/month, cancel anytime.`}</p>
          <div className="acceso-plan acceso-plan-monthly"><CheckoutButton signedIn={signedIn} returnTo={returnTo} variant="plan" plan="monthly" planExtras={false} /></div>
          {locale === "es" && <p className="acceso-plan-pass"><Link href="/pase" data-placement="paywall_daypass">{trial.state === "signup" || trial.state === "start" ? `¿Solo necesitas un día? Todo PRO ${DAY_PASS_HOURS} horas por ${dollars(DAY_PASS_CENTS)} →` : `¿Prefieres probar antes? Todo PRO ${DAY_PASS_HOURS} horas por ${dollars(DAY_PASS_CENTS)} →`}</Link></p>}
          <p className="acceso-plan-consent">{locale === "es" ? "Al pagar pides acceso inmediato a PRO y aceptas que, al empezar a usarlo, pierdes el derecho de desistimiento de 14 días. La garantía de 30 días de tu primer pago sigue vigente." : "By paying you ask for immediate access to PRO and accept that, once it starts, you lose the 14-day right of withdrawal. The 30-day guarantee on your first payment still applies."} <Link href="/refunds">{locale === "es" ? "Cómo funciona la garantía" : "How the guarantee works"}</Link></p>
          </> : <>
          <div className="founder-badge">
            <span aria-hidden="true">◆</span> {sandbox ? "PAYPAL SANDBOX · TEST" : checkoutLive ? t("paywall.founderOffer") : locale === "es" ? "PRO · checkout no configurado" : "PRO · checkout not configured"}
          </div>
          <p className="founder-limit">{checkoutLive ? t("paywall.founderLimit") : locale === "es" ? "Reserva el precio previsto · sin pago hoy" : "Reserve the planned price · no payment today"}</p>
          <h2 id="founder-title">{checkoutLive ? t("paywall.subscriptionTitle") : locale === "es" ? "Toda la plataforma, cuando PRO abra." : "The whole platform, when PRO launches."}</h2>

          <div className="founder-price" aria-label={t("paywall.priceAria")}>
            <strong>{priceLabel}</strong>
            <span>{t("paywall.perMonth")}</span>
          </div>
          <p className="founder-price-copy">{checkoutLive
            ? (locale === "es"
              ? "Acceso PRO inmediato a toda la biblioteca. Sin permanencia: pausa o cancela desde Mi cuenta."
              : "Instant PRO access to the full library. No lock-in: pause or cancel from My account.")
            : locale === "es"
              ? `Precio fundador previsto: ${priceLabel}/mes. El checkout público aún no está activo.`
              : `Planned Founder Price: ${priceLabel}/month. Public checkout is not active yet.`}</p>

          {checkoutLive ? <CheckoutButton signedIn={signedIn} returnTo={returnTo} discount10={params.oferta === "descuento10"} /> : <FounderAccessForm defaultEmail={accountEmail} priceLabel={`${priceLabel}/${locale === "es" ? "mes" : "month"}`} returnTo={returnTo} />}

          <dl className="paywall-billing-facts">
            {checkoutLive ? <>
              <div><dt>{locale === "es" ? "Facturación" : "Billing"}</dt><dd>{locale === "es" ? `${priceLabel} cada mes` : `${priceLabel} every month`}</dd></div>
              <div><dt>{locale === "es" ? "Renovación" : "Renewal"}</dt><dd>{locale === "es" ? "Automática hasta cancelar" : "Automatic until cancelled"}</dd></div>
              <div><dt>{locale === "es" ? "Cancelación" : "Cancellation"}</dt><dd>{locale === "es" ? "Online desde Mi cuenta" : "Online from My account"}</dd></div>
              <div><dt>{locale === "es" ? "Precio fundador" : "Founder Price"}</dt><dd>{locale === "es" ? "Mientras la misma suscripción siga activa" : "While the same subscription remains active"}</dd></div>
            </> : <>
              <div><dt>{locale === "es" ? "Estado" : "Status"}</dt><dd>{locale === "es" ? "Lanzamiento próximo" : "Launching soon"}</dd></div>
              <div><dt>{locale === "es" ? "Pago hoy" : "Payment today"}</dt><dd>{locale === "es" ? "Ninguno" : "None"}</dd></div>
              <div><dt>{locale === "es" ? "Reserva" : "Reservation"}</dt><dd>{locale === "es" ? "Sin tarjeta" : "No card"}</dd></div>
              <div><dt>{locale === "es" ? "Aviso" : "Notice"}</dt><dd>{locale === "es" ? "Antes de activar cobros" : "Before charges start"}</dd></div>
            </>}
          </dl>

          </>}
          {packLevel && locale === "es" ? <p className="checkout-action"><Link className="checkout-free-link" href={packPath(packLevel)} data-pack-offer={packLevel}>{`¿Solo esta clase de gramática? El pack de su nivel trae todas las clases ${packLevel} por ${packPriceLabel()}, en un solo pago →`}</Link></p> : null}
          {resumableProvider && <p className="checkout-action"><Link className="checkout-free-link" href={`/pro/claim?provider=${resumableProvider}`}>
            {locale === "es" ? "Continuar con mi pago confirmado" : "Continue with my confirmed payment"}
          </Link></p>}

          {requestedLesson && (
            <div className="premium-intended">
              <span>{t("paywall.aboutToOpen")}</span>
              <img src={requestedLesson.image} alt="" width="640" height="400" loading="lazy" />
              <b>{requestedLesson.title}</b>
              <small>{requestedLesson.level} · {translateCategory(locale, requestedLesson.category)}</small>
            </div>
          )}

          </>}

          <ul className="founder-benefits">
            <li><span>✓</span><div><b>{t("paywall.allPremium")}</b><small>{t("paywall.allPremiumCopy")}</small></div></li>
            <li><span>✓</span><div><b>{t("paywall.screenReady")}</b><small>{t("paywall.screenReadyCopy")}</small></div></li>
            <li><span>✓</span><div><b>{t("paywall.noLimits")}</b><small>{t("paywall.noLimitsCopy")}</small></div></li>
          </ul>

          <nav className="checkout-legal-links" aria-label={locale === "es" ? "Información legal y de privacidad" : "Legal and privacy information"}><Link href="/terms">{locale === "es" ? "Términos" : "Terms"}</Link><Link href="/privacy">{locale === "es" ? "Privacidad" : "Privacy"}</Link><Link href="/contact">{locale === "es" ? "Contacto" : "Contact"}</Link><Link href="/subscription-terms">{locale === "es" ? "Estado de suscripción" : "Subscription status"}</Link></nav>
          <MarketingLink
            cta={{ href: "/el-hotel-de-lo-imposible", labelKey: "nav.viewLesson", event: "cta_click", intent: "view_lesson" }}
            className="paywall-demo-link"
            placement="paywall_secondary"
          >
            {t("nav.viewLesson")} {locale === "es" ? "gratis" : "for free"} →
          </MarketingLink>

          <div className="founder-session">
            {signedIn ? (
              <p>{t("paywall.sessionReady")} <a href="/cuenta">{t("paywall.reviewAccount")}</a></p>
            ) : (
              <p>{t("paywall.alreadyPremium")} <a href={signInHref}>{t("paywall.loginTeacher")}</a></p>
            )}
          </div>
        </aside>
      </main>

      <footer className="premium-footer">
        <SpanishCueBrand variant="compact" tone="light" />
        <nav aria-label={locale === "es" ? "Legal" : "Legal"}><Link href="/privacy">{locale === "es" ? "Privacidad" : "Privacy"}</Link><Link href="/terms">{locale === "es" ? "Términos" : "Terms"}</Link><Link href="/contact">{locale === "es" ? "Contacto" : "Contact"}</Link></nav>
        <p>{t("paywall.footer")}</p>
      </footer>
    </div>
  );
}
