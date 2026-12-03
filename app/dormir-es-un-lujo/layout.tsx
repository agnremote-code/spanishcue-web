import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Dormir es un lujo · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Pantallas en la cama, siestas, madrugadores y trasnochadores, el cambio de hora y el negocio del sueño: das vuelta una carta y hablas de cómo descansas. Seis temas y treinta preguntas por nivel, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/dormir-es-un-lujo"},
  openGraph:{images:["/conversation-classics/dormir-es-un-lujo.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
