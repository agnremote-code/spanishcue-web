import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Nochebuena en la Calle de la Estrella · Clase 3D de conversación y comprensión auditiva A0–C2 | SPANISHCUE",
  description:"La Nochebuena de 2026 en una calle mágica, en 3D: en la acera de los pares nieva y en la de los impares es una noche de verano, y cada casa celebra como un país distinto. Desde las seis de la tarde hasta medianoche ayudas a los vecinos con la posada, las hallacas, la novena, el pan de pascua y una pelea entre hermanos, para que la Estrella de la plaza se encienda. Dieciocho escenas, diecisiete vecinos con su propia historia y una escucha en cada círculo con voces de muchos países. Siete niveles, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/navidad-calle-de-la-estrella"},
  openGraph:{images:["/navidad-calle-de-la-estrella/portada.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
