import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Cambiar de vida · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Cambiar de vida es solo la excusa: da vuelta una carta y habla de mil temas, de la comida y las mudanzas al amor, la confianza, la identidad, envejecer o la felicidad. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/cambiar-de-vida"},
  openGraph:{images:["/conversation-classics/cambiar-de-vida.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
