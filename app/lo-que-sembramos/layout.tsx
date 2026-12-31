import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Lo que sembramos · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Lo que sembramos es solo la excusa: plantas una semilla en el huerto y hablas de mil temas, del pan, la lluvia y los vecinos a los primeros trabajos, la confianza, las segundas oportunidades, la envidia o la utopía. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/lo-que-sembramos"},
  openGraph:{images:["/conversation-classics/lo-que-sembramos.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
