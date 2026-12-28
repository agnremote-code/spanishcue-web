import type { Metadata } from "next";
import HomeworkForTeachers from "../deberes/HomeworkForTeachers";
import { homeworkCopy, homeworkPaths } from "../deberes/copy";
import { canonicalUrl, languageAlternates } from "../seo";
import { socialPreviewImage, socialPreviewUrl } from "../social-preview";

const { title, description } = homeworkCopy("en");
const url = canonicalUrl(homeworkPaths.en);
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url, languages: languageAlternates(homeworkPaths.en) },
  robots: { index: true, follow: true },
  openGraph: { title, description, url, type: "website", images: [socialPreviewImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialPreviewUrl] },
};

export default function SpanishHomeworkPage() {
  return <HomeworkForTeachers locale="en" />;
}
