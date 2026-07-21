import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";
import experience from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="section-white">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="section-header">
          <p className="section-label">Professional Journey</p>
          <h2 className="section-title">Work Experience</h2>
        </motion.div>

        <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {experience.map((exp, i) => (
            <motion.div key={exp.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card" style={{ padding: "2rem", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 4, background: "#2563EB" }} />

              <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start", flexWrap: "wrap" }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: "#EFF6FF", border: "1px solid #BFDBFE", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <FaBriefcase size={18} style={{ color: "#2563EB" }} />
                </div>
                <div style={{ flex: 1, minWidth: 260 }}>
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", marginBottom: "0.25rem" }}>
                    <h3 style={{ color: "#0F172A", fontWeight: 800, fontSize: "1.05rem" }}>{exp.role}</h3>
                    <span className="badge" style={{ background: "#F0FDF4", color: "#15803D" }}>{exp.year}</span>
                  </div>
                  <p style={{ color: "#2563EB", fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.75rem" }}>{exp.org}</p>
                  <p style={{ color: "#64748B", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>{exp.description}</p>

                  <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "1.25rem" }}>
                    {exp.responsibilities.map((pt, j) => (
                      <li key={j} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", color: "#64748B", fontSize: "0.9rem", lineHeight: 1.65 }}>
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2563EB", flexShrink: 0, marginTop: "0.55rem" }} />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {exp.technologies.map(t => (
                      <span key={t} className="badge">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
