import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { FaGithub, FaTimes, FaArrowRight } from "react-icons/fa";
import projects from "../data/projects";
import { onSpot } from "../lib/onSpot";

const FILTERS = [
  { key: "all", label: "All", color: "#4da3ff" },
  { key: "resume", label: "On resume", color: "#c9a46a" },
  { key: "ai-agentic", label: "Agentic AI", color: "#9b7bff" },
  { key: "machine-learning", label: "Machine Learning", color: "#3ecf9a" },
  { key: "full-stack", label: "Full Stack", color: "#8fd4c4" },
];

const CAT_LABEL = {
  "ai-agentic": "Agentic AI",
  "machine-learning": "Machine Learning",
  "full-stack": "Full Stack",
};

function TiltCard({ children, className, style, onSpotMove }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ref.current.style.transform = `perspective(1000px) rotateY(${(x - 0.5) * 7}deg) rotateX(${(0.5 - y) * 7}deg)`;
    onSpotMove?.(e);
  };
  const onLeave = () => {
    ref.current.style.transform = "perspective(1000px) rotateY(0) rotateX(0)";
  };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={className} style={style}>
      {children}
    </div>
  );
}

function ProjectCard({ p, onDetail }) {
  const isMain = p.resume;
  return (
    <TiltCard
      className={`project-card spot${isMain ? " project-card--main" : ""}`}
      style={{ "--card-accent": isMain ? "#c9a46a" : "#4da3ff" }}
      onSpotMove={onSpot}
    >
      <div className="project-card-bar" aria-hidden="true" />
      <div className="project-card-media">
        <img src={p.image} alt={p.shortTitle} loading="lazy" />
      </div>
      <div className="project-card-body">
        <div className="project-card-tags">
          {p.resume && <span className="project-pill project-pill--main">Main project</span>}
          {p.categories.slice(0, 2).map((c) => (
            <span key={c} className="project-pill">
              {CAT_LABEL[c]}
            </span>
          ))}
        </div>
        <h3 className="project-card-title">{p.title}</h3>
        <p className="project-card-desc">{p.description}</p>
        <div className="project-card-tech">
          {p.technologies.slice(0, 4).map((t) => (
            <span key={t} className="project-tech-chip">
              {t}
            </span>
          ))}
        </div>
        <div className="project-card-actions">
          <a href={p.github} target="_blank" rel="noreferrer" className="btn-ghost project-btn">
            <FaGithub /> GitHub
          </a>
          <button type="button" onClick={() => onDetail(p)} className="btn-primary project-btn">
            Details <FaArrowRight size={11} />
          </button>
        </div>
      </div>
    </TiltCard>
  );
}

export default function Projects() {
  const [active, setActive] = useState("all");
  const [modal, setModal] = useState(null);

  const filtered = projects.filter((p) => {
    if (active === "all") return true;
    if (active === "resume") return p.resume;
    return p.categories.includes(active);
  });

  const counts = FILTERS.reduce((acc, f) => {
    if (f.key === "all") acc.all = projects.length;
    else if (f.key === "resume") acc.resume = projects.filter((p) => p.resume).length;
    else acc[f.key] = projects.filter((p) => p.categories.includes(f.key)).length;
    return acc;
  }, {});

  useEffect(() => {
    const fn = (e) => {
      if (e.key === "Escape") setModal(null);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modal]);

  return (
    <section id="projects" className="section projects-section">
      <div className="projects-glow" aria-hidden="true" />
      <div className="container projects-inner">
        <div className="section-head">
          <p className="kicker">Selected work</p>
          <h2 className="section-title">Things I built that move.</h2>
          <p className="section-sub projects-quote">
            <span className="projects-quote-mark">“</span>
            If it cannot be used, it is not finished — these are the systems that made it past the notebook.
            <span className="projects-quote-mark">”</span>
          </p>
        </div>

        <LayoutGroup>
          <div className="project-filters" role="tablist" aria-label="Filter projects">
            {FILTERS.map((f) => {
              const selected = active === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`project-filter${selected ? " is-active" : ""}`}
                  style={{ "--filter-accent": f.color }}
                  onClick={() => setActive(f.key)}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="project-filter-bg"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="project-filter-label">{f.label}</span>
                  <span className="project-filter-count">{counts[f.key]}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="projects-grid"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.28, delay: i * 0.03 }}
                  className="projects-grid-item"
                >
                  <ProjectCard p={p} onDetail={setModal} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {filtered.length === 0 && (
          <p className="projects-empty">No projects in this filter yet.</p>
        )}
      </div>

      <AnimatePresence>
        {modal && (
          <motion.div
            className="modal-back"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModal(null)}
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="project-modal"
            >
              <img src={modal.image} alt="" className="project-modal-img" />
              <div className="project-modal-body">
                <div className="project-modal-head">
                  <h2 className="display project-modal-title">{modal.title}</h2>
                  <button type="button" onClick={() => setModal(null)} className="btn-ghost" style={{ padding: "0.4rem 0.55rem" }}>
                    <FaTimes />
                  </button>
                </div>
                {modal.problem && (
                  <p className="project-modal-block">
                    <strong>Problem.</strong> {modal.problem}
                  </p>
                )}
                {modal.solution && (
                  <p className="project-modal-block">
                    <strong>System.</strong> {modal.solution}
                  </p>
                )}
                <ul className="project-modal-list">
                  {modal.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="project-card-tech">
                  {modal.technologies.map((t) => (
                    <span key={t} className="project-tech-chip">
                      {t}
                    </span>
                  ))}
                </div>
                <a href={modal.github} target="_blank" rel="noreferrer" className="btn-primary" style={{ marginTop: "1.2rem" }}>
                  <FaGithub /> View on GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}