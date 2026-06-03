import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import projects from "../data/projects";

const filters = ["All", "AI", "ML", "Full Stack"];

export default function Projects() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter(p => p.category.includes(active));

  return (
    <section id="projects" className="section-grey">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="section-header">
          <p className="section-label">What I've Built</p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">A selection of projects that demonstrate my technical breadth across AI, ML, and Full Stack Development.</p>
        </motion.div>

        {/* Filters */}
        <div style={{ display: "flex", justifyContent: "center", gap: "0.625rem", flexWrap: "wrap", marginBottom: "3rem" }}>
          {filters.map(f => (
            <button key={f} onClick={() => setActive(f)} className={`filter-btn ${active === f ? "active" : ""}`}>{f}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.75rem" }}>
          <AnimatePresence mode="popLayout">
            {filtered.map(p => (
              <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28 }} className="project-card">

                <div style={{ overflow: "hidden", height: 200, background: "#F8FAFC", position: "relative" }}>
                  <img src={`${import.meta.env.BASE_URL}${p.image}`} alt={p.title} className="project-image"
                    onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(p.title)}&background=EFF6FF&color=1D4ED8&size=400&font-size=0.18&bold=true`; }}
                  />
                  <div style={{ position: "absolute", top: 12, right: 12, display: "flex", gap: 6 }}>
                    {p.category.map(c => (
                      <span key={c} className="badge" style={{ fontSize: "0.72rem", padding: "0.25rem 0.65rem" }}>{c}</span>
                    ))}
                  </div>
                </div>

                <div style={{ padding: "1.75rem" }}>
                  <h3 style={{ color: "#0F172A", fontWeight: 700, fontSize: "1.05rem", marginBottom: "0.625rem" }}>{p.title}</h3>
                  <p style={{ color: "#64748B", fontSize: "0.9rem", lineHeight: 1.65, marginBottom: "1.25rem", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {p.description}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.5rem" }}>
                    {p.tech.map(t => <span key={t} className="badge" style={{ fontSize: "0.75rem" }}>{t}</span>)}
                  </div>
                  <div style={{ display: "flex", gap: "0.625rem" }}>
                    <a href={p.github} target="_blank" rel="noreferrer" className="btn-secondary" style={{ flex: 1, justifyContent: "center", padding: "0.6rem 1rem", fontSize: "0.85rem" }}>
                      <FaGithub size={14} /> GitHub
                    </a>
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" className="btn-primary" style={{ flex: 1, justifyContent: "center", padding: "0.6rem 1rem", fontSize: "0.85rem" }}>
                        <FaExternalLinkAlt size={12} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
