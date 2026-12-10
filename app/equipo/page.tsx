import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, GrowthFooter, JsonLd, Section } from "../growth/components";
import { TEAM_PATH, authorProfile, organizationNode } from "../growth/schema";
import { EleTopbar } from "../material-ele/components";
import { MATERIAL_ELE_PATH } from "../material-ele/data";
import { canonicalUrl } from "../seo";
import { teachingProof } from "../growth/teaching-proof";
import styles from "../growth/growth.module.css";

const title = "Quién hace SpanishCue: Ale, profesor de ELE";
const description = "SpanishCue lo dirige Ale, profesor de español como lengua extranjera con más de diez años dando clases. Una herramienta para enseñar español: cómo se hace y con qué referencias.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl(TEAM_PATH) },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonicalUrl(TEAM_PATH), type: "profile" },
};

export default function EquipoPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: title,
    description,
    url: canonicalUrl(TEAM_PATH),
    inLanguage: "es",
    mainEntity: authorProfile,
    publisher: organizationNode,
  };
  return (
    <>
      <main className={styles.page} lang="es">
        <div className={styles.shell}>
          <JsonLd data={schema} />
          <EleTopbar current={MATERIAL_ELE_PATH} />
          <Breadcrumbs items={[{ name: "SpanishCue", href: "/" }, { name: "Equipo", href: TEAM_PATH }]} />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Equipo SpanishCue</p>
            <h1 className={styles.title}>Ale, profesor de español como lengua extranjera</h1>
            <p className={styles.lead}>
              SpanishCue lo dirige Ale, profesor de español con más de diez años dando clases. SpanishCue es una herramienta para
              enseñar español, no un curso para aprender solo: sale de esa práctica, de lo que funciona en una clase real de 45 minutos
              y de los errores que se repiten alumno tras alumno.
            </p>
          </section>

          <Section title="Dónde enseña Ale" intro="Las clases de SpanishCue se prueban primero en sus propias clases particulares.">
            <div className={styles.prose}>
              <p>
                Ale da clases particulares online en Preply, donde tiene {teachingProof.lessonClaim} clases dadas, {teachingProof.rating} de 5
                estrellas con {teachingProof.reviewCount} reseñas y las insignias {teachingProof.badges.join(" y ")} (datos revisados el 7 de
                octubre de 2026 en su <a className={styles.textLink} href={teachingProof.source} rel="me noreferrer">perfil público</a>).
                Lo que escriben sus alumnos está en <Link className={styles.textLink} href="/spanishcue-reviews">las reseñas de sus alumnos</Link>:
                son alumnos que aprendieron con clases de SpanishCue, no profesores que opinan de la plataforma.
              </p>
            </div>
          </Section>

          <Section title="Qué es SpanishCue" intro="Una biblioteca de clases interactivas de español, listas para dar, para profesores de ELE y tutores online.">
            <div className={styles.prose}>
              <p>
                Cada clase se abre en el navegador y se puede compartir en pantalla: tiene una explicación breve, práctica con corrección,
                audio y una parte final de conversación. Hay clases gratis en todos los niveles, fichas abiertas con soluciones y ejercicios
                que corrigen al momento sin crear una cuenta.
              </p>
              <p>
                Empieza por <Link className={styles.textLink} href={MATERIAL_ELE_PATH}>Material ELE</Link> o mira{" "}
                <Link className={styles.textLink} href="/pricing#anual">qué incluye el plan anual</Link>. Si tus alumnos practican solos entre
                clases, tienen ejercicios abiertos como <Link className={styles.textLink} href="/ser-o-estar">ser o estar</Link> o{" "}
                <Link className={styles.textLink} href="/por-o-para">por o para</Link>.
              </p>
            </div>
          </Section>

          <Section title="Cómo se hace el material">
            <div className={styles.panel}>
              <ul>
                <li><b>Niveles del MCER y el PCIC como referencia.</b> Los usamos para decidir qué entra en cada nivel. No son una certificación: SpanishCue no está afiliado al Consejo de Europa ni al Instituto Cervantes.</li>
                <li><b>Una clase, un objetivo.</b> Cada clase busca que el alumno pueda hacer algo concreto al terminar, y termina con producción oral o escrita.</li>
                <li><b>Voces sintéticas.</b> Los audios usan voces sintéticas con acento nativo, no grabaciones de personas.</li>
                <li><b>Cifras verdaderas.</b> No publicamos número de usuarios, valoraciones ni testimonios que no podamos comprobar. Cuando damos un dato, decimos de dónde sale y de qué fecha es. Los informes con datos están en <Link className={styles.textLink} href="/datos">Datos de SpanishCue</Link>.</li>
              </ul>
            </div>
          </Section>

          <Section title="Contacto">
            <div className={styles.prose}>
              <p>
                Para preguntas sobre las clases, propuestas de colaboración o errores que encuentres en una página, escribe desde la
                página de <Link className={styles.textLink} href="/contact">contacto</Link>. También puedes leer{" "}
                <Link className={styles.textLink} href="/about">cómo diseñamos las clases</Link> (en inglés).
              </p>
            </div>
          </Section>
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
