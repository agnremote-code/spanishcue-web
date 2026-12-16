import { FOUNDER_ANNUAL_CENTS, DAY_PASS_CENTS, dollars } from "../../site-facts";
import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import CheckoutButton from "../../acceso/CheckoutButton";
import { signedInFromHeaders } from "../../access-policy";
import PassShell from "../PassShell";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Tus 24 horas han terminado | SPANISHCUE", robots: { index: false, follow: false } };

/** When the day pass is over (owner copy, 2026-12-01, literal). */
export default async function PassEndedPage() {
  const signedIn = signedInFromHeaders(await headers());
  return <PassShell>
    <section className="pase-hero" aria-labelledby="pase-title">
      <h1 id="pase-title">Tus 24 horas han terminado.</h1>
      <p>Esperamos que las hayas aprovechado. Las fichas gratis siguen abiertas y lo seguirán estando; las clases enteras, no.</p>
    </section>
    <section className="pase-close" aria-labelledby="pase-offer">
      <p id="pase-offer"><b>Recupera el acceso al año por {dollars(FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS)}</b></p>
      <p>Te descontamos el dólar del pase. $7,33 al mes, cancelas cuando quieras y tienes 30 días de garantía.</p>
      <div className="pase-cta">
        <CheckoutButton signedIn={signedIn} returnTo="/" only="annual88" label="Recuperar el acceso" />
      </div>
      <div className="pase-buttons"><Link className="pase-secondary" href="/material-ele/fichas-gratis">Solo las fichas gratis</Link></div>
      <p className="pase-note">A partir de aquí, el pase vuelve a costar {dollars(DAY_PASS_CENTS)} si lo prefieres. Pero el año a {dollars(FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS)} solo se ofrece una vez por pase.</p>
    </section>
    <div className="pase-legal" />
  </PassShell>;
}
