import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { teachingGuideBySlug, teachingGuides } from "../../teaching-guides";
import { guideWithBody } from "../../guide-bodies";
import { lessons, type Lesson } from "../../lesson-catalog";
import { resourceLevelLabel, resourcePathForLesson } from "../../resource-seo";
import { formatReviewedDate, guideModifiedDate } from "../guide-format";
import { DAY_PASS_CENTS, SITE_CLASS_COUNT, dollars } from "../../site-facts";
import GrammarTopicPage from '../../growth/GrammarTopicPage';
import { grammarTopicByPath } from '../../growth/grammar-topics';
import { grammarMetadata } from '../../growth/grammar-metadata';
import LevelCrossLinks from "../../growth/LevelCrossLinks";
import styles from "../guides.module.css";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return teachingGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = teachingGuideBySlug.get(slug);
  if (!guide) return {};
  const topic = grammarTopicByPath.get(`/guides/${slug}`);
  if (topic) return grammarMetadata(topic.path, topic.title, topic.description);

  const canonical = "https://spanishcue.com/guides/" + guide.slug;
  return {
    title: guide.title + " | SPANISHCUE",
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url: canonical,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
    },
  };
}

const sectionId = (heading: string) => heading.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const card = teachingGuideBySlug.get(slug);
  if (!card) notFound();
  const guide = await guideWithBody(card);
  const topic = grammarTopicByPath.get(`/guides/${slug}`);
  if (topic) return <GrammarTopicPage topic={topic} guide={guide} />;

  const canonical = "https://spanishcue.com/guides/" + guide.slug;
  const relatedGuides = (guide.relatedGuideSlugs ?? [])
    .map((relatedSlug) => teachingGuideBySlug.get(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedLessons = (guide.relatedLessonIds ?? [])
    .map((id) => lessons.find((lesson) => lesson.id === id))
    .filter((lesson): lesson is Lesson => Boolean(lesson));

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url: canonical,
    mainEntityOfPage: canonical,
    datePublished: guide.publishedAt,
    dateModified: guideModifiedDate(guide),
    author: {
      "@type": "Organization",
      "@id": "https://spanishcue.com/#organization",
      name: "SPANISHCUE",
      url: "https://spanishcue.com",
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://spanishcue.com/#organization",
      name: "SPANISHCUE",
      url: "https://spanishcue.com",
    },
    about: guide.keywords,
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SPANISHCUE", item: "https://spanishcue.com/" },
      { "@type": "ListItem", position: 2, name: "Teaching Guides", item: "https://spanishcue.com/guides" },
      { "@type": "ListItem", position: 3, name: guide.title, item: canonical },
    ],
  };

  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      <div className={styles.articleShell}>
        <nav className={styles.topbar} aria-label="Guide navigation">
          <Link className={styles.brand} href="/">SPANISHCUE</Link>
          <Link className={styles.navLink} href="/guides">All guides</Link>
        </nav>

        <article>
          <header className={styles.articleHeader}>
            <p className={styles.eyebrow}>{guide.eyebrow} · {guide.readingTime}</p>
            <h1>{guide.title}</h1>
            <p className={styles.lead}>{guide.description}</p>
          </header>

          {guide.shortAnswer ? (
            <aside className={styles.platformNote} id="short-answer">
              <strong>Short answer</strong>
              <p>{guide.shortAnswer}</p>
              {guide.tutorNote ? (
                <p>
                  Are you the tutor setting the price? Every lesson you prepare from scratch lowers your real hourly rate. SpanishCue is a tool for
                  teaching Spanish: {SITE_CLASS_COUNT} ready-to-teach lessons, with the yearly plan as the cheapest way in.{" "}
                  <Link href="/pricing#anual">See the yearly plan price</Link>. Pricing in Spanish:{" "}
                  <Link href="/cuanto-cobrar-por-clase-de-espanol">cuánto cobrar por una clase de español</Link>.
                </p>
              ) : null}
              <nav aria-label="On this page">
                <p><b>On this page:</b> {guide.sections.map((section, index) => (
                  <span key={section.heading}>{index ? " · " : ""}<a href={`#${sectionId(section.heading)}`}>{section.heading}</a></span>
                ))}</p>
              </nav>
            </aside>
          ) : null}

          {guide.platform ? (
            <aside className={styles.platformNote}>
              <strong>Platform information reviewed: {formatReviewedDate(guide.lastReviewed!)}</strong>
              <p>
                SpanishCue is an independent teaching-resource platform and is not affiliated with {guide.platform}.
              </p>
            </aside>
          ) : null}

          <div className={styles.articleBody}>
            {guide.sections.map((section) => (
              <section key={section.heading} id={guide.shortAnswer ? sectionId(section.heading) : undefined}>
                <h2>{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.table && (
                  <div className={styles.tableWrap}>
                    <table>
                      <caption>{section.table.caption}</caption>
                      <thead><tr>{section.table.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
                      <tbody>
                        {section.table.rows.map(row => (
                          <tr key={row.label}>
                            <th scope="row"><a href={row.source}>{row.label}</a></th>
                            {row.cells.map((cell, index) => <td key={index}>{cell}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.bullets?.length ? (
                  <ul>
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          {relatedGuides.length ? (
            <section className={styles.relatedGuides}>
              <h2>Related teaching guides</h2>
              <div className={styles.relatedGuideGrid}>
                {relatedGuides.map((item) => (
                  <Link href={`/guides/${item.slug}`} key={item.slug}>{item.title}</Link>
                ))}
              </div>
            </section>
          ) : null}

          {guide.officialSources?.length ? (
            <section className={styles.platformSources}>
              <h2>Platform sources</h2>
              <ul>
                {guide.officialSources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} rel="noreferrer">{source.label}</a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <LevelCrossLinks cluster={guide.cluster} />

          <aside className={styles.articleCta}>
            <p className={styles.eyebrow}>USE IT IN CLASS</p>
            <h2>Move from teaching principle to ready-to-teach material.</h2>
            {relatedLessons.length ? (
              <div className={styles.lessonLinks}>
                {relatedLessons.map((lesson) => (
                  <Link className={styles.lessonLink} href={resourcePathForLesson(lesson)} key={lesson.id}>
                    <span>{resourceLevelLabel(lesson)} · {lesson.category}</span>
                    <strong>{lesson.title}</strong>
                  </Link>
                ))}
              </div>
            ) : null}
            <Link className={styles.button} href={guide.relatedHref}>{guide.relatedLabel}</Link>
            {guide.passCta ? <p><Link href="/pase">Or open the whole library for 24 hours for {dollars(DAY_PASS_CENTS, "en")} →</Link></p> : null}
          </aside>
        </article>
      </div>
    </main>
  );
}
