import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Mi mascota manda · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Perros que duermen en tu cama, gatos con más seguidores que un cantante, perrhijos y leyes de bienestar animal: tiras el dado y hablas de los animales de tu vida. Seis temas y treinta preguntas por nivel, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/mi-mascota-manda"},
  openGraph:{images:["/conversation-classics/mi-mascota-manda.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
