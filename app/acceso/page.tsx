import { MONTHLY_CENTS, usd } from "../site-facts";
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
  if (fullAccessFromHeaders(requestHeaders)) redirect(returnTo);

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
          {saleLesson ? <>
          <h2 id="founder-title">{saleLesson.title}</h2>
          <LessonPurchase lessonId={saleLesson.id} openHref={returnTo} owned={ownsSaleLesson}
            gallery={lessonGallery(saleLesson.id, saleLesson.title)}
            dayPassHref={saleCopy.dayPassHref} dayPassLine={saleCopy.dayPassLine} annualLine={saleCopy.annualLine} />
          {packLevel && locale === "es" ? <p className="checkout-action"><Link className="checkout-free-link" href={packPath(packLevel)} data-pack-offer={packLevel}>{`O el pack de su nivel: todas las clases de gramática ${packLevel} por ${packPriceLabel()} →`}</Link></p> : null}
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
          {packLevel && locale === "es" ? <p className="checkout-action"><Link className="checkout-free-link" href={packPath(packLevel)} data-pack-offer={packLevel}>{`¿Solo esta clase de gramática? El pack de su nivel trae todas las clases ${packLevel} por ${packPriceLabel()}, en un solo pago →`}</Link></p> : null}
          {resumableProvider && <p className="checkout-action"><Link className="checkout-free-link" href={`/pro/claim?provider=${resumableProvider}`}>
            {locale === "es" ? "Continuar con mi pago confirmado" : "Continue with my confirmed payment"}
          </Link></p>}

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
