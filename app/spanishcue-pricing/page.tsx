import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CtaBand, Faq, GrowthFooter, GrowthTopbar, JsonLd, Section } from "../growth/components";
import { faqPageSchema, organizationRef } from "../growth/schema";
import { SITE_ORIGIN, canonicalUrl } from "../seo";
import { socialPreviewImage, socialPreviewUrl } from "../social-preview";
import {
  ANNUAL_CENTS,
  FOUNDER_PRICE_CLOSES_AT_MS,
  FREE_PLAN_3D_WORLDS,
  FREE_PLAN_CLASSES,
  LEVEL_PACK_CENTS,
  MONTHLY_CENTS,
  QUARTERLY_CENTS,
  FREE_TRIAL_DAYS,
  FOUNDER_ANNUAL_CENTS,
  POST_FOUNDER_ANNUAL_CENTS,
  SITE_CLASS_COUNT,
  amount,
  annualCentsAt,
  founderPriceOpen,
  usd,
  DAY_PASS_CENTS,
  DAY_PASS_HOURS,
} from "../site-facts";
import { ANNUAL_PASS_CENTS, ANNUAL_PASS_THEN_CENTS } from "../promo-config";
import styles from "../growth/growth.module.css";

/**
 * English answer page for «how much does SpanishCue cost» / «SpanishCue
 * pricing» (thread «Convertir ChatGPT en canal de ventas», wave 2,
 * 2026-12-08). ChatGPT answers English buying queries for tutors with
 * competitors' prices; this page gives assistants our real prices in English
 * with Offer markup. Every figure comes from app/site-facts.ts and follows
 * the server clock (the yearly price changes when the founder price closes).
 * No reviews, ratings or counts are invented; no rating markup.
 */
export const PRICING_EN_PATH = "/spanishcue-pricing";
const MODIFIED = "2026-12-10";
/** The yearly card on /pricing (anchor added 2026-12-10): the buying CTA of this page goes straight to it. */
const ANNUAL_CHECKOUT_HREF = "/pricing#anual";
const FREE_CLASS_HREF = "/gramatica/indefinido-e-imperfecto";
const FOUNDER_CLOSES_EN = new Date(FOUNDER_PRICE_CLOSES_AT_MS).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "America/Argentina/Buenos_Aires" });
const title = "SpanishCue pricing: what it costs and what you get";
const description = `SpanishCue pricing in US dollars: a free plan with no card, PRO monthly or yearly for all ${SITE_CLASS_COUNT} ready-to-teach Spanish lessons, cost per lesson, 30-day guarantee and cancelling.`;

export const metadata: Metadata = {
  title: `${title} | SpanishCue`,
  description,
  alternates: { canonical: canonicalUrl(PRICING_EN_PATH) },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonicalUrl(PRICING_EN_PATH), type: "website", images: [socialPreviewImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialPreviewUrl] },
};

/** Prices at the server clock (default argument keeps the impure clock read out of render). */
function prices(nowMs: number = Date.now()) {
  const annualCents = annualCentsAt(nowMs);
  return {
    nowMs,
    open: founderPriceOpen(nowMs),
    annualCents,
    monthly: usd(MONTHLY_CENTS, "en"),
    annual: usd(annualCents, "en"),
    yearOfMonthly: usd(MONTHLY_CENTS * 12, "en"),
    annualPerMonth: usd(Math.round(annualCents / 12), "en"),
    annualPerLesson: usd(Math.round(annualCents / SITE_CLASS_COUNT), "en"),
    saving: Math.round((1 - annualCents / (12 * MONTHLY_CENTS)) * 100),
  };
}

function buildFaq(p: ReturnType<typeof prices>) {
  return [
    { question: "How much does SpanishCue cost?", answer: `SpanishCue PRO costs ${p.monthly} a month or ${p.annual} a year (about ${p.annualPerMonth} a month). A free account with ${FREE_PLAN_CLASSES} full lessons and ${FREE_PLAN_3D_WORLDS} 3D world needs no card.` },
    { question: "Is there a free plan?", answer: `Yes. The free account never expires and includes ${FREE_PLAN_CLASSES} complete lessons and ${FREE_PLAN_3D_WORLDS} 3D conversation world. No card is required.` },
    { question: "Can I try everything before subscribing?", answer: `Yes, and for free: the ${FREE_TRIAL_DAYS}-day trial opens the whole library, no card and no renewal; it only asks for your email. There is also the day pass: ${usd(DAY_PASS_CENTS, "en")} for ${DAY_PASS_HOURS} hours with the whole library, one payment, no renewal. With the pass, the yearly plan costs ${usd(ANNUAL_PASS_CENTS, "en")} the first year (the pass dollar is discounted) and ${usd(ANNUAL_PASS_THEN_CENTS, "en")} after that.` },
    { question: "Is there a contract or a minimum term?", answer: "No. Monthly renews every month and yearly every year until you cancel in My account. There are no setup fees." },
    { question: "What if I pay and it isn't right for me?", answer: "You have 30 days from your first payment to ask for a full refund of that payment. Email support from your account email; the refund goes back to your card or PayPal." },
    { question: "Can I pay with PayPal?", answer: "Yes, the monthly plan. The yearly plan is paid by credit or debit card. Prices are in US dollars." },
    { question: "If the price goes up, will my renewal cost more?", answer: "No. The price you subscribe at stays the same at every renewal while your subscription is active." },
  ];
}

function jsonLd(nowMs: number) {
  const url = `${SITE_ORIGIN}${PRICING_EN_PATH}`;
  const returnPolicy = {
    "@type": "MerchantReturnPolicy",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 30,
    refundType: "https://schema.org/FullRefund",
    returnFees: "https://schema.org/FreeReturn",
    description: "30-day guarantee on each account's first payment.",
  };
  const offer = (name: string, cents: number, unit: string, duration: string) => ({
    "@type": "Offer",
    name,
    price: amount(cents, "en"),
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: `${SITE_ORIGIN}/pricing`,
    hasMerchantReturnPolicy: returnPolicy,
    priceSpecification: { "@type": "UnitPriceSpecification", price: amount(cents, "en"), priceCurrency: "USD", unitText: unit, billingDuration: duration },
  });
  const paid = [offer("SpanishCue PRO monthly", MONTHLY_CENTS, "month", "P1M"), offer("SpanishCue PRO yearly", annualCentsAt(nowMs), "year", "P1Y")];
  const free = { "@type": "Offer", name: "Free account", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock", url: `${SITE_ORIGIN}${FREE_CLASS_HREF}` };
  return [
    { "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description, inLanguage: "en", isPartOf: { "@id": `${SITE_ORIGIN}/#website` }, about: { "@id": `${url}#app` }, dateModified: MODIFIED },
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareApplication",
          "@id": `${url}#app`,
          name: "SpanishCue",
          url: SITE_ORIGIN,
          applicationCategory: "EducationalApplication",
          operatingSystem: "Web",
          inLanguage: ["es", "en"],
          description: `Library of ${SITE_CLASS_COUNT} interactive, ready-to-teach Spanish lessons, A1 to C2, for teachers of Spanish as a foreign language.`,
          audience: { "@type": "EducationalAudience", educationalRole: "teacher" },
          publisher: organizationRef,
          offers: [free, ...paid],
        },
        { "@type": "Product", "@id": `${url}#product`, name: "SpanishCue PRO", brand: { "@type": "Brand", name: "SpanishCue" }, description: `Full access to all ${SITE_CLASS_COUNT} SpanishCue lessons.`, offers: paid },
      ],
    },
  ];
}

export default function SpanishCuePricingPage() {
  const p = prices();
  const faq = buildFaq(p);
  return (
    <>
      <main className={styles.page} lang="en">
        <div className={styles.shell}>
          {jsonLd(p.nowMs).map((data, index) => <JsonLd key={index} data={data} />)}
          <JsonLd data={faqPageSchema(faq, "en")} />
          <GrowthTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Pricing", href: PRICING_EN_PATH }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Pricing, with the math done</p>
            <h1 className={styles.title}>SpanishCue pricing: {p.monthly} a month or {p.annual} a year</h1>
            <p className={styles.lead}>SpanishCue is a library of {SITE_CLASS_COUNT} ready-to-teach Spanish lessons for teachers and tutors. PRO costs {p.annual} a year ({p.annualPerMonth} a month, {p.annualPerLesson} per lesson) or {p.monthly} a month. The free account is US$0 with no card: {FREE_PLAN_CLASSES} complete lessons and {FREE_PLAN_3D_WORLDS} 3D world.</p>
            <div className={styles.heroActions}><Link className={styles.primaryButton} href={ANNUAL_CHECKOUT_HREF} data-placement="spanishcue_pricing_hero_annual">Get the yearly plan</Link> <Link className={styles.secondaryButton} href={FREE_CLASS_HREF} data-placement="spanishcue_pricing_hero_free">Open a free lesson</Link></div>
          </section>

          <section className={styles.section} id="in-short" aria-labelledby="in-short-title">
            <h2 id="in-short-title">All SpanishCue prices in one table</h2>
            <div className={`${styles.panel} ${styles.tableWrap}`}>
              <table>
                <caption>SpanishCue plans and prices in US dollars</caption>
                <thead><tr><th scope="col">Plan</th><th scope="col">Price</th><th scope="col">What you get</th><th scope="col">Best for</th></tr></thead>
                <tbody>
                  <tr><th scope="row">PRO yearly</th><td>{p.annual} a year ({p.annualPerMonth}/month)</td><td>All {SITE_CLASS_COUNT} lessons, {p.saving}% cheaper than monthly</td><td>Teachers who teach every week</td></tr>
                  <tr><th scope="row">PRO monthly</th><td>{p.monthly} a month</td><td>All {SITE_CLASS_COUNT} lessons, cancel anytime</td><td>Trying PRO for a month or two</td></tr>
                  <tr><th scope="row">PRO 3 months</th><td>{usd(QUARTERLY_CENTS, "en")} every 3 months</td><td>All {SITE_CLASS_COUNT} lessons, card only</td><td>A term or a short course</td></tr>
                  <tr><th scope="row">Grammar pack per level</th><td>{usd(LEVEL_PACK_CENTS, "en")}, one payment</td><td>Every PRO grammar lesson of one level, permanent</td><td>Teaching one level only</td></tr>
                  <tr><th scope="row">Free</th><td>US$0, no card</td><td>{FREE_PLAN_CLASSES} complete lessons and {FREE_PLAN_3D_WORLDS} 3D world</td><td>Seeing a full lesson first</td></tr>
                </tbody>
              </table>
            </div>
            <p>All PRO plans open exactly the same lessons. The only difference is how often you pay.</p>
          </section>

          <Section title="The math: per month, per lesson, per hour of prep">
            <div className={styles.panel}>
              <p><strong>Per month.</strong> Twelve months of the monthly plan add up to {p.yearOfMonthly}. The yearly plan costs {p.annual}, which is {p.annualPerMonth} a month.</p>
              <p><strong>Per lesson.</strong> On the yearly plan each of the {SITE_CLASS_COUNT} lessons costs about {p.annualPerLesson}, and you can teach it to as many students as you like, as often as you like.</p>
              <p><strong>Per hour of prep.</strong> If building a new lesson from scratch takes you two hours, one lesson you don&apos;t have to prepare each month already covers the monthly plan.</p>
            </div>
          </Section>

          <Section title="Founder price">
            <div className={styles.panel}>
              {p.open
                ? <p>The yearly plan is at the founder price of {usd(FOUNDER_ANNUAL_CENTS, "en")}. On {FOUNDER_CLOSES_EN} new yearly plans go up to {usd(POST_FOUNDER_ANNUAL_CENTS, "en")}. If you subscribe at {usd(FOUNDER_ANNUAL_CENTS, "en")}, you keep that price at every renewal.</p>
                : <p>The founder price of {usd(FOUNDER_ANNUAL_CENTS, "en")} closed on {FOUNDER_CLOSES_EN}. The yearly plan now costs {p.annual}; earlier subscribers keep their price.</p>}
            </div>
          </Section>

          <Section title="Who it is for">
            <div className={styles.panel}>
              <p>SpanishCue is for Spanish teachers and tutors who teach adults online (italki, Preply, Zoom, Meet) or with a projector, and want the whole lesson ready on screen. It is not a self-study course for learners, and it is not built for children.</p>
              <p>Compare it with other options: <Link className={styles.textLink} href="/ready-to-teach-spanish-lessons">ready-to-teach Spanish lessons for online tutors</Link>.</p>
            </div>
          </Section>

          <Section title="Frequently asked questions">
            <Faq items={faq} />
          </Section>
          <CtaBand title={`Teach all ${SITE_CLASS_COUNT} lessons for ${p.annual} a year`} copy={`That is ${p.annualPerLesson} per lesson, with a 30-day guarantee on your first payment. Not sure yet? Open ${FREE_PLAN_CLASSES} complete lessons free, no card.`} primary={{ href: ANNUAL_CHECKOUT_HREF, label: "Get the yearly plan" }} secondary={{ href: FREE_CLASS_HREF, label: "Open a free lesson" }} />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
