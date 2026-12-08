import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Preguntas que dan ganas de hablar · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Tiras el dado y sale un tema: tu gente, tus recuerdos, tus decisiones, el dinero, el futuro. Seis temas y treinta preguntas abiertas por nivel, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/advanced-conversation"},
  openGraph:{images:["/conversation-classics/advanced-conversation.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
