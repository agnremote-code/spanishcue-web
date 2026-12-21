import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Altibajos · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Altibajos es solo la excusa: llamas al ascensor, eliges un piso y hablas de mil temas, de caminar, los postres y el mar a las paces, la gentrificación, el síndrome del impostor, el cinismo o el sentido del sufrimiento. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/altibajos"},
  openGraph:{images:["/conversation-classics/altibajos.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
