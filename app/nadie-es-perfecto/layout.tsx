import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Nadie es perfecto · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Nadie es perfecto es solo la excusa: elige una carta y habla de mil temas, de tu barrio, las mañanas y los despistes a las manías, las críticas, el éxito, la hipocresía, el ego o la tolerancia. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/nadie-es-perfecto"},
  openGraph:{images:["/conversation-classics/nadie-es-perfecto.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
