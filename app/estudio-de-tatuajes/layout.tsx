import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"Tinta Brava: el estudio de tatuajes · Clase 3D de conversación y comprensión auditiva A0–C2 | SPANISHCUE",
  description:"Un sábado en la recepción de un estudio de tatuajes de una gran ciudad, en 3D. De las once de la mañana a las once de la noche entran dieciocho clientes con una historia: una abuela que cumple ochenta, un marinero con nueve puertos en el brazo, una cirujana que se marea con las agujas. Describir el cuerpo y los gustos, aconsejar, recordar, decidir y debatir sobre identidad y permanencia. Una escucha en cada círculo con voces de distintos países. Siete niveles, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/estudio-de-tatuajes"},
  openGraph:{images:["/estudio-de-tatuajes/portada.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
