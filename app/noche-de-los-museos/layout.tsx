import type {Metadata} from "next";
import type {ReactNode} from "react";

export const metadata:Metadata={
  title:"La Noche de los Museos · Clase 3D de conversación y comprensión auditiva A0–C2 | SPANISHCUE",
  description:"Una noche de noviembre en el Museo de Valdelira, en 3D, abierto y gratis de las ocho de la tarde a las tres de la mañana. Guías la noche junto a la conservadora jefa: un retrato que es la bisabuela de un visitante, un cuadro colgado al revés desde hace treinta y seis años, una carta escondida en una caja de música y dos anillos a medianoche en la azotea. Dieciocho escenas con humor y emoción, diecisiete personas con su propia historia y una escucha en cada círculo con voces de diecinueve países. Siete niveles, de A0 bilingüe a C2.",
  alternates:{canonical:"https://spanishcue.com/noche-de-los-museos"},
  openGraph:{images:["/noche-de-los-museos/portada.webp"]},
};

export default function Layout({children}:{children:ReactNode}){return children;}
