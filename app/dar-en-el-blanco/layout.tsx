import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Dar en el blanco · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Dar en el blanco es solo la excusa: tiras un dardo a la diana y hablas de mil temas, de los abrigos, la cena y los árboles a las fiestas sorpresa, los bulos, negociar, la vocación tardía, el populismo o la suerte moral. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/dar-en-el-blanco"},
  openGraph:{images:["/conversation-classics/dar-en-el-blanco.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
