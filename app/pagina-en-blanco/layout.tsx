import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Página en blanco · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Página en blanco es solo la excusa: arrancas una hoja del calendario y hablas de mil temas, de las sopas, los taxis y el frío a las contraseñas, la mentira, los atajos, la vocación, el asombro o la tecnocracia. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/pagina-en-blanco"},
  openGraph:{images:["/conversation-classics/pagina-en-blanco.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
