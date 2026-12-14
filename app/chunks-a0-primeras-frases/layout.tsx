import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Chunks A0 · Primeras frases · Learn with Chunks: aprende español en bloques | SPANISHCUE",
  description:"Clase A0 de «Learn with Chunks»: los 12 bloques para sobrevivir en español desde cero (No entiendo, ¿Puede repetir?, Más despacio, por favor, ¿Cómo se dice…?, ¿Dónde está…?). Método léxico con frases enormes, audio nativo, tu propia frase y PDF.",
  alternates:{canonical:"https://spanishcue.com/chunks-a0-primeras-frases"},
  openGraph:{images:["/conversation-classics/chunks-a0-primeras-frases.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
