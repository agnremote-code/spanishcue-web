import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Lo que de verdad importa · Clase de conversación A0–C2 | SPANISHCUE",
  description:"El tiempo, la gente que quieres, el trabajo, el dinero, los miedos y las decisiones: tiras el dado y hablas de lo que de verdad importa en la vida. Seis temas y treinta preguntas profundas por nivel, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/mi-mascota-manda"},
  openGraph:{images:["/conversation-classics/mi-mascota-manda.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
