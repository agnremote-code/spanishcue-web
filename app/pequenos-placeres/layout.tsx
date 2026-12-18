import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Pequeños placeres · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Pequeños placeres es solo la excusa: giras la máquina de chicles, sale una bolita y hablas de mil temas, de la cama, la sopa y el pelo a los apodos, viajar solo, la semana de cuatro días, los algoritmos, la fe o la sinceridad radical. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/pequenos-placeres"},
  openGraph:{images:["/conversation-classics/pequenos-placeres.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
