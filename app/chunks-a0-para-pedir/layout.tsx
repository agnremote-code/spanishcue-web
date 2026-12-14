import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Chunks A0 · Para pedir · Learn with Chunks: aprende español en bloques | SPANISHCUE",
  description:"Clase A0 de «Learn with Chunks»: los 12 bloques para pedir en un café, una tienda o un restaurante (¿Me da…?, ¿Cuánto cuesta?, Sin…, Para llevar, La cuenta, por favor). Método léxico con frases enormes, audio nativo y PDF.",
  alternates:{canonical:"https://spanishcue.com/chunks-a0-para-pedir"},
  openGraph:{images:["/conversation-classics/chunks-a0-para-pedir.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
