import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Lo que nadie te enseña · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Lo que nadie te enseña es solo la excusa: tira el dado y habla de mil temas, de tu nombre, los mercados y los dulces a los profesores, los límites, los prejuicios, el silencio, la justicia o la lealtad. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/lo-que-nadie-te-ensena"},
  openGraph:{images:["/conversation-classics/lo-que-nadie-te-ensena.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
