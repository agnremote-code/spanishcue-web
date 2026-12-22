"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { trackMarketingEvent } from "../marketing/analytics";

/** A link to the free trial (/prueba) that names its place in GA4: cta_click with cta_type «trial». */
export default function TrialLink({ href = "/prueba", placement, className, children }: { href?: string; placement: string; className?: string; children: ReactNode }) {
  return <Link className={className} href={href} data-placement={placement} onClick={() => trackMarketingEvent("cta_click", { placement, cta_type: "trial", destination: "/prueba" })}>{children}</Link>;
}
