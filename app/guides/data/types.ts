export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: {
    caption: string;
    columns: string[];
    rows: { label: string; source: string; cells: string[] }[];
  };
};

export type GuidePillar = "teach-spanish" | "tutor-business";

export type GuideCluster =
  | "grammar"
  | "conversation"
  | "listening"
  | "pronunciation"
  | "vocabulary"
  | "methodology"
  | "preply"
  | "italki"
  | "other-platforms"
  | "pricing-business"
  | "operations-retention"
  | "tutor-niches";

export type GuidePlatform =
  | "Preply"
  | "italki"
  | "Verbling"
  | "Superprof"
  | "AmazingTalker";

export type GuideOfficialSource = {
  label: string;
  url: string;
};

export type TeachingGuide = {
  /** Formula 60 d step 5: a two-line answer shown above the body with an «On this page» index. */
  shortAnswer?: string;
  /** Show the tutor-side line (yearly plan price from app/site-facts.ts) under the short answer. */
  tutorNote?: boolean;
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  readingTime: string;
  keywords: string[];
  sections: GuideSection[];
  relatedHref: string;
  relatedLabel: string;
  pillar: GuidePillar;
  cluster: GuideCluster;
  publishedAt: string;
  relatedLessonIds?: number[];
  relatedGuideSlugs?: string[];
  platform?: GuidePlatform;
  lastReviewed?: string;
  officialSources?: GuideOfficialSource[];
  containsVolatilePlatformFacts?: boolean;
  /** Adds the 24-hour pass link next to the class link (Fase 7 pages). */
  passCta?: boolean;
};
