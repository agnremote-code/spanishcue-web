import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Primer día de rebajas · Clase 3D de conversación y comprensión auditiva A0–C2 | SPANISHCUE",
  description:"El primer día de rebajas en Almacenes Ferrer, unos grandes almacenes de 1924 en 3D, de las nueve y media a las dos. Ayudas en atención al cliente: un cartel que ha perdido su cero, un hombre que hace cola por un televisor agotado, dos desconocidas que se pelean por el último abrigo, una dependienta en su último día y una abuela que solo viene por el café de la azotea. Dieciocho escenas con humor y emoción, diecisiete personas con su propia historia y una escucha en cada círculo con voces de muchos países. Siete niveles, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/primer-dia-de-rebajas"},
  openGraph:{images:["/primer-dia-de-rebajas/portada.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
