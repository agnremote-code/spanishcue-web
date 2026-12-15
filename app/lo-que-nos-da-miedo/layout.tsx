import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Lo que nos da miedo · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Lo que nos da miedo es solo la excusa: gira la ruleta y habla de mil temas, del agua, la lluvia y los sábados a las bodas, las estafas, la inteligencia artificial, la vivienda, el humor negro o el orgullo. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/lo-que-nos-da-miedo"},
  openGraph:{images:["/conversation-classics/lo-que-nos-da-miedo.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
