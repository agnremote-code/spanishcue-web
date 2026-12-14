import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Habla ya 3 · Moverte por la ciudad · Español real para viajeros | SPANISHCUE",
  description:"Tercera clase de la serie «Habla ya» (Supervivencia · Intensivo): pedir direcciones y entender la respuesta, izquierda y derecha, cuadras y minutos, metro, autobús, boletos, taxi y apps, y qué decir cuando te pierdes. Paso a paso, diálogos reales, ruleta de preguntas, roleplays y desafío final. Bilingüe y con PDF.",
  alternates:{canonical:"https://spanishcue.com/habla-ya-ciudad"},
  openGraph:{images:["/conversation-classics/habla-ya-ciudad.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
