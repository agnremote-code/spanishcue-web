import DayPassBanner from "./pase/DayPassBanner";
import FichaPassBar from "./marketing/FichaPassBar";
import PromoStickyBar from "./marketing/PromoStickyBar";
import SiteExitOffer from "./marketing/SiteExitOffer";
import { FICHA_PASS_PATHS } from "./marketing/ficha-pass-paths";
import { dayPassExpiresFromHeaders, serverNowSeconds } from "./day-pass-headers";
import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import "./immersive/immersive.css";
import ProDiscovery from "./immersive/ProDiscovery";
import "./special.css";
import "./spanishcue-brand.css";
import "./acceso/style.css";
import "./marketing/marketing.css";
import "./marketing/free-lesson-gate.css";
import "./marketing-landing/style.css";
import "./marketing-landing/overrides.css";
import "./marketing-landing/paid-landing.css";
import "./privacy/consent.css";
import LessonReportRoutes from "./lesson-reports/LessonReportRoutes";
import { conversationFamilyByLessonId } from "./conversation-families/catalog";
import AuthSessionSync from "./AuthSessionSync";
import { LocaleProvider } from "./i18n/LocaleProvider";
import { localeFromHeaders, translate } from "./i18n/messages";
import { lessons } from "./lesson-catalog";
import {
  fullAccessFromHeaders,
  isFreeLesson,
  lessonAtPath,
  signedInFromHeaders,
} from "./access-policy";
import MarketingAttribution from "./marketing/MarketingAttribution";
import GoogleAnalytics from "./marketing/GoogleAnalytics";
import { FreeLessonConversionBar } from "./marketing/MarketingSections";
import FreeVersionBar from "./marketing/FreeVersionBar";
import { STUDENT_VIEW_BOOT } from "./marketing/student-view";
import TrialBar from "./prueba/TrialBar";
import { TRIAL_BOOT, trialExpiresFromHeaders } from "./prueba/trial";
import FreeLessonRegistrationGate from "./marketing/FreeLessonRegistrationGate";
import { demoGateLesson } from "./marketing/demo-gate";
import { audienceFromAccess, primaryCtaFor } from "./marketing/cta-state";
import CookieConsent from "./privacy/CookieConsent";
import AskBauti from "./bauti/AskBauti";
import "./bauti/bauti.css";
import { canonicalUrl, homeMetaCopy, isSearchPrivatePath, languageAlternates } from "./seo";
import { socialPreviewImage, socialPreviewUrl } from "./social-preview";

function safePathname(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const locale = localeFromHeaders(requestHeaders);
  const pathname = safePathname(requestHeaders.get("x-spanishcue-pathname"));
  // One clean canonical per page; `?lang=` is a UI toggle, never a second URL.
  // hreflang appears only for real language pairs (see app/seo.ts).
  const canonical = canonicalUrl(pathname);
  const languages = languageAlternates(pathname);
  const home = pathname === "/" ? homeMetaCopy[locale] : null;
  return {
    title: home ? home.title : translate(locale, "meta.title"),
    description: home ? home.description : translate(locale, "meta.description"),
    metadataBase: new URL("https://spanishcue.com"),
    alternates: languages ? { canonical, languages } : { canonical },
    openGraph: {
      title: "SPANISHCUE | Teach More. Prep Less.",
      description: "Ready-to-teach Spanish lessons for tutors. Choose. Open. Teach.",
      type: "website",
      siteName: "SPANISHCUE",
      locale: locale === "es" ? "es_ES" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_ES"],
      url: canonical,
      images: [socialPreviewImage],
    },
    twitter: {
      card: "summary_large_image",
      title: "SPANISHCUE | Teach More. Prep Less.",
      description: "Ready-to-teach Spanish lessons for tutors.",
      images: [socialPreviewUrl],
    },
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
      shortcut: "/favicon.svg",
      apple: "/apple-touch-icon.png",
    },
    manifest: "/manifest.webmanifest",
    // Bing Webmaster Tools ownership (ChatGPT search reads the Bing index). Public value, not a secret; keep it or the site loses verification.
    // Pinterest website claim for @spanishcue (attribution + Rich Pins). Public value, not a secret.
    verification: { other: { "msvalidate.01": "B1C9538B7AB87595B7CADD8319423320", "p:domain_verify": "3f2e6392e9ec5cb99718ca9008737782" } },
    robots: isSearchPrivatePath(pathname)
      ? { index: false, follow: false }
      // Google Discover needs large image previews (plan SEO 2026-12-08, nivel 4).
      : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestHeaders = await headers();
  const locale = localeFromHeaders(requestHeaders);
  const pathname = safePathname(requestHeaders.get("x-spanishcue-pathname"));
  const currentLesson = lessonAtPath(pathname, lessons);
  // Only the lesson being opened travels to the browser. Sending the whole
  // catalog made up two thirds of every page and payload render (~50 KB each),
  // which the Worker paid in memory on every request (incident 2026-11-17).
  const reportLessons = lessons
    .filter(l=>(l.path||`/clase/${l.id}`)===pathname)
    .slice(0,1)
    .map(l=>({id:l.id,title:l.title,level:l.level,levels:conversationFamilyByLessonId.get(l.id)?.availableLevels||l.levels,path:l.path||`/clase/${l.id}`}));
  const freeLesson = Boolean(currentLesson && isFreeLesson(currentLesson.id));
  const fullAccess = fullAccessFromHeaders(requestHeaders);
  const signedIn = signedInFromHeaders(requestHeaders);
  const dayPassExpires = dayPassExpiresFromHeaders(requestHeaders);
  const audience = audienceFromAccess(signedIn, fullAccess);
  const freeLessonCta = primaryCtaFor(audience, pathname);
  // Bauti stays out of lessons, 3D worlds and private tools, where the corner belongs to the class.
  // The free worksheets section carries nothing that leads to a payment (owner rule 2026-11-19), so no Bauti and no free-version bar there.
  const freeSection = /^\/material-ele\/fichas-gratis(\/|$)/.test(pathname);
  const bautiRoute = !currentLesson && !freeSection && !/^\/(demo|admin|autoestudio|balance-2026|clase|gramatica|ingresar|jugar|pro\/claim)(\/|$)/.test(pathname);
  // The free-version bar follows Bauti's browsing pages, minus the pages that already are a checkout, a campaign or
  // the free-trial page itself (the bars lead there).
  const browsingBar = bautiRoute && !/^\/(lp|pricing|acceso|academias|pase|prueba)(\/|$)/.test(pathname);
  const freeVersionBar = !fullAccess && browsingBar;
  // Free trial (app/prueba/trial.ts): while it runs, the same slot holds the trial bar. Where the Worker resolved the
  // trial (private pages) the bar is on from the server; on pages kept at the edge it waits for the boot script below.
  const trialExpires = trialExpiresFromHeaders(requestHeaders);
  const trialBar = browsingBar && (Boolean(trialExpires) || !fullAccess);
  return (
    <html lang={locale}>
      <body className={freeVersionBar ? "has-free-bar" : trialBar && trialExpires ? "has-trial-bar" : undefined}>
        {/* A teacher's student never sees an offer to pay (Ale, 2026-12-15): app/marketing/student-view.ts. */}
        <script dangerouslySetInnerHTML={{ __html: STUDENT_VIEW_BOOT }} />
        {/* During the free trial the offers give way to the trial bar; after it, the walls say it ended. */}
        <script dangerouslySetInnerHTML={{ __html: TRIAL_BOOT }} />
        <LocaleProvider initialLocale={locale}>
          <AuthSessionSync serverSignedIn={signedIn} identityChecked={requestHeaders.get("x-spanishcue-identity-checked") === "1"} />
          <GoogleAnalytics />
          <MarketingAttribution
            pathname={pathname}
            freeLesson={freeLesson}
            lessonId={currentLesson?.id}
            lessonTitle={currentLesson?.title}
          />
          {freeVersionBar && <FreeVersionBar />}
          {trialBar && <TrialBar end={trialExpires} />}
          {children}
          {!fullAccess && FICHA_PASS_PATHS.test(pathname) && <FichaPassBar />}
          {/* Owner 2026-12-09 «más CTA para no suscriptos»: bottom offer bar + one leaving offer per session on every browsing page (conjugator included), never for PRO or an active day pass. */}
          {freeVersionBar && !dayPassExpires && <PromoStickyBar />}
          {freeVersionBar && !dayPassExpires && <SiteExitOffer />}
          {dayPassExpires && <DayPassBanner expiresAt={dayPassExpires} serverNow={serverNowSeconds()} />}
          {!fullAccess && (freeLesson || pathname === "/" || pathname === "/sistema-verbal" || pathname === "/choose-conversation") && <ProDiscovery signedIn={signedIn} />}
          <LessonReportRoutes lessons={reportLessons} signedIn={signedIn} />
          {!fullAccess && bautiRoute && <AskBauti audience={pathname.startsWith("/academias") ? "academy" : "teacher"} fullAccess={fullAccess} identityChecked={requestHeaders.get("x-spanishcue-identity-checked") === "1"} />}
          <CookieConsent />
          {freeLesson && currentLesson && !signedIn && (
            <FreeLessonRegistrationGate lessonId={currentLesson.id} lessonTitle={currentLesson.title} />
          )}
          {/* The free 3D demos ask for a free account after the same 30 s sample, so ad visitors become contacts. */}
          {!currentLesson && !signedIn && !fullAccess && demoGateLesson(pathname) && (
            <FreeLessonRegistrationGate {...demoGateLesson(pathname)!} />
          )}
          {freeLesson && currentLesson && !fullAccess && (
            <FreeLessonConversionBar
              lessonId={currentLesson.id}
              lessonTitle={currentLesson.title}
              primary={freeLessonCta}
              primaryLabel={translate(locale, freeLessonCta.labelKey)}
            />
          )}
        </LocaleProvider>
      </body>
    </html>
  );
}
