"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Phone, MapPin, Clock, Mail, Send, CheckCircle2 } from "lucide-react";

const services = ["Ortodoncia", "Implantes Dentales", "Blanqueamiento", "Carillas", "Limpieza Dental", "Endodoncia", "Urgencia Dental", "Primera consulta / Valoración"];
const times = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"];

export default function ContactoPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ nombre: "", telefono: "", email: "", servicio: "", horario: "", mensaje: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    fontFamily: "var(--font-body)",
    fontSize: "14px",
    color: "var(--charcoal)",
    backgroundColor: "white",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    display: "block",
    fontSize: "12px",
    fontWeight: 500,
    color: "var(--stone)",
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
    marginBottom: "8px",
  };

  return (
    <>
      {/* HERO */}
      <section style={{ paddingTop: "140px", paddingBottom: "80px", paddingLeft: "24px", paddingRight: "24px", backgroundColor: "var(--cream)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span style={{ fontSize: "11px", fontWeight: 500, color: "var(--sage)", letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: "16px" }}>Agenda tu cita</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px, 6vw, 72px)", fontWeight: 400, color: "var(--charcoal)", maxWidth: "600px", marginBottom: "20px" }}>
              Hablemos de tu sonrisa
            </h1>
            <p style={{ fontSize: "16px", color: "var(--stone)", lineHeight: "1.75", maxWidth: "500px" }}>
              La primera consulta de valoración es sin costo. Cuéntanos tu caso y te contactaremos en menos de 2 horas en horario de atención.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTENT */}
      <section style={{ padding: "80px 24px", backgroundColor: "var(--ivory)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "64px" }}>
          
          {/* CONTACT INFO */}
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "32px", fontWeight: 400, color: "var(--charcoal)", marginBottom: "32px" }}>Información de contacto</h2>
            
            {[
              { icon: Phone, label: "Teléfono", value: "81 1234 5678", href: "tel:+528112345678" },
              { icon: Mail, label: "Correo electrónico", value: "hola@dentalsmile-mty.com", href: "mailto:hola@dentalsmile-mty.com" },
              { icon: MapPin, label: "Dirección", value: "Av. Constitución 123, Centro\nMonterrey, NL 64000", href: "https://maps.google.com" },
              { icon: Clock, label: "Horarios", value: "Lun – Vie: 9:00 – 19:00\nSábado: 9:00 – 14:00\nDomingo: Cerrado", href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} style={{ display: "flex", gap: "16px", marginBottom: "28px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "var(--radius)", backgroundColor: "var(--sage-pale)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={18} style={{ color: "var(--sage)" }} />
                </div>
                <div>
                  <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--stone-light)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "6px" }}>{label}</div>
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} style={{ fontSize: "15px", color: "var(--charcoal)", textDecoration: "none", lineHeight: "1.6", whiteSpace: "pre-line", display: "block" }}>{value}</a>
                  ) : (
                    <p style={{ fontSize: "15px", color: "var(--charcoal)", lineHeight: "1.6", whiteSpace: "pre-line" }}>{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* MAP embed placeholder */}
            <div style={{ marginTop: "32px", borderRadius: "var(--radius-md)", overflow: "hidden", border: "1px solid var(--border)", height: "240px", position: "relative", backgroundColor: "var(--cream)" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3596.0!2d-100.3161!3d25.6866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sDental+Smile+Monterrey!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx"
                width="100%"
                height="240"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Ubicación Dental Smile Monterrey"
              />
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/528112345678?text=Hola,%20me%20gustaría%20agendar%20una%20cita"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "24px", padding: "16px 20px", backgroundColor: "#25D366", borderRadius: "var(--radius)", textDecoration: "none", color: "white" }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <div>
                <div style={{ fontSize: "14px", fontWeight: 600 }}>Escríbenos por WhatsApp</div>
                <div style={{ fontSize: "12px", opacity: 0.85 }}>Respuesta inmediata</div>
              </div>
            </a>
          </motion.div>

          {/* FORM */}
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div style={{ backgroundColor: "white", border: "1px solid var(--border-soft)", borderRadius: "var(--radius-lg)", padding: "48px 40px" }}>
              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: "center", padding: "40px 0" }}>
                  <CheckCircle2 size={56} style={{ color: "var(--sage)", margin: "0 auto 20px" }} />
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "32px", fontWeight: 400, color: "var(--charcoal)", marginBottom: "12px" }}>¡Mensaje enviado!</h3>
                  <p style={{ fontSize: "15px", color: "var(--stone)", lineHeight: "1.7" }}>Gracias por contactarnos. Te llamaremos en menos de 2 horas en horario de atención para confirmar tu cita.</p>
                  <button onClick={() => { setSent(false); setForm({ nombre: "", telefono: "", email: "", servicio: "", horario: "", mensaje: "" }); }} style={{ marginTop: "28px", padding: "12px 28px", backgroundColor: "var(--sage)", color: "white", border: "none", borderRadius: "var(--radius)", fontSize: "14px", fontWeight: 500, cursor: "pointer" }}>
                    Enviar otro mensaje
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "32px", fontWeight: 400, color: "var(--charcoal)", marginBottom: "8px" }}>Agendar cita</h2>
                  <p style={{ fontSize: "14px", color: "var(--stone)", marginBottom: "36px" }}>Primera consulta de valoración sin costo · Te contactamos en &lt;2 horas</p>
                  
                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      <div>
                        <label style={labelStyle}>Nombre completo *</label>
                        <input name="nombre" required value={form.nombre} onChange={handleChange} placeholder="Ej. María González" style={inputStyle} />
                      </div>
                      <div>
                        <label style={labelStyle}>Teléfono *</label>
                        <input name="telefono" required type="tel" value={form.telefono} onChange={handleChange} placeholder="81 1234 5678" style={inputStyle} />
                      </div>
                    </div>

                    <div>
                      <label style={labelStyle}>Correo electrónico</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="tu@email.com" style={inputStyle} />
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      <div>
                        <label style={labelStyle}>Servicio de interés *</label>
                        <select name="servicio" required value={form.servicio} onChange={handleChange} style={{ ...inputStyle, cursor: "pointer" }}>
                          <option value="">Seleccionar...</option>
                          {services.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                      <div>
                        <label style={labelStyle}>Horario preferido</label>
                        <select name="horario" value={form.horario} onChange={handleChange} style={{ ...inputStyle, cursor: "pointer" }}>
                          <option value="">Cualquier horario</option>
                          {times.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label style={labelStyle}>Mensaje o síntomas (opcional)</label>
                      <textarea name="mensaje" rows={4} value={form.mensaje} onChange={handleChange} placeholder="Cuéntanos brevemente qué te trae a nuestra clínica..." style={{ ...inputStyle, resize: "vertical", lineHeight: "1.6" }} />
                    </div>

                    <p style={{ fontSize: "12px", color: "var(--stone-light)", lineHeight: "1.6" }}>
                      Al enviar este formulario aceptas que te contactemos por teléfono o WhatsApp para confirmar tu cita. Tus datos son confidenciales.
                    </p>

                    <button
                      type="submit"
                      disabled={loading}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "10px",
                        padding: "16px 32px",
                        backgroundColor: loading ? "var(--stone-light)" : "var(--sage)",
                        color: "white",
                        border: "none",
                        borderRadius: "var(--radius)",
                        fontSize: "15px",
                        fontWeight: 500,
                        cursor: loading ? "wait" : "pointer",
                        fontFamily: "var(--font-body)",
                        transition: "background-color 0.2s",
                      }}
                    >
                      {loading ? (
                        <>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: "spin 1s linear infinite" }}>
                            <path d="M21 12a9 9 0 11-6.219-8.56" />
                          </svg>
                          Enviando...
                        </>
                      ) : (
                        <><Send size={15} /> Solicitar mi cita gratis</>
                      )}
                    </button>
                  </form>
                  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
