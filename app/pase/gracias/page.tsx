import { FOUNDER_ANNUAL_CENTS, DAY_PASS_CENTS, dollars } from "../../site-facts";
import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import CheckoutButton from "../../acceso/CheckoutButton";
import { signedInFromHeaders } from "../../access-policy";
import PassShell from "../PassShell";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Tienes 24 horas | SPANISHCUE", robots: { index: false, follow: false } };

/** After the day pass payment (owner copy, 2026-12-01, literal). */
export default async function PassThanksPage() {
  const signedIn = signedInFromHeaders(await headers());
  return <PassShell>
    <section className="pase-hero" aria-labelledby="pase-title">
      <h1 id="pase-title">Tienes 24 horas. Empieza por aquí.</h1>
      <p>Tus 24 horas están activas desde ahora mismo. No tienes que configurar nada.</p>
    </section>
    <section className="pase-close">
      <p>Elige por dónde empiezas:</p>
      <div className="pase-buttons">
        <Link href="/noche-abierta">Un mundo 3D de conversación</Link>
        <Link href="/sistema-verbal">Una clase de gramática de tu nivel</Link>
      </div>
      <p className="pase-note">Recomendado si dudas: abre un mundo 3D. Es lo que no vas a encontrar en ningún otro sitio.</p>
    </section>
    <section className="pase-close" aria-labelledby="pase-offer">
      <p id="pase-offer"><b>Y una cosa antes de que se te olvide</b></p>
      <p>Has pagado {dollars(DAY_PASS_CENTS)} por un día. Si te sirve, el año entero son {dollars(FOUNDER_ANNUAL_CENTS)} y te descontamos ese dólar: se queda en {dollars(FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS)}.</p>
      <p>Son {dollars(Math.floor((FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS) / 12))} al mes. Menos de lo que cuesta un cuaderno.</p>
      <div className="pase-cta">
        <CheckoutButton signedIn={signedIn} returnTo="/" only="annual88" label={`Quedarme el año por ${dollars(FOUNDER_ANNUAL_CENTS - DAY_PASS_CENTS)}`} />
      </div>
      <div className="pase-buttons"><Link className="pase-secondary" href="/">Solo quiero el día</Link></div>
      <p className="pase-note">Sin prisa: puedes decidirlo durante las 24 horas. La oferta sigue aquí hasta que se acaben.</p>
    </section>
    <div className="pase-legal" />
  </PassShell>;
}
