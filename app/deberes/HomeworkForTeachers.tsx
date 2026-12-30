import type { ReactNode } from "react";
import Link from "next/link";
import { Breadcrumbs, Faq, GrowthFooter, GrowthTopbar, JsonLd, Section } from "../growth/components";
import { faqPageSchema, webPageSchema } from "../growth/schema";
import { EleTopbar } from "../material-ele/components";
import TrialLink, { CtaLink } from "../prueba/TrialLink";
import styles from "../growth/growth.module.css";
import { PANEL_PATH } from "./guest-panel";
import { homeworkCopy, homeworkPaths, type HomeworkLocale } from "./copy";

/**
 * «Deberes de español para tus alumnos» / «Spanish homework for tutors»: the page that sells Autoestudio to the
 * TEACHER (2026-12-28, plan «10 ventas en 20 días»). The one client who renews pays for this and no page said it.
 * Both languages carry the same content (`languagePairs` in app/seo.ts). The two screens are the real teacher
 * panel drawn with an invented student, and the captions say so. Figures come from app/site-facts.ts.
 */
export default function HomeworkForTeachers({ locale }: { locale: HomeworkLocale }) {
  const c = homeworkCopy(locale);
  const path = homeworkPaths[locale];
  const start = (placement: string, label: ReactNode) => <TrialLink className={styles.primaryButton} href={PANEL_PATH} placement={placement}>{label}</TrialLink>;
  return (
    <>
      <main className={styles.page} lang={locale}>
        <div className={styles.shell}>
          <JsonLd data={webPageSchema({ pathname: path, name: c.title, description: c.description, inLanguage: locale, about: c.about })} />
          <JsonLd data={faqPageSchema(c.faq, locale)} />
          {locale === "es" ? <EleTopbar /> : <GrowthTopbar />}
          <Breadcrumbs items={c.crumbs} />

          <section className={styles.hero}>
            <p className={styles.eyebrow}>{c.eyebrow}</p>
            <h1 className={styles.title}>{c.h1}</h1>
            <p className={styles.lead}>{c.lead}</p>
            <div className={styles.heroActions}>
              {start("homework_hero", c.start)}
              <CtaLink className={styles.secondaryButton} href="/autoestudio/a1/semana-1" placement="homework_hero_sample" ctaType="view_lesson">{c.sample}</CtaLink>
            </div>
            <p className={styles.footnote}>{c.startNote}</p>
          </section>

          <Section id="en-pocas-palabras" title={c.shortTitle}>
            <div className={styles.panel}><p>{c.shortAnswer}</p></div>
          </Section>

          <Section title={c.stepsTitle}>
            <div className={styles.panel}><ol>{c.steps.map((step) => <li key={step.what}><strong>{step.what}</strong> {step.how}</li>)}</ol></div>
          </Section>

          <Section title={c.progressTitle} intro={c.progressIntro}>
            <figure className={styles.panel} style={{ margin: 0 }}>
              <img loading="lazy" decoding="async" src="/deberes/progreso-de-un-alumno.webp" alt={c.progressAlt} width={1376} height={1130} style={{ width: "100%", height: "auto" }} />
              <figcaption className={styles.footnote}>{c.exampleCaption}</figcaption>
            </figure>
          </Section>

          <Section title={c.planTitle} intro={c.planIntro}>
            <figure className={styles.panel} style={{ margin: 0 }}>
              <img loading="lazy" decoding="async" src="/deberes/preparar-la-proxima-clase.webp" alt={c.planAlt} width={1376} height={790} style={{ width: "100%", height: "auto" }} />
              <figcaption className={styles.footnote}>{c.exampleCaption}</figcaption>
            </figure>
          </Section>

          <Section title={c.weekTitle} intro={c.weekIntro}>
            <div className={styles.twoCol}>
              <div className={styles.panel}><ul>{c.week.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <figure className={styles.panel} style={{ margin: 0 }}>
                <img loading="lazy" decoding="async" src="/lp/autoestudio.webp" alt={c.weekAlt} width={1280} height={800} style={{ width: "100%", height: "auto" }} />
                <figcaption className={styles.footnote}>{c.weekCaption} {c.samples.map((level, index) => <span key={level.href}>{index ? " · " : ""}<Link className={styles.textLink} href={level.href}>{level.label}</Link></span>)}</figcaption>
              </figure>
            </div>
          </Section>

          <Section id="precio" title={c.priceTitle}>
            <div className={styles.panel}>
              <ul>{c.prices.map((price) => <li key={price.name}><strong>{price.name}</strong>: {price.what}</li>)}</ul>
              <div className={styles.heroActions}>
                {start("homework_price", c.start)}
                <CtaLink className={styles.secondaryButton} href="/pricing" placement="homework_price_plans" ctaType="buy">{c.plans}</CtaLink>
              </div>
            </div>
          </Section>

          <Section title={c.fitTitle}>
            <div className={styles.twoCol}>
              <div className={styles.panel}><h3>{c.yes.title}</h3><ul>{c.yes.items.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div className={styles.panel}><h3>{c.no.title}</h3><ul>{c.no.items.map((item) => <li key={item}>{item}</li>)}</ul></div>
            </div>
          </Section>

          <Section title={c.faqTitle}><Faq items={c.faq} /></Section>
        </div>
      </main>
      {/* One action on this page, the first student (/mis-alumnos asks for the email and nothing else): the email popup (trial of the lessons) would cover it. */}
      <GrowthFooter emailGift={false} />
    </>
  );
}
