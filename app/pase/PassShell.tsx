import Link from "next/link";
import type { ReactNode } from "react";
import { SpanishCueBrand } from "../SpanishCueBrand";
import "../pricing/style.css";
import "./pase.css";

/**
 * The day pass pages share the /pricing look (same palette, type and header): no redesign. They are Spanish only;
 * /prueba, which also reads in English, passes its locale.
 */
export default function PassShell({ children, footer, locale = "es" }: { children: ReactNode; footer?: ReactNode; locale?: "es" | "en" }) {
  const es = locale === "es";
  return <main className="pricing-page pase-page" id="main-content">
    <header className="pricing-nav"><Link href="/" aria-label="SPANISHCUE"><SpanishCueBrand variant="compact" tone="light" /></Link><nav aria-label={es ? "Navegación principal" : "Main navigation"}><Link href="/">{es ? "← Biblioteca" : "← Library"}</Link><Link href="/pricing">{es ? "Planes" : "Plans"}</Link></nav></header>
    {children}
    <footer className="pricing-footer"><SpanishCueBrand variant="compact" tone="light" />{footer}<nav aria-label="Legal"><Link href="/privacy">{es ? "Privacidad" : "Privacy"}</Link><Link href="/terms">{es ? "Términos" : "Terms"}</Link><Link href="/refunds">{es ? "Reembolsos" : "Refunds"}</Link><Link href="/contact">{es ? "Contacto" : "Contact"}</Link></nav></footer>
  </main>;
}
