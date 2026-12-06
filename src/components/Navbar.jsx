import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { FaDownload } from "react-icons/fa";
import { RESUME_URL } from "../data/links";
const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Proof", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
          <a href="#hero" className="display" style={{ fontSize: "1.15rem", color: "var(--paper)" }}>
            JL<span style={{ color: "var(--teal)" }}>.</span>
          </a>
          <div className="hidden lg:flex" style={{ alignItems: "center", gap: "0.15rem" }}>
            {links.map((l) => (
              <a key={l.label} href={l.href} className="nav-link">{l.label}</a>
            ))}
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="btn-primary" style={{ marginLeft: "0.8rem", padding: "0.55rem 1.05rem", fontSize: "0.8rem" }}>
              <FaDownload size={11} /> Resume
            </a>
          </div>
          <button onClick={() => setOpen(!open)} className="lg:hidden" style={{ background: "none", border: "1px solid var(--line)", color: "var(--paper)", borderRadius: 10, padding: "0.4rem 0.5rem" }}>
            {open ? <HiX size={20} /> : <HiMenu size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden glass"
            style={{ position: "fixed", top: 72, left: 0, right: 0, zIndex: 79, padding: "1rem 1.25rem 1.4rem" }}
          >
            {links.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="nav-link" style={{ display: "block", padding: "0.75rem 0.4rem" }}>
                {l.label}
              </a>
            ))}
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="btn-primary" style={{ width: "100%", marginTop: "0.6rem" }}>
              <FaDownload size={12} /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}