import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Lo que el dinero no compra · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Lo que el dinero no compra es solo la excusa: gira la ruleta y habla de mil temas, de los colores, los vecinos y los olores a la fama, la soledad, el perdón, la envidia o la libertad. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/lo-que-el-dinero-no-compra"},
  openGraph:{images:["/conversation-classics/lo-que-el-dinero-no-compra.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
