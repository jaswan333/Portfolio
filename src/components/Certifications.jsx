import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaExternalLinkAlt } from "react-icons/fa";
import certifications from "../data/certifications";

export default function Certifications() {
  const [expanded, setExpanded] = useState(null);

  const toggle = (id) => setExpanded(prev => prev === id ? null : id);

  return (
    <section id="certifications" className="section-white">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="section-header">
          <p className="section-label">Credentials</p>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">Professional certifications across AI, Machine Learning, and Software Development.</p>
        </motion.div>

        <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {certifications.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.06 }}>
              <button
                onClick={() => toggle(c.id)}
                aria-expanded={expanded === c.id}
                aria-controls={`cert-panel-${c.id}`}
                style={{
                  width: "100%", background: "#FFFFFF", border: "1px solid #E2E8F0",
                  borderRadius: expanded === c.id ? "16px 16px 0 0" : 16,
                  padding: "1.25rem 1.5rem", cursor: "pointer",
                  display: "flex", alignItems: "center", gap: "1rem",
                  textAlign: "left", transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#2563EB"; e.currentTarget.style.background = "#FAFBFF"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = expanded === c.id ? "#2563EB" : "#E2E8F0"; e.currentTarget.style.background = "#FFFFFF"; }}
              >
                {/* Issuer badge */}
                <span style={{
                  fontSize: "0.72rem", fontWeight: 700, padding: "0.3rem 0.75rem",
                  borderRadius: 999, color: c.issuerColor, background: c.issuerBg,
                  border: `1px solid ${c.issuerColor}30`, whiteSpace: "nowrap", flexShrink: 0,
                }}>
                  {c.issuer}
                </span>

                <span style={{ flex: 1, color: "#0F172A", fontWeight: 600, fontSize: "0.925rem", lineHeight: 1.4 }}>
                  {c.title}
                </span>

                <motion.div animate={{ rotate: expanded === c.id ? 180 : 0 }} transition={{ duration: 0.2 }} style={{ flexShrink: 0 }}>
                  <FaChevronDown size={13} style={{ color: "#64748B" }} />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {expanded === c.id && (
                  <motion.div
                    id={`cert-panel-${c.id}`}
                    role="region"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <div style={{
                      background: "#F8FAFC", border: "1px solid #E2E8F0", borderTop: "none",
                      borderRadius: "0 0 16px 16px", padding: "1.5rem",
                      display: "flex", gap: "1.5rem", flexWrap: "wrap", alignItems: "flex-start",
                    }}>
                      {/* Thumbnail */}
                      <div style={{ flexShrink: 0, width: 140, height: 96, borderRadius: 10, overflow: "hidden", border: "1px solid #E2E8F0", background: "#FFFFFF" }}>
                        <img src={c.image} alt={c.title} style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          onError={e => { e.target.style.display = "none"; }} />
                      </div>

                      <div style={{ flex: 1, minWidth: 200 }}>
                        <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.625rem" }}>Skills Covered</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1rem" }}>
                          {c.skills.map(s => <span key={s} className="badge" style={{ fontSize: "0.75rem" }}>{s}</span>)}
                        </div>
                        {c.credentialUrl && (
                          <a href={c.credentialUrl} target="_blank" rel="noreferrer" className="btn-primary" style={{ fontSize: "0.82rem", padding: "0.5rem 1rem" }}>
                            <FaExternalLinkAlt size={11} /> View Certificate
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
