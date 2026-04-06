"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/sobre-nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "all 0.4s ease",
          backgroundColor: scrolled ? "rgba(253,250,246,0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        }}
      >
        <nav
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            height: "72px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "22px",
                  fontWeight: 500,
                  color: "var(--charcoal)",
                  letterSpacing: "-0.02em",
                }}
              >
                Dental Smile
              </span>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "11px",
                  fontWeight: 300,
                  color: "var(--sage)",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                Monterrey
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          {!isMobile && (
            <ul
              style={{
                display: "flex",
                gap: "40px",
                listStyle: "none",
                alignItems: "center",
              }}
              className={isMobile ? "hidden" : "flex"}
            >
              {links.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                        fontWeight: active ? 500 : 400,
                        color: active ? "var(--sage)" : "var(--stone)",
                        textDecoration: "none",
                        letterSpacing: "0.01em",
                        position: "relative",
                        paddingBottom: "4px",
                      }}
                    >
                      {link.label}
                      {active && (
                        <motion.span
                          layoutId="nav-indicator"
                          style={{
                            position: "absolute",
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: "1px",
                            backgroundColor: "var(--sage)",
                          }}
                          transition={{ type: "spring", stiffness: 400, damping: 35 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}

          {/* CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <a
              href="tel:+528112345678"
              style={{
                display: isMobile ? "none" : "flex",
                alignItems: "center",
                gap: "6px",
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                fontWeight: 500,
                color: "var(--sage)",
                textDecoration: "none",
              }}
              className={isMobile ? "hidden" : "flex"}
            >
              <Phone size={14} />
              81 1234 5678
            </a>

            <Link
              href="/contacto"
              style={{
                backgroundColor: "var(--sage)",
                color: "white",
                padding: "10px 22px",
                borderRadius: "var(--radius)",
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                fontWeight: 500,
                textDecoration: "none",
                letterSpacing: "0.02em",
              }}
              className={isMobile ? "hidden" : "block"}
            >
              Agendar Cita
            </Link>

            {/* Hamburger */}
            {isMobile && (
              <button
                onClick={() => setOpen(!open)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--charcoal)",
                  display: "flex",
                  alignItems: "center",
                  padding: "4px",
                }}
                className={isMobile ? "flex" : "hidden"}
                aria-label="Menú"
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            )}
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{
              position: "fixed",
              top: "72px",
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 40,
              backgroundColor: "var(--ivory)",
              padding: "40px 24px",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            {links.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  style={{
                    display: "block",
                    fontFamily: "var(--font-display)",
                    fontSize: "32px",
                    fontWeight: 400,
                    color: pathname === link.href ? "var(--sage)" : "var(--charcoal)",
                    textDecoration: "none",
                    padding: "12px 0",
                    borderBottom: "1px solid var(--border-soft)",
                  }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{ marginTop: "32px" }}
            >
              <Link
                href="/contacto"
                onClick={() => setOpen(false)}
                style={{
                  display: "block",
                  backgroundColor: "var(--sage)",
                  color: "white",
                  padding: "16px 24px",
                  borderRadius: "var(--radius)",
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  fontWeight: 500,
                  textDecoration: "none",
                  textAlign: "center",
                }}
              >
                Agendar Cita
              </Link>
              <a
                href="tel:+528112345678"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  marginTop: "16px",
                  color: "var(--stone)",
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  textDecoration: "none",
                }}
              >
                <Phone size={14} />
                81 1234 5678
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
