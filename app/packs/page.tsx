import type { Metadata } from "next";
import Link from "next/link";
import PassShell from "../pase/PassShell";
import { PACK_LEVELS, PACKS_PATH, packFaq, packLessons, packPath, packPriceLabel } from "../lesson-packs";
import { faqPageSchema } from "../growth/schema";
import PackFaq from "./PackFaq";
import "./packs.css";
import { socialPreviewImage } from "../social-preview";

const price = packPriceLabel();
const title = `Comprar material ELE: packs de gramática A1–C2 en PDF · ${price}`;
const description = `Compra material ELE por nivel: todas las clases PRO de gramática de A1 a C2, con PDF, por ${price}. Pago único y acceso permanente para profes de español.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `https://spanishcue.com${PACKS_PATH}` },
  openGraph: { title, description, url: `https://spanishcue.com${PACKS_PATH}`, images: [socialPreviewImage] },
  robots: { index: true, follow: true },
};

/** Index of the six level packs («Pack de gramática por nivel», Ale 2026-12-03). */
export default function PacksPage() {
  const faq = packFaq();
  return <PassShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(faq, "es")).replace(/</g, "\\u003c") }} />
    <section className="pase-hero" aria-labelledby="packs-title">
      <h1 id="packs-title">Un nivel entero de gramática. {price}. Para siempre.</h1>
      <p>Material ELE para comprar por nivel, en el navegador y en PDF. Cada pack trae todas las clases PRO de gramática de un nivel, listas para proyectar: teoría, práctica, audio y conversación. Pagas una vez y quedan en tu cuenta. Sin suscripción.</p>
    </section>
    <section className="pack-grid" aria-label="Packs por nivel">
      {PACK_LEVELS.map(level => <Link key={level} className="pack-card" href={packPath(level)}>
        <strong>{level}</strong>
        <span>{packLessons(level).length} clases de gramática · {price}</span>
      </Link>)}
    </section>
    <PackFaq items={faq} />
    <p className="pase-legal">Pago único con tarjeta a través de Paddle. Si prefieres toda la biblioteca, mira los <Link href="/pricing">planes</Link> o compara <Link href="/comparativas/pack-de-gramatica-vs-suscripcion">pack o suscripción</Link>.</p>
  </PassShell>;
}
