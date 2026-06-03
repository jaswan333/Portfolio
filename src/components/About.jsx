import { motion } from "framer-motion";
import { FaCode, FaBrain, FaRocket } from "react-icons/fa";

const cards = [
  { icon: <FaBrain size={20} />, label: "AI & Machine Learning", desc: "Building production-grade AI applications that solve real-world problems across agriculture, healthcare, and education." },
  { icon: <FaCode size={20} />,  label: "Full Stack Development", desc: "End-to-end MERN stack applications with clean REST APIs, responsive UIs, and robust database architectures." },
  { icon: <FaRocket size={20} />,label: "Competitive Programming", desc: "1000+ problems solved on Skillrack and LeetCode with consistent hackathon participation and awards." },
];

export default function About() {
  return (
    <section id="about" className="section-grey">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="section-header">
          <p className="section-label">Get To Know Me</p>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">AI Engineer and Full Stack Developer passionate about building intelligent, impactful systems.</p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem", alignItems: "start" }}>
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
            {[
              <><strong style={{ color: "#0F172A" }}>Jaswan L</strong> is a B.E Electronics and Communication Engineering student at <strong style={{ color: "#2563EB" }}>Sri Eshwar College of Engineering</strong> (2024–2028), maintaining a CGPA of <strong style={{ color: "#0F172A" }}>8.27</strong>.</>,
              <>Specializing in <strong style={{ color: "#0F172A" }}>Artificial Intelligence, Machine Learning, and Agentic AI Systems</strong> — with hands-on experience building production-grade AI applications that solve real-world problems.</>,
              <>Engineers full-stack web applications using the <strong style={{ color: "#0F172A" }}>MERN stack</strong>, building scalable REST APIs, responsive frontends, and robust database architectures.</>,
              <>Actively participates in national hackathons and AI challenges, translating theoretical knowledge into <strong style={{ color: "#0F172A" }}>impactful, deployable solutions</strong>.</>,
            ].map((p, i) => (
              <p key={i} style={{ color: "#64748B", lineHeight: 1.8, marginBottom: "1rem", fontSize: "0.975rem" }}>{p}</p>
            ))}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "1.25rem" }}>
              {["Python", "React", "FastAPI", "Machine Learning", "NodeJS", "MongoDB"].map(t => (
                <span key={t} className="badge">{t}</span>
              ))}
            </div>
          </motion.div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {cards.map((c, i) => (
              <motion.div key={c.label} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card" style={{ display: "flex", alignItems: "flex-start", gap: "1rem", padding: "1.5rem" }}>
                <div style={{ color: "#2563EB", background: "#EFF6FF", padding: "0.75rem", borderRadius: "12px", flexShrink: 0 }}>
                  {c.icon}
                </div>
                <div>
                  <h3 style={{ color: "#0F172A", fontWeight: 700, fontSize: "0.95rem", marginBottom: "0.4rem" }}>{c.label}</h3>
                  <p style={{ color: "#64748B", fontSize: "0.875rem", lineHeight: 1.65, margin: 0 }}>{c.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
