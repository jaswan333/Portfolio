import { motion } from "framer-motion";
import { FaGraduationCap, FaSchool } from "react-icons/fa";

const edu = [
  {
    Icon: FaGraduationCap,
    institution: "Sri Eshwar College of Engineering",
    degree: "B.Tech Artificial Intelligence and Data Science",
    duration: "2024 – 2028",
    score: "CGPA: 8.40 (up to IV Semester)",
  },
  {
    Icon: FaSchool,
    institution: "KSR Matric Public Higher Secondary School",
    degree: "Higher Secondary — Class XII",
    duration: "2022 – 2024",
    score: "95.2%",
  },
  {
    Icon: FaSchool,
    institution: "IVL Matric Higher Secondary School",
    degree: "Secondary — Class X",
    duration: "2021 – 2022",
    score: "91.1%",
  },
];

export default function Education() {
  return (
    <section id="education" className="section-grey">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="section-header">
          <p className="section-label">Academic Background</p>
          <h2 className="section-title">Education</h2>
        </motion.div>

        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative" }}>
          <div className="timeline-line" />
          <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem", paddingLeft: "1rem" }}>
            {edu.map((e, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }}
                style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
                <div className="timeline-dot">
                  <e.Icon size={16} style={{ color: "#2563EB" }} />
                </div>
                <motion.div whileHover={{ translateY: -2 }} className="card" style={{ flex: 1, padding: "1.5rem" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem", marginBottom: "0.5rem" }}>
                    <h3 style={{ color: "#0F172A", fontWeight: 700, fontSize: "1rem" }}>{e.institution}</h3>
                    <span style={{ fontSize: "0.8rem", fontWeight: 700, padding: "0.3rem 0.875rem", borderRadius: 999, color: "#2563EB", background: "#EFF6FF", border: "1px solid #BFDBFE", whiteSpace: "nowrap" }}>
                      {e.score}
                    </span>
                  </div>
                  <p style={{ color: "#64748B", fontSize: "0.9rem", marginBottom: "0.4rem" }}>{e.degree}</p>
                  <p style={{ color: "#2563EB", fontSize: "0.8rem", fontWeight: 600 }}>{e.duration}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
