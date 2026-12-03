"use client";
import Link from "next/link";
import styles from "../growth/growth.module.css";
import { sendFunnelEvent } from "../marketing/funnel";

export type ClaseBlockProps = {
  variant: "a" | "b" | "c";
  verb: string;
  family: string;
  classHref: string;
  passHref: string;
  annualHref: string;
  topic: string;
  classCount: number;
  passPrice: string;
  annualPrice: string;
};

/**
 * Contextual block after the exercise of every verb page (Ale, 2026-12-01, «Fase 4»): replaces the
 * generic «Todas las clases…» band. Copy is the owner's, literal. A and B split the mapped verbs
 * 50/50; C is A for verbs with no clear class (the button goes to the pass).
 */
export default function ClaseBlock(props: ClaseBlockProps) {
  const { variant, verb, family, classHref, passHref, annualHref, topic, classCount, passPrice, annualPrice } = props;
  const track = () => sendFunnelEvent("conjugation_to_lesson", { variant, verb_family: family });
  if (variant === "b") {
    return (
      <section className={styles.ctaBand} aria-label="Clase lista" data-bloque="b">
        <h2>{classCount} clases. Cero preparación.</h2>
        <p>Una clase de 60 min con «{verb}» ya montada, y {classCount - 1} más detrás.</p>
        <p><strong>{passPrice} / 24 horas</strong></p>
        <div className={styles.heroActions}>
          <Link className={styles.primaryButton} href={classHref} onClick={track}>Abrir la clase</Link>
          <Link className={styles.secondaryButton} href={annualHref}>O quedate el año por {annualPrice} →</Link>
        </div>
      </section>
    );
  }
  return (
    <section className={styles.ctaBand} aria-label="Clase lista" data-bloque={variant}>
      <h2>¿Enseñás español?</h2>
      <p>Tu próxima clase sobre «{verb}» ya está preparada: gramática, audio, ejercicios y conversación. Una clase completa de 60 minutos.</p>
      <div className={styles.heroActions}>
        {variant === "a"
          ? <>
            <Link className={styles.primaryButton} href={classHref} onClick={track}>Ver la clase de {topic}</Link>
            <Link className={styles.secondaryButton} href={passHref}>O explorá toda la biblioteca 24 horas por {passPrice} →</Link>
          </>
          : <Link className={styles.primaryButton} href={passHref} onClick={track}>Explorá toda la biblioteca 24 horas por {passPrice} →</Link>}
      </div>
    </section>
  );
}
