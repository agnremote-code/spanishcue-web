import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Cuestión de suerte · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Cuestión de suerte es solo la excusa: partes una galleta de la fortuna y hablas de mil temas, del pan, los zapatos y el autobús a las primeras citas, las aplicaciones de citas, las apuestas, el derecho al olvido o el destino. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/cuestion-de-suerte"},
  openGraph:{images:["/conversation-classics/cuestion-de-suerte.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
