import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaGlobe } from "react-icons/fa";

const contacts = [
  { Icon: FaEnvelope,  label: "Email",     value: "jaswan.l2024aids@sece.ac.in",   href: "mailto:jaswan.l2024aids@sece.ac.in",           bg: "#EFF6FF", color: "#2563EB" },
  { Icon: FaPhone,     label: "Phone",     value: "+91 9342984498",                 href: "tel:+919342984498",                            bg: "#F0FDF4", color: "#16A34A" },
  { Icon: FaGithub,    label: "GitHub",    value: "github.com/jaswan333",           href: "https://github.com/jaswan333",                 bg: "#F8FAFC", color: "#1E293B" },
  { Icon: FaLinkedin,  label: "LinkedIn",  value: "Jaswan L",                       href: "https://www.linkedin.com/in/jaswan-l-28b6a5333",bg: "#EFF6FF", color: "#2563EB" },
  { Icon: FaGlobe,     label: "Portfolio", value: "jaswan333.github.io/Portfolio",  href: "https://jaswan333.github.io/Portfolio",         bg: "#FFF7ED", color: "#EA580C" },
];

export default function Contact() {
  return (
    <section id="contact" className="section-white">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="section-header">
          <p className="section-label">Let's Connect</p>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Open to internships, collaborations, and exciting AI / Full Stack engineering opportunities.</p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.25rem", maxWidth: 960, margin: "0 auto" }}>
          {contacts.map((c, i) => (
            <motion.a key={c.label} href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.38, delay: i * 0.07 }}
              whileHover={{ translateY: -4, boxShadow: "0 10px 30px rgba(15,23,42,0.08)" }}
              className="card"
              style={{ display: "flex", alignItems: "center", gap: "1.25rem", padding: "1.5rem", textDecoration: "none", cursor: "pointer" }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <c.Icon size={20} style={{ color: c.color }} />
              </div>
              <div style={{ minWidth: 0 }}>
                <p style={{ color: "#64748B", fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.2rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>{c.label}</p>
                <p style={{ color: "#0F172A", fontSize: "0.9rem", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
