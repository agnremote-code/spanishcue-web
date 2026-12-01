"use client";
import { useState, type ReactNode } from "react";
import cj from "./conjugacion.module.css";

/**
 * Fase 8 (Ale, 2026-12-01): España / Río de la Plata selector for the conjugation tables only.
 * Río de la Plata shows the vos row in every table, with a usage note; exercises are untouched.
 */
export default function RegionTables({ children }: { children: ReactNode }) {
  const [region, setRegion] = useState<"es" | "rp">("es");
  return (
    <div data-region={region} className={cj.regionScope}>
      <div className={cj.regionSelector} role="group" aria-label="Variante de las tablas">
        <button type="button" aria-pressed={region === "es"} onClick={() => setRegion("es")}>España</button>
        <button type="button" aria-pressed={region === "rp"} onClick={() => setRegion("rp")}>Río de la Plata</button>
      </div>
      {region === "rp" ? (
        <p className={cj.regionNote} role="note">
          <strong>Voseo rioplatense.</strong> En Argentina y Uruguay, vos reemplaza a tú: vos hablás, vos tenés, vos sos.
          Cambian el presente y el imperativo afirmativo (hablá, tené, decí); en los demás tiempos, vos usa la forma de tú
          (vos hablaste, vos hablabas, vos hablarás). En el presente de subjuntivo se enseña la forma de tú (que vos hables);
          la forma con tilde (que vos hablés) es coloquial. Vosotros no se usa: en plural se dice ustedes.
        </p>
      ) : null}
      {children}
    </div>
  );
}
