import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Con el tiempo · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Con el tiempo es solo la excusa: revientas un globo y hablas de mil temas, de las manos, las llaves y el tren a la televisión, el primer amor, la intuición, el patrimonio, el olvido, los mitos o la conciencia. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/con-el-tiempo"},
  openGraph:{images:["/conversation-classics/con-el-tiempo.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
