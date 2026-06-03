import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { FaDownload } from "react-icons/fa";

const RESUME = "https://drive.google.com/file/d/1GX0Yb0SeTpUuEW1lyxIxLhv8Mp55_xn2/view?usp=drive_link";
const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Profiles", href: "#profiles" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <nav className="navbar" style={{ boxShadow: scrolled ? "0 1px 8px rgba(15,23,42,0.06)" : "none" }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          <a href="#hero" style={{ fontWeight: 800, fontSize: "1.25rem", color: "#0F172A", textDecoration: "none", letterSpacing: "-0.02em" }}>
            Jaswan<span style={{ color: "#2563EB" }}>.</span>
          </a>

          {/* Desktop */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }} className="hidden lg:flex">
            {links.map(l => <a key={l.label} href={l.href} className="nav-link">{l.label}</a>)}
            <a href={RESUME} target="_blank" rel="noreferrer" className="btn-primary" style={{ marginLeft: "1rem", padding: "0.5rem 1.25rem", fontSize: "0.85rem" }}>
              <FaDownload size={12} /> Resume
            </a>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden"
            style={{ background: "none", border: "none", cursor: "pointer", color: "#0F172A", fontSize: "1.4rem", padding: "0.25rem" }}>
            {open ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}
            className="lg:hidden"
            style={{ position: "fixed", top: 68, left: 0, right: 0, zIndex: 99, background: "#FFFFFF", borderBottom: "1px solid #E2E8F0", padding: "1rem 1.5rem", boxShadow: "0 8px 24px rgba(15,23,42,0.08)" }}>
            {links.map(l => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="nav-link"
                style={{ display: "block", padding: "0.625rem 0.75rem", marginBottom: "0.25rem" }}>{l.label}</a>
            ))}
            <a href={RESUME} target="_blank" rel="noreferrer" className="btn-primary"
              style={{ marginTop: "0.75rem", width: "100%", justifyContent: "center" }}>
              <FaDownload size={12} /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
