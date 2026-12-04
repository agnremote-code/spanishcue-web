import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Gimnasio La Estación · Clase 3D de conversación y comprensión auditiva A0–C2 | SPANISHCUE",
  description:"Un gimnasio de barrio dentro de una antigua estación de tren, en 3D: la gran nave de hierro y cristal, la pista sobre las vías, el rocódromo en la vieja locomotora y el altillo con la sala de yoga y la de ciclo. Es el primer lunes de enero y tú eres el entrenador nuevo. Dieciocho escenas con humor y emoción, diecisiete socios con su propia meta en el tablero de salidas y una escucha en cada círculo con voces de distintos países. Siete niveles, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/gimnasio-la-estacion"},
  openGraph:{images:["/gimnasio-la-estacion/portada.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
