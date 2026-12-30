import {
  accountIdFromHeaders,
  emailFromHeaders,
  freeAudioPrefixes,
  fullAccessFromHeaders,
  isFreeLesson,
  localLessonPath,
  ownerFromHeaders,
} from "../app/access-policy";
import { verifyShareSession, redeem, privateHeaders, renewShareCookie, SHARE_COOKIE } from "../app/autoestudio/share/server";
import { applyShareHeaders, shareAllowsPath } from "./autoestudio-access";
import { STUDENT_VIEW_SET_COOKIE, hasStudentViewCookie } from "../app/marketing/student-view";
import { applyStudentPassHeaders, isStudentAudioPath, isStudentWorldLesson, studentPassScope, studentWorldPass } from "../app/jugar/student-pass";
import { lessons } from "../app/lesson-catalog";
import { createLessonPathIndex } from "./lesson-path-index";
import { isPremiumBoardPath } from "../app/boards/access";
import { isAutoestudioPath, isPremiumAutoestudioPath } from "../app/autoestudio/access";
import { isHomeworkTopicAudio } from "../app/autoestudio/topics";
import {
  applyTrialHeaders,
  authenticatedRequestHeaders,
  firebaseTokenFromHeaders,
  getFirebaseUserFromHeaders,
  ownerIdentityFromEnvironment,
} from "../app/firebase-session";
import { applyGuestTeacherHeader, panelFromCookie } from "../app/deberes/guest-panel";
import { TRIAL_HINT_CLEAR, activeTrialFromCookie, trialExpiresFromHeaders, trialHintCookie, trialHintEnd, trialLicensee } from "../app/prueba/trial";
import { resolveFirebaseAccount } from "../db/accounts";
import { saveLessonProgress } from "../db/progress";
import {
  LOCALE_COOKIE,
  localeFromHeaders,
  normalizeLocale,
} from "../app/i18n/messages";
import { redirectsLanguageQuery, isEdgeCacheablePath, robotsHeaderFor } from "../app/seo";
/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import { snapImageWidth } from "./image-width";
import handler from "vinext/server/app-router-entry";
import { setCacheHandler } from "vinext/shims/cache";
import { BoundedCacheHandler } from "./bounded-cache-handler";
import { withDeploymentHeaders } from "./deployment-headers";
import { writeFreezeActive, writeFreezeResponse } from "./write-freeze";
import { pagePathname, pageSearch } from "./page-path";
import { giftCoversPath, hasGift } from "../app/newsletter/server";
import { OWNED_LESSON_HEADER } from "../app/lesson-sale";
import { lessonPurchasable } from "../app/lesson-packs";
import { ownsLesson } from "../db/lesson-purchases";
import { GIFT_LANDING_PATH } from "../app/newsletter/gift";
import { rateLimitKey, rateLimited, rateLimitResponse, type RateLimitBinding } from "./rate-limit";
import { pageReadKey, pageReadLimitResponse, refusedAgent, refusedAgentResponse } from "./anti-scrape";
import { verifiedAiSearchAgent } from "./ai-search-verify";
import { watermarkDay, watermarkToken, withWatermark, type Rewriter } from "../app/license-watermark";
import { bindAttribution } from "../db/partners";
import { PARTNER_COOKIE, partnerCookieValue, partnerMarketingConsent, verifyReferral } from "../app/partners/referral";
import { RenderGate, busyResponse, gatedRender } from "./render-gate";
import { prunedRedirects } from "../app/seo-prune";
import { MARKDOWN_TYPE, hasMarkdownTwin, markdownDocument, markdownLinkHeader, wantsMarkdown } from "./markdown";
import { CITATION_PATH, citationTxt } from "../app/citabilidad";
import { AGENT_SEARCH_PATH, API_CATALOG_PATH, agentSearchMarkdown, apiCatalog } from "../app/agent-search";
import { PREVIEW_PREFIX, previewInternalPath, previewLesson } from "../app/vista-previa/data";
import { deviceCookieHeader, deviceHash, deviceIdFromCookie, deviceLabel, newDeviceId, recordPremiumOpen } from "../db/account-security";

// vinext's default in-memory ISR cache is unbounded and grew past the isolate's
// 128 MB under crawler traffic (Error 1102, 2026-11-02). Install the bounded one
// before the first request; the edge cache keeps serving repeat anonymous HTML.
setCacheHandler(new BoundedCacheHandler());

// At most a few renders at once per isolate (worker/render-gate.ts, incident 2026-11-17).
const renderGate = new RenderGate();

// Normalize the static catalog once per isolate, rather than on every request.
// This stores lesson metadata only; every identity/access check below still runs.
const findLessonAtPath = createLessonPathIndex(lessons);

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  CHESPANISH_OWNER_UID?: string;
  CHESPANISH_OWNER_EMAIL?: string;
  SPANISHCUE_DEPLOYMENT?: string;
  SPANISHCUE_WRITE_FREEZE?: string;
  AUTOESTUDIO_SHARE_SECRET?: string;
  ABUSE_LIMITER?: RateLimitBinding;
  SCRAPE_LIMITER?: RateLimitBinding;
  PAYLOAD_LIMITER?: RateLimitBinding;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

function setSecurityHeaders(headers: Headers, url: URL, locale: string): void {
  headers.set('X-Content-Type-Options','nosniff');
  headers.set('Referrer-Policy',url.pathname.startsWith('/s/') || url.pathname.startsWith('/api/autoestudio/') || url.pathname === '/autoestudio/claim' ? 'no-referrer' : 'strict-origin-when-cross-origin');
  // /embed/* are stateless, script-free widgets (the conjugator) that teachers
  // frame on their own sites; every other path stays unframeable.
  if (url.pathname.startsWith('/embed/')) {
    headers.delete('X-Frame-Options');
    headers.set('Content-Security-Policy',"frame-ancestors *; default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'");
  } else headers.set('X-Frame-Options','DENY');
  // Autoestudio lets learners record themselves; the audio never leaves the browser.
  headers.set('Permissions-Policy',isAutoestudioPath(url.pathname)?'camera=(), microphone=(self), geolocation=()':'camera=(), microphone=(), geolocation=()');
  headers.set('Content-Language',locale);
  // Account, checkout, admin, API and campaign-only surfaces stay out of search
  // through this header plus the page's robots metadata (never via robots.txt).
  const robots = robotsHeaderFor(url.pathname);
  if (robots) headers.set('X-Robots-Tag',robots);
  if (url.protocol === 'https:') {
    headers.set('Strict-Transport-Security','max-age=31536000; includeSubDomains');
  }
}

declare const __SPANISHCUE_BUILD_ID__: string | undefined;
// Edge cache for anonymous organic HTML (see isEdgeCacheablePath). The browser
// always revalidates; only Cloudflare's edge keeps the page, for a bounded time
// and under a key that includes the build, so a deployment never serves the
// previous build's HTML. Any visitor state (cookie, `?lang=`, client navigation
// headers) bypasses the cache in both directions.
const EDGE_HTML_TTL_SECONDS = 600;
const PUBLIC_HTML_CACHE_CONTROL = 'public, max-age=0, must-revalidate';
const BUILD_ID = typeof __SPANISHCUE_BUILD_ID__ === 'string' && __SPANISHCUE_BUILD_ID__ ? __SPANISHCUE_BUILD_ID__ : 'unversioned';
// A cookie alone is not visitor state here: edge-cacheable paths are never
// identity-aware, so their render depends only on path, build and UI language
// (the locale is part of the key). Nearly every real browser carries analytics
// or consent cookies, and bypassing on them sent every human page view to a
// full render (incident 2026-11-17).
const VISITOR_STATE_HEADERS = ['authorization', 'rsc', 'next-router-state-tree', 'next-router-prefetch', 'next-url'];

/** The browser carries a student pass cookie (unverified): only chooses which page explains a refusal. */
function shareHint(cookie: string | null): boolean {
  return Boolean(cookie && cookie.includes(`${SHARE_COOKIE}=`));
}
function edgeCache(): Cache | null {
  const store = (globalThis as unknown as { caches?: { default?: Cache } }).caches;
  return store?.default ?? null;
}

function edgeCacheKey(request: Request, url: URL, pathname: string, deployment: string | undefined, locale: string): Request | null {
  if (request.method !== 'GET' || url.search !== '' || !isEdgeCacheablePath(pathname)) return null;
  for (const header of VISITOR_STATE_HEADERS) if (request.headers.has(header)) return null;
  const variant = encodeURIComponent(`${deployment ?? 'production'}:${BUILD_ID}:${locale}`);
  return new Request(`${url.origin}${url.pathname}?__spanishcue_build=${variant}`, { method: 'GET' });
}

/** Permanent redirect from a legacy `?lang=` URL to its clean URL; the cookie keeps the language. */
function languageRedirect(target: URL, locale: string): Response {
  const headers = new Headers({ Location: target.toString(), 'Cache-Control': 'private, no-store' });
  headers.append('Set-Cookie', `${LOCALE_COOKIE}=${locale}; Max-Age=31536000; Path=/; SameSite=Lax`);
  setSecurityHeaders(headers, target, locale);
  return new Response(null, { status: 301, headers });
}

function noStoreRedirect(target: URL, locale: string, status = 302): Response {
  const headers = new Headers({
    Location: target.toString(),
    'Cache-Control': 'private, no-store',
  });
  setSecurityHeaders(headers, target, locale);
  return new Response(null, {
    status,
    headers,
  });
}

const assetContentTypes: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  ico: "image/x-icon",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  m4a: "audio/mp4",
  mp3: "audio/mpeg",
  mp4: "video/mp4",
  ogg: "audio/ogg",
  png: "image/png",
  svg: "image/svg+xml; charset=utf-8",
  ttf: "font/ttf",
  wav: "audio/wav",
  webm: "video/webm",
  webp: "image/webp",
  woff: "font/woff",
  woff2: "font/woff2",
};

function assetResponse(response: Response, pathname: string): Response {
  const extension = pathname.split(".").pop()?.toLowerCase() || "";
  const headers = new Headers(response.headers);
  const contentType = assetContentTypes[extension];
  if (contentType) headers.set("Content-Type", contentType);
  // Public lesson media is always rendered or played in-browser. A stale
  // object-store attachment header must never turn navigation into a download.
  headers.delete("Content-Disposition");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

// Safari only plays audio/video when byte ranges are honoured, so serve them
// from the (small) public media file whenever the asset layer returned it whole.
async function mediaRangeResponse(request: Request, response: Response, pathname: string): Promise<Response> {
  if (!/\.(?:m4a|mp3|mp4|ogg|wav|webm)$/i.test(pathname) || response.status !== 200) return response;
  const headers = new Headers(response.headers);
  headers.set("Accept-Ranges", "bytes");
  const match = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range")?.trim() || "");
  if (!match || (match[1] === "" && match[2] === "")) return new Response(response.body, { status: 200, headers });
  const body = new Uint8Array(await response.arrayBuffer());
  const size = body.length;
  const start = match[1] === "" ? Math.max(0, size - Number(match[2])) : Number(match[1]);
  const end = match[1] === "" || match[2] === "" ? size - 1 : Math.min(Number(match[2]), size - 1);
  if (start > end || start >= size) {
    headers.set("Content-Range", `bytes */${size}`);
    headers.delete("Content-Length");
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(body.slice(start, end + 1), { status: 206, headers });
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const app = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    // Bearer URLs never reach the application layout, RSC renderer, or analytics.
    if (url.pathname === '/s' || url.pathname.startsWith('/s/')) {
      if (request.method !== 'GET') return new Response(null,{status:405,headers:{...privateHeaders,Allow:'GET'}});
      if ((url.hostname === 'spanishcue.com' || url.hostname === 'www.spanishcue.com') && (url.protocol !== 'https:' || url.hostname !== 'spanishcue.com')) {
        url.protocol='https:'; url.hostname='spanishcue.com';
        return noStoreRedirect(url,localeFromHeaders(request.headers),308);
      }
      const match=/^\/s\/([^/]+)\/?$/.exec(url.pathname);
      let token=''; try { token=match?decodeURIComponent(match[1]):''; } catch { /* Invalid token uses the same clean redirect. */ }
      try {
        const frozenShare=writeFreezeResponse(request,env.SPANISHCUE_WRITE_FREEZE);
        if(frozenShare)return frozenShare;
        const result=await redeem(request,token,env);
        const safe=new Response(result.body,result);
        setSecurityHeaders(safe.headers,url,localeFromHeaders(request.headers));
        safe.headers.set('Referrer-Policy','no-referrer');
        // A teacher's student never sees an offer to pay (app/marketing/student-view.ts).
        if(!String(safe.headers.get('location')||'').includes('error='))safe.headers.append('Set-Cookie',STUDENT_VIEW_SET_COOKIE);
        return safe;
      } catch {
        return new Response('No pudimos abrir tu acceso en este momento. Vuelve a abrir el enlace de tu profe en unos minutos.',{status:503,headers:{...privateHeaders,'content-type':'text/plain; charset=utf-8'}});
      }
    }

    // Coalesce host, scheme, legacy lesson slugs and trailing slashes into one
    // permanent redirect. Local preview hosts intentionally remain untouched.
    const spanishCueHost = url.hostname === "spanishcue.com" || url.hostname === "www.spanishcue.com";
    let canonicalRedirect = false;
    if (spanishCueHost && (url.protocol !== "https:" || url.hostname === "www.spanishcue.com")) {
      url.protocol = "https:";
      url.hostname = "spanishcue.com";
      canonicalRedirect = true;
    }

    // Some browsers still request the conventional ICO URL even though the
    // document advertises the SVG favicon explicitly. Keep that fallback
    // valid instead of generating a harmless-but-noisy 404 on every visit.
    if (url.pathname === "/favicon.ico") {
      return noStoreRedirect(
        new URL("/favicon.svg", url),
        localeFromHeaders(request.headers),
        308,
      );
    }

    // Preserve links shared before the catalog adopted descriptive slugs.
    // Explicit local routes are canonical; inline lessons remain at /clase/:id.
    const legacyLessonMatch = url.pathname.match(/^\/clase\/(\d+)\/?$/);
    if (legacyLessonMatch) {
      const legacyLesson = lessons.find((item) => String(item.id) === legacyLessonMatch[1]);
      const canonicalPath = legacyLesson ? localLessonPath(legacyLesson) : null;
      if (canonicalPath && canonicalPath !== `/clase/${legacyLessonMatch[1]}`) {
        url.pathname = canonicalPath;
        canonicalRedirect = true;
      }
    }

    // The router treats `//` as `/`, but the access checks below compare raw
    // prefixes (`/api//admin/billing` slipped past `/api/admin/`). Every path
    // check must see the one canonical form, so repeated slashes redirect first.
    if (url.pathname.includes("//")) {
      url.pathname = url.pathname.replace(/\/{2,}/g, "/");
      canonicalRedirect = true;
    }

    if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
      url.pathname = url.pathname.replace(/\/+$/, "");
      canonicalRedirect = true;
    }
    if (canonicalRedirect) return Response.redirect(url, 308);

    // Citation policy for assistants and agents (app/citabilidad.ts). Served here because app/ ignores dot folders.
    if (url.pathname === CITATION_PATH && (request.method === 'GET' || request.method === 'HEAD')) {
      const headers = new Headers({ 'content-type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600', 'Access-Control-Allow-Origin': '*' });
      setSecurityHeaders(headers, url, localeFromHeaders(request.headers));
      return new Response(request.method === 'HEAD' ? null : citationTxt(), { status: 200, headers });
    }
    // Agent discovery (app/agent-search.ts): Search for Agents and the RFC 9727 API catalog.
    if ((url.pathname === AGENT_SEARCH_PATH || url.pathname === API_CATALOG_PATH) && (request.method === 'GET' || request.method === 'HEAD')) {
      const search = url.pathname === AGENT_SEARCH_PATH;
      const headers = new Headers({
        'content-type': search ? MARKDOWN_TYPE : 'application/linkset+json; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
        'Access-Control-Allow-Origin': '*',
      });
      setSecurityHeaders(headers, url, localeFromHeaders(request.headers));
      if (search) { headers.set('X-Robots-Tag', 'noindex'); headers.set('Accept-Query', 'q'); }
      const body = search ? agentSearchMarkdown(url.searchParams.get('q')) : JSON.stringify(apiCatalog(), null, 1);
      return new Response(request.method === 'HEAD' ? null : body, { status: 200, headers });
    }

    // The public block of a PRO class only exists under the class URL (app/vista-previa/data.ts).
    if (url.pathname === PREVIEW_PREFIX || url.pathname.startsWith(`${PREVIEW_PREFIX}/`)) {
      const previewed = previewLesson(Number(url.pathname.slice(PREVIEW_PREFIX.length + 1)));
      const target = previewed ? localLessonPath(previewed) : null;
      return target ? Response.redirect(new URL(target, url), 301) : new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'Cache-Control': 'private, no-store' } });
    }

    // SEO plan step 4: URLs consolidated into the one URL that owns their intent.
    const prunedTo = prunedRedirects.get(url.pathname);
    if (prunedTo) return Response.redirect(new URL(prunedTo, url), 301);

    // Retire the old USA A1 landing before catalog entitlement checks can gate it.
    if (url.pathname === "/estados-unidos-basico") {
      return Response.redirect(new URL("/estados-unidos-a2-b1?level=A2", url), 308);
    }

    const requestedLocale = normalizeLocale(url.searchParams.get("lang"));
    const routedHeaders = new Headers(request.headers);
    // Client-side navigation fetches `<page>.rsc`; every route, identity and
    // entitlement decision must see the page path, or in-app links render as
    // signed out (the /cuenta tabs went blank this way).
    const rscPayload = url.pathname.endsWith(".rsc");
    const pagePath = pagePathname(url.pathname);
    routedHeaders.set("x-spanishcue-pathname", pagePath);
    routedHeaders.delete("x-spanishcue-identity-checked");
    if (requestedLocale) routedHeaders.set("x-spanishcue-locale", requestedLocale);
    const routedRequest = new Request(request, { headers: routedHeaders });

    let pathname:string;try{pathname=decodeURIComponent(pagePath).replace(/\/+$/, '')||'/'}catch{return new Response('Bad request',{status:400})}
    if (requestedLocale && (request.method === 'GET' || request.method === 'HEAD') && !rscPayload && redirectsLanguageQuery(pathname)) {
      const clean = new URL(url);
      clean.searchParams.delete('lang');
      return languageRedirect(clean, requestedLocale);
    }
    // Anti-copy (app/crawler-policy.ts): refuse AI crawlers and scraping tools,
    // slow down any IP reading pages in bulk. Search engines are exempt.
    if (refusedAgent(request, pathname)) {
      const refused = refusedAgentResponse();
      setSecurityHeaders(refused.headers, url, localeFromHeaders(request.headers));
      return refused;
    }
    const pageKey = pageReadKey(request, pathname, env.SPANISHCUE_DEPLOYMENT, rscPayload);
    // Verified AI search agents (ChatGPT, Perplexity) read like Google and Bing: no per-IP page limit.
    if (pageKey && !(await verifiedAiSearchAgent(request)) && await rateLimited(rscPayload ? env.PAYLOAD_LIMITER : env.SCRAPE_LIMITER, pageKey)) {
      const slowed = pageReadLimitResponse();
      setSecurityHeaders(slowed.headers, url, localeFromHeaders(request.headers));
      return slowed;
    }
    if (await rateLimited(env.ABUSE_LIMITER, rateLimitKey(request, pathname, env.SPANISHCUE_DEPLOYMENT))) {
      const limited = rateLimitResponse();
      setSecurityHeaders(limited.headers, url, localeFromHeaders(request.headers));
      return limited;
    }
    const lesson=findLessonAtPath(pathname);
    const premiumBoard=isPremiumBoardPath(pathname);
    const autoestudio=isAutoestudioPath(pathname);
    const shareApi=pathname.startsWith('/api/autoestudio/');
    const premiumAutoestudio=isPremiumAutoestudioPath(pathname);
    const audioPrefix = pathname.match(/^\/audio\/([^/]+)\//)?.[1] || null;
    const premiumAudio = Boolean(audioPrefix && !freeAudioPrefixes.has(audioPrefix));
    const administrative=(pathname==='/admin'||pathname.startsWith('/admin/'))||pathname.startsWith('/api/settings')||pathname.startsWith('/api/admin/');
    const identityAware=pathname==='/'||pathname==='/api/verb-trainer/access'||pathname==='/ingresar'||pathname==='/cuenta'||pathname==='/acceso'||pathname==='/pricing'||pathname==='/prueba'||pathname==='/mis-alumnos'||pathname==='/api/prueba'||pathname==='/pro'||pathname.startsWith('/pro/')||pathname==='/packs'||pathname.startsWith('/packs/')||pathname.startsWith('/api/progress')||pathname==='/api/lesson-reports'||pathname==='/api/grammar/clase-completa'||pathname==='/api/grammar/pdf'||pathname==='/api/favorites'||pathname==='/api/referrals'||pathname==='/api/academy'||pathname==='/academias/panel'||pathname==='/academias/unirse'||pathname==='/api/live-class'||pathname==='/api/roster'||pathname==='/api/students'||pathname.startsWith('/api/students/')||pathname==='/api/class-records'||pathname.startsWith('/api/class-records/')||pathname.startsWith('/api/founder-access')||pathname.startsWith('/api/billing/')||pathname==='/api/phonetics/speech-attempt'||pathname==='/demo/noche-abierta'||pathname==='/demo/hospital-san-casi-vivo'||pathname==='/sistema-verbal'||pathname==='/choose-conversation'||pathname==='/lp'||pathname.startsWith('/lp/')||administrative||premiumAudio||premiumBoard||autoestudio||shareApi||Boolean(lesson)||pathname==='/jugar';
    // Pages only learn the visitor's session where it is resolved; elsewhere the
    // layout must not treat "no verified user" as "signed out" (AuthSessionSync).
    if(identityAware)routedHeaders.set("x-spanishcue-identity-checked","1");
    const verifiedUser=identityAware&&firebaseTokenFromHeaders(routedHeaders)
      ? await getFirebaseUserFromHeaders(routedHeaders)
      : null;
    const ownerIdentity=ownerIdentityFromEnvironment(env);
    const account=verifiedUser
      ? await resolveFirebaseAccount(env.DB,verifiedUser).catch(()=>null)
      : null;
    const verifiedHeaders=authenticatedRequestHeaders(routedHeaders,verifiedUser,account,ownerIdentity);
    // Free trial by email (app/prueba/trial.ts): an authentic, unexpired cookie reads as full access on the paths
    // where a session would, marked as a trial. Never on top of real full access and never for a disabled account.
    const cookieTrial=identityAware&&!fullAccessFromHeaders(verifiedHeaders)&&account?.status!=='disabled'
      ? await activeTrialFromCookie(routedHeaders.get("cookie"),env.AUTOESTUDIO_SHARE_SECRET).catch(()=>null)
      : null;
    if(cookieTrial)applyTrialHeaders(verifiedHeaders,cookieTrial.end,!verifiedUser);
    // Homework without an account (app/deberes/guest-panel.ts): the signed panel cookie names its owner, never over a session.
    applyGuestTeacherHeader(verifiedHeaders,identityAware&&!verifiedUser
      ? await panelFromCookie(routedHeaders.get("cookie"),env.AUTOESTUDIO_SHARE_SECRET).catch(()=>null)
      : null);
    // A Homework topic plays one class recording: a student pass opens that file and no other premium audio.
    const topicAudio=premiumAudio&&isHomeworkTopicAudio(pathname);
    const shareSession=(autoestudio || shareApi || topicAudio)
      ? await verifyShareSession(routedHeaders.get("cookie"),env).catch(()=>null)
      : null;
    // A pass opens PRO weeks, topics and topic audio only while its teacher has full access.
    // Passes from free teachers (FREE_HOMEWORK_LEARNERS) keep the public preview weeks only.
    // Students of the owner or of a PRO teacher are never locked: every week of every level opens.
    const shareTeacherFull=Boolean(shareSession)&&(autoestudio||topicAudio)
      ? Boolean(await studentWorldPass(routedHeaders.get("cookie"),env).catch(()=>null))
      : false;
    applyShareHeaders(verifiedHeaders,shareSession,shareTeacherFull);
    const sharePremium=Boolean(shareSession)&&(premiumAutoestudio||topicAudio);
    const shareFull=sharePremium&&shareTeacherFull;
    const owner=ownerFromHeaders(verifiedHeaders);
    const fullAccess=fullAccessFromHeaders(verifiedHeaders);
    // Teacher's pass (app/jugar/student-pass.ts): a student with a valid pass from a
    // teacher who still has PRO plays the hub's 3D worlds and hears their audio. Nothing else.
    const studentPass=!fullAccess&&studentPassScope(pathname,lesson?.id)
      ? await studentWorldPass(routedHeaders.get("cookie"),env).catch(()=>null)
      : null;
    applyStudentPassHeaders(verifiedHeaders,studentPass);
    const studentWorld=Boolean(studentPass)&&isStudentWorldLesson(lesson?.id);
    const studentAudio=Boolean(studentPass)&&isStudentAudioPath(pathname);
    // «Clase suelta · US$4,90» / «Pack de gramática por nivel»: a bought class (alone or in its level pack) opens that page and its audio, permanently, nothing else.
    verifiedHeaders.delete(OWNED_LESSON_HEADER);
    const ownedCandidate=!fullAccess?(lessonPurchasable(lesson?.id)?lesson!.id:Number(pathname.match(/^\/audio\/grammar-classroom\/(\d{1,5})\.mp3$/)?.[1]??NaN)):NaN;
    const buyerId=accountIdFromHeaders(verifiedHeaders);
    const ownedLesson=buyerId&&lessonPurchasable(ownedCandidate)&&await ownsLesson(env.DB,{userId:buyerId,email:emailFromHeaders(verifiedHeaders)},ownedCandidate).catch(()=>false);
    if(ownedLesson)verifiedHeaders.set(OWNED_LESSON_HEADER,String(ownedCandidate));
    const verifiedRequest=new Request(routedRequest,{headers:verifiedHeaders});
    const verifiedLocale=localeFromHeaders(verifiedHeaders);
    const edgeKey = !identityAware && !lesson && !premiumBoard && !premiumAutoestudio && !autoestudio && !administrative && !shareApi && !premiumAudio && !rscPayload
      ? edgeCacheKey(request, url, pathname, env.SPANISHCUE_DEPLOYMENT, verifiedLocale)
      : null;
    if (edgeKey) {
      const store = edgeCache();
      const cached = store ? await store.match(edgeKey).catch(() => undefined) : undefined;
      if (cached) {
        const hit = new Response(cached.body, cached);
        hit.headers.set('Cache-Control', PUBLIC_HTML_CACHE_CONTROL);
        hit.headers.set('X-SpanishCue-Cache', 'HIT');
        setSecurityHeaders(hit.headers, url, verifiedLocale);
        // Same consent rule as a fresh render: a partner cookie without marketing consent is dropped.
        const hitCookie = request.headers.get('cookie');
        if (partnerCookieValue(hitCookie) && !partnerMarketingConsent(hitCookie)) {
          hit.headers.append('Set-Cookie', `${PARTNER_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);
        }
        return hit;
      }
    }
    // Newsletter gift: an authentic email-signup cookie opens one PRO grammar class and its audio, nothing else.
    const gifted=!fullAccess&&giftCoversPath(pathname,lesson?.id??null)&&await hasGift(request.headers.get('cookie'),env.AUTOESTUDIO_SHARE_SECRET).catch(()=>false);
    if (premiumAudio && !fullAccess && !gifted && !(topicAudio && shareFull) && !studentAudio && !ownedLesson) {
      const headers = new Headers({'Cache-Control':'private, no-store'});
      setSecurityHeaders(headers,url,verifiedLocale);
      return new Response('Forbidden',{status:403,headers});
    }
    if ((administrative&&!owner)||(lesson&&!isFreeLesson(lesson.id)&&!fullAccess&&!gifted&&!studentWorld&&!ownedLesson)||(premiumBoard&&!fullAccess)||(premiumAutoestudio&&!fullAccess&&!(shareFull&&shareAllowsPath(pathname,shareSession,true)))) {
      if(pathname.startsWith('/api/')) {
        const headers = new Headers({'content-type':'application/json','Cache-Control':'private, no-store'});
        setSecurityHeaders(headers,url,verifiedLocale);
        return new Response(JSON.stringify({error:'Acceso exclusivo del propietario.'}),{status:403,headers});
      }
      if(administrative&&!verifiedUser) return noStoreRedirect(new URL('/ingresar?modo=entrar&returnTo=%2Fadmin',url),verifiedLocale);
      if(administrative) return noStoreRedirect(new URL('/cuenta',url),verifiedLocale);
      if(lesson&&giftCoversPath(pathname,lesson.id)) return noStoreRedirect(new URL(GIFT_LANDING_PATH,url),verifiedLocale);
      // A student whose browser lost its pass (another device, an in-app browser, cleared cookies)
      // must see «open your teacher's link again», never the teacher PRO paywall.
      // A student who lost the pass on a 3D world goes back to the hub, never to the teacher paywall.
      if(isStudentWorldLesson(lesson?.id)&&shareHint(request.headers.get('cookie'))&&!rscPayload) return noStoreRedirect(new URL('/jugar?pase=vencido',url),verifiedLocale);
      // The student has a valid pass, but the teacher's free plan stops at the preview weeks.
      if(premiumAutoestudio&&!rscPayload&&shareSession&&!shareFull&&shareAllowsPath(pathname,shareSession)) return noStoreRedirect(new URL(`/autoestudio/claim?semana=${encodeURIComponent(pagePath)}&profe=gratis`,url),verifiedLocale);
      if(premiumAutoestudio&&!rscPayload) return noStoreRedirect(new URL(`/autoestudio/claim?semana=${encodeURIComponent(pagePath)}`,url),verifiedLocale);
      // «Abrir el muro» (citability phase 3): the clean URL of a PRO class shows its public block and the wall,
      // rendered from app/vista-previa under the class URL. Query variants, client navigation and APIs keep the redirect.
      if(lesson&&!rscPayload&&!request.headers.has('rsc')&&(request.method==='GET'||request.method==='HEAD')&&url.search===''&&previewLesson(lesson.id)){
        const previewRequest=new Request(new URL(previewInternalPath(lesson.id),url),verifiedRequest);
        const preview=await renderGate.run(()=>handler.fetch(previewRequest,env,ctx));
        if(!preview){const busy=busyResponse();setSecurityHeaders(busy.headers,url,verifiedLocale);return busy;}
        if(preview.status===200){
          const shown=new Response(preview.body,preview);
          shown.headers.set('Cache-Control','private, no-store');
          shown.headers.set('X-SpanishCue-View','preview');
          setSecurityHeaders(shown.headers,url,verifiedLocale);
          return shown;
        }
      }
      return noStoreRedirect(new URL(`/acceso?returnTo=${encodeURIComponent(pagePath+pageSearch(url))}`,url),verifiedLocale);
    }
    // PRO visitors skip the free demos: answer before any page render.
    const fullGame=fullAccess&&!rscPayload?({'/demo/noche-abierta':'/noche-abierta','/demo/hospital-san-casi-vivo':'/hospital-san-casi-vivo'} as Record<string,string>)[pathname]:undefined;
    if(fullGame)return noStoreRedirect(new URL(fullGame,url),verifiedLocale,307);
    const accountId=accountIdFromHeaders(verifiedHeaders);
    // Partner attribution is independent of teacher rewards and PRO grants.
    // A storage/configuration outage must never fail auth or a payment.
    const partnerCookie = partnerCookieValue(request.headers.get('cookie'));
    if (accountId && partnerCookie && partnerMarketingConsent(request.headers.get("cookie")) && !writeFreezeActive(env.SPANISHCUE_WRITE_FREEZE)) {
      try {
        const referral = await verifyReferral(partnerCookie, env.AUTOESTUDIO_SHARE_SECRET ?? '');
        if (referral) await bindAttribution(env.DB, accountId, referral);
      } catch { console.error('partner_attribution_unavailable'); }
    }
    if (accountId&&lesson&&!rscPayload&&request.method==='GET'&&!writeFreezeActive(env.SPANISHCUE_WRITE_FREEZE)) {
      ctx.waitUntil(saveLessonProgress(env.DB,accountId,lesson.id).catch(()=>undefined));
    }
    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      // A tag's own `src` carries the width the component declares (720, 960…): serve it at the next allowed size.
      const imageUrl = snapImageWidth(verifiedRequest.url, allowedWidths);
      return handleImageOptimization(imageUrl === verifiedRequest.url ? verifiedRequest : new Request(imageUrl, verifiedRequest), {
        fetchAsset: async (path) => {
          const assetUrl = new URL(path, request.url);
          return assetResponse(await env.ASSETS.fetch(new Request(assetUrl)), assetUrl.pathname);
        },
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    const immutableAsset = url.pathname.startsWith('/assets/') || url.pathname.startsWith('/_next/static/');
    const publicMedia = /\.(?:avif|gif|ico|jpe?g|m4a|mp3|mp4|ogg|png|svg|ttf|wav|webm|webp|woff2?)$/i.test(url.pathname);
    const rendered = immutableAsset || publicMedia
      ? await mediaRangeResponse(verifiedRequest, await env.ASSETS.fetch(verifiedRequest), url.pathname)
      : gatedRender(request.method, pathname)
        ? await renderGate.run(() => handler.fetch(verifiedRequest, env, ctx))
        : await handler.fetch(verifiedRequest, env, ctx);
    if (!rendered) {
      const busy = busyResponse();
      setSecurityHeaders(busy.headers, url, verifiedLocale);
      return busy;
    }
    // /llms-full.txt is a static file built from source (scripts/generate-llms-full.mjs): served as Markdown and edge-stored like the other machine files.
    const response = pathname === '/llms-full.txt' && rendered.status === 200 ? new Response(rendered.body, rendered) : rendered;
    if (response !== rendered) { response.headers.set('Content-Type', 'text/markdown; charset=utf-8'); response.headers.set('Access-Control-Allow-Origin', '*'); }
    const edgeStorable = Boolean(edgeKey) && !immutableAsset && !publicMedia && response.status === 200
      && !response.headers.has('Set-Cookie')
      && (/^text\/html/i.test(response.headers.get('Content-Type') || '') || (MACHINE_FILES.has(pathname) && /^(text\/markdown|application\/json)/i.test(response.headers.get('Content-Type') || '')));
    const edgeCopy = edgeStorable ? response.clone() : null;
    const safeResponse=publicMedia
      ? assetResponse(response,url.pathname)
      : new Response(response.body,response);
    const publicCacheAllowed = request.method === 'GET'
      && response.ok
      && !requestedLocale
      && !safeResponse.headers.has('Set-Cookie');
    safeResponse.headers.set(
      'Cache-Control',
      publicCacheAllowed && immutableAsset
        ? 'public, max-age=31536000, immutable'
        : publicCacheAllowed && publicMedia
          ? 'public, max-age=86400, stale-while-revalidate=604800'
          : edgeCopy
            ? PUBLIC_HTML_CACHE_CONTROL
            : 'private, no-store',
    );
    if (edgeKey && edgeCopy) {
      safeResponse.headers.set('X-SpanishCue-Cache', 'MISS');
      const stored = new Response(edgeCopy.body, edgeCopy);
      stored.headers.set('Cache-Control', `public, s-maxage=${EDGE_HTML_TTL_SECONDS}`);
      const store = edgeCache();
      if (store) ctx.waitUntil(store.put(edgeKey, stored).catch(() => undefined));
    }
    setSecurityHeaders(safeResponse.headers,url,verifiedLocale);
    // Student pass cookies slide forward on every visit: access lasts until the teacher revokes it.
    if ((autoestudio || studentPass) && request.method === 'GET' && !safeResponse.headers.has('Set-Cookie')) {
      const renewed = await renewShareCookie(request.headers.get('cookie'), env).catch(() => null);
      if (renewed) safeResponse.headers.append('Set-Cookie', renewed);
    }
    // A verified student pass: readable marker so the browser hides every paid offer (app/marketing/student-view.ts).
    if ((shareSession || studentPass) && request.method === 'GET' && !hasStudentViewCookie(request.headers.get('cookie'))) safeResponse.headers.append('Set-Cookie', STUDENT_VIEW_SET_COOKIE);
    if (requestedLocale) {
      safeResponse.headers.append(
        'Set-Cookie',
        `${LOCALE_COOKIE}=${requestedLocale}; Max-Age=31536000; Path=/; SameSite=Lax`,
      );
    }
    // The readable twin of the trial end (display only, app/prueba/trial.ts): pages kept at the edge are the same
    // HTML for everyone, so the browser needs it to show the days left instead of offers. Kept in step with what
    // the server just decided on this private page: set for a running trial, dropped once the account pays or the
    // browser no longer carries a trial at all. An ended trial keeps its date, so the walls say it ended.
    if (identityAware && request.method === 'GET' && !rscPayload && /^text\/html/i.test(safeResponse.headers.get('Content-Type') || '') && safeResponse.headers.get('Cache-Control') === 'private, no-store') {
      const trialEnd = trialExpiresFromHeaders(verifiedHeaders);
      const hinted = trialHintEnd(request.headers.get('cookie'));
      if (trialEnd && hinted !== trialEnd) safeResponse.headers.append('Set-Cookie', trialHintCookie(trialEnd));
      else if (!trialEnd && hinted && hinted > Date.now() / 1000 && (fullAccess || !firebaseTokenFromHeaders(routedHeaders))) safeResponse.headers.append('Set-Cookie', TRIAL_HINT_CLEAR);
    }
    // PRO documents carry an invisible per-account, per-day licence mark (app/license-watermark.ts).
    const premiumDocument = (lesson && !isFreeLesson(lesson.id)) || premiumAutoestudio;
    const premiumOpen = Boolean(premiumDocument && accountId && fullAccess && request.method === 'GET' && !rscPayload);
    // Account-sharing signals (db/account-security.ts): warn the owner in Admin, never block the teacher.
    let deviceCookie: string | null = null;
    if (premiumOpen && accountId && !owner && !writeFreezeActive(env.SPANISHCUE_WRITE_FREEZE)) {
      const existingDevice = deviceIdFromCookie(request.headers.get('cookie'));
      const deviceId = existingDevice ?? newDeviceId();
      if (!existingDevice) deviceCookie = deviceCookieHeader(deviceId);
      const label = deviceLabel(request.headers.get('user-agent'));
      ctx.waitUntil(deviceHash(deviceId).then((hash) => recordPremiumOpen(env.DB, accountId, hash, label, new Date())).catch(() => undefined));
    }
    let finalResponse = safeResponse;
    // A trial opened with an email only has no account: its documents carry the mark of that email's list entry
    // (trialLicensee, traced from /admin/seguridad like an account).
    const licensee = premiumOpen && accountId ? accountId
      : premiumDocument && !accountId && cookieTrial && request.method === 'GET' && !rscPayload ? trialLicensee(cookieTrial.subscriberId) : null;
    if (licensee && env.AUTOESTUDIO_SHARE_SECRET) {
      const token = await watermarkToken(env.AUTOESTUDIO_SHARE_SECRET, licensee, watermarkDay(new Date())).catch(() => '');
      const rewriter = (globalThis as unknown as { HTMLRewriter?: new () => Rewriter }).HTMLRewriter;
      finalResponse = withWatermark(safeResponse, token, rewriter ? () => new rewriter() : undefined);
    }
    if (deviceCookie) {
      finalResponse = new Response(finalResponse.body, finalResponse);
      finalResponse.headers.append('Set-Cookie', deviceCookie);
    }
    if (partnerCookie && !partnerMarketingConsent(request.headers.get('cookie'))) {
      finalResponse = new Response(finalResponse.body, finalResponse);
      finalResponse.headers.append('Set-Cookie', `${PARTNER_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);
    }
    return finalResponse;
  },
};

/** Machine-readable files the edge may keep like HTML (same for every visitor; app/citabilidad.ts). */
const MACHINE_FILES = new Set(['/llms.txt', '/llms-full.txt', '/catalogo.json']);

type HeadRewriter = { on(selector: string, handler: { element(element: { append(content: string, options: { html: boolean }): void }): void }): { transform(response: Response): Response } };

/** Open pages advertise their Markdown twin (worker/markdown.ts) in a Link header and in <head>. */
function withMarkdownAlternate(response: Response, canonical: string): Response {
  if (response.status !== 200 || !/^text\/html/i.test(response.headers.get('Content-Type') || '')) return response;
  const marked = new Response(response.body, response);
  marked.headers.append('Link', markdownLinkHeader(canonical));
  marked.headers.append('Link', `<https://spanishcue.com${API_CATALOG_PATH}>; rel="api-catalog"`);
  marked.headers.append('Vary', 'Accept');
  const Rewriter = (globalThis as unknown as { HTMLRewriter?: new () => HeadRewriter }).HTMLRewriter;
  if (!Rewriter) return marked;
  const tag = `<link rel="alternate" type="text/markdown" href="${canonical.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"><meta name="agent:endpoint" content="https://spanishcue.com${AGENT_SEARCH_PATH}">`;
  return new Rewriter().on('head', { element(element) { element.append(tag, { html: true }); } }).transform(marked);
}

/** Same page as Markdown with frontmatter; refusals, redirects and errors pass through unchanged. */
async function markdownTwin(request: Request, env: Env, ctx: ExecutionContext, canonical: string): Promise<Response> {
  // Markdown is always the anonymous public page: no session, Spanish, so one copy fits every caller.
  const headers = new Headers(request.headers);
  // Still a Markdown request for the anti-copy check (worker/anti-scrape.ts), HTML for the renderer.
  headers.set('accept', 'text/markdown, text/html;q=0.9');
  headers.delete('cookie');
  headers.delete('authorization');
  headers.set('accept-language', 'es');
  const html = await app.fetch(new Request(request.url, { method: 'GET', headers }), env, ctx);
  if (html.status !== 200 || !/^text\/html/i.test(html.headers.get('Content-Type') || '')) return html;
  const body = markdownDocument(await html.text(), canonical);
  const out = new Headers({
    'Content-Type': MARKDOWN_TYPE,
    'Cache-Control': PUBLIC_HTML_CACHE_CONTROL,
    Vary: 'Accept',
    Link: `<${canonical}>; rel="canonical"`,
    'X-Content-Type-Options': 'nosniff',
    'Access-Control-Allow-Origin': '*',
  });
  const robots = html.headers.get('X-Robots-Tag');
  if (robots) out.set('X-Robots-Tag', robots);
  return new Response(request.method === 'HEAD' ? null : body, { status: 200, headers: out });
}

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const frozen = writeFreezeResponse(request, env.SPANISHCUE_WRITE_FREEZE);
    if (frozen) return withDeploymentHeaders(frozen, env.SPANISHCUE_DEPLOYMENT);
    const url = new URL(request.url);
    const twin = (request.method === 'GET' || request.method === 'HEAD') && url.search === '' && hasMarkdownTwin(url.pathname);
    if (!twin) return withDeploymentHeaders(await app.fetch(request, env, ctx), env.SPANISHCUE_DEPLOYMENT);
    const canonical = `https://spanishcue.com${url.pathname}`;
    const response = wantsMarkdown(request)
      ? await markdownTwin(request, env, ctx, canonical)
      : withMarkdownAlternate(await app.fetch(request, env, ctx), canonical);
    return withDeploymentHeaders(response, env.SPANISHCUE_DEPLOYMENT);
  },
};

export default worker;
