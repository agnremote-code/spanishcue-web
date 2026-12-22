import { env } from "cloudflare:workers";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { accountIdFromHeaders, getUserSessionFromHeaders, isFreeLesson, localLessonPath, signedInFromHeaders } from "../access-policy";
import type { AccountAccess } from "../account-types";
import { SpanishCueBrand } from "../SpanishCueBrand";
import LogoutButton from "../LogoutButton";
import PasswordResetButton from "../PasswordResetButton";
import LanguageSwitcher from "../i18n/LanguageSwitcher";
import { localeFromHeaders } from "../i18n/messages";
import { lessons } from "../lesson-catalog";
import { catalogLessons } from "../conversation-families/catalog";
import { resolveFirebaseAccount } from "../../db/accounts";
import { referralSummary } from "../../db/referrals";
import ReferralPanel from "./ReferralPanel";
import "./style.css";
import CheckoutButton from "../acceso/CheckoutButton";
import TrialOfferBlock from "../prueba/TrialOfferBlock";
import { trialOffer } from "../prueba/state";
import { TRIAL_DAYS, TRIAL_GRANT_SOURCE } from "../prueba/trial";
import { DAY_PASS_CENTS, DAY_PASS_HOURS, SITE_CLASS_COUNT, dollars } from "../site-facts";
import SubscriptionManager from "./SubscriptionManager";
import { DASHBOARD_TABS, dashboardTabFromValue, dashT, dateLabel, type DashKey, type DashLesson, type DashboardTab } from "./copy";
import { SectionBoundary } from "./ui";
import Overview, { type PlanSummary } from "./modules/Overview";
import Students from "./modules/Students";
import History from "./modules/History";
import Favorites from "./modules/Favorites";

export const dynamic = "force-dynamic";

const icons: Record<DashboardTab, string> = { inicio: "⌂", alumnos: "☺", historial: "≡", favoritos: "★", suscripcion: "◆", ajustes: "⚙" };

/** Every lesson id the dashboard may show (records, progress, favorites), with the library's public title and route. */
function dashboardLessons(): DashLesson[] {
  const family = new Map(catalogLessons.map((lesson) => [lesson.id, lesson]));
  return lessons.map((lesson) => {
    const card = family.get(lesson.id) ?? lesson;
    const href = localLessonPath(card) ?? null;
    return { id: lesson.id, title: card.title, level: card.displayLevel || card.level, category: lesson.category, href, image: card.image, free: isFreeLesson(lesson.id) };
  });
}

export default async function Account({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; nuevo?: string; alumno?: string; vista?: string }>;
}) {
  const [requestHeaders, params] = await Promise.all([headers(), searchParams]);
  const tab = dashboardTabFromValue(params.tab);
  if (!signedInFromHeaders(requestHeaders)) {
    const back = tab === "inicio" ? "/cuenta" : `/cuenta?tab=${tab}`;
    redirect(`/ingresar?modo=entrar&returnTo=${encodeURIComponent(back)}`);
  }

  const session = getUserSessionFromHeaders(requestHeaders);
  const locale = localeFromHeaders(requestHeaders);
  const t = (key: DashKey) => dashT(locale, key);
  const fullAccess = session.isPro || session.isOwner;
  let access: AccountAccess | null = null;
  try {
    if (session.userId) access = await resolveFirebaseAccount(env.DB, { uid: session.userId, email: session.email ?? "", emailVerified: true, displayName: null });
  } catch { access = null; }

  const accountId = accountIdFromHeaders(requestHeaders);
  let referral: Awaited<ReturnType<typeof referralSummary>> | null = null;
  // Free teachers invite too: the 30 % cash commission does not need PRO (db/referrals.ts).
  if (tab === "suscripcion" && !session.isOwner && accountId) {
    try { referral = await referralSummary(env.DB, accountId); } catch { referral = null; }
  }
  const referralUrl = referral ? `https://spanishcue.com/invitar/${referral.code}` : "";
  const es = locale === "es";

  // Free trial (app/prueba/trial.ts): the account says so, shows its end and keeps the way to the plans. An account
  // that never had it can start it here; one that used it sees the usual offers.
  const trial = await trialOffer(requestHeaders);
  const onTrial = trial.state === "active";
  const trialLabel = es ? `Prueba gratis de ${TRIAL_DAYS} días` : `${TRIAL_DAYS}-day free trial`;
  const roleLabel = session.isOwner ? t("role.owner") : onTrial ? (es ? "Prueba gratis" : "Free trial") : fullAccess ? t("role.pro") : t("role.free");
  const roleTone = session.isOwner ? "owner" : fullAccess ? "pro" : "free";
  const sourceLabel = access?.accessSource === "billing" ? t("sub.sourceBilling") : access?.accessSource === "owner" ? t("sub.sourceOwner") : access?.accessSource === TRIAL_GRANT_SOURCE ? trialLabel : access?.accessSource ? t("sub.sourceManual") : null;
  const plan: PlanSummary = session.isOwner
    ? { label: t("sub.ownerPlan"), detail: t("sub.ownerCopy"), tone: "owner" }
    : onTrial
      ? { label: trialLabel, detail: es ? `Todas las clases abiertas hasta el ${dateLabel(locale, trial.endsAt)}. No se renueva ni se cobra nada: al terminar sigues con la cuenta gratuita.` : `Every lesson is open until ${dateLabel(locale, trial.endsAt)}. Nothing renews and nothing is charged: when it ends you keep the free account.`, tone: "pro" }
    : fullAccess
      ? { label: t("sub.proPlan"), detail: [sourceLabel, access?.accessExpiresAt ? `${t("sub.until")} ${dateLabel(locale, access.accessExpiresAt)}` : null].filter(Boolean).join(" · "), tone: "pro" }
      : { label: t("sub.freePlan"), detail: t("sub.freeCopy"), tone: "free" };
  const dashLessons = dashboardLessons();
  const name = session.email?.split("@")[0] ?? "";

  return (
    <div className="cx-shell">
      <a className="cx-skip" href="#cx-main">{t("skip")}</a>
      <header className="cx-topbar">
        <Link href="/" className="cx-brand" aria-label="SPANISHCUE"><SpanishCueBrand variant="compact" context={t("nav.account")} /></Link>
        <nav className="cx-crumbs" aria-label="Breadcrumb"><Link href="/cuenta">{t("nav.account")}</Link><span aria-hidden="true">/</span><b>{t(`nav.${tab}` as DashKey)}</b></nav>
        <LanguageSwitcher className="cx-lang" />
        <span className={`cx-role is-${roleTone}`}>{roleLabel}</span>
        <Link className="cx-btn is-primary cx-library" href="/">{t("nav.library")} →</Link>
      </header>

      <div className="cx-layout">
        <aside className="cx-side">
          <nav aria-label={t("nav.label")}>
            <ol>
              {DASHBOARD_TABS.map((item, index) => (
                <li key={item}>
                  <Link href={item === "inicio" ? "/cuenta" : `/cuenta?tab=${item}`} aria-current={tab === item ? "page" : undefined}>
                    <i aria-hidden="true">{String(index + 1).padStart(2, "0")}</i>
                    <span><em aria-hidden="true">{icons[item]}</em>{t(`nav.${item}` as DashKey)}</span>
                  </Link>
                </li>
              ))}
            </ol>
            {session.isOwner && <div className="cx-side-group">
              <p>{t("nav.admin")}</p>
              <Link href="/admin"><i aria-hidden="true">A</i><span>{t("nav.adminTeachers")}</span></Link>
              <Link href="/admin/reportes"><i aria-hidden="true">R</i><span>{t("nav.adminReports")}</span></Link>
            </div>}
          </nav>
          <div className="cx-side-user">
            <strong title={session.email ?? ""}>{session.email}</strong>
            <LogoutButton className="cx-link" />
          </div>
        </aside>

        <main className="cx-main" id="cx-main" tabIndex={-1}>
          <header className="cx-head">
            <p className="cx-kicker">{tab === "inicio" ? `${t("home.hello")}, ${name}` : t("nav.account")}</p>
            {/* Free accounts: the H1 of the home tab is «Crea tu primer alumno» (FirstStudent). */}
            {tab === "inicio" && !fullAccess ? <h2>{t(`head.${tab}` as DashKey)}</h2> : <h1>{t(`head.${tab}` as DashKey)}</h1>}
            <p>{t(`head.${tab}Copy` as DashKey)}</p>
          </header>

          {/* Mission «primera venta» (2026-12-11): a free account just created is the warmest visitor we get. The US$1 day pass opens in one click here (no hop to /pase). */}
          {/* «7 días gratis sin tarjeta» (owner, 2026-12-22): an account that never had the trial starts it here in one click; a running one shows what is left. */}
          {tab === "inicio" && (trial.state === "start" || onTrial) && <TrialOfferBlock offer={trial} returnTo="/" locale={es ? "es" : "en"} placement="account_home_trial" />}
          {tab === "inicio" && !fullAccess && trial.state !== "start" && <section className="cx-pass-offer" data-placement="account_home">
            <div>
              <strong>{locale === "es" ? "Tu cuenta está lista. ¿Quieres abrir todas las clases ahora?" : "Your account is ready. Want to open every lesson now?"}</strong>
              <p>{locale === "es" ? `Las ${SITE_CLASS_COUNT} clases completas durante ${DAY_PASS_HOURS} horas por ${dollars(DAY_PASS_CENTS)}. Pago único: no se renueva.` : `All ${SITE_CLASS_COUNT} complete lessons for ${DAY_PASS_HOURS} hours for ${dollars(DAY_PASS_CENTS, "en")}. One payment: no renewal.`}</p>
            </div>
            <CheckoutButton signedIn returnTo="/pase/gracias" only="daypass" inlineConsent placement="account_home" label={locale === "es" ? `Activar mi pase de ${DAY_PASS_HOURS} h · ${dollars(DAY_PASS_CENTS)}` : `Start my ${DAY_PASS_HOURS} h pass · ${dollars(DAY_PASS_CENTS, "en")}`} />
            <small>{locale === "es" ? "Al pagar pides acceso inmediato y aceptas que, al empezar a usarlo, pierdes el derecho de desistimiento de 14 días." : "By paying you ask for immediate access and accept that, once it starts, you lose the 14-day right of withdrawal."}</small>
          </section>}

          <SectionBoundary>
            {tab === "inicio" && <Overview lessons={dashLessons} homeworkEnabled homeworkFree={!fullAccess} plan={plan} />}
            {tab === "alumnos" && <Students lessons={dashLessons} startNew={params.nuevo === "1"} homeworkEnabled homeworkFree={!fullAccess} initialStudent={params.alumno ?? null} />}
            {tab === "historial" && <History lessons={dashLessons} startNew={params.nuevo === "1"} studentId={params.alumno ?? null} view={params.vista === "abiertas" ? "abiertas" : "registradas"} />}
            {tab === "favoritos" && <Favorites lessons={dashLessons} fullAccess={fullAccess} />}
            {tab === "suscripcion" && <div className="cx-stack">
              <section className={`cx-panel cx-plan is-${plan.tone}`} aria-labelledby="plan-title">
                <header><h2 id="plan-title">{t("sub.plan")}</h2><span className={`cx-role is-${roleTone}`}>{roleLabel}</span></header>
                <strong>{plan.label}</strong>
                {plan.detail && <p>{plan.detail}</p>}
                {fullAccess && !session.isOwner && <dl className="cx-facts"><div><dt>{t("sub.source")}</dt><dd>{sourceLabel ?? "—"}</dd></div><div><dt>{t("sub.until")}</dt><dd>{access?.accessExpiresAt ? dateLabel(locale, access.accessExpiresAt) : t("sub.noEnd")}</dd></div></dl>}
                {(!fullAccess || onTrial) && <Link className="cx-btn is-primary" href="/pricing">{t("sub.upgrade")}</Link>}
              </section>
              {tab === "suscripcion" && trial.state === "start" && <TrialOfferBlock offer={trial} returnTo="/cuenta?tab=suscripcion" locale={es ? "es" : "en"} placement="account_plan_trial" />}
              {!session.isOwner && <SubscriptionManager fullAccess={fullAccess && !onTrial} />}
              {referral && <ReferralPanel es={es} url={referralUrl} qualified={referral.qualified} pendingCents={referral.pendingCents} paidCents={referral.paidCents} paypalEmail={referral.paypalEmail} />}
            </div>}
            {tab === "ajustes" && <div className="cx-settings">
              <section className="cx-panel"><header><h2>{t("set.profile")}</h2></header>
                <dl className="cx-facts"><div><dt>{t("set.email")}</dt><dd>{session.email}</dd></div><div><dt>{t("set.role")}</dt><dd>{roleLabel} · {plan.label}</dd></div></dl>
              </section>
              <section className="cx-panel"><header><h2>{t("set.language")}</h2></header><p className="cx-muted">{t("set.languageCopy")}</p><LanguageSwitcher className="cx-lang is-large" /></section>
              <section className="cx-panel"><header><h2>{t("set.security")}</h2></header><p className="cx-muted">{t("set.securityCopy")}</p>{session.email && <PasswordResetButton email={session.email} />}</section>
              <section className="cx-panel"><header><h2>{t("set.session")}</h2></header><p className="cx-muted">{t("set.sessionCopy")}</p><LogoutButton className="cx-btn" /></section>
              <section className="cx-panel"><header><h2>{t("set.data")}</h2></header><p className="cx-muted">{t("set.dataCopy")}</p><a className="cx-btn" href="/api/students/export" download>{t("students.export")}</a></section>
              {session.isOwner && <section className="cx-panel"><header><h2>{t("set.admin")}</h2></header><p className="cx-muted">{t("set.adminCopy")}</p><Link className="cx-btn is-primary" href="/admin">{t("set.openAdmin")}</Link></section>}
            </div>}
          </SectionBoundary>
        </main>
      </div>
    </div>
  );
}
