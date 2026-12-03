import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";
import { readFile } from "node:fs/promises";

async function loadGuideModule() {
  const result = await build({
    stdin: {
      contents: [
        'export * from "./app/teaching-guides.ts";',
        'export * from "./app/guides/guide-format.ts";',
        'export { lessons } from "./app/lesson-catalog.ts";',
      ].join("\n"),
      resolveDir: process.cwd(),
    },
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
  });
  return import(
    `data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`
  );
}

const mod = await loadGuideModule();
const { teachingGuides, tutorBusinessGuides, lessons } = mod;

test("the existing 13 guide URLs survive the modular refactor", () => {
  const expected = [
    "how-to-teach-spanish-online",
    "spanish-lesson-planning-45-minutes",
    "how-to-teach-spanish-grammar-communicatively",
    "psycholinguistics-for-spanish-teachers",
    "spanish-conversation-activities-by-level",
    "how-to-teach-ser-vs-estar",
    "preterite-vs-imperfect-activities",
    "spanish-subjunctive-lesson-plan",
    "spanish-imperative-activities",
    "spanish-direct-indirect-object-pronouns",
    "spanish-possessive-adjectives-lesson",
    "spanish-demonstratives-lesson",
    "spanish-articles-el-la-un-una",
  ];
  for (const slug of expected) {
    assert.ok(teachingGuides.some((guide) => guide.slug === slug), slug);
  }
});

test("guide slugs and titles are globally unique", () => {
  const slugs = teachingGuides.map((guide) => guide.slug);
  const titles = teachingGuides.map((guide) => guide.title);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.equal(new Set(titles).size, titles.length);
});

test("tutor-business guides have substantial structure and valid lesson links", () => {
  const lessonIds = new Set(lessons.map((lesson) => lesson.id));
  for (const guide of tutorBusinessGuides) {
    assert.equal(guide.pillar, "tutor-business", guide.slug);
    assert.ok(guide.sections.length >= 4, guide.slug);
    assert.ok((guide.relatedLessonIds ?? []).length >= 1, guide.slug);
    for (const id of guide.relatedLessonIds ?? []) {
      assert.ok(lessonIds.has(id), `${guide.slug}: missing lesson ${id}`);
    }
    const body = guide.sections.flatMap((section) => [
      section.heading,
      ...(section.paragraphs ?? []),
      ...(section.bullets ?? []),
    ]).join(" ");
    assert.ok(body.length >= 2500, `${guide.slug}: body is suspiciously short`);
  }
});

test("platform freshness metadata is truthful and source-safe", () => {
  for (const guide of tutorBusinessGuides.filter((item) => item.platform)) {
    assert.match(guide.lastReviewed ?? "", /^\d{4}-\d{2}-\d{2}$/, guide.slug);
    if (guide.containsVolatilePlatformFacts) {
      assert.ok((guide.officialSources ?? []).length > 0, guide.slug);
    }
    for (const source of guide.officialSources ?? []) {
      assert.match(source.url, /^https:\/\//, `${guide.slug}: ${source.url}`);
    }
  }
});

test("guide review date helpers use lastReviewed when present", () => {
  assert.equal(mod.guideModifiedDate({
    slug: "x",
    title: "x",
    description: "x",
    eyebrow: "x",
    readingTime: "1 min",
    keywords: [],
    sections: [],
    relatedHref: "/",
    relatedLabel: "x",
    pillar: "tutor-business",
    cluster: "preply",
    publishedAt: "2026-09-01",
    platform: "Preply",
    lastReviewed: "2026-09-24",
  }), "2026-09-24");
  assert.equal(mod.formatReviewedDate("2026-09-24"), "September 24, 2026");
});

test("sitemap derives guide URLs from the aggregate guide catalog", async () => {
  const sitemap = await readFile("app/sitemap.ts", "utf8");
  assert.match(sitemap, /teachingGuides\.map/);
  assert.match(sitemap, /\/guides\/\$\{guide\.slug\}/);
});

test("Preply batch 1 exposes the approved seven URLs", () => {
  const slugs = tutorBusinessGuides
    .filter((guide) => guide.cluster === "preply")
    .map((guide) => guide.slug);
  assert.deepEqual(slugs.slice(0, 7), [
    "teach-spanish-on-preply",
    "preply-spanish-tutor-profile",
    "preply-headline-spanish-tutor",
    "preply-description-spanish-tutor",
    "preply-introduction-video-spanish-tutor",
    "preply-trial-lesson-spanish",
    "preply-25-vs-50-minute-trial",
  ]);
});

test("batch 2 contains 14 Preply guides and 7 italki guides", () => {
  assert.equal(tutorBusinessGuides.filter((g) => g.cluster === "preply").length, 14);
  assert.equal(tutorBusinessGuides.filter((g) => g.cluster === "italki").length, 7);
});


test("batch 3 contains four other-platform and ten pricing-business guides", () => {
  assert.equal(tutorBusinessGuides.filter((g) => g.cluster === "other-platforms").length, 4);
  assert.equal(tutorBusinessGuides.filter((g) => g.cluster === "pricing-business").length, 10);
});

test("calculation-heavy business guides label assumptions or scenarios", () => {
  for (const slug of [
    "online-spanish-tutor-rates",
    "real-hourly-rate-online-spanish-tutor",
    "spanish-tutor-income-calculator",
    "how-many-students-full-time-spanish-tutor",
    "monthly-income-plan-spanish-tutor",
  ]) {
    const guide = tutorBusinessGuides.find((item) => item.slug === slug);
    assert.ok(guide, slug);
    const body = JSON.stringify(guide).toLowerCase();
    assert.match(body, /assum|example|scenario/, slug);
  }
});


test("batch 4 contains nine operations-retention guides", () => {
  assert.equal(
    tutorBusinessGuides.filter((guide) => guide.cluster === "operations-retention").length,
    9,
  );
});

test("policy guides frame their templates as operational guidance, not legal advice", () => {
  for (const slug of [
    "cancellation-policy-spanish-tutor",
    "rescheduling-policy-online-spanish-tutor",
  ]) {
    const guide = tutorBusinessGuides.find((item) => item.slug === slug);
    assert.ok(guide, slug);
    assert.match(JSON.stringify(guide), /not legal advice|operational guidance/i, slug);
  }
});


test("the tutor-business expansion contains exactly 50 approved guides", () => {
  assert.equal(tutorBusinessGuides.length, 50);
});

test("the final six niche slugs are present", () => {
  const slugs = tutorBusinessGuides
    .filter((guide) => guide.cluster === "tutor-niches")
    .map((guide) => guide.slug);
  assert.deepEqual(slugs, [
    "teach-beginner-spanish-online",
    "teach-spanish-for-travel-online",
    "business-spanish-tutoring",
    "dele-preparation-private-tutor",
    "spanish-pronunciation-tutoring-online",
    "rioplatense-spanish-tutoring-niche",
  ]);
});

test("every tutor-business guide participates in a valid internal graph", () => {
  const bySlug = new Map(teachingGuides.map((guide) => [guide.slug, guide]));
  const inbound = new Map(tutorBusinessGuides.map((guide) => [guide.slug, 0]));

  for (const guide of tutorBusinessGuides) {
    assert.ok((guide.relatedGuideSlugs ?? []).length >= 2, guide.slug);
    assert.ok((guide.relatedGuideSlugs ?? []).length <= 4, guide.slug);

    for (const slug of guide.relatedGuideSlugs ?? []) {
      assert.notEqual(slug, guide.slug, guide.slug);
      assert.ok(bySlug.has(slug), `${guide.slug}: missing related guide ${slug}`);
      if (inbound.has(slug)) inbound.set(slug, inbound.get(slug) + 1);
    }
  }

  for (const [slug, count] of inbound) {
    assert.ok(count >= 1, `${slug}: no inbound tutor-business link`);
  }
});

test("current branch guide count matches the expansions actually present", () => {
  const expectedTotal = teachingGuides.some((guide) =>
    guide.slug === "spanish-present-tense-activities"
  ) ? 118 : 68; // +5 Fase 7 pages (app/guides/data/lesson-plans.ts)

  assert.equal(teachingGuides.length, expectedTotal);
});

test("business and teaching guides keep distinct intents", () => {
  const overlapPairs = [
    ["teach-spanish-on-preply", "how-to-teach-spanish-online"],
    ["first-online-spanish-lesson", "spanish-lesson-planning-45-minutes"],
    ["conversation-only-spanish-lesson", "spanish-conversation-activities-by-level"],
  ];

  for (const [businessSlug, teachingSlug] of overlapPairs) {
    const business = teachingGuides.find((guide) => guide.slug === businessSlug);
    const teaching = teachingGuides.find((guide) => guide.slug === teachingSlug);
    assert.ok(business && teaching);
    assert.notEqual(business.title, teaching.title);
    assert.notEqual(business.description, teaching.description);
  }
});

test("guides hub separates teaching and tutor-business pillars", async () => {
  const hub = await readFile("app/guides/page.tsx", "utf8");
  assert.match(hub, /TEACH SPANISH/);
  assert.match(hub, /GROW AS A SPANISH TUTOR/);
  assert.match(hub, /pricing-business/);
  assert.match(hub, /operations-retention/);
  assert.match(hub, /tutor-niches/);
});
