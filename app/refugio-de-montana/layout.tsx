import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Refugio de montaña · Clase 3D de conversación y comprensión auditiva A0–C2 | SPANISHCUE",
  description:"Una noche en un refugio de alta montaña de los Andes, en 3D, después de que un alud cierra la carretera al anochecer. Treinta y cinco personas, veinticuatro camas y una guardiana en su último invierno: un perro en la nieve, un tobillo hinchado, una cocina sin gas y un empresario que quiere bajar a pie de madrugada. Dieciocho escenas con humor y emoción, diecisiete personas con su propia historia y una escucha en cada círculo con voces de diecinueve países. Siete niveles, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/refugio-de-montana"},
  openGraph:{images:["/refugio-de-montana/portada.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
