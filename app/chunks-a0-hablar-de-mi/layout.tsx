import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Chunks A0 · Para hablar de mí · Learn with Chunks: aprende español en bloques | SPANISHCUE",
  description:"Clase A0 de «Learn with Chunks»: 12 plantillas para presentarte (Me llamo…, Soy de…, Vivo en…, Tengo… años, Me encanta…). Método léxico con frases enormes, audio nativo, tu presentación y PDF.",
  alternates:{canonical:"https://spanishcue.com/chunks-a0-hablar-de-mi"},
  openGraph:{images:["/conversation-classics/chunks-a0-hablar-de-mi.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
