import type { Metadata } from "next";
import { env } from "cloudflare:workers";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import PassShell from "../../pase/PassShell";
import PackBuy from "../PackBuy";
import { accountIdFromHeaders, emailFromHeaders, fullAccessFromHeaders, localLessonPath } from "../../access-policy";
import { billingConfig, billingReadiness } from "../../billing-config";
import { legalOperator } from "../../legal/operator";
import { LESSON_SALE_CENTS } from "../../lesson-sale";
import { LEVEL_PACK_CENTS, PACKS_PATH, PACK_LEVELS, packFaq, packId, packLessons, packLevelFromSlug, packName, packPath, packPriceLabel } from "../../lesson-packs";
import { usd } from "../../site-facts";
import { ownsLesson } from "../../../db/lesson-purchases";
import "../../acceso/style.css";
import { faqPageSchema } from "../../growth/schema";
import PackFaq from "../PackFaq";
import "../packs.css";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ nivel: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const level = packLevelFromSlug((await params).nivel);
  if (!level) return {};
  const count = packLessons(level).length;
  const title = `${packName(level)} en PDF: ${count} clases ELE · ${packPriceLabel()}`;
  const description = `Pack de gramática ${level} para profes de español: ${count} clases para proyectar y descargar en PDF por ${packPriceLabel()}. Pago único, acceso permanente.`;
  const url = `https://spanishcue.com${packPath(level)}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url }, robots: { index: true, follow: true } };
}

/** One level pack: what it includes, the price, and the Paddle button (Live only, like the single class). */
export default async function PackPage({ params }: Props) {
  const level = packLevelFromSlug((await params).nivel);
  if (!level) notFound();
  const lessons = packLessons(level);
  const requestHeaders = await headers();
  const userId = accountIdFromHeaders(requestHeaders);
  const fullAccess = fullAccessFromHeaders(requestHeaders);
  const billing = billingConfig(env);
  const live = billingReadiness(billing, Boolean(legalOperator(env))) === "live_ready" && billing.publicCheckoutEnabled;
  const owned = Boolean(userId && !fullAccess &&
    await ownsLesson(env.DB, { userId, email: emailFromHeaders(requestHeaders) }, packId(level)).catch(() => false));
  const price = packPriceLabel();
  const perClass = usd(Math.round(LEVEL_PACK_CENTS / lessons.length));
  const first = (lessons[0] && localLessonPath(lessons[0])) || PACKS_PATH;
  const others = PACK_LEVELS.filter(item => item !== level);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Product", name: packName(level),
    description: `${lessons.length} clases PRO de gramática ${level} para profesores de español. Pago único, acceso permanente.`,
    image: "https://spanishcue.com/og.png",
    brand: { "@type": "Brand", name: "SpanishCue" },
    offers: { "@type": "Offer", price: (LEVEL_PACK_CENTS / 100).toFixed(2), priceCurrency: "USD", availability: "https://schema.org/InStock", url: `https://spanishcue.com${packPath(level)}` },
  };

  const faq = packFaq(level);
  return <PassShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(faq, "es")).replace(/</g, "\\u003c") }} />
    <section className="pase-hero" aria-labelledby="pack-title">
      <h1 id="pack-title">{packName(level)} en PDF y online: {lessons.length} clases por {price}.</h1>
      <p>Todas las clases PRO de gramática {level} de SpanishCue, listas para proyectar en tu clase. Pagas una vez y quedan en tu cuenta para siempre. Sale a {perClass} por clase; una clase suelta cuesta {usd(LESSON_SALE_CENTS)}.</p>
      <div className="pase-cta">
        {fullAccess ? <p className="pase-micro">Tu cuenta ya tiene PRO: todas estas clases ya están abiertas.</p>
          : owned ? <><p className="lesson-sale-badge">Tuyo</p><a className="lesson-sale-button" href={first}>Abrir la primera clase</a></>
          : live ? <PackBuy level={level} label={`Comprar el pack ${level} · ${price}`} openHref={first} />
          : <p className="pase-micro">El pago con tarjeta todavía no está disponible.</p>}
        <p className="pase-micro">Pago único con tarjeta. No es una suscripción. No hace falta cuenta para pagar: después entras con el mismo email.</p>
      </div>
    </section>
    <section className="pase-blocks">
      <article className="pase-block">
        <h2>Qué trae cada clase</h2>
        <ul>
          <li>Teoría clara con ejemplos y tablas.</li>
          <li>Práctica guiada paso a paso para hacer en clase.</li>
          <li>Preguntas de conversación para cerrar con producción oral.</li>
          <li>PDF de cada clase para imprimir o compartir con tu alumno.</li>
        </ul>
      </article>
      <article className="pase-block pase-no">
        <h2>Qué no incluye</h2>
        <ul>
          <li>Las clases de otros niveles (cada nivel es un pack).</li>
          <li>Los mundos 3D de conversación y las clases de escucha: están en PRO.</li>
          <li>Renovaciones: no hay ninguna, es un solo pago.</li>
        </ul>
      </article>
    </section>
    <section className="pack-list" aria-labelledby="pack-list-title">
      <h2 id="pack-list-title">Las {lessons.length} clases del pack {level}</h2>
      <ol>{lessons.map(lesson => <li key={lesson.id}><Link href={localLessonPath(lesson) || PACKS_PATH}>{lesson.title}</Link></li>)}</ol>
    </section>
    <PackFaq items={faq} />
    <p className="pase-legal">Otros niveles: {others.map((item, index) => <span key={item}>{index ? " · " : ""}<Link href={packPath(item)}>{item}</Link></span>)}. ¿Quieres toda la biblioteca? Mira los <Link href="/pricing">planes</Link>. <Link href="/refunds">Reembolsos</Link>.</p>
  </PassShell>;
}
