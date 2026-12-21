import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Sábado en el mercado · Clase 3D de conversación y comprensión auditiva A0–C2 | SPANISHCUE",
  description:"Un sábado por la mañana en el Mercado Central de Almadena, en 3D, el día de su 120 aniversario, de las seis y media a las dos de la tarde. Ayudas a la administradora: un reloj que adelanta siete minutos, un pescadero que nunca ha probado el pescado, un perro que desayuna catorce veces, dos fruteros rivales y la jubilación del carnicero. Dieciocho escenas con humor y emoción, diecisiete personas con su propia historia y una escucha en cada círculo con voces de muchos países. Siete niveles, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/sabado-en-el-mercado"},
  openGraph:{images:["/sabado-en-el-mercado/portada.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
