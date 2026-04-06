import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Servicios Dentales",
  description: "Conoce todos los servicios dentales que ofrecemos en Dental Smile Monterrey: ortodoncia, implantes, blanqueamiento, limpiezas, carillas y más.",
};
import ServiciosPage from "./ServiciosPage";
export default function Page() { return <ServiciosPage />; }
