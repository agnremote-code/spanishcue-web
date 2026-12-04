import CopyBlock from "./CopyBlock";
import { sourceLine } from "./listo-para-clase";
import styles from "../growth/growth.module.css";
import print from "./print.module.css";

/** First paragraph under the H1: the literal answer to the title, under 40 words (phase 2, 2026-12-02). */
export function Respuesta({ text }: { text: string }) {
  return <p className={styles.lead} data-respuesta>{text}</p>;
}

/**
 * «Listo para clase»: a five-line mini-sequence in a <pre>, with the source line inside the block itself
 * so that copying it keeps the attribution. Plain text on purpose: it is pasted into plans and chats.
 */
export function ListoParaClase({ lines, path, title = "Listo para clase" }: { lines: string[]; path: string; title?: string }) {
  const text = [...lines.slice(0, 5), sourceLine(path)].join("\n");
  return (
    <section className={styles.section} id="listo-para-clase" data-listo-para-clase>
      <h2>{title}</h2>
      <p className={styles.sectionIntro}>Una secuencia de cinco pasos para usar esta página en clase. Cópiala entera: la fuente va dentro.</p>
      <pre style={{ whiteSpace: "pre-wrap", fontSize: 14, lineHeight: 1.55, padding: "14px 16px", borderRadius: 12, background: "rgba(127,127,127,.08)", overflowX: "auto" }}>{text}</pre>
      <div className={print.noPrint}><CopyBlock text={text} /></div>
    </section>
  );
}

/** Comparison of a topic across levels (phase 2): classes and free classes per level, from the catalog. */
export function NivelesTabla({ name, total, free, rows }: { name: string; total: number; free: number; rows: { level: string; classes: number; free: number; href: string }[] }) {
  if (rows.length < 2) return null;
  return (
    <section className={styles.section} id="por-nivel" data-tabla-niveles>
      <h2>{name} por nivel</h2>
      <div style={{ overflowX: "auto" }}>
        <table>
          <caption>Clases de {name.charAt(0).toLowerCase()}{name.slice(1)} en SpanishCue, por nivel del MCER</caption>
          <thead><tr><th scope="col">Nivel</th><th scope="col">Clases</th><th scope="col">Gratis</th><th scope="col">Página del nivel</th></tr></thead>
          <tbody>
            {rows.map((row) => <tr key={row.level}><th scope="row">{row.level}</th><td>{row.classes}</td><td>{row.free}</td><td><a href={row.href}>{name} {row.level}</a></td></tr>)}
            <tr><th scope="row">Todos</th><td>{total}</td><td>{free}</td><td>Esta página</td></tr>
          </tbody>
        </table>
      </div>
      <p className={styles.sectionIntro}>Una clase puede servir para dos niveles, así que la suma por nivel puede superar el total.</p>
    </section>
  );
}
