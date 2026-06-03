import { motion } from "framer-motion";
import achievements from "../data/achievements";

export default function Achievements() {
  return (
    <section id="achievements" className="section-white">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="section-header">
          <p className="section-label">Milestones</p>
          <h2 className="section-title">Achievements</h2>
        </motion.div>

        <div style={{ maxWidth: 860, margin: "0 auto", position: "relative" }}>
          <div className="timeline-line" />
          <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem", paddingLeft: "1rem" }}>
            {achievements.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.08 }}
                style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
                <div className="timeline-dot" style={{ fontSize: "1rem" }}>{a.icon}</div>
                <motion.div whileHover={{ translateY: -2 }} className="card" style={{ flex: 1, padding: "1.5rem" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
                    <h3 style={{ color: "#0F172A", fontWeight: 700, fontSize: "0.975rem" }}>{a.title}</h3>
                    <span className="badge" style={{ fontSize: "0.75rem" }}>{a.year}</span>
                  </div>
                  <p style={{ color: "#64748B", fontSize: "0.875rem", lineHeight: 1.65, margin: 0 }}>{a.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
