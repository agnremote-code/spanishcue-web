import type { Metadata } from "next";
import Link from "next/link";
import PassShell from "../pase/PassShell";
import { PACK_LEVELS, PACKS_PATH, packLessons, packPath, packPriceLabel } from "../lesson-packs";
import "./packs.css";

const price = packPriceLabel();
const title = `Packs de gramática por nivel · ${price} | SPANISHCUE`;
const description = `Todas las clases PRO de gramática de un nivel (A1 a C2) por ${price}, pago único y acceso permanente. Para profes de español que preparan clases.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `https://spanishcue.com${PACKS_PATH}` },
  openGraph: { title, description, url: `https://spanishcue.com${PACKS_PATH}` },
  robots: { index: true, follow: true },
};

/** Index of the six level packs («Pack de gramática por nivel», Ale 2026-12-03). */
export default function PacksPage() {
  return <PassShell>
    <section className="pase-hero" aria-labelledby="packs-title">
      <h1 id="packs-title">Un nivel entero de gramática. {price}. Para siempre.</h1>
      <p>Cada pack trae todas las clases PRO de gramática de un nivel, listas para proyectar: teoría, práctica, audio y conversación. Pagas una vez y quedan en tu cuenta. Sin suscripción.</p>
    </section>
    <section className="pack-grid" aria-label="Packs por nivel">
      {PACK_LEVELS.map(level => <Link key={level} className="pack-card" href={packPath(level)}>
        <strong>{level}</strong>
        <span>{packLessons(level).length} clases de gramática · {price}</span>
      </Link>)}
    </section>
    <p className="pase-legal">Pago único con tarjeta a través de Paddle. Si prefieres toda la biblioteca, mira los <Link href="/pricing">planes</Link> o compara <Link href="/comparativas/pack-de-gramatica-vs-suscripcion">pack o suscripción</Link>.</p>
  </PassShell>;
}
