import { motion } from "framer-motion";
import { FaBrain, FaRocket, FaCogs, FaLightbulb } from "react-icons/fa";

const cards = [
  {
    Icon: FaBrain,
    label: "Applied AI & Machine Learning",
    desc: "Building predictive and intelligent applications that solve real-world problems across manufacturing, agriculture, healthcare, and education.",
  },
  {
    Icon: FaRocket,
    label: "Generative & Agentic AI",
    desc: "Developing RAG systems, AI agents, semantic search workflows, and grounded LLM-powered applications.",
  },
  {
    Icon: FaCogs,
    label: "Production Engineering",
    desc: "Creating complete solutions with preprocessing pipelines, trained models, FastAPI services, responsive interfaces, and deployment-ready architectures.",
  },
  {
    Icon: FaLightbulb,
    label: "Problem Solving & Innovation",
    desc: "Strengthening algorithmic thinking through competitive programming, hackathons, rapid prototyping, and innovation-focused projects.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-grey">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="section-header">
          <p className="section-label">Get To Know Me</p>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">AI/ML Engineer building intelligent, deployable systems that address real-world challenges.</p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem", alignItems: "start" }}>
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
            <p style={{ color: "#64748B", lineHeight: 1.85, marginBottom: "1rem", fontSize: "0.975rem" }}>
              I am an <strong style={{ color: "#0F172A" }}>AI/ML Engineer</strong> and <strong style={{ color: "#2563EB" }}>B.Tech Artificial Intelligence and Data Science</strong> student at Sri Eshwar College of Engineering, currently maintaining a CGPA of <strong style={{ color: "#0F172A" }}>8.40</strong>.
            </p>
            <p style={{ color: "#64748B", lineHeight: 1.85, marginBottom: "1rem", fontSize: "0.975rem" }}>
              I build end-to-end intelligent systems across <strong style={{ color: "#0F172A" }}>predictive machine learning, Generative AI, Agentic AI, retrieval-augmented generation, computer vision,</strong> and full-stack application development. My projects address real-world challenges in smart manufacturing, agriculture, healthcare, education, and sustainability.
            </p>
            <p style={{ color: "#64748B", lineHeight: 1.85, marginBottom: "1rem", fontSize: "0.975rem" }}>
              I enjoy converting complex problem statements into deployable products by working across the complete development lifecycle — from data preparation, model training, evaluation, and API development to frontend integration and cloud-ready deployment.
            </p>
            <p style={{ color: "#64748B", lineHeight: 1.85, marginBottom: "1.5rem", fontSize: "0.975rem" }}>
              Through internships, national-level hackathons, project development, and consistent competitive programming practice, I have strengthened my technical problem-solving, collaboration, product thinking, and ability to build practical AI solutions.
            </p>

            {/* Education info */}
            <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 14, padding: "1.25rem", marginBottom: "1.5rem" }}>
              <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>Current Education</p>
              <p style={{ color: "#0F172A", fontWeight: 700, fontSize: "0.95rem", marginBottom: "0.2rem" }}>Sri Eshwar College of Engineering</p>
              <p style={{ color: "#64748B", fontSize: "0.875rem", marginBottom: "0.2rem" }}>B.Tech Artificial Intelligence and Data Science · 2024–2028</p>
              <p style={{ color: "#2563EB", fontSize: "0.875rem", fontWeight: 600 }}>CGPA: 8.40 (up to IV Semester)</p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {["Python", "LangChain", "FastAPI", "Machine Learning", "RAG", "React", "MongoDB"].map(t => (
                <span key={t} className="badge">{t}</span>
              ))}
            </div>
          </motion.div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {cards.map((c, i) => (
              <motion.div key={c.label} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card" style={{ display: "flex", alignItems: "flex-start", gap: "1rem", padding: "1.5rem" }}>
                <div style={{ color: "#2563EB", background: "#EFF6FF", padding: "0.75rem", borderRadius: "12px", flexShrink: 0 }}>
                  <c.Icon size={18} />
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
