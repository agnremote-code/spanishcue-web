import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Encrucijadas · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Encrucijadas es solo la excusa: eliges un camino en el cruce y hablas de mil temas, del arroz, los espejos y la nieve a las bromas, el servicio militar, la vigilancia, la pereza, el mal menor o la dignidad. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/encrucijadas"},
  openGraph:{images:["/conversation-classics/encrucijadas.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
