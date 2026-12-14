import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Nochevieja: la cuenta atrás a 2027 · Clase 3D de conversación y comprensión auditiva A0–C2 | SPANISHCUE",
  description:"La última noche de 2026 en 3D, de la Plaza del Reloj a la azotea de un edificio de vecinos. El reloj de la torre se ha parado, no hay uvas para la fiesta y quedan tres horas para las doce campanadas. Dieciocho escenas con humor y emoción, diecisiete personas con su propia historia y una escucha en cada círculo con voces de distintos países. Siete niveles, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/nochevieja-cuenta-atras-2027"},
  openGraph:{images:["/nochevieja-cuenta-atras-2027/portada.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
