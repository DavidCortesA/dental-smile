"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

const services = [
  {
    id: "ortodoncia",
    title: "Ortodoncia",
    subtitle: "Brackets e Invisalign",
    desc: "Corregimos la posición de tus dientes y mordida usando tecnología de vanguardia. Ofrecemos brackets metálicos, cerámicos y alineadores invisibles Invisalign para adultos y niños.",
    img: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=85",
    benefits: ["Brackets metálicos y cerámicos", "Invisalign certificado", "Tratamiento para todas las edades", "Seguimiento mensual personalizado"],
    duration: "12–24 meses",
    price: "Desde $8,500 MXN",
  },
  {
    id: "implantes",
    title: "Implantes Dentales",
    subtitle: "Solución permanente",
    desc: "Los implantes dentales son la solución más efectiva y duradera para reponer dientes perdidos. Utilizamos implantes de titanio de grado médico con garantía de por vida.",
    img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=85",
    benefits: ["Titanio de grado médico", "Garantía de por vida", "Proceso en 2 etapas", "Corona de porcelana incluida"],
    duration: "3–6 meses",
    price: "Desde $18,000 MXN",
  },
  {
    id: "blanqueamiento",
    title: "Blanqueamiento Dental",
    subtitle: "Hasta 8 tonos más blanco",
    desc: "Nuestro blanqueamiento profesional en consultorio usa tecnología LED con gel de alta concentración para resultados visibles desde la primera sesión.",
    img: "https://images.unsplash.com/photo-1664529845843-b4192b8246fa?q=80&w=1217&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    benefits: ["Resultados desde la 1ª sesión", "Sistema LED profesional", "Sin sensibilidad excesiva", "Dura hasta 2 años"],
    duration: "1–2 horas",
    price: "Desde $3,200 MXN",
  },
  {
    id: "carillas",
    title: "Carillas de Porcelana",
    subtitle: "Diseño de sonrisa",
    desc: "Las carillas de porcelana son láminas ultrafinas que se adhieren a la superficie de tus dientes para corregir forma, color y tamaño. El tratamiento estrella del diseño de sonrisa.",
    img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=85",
    benefits: ["Diseño personalizado", "Porcelana de alta calidad", "Mínima preparación dental", "Resultado natural e inmediato"],
    duration: "2–3 semanas",
    price: "Desde $6,500 MXN/pieza",
  },
  {
    id: "limpiezas",
    title: "Limpieza Dental",
    subtitle: "Profilaxis y tartrectomía",
    desc: "La limpieza dental profesional elimina sarro y placa bacteriana que el cepillado diario no puede retirar. Esencial para prevenir caries y enfermedad de las encías.",
    img: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=85",
    benefits: ["Ultrasonido de última generación", "Pulido dental incluido", "Aplicación de flúor", "Revisión completa incluida"],
    duration: "45–60 min",
    price: "Desde $800 MXN",
  },
  {
    id: "endodoncia",
    title: "Endodoncia",
    subtitle: "Tratamiento de conductos",
    desc: "Salvamos tus dientes naturales. El tratamiento de conductos elimina la infección del interior del diente de forma segura y prácticamente sin dolor con anestesia moderna.",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=85",
    benefits: ["Técnica sin dolor", "Microscopio dental", "1–2 sesiones", "Corona de protección incluida"],
    duration: "1–2 sesiones",
    price: "Desde $4,500 MXN",
  },
];

export default function ServiciosPage() {
  return (
    <>
      {/* HERO */}
      <section style={{ paddingTop: "140px", paddingBottom: "80px", paddingLeft: "24px", paddingRight: "24px", backgroundColor: "var(--cream)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span style={{ fontSize: "11px", fontWeight: 500, color: "var(--sage)", letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: "16px" }}>Nuestros servicios</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px, 6vw, 80px)", fontWeight: 400, color: "var(--charcoal)", maxWidth: "700px", marginBottom: "24px" }}>
              Todo lo que tu sonrisa necesita
            </h1>
            <p style={{ fontSize: "16px", color: "var(--stone)", lineHeight: "1.75", maxWidth: "560px" }}>
              Desde revisiones preventivas hasta transformaciones completas. Nuestro equipo de especialistas está listo para crear el plan de tratamiento perfecto para ti.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES LIST */}
      <section style={{ padding: "80px 24px", backgroundColor: "var(--ivory)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "64px" }}>
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              id={s.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "48px",
                alignItems: "center",
                padding: "48px",
                backgroundColor: "white",
                borderRadius: "var(--radius-lg)",
                border: "1px solid var(--border-soft)",
              }}
            >
              <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
                <span style={{ fontSize: "11px", fontWeight: 500, color: "var(--sage)", letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>{s.subtitle}</span>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 3.5vw, 48px)", fontWeight: 400, color: "var(--charcoal)", marginBottom: "16px" }}>{s.title}</h2>
                <p style={{ fontSize: "15px", color: "var(--stone)", lineHeight: "1.75", marginBottom: "28px" }}>{s.desc}</p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", marginBottom: "32px" }}>
                  {s.benefits.map(b => (
                    <li key={b} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", color: "var(--charcoal-soft)" }}>
                      <span style={{ width: "20px", height: "20px", borderRadius: "50%", backgroundColor: "var(--sage-pale)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Check size={11} style={{ color: "var(--sage)" }} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <div style={{ display: "flex", gap: "24px", marginBottom: "28px", flexWrap: "wrap" }}>
                  <div>
                    <div style={{ fontSize: "11px", color: "var(--stone-light)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "4px" }}>Duración</div>
                    <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--charcoal)" }}>{s.duration}</div>
                  </div>
                  <div style={{ width: "1px", backgroundColor: "var(--border)" }} />
                  <div>
                    <div style={{ fontSize: "11px", color: "var(--stone-light)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "4px" }}>Inversión</div>
                    <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--sage)" }}>{s.price}</div>
                  </div>
                </div>
                <Link href="/contacto" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "var(--sage)", color: "white", padding: "13px 26px", borderRadius: "var(--radius)", fontSize: "14px", fontWeight: 500, textDecoration: "none" }}>
                  Agendar consulta <ArrowRight size={14} />
                </Link>
              </div>
              <div style={{ position: "relative", height: "380px", borderRadius: "var(--radius-md)", overflow: "hidden", order: i % 2 === 0 ? 1 : 0 }}>
                <Image src={s.img} alt={s.title} fill style={{ objectFit: "cover" }} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 24px", backgroundColor: "var(--sage-pale)", borderTop: "1px solid var(--border)" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 400, color: "var(--charcoal)", marginBottom: "16px" }}>¿No sabes por dónde empezar?</h2>
          <p style={{ fontSize: "15px", color: "var(--stone)", lineHeight: "1.75", marginBottom: "32px" }}>Agenda una consulta de valoración sin costo. Te haremos un diagnóstico completo y te explicaremos las opciones que mejor se adaptan a tu caso.</p>
          <Link href="/contacto" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "var(--sage)", color: "white", padding: "15px 32px", borderRadius: "var(--radius)", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>
            Consulta gratuita <ArrowRight size={15} />
          </Link>
        </motion.div>
      </section>
    </>
  );
}
