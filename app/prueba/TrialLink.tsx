"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { trackMarketingEvent } from "../marketing/analytics";

/**
 * A link that names its place in GA4: cta_click with its placement and the kind of step it is (the trial, the
 * 24-hour pass, the plans, or the class itself). 2026-12-22 («CTA que venda»): the buttons beside the trial are
 * measured too, so each block shows which way in teachers take.
 */
export function CtaLink({ href, placement, ctaType, className, children }: { href: string; placement: string; ctaType: "trial" | "day_pass" | "buy" | "view_lesson" | "pdf"; className?: string; children: ReactNode }) {
  return <Link className={className} href={href} data-placement={placement} onClick={() => trackMarketingEvent("cta_click", { placement, cta_type: ctaType, destination: href.split(/[?#]/)[0] })}>{children}</Link>;
}

/** A link to the free trial (/prueba) that names its place in GA4: cta_click with cta_type «trial». */
export default function TrialLink({ href = "/prueba", placement, className, children }: { href?: string; placement: string; className?: string; children: ReactNode }) {
  return <CtaLink className={className} href={href} placement={placement} ctaType="trial">{children}</CtaLink>;
}
