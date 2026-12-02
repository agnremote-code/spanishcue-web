import Link from "next/link";
import type { ReactNode } from "react";
import { SpanishCueBrand } from "../SpanishCueBrand";
import "../pricing/style.css";
import "./pase.css";

/** The day pass pages share the /pricing look (same palette, type and header): no redesign. */
export default function PassShell({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  return <main className="pricing-page pase-page" id="main-content">
    <header className="pricing-nav"><Link href="/" aria-label="SPANISHCUE"><SpanishCueBrand variant="compact" tone="light" /></Link><nav aria-label="Navegación principal"><Link href="/">← Biblioteca</Link><Link href="/pricing">Planes</Link></nav></header>
    {children}
    <footer className="pricing-footer"><SpanishCueBrand variant="compact" tone="light" />{footer}<nav aria-label="Legal"><Link href="/privacy">Privacidad</Link><Link href="/terms">Términos</Link><Link href="/refunds">Reembolsos</Link><Link href="/contact">Contacto</Link></nav></footer>
  </main>;
}
