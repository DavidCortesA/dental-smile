import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contacto y Citas",
  description: "Agenda tu cita en Dental Smile Monterrey. Llámanos al 81 1234 5678 o llena el formulario. Ubicados en Av. Constitución 123, Monterrey, NL.",
};
import ContactoPage from "./ContactoPage";
export default function Page() { return <ContactoPage />; }
