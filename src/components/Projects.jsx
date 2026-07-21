import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaTimes, FaChevronRight } from "react-icons/fa";
import projects from "../data/projects";

const FILTERS = ["All", "AI & Agentic", "Machine Learning", "Computer Vision", "Full Stack"];

export default function Projects() {
  const [active, setActive] = useState("All");
  const [modal, setModal] = useState(null);

  const filtered = active === "All" ? projects : projects.filter(p => p.categories.includes(active));

  // Close modal on Escape
  useEffect(() => {
    const fn = e => { if (e.key === "Escape") setModal(null); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [modal]);

  return (
    <section id="projects" className="section-grey">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="section-header">
          <p className="section-label">What I've Built</p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">A selection of projects demonstrating technical breadth across AI, ML, Computer Vision, and Full Stack Development.</p>
        </motion.div>

        {/* Filters */}
        <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", flexWrap: "wrap", marginBottom: "3rem" }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setActive(f)} className={`filter-btn ${active === f ? "active" : ""}`}>{f}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.75rem" }}>
          <AnimatePresence mode="popLayout">
            {filtered.map(p => (
              <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28 }} className="project-card">

                <div style={{ overflow: "hidden", height: 200, background: "#F8FAFC", position: "relative" }}>
                  <img src={p.image} alt={p.title} className="project-image"
                    onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(p.shortTitle)}&background=EFF6FF&color=1D4ED8&size=400&font-size=0.18&bold=true`; }}
                  />
                  <div style={{ position: "absolute", top: 10, left: 10, display: "flex", flexWrap: "wrap", gap: 4 }}>
                    {p.categories.map(c => (
                      <span key={c} className="badge" style={{ fontSize: "0.7rem", padding: "0.2rem 0.55rem" }}>{c}</span>
                    ))}
                  </div>
                </div>

                <div style={{ padding: "1.5rem" }}>
                  <h3 style={{ color: "#0F172A", fontWeight: 700, fontSize: "1rem", marginBottom: "0.625rem", lineHeight: 1.35 }}>{p.title}</h3>
                  <p style={{ color: "#64748B", fontSize: "0.875rem", lineHeight: 1.65, marginBottom: "1.25rem", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {p.description}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.25rem" }}>
                    {p.technologies.slice(0, 5).map(t => <span key={t} className="badge" style={{ fontSize: "0.72rem" }}>{t}</span>)}
                    {p.technologies.length > 5 && <span className="badge" style={{ fontSize: "0.72rem" }}>+{p.technologies.length - 5}</span>}
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <a href={p.github} target="_blank" rel="noreferrer" className="btn-secondary" style={{ flex: 1, justifyContent: "center", padding: "0.55rem 0.875rem", fontSize: "0.82rem" }}>
                      <FaGithub size={13} /> GitHub
                    </a>
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" className="btn-primary" style={{ flex: 1, justifyContent: "center", padding: "0.55rem 0.875rem", fontSize: "0.82rem" }}>
                        <FaExternalLinkAlt size={11} /> Demo
                      </a>
                    )}
                    <button onClick={() => setModal(p)} className="btn-secondary" style={{ padding: "0.55rem 0.875rem", fontSize: "0.82rem" }}
                      aria-label={`View details for ${p.title}`}>
                      <FaChevronRight size={12} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setModal(null)}
            style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.5)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}
            role="dialog" aria-modal="true" aria-label={modal.title}>
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={e => e.stopPropagation()}
              style={{ background: "#FFFFFF", borderRadius: 20, maxWidth: 680, width: "100%", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 24px 64px rgba(15,23,42,0.18)" }}>

              <div style={{ padding: "2rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", marginBottom: "1.5rem" }}>
                  <div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: "0.75rem" }}>
                      {modal.categories.map(c => <span key={c} className="badge" style={{ fontSize: "0.72rem" }}>{c}</span>)}
                      <span className="badge" style={{ fontSize: "0.72rem", background: "#F0FDF4", color: "#15803D" }}>{modal.status}</span>
                    </div>
                    <h2 style={{ color: "#0F172A", fontWeight: 800, fontSize: "1.2rem", lineHeight: 1.3 }}>{modal.title}</h2>
                  </div>
                  <button onClick={() => setModal(null)} style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 10, padding: "0.5rem", cursor: "pointer", flexShrink: 0 }}
                    aria-label="Close modal">
                    <FaTimes size={14} style={{ color: "#64748B" }} />
                  </button>
                </div>

                {modal.problem && (
                  <div style={{ marginBottom: "1.25rem" }}>
                    <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.4rem" }}>Problem</p>
                    <p style={{ color: "#64748B", fontSize: "0.9rem", lineHeight: 1.7 }}>{modal.problem}</p>
                  </div>
                )}

                {modal.solution && (
                  <div style={{ marginBottom: "1.25rem" }}>
                    <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.4rem" }}>Solution</p>
                    <p style={{ color: "#64748B", fontSize: "0.9rem", lineHeight: 1.7 }}>{modal.solution}</p>
                  </div>
                )}

                {modal.highlights?.length > 0 && (
                  <div style={{ marginBottom: "1.25rem" }}>
                    <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.75rem" }}>Key Features</p>
                    <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {modal.highlights.map((h, i) => (
                        <li key={i} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", color: "#64748B", fontSize: "0.875rem", lineHeight: 1.6 }}>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2563EB", flexShrink: 0, marginTop: "0.5rem" }} />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div style={{ marginBottom: "1.5rem" }}>
                  <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.75rem" }}>Technology Stack</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {modal.technologies.map(t => <span key={t} className="badge">{t}</span>)}
                  </div>
                </div>

                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <a href={modal.github} target="_blank" rel="noreferrer" className="btn-secondary" style={{ fontSize: "0.875rem" }}>
                    <FaGithub size={14} /> View on GitHub
                  </a>
                  {modal.demo && (
                    <a href={modal.demo} target="_blank" rel="noreferrer" className="btn-primary" style={{ fontSize: "0.875rem" }}>
                      <FaExternalLinkAlt size={12} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
