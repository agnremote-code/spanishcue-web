import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Chunks 3 · Combinaciones que suenan nativas · Learn with Chunks: colocaciones en español | SPANISHCUE",
  description:"Tercera clase de «Learn with Chunks»: 12 parejas fijas de verbo y palabra que el inglés traduce mal (tomar una decisión, tener razón, darse cuenta, pasarlo bien, prestar atención). Audio nativo y PDF.",
  alternates:{canonical:"https://spanishcue.com/chunks-combinaciones-nativas"},
  openGraph:{images:["/conversation-classics/chunks-combinaciones-nativas.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
