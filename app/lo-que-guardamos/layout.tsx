import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Lo que guardamos · Clase de conversación A0–C2 | SPANISHCUE",
  description:"Lo que guardamos es solo la excusa: abres una cápsula del tiempo y hablas de mil temas, del pan, las llaves y los domingos a las mudanzas, los celos, el teletrabajo, el perdón, la verdad o el poder. Seis temas distintos y treinta preguntas abiertas por nivel, de A0 a C2.",
  alternates:{canonical:"https://spanishcue.com/lo-que-guardamos"},
  openGraph:{images:["/conversation-classics/lo-que-guardamos.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
