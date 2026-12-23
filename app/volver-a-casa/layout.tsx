import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Volver a casa · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Volver a casa es solo la excusa: eliges un destino en el GPS y hablas de mil temas, de la luz, el picante y los primos a las videollamadas, la infidelidad, el rencor, la ternura, la normalidad o la humildad. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/volver-a-casa"},
  openGraph:{images:["/conversation-classics/volver-a-casa.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
