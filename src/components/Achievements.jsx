import { motion } from "framer-motion";
import achievements from "../data/achievements";

export default function Achievements() {
  return (
    <section id="achievements" className="section-white">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="section-header">
          <p className="section-label">Milestones</p>
          <h2 className="section-title">Achievements</h2>
          <p className="section-subtitle">Hackathon recognitions and competition milestones.</p>
        </motion.div>

        <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {achievements.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.08 }}
              className="card"
              style={{ display: "flex", alignItems: "flex-start", gap: "1.25rem", padding: "1.5rem", borderLeft: "4px solid #2563EB" }}>

              {/* Circular image */}
              <div style={{ flexShrink: 0 }}>
                <img
                  src={a.image}
                  alt={a.title}
                  style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover", border: "2px solid #E2E8F0" }}
                  onError={e => { e.target.style.display = "none"; }}
                />
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem", marginBottom: "0.3rem" }}>
                  <h3 style={{ color: "#0F172A", fontWeight: 700, fontSize: "0.975rem", lineHeight: 1.35 }}>{a.title}</h3>
                  <span className="badge" style={{ fontSize: "0.72rem", whiteSpace: "nowrap" }}>{a.year}</span>
                </div>
                <p style={{ color: "#2563EB", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.4rem" }}>{a.org} · {a.type}</p>
                <p style={{ color: "#64748B", fontSize: "0.875rem", lineHeight: 1.65, margin: 0 }}>{a.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
