import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Si pudiera volver atrás · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Volver atrás es solo la excusa: tira el dado y habla de mil temas de la vida, de tu infancia y tus talentos a la memoria, el riesgo, la gratitud o la muerte. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/si-pudiera-volver-atras"},
  openGraph:{images:["/conversation-classics/si-pudiera-volver-atras.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
