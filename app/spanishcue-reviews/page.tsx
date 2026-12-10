import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CtaBand, GrowthFooter, GrowthTopbar, JsonLd, Section } from "../growth/components";
import { webPageSchema } from "../growth/schema";
import { canonicalUrl } from "../seo";
import { socialPreviewImage, socialPreviewUrl } from "../social-preview";
import { FREE_PLAN_CLASSES, MONTHLY_CENTS, SITE_CLASS_COUNT, annualCentsAt, usd } from "../site-facts";
import data from "../preply-reviews.json";
import styles from "../growth/growth.module.css";

/**
 * All of Ale's public Preply reviews (export of 2026-12-08), verbatim and
 * complete, none left out. Ale teaches on Preply under the display name
 * «SpanishCue» and, as he confirmed on 2026-12-08, taught these students with
 * the SpanishCue lessons. They are learners reviewing lessons taught with the
 * library, not teachers reviewing the platform, and the page says so.
 * No Review or AggregateRating markup: self-serving reviews are not eligible
 * for rich results, and project rules forbid rating markup.
 */
export const REVIEWS_PATH = "/spanishcue-reviews";
type PreplyReview = { name: string; date: string; rating: number; text: string; translatedByPreply: boolean };
const reviews = (data.reviews as PreplyReview[]).slice().sort((a, b) => b.date.localeCompare(a.date));
const total = reviews.length;
const fiveStar = reviews.filter((review) => review.rating === 5).length;
const first = reviews[reviews.length - 1].date.slice(0, 4);
const last = reviews[0].date.slice(0, 4);
const title = `SpanishCue reviews: ${total} real Preply reviews from students taught with SpanishCue lessons`;
const description = `${total} public Preply reviews (${fiveStar} with five stars, ${first}–${last}) from students Ale taught with the SpanishCue lessons. Unedited, with names, dates and a link to the profile.`;

export const metadata: Metadata = {
  title: `SpanishCue reviews: ${total} real student reviews on Preply`,
  description,
  alternates: { canonical: canonicalUrl(REVIEWS_PATH) },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonicalUrl(REVIEWS_PATH), type: "website", images: [socialPreviewImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialPreviewUrl] },
};

const dateLabel = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

/** Server clock at request time: the annual price changes when the founder price closes. */
function requestTime() {
  return Date.now();
}

export default function SpanishCueReviewsPage() {
  const annualCents = annualCentsAt(requestTime());
  const annual = usd(annualCents, "en");
  const annualPerMonth = usd(Math.round(annualCents / 12), "en");
  const monthly = usd(MONTHLY_CENTS, "en");
  return (
    <>
      <main className={styles.page} lang="en">
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: REVIEWS_PATH, name: title, description, inLanguage: "en", about: ["SpanishCue reviews", "SpanishCue opiniones", "Spanish lessons taught with SpanishCue"] })} />
          <GrowthTopbar />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Reviews", href: REVIEWS_PATH }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Real reviews, unedited</p>
            <h1 className={styles.title}>Students who learned with SpanishCue lessons: {total} reviews on Preply</h1>
            <p className={styles.lead}>{total} public Preply reviews, {fiveStar === total ? "all" : fiveStar} with five stars, from students Ale taught with SpanishCue lessons. Ale, the Spanish teacher who makes SpanishCue, teaches on Preply under the name «SpanishCue» and uses the library&apos;s lessons with his students. These are all of his public Preply reviews, from {first} to {last}.</p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/pricing#anual">Get the yearly plan: {annual}</Link>
              <Link className={styles.secondaryButton} href="/gramatica/indefinido-e-imperfecto">Open a free lesson</Link>
            </div>
          </section>

          <section className={styles.section} id="in-short" aria-labelledby="in-short-title">
            <h2 id="in-short-title">In short</h2>
            <div className={styles.panel}>
              <p>{total} public reviews on Preply, {fiveStar} of them with five stars, written by students Ale taught with the SpanishCue lessons. They review the lessons as students, not the platform as teachers. Every review is copied as published; Preply translated the ones marked below.</p>
              <p>Check them on the source: <a className={styles.textLink} href={data.source} rel="noopener" target="_blank">Ale&apos;s Preply profile</a>.</p>
            </div>
          </section>

          <section className={styles.section} id="what-it-costs" aria-labelledby="what-it-costs-title">
            <h2 id="what-it-costs-title">What it costs to teach with the same lessons</h2>
            <div className={styles.panel}>
              <p>SpanishCue is a tool for teaching Spanish: {SITE_CLASS_COUNT} interactive lessons a teacher opens and teaches, online or with a projector.</p>
              <table>
                <thead>
                  <tr><th scope="col">Plan</th><th scope="col">Price</th></tr>
                </thead>
                <tbody>
                  <tr><td>PRO yearly</td><td>{annual} a year ({annualPerMonth} a month)</td></tr>
                  <tr><td>PRO monthly</td><td>{monthly} a month, no commitment</td></tr>
                  <tr><td>Free account</td><td>US$0, {FREE_PLAN_CLASSES} complete lessons, no card</td></tr>
                </tbody>
              </table>
              <p>Every plan and payment option is on the <Link className={styles.textLink} href="/spanishcue-pricing">SpanishCue pricing page</Link>.</p>
            </div>
          </section>

          <Section title={`All ${total} reviews, newest first`}>
            <div className={styles.panel}>
              {reviews.map((review, index) => (
                <figure key={`${review.date}-${index}`} style={{ margin: index ? "18px 0 0" : 0 }}>
                  <blockquote style={{ margin: 0, fontStyle: "italic" }}>«{review.text}»</blockquote>
                  <figcaption style={{ margin: "6px 0 0", fontWeight: 700 }}>{review.name}, {dateLabel(review.date)} · {review.rating}/5 on Preply{review.translatedByPreply ? " · translated by Preply" : ""}</figcaption>
                </figure>
              ))}
            </div>
          </Section>

          <Section title="What these reviews are and what they are not">
            <div className={styles.panel}>
              <p>They are reviews of one-to-one Spanish lessons that Ale gave with SpanishCue. They show how the lessons work with real students: prepared in advance, interactive, and built to get the student talking.</p>
              <p>They are not reviews by other teachers who subscribe to SpanishCue. If you teach with SpanishCue and want to share your experience, write to us from your account. In Spanish: <Link className={styles.textLink} href="/spanishcue-opiniones">opiniones sobre SpanishCue</Link>.</p>
            </div>
          </Section>

          <CtaBand title="Teach the same lessons" copy={`Open ${FREE_PLAN_CLASSES} complete lessons free, without a card.`} primary={{ href: "/pricing#anual", label: "Get the yearly plan" }} secondary={{ href: "/gramatica/indefinido-e-imperfecto", label: "Open a free lesson" }} />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
