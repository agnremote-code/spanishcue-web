import InlineProOffer from "../marketing/InlineProOffer";
import Link from "next/link";
import { EleNewsletterInline } from "./PopularLinks";
import { Breadcrumbs, Faq, GrowthFooter, JsonLd, Section } from "../growth/components";
import { collectionPageSchema, faqPageSchema } from "../growth/schema";
import { EleBuyBand, ElePageDates, EleTopbar } from "./components";
import { pageDates } from "./indice";
import { MATERIAL_ELE_PATH } from "./data";
import { TemaGroupCards, TemaIndex, TemaLevelLinks } from "./tema-components";
import { temasByGroup, type TemaGroup } from "./temas";
import { FREE_TRIAL_DAYS } from "../site-facts";
import styles from "../growth/growth.module.css";

/** /material-ele/<grupo>: the table of contents of one topic group. */
export function TemaGroupIndexPage({ group }: { group: TemaGroup }) {
  const pages = temasByGroup(group.id);
  const free = pages.reduce((total, page) => total + page.freeCount, 0);
  const faq = [
    { question: `¿Cómo está organizado el índice de ${group.label.toLowerCase()}?`, answer: `Por el orden en que un profesor de ELE lo busca: ${[...new Set(pages.map((page) => page.parent))].join(", ")}. Cada tema enlaza las clases interactivas que lo enseñan, con su nivel MCER y si es gratis o PRO.` },
    { question: "¿Qué incluye cada clase?", answer: group.method.join(" ") },
    { question: "¿Puedo probar antes de suscribirme?", answer: `Sí. La prueba gratis abre todas las clases durante ${FREE_TRIAL_DAYS} días, sin tarjeta: solo pide tu email y no se renueva. ${free > 0 ? `Además, en este índice hay ${free === 1 ? "una clase gratis" : `${free} clases gratis`} que se abren con una cuenta gratuita, sin tarjeta.` : "Además, la Clase inicial, Indefinido e imperfecto y Latinoamérica al Oído son gratis con una cuenta gratuita, sin tarjeta, y también la demo del mundo 3D Noche abierta."}` },
  ];
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={collectionPageSchema({ pathname: group.path, name: group.title, description: group.description, inLanguage: "es", about: [group.label, "ELE", "material para profesores de español"], items: pages.map((page) => ({ name: page.name, href: page.path })) })} />
          <JsonLd data={faqPageSchema(faq, "es")} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Material ELE", href: MATERIAL_ELE_PATH }, { name: group.label, href: group.path }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Material ELE · {group.label}</p>
            <h1 className={styles.title}>{group.h1}</h1>
            <p className={styles.lead}>{group.intro}</p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="#indice">Ver el índice</Link>
              <Link className={styles.secondaryButton} href="/demo/noche-abierta">Probar una clase gratis</Link>
            </div>
            <ElePageDates dates={pageDates(group.path)} />
          </section>
          <InlineProOffer path={group.path} />
          <div id="indice" />
          <TemaIndex group={group.id} />
          <EleNewsletterInline source={group.path} />
          <Section title="Preguntas frecuentes"><Faq items={faq} /></Section>
          <Section title="Otros grupos de temas">
            <TemaGroupCards current={group.id} />
            <TemaLevelLinks />
          </Section>
          <EleBuyBand path={group.path} />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
