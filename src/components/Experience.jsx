import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

export default function Experience() {
  return (
    <section id="experience" className="section-white">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="section-header">
          <p className="section-label">Professional Journey</p>
          <h2 className="section-title">Work Experience</h2>
        </motion.div>

        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="card" style={{ padding: "2.5rem", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 4, background: "linear-gradient(90deg, #2563EB, #7C3AED)" }} />

            <div style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start", flexWrap: "wrap" }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: "#EFF6FF", border: "1px solid #DBEAFE", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <FaBriefcase size={20} style={{ color: "#2563EB" }} />
              </div>
              <div style={{ flex: 1, minWidth: 260 }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", marginBottom: "0.35rem" }}>
                  <h3 style={{ color: "#0F172A", fontWeight: 800, fontSize: "1.1rem" }}>MERN Stack Developer Intern</h3>
                  <span className="badge" style={{ background: "#F0FDF4", color: "#15803D" }}>2024</span>
                </div>
                <p style={{ color: "#2563EB", fontSize: "0.9rem", fontWeight: 600, marginBottom: "1.25rem" }}>Internship Programme</p>

                <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.5rem" }}>
                  {[
                    "Built responsive React frontends with component-based architecture and state management.",
                    "Developed RESTful backend APIs using Node.js and Express.js for scalable server-side logic.",
                    "Designed and managed MongoDB collections with efficient querying and data modelling.",
                    "Integrated full-stack workflows connecting frontend UI, backend APIs, and database operations.",
                  ].map((pt, i) => (
                    <li key={i} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", color: "#64748B", fontSize: "0.925rem", lineHeight: 1.65 }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2563EB", flexShrink: 0, marginTop: "0.55rem" }} />
                      {pt}
                    </li>
                  ))}
                </ul>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {["React", "NodeJS", "ExpressJS", "MongoDB", "REST APIs"].map(t => (
                    <span key={t} className="badge">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
