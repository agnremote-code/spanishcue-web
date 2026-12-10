import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Chunks 2 · Para hablar de ti · Learn with Chunks: frases-plantilla en español | SPANISHCUE",
  description:"Segunda clase de «Learn with Chunks»: 12 frases-plantilla para contar tu vida en español (Tengo ganas de…, Suelo…, Me cuesta…, Echo de menos…, Acabo de…). Cambias el final y la frase es tuya. Audio nativo y PDF.",
  alternates:{canonical:"https://spanishcue.com/chunks-hablar-de-ti"},
  openGraph:{images:["/conversation-classics/chunks-hablar-de-ti.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
