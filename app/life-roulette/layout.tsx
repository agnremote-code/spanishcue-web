import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"La ruleta de tu vida · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Gira la ruleta y cae un tema de tu vida: hogar, infancia, amistades, salud, amor, identidad, memoria, azar. Seis temas y treinta preguntas abiertas por nivel, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/life-roulette"},
  openGraph:{images:["/conversation-classics/life-roulette.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
