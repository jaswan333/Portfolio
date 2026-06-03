import { motion } from "framer-motion";
import { FaDownload, FaEye } from "react-icons/fa";

const RESUME = "https://drive.google.com/file/d/1GX0Yb0SeTpUuEW1lyxIxLhv8Mp55_xn2/view?usp=drive_link";

export default function Resume() {
  return (
    <section id="resume" className="section-grey">
      <div className="container">
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="card" style={{ padding: "3.5rem", textAlign: "center", border: "2px solid #E2E8F0" }}>
            <div style={{ width: 72, height: 72, borderRadius: 20, background: "#EFF6FF", border: "1px solid #DBEAFE", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", fontSize: "2rem" }}>
              📄
            </div>
            <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "#2563EB", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Open To Work</p>
            <h2 style={{ color: "#0F172A", fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.75rem", letterSpacing: "-0.02em" }}>Jaswan L — Resume</h2>
            <p style={{ color: "#64748B", lineHeight: 1.75, marginBottom: "2.5rem", fontSize: "0.95rem" }}>
              Covers education, technical skills, project portfolio, competitive programming achievements, and work experience. Updated for 2025 AI/MERN opportunities.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a href={RESUME} target="_blank" rel="noreferrer" className="btn-primary">
                <FaDownload size={14} /> Download Resume
              </a>
              <a href={RESUME} target="_blank" rel="noreferrer" className="btn-secondary">
                <FaEye size={14} /> View on Drive
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
