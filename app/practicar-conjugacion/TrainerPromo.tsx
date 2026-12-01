import Link from "next/link";
import styles from "../growth/growth.module.css";
import { TRAINER_PATH } from "./drill";

/** Spanish banner that sends conjugator, Material ELE and home visitors to the Entrenador de verbos.
 * Server-rendered and dependency-free: it adds a link, not the trainer, to the pages that show it. */
export default function TrainerPromo({ verb }: { verb?: string }) {
  const href = verb ? `${TRAINER_PATH}?v=${encodeURIComponent(verb)}` : TRAINER_PATH;
  return (
    <section className={styles.ctaBand} aria-label="Entrenador de verbos de SpanishCue">
      <h2>{verb ? `Practica ${verb} hasta que te salga solo` : "Entrenador de verbos: conjuga sin mirar la tabla"}</h2>
      <p>Escribes cada forma y se corrige al momento. Lo que fallas vuelve a salir hasta que lo dominas, con repetición espaciada. Presente e indefinido gratis y sin registro; los 15 tiempos con SpanishCue PRO.</p>
      <div><Link className={styles.primaryButton} href={href}>{verb ? `Practicar ${verb}` : "Abrir el entrenador"} →</Link></div>
    </section>
  );
}
