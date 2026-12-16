import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Cuestión de suerte · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Cuestión de suerte es solo la excusa: parte una galleta de la fortuna y habla de mil temas, de los zapatos, el cielo de noche y los postres a las casualidades, las aplicaciones de citas, los impuestos, las fronteras o los límites de la empatía. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/cuestion-de-suerte"},
  openGraph:{images:["/conversation-classics/cuestion-de-suerte.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
