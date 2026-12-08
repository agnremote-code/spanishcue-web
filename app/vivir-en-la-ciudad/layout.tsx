import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Vivir en la ciudad · Clase de conversación A0–C2 | SPANISHCUE",
  description:"La ciudad es solo la excusa: gira la ruleta y habla de mil temas de la vida, del barrio y las fiestas al dinero, la pareja o la justicia. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/vivir-en-la-ciudad"},
  openGraph:{images:["/conversation-classics/vivir-en-la-ciudad.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
