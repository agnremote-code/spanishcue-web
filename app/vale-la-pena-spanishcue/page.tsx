import type { Metadata } from "next";
import { canonicalUrl } from "../seo";
import { socialPreviewImage, socialPreviewUrl } from "../social-preview";
import { WORTH_IT_EN_PATH, WORTH_IT_ES_PATH, WorthItPage, worthItMeta } from "./WorthIt";

const { title, description } = worthItMeta.es;

export const metadata: Metadata = {
  title: `${title} | SpanishCue`,
  description,
  alternates: { canonical: canonicalUrl(WORTH_IT_ES_PATH), languages: { es: canonicalUrl(WORTH_IT_ES_PATH), en: canonicalUrl(WORTH_IT_EN_PATH) } },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonicalUrl(WORTH_IT_ES_PATH), type: "website", locale: "es_ES", images: [socialPreviewImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialPreviewUrl] },
};

/** Server clock at request time (default argument keeps the clock read out of render). */
function requestTime(nowMs: number = Date.now()) {
  return nowMs;
}

export default function ValeLaPenaSpanishCuePage() {
  return <WorthItPage locale="es" nowMs={requestTime()} />;
}
