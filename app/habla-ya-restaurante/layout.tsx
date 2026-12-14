import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Habla ya 2 · En el restaurante · Español real para viajeros | SPANISHCUE",
  description:"Segunda clase de la serie «Habla ya» (Supervivencia · Intensivo): pedir mesa, llamar al mesero, pedir bebida y comida como se habla de verdad en España, México y Colombia, alergias y cambios, quejas, precios hasta 1000, pagar y propina. Diálogos reales, ruleta de frases del mesero, roleplays y desafío final. Bilingüe y con PDF.",
  alternates:{canonical:"https://spanishcue.com/habla-ya-restaurante"},
  openGraph:{images:["/conversation-classics/habla-ya-restaurante.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
