import { motion } from "framer-motion";
import skillCategories from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section-white">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="section-header">
          <p className="section-label">Technical Expertise</p>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">A comprehensive toolkit built through projects, internships, and continuous learning.</p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.5rem" }}>
          {skillCategories.map((cat, ci) => (
            <motion.div key={cat.label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.45, delay: ci * 0.07 }}
              className="card"
              style={{ padding: "1.75rem", minHeight: 220 }}
            >
              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: cat.color, flexShrink: 0 }} />
                <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#0F172A", margin: 0 }}>{cat.label}</h3>
              </div>
              <p style={{ fontSize: "0.8rem", color: "#64748B", marginBottom: "1.25rem", lineHeight: 1.5 }}>{cat.description}</p>

              {/* Skill badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {cat.skills.map((s, si) => (
                  <motion.div key={s.name}
                    initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: si * 0.03 }}
                    style={{
                      display: "flex", alignItems: "center", gap: "0.45rem",
                      padding: "0.4rem 0.875rem", borderRadius: 999,
                      background: "#F8FAFC", border: "1px solid #E2E8F0",
                      fontSize: "0.8rem", fontWeight: 600, color: "#1E293B",
                      whiteSpace: "nowrap", cursor: "default",
                      transition: "all 0.2s",
                    }}
                    whileHover={{ borderColor: cat.color, color: cat.color, background: "#FFFFFF" }}
                  >
                    <s.Icon size={14} style={{ color: cat.color, flexShrink: 0 }} />
                    {s.name}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
