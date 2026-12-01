import type { Metadata } from "next";
import ThankYou from "./ThankYou";
import "../../acceso/style.css";

export const metadata: Metadata = {
  title: "Tu clase · SPANISHCUE",
  robots: { index: false, follow: false },
};

export default function LessonThankYouPage() {
  return <ThankYou />;
}
