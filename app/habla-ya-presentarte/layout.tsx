import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Habla ya 1 · Presentarte · Español para viajeros y principiantes | SPANISHCUE",
  description:"Primera clase de la serie «Habla ya»: saludar, decir tu nombre, de dónde eres, tu edad con los números del 0 al 100, a qué te dedicas y por qué aprendes español. Frases listas, trampas típicas, práctica interactiva, roleplays y un desafío final de 60 segundos. Bilingüe y con PDF.",
  alternates:{canonical:"https://spanishcue.com/habla-ya-presentarte"},
  openGraph:{images:["/conversation-classics/habla-ya-presentarte.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
