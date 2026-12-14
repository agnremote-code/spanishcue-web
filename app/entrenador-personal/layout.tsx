import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Entrenador personal · Clase de conversación A0–C2 | SPANISHCUE",
  description: "Deporte, gimnasio, dietas, excusas, apps y clientes difíciles: un circuito de seis estaciones para hablar de estar en forma, de A0 bilingüe a C2, con una ronda final en la que el alumno es el entrenador.",
  alternates: { canonical: "https://spanishcue.com/entrenador-personal" },
  openGraph: { images: ["/conversation-classics/entrenador-personal.webp"] },
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
