import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Sobre Nosotros",
  description: "Conoce al equipo de Dental Smile Monterrey. Más de 12 años de experiencia, 8 especialistas y una pasión genuina por transformar sonrisas en Monterrey, NL.",
};
import SobreNosotrosPage from "./SobreNosotrosPage";
export default function Page() { return <SobreNosotrosPage />; }
