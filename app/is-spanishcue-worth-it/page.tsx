import type { Metadata } from "next";
import { canonicalUrl } from "../seo";
import { socialPreviewImage, socialPreviewUrl } from "../social-preview";
import { WORTH_IT_EN_PATH, WORTH_IT_ES_PATH, WorthItPage, worthItMeta } from "../vale-la-pena-spanishcue/WorthIt";

const { title, description } = worthItMeta.en;

export const metadata: Metadata = {
  title: `${title} | SpanishCue`,
  description,
  alternates: { canonical: canonicalUrl(WORTH_IT_EN_PATH), languages: { es: canonicalUrl(WORTH_IT_ES_PATH), en: canonicalUrl(WORTH_IT_EN_PATH) } },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonicalUrl(WORTH_IT_EN_PATH), type: "website", locale: "en_US", images: [socialPreviewImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialPreviewUrl] },
};

/** Server clock at request time (default argument keeps the clock read out of render). */
function requestTime(nowMs: number = Date.now()) {
  return nowMs;
}

export default function IsSpanishCueWorthItPage() {
  return <WorthItPage locale="en" nowMs={requestTime()} />;
}
