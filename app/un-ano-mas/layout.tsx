import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Un año más · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Un año más es solo la excusa: soplas una vela de la tarta y hablas de mil temas, de los paraguas, la sal y los madrugones a los apagones, las manías, los zoológicos, la compasión, la esperanza o el tedio. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/un-ano-mas"},
  openGraph:{images:["/conversation-classics/un-ano-mas.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
