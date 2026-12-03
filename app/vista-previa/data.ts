import { isFreeLesson, localLessonPath } from "../access-policy";
import { lessons, type Lesson } from "../lesson-catalog";
import { DAY_PASS_CENTS, MONTHLY_CENTS, usd } from "../site-facts";
import { canonicalUrl } from "../seo";
import { organizationNode } from "../growth/schema";
import type { FichaContent } from "../material-ele/ficha-content";
import { shortAnswer } from "../material-ele/listo-para-clase";

/**
 * «Abrir el muro» (owner plan «máxima citabilidad», phase 3, 2026-12-02). A visitor without access who opens
 * a PRO class URL sees a public block (statement, objective, level, duration and two examples) and the wall
 * right after it, instead of a redirect to /acceso. The Worker renders this route under the class URL itself
 * (worker/index.ts), so the class URL is the canonical, indexable page.
 *
 * Nothing new leaves the class: the examples are the same two exercises (with answers) that the public
 * worksheet sample (/material-ele/ficha/<slug>) already shows, or, for classes without a worksheet, two
 * conversation prompts from the catalog card. Everything else stays behind the wall.
 */
export const PREVIEW_PREFIX = "/vista-previa";
export const previewLessons: Lesson[] = lessons.filter((lesson) => !isFreeLesson(lesson.id) && Boolean(localLessonPath(lesson)));
const byId = new Map(previewLessons.map((lesson) => [lesson.id, lesson]));
export const previewLesson = (id: number) => byId.get(id);
export const previewInternalPath = (id: number) => `${PREVIEW_PREFIX}/${id}`;

export type PreviewExample = { prompt: string; answer?: string; why?: string };

const plain = (text: string) => text.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
const lowerFirst = (text: string) => (/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(text) ? `${text.charAt(0).toLowerCase()}${text.slice(1)}` : text);

export function previewLevel(lesson: Lesson): string {
  return lesson.displayLevel ?? (lesson.levels?.length ? `${lesson.levels[0]}–${lesson.levels[lesson.levels.length - 1]}` : lesson.level);
}

/** Two solved examples from the public worksheet sample, or two conversation prompts (no answers to show). */
export function previewExamples(lesson: Lesson, sample?: FichaContent): { solved: boolean; items: PreviewExample[] } {
  const solved = (sample?.exercises ?? []).filter((item) => item.prompt && item.answer).slice(0, 2);
  if (solved.length === 2) return { solved: true, items: solved.map((item) => ({ prompt: plain(item.context ? `${item.context} ${item.prompt}` : item.prompt), answer: plain(item.answer), why: item.why ? plain(item.why) : undefined })) };
  const prompts = [...lesson.speaking, ...lesson.practice].map(plain).filter(Boolean).slice(0, 2);
  return { solved: false, items: prompts.map((prompt) => ({ prompt })) };
}

export function previewAnswer(lesson: Lesson): string {
  const goal = lesson.goals.find(Boolean) ?? lesson.subtitle;
  return shortAnswer(`«${lesson.title}» es una clase interactiva de español de nivel ${previewLevel(lesson)} (${lesson.duration}) para ${lowerFirst(plain(goal).replace(/\.$/, ""))}. Lista para compartir en pantalla.`);
}

export function previewDescription(lesson: Lesson): string {
  const head = `Clase de español ${previewLevel(lesson)}: `;
  const tail = " Objetivo, nivel y ejemplos gratis; la clase completa, con PRO o pase de 24 h.";
  let subtitle = plain(lesson.subtitle).replace(/\.$/, "");
  const room = 160 - head.length - tail.length - 1;
  if (subtitle.length > room) subtitle = `${subtitle.slice(0, room - 1).replace(/[\s,;:]+\S*$/, "")}…`;
  return `${head}${subtitle}.${tail}`.replace("….", "…");
}

/** Course for the class: the class is paid (isAccessibleForFree false); the preview block is the free part. */
export function previewCourseSchema(lesson: Lesson, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: lesson.title,
    description: plain(lesson.subtitle),
    url: canonicalUrl(path),
    inLanguage: "es",
    educationalLevel: previewLevel(lesson),
    provider: organizationNode,
    image: canonicalUrl(lesson.image),
    audience: { "@type": "EducationalAudience", educationalRole: "teacher" },
    teaches: lesson.goals.filter(Boolean).slice(0, 4).map(plain),
    isAccessibleForFree: false,
    hasPart: { "@type": "WebPageElement", isAccessibleForFree: true, cssSelector: "[data-vista-publica]" },
    offers: [
      { "@type": "Offer", category: "subscription", price: (MONTHLY_CENTS / 100).toFixed(2), priceCurrency: "USD", url: canonicalUrl("/pricing") },
      { "@type": "Offer", category: "Paid", name: "Pase de 24 horas", price: (DAY_PASS_CENTS / 100).toFixed(2), priceCurrency: "USD", url: canonicalUrl("/pase") },
    ],
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: /\d+/.test(lesson.duration) ? `PT${lesson.duration.match(/\d+/)![0]}M` : "PT45M" },
  };
}

export const monthlyLabel = `${usd(MONTHLY_CENTS, "es")} al mes`;
export const passLabel = usd(DAY_PASS_CENTS, "es");
