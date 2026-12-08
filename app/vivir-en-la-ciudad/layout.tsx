import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Vivir en la ciudad · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Tu barrio, tus vecinos, la soledad entre millones, el precio de vivir, el turismo y la ciudad del futuro: gira la ruleta y habla de la vida en la ciudad. Seis temas y treinta preguntas por nivel, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/vivir-en-la-ciudad"},
  openGraph:{images:["/conversation-classics/vivir-en-la-ciudad.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
