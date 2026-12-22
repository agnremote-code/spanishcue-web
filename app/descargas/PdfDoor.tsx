import Link from "next/link";
import DownloadSignup from "./DownloadSignup";
import { descargaForPath, descargaLabel, descargaPath, type Descarga } from "./data";
import styles from "./pdf-door.module.css";

const pagesLabel = (item: Descarga) => (item.pages === 1 ? "1 página" : `${item.pages} páginas`);

/**
 * The PDF that matches the page, for an email (2026-12-22). `source` stays the path of the page where the form is, so
 * newsletter_subscribers.source_path keeps saying where each lead came from; the PDF travels apart as `download`.
 * Without `item`, the page's own match is used (descargaForPath). `top` is the placement right under a hero.
 */
export default function PdfDoor({ source, item = descargaForPath(source), top = false }: { source: string; item?: Descarga; top?: boolean }) {
  const label = descargaLabel(item);
  return (
    <section className={`${styles.door}${top ? ` ${styles.top}` : ""}`} aria-label={`PDF gratis: ${label}`} data-pdf-door={item.key}>
      <div className={styles.copy}>
        <p className={styles.kicker}>PDF gratis · {pagesLabel(item)} · para imprimir</p>
        <h2 className={styles.title}>{item.door.title}</h2>
        <p className={styles.lead}>{item.door.lead}</p>
        <DownloadSignup source={source} slug={item.slug} file={item.file} label={label} />
        <p className={styles.more}>Deja tu email y se descarga al instante. <Link href={descargaPath(item)}>Ver qué incluye</Link></p>
      </div>
      <img className={styles.preview} src={item.preview} alt={`Primera página de «${label}»`} width={480} height={item.previewHeight} loading="lazy" />
    </section>
  );
}
