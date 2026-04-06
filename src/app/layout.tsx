import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://dentalsmile-monterrey.com"),
  title: {
    default: "Dental Smile Monterrey | Clínica Dental en Monterrey, NL",
    template: "%s | Dental Smile Monterrey",
  },
  description: "Clínica dental de confianza en Monterrey, Nuevo León. Ofrecemos servicios de ortodoncia, implantes dentales, blanqueamiento, limpieza dental y más. Agenda tu cita hoy.",
  keywords: ["dentista monterrey","clínica dental monterrey","ortodoncia monterrey","implantes dentales monterrey","blanqueamiento dental monterrey","dentista nuevo leon","limpieza dental monterrey","carillas dentales monterrey","dentista san pedro garza garcia","mejor dentista monterrey"],
  authors: [{ name: "Dental Smile Monterrey" }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://dentalsmile-monterrey.com",
    siteName: "Dental Smile Monterrey",
    title: "Dental Smile Monterrey | Tu Salud Dental en Buenas Manos",
    description: "Clínica dental moderna en Monterrey, NL. Ortodoncia, implantes, blanqueamiento y más.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Dental Smile Monterrey" }],
  },
  twitter: { card: "summary_large_image", title: "Dental Smile Monterrey", description: "Tu sonrisa en las mejores manos." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org","@type": "Dentist",
          name: "Dental Smile Monterrey",
          description: "Clínica dental en Monterrey, Nuevo León.",
          url: "https://dentalsmile-monterrey.com",
          telephone: "+52-81-1234-5678",
          address: { "@type": "PostalAddress", streetAddress: "Av. Constitución 123", addressLocality: "Monterrey", addressRegion: "Nuevo León", postalCode: "64000", addressCountry: "MX" },
          openingHoursSpecification: [
            { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "09:00", closes: "19:00" },
            { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "14:00" }
          ],
          priceRange: "$$"
        })}} />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
