import { motion } from "framer-motion";
import skillCategories from "../data/skills";
import { onSpot } from "../lib/onSpot";

const ticker = [
  "Python", "XGBoost", "SHAP", "LangGraph", "RAG", "FAISS", "FastAPI", "Streamlit",
  "Groq", "LangChain", "ChromaDB", "Scikit-learn", "AWS", "MySQL", "Computer Vision",
];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="skills-mesh" aria-hidden="true" />
      <div className="marquee skills-marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...ticker, ...ticker].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>
      <div className="container skills-inner">
        <div className="section-head">
          <p className="kicker">Technical stack</p>
          <h2 className="section-title">Tools I actually use.</h2>
          <p className="section-sub skills-sub">
            Grouped by how I build — from languages and models to deployment and fundamentals.
          </p>
        </div>
        <div className="skills-grid">
          {skillCategories.map((cat, ci) => (
            <motion.article
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: ci * 0.06, duration: 0.45 }}
              whileHover={{ y: -5 }}
              className="skill-card spot"
              style={{ "--card-accent": cat.color }}
              onMouseMove={onSpot}
            >
              <div className="skill-card-bar" aria-hidden="true" />
              <h3 className="skill-card-title">{cat.label}</h3>
              <p className="skill-card-desc">{cat.description}</p>
              <div className="skill-chip-row">
                {cat.skills.map((s, si) => (
                  <motion.span
                    key={s.name}
                    className="skill-chip"
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: ci * 0.04 + si * 0.02 }}
                    whileHover={{ scale: 1.06, y: -1 }}
                  >
                    <s.Icon size={13} className="skill-chip-icon" aria-hidden="true" />
                    {s.name}
                  </motion.span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}