import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"La vendimia · Clase 3D de conversación y comprensión auditiva A0–C2 | SPANISHCUE",
  description:"El último día de la vendimia en una bodega familiar, en 3D, con una tormenta que llega a las ocho de la tarde. Don Fermín no quiere jubilarse, su hija Inés tiene un contrato de venta en la mesa y hay que meter toda la uva en el lagar antes de la lluvia. Dieciocho escenas con humor y emoción, diecisiete personas con su propia historia y una escucha en cada círculo con voces de distintos países. Siete niveles, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/la-vendimia"},
  openGraph:{images:["/la-vendimia/portada.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
