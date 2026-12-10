import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Chunks 1 · Para charlar · Learn with Chunks: aprende español en bloques | SPANISHCUE",
  description:"Primera clase de «Learn with Chunks»: los 12 bloques fijos para empezar, seguir y cerrar una charla en español (¿Qué tal todo?, ¡No me digas!, Por cierto…, No pasa nada). Método léxico: escucha, fíjate, repite, arma, recuerda y úsalo. Audio nativo y PDF.",
  alternates:{canonical:"https://spanishcue.com/chunks-para-charlar"},
  openGraph:{images:["/conversation-classics/chunks-para-charlar.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
