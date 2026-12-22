import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Gente que deja huella · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Gente que deja huella es solo la excusa: sellas un pasaporte y hablas de mil temas, del helado, el sol y los cuentos a los mentores, las propinas, el activismo, la desobediencia civil, el legado o el misterio del otro. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/gente-que-deja-huella"},
  openGraph:{images:["/conversation-classics/gente-que-deja-huella.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
