"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GraduationCap, Heart, Microscope } from "lucide-react";

const team = [
  { name: "Dr. Alejandro López", role: "Director y Cirujano Maxilofacial", specialty: "Implantes y Cirugía", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80", cedula: "Céd. 2345678", years: "15 años de experiencia" },
  { name: "Dra. Valeria Morales", role: "Ortodoncista Certificada", specialty: "Ortodoncia e Invisalign", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80", cedula: "Céd. 3456789", years: "10 años de experiencia" },
  { name: "Dr. Rodrigo Garza", role: "Endodoncista", specialty: "Tratamiento de Conductos", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80", cedula: "Céd. 4567890", years: "12 años de experiencia" },
  { name: "Dra. Camila Pérez", role: "Especialista en Estética", specialty: "Carillas y Diseño de Sonrisa", img: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&q=80", cedula: "Céd. 5678901", years: "8 años de experiencia" },
];

const values = [
  { icon: Heart, title: "Empatía", desc: "Entendemos las preocupaciones de nuestros pacientes y trabajamos para hacer cada visita lo más cómoda posible." },
  { icon: GraduationCap, title: "Formación continua", desc: "Nuestro equipo se actualiza constantemente con los últimos avances en odontología nacional e internacional." },
  { icon: Microscope, title: "Tecnología de punta", desc: "Invertimos en los mejores equipos: escáner intraoral 3D, radiografía digital y sistema CAD/CAM." },
];

const timeline = [
  { year: "2012", event: "Apertura de la clínica en el centro de Monterrey con 2 consultorios." },
  { year: "2015", event: "Incorporamos tecnología de implantes de última generación y nuestro equipo creció a 5 especialistas." },
  { year: "2018", event: "Nos certificamos como Centro Invisalign Premier y abrimos el área de Diseño de Sonrisa." },
  { year: "2021", event: "Inauguramos nuevas instalaciones con 8 consultorios, CBCT 3D y área de esterilización certificada." },
  { year: "2024", event: "Recibimos el Premio a la Calidad Dental Regiomontana y superamos los 3,500 pacientes atendidos." },
];

export default function SobreNosotrosPage() {
  return (
    <>
      {/* HERO */}
      <section style={{ paddingTop: "140px", paddingBottom: "0", backgroundColor: "var(--charcoal)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: "50%", height: "100%", opacity: 0.15 }}>
          <Image src="https://images.unsplash.com/photo-1629909615184-74f495363b67?w=900&q=80" alt="" fill style={{ objectFit: "cover" }} />
        </div>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 80px", position: "relative", zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span style={{ fontSize: "11px", fontWeight: 500, color: "var(--sage-light)", letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: "16px" }}>Quiénes somos</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px, 6vw, 80px)", fontWeight: 400, color: "white", maxWidth: "680px", marginBottom: "24px" }}>
              Un equipo que se preocupa por tu sonrisa
            </h1>
            <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.65)", lineHeight: "1.8", maxWidth: "540px" }}>
              Desde 2012, hemos construido una clínica donde la calidad clínica y el trato humano van de la mano. Somos regiomontanos comprometidos con la salud dental de Monterrey.
            </p>
          </motion.div>
        </div>
        <div style={{ height: "80px", backgroundColor: "var(--ivory)", borderRadius: "40px 40px 0 0", marginTop: "-1px" }} />
      </section>

      {/* VALUES */}
      <section style={{ padding: "80px 24px", backgroundColor: "var(--ivory)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "56px" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 400, color: "var(--charcoal)" }}>Nuestros valores</h2>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ padding: "40px 32px", backgroundColor: "white", border: "1px solid var(--border-soft)", borderRadius: "var(--radius-md)" }}>
                <div style={{ width: "52px", height: "52px", borderRadius: "var(--radius)", backgroundColor: "var(--sage-pale)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                  <v.icon size={22} style={{ color: "var(--sage)" }} />
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "26px", fontWeight: 400, color: "var(--charcoal)", marginBottom: "12px" }}>{v.title}</h3>
                <p style={{ fontSize: "14px", color: "var(--stone)", lineHeight: "1.7" }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section style={{ padding: "80px 24px", backgroundColor: "var(--cream)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: "56px" }}>
            <span style={{ fontSize: "11px", fontWeight: 500, color: "var(--sage)", letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: "16px" }}>Nuestros especialistas</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 400, color: "var(--charcoal)" }}>El equipo detrás de tu sonrisa</h2>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
            {team.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ backgroundColor: "white", borderRadius: "var(--radius-md)", overflow: "hidden", border: "1px solid var(--border-soft)" }}>
                <div style={{ position: "relative", height: "280px" }}>
                  <Image src={m.img} alt={m.name} fill style={{ objectFit: "cover", objectPosition: "top" }} />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(28,28,30,0.7) 0%, transparent 100%)", padding: "24px 20px 16px" }}>
                    <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.75)", letterSpacing: "0.1em" }}>{m.specialty}</span>
                  </div>
                </div>
                <div style={{ padding: "24px" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 400, color: "var(--charcoal)", marginBottom: "4px" }}>{m.name}</h3>
                  <p style={{ fontSize: "13px", color: "var(--sage)", marginBottom: "12px", fontWeight: 500 }}>{m.role}</p>
                  <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                    <span style={{ fontSize: "11px", color: "var(--stone-light)", backgroundColor: "var(--cream)", padding: "4px 10px", borderRadius: "20px" }}>{m.cedula}</span>
                    <span style={{ fontSize: "11px", color: "var(--stone-light)", backgroundColor: "var(--cream)", padding: "4px 10px", borderRadius: "20px" }}>{m.years}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section style={{ padding: "80px 24px", backgroundColor: "var(--ivory)" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "56px" }}>
            <span style={{ fontSize: "11px", fontWeight: 500, color: "var(--sage)", letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: "16px" }}>Nuestra historia</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 400, color: "var(--charcoal)" }}>12 años construyendo confianza</h2>
          </motion.div>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: "1px", backgroundColor: "var(--border)", transform: "translateX(-50%)" }} />
            {timeline.map((t, i) => (
              <motion.div key={t.year} initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ display: "flex", justifyContent: i % 2 === 0 ? "flex-start" : "flex-end", marginBottom: "48px", position: "relative" }}>
                <div style={{ position: "absolute", left: "50%", top: "20px", width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "var(--sage)", transform: "translateX(-50%)", border: "2px solid var(--ivory)" }} />
                <div style={{ width: "45%", padding: "24px", backgroundColor: "white", border: "1px solid var(--border-soft)", borderRadius: "var(--radius-md)" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "28px", fontWeight: 400, color: "var(--sage)", marginBottom: "8px" }}>{t.year}</div>
                  <p style={{ fontSize: "14px", color: "var(--stone)", lineHeight: "1.65" }}>{t.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 24px", backgroundColor: "var(--sage-pale)", borderTop: "1px solid var(--border)" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 400, color: "var(--charcoal)", marginBottom: "16px" }}>¿Listo para conocernos?</h2>
          <p style={{ fontSize: "15px", color: "var(--stone)", lineHeight: "1.75", marginBottom: "32px" }}>Agenda tu primera visita y déjate atender por un equipo que genuinamente se preocupa por tu salud.</p>
          <Link href="/contacto" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "var(--sage)", color: "white", padding: "15px 32px", borderRadius: "var(--radius)", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>
            Agendar cita <ArrowRight size={15} />
          </Link>
        </motion.div>
      </section>
    </>
  );
}
