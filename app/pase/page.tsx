import { ANNUAL_CENTS, FOUNDER_ANNUAL_CENTS, DAY_PASS_CENTS, SITE_CLASS_COUNT, dollars } from "../site-facts";
import type { Metadata } from "next";
import { headers } from "next/headers";
import CheckoutButton from "../acceso/CheckoutButton";
import { signedInFromHeaders } from "../access-policy";
import PassShell from "./PassShell";

export const dynamic = "force-dynamic";

const title = `Pase de un día · ${dollars(DAY_PASS_CENTS)} | SPANISHCUE`;
const description = `24 horas para abrir las ${SITE_CLASS_COUNT} clases de A1 a C2, incluidos los mundos 3D de conversación. Sin suscripción. Sin renovación.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://spanishcue.com/pase" },
  openGraph: { title, description, url: "https://spanishcue.com/pase" },
  robots: { index: true, follow: true },
};

/** «Pase de un día · $1» (owner copy, 2026-12-01, literal). */
export default async function PassPage() {
  const signedIn = signedInFromHeaders(await headers());
  return <PassShell>
    <section className="pase-hero" aria-labelledby="pase-title">
      <h1 id="pase-title">Un día entero. Todas las clases. {dollars(DAY_PASS_CENTS)}.</h1>
      <p>24 horas para abrir las {SITE_CLASS_COUNT} clases de A1 a C2, incluidos los mundos 3D de conversación. Sin suscripción. Sin renovación. Cuando pasan las 24 horas, se apaga solo.</p>
      <div className="pase-cta">
        <CheckoutButton signedIn={signedIn} returnTo="/pase/gracias" only="daypass" inlineConsent placement="pase_page" label={`Empezar mis 24 horas · ${dollars(DAY_PASS_CENTS)}`} />
        <p className="pase-micro">Pago único. No se renueva. No hace falta cuenta hasta después.</p>
        {/* 2026-12-21: one click, no mandatory checkbox (8 of 15 abandoned Paddle checkouts were this pass).
            Pressing the button is the express request for immediate access (EU 2011/83 art. 16(m)). */}
        <p className="pase-consent">Al pagar pides acceso inmediato a las clases y aceptas que, una vez empezado el pase, no hay derecho de desistimiento de 14 días.</p>
      </div>
    </section>
    <section className="pase-blocks">
      <article className="pase-block">
        <h2>Las {SITE_CLASS_COUNT} clases enteras</h2>
        <ul>
          <li>Teoría, práctica, audio, conversación y escritura en la misma pantalla.</li>
          <li>Los mundos 3D: tu alumno habla para resolver la escena, de A1 a C2.</li>
          <li>Los tópicos de 3 minutos: un tema y un temporizador, el alumno habla sin preguntas guiadas.</li>
          <li>Seguimiento por alumno: eliges el alumno antes de la clase y su progreso queda guardado.</li>
        </ul>
      </article>
      <article className="pase-block pase-no">
        <h2>Qué no es esto</h2>
        <ul>
          <li>No es una suscripción: no se renueva y no hay cobro sorpresa dentro de un mes.</li>
          <li>No es una demo recortada: son las clases completas.</li>
          <li>No es un compromiso: si a las 24 horas no te sirve, no haces nada y se acaba.</li>
        </ul>
      </article>
    </section>
    <section className="pase-close">
      <p>¿Y si me sirve? Entonces tienes una decisión de un solo paso: quedarte por {dollars(FOUNDER_ANNUAL_CENTS)} al año (el precio fundador: el anual normal cuesta {dollars(ANNUAL_CENTS)}) y te descontamos el dólar que acabas de pagar. Si no, no haces nada.</p>
    </section>
    <p className="pase-legal">Pase de un día: acceso completo durante 24 horas desde la compra, pago único, sin renovación. La garantía de 30 días aplica a la suscripción anual, no al pase.</p>
  </PassShell>;
}
