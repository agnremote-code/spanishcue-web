import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Como pez en el agua · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Como pez en el agua es solo la excusa: pescas un pez de la pecera y hablas de mil temas, de los limones, la ropa tendida y los lunes a los consejos que nadie pidió, la oficina abierta, el desarraigo o el exilio. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/como-pez-en-el-agua"},
  openGraph:{images:["/conversation-classics/como-pez-en-el-agua.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
