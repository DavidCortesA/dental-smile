"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, ArrowRight, Shield, Clock, Award, Users, ChevronRight, Phone } from "lucide-react";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const services = [
  { title: "Ortodoncia", desc: "Brackets metálicos, cerámicos y alineadores invisibles para una sonrisa perfecta.", img: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&q=80" },
  { title: "Implantes Dentales", desc: "Solución permanente de alta calidad para dientes perdidos, con titanio de grado médico.", img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80" },
  { title: "Blanqueamiento", desc: "Tratamientos profesionales en consultorio para una sonrisa hasta 8 tonos más blanca.", img: "https://images.unsplash.com/photo-1664529845843-b4192b8246fa?q=80&w=1217&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
];

const testimonials = [
  { name: "Fernanda Gutiérrez", role: "Paciente desde 2021", rating: 5, text: "La mejor clínica dental en la que he estado. El Dr. López es increíblemente profesional y te explica todo paso a paso. Mis carillas quedaron perfectas.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" },
  { name: "Carlos Mendoza", role: "Paciente desde 2022", rating: 5, text: "Me pusieron implantes dentales y el proceso fue mucho más cómodo de lo que esperaba. El equipo es muy humano y atento. Totalmente recomendado.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
  { name: "Sofía Ramírez", role: "Paciente desde 2023", rating: 5, text: "Venía con miedo al dentista y aquí me hicieron sentir muy cómoda. La limpieza y el blanqueamiento quedaron excelentes. Definitivamente regresaré.", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" },
  { name: "Miguel Torres", role: "Paciente desde 2020", rating: 5, text: "Llevo 4 años siendo paciente y la calidad siempre es consistente. Las instalaciones son muy modernas y limpias. El mejor dentista de Monterrey.", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" },
];

const stats = [
  { value: "12+", label: "Años de experiencia" },
  { value: "3,500+", label: "Pacientes atendidos" },
  { value: "98%", label: "Satisfacción" },
  { value: "15", label: "Especialidades" },
];

export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <>
      {/* HERO */}
      <section ref={heroRef} style={{ minHeight: "100vh", position: "relative", overflow: "hidden", display: "flex", alignItems: "center" }}>
        <motion.div style={{ y: heroY, position: "absolute", inset: 0, zIndex: 0 }}>
          <Image src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1600&q=90" alt="Clínica Dental Monterrey" fill priority style={{ objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(28,28,30,0.75) 0%, rgba(28,28,30,0.35) 60%, transparent 100%)" }} />
        </motion.div>
        <motion.div style={{ opacity: heroOpacity, position: "relative", zIndex: 1, maxWidth: "1200px", margin: "0 auto", padding: "140px 24px 80px", width: "100%" }}>
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeUp}>
              <span style={{ display: "inline-block", fontFamily: "var(--font-body)", fontSize: "11px", fontWeight: 500, color: "var(--sage-light)", letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "24px", borderBottom: "1px solid var(--sage-light)", paddingBottom: "8px" }}>Clínica Dental · Monterrey, NL</span>
            </motion.div>
            <motion.h1 variants={fadeUp} style={{ fontFamily: "var(--font-display)", fontSize: "clamp(52px, 7vw, 96px)", fontWeight: 400, color: "white", lineHeight: 1.02, marginBottom: "28px", maxWidth: "700px" }}>
              Tu sonrisa,<br /><em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>nuestra pasión</em>
            </motion.h1>
            <motion.p variants={fadeUp} style={{ fontFamily: "var(--font-body)", fontSize: "17px", fontWeight: 300, color: "rgba(255,255,255,0.8)", maxWidth: "480px", lineHeight: "1.75", marginBottom: "40px" }}>
              Más de 12 años cuidando la salud dental de familias regiomontanas. Tecnología de punta, trato humano y resultados que transforman vidas.
            </motion.p>
            <motion.div variants={fadeUp} style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <Link href="/contacto" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "var(--sage)", color: "white", padding: "16px 32px", borderRadius: "var(--radius)", fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>
                Agendar Cita Gratis <ArrowRight size={16} />
              </Link>
              <Link href="/servicios" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "rgba(255,255,255,0.1)", color: "white", padding: "16px 32px", borderRadius: "var(--radius)", fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 400, textDecoration: "none", border: "1px solid rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}>
                Ver Servicios
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} style={{ position: "absolute", bottom: "40px", right: "40px", zIndex: 1, display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-end" }}>
          {[{ icon: Shield, text: "SSA Certificado" }, { icon: Award, text: "Premio Calidad 2024" }].map(({ icon: Icon, text }) => (
            <div key={text} style={{ display: "flex", alignItems: "center", gap: "8px", backgroundColor: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "var(--radius)", padding: "8px 14px", color: "white", fontSize: "12px" }}>
              <Icon size={12} style={{ color: "var(--gold-light)" }} />{text}
            </div>
          ))}
        </motion.div>
      </section>

      {/* STATS */}
      <section style={{ backgroundColor: "var(--sage)", padding: "56px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "32px" }}>
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "52px", fontWeight: 300, color: "white", lineHeight: 1, marginBottom: "8px" }}>{s.value}</div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "rgba(255,255,255,0.7)", letterSpacing: "0.04em" }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding: "96px 24px", backgroundColor: "var(--ivory)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: "64px" }}>
            <span style={{ fontSize: "11px", fontWeight: 500, color: "var(--sage)", letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: "16px" }}>Lo que ofrecemos</span>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 400, color: "var(--charcoal)", maxWidth: "480px" }}>Servicios que transforman sonrisas</h2>
              <Link href="/servicios" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--sage)", textDecoration: "none", fontSize: "14px", fontWeight: 500, borderBottom: "1px solid var(--sage)", paddingBottom: "2px" }}>Ver todos <ChevronRight size={14} /></Link>
            </div>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
            {services.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} whileHover={{ y: -6 }} style={{ backgroundColor: "white", borderRadius: "var(--radius-md)", overflow: "hidden", border: "1px solid var(--border-soft)" }}>
                <div style={{ position: "relative", height: "220px" }}>
                  <Image src={s.img} alt={s.title} fill style={{ objectFit: "cover" }} />
                </div>
                <div style={{ padding: "28px" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "26px", fontWeight: 400, color: "var(--charcoal)", marginBottom: "10px" }}>{s.title}</h3>
                  <p style={{ fontSize: "14px", color: "var(--stone)", lineHeight: "1.65", marginBottom: "20px" }}>{s.desc}</p>
                  <Link href="/servicios" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--sage)", textDecoration: "none", fontSize: "13px", fontWeight: 500 }}>Más información <ArrowRight size={13} /></Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section style={{ padding: "96px 24px", backgroundColor: "var(--cream)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "80px", alignItems: "center" }}>
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <span style={{ fontSize: "11px", fontWeight: 500, color: "var(--sage)", letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: "16px" }}>¿Por qué elegirnos?</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 52px)", fontWeight: 400, color: "var(--charcoal)", marginBottom: "24px" }}>Cuidado dental con <em style={{ fontStyle: "italic" }}>calidez humana</em></h2>
            <p style={{ fontSize: "15px", color: "var(--stone)", lineHeight: "1.75", marginBottom: "36px" }}>En Dental Smile Monterrey combinamos la más alta tecnología dental con un trato cálido y personalizado. Entendemos que visitar al dentista puede ser estresante, por eso creamos un ambiente de confianza desde tu primera visita.</p>
            {[{ icon: Shield, title: "Higiene y seguridad", desc: "Protocolos de esterilización certificados por la SSA." }, { icon: Users, title: "Equipo especializado", desc: "Más de 8 especialistas con posgrado en sus áreas." }, { icon: Clock, title: "Horarios flexibles", desc: "Abiertos de lunes a sábado para tu comodidad." }].map(({ icon: Icon, title, desc }) => (
              <div key={title} style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "var(--radius)", backgroundColor: "var(--sage-pale)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={18} style={{ color: "var(--sage)" }} />
                </div>
                <div>
                  <div style={{ fontWeight: 500, color: "var(--charcoal)", marginBottom: "4px", fontSize: "15px" }}>{title}</div>
                  <div style={{ fontSize: "13px", color: "var(--stone)", lineHeight: "1.6" }}>{desc}</div>
                </div>
              </div>
            ))}
            <Link href="/sobre-nosotros" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "var(--charcoal)", color: "white", padding: "14px 28px", borderRadius: "var(--radius)", fontSize: "14px", fontWeight: 500, textDecoration: "none", marginTop: "8px" }}>
              Conocer al equipo <ArrowRight size={14} />
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} style={{ position: "relative", minHeight: "520px", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
            <Image src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&q=85" alt="Dentista en Monterrey" fill style={{ objectFit: "cover" }} />
            <div style={{ position: "absolute", bottom: "24px", left: "24px", right: "24px", backgroundColor: "rgba(28,28,30,0.85)", backdropFilter: "blur(8px)", borderRadius: "var(--radius-md)", padding: "20px 24px", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "6px" }}>
                {[1,2,3,4,5].map(s => <Star key={s} size={13} fill="var(--gold)" style={{ color: "var(--gold)" }} />)}
                <span style={{ fontSize: "13px", color: "white", marginLeft: "8px", fontWeight: 500 }}>4.9/5</span>
              </div>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)", lineHeight: "1.5" }}>Basado en más de 420 reseñas verificadas de Google</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "96px 24px", backgroundColor: "var(--ivory)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "64px" }}>
            <span style={{ fontSize: "11px", fontWeight: 500, color: "var(--sage)", letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: "16px" }}>Testimonios</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 400, color: "var(--charcoal)" }}>Lo que dicen nuestros pacientes</h2>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: "24px" }}>
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ backgroundColor: "white", border: "1px solid var(--border-soft)", borderRadius: "var(--radius-md)", padding: "32px" }}>
                <div style={{ display: "flex", gap: "2px", marginBottom: "20px" }}>
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={13} fill="var(--gold)" style={{ color: "var(--gold)" }} />)}
                </div>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 300, color: "var(--charcoal-soft)", lineHeight: "1.7", marginBottom: "24px", fontStyle: "italic" }}>&ldquo;{t.text}&rdquo;</p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "50%", overflow: "hidden", flexShrink: 0, position: "relative" }}>
                    <Image src={t.avatar} alt={t.name} fill style={{ objectFit: "cover" }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: "14px", color: "var(--charcoal)" }}>{t.name}</div>
                    <div style={{ fontSize: "12px", color: "var(--stone-light)" }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 24px", background: "linear-gradient(135deg, var(--charcoal) 0%, var(--charcoal-soft) 100%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "400px", height: "400px", borderRadius: "50%", backgroundColor: "rgba(92,122,110,0.12)", pointerEvents: "none" }} />
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 400, color: "white", marginBottom: "20px" }}>¿Listo para transformar tu sonrisa?</h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.7)", marginBottom: "40px", lineHeight: "1.7" }}>Agenda tu primera consulta de valoración sin costo. Nuestro equipo te dará un plan personalizado.</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contacto" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "var(--sage)", color: "white", padding: "16px 36px", borderRadius: "var(--radius)", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>
              Agendar ahora <ArrowRight size={16} />
            </Link>
            <a href="tel:+528112345678" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "transparent", color: "white", padding: "16px 36px", borderRadius: "var(--radius)", fontSize: "15px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.25)" }}>
              <Phone size={15} /> 81 1234 5678
            </a>
          </div>
        </motion.div>
      </section>
    </>
  );
}
